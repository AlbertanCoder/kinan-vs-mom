/* ============================================================================
   WORLD 20, THE QUIET, BEFORE ITS FIRST LEVEL: ONE LIGHT BULB (a film of about 30 seconds; SKIP at any time)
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
  /* a street of roofs, far off. There is nobody up here, and there is no light in any window. The chimneys stand behind the ridge */
  function street(k) { return F.pic('qst' + k, 420, 220, function (g) { var x = -12, i = 0, wall = ['#26346c', '#1c2a60', '#162250'][k], rf = ['#3a4c8c', '#2e4080', '#243470'][k], z = [0.7, 1, 1.5][k], dk = F.mix(wall, '#0a1030', 0.35), lt = F.mix(wall, '#6a80c8', 0.22), rd = F.mix(rf, '#0a1030', 0.3);
    while (x < 420) { var v = hash(i, 50 + k), w = Math.round((40 + v % 36) * z), top = 90 - Math.round((v >> 5) % 34 * z), gb = Math.round(w * 0.4), m = x + w / 2, q, y, u;
      if (v % 3) { var cx = Math.round(x + w * 0.68), cw = Math.round(9 * z), cy = Math.round(top - gb * 0.95), br = F.mix(wall, '#8a3a4a', 0.4); R(g, br, cx, cy, cw, gb); for (q = 3; q < gb; q += 4) R(g, F.mix(br, '#0a1030', 0.3), cx, cy + q, cw, 1); R(g, '#c4d4f4', cx - 1, cy - 2 * z, cw + 2, 3 * z); }
      R(g, wall, x + 2, top, w - 4, 220); for (y = top + 9; y < top + 200; y += Math.round(6 * z)) { R(g, dk, x + 2, y, w - 4, 1); R(g, lt, x + 2, y + 1, w - 4, 1); }
      F.poly(g, rf, [[x - 4, top + 2], [m, top - gb], [x + w + 4, top + 2]]); for (q = 5; q < gb; q += Math.round(5 * z)) { u = (w / 2 + 4) * q / gb; for (y = m - u + 2 + q % 4; y < m + u - 3; y += 7 * z) R(g, rd, y, top - gb + q, 5 * z, 1); }
      F.disc(g, dk, m, top - gb * 0.36, 5 * z); F.disc(g, '#0c1434', m, top - gb * 0.36, 3.8 * z); R(g, lt, m, top - gb * 0.36 - 4 * z, 1, 8 * z);
      for (q = 0; q < 3 * z; q++) for (u = -1; u < 2; u += 2) F.line(g, q < z ? '#c4d4f4' : '#8ca4d8', m, top - gb - 2 + q, m + u * (w / 2 + 5), top + 1 + q, 1);
      for (q = 0; q < 6; q++) { var wx = x + w * (q % 2 ? 0.62 : 0.2), wy = top + 14 * z + (q >> 1) * 30 * z, ww = Math.round(9 * z), wh = Math.round(12 * z); R(g, lt, wx - 1, wy - 1, ww + 2, wh + 2); R(g, '#0c1434', wx, wy, ww, wh); R(g, dk, wx + (ww >> 1), wy, 1, wh); R(g, dk, wx, wy + (wh >> 1), ww, 1); R(g, '#a8c0ec', wx - 2, wy + wh + 1, ww + 4, 2); }
      x += w - 2 + (v >> 8) % 12; i++; } }, true); }
  /* the snow they stand on */
  function ground(v) { return F.pic('qgr' + v, 240, 120, function (g) { for (var x = 0; x < 240; x++) { var X = x + v * 240, y = 6 + Math.round(1.4 * sin(X * 0.0524) + sin(X * 0.131 + 1)); R(g, SN[0], x, y, 1, 2); R(g, SN[1], x, y + 2, 1, 7); R(g, SN[4], x, y + 40, 1, 90); R(g, SN[3], x, y + 9, 1, 44); R(g, SN[2], x, y + 8, 1, 17 + Math.round(3 * sin(X * 0.0524 + 2))); R(g, SN[1], x, y + 2, 1, 7 + Math.round(2 * sin(X * 0.0785))); } for (var i = 0; i < 60; i++) R(g, i % 3 ? SN[2] : '#ffffff', hash(i, v) % 236, 12 + hash(i, v + 9) % 40, 2 + i % 3, 1); }, true); }
  var RIM = function () { return F.pic('qrim', 58, 24, function (g) { F.oval(g, '#7c481c', 28, 13, 27, 9); F.oval(g, '#d09038', 28, 10, 26, 8); F.oval(g, '#ffd880', 25, 8, 20, 5); F.oval(g, '#a8682a', 28, 10, 22, 6); F.oval(g, '#2a1030', 28, 10, 20, 5); for (var i = 0; i < 6; i++) R(g, '#7c481c', 6 + i * 8, 13 + (i % 5 ? 2 : 0), 2, 2); }); };
  /* the lid from the front: o = 0 it is shut, 1 it stands up behind the hole */
  function lid(g, x, y, o) { var ry = 8 + 10.5 * sin(o * 1.45), cy = y - 7 - o * 19; F.oval(g, O, x, cy + 2, 27, ry + 1); F.oval(g, o > 0.5 ? '#8a5522' : '#7c481c', x, cy + 2, 26, ry); F.oval(g, o > 0.5 ? '#a8682a' : '#d09038', x, cy, 26, ry); F.oval(g, o > 0.5 ? '#8a5522' : '#ffd880', x - 3, cy - ry * 0.25, 18, ry * 0.5); F.oval(g, o > 0.5 ? '#a8682a' : '#a8682a', x, cy, 14, ry * 0.5); if (o > 0.5) { R(g, '#ffd880', x - 1, cy - ry * 0.7, 3, ry * 1.4); R(g, '#ffd880', x - 14, cy - 1, 28, 3); F.disc(g, '#ffd880', x, cy, 4); F.disc(g, '#7c481c', x, cy, 2); } else { R(g, '#7c481c', x - 3, cy - 4, 7, 3); R(g, '#ffd880', x - 3, cy - 5, 7, 1); } }
  function lamp(g, on, empty) { R(g, O, 21, -52, 5, 53); R(g, '#4a5a8c', 22, -51, 3, 52); R(g, '#8ca4d8', 22, -51, 1, 52); F.line(g, O, 23, -52, 11, -55, 5); F.line(g, '#4a5a8c', 23, -51, 12, -54, 3); F.poly(g, O, [[1, -45], [6, -56], [16, -56], [21, -45]]); F.poly(g, '#3c4a80', [[2, -46], [7, -55], [15, -55], [20, -46]]); F.poly(g, '#7c94cc', [[2, -46], [7, -55], [10, -55], [6, -46]]); R(g, '#c8a040', 9, -46, 4, 3); F.oval(g, SN[1], 23, -52, 4, 2); if (!empty) { F.disc(g, O, BX, BY + 3, 4); F.disc(g, F.mix('#6a5030', '#fff6c8', on), BX, BY + 3, 3); R(g, F.mix('#c08040', '#ffffff', on), BX - 1, BY + 2, 2, 2); } }
  /* one print of a boot in the snow, its toe to the right: a round heel, a gap, and a sole that gets broader towards the toe; pressed in: a dark edge above, a white lip below, three bars across */
  var SOLE = { 17: [' ###     ######  ', '#####  ######### ', '#####  ##########', '#####  ##########', '#####  ##########', '#####  ######### ', ' ###     ######  '], 11: [' ##   ####  ', '###  ###### ', '###  #######', '###  #######', '###  ###### ', ' ##   ####  '], 8: [' #  ### ', '## #####', '## #####', ' #  ### '] };
  function print(g, x, y, l) { var m = SOLE[l], r, c, at = function (r, c) { return m[r] && m[r][c] === '#'; }; for (r = 0; r <= m.length; r++) for (c = 0; c < l + 2; c++) if (at(r, c)) R(g, !at(r - 1, c) ? '#2c4488' : r > 0 && r < m.length - 1 && (l > 12 ? c === 10 || c === 13 : l > 9 ? c === 8 : 0) ? '#86a4e2' : '#5474c0', x + c, y + r, 1, 1); else if (at(r - 1, c)) R(g, '#ffffff', x + c, y + r, 1, 1); }
  /* very small ones: left, right, left, right, away over the roof; the first pair stands side by side, as if somebody had stopped there and looked up */
  function prints(g, n) { var i; print(g, 101, 2, 11); print(g, 101, 10, 11); for (i = 1; i < n; i++) print(g, 103 + i * 17, i % 2 ? 11 : 4, i < 3 ? 11 : 8); }
  /* the snow on top of the lamp. It's a rather round heap */
  function heap(g, x, y, e) { F.oval(g, SN[3], x, y - 10, 13, 12); F.oval(g, SN[2], x, y - 11, 12, 11); F.oval(g, SN[1], x - 2, y - 13, 9, 8); F.oval(g, SN[2], x, y, 15, 3); if (e > 0) for (var d = -1; d < 2; d += 2) { F.oval(g, '#ffd84a', x + d * 5, y - 12, 3.4, 3.4 * e); if (e > 0.5) R(g, O, x + d * 5 - 1, y - 14, 2, 4); } }
  /* Kinan and Same as the other films of this world have them */
  var KZ = 0.37, SZ = 0.7, OZ = 0.42;
  function boy(g, S) { var C = F.cast, l = S.kl, f = S.kx || '', o = { t: S.t, a: l[0], b: l[0] * 0.8, lx: l[1], ly: l[2], smile: f === 'wide' || f === 'shout' ? -0.2 : 0.15, up: f ? 1 : 0, big: f ? 1.1 : 1, open: f === 'shout' ? 1 : f === 'wide' ? 0.45 : S.talk === 'KINAN' && B.line() && S.t % 12 < 7 ? 0.4 : 0, lid: !f && S.t % 170 < 6 ? 1 : 0, w: S.kw || 0, pose: S.kv ? 'walk' : 'stand', lean: S.bend * 0.62, tied: 1 };
    if (S.bend > 0.02) { o.hR = [12 + 13 * S.bend, -20 + 12 * S.bend]; o.hL = [-6 + 8 * S.bend, -24]; } if (S.arms > 0.02) { o.hL = [-14 - 10 * S.arms, -22 - 44 * S.arms]; o.hR = [14 + 10 * S.arms, -22 - 46 * S.arms]; } C.on(g, S.k.x, S.k.y, KZ, function (p) { C.kinan(p, o); }); }
  function sameBig(g, S) { var C = F.cast; C.on(g, S.s.x, S.s.y, SZ, function (p) { C.same(p, { f: S.sf, t: S.t, w: S.s.x / 5, lx: S.sl ? S.sl[0] : S.sf, ly: S.sl ? S.sl[1] : 0, wide: S.sw }); }); }
  /* the owl, and the light bulb once it has it: in its wing, and later in its claws */
  function thief(g, S) { var C = F.cast, w = S.ow; if (!w) return; C.on(g, w.x, w.y, OZ, function (p) { if (w.tilt) p.turn(w.tilt); C.owl(p, { t: S.t, a: w.a || 0, wide: 1, stare: 1, lid: w.lid || 0, lx: w.lx || 0, ly: w.ly || 0, hL: w.hL, hR: w.hR }); }); if (S.took) { var x = S.L[0], y = S.L[1]; R(g, O, x - 3, y - 7, 6, 5); R(g, '#c8a040', x - 2, y - 6, 4, 4); F.disc(g, O, x, y, 4.4); F.disc(g, '#fff6c8', x, y, 3.4); R(g, '#ffffff', x - 2, y - 2, 2, 2); } }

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
  var climb = function (S, w, k, x1) { var o = S[w]; if (k < 34) { o.x = 0; o.y = 28 - ease(0, 24, k) * 25; o.in = 1; } else { var u = clamp((k - 34) / 26, 0, 1); o.x = x1 * u; o.y = 3 - 3 * u - sin(u * 3.1416) * 22; o.in = u < 0.18 ? 1 : 0; if (w === 'k') S.arms = sin(u * 3.1416) * 0.7; if (u >= 1 && !o.there) { o.there = 1; S.puff.push({ x: x1, y: -1, t: 0 }); note(110, 0.12, 0.05, 70, 'sine'); air(0.1, 900, 0.05); } } o.on = 1; };
  var shut = function (S) { S.o = Math.max(0, S.o - 0.075 - (1 - S.o) * 0.06); if (S.o <= 0 && !S.bang) { S.bang = 1; S.shake = 10; note(98, 0.5, 0.12, 80); note(392, 0.7, 0.05, 380); B.haptic(12); } };
  var UP = [-1.1, -0.9, -1], RIGHT = [0.8, 0.5, 0.1], LEFT = [-0.8, -0.6, 0];
  var STEPS = [
    /* the bulb: it thinks about it, and then it does burn */
    [null, 116, { cam: [BX, -45, 3], up: 2.5, cut: 1, do: function (S, k) { S.fade = 1 - ease(0, 24, k); S.on = k < 32 ? 0 : k < 38 ? 0.7 : k < 56 ? 0.06 : k < 60 ? 0.9 : k < 68 ? 0.12 : 1; if (k === 32 || k === 56 || k === 68) { note(2400, 0.03, 0.03, 2000, 'square'); } if (k === 68) note(118, 2.4, 0.02, 120, 'square'); if (k % 80 === 10) air(1.4, 420, 0.03); } }],
    [null, 74, { cam: [14, -30, 2], up: 1.5, slow: 0.028, do: function (S, k) { if (k === 20 || k === 34) { S.rat = 6; note(180, 0.08, 0.06, 140); } S.o = ease(44, 70, k); if (k === 46) { note(140, 0.7, 0.05, 330, 'sawtooth'); } } }],
    [null, 66, { cam: [22, -28, 2], up: 1.5, slow: 0.03, do: function (S, k) { S.o = 1; climb(S, 'k', k, KX); S.look = RIGHT; } }],
    [null, 34, { cam: [36, -24, 2], up: 1.5, do: function (S, k) { if (k > 8) shut(S); S.look = k > 22 ? LEFT : RIGHT; } }],
    [0, 76, { cam: [46, -26, 2], up: 1.5, do: function (S, k) { S.look = k < 40 ? [0.7, 0.8, -0.6] : LEFT; if (k === 6) note(330, 0.2, 0.02, 420); if (k === 62) { S.rat = 8; note(180, 0.08, 0.07, 130); } } }],
    /* he hasn't found the handle. The lid goes up a crack, and there are two eyes in it. Then he has found it, with his head */
    [null, 128, { cam: [24, -26, 2], up: 1.5, do: function (S, k) { var o = S.s, q; S.bang = 0; S.look = k > 14 ? LEFT : [0, 0, 0]; if (k === 6 || k === 18) { S.rat = 8; note(150 + k, 0.1, 0.09, 110); if (k > 6) S.puff.push({ x: 0, y: -8, t: 14 }); }
      if (k === 30) note(120, 0.5, 0.05, 190, 'sawtooth'); if (k >= 30) { o.on = o.in = 1; o.x = 0; q = 9 * ease(30, 44, k) - 3 * ease(66, 74, k) + 17 * ease(76, 84, k); o.y = 23.5 - q; S.hat = 1; S.hy = o.y - 20.5 - sin(clamp((k - 76) / 20, 0, 1) * 3.1416) * 9; S.sl = k < 50 ? [-1, 0.2] : k < 66 ? [1, 0.2] : [0, 0]; S.sf = k > 104 ? 1 : -1; if (k >= 84) o.y = 0.5; }
      if (k === 78) { note(98, 0.4, 0.13, 220); note(520, 0.2, 0.04, 760, 'square'); B.haptic(10); S.shake = 6; S.puff.push({ x: 0, y: -26, t: 8 }); } if (k === 96) { note(300, 0.1, 0.06, 200, 'square'); S.sw = 1; } } }],
    [1, 74, { cam: [24, -26, 2], up: 1.5, do: function (S, k) { S.sf = k % 40 < 20 ? 1 : -1; S.sl = null; S.hy = S.s.y - 20 + (k % 20 < 5 ? -1 : 0); if (k === 4) note(520, 0.12, 0.03, 700, 'square'); } }],
    [2, 86, { cam: [36, -26, 2], up: 1.5, do: function (S, k) { climb(S, 's', 34 + k, SX); S.sf = 1; S.sw = 0; S.look = LEFT; if (S.hat) { S.hv = (S.hv || -2.2) + 0.32; S.hy += S.hv; if (S.hy >= 2) { S.hat = 0; S.o = 0; S.shake = 10; S.rat = 12; note(98, 0.5, 0.12, 80); note(392, 0.7, 0.05, 380); B.haptic(12); } } if (k === 34) { S.heart = 1; note(660, 0.12, 0.04, 880); } } }],
    /* how small it is, one light bulb */
    [3, 100, { cam: [170, -84, 0.5], up: 0.5, slow: 0.036, do: function (S, k) { S.look = [0.6, 0.5, -0.6]; S.far = ease(10, 80, k); if (k === 40) air(2.4, 300, 0.035); } }],
    /* somebody goes along the roofs with a lantern; with every number it nods */
    [4, 120, { cam: [330, -96, 0.6], up: 0.5, slow: 0.02, do: function (S, k) { S.look = RIGHT; S.lan = ease(0, 26, k); S.lp += 0.95; S.lh = Math.abs(sin(S.lp / 9)) * 4 - (k % 44 < 14 ? 5 * sin(k % 44 / 14 * 3.14) : 0); if (k % 44 === 0) note(196, 0.5, 0.02, 175, 'sine'); } }],
    /* it stands still, and sinks a bit. The rest of it is only a voice: he has seen something */
    [5, 62, { cam: [336, -96, 0.62], up: 0.5, slow: 0.016, go: 1, do: function (S, k) { var v = 1 - ease(0, 20, k); S.lp += 0.95 * v; S.lh = Math.abs(sin(S.lp / 9)) * 4 * v - 6 * ease(26, 50, k); S.sit = ease(26, 50, k); S.lan = 1 - 0.55 * ease(24, 62, k); if (k === 0) note(260, 0.9, 0.02, 160, 'sine'); } }],
    /* somebody was here */
    [null, 112, { cam: [103, -10, 3], up: 2.2, slow: 0.05, wait: 1, do: function (S, k) { if (k === 0) { S.c[0] = 90; S.c[1] = -13; S.c[2] = 2.7; S.v = [0, 0, 0]; S.k.x = 58; S.prints = 1; } S.far = 0; S.lan = 0; S.look = k > 34 ? [0.95, 0.9, 1] : RIGHT; S.kv = 0; if (k > 6 && S.k.x < 84) { S.k.x += 0.5; S.kv = 0.5; } S.bend = ease(66, 92, k); if (k === 70) note(150, 0.1, 0.03, 120); } }],
    [6, 96, { cam: [103, -10, 3], up: 2.2, do: function (S, k) { S.kv = 0; S.look = k < 60 ? [0.95, 0.9, 1] : [0.4, 0.3, 0.4]; S.bend = 1 - ease(70, 92, k); } }],
    /* the heap on the lamp has got eyes. It's got wings. It comes down and unscrews the light bulb, squeak, squeak, squeak; they turn round; it has got it. For a moment nobody does anything.
       Then it's off, the wrong way, and it's dark; and then it comes back, right over their heads */
    [null, 392, { cam: [36, -43, 1.75], up: 1.35, slow: 0.05, do: function (S, k) {
      var w = S.ow, u, fl = sin(k * 0.62); S.bend = 0; S.kv = 0; if (k < 112) { S.look = [0.8, 0.7, 0.3]; S.sf = 1; S.sl = null; } S.eye = ease(10, 14, k) * (k > 23 && k < 27 ? 0 : 1);
      if (k === 34) { S.woke = 1; w = S.ow = { x: BX + 1, y: -57, a: 0 }; S.shake = 5; for (u = 0; u < 5; u++) S.puff.push({ x: BX - 12 + u * 6, y: -62 - u % 2 * 8, t: -u * 2, fall: 1 }); note(500, 0.12, 0.05, 260); air(0.16, 1200, 0.05); }
      if (k > 34 && k < 58) { w.a = 0.9 * ease(40, 46, k); w.lx = 0.8; w.y = -57 - sin(ease(50, 58, k) * 3.14) * 3; }
      if (k >= 58 && k < 84) { u = ease(58, 82, k); w.x = BX + 1 - 24 * u; w.y = -57 + 25 * u - sin(u * 3.14) * 12; w.hL = [-46, -40 + fl * 16]; w.hR = [46, -40 + fl * 16]; w.a = 0.9 * (1 - u) + 0.5 * u; if (k % 10 === 0) air(0.08, 500, 0.03); }
      if (k >= 84 && k < 152) { u = (k - 84) % 23; S.turn = Math.floor((k - 84) / 23) + clamp(u / 13, 0, 1); w.x = BX - 23; w.y = -31 + sin(k / 7); w.a = 0.75; w.lx = 0.9; w.ly = 0; w.hL = [-46, -38 + fl * 16]; w.hR = [47 + 3 * sin(S.turn * 6.28), -21 + 3.5 * Math.cos(S.turn * 6.28)]; if (u === 0) { note(900 + k * 2, 0.16, 0.04, 1300 + k * 2, 'sine'); S.on = 0.5; } if (u === 7) S.on = 1; if (u === 15) S.on = 0.78; if (u === 19) S.on = 1; }
      if (k === 112) { S.sf = -1; S.sw = 1; S.sl = [-1, -0.8]; note(520, 0.1, 0.02, 760, 'square'); } S.s.y = -sin(clamp((k - 112) / 14, 0, 1) * 3.1416) * 4; if (k === 124) { S.look = UP; S.kx = 'wide'; note(330, 0.1, 0.03, 520); } if (k > 122 && k < 240) S.k.y = -sin(clamp((k - 124) / 14, 0, 1) * 3.1416) * 5;
      if (k === 152) { S.took = 1; S.on = 1; note(700, 0.1, 0.08, 1500); note(1500, 0.3, 0.03, 1480); B.haptic(8); }
      if (k >= 152 && k < 208) { u = ease(152, 162, k); w.y = -31 + sin(k / 7) - 5 * u; w.a = k < 172 ? 0.75 : k < 196 ? 0.55 : 0; w.lx = k < 172 ? 0.9 : k < 196 ? 1 : 0; w.ly = k > 172 && k < 196 ? 0.6 : 0; w.hL = [-46, -38 + fl * 16]; w.hR = [47 - 4 * u, -21 - 26 * u]; w.lid = k > 199 && k < 204 ? 1 : 0; S.L = [w.x + w.hR[0] * OZ + 1, w.y + w.hR[1] * OZ - 5]; }
      if (k >= 208 && k < 244) { u = (k - 208) / 34; w.tilt = -0.22 * ease(208, 216, k); w.a = -0.95; w.lx = -0.9; w.x = BX - 23 - 105 * u * u; w.y = -36 - 12 * u; w.hL = [-46, -40 + fl * 20]; w.hR = [46, -40 + fl * 20]; claw(S, w); S.look = [-1.2, -1, -0.5]; if (k % 10 === 0) air(0.1, 460, 0.04); }
      if (k === 262) S.sl = [-1, 0.1]; if (k === 272) note(420, 0.1, 0.03, 380);
      if (k >= 276) { u = (k - 276) / 104; w.tilt = 0.2; w.a = 0.95; w.lx = 0.8; w.x = -96 + 286 * u; w.y = -59 + 13 * sin(clamp((u - 0.18) / 0.8, 0, 1) * 3.14) - 16 * ease(0.74, 1, u); w.hL = [-46, -40 + fl * 20]; w.hR = [46, -40 + fl * 20]; claw(S, w); u = clamp((w.x - S.k.x) / 60, -1, 1); S.look = [u * 1.1, u, -1]; S.sf = w.x > S.s.x ? 1 : -1; S.sl = [S.sf, -1]; if (k % 10 === 0) air(0.1, 460, 0.04); if (k % 26 === 0) note(1300, 0.1, 0.02, 900); }
      if (k === 330) { S.hey = 1; S.kx = 'shout'; note(392, 0.2, 0.06, 620); air(0.12, 800, 0.05); } if (S.hey) S.hey++; if (k > 326) { u = clamp((k - 328) / 30, 0, 1); S.k.y = -sin(u * 3.1416) * 19; S.arms = sin(Math.min(1, u * 1.15) * 3.1416); if (u === 1 && !S.thud) { S.thud = 1; S.puff.push({ x: S.k.x, y: -1, t: 0 }); note(110, 0.12, 0.05, 70, 'sine'); } if (k > 366) S.kx = 'wide'; }
      if (k > 340 && k < 356) S.s.y = -sin((k - 340) / 16 * 3.1416) * 5; } }],
    /* it's dark. First one pair of eyes, then the other */
    [null, 62, { cam: [52, -28, 2], up: 1.5, do: function (S, k) { S.eyes = 1; S.gone = 1; S.arms = 0; S.look = [0, 0, 0]; S.s.y = S.k.y = 0; S.sf = 1; S.ek = k < 8 ? 0 : k > 26 && k < 31 ? 0 : 1; S.es = k < 38 ? 0 : 1; S.el = k < 40 ? 1 : -1; if (k === 8) note(300, 0.06, 0.03, 420); if (k === 38) note(700, 0.06, 0.02, 900, 'square'); } }],
    [7, 74, { cam: [52, -28, 2], up: 1.5, do: function (S, k) { S.el = k < 34 ? -1 : 0; S.ek = k > 40 && k < 45 ? 0 : 1; S.es = k > 58 && k < 62 ? 0 : 1; S.fade = ease(66, 74, k); } }]
  ];
  function claw(S, w) { S.L = [w.x + sin(w.tilt || 0) * -2, w.y + 6]; }

  F.level('20-start', {
    init: function (M) { B = F.B; M.s = { st: 0, n: 0, c: [BX, -40, 3], v: [0, 0, 0], fade: 1, on: 0, o: 0, k: { x: 0, y: 24, on: 0 }, s: { x: 0, y: 24, on: 0 }, kf: 1, sf: 1, kv: 0, rat: 0, shake: 0, puff: [], t: 0, far: 0, lan: 0, turn: 0, lp: 0, lh: 0, sit: 0, bend: 0, arms: 0, kw: 0, eye: 0, look: [0, 0, 0], kl: [0, 0, 0], L: [BX, BY + 3] }; M.pt.fill(0); },
    kick: function () { return true; }, slam: function () { return true; }, hall: function () { return 0.01; }, cam: function () { return 0; },
    pre: function (M) {
      var S = M.s, P = B.P, I = B.input, s = STEPS[S.st], o, k, i; for (i of B.pets()) { i.x = -900; i.vx = 0; } I.left = I.right = I.down = false; I.jumpBuf = 0; I.fireBuf = 0; if (I.jump) I.jump = false; S.t++; if (S.t % 20 === 1) F.music(0); P.x = 60 * T; P.slam = null;
      if (S.heart) S.heart++; if (S.rat > 0) S.rat--; if (S.shake > 0) S.shake--; S.puff.forEach(function (q) { q.t++; }); S.puff = S.puff.filter(function (q) { return q.t < 40; });
      if (!s) { if (!S.over) { S.over = 1; S.fade = 1; if (B.filmOver) B.filmOver(); else if (B.L.goal) { B.L.goal.x = 0; B.L.goal.tx = 0; } } return; }
      o = s[2]; k = S.n++; if (k === 0 && s[0] != null) F.cue(s[0]); if (o.do) o.do(S, k);
      if (S.k.on && S.k.there && S.t % 96 === 20) { S.br = { t: 0 }; air(0.5, 1500, 0.025); } if (S.br && ++S.br.t > 50) S.br = null;
      if (k >= s[1] && (o.go || s[0] == null && !o.wait || !B.line() || k > s[1] + 500)) { S.st++; S.n = 0; }
      var tall = B.W < 380, z = tall ? o.up || o.cam[2] : o.cam[2], v = o.slow || 0.05; if (o.cut && k === 0) S.c = [o.cam[0], o.cam[1], z]; [o.cam[0], o.cam[1], z].forEach(function (q, j) { var d = (q - S.c[j]) * v; S.v[j] += (d - S.v[j]) * 0.12; S.c[j] += S.v[j]; });
      P.vx = 0; if (S.kv) S.kw += 0.17; for (i = 0; i < 3; i++) S.kl[i] += (S.look[i] - S.kl[i]) * 0.22; S.talk = s[0] != null ? rows[s[0]][1] : '';
    },
    below: function () { return true; },
    over: function (M, g) {
      var S = M.s, P = B.P, m = g.getTransform(), W = B.W, x0 = -m.e / m.a, y0 = -m.f / m.d, y1 = y0 + g.canvas.height / m.d, H = y1 - y0, c = S.c, z = c[2], py = y0 + H * (H > 300 ? 0.5 : 0.53), t = S.t, i, k, on = S.gone ? 0 : S.on * (0.96 + 0.04 * sin(t / 3) * sin(t / 17)), LX = S.L[0], LY = S.L[1], cone1 = !S.took;
      var sx = function (x, p) { return W / 2 + (x - c[0]) * z * (p == null ? 1 : p); }, sy = function (y, p) { return py + (y - c[1] * (p == null ? 1 : p)) * z; };
      g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = 1; var sky = g.createLinearGradient(0, y0, 0, y1); sky.addColorStop(0, '#0a1034'); sky.addColorStop(1, '#24346c'); g.fillStyle = sky; g.fillRect(x0, y0, W + 2, H);
      /* the roofs in the dark */
      for (i = 0; i < 3; i++) { var p = [0.3, 0.5, 0.75][i], q = Math.max(0.5, z * [0.6, 0.7, 0.85][i]), w = 420 * q, off = W / 2 - c[0] * z * p + [0, 128, 212][i], yy = py - c[1] * z * [0.5, 0.65, 0.85][i] - [96, 88, 76][i] * q; for (k = Math.floor(-off / w); off + k * w < W; k++) g.drawImage(street(i), Math.round(off + k * w), Math.round(yy), Math.ceil(w) + 1, Math.ceil(220 * q)); }
      /* ---- where they are ---- */
      g.save(); g.translate(Math.round(W / 2), Math.round(py)); g.scale(z, z); g.translate(-Math.round(c[0] * z) / z, -Math.round(c[1] * z) / z + (S.shake > 0 ? sin(S.shake * 2) : 0));
      var a = c[0] - W / 2 / z - 4, b = c[0] + W / 2 / z + 4; R(g, SN[4], a, 60, b - a, 1200); for (k = Math.floor(a / 240); k * 240 < b; k++) g.drawImage(ground(((k % 2) + 2) % 2), k * 240, -7);
      prints(g, 40); if (S.k.there) { print(g, 38, 3, 17); if (S.prints) { print(g, 56, 10, 17); if (S.k.x > 74) print(g, 72, 3, 17); } }
      var pink = S.hat ? 0.6 : S.o > 0.05 ? S.o : 0;
      if (S.o > 0.35) lid(g, 0, 2, S.o); g.drawImage(RIM(), -29, -9); if (pink) { F.oval(g, 'rgba(255,150,190,' + (0.85 * pink).toFixed(2) + ')', 0, 2, 20, 5); }
      var who = function (o, f) { if (!o.on) return; g.save(); if (o.in) { g.beginPath(); g.rect(-60, -200, 120, 204); g.clip(); } f(o); g.restore(); };
      lamp(g, S.took ? 0 : on, S.took); if (!S.woke) heap(g, BX + 1, -56, S.eye);
      who(S.s, function (o) { if (!o.in) F.oval(g, 'rgba(40,60,130,.4)', o.x, 1, 12, 2); sameBig(g, S); });
      who(S.k, function (o) { if (!o.in) F.oval(g, 'rgba(40,60,130,.4)', o.x, 1, 8, 2); boy(g, S); });
      if (S.hat) lid(g, 0, S.hy, 0); else if (S.o <= 0.35) lid(g, 0, 2 - (S.rat > 0 ? Math.abs(sin(S.rat * 1.6)) * 3 : 0), S.o);
      if (!S.gone) thief(g, S);
      S.puff.forEach(function (q) { if (q.t < 0) return; for (i = 0; i < 8; i++) { g.globalAlpha = 1 - q.t / 40; if (q.fall) F.disc(g, i % 2 ? '#ffffff' : SN[1], q.x + (i - 3.5) * (1 + q.t / 20), q.y - 4 + i % 3 * 3 + q.t * q.t * 0.05, 1.6 + i % 2); else F.disc(g, i % 2 ? '#ffffff' : SN[1], q.x + (i - 3.5) * (2 + q.t / 9), q.y - sin(Math.min(1, q.t / 30) * 3.14) * (3 + i % 3 * 2), 1.5); } g.globalAlpha = 1; });
      g.restore();

      /* ---- the dark, and where there is a light in it ---- */
      var D = S.D && S.D[0].width === Math.ceil(W) + 2 && S.D[0].height === Math.ceil(H) + 2 ? S.D : (S.D = F.canvas(Math.ceil(W) + 2, Math.ceil(H) + 2)), d = D[1], hole = function (x, y, r, l, sq) { if (l <= 0.01 || r < 1) return; d.save(); d.translate(x, y - y0); if (sq) d.scale(1, sq); var G = d.createRadialGradient(0, 0, 0, 0, 0, r); G.addColorStop(0, 'rgba(0,0,0,' + l.toFixed(3) + ')'); G.addColorStop(0.45, 'rgba(0,0,0,' + (l * 0.82).toFixed(3) + ')'); G.addColorStop(0.8, 'rgba(0,0,0,' + (l * 0.26).toFixed(3) + ')'); G.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = G; d.beginPath(); d.arc(0, 0, r, 0, 6.2832); d.fill(); d.restore(); };
      d.globalCompositeOperation = 'source-over'; d.globalAlpha = 1; d.clearRect(0, 0, D[0].width, D[0].height); d.fillStyle = 'rgba(1,2,9,' + (0.95 - 0.09 * S.far).toFixed(3) + ')'; d.fillRect(0, 0, D[0].width, D[0].height); d.globalCompositeOperation = 'destination-out';
      var cone = function (q, dy, w) { q.beginPath(); q.moveTo(sx(3), sy(-47) - dy); q.lineTo(sx(-197), sy(-47 + 200 * w) - dy); q.lineTo(sx(-197), sy(200) - dy); q.lineTo(sx(220), sy(200) - dy); q.lineTo(sx(220), sy(-47 + 200 * w) - dy); q.lineTo(sx(19), sy(-47) - dy); q.closePath(); q.clip(); };
      if (cone1) { hole(sx(BX), sy(BY + 14), 100 * z, 0.3 * on); [0.3, 0.2, 0.1, 0].forEach(function (w, n) { d.save(); cone(d, y0, w); hole(sx(BX), sy(BY + 16), 104 * z, [0.86, 0.45, 0.4, 0.3][n] * on); if (!n) hole(sx(BX + 10), sy(4), 124 * z, 0.75 * on, 0.3); d.restore(); }); if (S.prints) hole(sx(108), sy(0), 64 * z, 0.5 * on); if (S.woke) hole(sx(BX - 14), sy(-44), 50 * z, 0.6); else if (S.eye > 0) hole(sx(BX + 1), sy(-67), 24 * z, 0.6 * S.eye); if (S.s.on && S.st < 8) hole(sx(S.s.x + S.sf * 14), sy(-12), 26 * z, 0.5); }
      else if (on) { hole(sx(LX), sy(LY), 140 * z, 0.96); hole(sx(LX), sy(2), 96 * z, 0.5, 0.4); }   /* it has it in its wing, and wherever that goes it's bright */
      if (pink) hole(sx(0), sy(-16), 46 * z, 0.75 * pink);
      g.drawImage(D[0], Math.floor(x0), y0);
      /* its colour is warm, and it goes a little way */
      if (on > 0) { g.save(); if (cone1) cone(g, 0, 0.1); var wm = g.createRadialGradient(sx(LX), sy(LY + 3), 0, sx(LX), sy(LY + 3), 120 * z); wm.addColorStop(0, 'rgba(255,176,70,' + ((cone1 ? 0.72 : 0.4) * on).toFixed(2) + ')'); wm.addColorStop(0.5, 'rgba(255,160,70,' + ((cone1 ? 0.46 : 0.26) * on).toFixed(2) + ')'); wm.addColorStop(1, 'rgba(255,150,80,0)'); g.fillStyle = wm; g.globalCompositeOperation = 'overlay'; g.fillRect(x0, y0, W + 2, H); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.13; g.fillRect(x0, y0, W + 2, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.restore(); B.glowDisc(sx(LX), sy(LY + 3), 44 * z, 'rgba(255,206,130,.55)', 0.4 * on); B.glowDisc(sx(LX), sy(LY), 15 * z, 'rgba(255,246,200,.95)', 0.85 * on); } if (pink) B.glowDisc(sx(0), sy(-14), 40 * z, 'rgba(255,140,190,.6)', 0.5 * pink);
      /* one lantern, very far off. There isn't much in it */
      if (S.lan > 0) { var lx = sx(575 - S.lp), ly = sy(-60 - S.lh), f = Math.min(1, S.lan * 1.4) * (0.85 + 0.15 * sin(t / 5) * sin(t / 13)), st = sin(S.lp / 9) * (S.sit ? 0 : 1), by = sy(-60) + 5 + S.sit * 5, bx = lx + 13;
        B.glowDisc(lx, ly, 38, 'rgba(255,176,80,.6)', 0.55 * f); g.globalAlpha = Math.min(1, S.lan * 1.6);   /* somebody round, in a big coat, who holds it out in front */
        if (!S.sit) { R(g, '#0a1030', bx - 3 + st * 2, by + 5, 3, 5); R(g, '#0a1030', bx + 1 - st * 2, by + 5, 3, 5); } F.oval(g, '#0a1030', bx, by, 8, 9); F.oval(g, '#2c3c7c', bx, by, 7, 8); F.oval(g, '#c88a4c', bx - 4, by, 2, 6); F.disc(g, '#0a1030', bx - 1, by - 11, 5.4); F.disc(g, '#3a4c94', bx - 1, by - 11, 4.4); F.oval(g, '#e0a868', bx - 4, by - 11, 1.6, 3); R(g, '#0a1030', bx - 6, by - 17, 10, 3); R(g, '#8a94c8', bx - 5, by - 17, 8, 2); F.line(g, '#0a1030', bx - 5, by - 3, lx + 1, ly - 4, 3); F.line(g, '#c88a4c', bx - 5, by - 3, lx + 1, ly - 4, 1);
        g.globalAlpha = f; R(g, O, lx - 3, ly - 4, 7, 8); R(g, '#ffd870', lx - 2, ly - 3, 5, 6); R(g, '#fffbe0', lx - 1, ly - 1, 3, 3); g.globalAlpha = 1; B.glowDisc(lx, ly, 10, 'rgba(255,226,150,.95)', 0.8 * f); }
      /* two pairs of eyes */
      if (S.eyes) { var ey = function (x, y, r, on, c, lk) { if (!on) { R(g, '#26305c', x - r * z, y, r * 2 * z, z); return; } F.oval(g, c, x, y, r * z, r * z * 1.15); R(g, '#0c1026', x + lk * r * 0.45 * z - z, y - z * 1.2, 2 * z, 3 * z); R(g, '#ffffff', x + lk * r * 0.45 * z - z, y - z * 1.2, z, z); }; for (i = -1; i < 2; i += 2) { ey(sx(S.k.x + i * 2.7), sy(-21.5), 2.2, S.ek, '#ffffff', S.el); if (S.es || S.st > 14) ey(sx(S.s.x + 3 + i * 4.6), sy(-13.3), 3.8, S.es, '#fff6c0', S.el < 0 ? 0.8 : S.el); } }
      /* it snows: gold in the light, and nearly nothing out of it */
      for (i = 0; i < 90; i++) { var dz = 0.5 + (i % 5) * 0.18, n = W + 40, X = (((hash(i, 91) % n) + sin(t / 60 + i) * 9 - c[0] * z * dz * 0.5 + t * 0.12) % n + n) % n - 20, hh = H + 20, Y = y0 - 10 + (((hash(i, 93) * 3 % hh) + t * (0.28 + dz * 0.32) - c[1] * z * dz * 0.5) % hh + hh) % hh, l = on * clamp(1.15 - Math.hypot(X - sx(LX), (Y - sy(LY + 9))) / (84 * z), 0, 1); g.globalAlpha = Math.max(0.1 + 0.06 * dz, l); R(g, l > 0.12 ? '#fff0cc' : '#8fa4dc', X, Y, dz > 0.9 && z > 1.4 ? 2 : 1, dz > 0.9 && z > 1.4 ? 2 : 1); } g.globalAlpha = 1;
      /* his breath */
      if (S.br && S.k.on && z > 1) { var u = S.br.t / 50; g.globalAlpha = 0.3 * (1 - u) * (on > 0.3 ? 1 : 0.3); for (i = 0; i < 3; i++) F.disc(g, '#e8f0ff', sx(S.k.x + (S.kl[0] < 0 ? -1 : 1) * (9 + u * 10 + i * 2.2)), sy(S.k.y - 17 - u * 6 - (i === 1 ? 1.6 : 0)), (1.6 + u * 2 - i * 0.3) * z); g.globalAlpha = 1; }
      if (S.heart && S.heart < 70) { F.text(g, '♥', sx(S.s.x), sy(-32) - S.heart * 0.2, '#ff7a9a', 13); } if (S.turn > 0 && !S.took && S.turn < 3) F.text(g, 'squeak', sx(BX + 26), sy(-50) - (S.turn % 1) * 6, '#fff0cc', 11);
      if (S.hey && S.hey < 46) F.text(g, 'HEY!', sx(S.k.x + 27), sy(S.k.y - 4) - Math.min(8, S.hey), '#fffbe0', S.hey < 6 ? 10 + S.hey * 2 : 20);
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
