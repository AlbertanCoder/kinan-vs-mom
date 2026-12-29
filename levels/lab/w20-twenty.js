/* ============================================================================
   THE ENDING, 8, 9 AND 10: A ROAD, NUMBER ONE, AND ONE IS TWENTY (played scenes at the last lamp)
     A road            they stand there with their hands over their eyes. Something comes up the outside of the sky, on sixty-one wheels
       PLAYED          he's Glitchy, for twenty steps, with Pim's hand in his. She only goes as fast as she dares
     Number one        what she's wanted to ask him for years. And a very ordinary rock
       PLAYED          one button: HAND UP
     And one is twenty
       PLAYED          the way home, for as long as he likes. A slam, and everybody hops
   It paints the whole picture itself (in `over`), with a camera of its own that can go nearer; the level underneath is only a floor. The ground of the stage is y = 0, up is
   minus, the last lamp stands at x = -34. Everybody who is in it is drawn by one function here at the top: tallyDraw, smallDraw, pimDraw, walterDraw (and glitchyDraw).
     STEPS: [line that is said or null, at least so many frames, { cam: [x, y, near], cut, slow, do(S, k): what happens, play: what is played }]
   A press (JUMP or KICK, or a tap on the picture) goes on to the next line.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, R = F.R, O = F.O, T = 16, clamp = F.clamp, hash = F.hash, mix = F.mix, sin = Math.sin, cos = Math.cos, PI2 = 6.2832, B, FY = 192;
  var ease = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, L = F.line, D = F.disc, V = F.oval, P4 = F.poly, NOW = function () { return F.B.frame; };
  /* the stage is drawn at its own size on a small canvas and then blown up: so every dot stays a square, however near the camera is. Glows are laid over it, soft */
  var LAY = null, GQ = null;
  function halo(c) { return F.pic('tw_glow' + c, 64, 64, function (g) { var q = g.createRadialGradient(32, 32, 0, 32, 32, 32), k = c.replace(/rgba?\(|\)/g, '').split(',').slice(0, 3).join(','); q.addColorStop(0, 'rgba(' + k + ',1)'); q.addColorStop(0.4, 'rgba(' + k + ',.42)'); q.addColorStop(1, 'rgba(' + k + ',0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }, true); }
  function glowNow(g, x, y, r, c, a) { if (a <= 0 || r <= 0) return; g.save(); g.imageSmoothingEnabled = true; g.globalAlpha = clamp(a, 0, 1) * 0.75; g.drawImage(halo(c), x - r, y - r, r * 2, r * 2); g.restore(); }
  function glow(g, x, y, r, c, a) { if (GQ) GQ.push([x, y, r, c, a]); else glowNow(g, x, y, r, c, a); }
  /* f(q) draws in stage coordinates; it shows with the camera c = [x, y, near] whose middle lies at (W / 2, py) */
  function layer(g, c, z, W, H, x0, y0, py, f) {
    var iw = Math.ceil(W / z) + 6, ih = Math.ceil((H + 20) / z) + 6, l = Math.floor(c[0] - W / 2 / z) - 2, t = Math.floor(c[1] - (py - y0 + 10) / z) - 2; if (!LAY || LAY[0].width < iw || LAY[0].height < ih) LAY = F.canvas(Math.max(iw, W + 8), Math.max(ih, H + 28)); var q = LAY[1]; q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.clearRect(0, 0, iw, ih); q.save(); q.translate(-l, -t); GQ = []; f(q); q.restore(); var Q = GQ; GQ = null;
    g.imageSmoothingEnabled = false; g.drawImage(LAY[0], 0, 0, iw, ih, Math.round(W / 2 + (l - c[0]) * z), Math.round(py + (t - c[1]) * z), iw * z, ih * z); Q.forEach(function (e) { glowNow(g, W / 2 + (e[0] - c[0]) * z, py + (e[1] - c[1]) * z, e[2] * z, e[3], e[4]); });
  }
  /* one figure, z times as big, its foot at (x, y) */
  function cel(g, x, y, z, w, h, f) { var q = cel.c || (cel.c = F.canvas(240, 220)); q[1].setTransform(1, 0, 0, 1, 0, 0); q[1].clearRect(0, 0, w, h + 8); q[1].save(); q[1].translate(w >> 1, h); var k = GQ; GQ = []; f(q[1]); GQ = k; q[1].restore(); g.imageSmoothingEnabled = false; g.drawImage(q[0], 0, 0, w, h + 8, Math.round(x - (w >> 1) * z), Math.round(y - h * z), w * z, (h + 8) * z); }
  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); }, note = function (m, l, v, w, at) { F.B.AudioSys.tone(hz(m), l || 0.5, { type: w || 'triangle', vol: v || 0.06, at: at || 0 }); };

  /* ======== WHO IS IN IT ======== */
  var BLUE = ['#26305e', '#3a4880', '#181f42', '#5468a8'], VEST = ['#f08030', '#ffb060', '#b8501c', '#ffe27a'], SUIT = ['#5878c0', '#a05c8c', '#4c9080', '#8068b8', '#c06a5c', '#4888b0'];

  /* MISS TALLY: as big as a hill, round, dark blue, freckles that glow a little, an orange vest, a whistle, a clipboard, and a very kind face. (x, y): the middle of her, on the ground.
     o: back 1 = we see her back; mood 'kind' | 'small' | 'cry' | 'glad'; talk; look [-1..1, -1..1]; arm [x, y] = where her finger points (from her middle); nose = the handkerchief; sit 0..1; blink */
  function tallyDraw(g, x, y, o) {
    o = o || {}; var t = NOW(), br = sin(t / 34) * 1.3, sit = (o.sit || 0) * 14, i, e, a, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1];
    var body = F.pic('tw_tally' + (o.back ? 1 : 0), 190, 168, function (g) {
      V(g, BLUE[2], 95, 104, 88, 66); V(g, BLUE[0], 93, 101, 86, 65); V(g, BLUE[2], 95, 62, 58, 54); V(g, BLUE[0], 93, 60, 56, 52); V(g, BLUE[1], 74, 40, 30, 24); V(g, BLUE[0], 80, 48, 30, 24);
      /* the vest: two halves, a zip, and the strips that shine when a light hits them */
      for (var yy = 88; yy < 160; yy++) { var w = Math.sqrt(Math.max(0, 1 - Math.pow((yy - 101) / 65, 2))) * 84, k = Math.max(0, 12 - (yy - 88)); R(g, VEST[0], 93 - w + 3 + k, yy, w * 2 - 6 - k * 2, 1); R(g, VEST[1], 93 - w + 3 + k, yy, 7, 1); R(g, VEST[2], 93 + w - 14 - k, yy, 11, 1); }
      for (yy of [112, 140]) { w = Math.sqrt(1 - Math.pow((yy - 101) / 65, 2)) * 84; R(g, VEST[3], 93 - w + 3, yy, w * 2 - 6, 6); R(g, '#fff6c8', 93 - w + 3, yy, w * 2 - 6, 2); }
      if (o.back) { F.text(g, 'SMALL HANDS', 93, 126, '#5a2410', 15, false); F.text(g, 'ON BOARD', 93, 152, '#5a2410', 11, false); } else { R(g, VEST[2], 92, 90, 2, 72); R(g, '#ffe8c0', 90, 90, 1, 72); }
      V(g, '#0f1530', 66, 164, 22, 5); V(g, '#0f1530', 122, 164, 22, 5); V(g, '#3a4a90', 66, 162, 21, 4); V(g, '#3a4a90', 122, 162, 21, 4); });
    g.save(); g.translate(Math.round(x), Math.round(y)); if (o.face < 0) g.scale(-1, 1); g.drawImage(body, -94, Math.round(-166 + sit - br), 192, Math.round(170 - sit + br));
    var hy = -110 + sit * 0.8 - br;
    for (i = 0; i < 16; i++) { a = 0.5 + 0.5 * sin(t / 30 + i * 1.7); g.globalAlpha = 0.45 + 0.55 * a; R(g, '#a8bcff', (o.back ? hash(i, 21) % 88 - 44 : (i % 2 ? 1 : -1) * (18 + hash(i, 9) % 26)), hy + (o.back ? -28 : 6) + hash(i, 5) % 20, 2, 2); } g.globalAlpha = 1;
    if (!o.back) {
      var m = o.mood || 'kind', shut = m === 'cry' || m === 'glad' || t % 210 < 7;
      for (e of [-19, 19]) { if (shut) { for (i = -8; i <= 8; i++) R(g, '#c8d4ff', e + i, hy + (m === 'glad' ? -3 + i * i / 12 : 3 - i * i / 14), 1, 2); } else { V(g, O, e, hy, 10, 11); V(g, '#ffffff', e, hy, 9, 10); V(g, '#3c2c6c', e + lx * 4, hy + 1 + ly * 3, 5, 6); D(g, O, e + lx * 4, hy + 2 + ly * 3, 3); R(g, '#ffffff', e + lx * 4 - 3, hy - 3 + ly * 3, 3, 3); R(g, BLUE[0], e - 11, hy - 12, 22, m === 'small' ? 6 : 3); }
        L(g, BLUE[3], e - 8 * (e < 0 ? 1 : -1), hy - 16 + (m === 'small' || m === 'cry' ? 3 : 0), e + 7 * (e < 0 ? 1 : -1), hy - 17 - (m === 'small' || m === 'cry' ? 3 : 0), 2); V(g, '#6a5a9c', e * 1.5, hy + 13, 6, 3); }
      if (m === 'cry' || m === 'small' && o.tear) for (e of [-19, 19]) { a = ((t + (e > 0 ? 25 : 0)) % 60) / 60; V(g, '#a8e0ff', e + 3, hy + 9 + a * 22, 2, 3); }
      if (o.talk && t % 14 < 8) { V(g, '#141830', 0, hy + 20, 7, t % 28 < 14 ? 5 : 3); V(g, '#a04c6c', 0, hy + 22, 4, 2); } else if (m === 'small' || m === 'cry') { for (i = -6; i <= 6; i++) R(g, '#c8d4ff', i, hy + 19 + i * i / 16, 1, 2); } else for (i = -8; i <= 8; i++) R(g, '#c8d4ff', i, hy + 21 - i * i / 18, 1, 2);
      /* the whistle on its string */
      L(g, '#fff0c0', -20, -78 + sit, -2, -58 + sit, 1); L(g, '#fff0c0', 20, -78 + sit, 2, -58 + sit, 1); R(g, O, -5, -60 + sit, 12, 8); R(g, '#e8ecf8', -4, -59 + sit, 10, 6); D(g, '#e8ecf8', 0, -55 + sit, 4); D(g, '#5a6a9c', 0, -55 + sit, 1.5);
      if (o.nose) { V(g, '#f4f0ff', 0, hy + 12, 17, 13); V(g, '#ffffff', -3, hy + 9, 12, 8); for (e of [-1, 1]) { V(g, BLUE[2], e * 20, hy + 18, 12, 10); V(g, BLUE[1], e * 20 - 1, hy + 17, 11, 9); } }
      else { /* the clipboard under one arm */ var cx = 58, cy = -74 + sit + (o.low ? 26 : 0); g.save(); g.translate(cx, cy); g.rotate(o.low ? 0.5 : 0.18); R(g, O, -14, -20, 29, 38); R(g, '#a86c40', -13, -19, 27, 36); R(g, '#fff8e8', -10, -14, 21, 28); for (i = 0; i < 6; i++) { R(g, '#8898c8', -4, -11 + i * 4, 12, 1); R(g, i < 5 || o.full ? '#4cb070' : '#e8c8b0', -8, -12 + i * 4, 2, 2); } R(g, '#c8d0e0', -5, -22, 11, 5); g.restore(); V(g, BLUE[2], 62, -58 + sit + (o.low ? 26 : 0), 15, 12); V(g, BLUE[1], 60, -60 + sit + (o.low ? 26 : 0), 13, 10); }
    }
    if (o.arm) { var ax = o.arm[0] * (o.face < 0 ? -1 : 1), ay = o.arm[1]; for (var q of [[11, BLUE[2]], [9, BLUE[1]]]) for (i = 0; i <= 14; i++) D(g, q[1], -64 + (ax + 64) * i / 14, -66 + (ay + 66) * i / 14 + sin(i / 14 * 3.14) * 10, q[0]); D(g, BLUE[2], ax, ay, 12); D(g, BLUE[1], ax - 1, ay - 1, 10); L(g, BLUE[1], ax, ay, ax + (o.arm[2] || -12), ay + (o.arm[3] || 6), 6); }
    g.restore();
  }

  /* ONE OF THE CLASS: as high as Kinan's elbow, the same dark blue faces, a snowsuit, an orange vest with the name on it. i: which one (0 to 17).
     o: face, hide 0..1 = mittens over the eyes, up 0..1 = a hand up, look [x, y], hop, shut, talk, rope */
  var NAMES = ['MIP', 'ODO', 'TEA', 'BO', 'LIN', 'WAX', 'JUN', 'PIP', 'SAL', 'NIM', 'GUS', 'IVY', 'ROO', 'TOM', 'ELA', 'KIT', 'MOE', 'DOT'];
  function smallDraw(g, x, y, i, o) {
    o = o || {}; var t = NOW(), s = SUIT[i * 5 % 6], hat = F.HUES[(i * 3 + 1) % 8], bob = Math.floor((t + i * 17) / 28) % 2, tall = i % 4 === 1 ? 2 : i % 5 === 3 ? -1 : 0, up = o.up || 0, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], w = o.walk ? Math.floor(t / 7 + i) % 2 : -1;
    g.save(); g.translate(Math.round(x), Math.round(y - (o.hop || 0))); if (o.face < 0) g.scale(-1, 1); var h = -12 - tall - (w < 0 ? bob : w);
    R(g, O, -6, -3, 5, 3); R(g, O, 1, -3, 5, 3); R(g, '#40508c', -5, -3 - (w === 0 ? 1 : 0), 4, 2); R(g, '#40508c', 1, -3 - (w === 1 ? 1 : 0), 4, 2);
    R(g, O, -7, h + 1, 14, -h - 3); R(g, s, -6, h + 1, 12, -h - 4); R(g, mix(s, '#ffffff', 0.3), -6, h + 1, 2, -h - 4);
    R(g, VEST[0], -6, h + 3, 12, 6); R(g, VEST[1], -6, h + 3, 2, 6); R(g, VEST[3], -6, h + 5, 12, 2); R(g, '#fff6e4', 0, h + 3, 5, 2);
    /* the head, and a woolly hat with a bobble */
    D(g, O, 0, h - 4, 7); D(g, BLUE[0], 0, h - 4, 6); D(g, BLUE[1], -2, h - 5, 3); R(g, '#a8bcff', -4, h - 1, 1, 1); R(g, '#a8bcff', 3, h - 1, 1, 1);
    R(g, O, -7, h - 11, 14, 6); R(g, hat, -6, h - 10, 12, 4); R(g, mix(hat, '#ffffff', 0.4), -6, h - 7, 12, 2); D(g, '#ffffff', 0, h - 12, 2);
    if (o.shut || (t + i * 31) % 170 < 6 || o.glad) { R(g, '#c8d4ff', -4, h - 3 - (o.glad ? 1 : 0), 3, 1); R(g, '#c8d4ff', 1, h - 3 - (o.glad ? 1 : 0), 3, 1); } else { R(g, '#ffffff', -4, h - 5, 3, 3); R(g, '#ffffff', 1, h - 5, 3, 3); R(g, O, -3 + Math.round(lx), h - 4 + Math.round(ly), 1, 2); R(g, O, 2 + Math.round(lx), h - 4 + Math.round(ly), 1, 2); }
    if (o.talk) R(g, '#0c1026', -1, h - 1, 3, t % 12 < 6 ? 2 : 1);
    /* mittens */
    var mi = mix(hat, '#ffffff', 0.15); if (o.hide > 0.5) { R(g, O, -7, h - 6, 14, 5); R(g, mi, -6, h - 6, 6, 4); R(g, mi, 1, h - 6, 5, 4); } else if (up > 0) { L(g, s, 6, h + 3, 8, h + 3 - up * 12, 3); D(g, mi, 8, h + 2 - up * 13, 2.4); R(g, mi, -8, h + 6, 3, 3); } else { R(g, mi, -8, h + 6, 3, 3); R(g, mi, 5, h + 6, 3, 3); }
    g.restore();
  }

  /* PIM: the smallest. Her toque is too big, and she has a flashlight on a string.
     o: face, look, hands 'rope' | 'hold' (one hand out, to dx, dy) | 'rock' | 'shake' | 'touch', sad, glad, talk, lit 0..1 = the flashlight, step 0/1, hop, up */
  function pimDraw(g, x, y, o) {
    o = o || {}; var t = NOW(), lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], sh = o.shiver ? (t >> 2) % 2 : 0, h = -9 - (o.step ? 1 : 0) - (o.walk || o.step ? 0 : Math.floor(t / 30) % 2);
    g.save(); g.translate(Math.round(x) + sh * 0.5, Math.round(y - (o.hop || 0))); if (o.face < 0) g.scale(-1, 1);
    R(g, O, -5, -3, 4, 3); R(g, O, 1, -3, 4, 3); R(g, '#c04c60', -4, -3 - (o.step === 1 ? 1 : 0), 3, 2); R(g, '#c04c60', 1, -3 - (o.step === 2 ? 1 : 0), 3, 2);
    R(g, O, -6, h + 1, 12, -h - 3); R(g, '#e8a0b8', -5, h + 1, 10, -h - 4); R(g, '#ffd0dc', -5, h + 1, 2, -h - 4); R(g, VEST[0], -5, h + 2, 10, 5); R(g, VEST[1], -5, h + 2, 2, 5); R(g, VEST[3], -5, h + 5, 10, 1); R(g, '#fff6e4', -1, h + 2, 5, 2);
    D(g, O, 0, h - 4, 6.6); D(g, BLUE[0], 0, h - 4, 5.6); D(g, BLUE[1], -2, h - 4, 3); R(g, '#c0d0ff', -4, h - 1, 1, 1); R(g, '#c0d0ff', 3, h - 1, 1, 1); R(g, '#c0d0ff', -3, h, 1, 1);
    if (o.glad || (t % 190) < 6) { R(g, '#d8e0ff', -4, h - 4, 3, 1); R(g, '#d8e0ff', 1, h - 4, 3, 1); } else { R(g, '#ffffff', -4, h - 5, 3, 4); R(g, '#ffffff', 1, h - 5, 3, 4); R(g, O, -3 + Math.round(lx), h - 4 + Math.round(ly), 1, 2); R(g, O, 2 + Math.round(lx), h - 4 + Math.round(ly), 1, 2); if (o.sad) { R(g, BLUE[0], -4, h - 5, 1, 1); R(g, BLUE[0], 3, h - 5, 1, 1); } }
    if (o.tear) { var a = (t % 50) / 50; R(g, '#a8e0ff', 3, h - 1 + a * 6, 1, 2); }
    R(g, '#0c1026', -1, h - 1 + (o.sad ? 0 : 0), o.talk ? 3 : 2, o.talk && t % 12 < 7 ? 2 : 1);
    /* the toque, three sizes too big: it hangs down over one eye */
    R(g, O, -8, h - 12, 16, 7); R(g, '#8c5cd8', -7, h - 11, 14, 5); R(g, '#b894f4', -7, h - 11, 14, 1); R(g, '#f4ecdc', -8, h - 7, 16, 2); R(g, O, 4, h - 16, 6, 5); R(g, '#8c5cd8', 4, h - 15, 5, 5); D(g, '#f4ecdc', 9, h - 15, 2.4);
    /* the flashlight on its string */
    var fx = 3, fy = h + 6; if (o.hands === 'shake') { fx = 7; fy = h + 1 + (o.still ? 0 : sin(t * 0.9) * 3); } L(g, '#e8d8a0', 0, h + 1, fx, fy, 1); R(g, O, fx - 1, fy - 1, 8, 5); R(g, '#e85a50', fx, fy, 4, 3); R(g, o.lit ? '#fffbe0' : '#8898b8', fx + 4, fy, 2, 3);
    var M = '#f4c860'; if (o.hands === 'rope') { R(g, M, -7, h + 3, 4, 3); R(g, M, 4, h + 3, 4, 3); } else if (o.hands === 'hold') { L(g, '#e8a0b8', -4, h + 3, (o.dx || -9), (o.dy || h + 4), 2); D(g, M, o.dx || -9, o.dy || h + 4, 2); R(g, M, 4, h + 5, 3, 3); } else if (o.hands === 'rock') { rock(g, 0, h + 5, 0.6); R(g, M, -7, h + 4, 4, 4); R(g, M, 4, h + 4, 4, 4); } else if (o.hands === 'touch') { L(g, '#e8a0b8', 4, h + 3, 9, h + 1, 2); D(g, M, 9, h + 1, 2); R(g, M, -7, h + 5, 3, 3); } else if (o.hands === 'shake') { D(g, M, 5, fy + 2, 2); R(g, M, -7, h + 5, 3, 3); } else { R(g, M, -7, h + 5, 3, 3); R(g, M, 4, h + 5, 3, 3); }
    g.restore();
  }

  /* GLITCHY in the second jacket. It fits: it has always been his size. o: face, look, wave, out = one hand held out to [dx, dy], jump */
  function glitchyDraw(g, x, y, o) {
    o = o || {}; var t = NOW(), b = o.walk ? Math.abs(sin(t / 5)) * 1.5 : 0; x = Math.round(x); y = Math.round(y - b - (o.hop || 0)); if (F.B.glitchy) F.B.glitchy(g, x, y, 1, { calm: !!o.calm, wave: o.wave, t: t, look: o.look || 0 });
    R(g, '#8a1c2c', x - 8, y - 6, 16, 6); R(g, '#e0404c', x - 7, y - 6, 14, 5); R(g, '#ff7a78', x - 7, y - 6, 14, 1); R(g, '#ffd23c', x, y - 6, 1, 5); R(g, '#f4f0e4', x - 3, y - 7, 6, 1);
    if (o.out) { L(g, '#8a1c2c', x + (o.out[0] < 0 ? -7 : 7), y - 5, x + o.out[0], y + o.out[1], 3); L(g, '#e0404c', x + (o.out[0] < 0 ? -7 : 7), y - 5, x + o.out[0], y + o.out[1], 2); D(g, '#9a50e8', x + o.out[0], y + o.out[1], 2); } if (o.up) { L(g, '#e0404c', x + 7, y - 5, x + 9, y - 18, 3); D(g, '#9a50e8', x + 9, y - 20, 2); }
  }

  /* a very ordinary rock */
  function rock(g, x, y, z) { V(g, O, x, y, 8 * z + 1, 6 * z + 1); V(g, '#8c8c98', x, y, 8 * z, 6 * z); V(g, '#b0b0ba', x - 2 * z, y - 2 * z, 4 * z, 2.4 * z); R(g, '#6c6c7c', x + 2 * z, y + 1 * z, 3 * z, 1 * z); }

  /* the letters on his sign are made of dots, as on the front of a real bus */
  var DOT = { A: '69f999', B: 'e9e99e', C: '788887', D: 'e9999e', E: 'f8e88f', F: 'f8e888', G: '78b997', H: '99f999', I: 'e4444e', J: '111196', K: '9acca9', L: '88888f', M: '9ff999', N: '9ddbb9', O: '699996', P: 'e99e88', R: 'e99ea9', S: '78611e', T: 'e44444', U: '999996', V: '999966', W: '999ff9', Y: 'aaa444', X: '996699', '0': '699996', '1': '4c444e', '2': 'e1168f', '4': '99f111', '6': '68e996', '.': '000008', '=': '00f0f0', ' ': '000000' };
  function dots(g, w, x, y, c, z) { var n = 0, i, j, k, W = function (q) { return q === 'I' || q === 'T' || q === 'Y' || q === '1' ? 4 : q === '.' ? 2 : q === ' ' ? 3 : 5; }; z = z || 1; for (i = 0; i < w.length; i++) n += W(w[i]); x = Math.round(x - (n - 1) * z / 2); g.fillStyle = c; for (i = 0; i < w.length; i++) { var q = DOT[w[i]]; if (q) for (j = 0; j < 6; j++) for (k = 0; k < 4; k++) if (parseInt(q[j], 16) >> (3 - k) & 1) g.fillRect(x + k * z, y + j * z, z, z); x += W(w[i]) * z; } }
  /* WALTER: the front of a bus, the back of a kitchen, sixty-one wheels, no two alike, a mast with washing, six arms. x: where his nose is; he comes from the left and looks to the right.
     o: roll (px he has rolled), look, lid 0..1 = eyes half shut, sign, neck 0..1 = his head comes down, nod, arms 0..1 = the five that work are out, jar: 0 none, 1 shut, 2 open, 3 empty hand,
     jx, jy = where the smallest hand is (from x, y), hand 0..1 = open and shut, low = lamps down, bell = the bell swings, fam = who looks out: { mom: 1, ... }, talk */
  var WL = 820, PATCH = [['#5a9ab0', '#8fd0dc', '#38687c'], ['#e8b84a', '#ffe08a', '#a87a24'], ['#d8604a', '#ff9a80', '#94383c'], ['#8fbf7a', '#c4e8a4', '#5a8450'], ['#c49ad8', '#e8ccf4', '#805c9c'], ['#d8d0c4', '#fffaf0', '#968c88']], CLOTH = ['#e8505a', '#5a9ae0', '#f6c445', '#8fbf5a', '#f4ecf4', '#e88ac0'];
  var WH = (function () { var a = [], x = 26, i; for (i = 0; i < 61; i++) { var back = i % 2, r = i === 0 ? 5 : back ? 12 + hash(i, 5) % 8 : 9 + hash(i, 8) % 13; a.push({ r: r, k: i % 9, c: hash(i, 3) % 6, n: 3 + hash(i, 11) % 6, back: back }); } [0, 1].forEach(function (b) { x = b ? 48 : 24; a.forEach(function (w) { if (w.back !== b) return; w.x = x + w.r; x += w.r * 2 + (b ? 1 : 0.5); }); }); var m0 = Math.max.apply(null, a.map(function (w) { return w.x; })); a[0].x = 8; a.forEach(function (w) { if (w.x > WL - 20) w.x = WL - 20 - hash(w.r, 3) % 30; }); return a; }());
  function wheel(g, w, x, y, q) {   /* no two alike: bus, bike, cart, tea trolley, button, gear, moped, roller skate, record */
    var r = w.r, i, C = PATCH[w.c], k = w.k; D(g, O, x, y, r + 1);
    if (k === 1) { D(g, '#c8d0e0', x, y, r); D(g, '#2a3058', x, y, r - 2); for (i = 0; i < 8; i++) L(g, '#a8b4cc', x, y, x + cos(q + i * 0.785) * (r - 2), y + sin(q + i * 0.785) * (r - 2), 1); }
    else if (k === 2) { D(g, '#8a5a34', x, y, r); D(g, '#4a3040', x, y, r - 3); for (i = 0; i < w.n; i++) L(g, '#c89058', x, y, x + cos(q + i * PI2 / w.n) * (r - 2), y + sin(q + i * PI2 / w.n) * (r - 2), 2); D(g, '#c89058', x, y, 2); }
    else if (k === 4) { D(g, C[0], x, y, r); D(g, C[1], x - 1, y - 1, r - 3); for (i = 0; i < 4; i++) D(g, O, x + cos(q + i * 1.571) * r * 0.36, y + sin(q + i * 1.571) * r * 0.36, 1.4); }
    else if (k === 5) { D(g, '#9aa8bc', x, y, r - 1); for (i = 0; i < 8; i++) D(g, '#9aa8bc', x + cos(q + i * 0.785) * (r - 1), y + sin(q + i * 0.785) * (r - 1), 2); D(g, '#5a6478', x, y, r * 0.4); D(g, '#dfe6ee', x - 1, y - 1, r * 0.2); }
    else if (k === 8) { D(g, '#241c34', x, y, r); D(g, '#3c3054', x, y, r * 0.8); D(g, '#241c34', x, y, r * 0.65); D(g, C[0], x, y, r * 0.42); R(g, C[1], x + cos(q) * r * 0.25, y + sin(q) * r * 0.25, 2, 2); D(g, O, x, y, 1); }
    else { D(g, k === 3 ? '#e8ecf4' : '#3a3448', x, y, r); D(g, C[0], x, y, r * (k === 0 ? 0.55 : 0.68)); D(g, C[1], x - 1, y - 1, r * 0.3); for (i = 0; i < w.n; i++) D(g, C[2], x + cos(q + i * PI2 / w.n) * r * 0.45, y + sin(q + i * PI2 / w.n) * r * 0.45, 1.2); D(g, O, x, y, 1.2); }
  }
  /* what is painted once: his whole long side, WL wide, 128 high; the front is on the right */
  function walterBody() { return F.pic('tw_walter', WL, 150, function (g) {
    var x, y, i, X = function (v) { return WL - v; }, box = function (v, y, w, h, c) { R(g, O, X(v) - w, y, w, h); R(g, c[0], X(v) - w + 1, y + 1, w - 2, h - 2); R(g, c[1], X(v) - w + 1, y + 1, w - 2, 3); R(g, c[2], X(v) - w + 1, y + h - 4, w - 2, 3); }, bolts = function (v, y, w, h) { for (var q of [[4, 4], [w - 6, 4], [4, h - 7], [w - 6, h - 7]]) R(g, O, X(v) - w + q[0], y + q[1], 2, 2); };
    /* the chassis */
    R(g, O, 6, 116, WL - 12, 16); R(g, '#5a5470', 7, 117, WL - 14, 13); R(g, '#8a84a4', 7, 117, WL - 14, 3); for (x = 12; x < WL - 10; x += 14) R(g, '#3a3450', x, 123, 7, 4);
    /* the front of a bus: 0 to 190 */
    box(6, 36, 186, 82, PATCH[1]); R(g, PATCH[1][2], X(192), 88, 186, 4); R(g, '#fff4d0', X(192), 92, 186, 3); for (i = 0; i < 4; i++) { R(g, O, X(48 + i * 44), 48, 36, 30); }
    dots(g, 'LINE 61', X(158), 80, '#7c5414', 1); bolts(6, 36, 186, 82);
    /* a bit of everything that could be useful */
    box(192, 48, 60, 70, PATCH[3]); for (i = 0; i < 4; i++) { R(g, PATCH[3][2], X(246) + 2, 58 + i * 15, 48, 11); R(g, PATCH[3][1], X(246) + 2, 58 + i * 15, 48, 2); D(g, '#f6c445', X(222), 64 + i * 15, 2); }
    box(252, 30, 78, 88, PATCH[0]); for (i = 0; i < 2; i++) { R(g, O, X(288 + i * 36), 44, 30, 32); } bolts(252, 30, 78, 88); R(g, PATCH[0][2], X(322), 88, 64, 20); R(g, PATCH[0][1], X(322), 88, 64, 2);
    box(330, 52, 70, 66, PATCH[4]); D(g, O, X(365), 85, 26); D(g, '#dfe6ee', X(365), 85, 24); D(g, '#2a3050', X(365), 85, 18); for (i = 0; i < 5; i++) D(g, CLOTH[i], X(365) + cos(i * 1.3) * 9, 86 + sin(i * 1.3) * 8, 5); R(g, 'rgba(255,255,255,.35)', X(376), 74, 4, 12);
    box(400, 40, 92, 78, PATCH[2]); for (y = 48; y < 112; y += 9) for (x = 0; x < 6; x++) { R(g, PATCH[2][2], X(489) + x * 15 + (y % 2 ? 0 : 7), y, 13, 1); }
    for (i = 0; i < 2; i++) R(g, O, X(440 + i * 42), 54, 30, 34);
    box(492, 56, 58, 62, PATCH[5]); R(g, '#e8505a', X(546), 74, 50, 10); F.text(g, 'POST', X(521), 98, '#5a4a6a', 13, false);
    /* and the back of a kitchen */
    box(550, 34, 262, 84, ['#e8dcc8', '#fffaf0', '#b0a08c']); for (y = 42; y < 66; y += 8) for (x = 0; x < 32; x++) R(g, (x + y / 8) % 2 ? '#8fd0c8' : '#f8f4e8', X(808) + x * 8, y, 7, 7);
    R(g, O, X(642), 74, 84, 42); R(g, '#f4f0f4', X(641), 75, 82, 40); R(g, O, X(634), 86, 36, 24); R(g, '#ffb050', X(633), 87, 34, 22); R(g, '#ffe0a0', X(633), 87, 34, 6); for (i = 0; i < 4; i++) D(g, '#5a5470', X(588 - i * 9), 82, 2.4); R(g, O, X(630), 66, 22, 9); R(g, '#d8604a', X(629), 67, 20, 8); R(g, O, X(608), 60, 26, 14); R(g, '#8fa8c8', X(607), 61, 24, 12);
    R(g, O, X(740), 80, 90, 36); R(g, '#6ca8a0', X(739), 81, 88, 34); R(g, '#a4dcd0', X(739), 81, 88, 3); for (i = 0; i < 3; i++) { R(g, '#4c7c7c', X(735 - i * 29), 88, 25, 24); D(g, '#f6c445', X(716 - i * 29), 99, 2); } L(g, '#c8d4e4', X(700), 80, X(700), 64, 3); L(g, '#c8d4e4', X(700), 64, X(688), 64, 3); L(g, '#c8d4e4', X(688), 64, X(688), 70, 3);
    for (i = 0; i < 5; i++) { L(g, O, X(800 - i * 12), 42, X(800 - i * 12), 50, 1); D(g, O, X(800 - i * 12), 54, 6 - i % 2); D(g, ['#c87840', '#5a6478', '#d8604a', '#8a90a4', '#c87840'][i], X(800 - i * 12), 54, 5 - i % 2); }
    /* the roof: a gutter with snow in it */
    for (x = 8; x < WL - 8; x += 1) { var v = WL - x, top = v < 192 ? 36 : v < 252 ? 48 : v < 330 ? 30 : v < 400 ? 52 : v < 492 ? 40 : v < 550 ? 56 : 34; R(g, '#8cb0e6', x, top - 3 - sin(x * 0.2), 1, 5); R(g, '#ffffff', x, top - 4 - sin(x * 0.2), 1, 3); }
  }, true); }
  var WINS = [['mom', 30], ['dad', 74], ['shad', 118], ['chenoa', 273], ['annie', 309]];   /* who looks out where (px behind his nose); y 62 of the body */
  /* the family smiles in every picture the game has of them. Where it's quiet they don't: the same picture with its mouth shut */
  var QUIET = 0, MOUTH = { m: [6, 6, 4, 5, 7, 2], s: [5, 7, 4, 4, 0, 0], d: [6, 8, 4, 5, 0, 0], c: [6, 7, 4, 5, 7, 2], annie: [5, 6, 4, 4, 6, 2] };
  function portrait(n, tk) { var im = F.B.sprite(n + 'Stand'), q = MOUTH[n]; if (!im || !QUIET || tk && NOW() % 16 < 8) return im; return F.pic('tw_shut' + n, im.width, im.height, function (g) { g.drawImage(im, 0, 0); g.drawImage(im, q[3], q[1], 1, 1, q[0], q[1], q[2], 1); if (q[5]) R(g, '#7a2038', q[4], q[1], q[5], 1); }); }
  function familyHead(g, who, x, y, face, hop) { var im = portrait({ mom: 'm', dad: 'd', shad: 's', chenoa: 'c', annie: 'annie' }[who]); if (!im) return; g.save(); g.beginPath(); g.rect(x - 16, y - 40, 32, 40); g.clip(); F.flip(g, x, y - 29 + Math.round(sin(NOW() / 22 + who.length) * 0.8) - (hop || 0), face || 1, function (q) { q.drawImage(im, -Math.round(im.width * 0.75), 0, im.width * 1.5, im.height * 1.5); }); g.restore(); }
  function armDraw(g, x0, y0, x1, y1, w, hold) { var mx = (x0 + x1) / 2 + 12, my = Math.min(y0, y1) - 16; [[x0, y0, mx, my], [mx, my, x1, y1]].forEach(function (q) { L(g, O, q[0], q[1], q[2], q[3], w + 2); L(g, '#c89a4a', q[0], q[1], q[2], q[3], w); L(g, '#f4cc80', q[0], q[1], q[2], q[3], 1); }); D(g, O, mx, my, w * 0.8 + 1); D(g, '#8b98ac', mx, my, w * 0.8); D(g, O, x1, y1, w * 0.8 + 1); D(g, '#c8d0dc', x1, y1, w * 0.8); if (hold) hold(g, x1, y1); }
  /* the smallest hand: three fingers. o: 0 shut, 1 open */
  function handDraw(g, x, y, o, z, up) { z = z || 1; x = Math.round(x); y = Math.round(y); var F3 = [], n = (4 + 7 * o) * z; for (var e of [-1, 0, 1]) { var a = (up ? -1.571 : 1.571) + e * (0.75 + 0.1 * o); F3.push([Math.round(x + cos(a) * n), Math.round(y + sin(a) * n)]); } F3.forEach(function (q) { L(g, O, x, y, q[0], q[1], 4); }); F3.forEach(function (q) { L(g, '#f0f4fa', x, y, q[0], q[1], 2); }); D(g, O, x, y, 3.6 * z); D(g, '#f4cc80', x, y, 2.6 * z); }
  function gripDraw(g, x, y, z) { for (var e of [-1, 1]) for (var q of [[O, 4], ['#dfe6ee', 2]]) { L(g, q[0], x, y, x + e * 11 * z, y + 1 * z, q[1] * z); L(g, q[0], x + e * 11 * z, y + 1 * z, x + e * 10 * z, y + 10 * z, q[1] * z); } D(g, O, x, y, 4.6 * z); D(g, '#f4cc80', x, y, 3.4 * z); }
  function jarDraw(g, x, y, z, st) { R(g, O, x - 11 * z, y - 26 * z, 22 * z, 27 * z); R(g, '#a8d4dc', x - 10 * z, y - 25 * z, 20 * z, 25 * z); R(g, '#7ab0bc', x - 10 * z, y - 25 * z, 20 * z, 9 * z); if (st < 3) rock(g, x, y - 8 * z, z); R(g, '#ffffff', x - 8 * z, y - 22 * z, 2 * z, 16 * z); R(g, '#fff6e4', x - 6 * z, y - 21 * z, 13 * z, 8 * z); F.text(g, '1', x, y - 16.5 * z, '#8a3a40', 7 * z, false); if (st < 2) { R(g, O, x - 12 * z, y - 30 * z, 24 * z, 6 * z); R(g, '#e8505a', x - 11 * z, y - 29 * z, 22 * z, 4 * z); } }
  function vestSmall(g, x, y, z, a) { var p = F.pic('tw_vest' + z, 16 * z, 14 * z, function (g) { var u = z, C = ['#f8d4b4', '#fff0dc', '#e8b088']; P4(g, C[0], [[3 * u, 0], [6 * u, 0], [8 * u, 3.4 * u], [10 * u, 0], [13 * u, 0], [14 * u, 5 * u], [14 * u, 13 * u], [2 * u, 13 * u], [2 * u, 5 * u]]); R(g, C[1], 2 * u, 5 * u, u, 8 * u); R(g, C[1], 3 * u, 0, u, 4 * u); R(g, '#f0b484', 2 * u, 9.4 * u, 12 * u, 1.6 * u); R(g, '#fff8e4', 2 * u, 7 * u, 12 * u, 1.4 * u); R(g, C[2], 7.7 * u, 3.4 * u, Math.max(1, 0.5 * u), 9.6 * u); R(g, '#ffffff', 9 * u, 4 * u, 4 * u, 2.2 * u); if (u > 1) { F.text(g, '1', 11 * u, 5.2 * u, '#a06a48', 7, false); L(g, C[2], 3 * u, 12 * u, 5 * u, 11 * u, 1); R(g, C[1], 4 * u, 11.6 * u, 3, 2); } }); g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(a || 0); g.drawImage(p, -p.width >> 1, 0); g.restore(); }
  function walterDraw(g, x, y, o) {
    o = o || {}; var t = NOW(), i, w, X, bob = o.v ? sin(t / 4) * 1 : 0, sink = (o.sink || 0) * 7, top = y - 150 + 18 + sink + bob;
    /* wheels at the back first, then his side, then the ones in front */
    for (w of WH) if (w.back) wheel(g, w, x - w.x, y - w.r, (o.roll || 0) / w.r);
    /* the mast, with his washing on it */
    var mx = x - 232, my = top - 116; R(g, O, mx - 4, my, 9, top + 50 - my); R(g, '#8b98ac', mx - 3, my, 7, top + 50 - my); R(g, '#dfe6ee', mx - 3, my, 2, top + 50 - my); D(g, O, mx, my - 4, 6); D(g, '#e8505a', mx, my - 4, 5);
    /* a dish that listens, on the kitchen */
    P4(g, O, [[x - 640, top + 4], [x - 604, top - 40], [x - 596, top - 6]]); P4(g, '#dfe6ee', [[x - 637, top + 3], [x - 605, top - 37], [x - 598, top - 7]]); L(g, '#8b98ac', x - 616, top - 12, x - 596, top - 34, 2); D(g, '#8fe85a', x - 595, top - 36, 2);
    /* the church bell */
    for (i of [-20, 18]) { R(g, O, x - 446 + i, top - 26, 5, 70); R(g, '#b8604a', x - 445 + i, top - 26, 3, 70); } P4(g, O, [[x - 474, top - 24], [x - 445, top - 48], [x - 416, top - 24]]); P4(g, '#7a3a4a', [[x - 470, top - 25], [x - 445, top - 46], [x - 420, top - 25]]); g.save(); g.translate(x - 445, top - 23); g.rotate((o.bell || 0) * sin(t / 9) * 0.5); P4(g, O, [[-5, 0], [5, 0], [14, 24], [-14, 24]]); P4(g, '#e0a83a', [[-4, 1], [4, 1], [12, 22], [-12, 22]]); R(g, '#ffe08a', -4, 5, 3, 14); R(g, O, -15, 22, 30, 4); D(g, O, 0, 28, 3); g.restore();
    /* the truck, bolted on, upside down: could be useful */
    g.save(); g.translate(x - 158, top + 16); g.scale(1, -1); g.drawImage(truckPic(), -52, -2); g.restore(); for (i of [-40, 34]) { R(g, O, x - 158 + i, top + 11, 9, 9); R(g, '#c8d0dc', x - 157 + i, top + 12, 7, 7); }
    g.drawImage(walterBody(), Math.round(x - WL), Math.round(top));
    /* the windows, and who looks out */
    for (w of WINS) { X = Math.round(x - w[1]); var ww = w[1] > 200 ? 28 : 34, wy = Math.round(top + (w[1] > 200 ? 45 : 49)), wh = w[1] > 200 ? 30 : 28; R(g, '#ffd884', X - ww / 2, wy, ww, wh); R(g, '#fff4c4', X - ww / 2, wy, ww, 5); if (o.fam && o.fam[w[0]] !== 0) { g.save(); g.beginPath(); g.rect(X - ww / 2, wy, ww, wh); g.clip(); familyHead(g, w[0], X, wy + wh + 5, 1, (o.wave ? Math.abs(sin(t / 6 + w[1])) * 3 : 0)); g.restore(); } R(g, 'rgba(255,255,255,.25)', X - ww / 2 + 3, wy, 3, wh); }
    /* the washing: a line from the mast to a pole over his front, and right under the lamp hangs the last thing */
    var x1 = x + 22, y1 = top - 8; L(g, O, x - 8, top + 38, x1, y1, 4); L(g, '#c8d0dc', x - 8, top + 38, x1, y1, 2); var line = function (u) { return [mx + (x1 - mx) * u, my + 14 + (y1 - my - 14) * u + sin(u * 3.14) * 12]; }; for (i = 0; i < 40; i++) { var a = line(i / 40), b = line((i + 1) / 40); L(g, '#e8ecf8', a[0], a[1], b[0], b[1], 1); }
    for (i = 0; i < 12; i++) { a = line(0.05 + i * 0.075); g.save(); g.translate(a[0], a[1]); g.rotate(sin(t / 16 + i * 0.8) * 0.14 + (o.v ? 0.25 : 0)); if (i === 3) { R(g, O, -14, 0, 28, 24); R(g, '#f4ecf4', -13, 1, 26, 22); R(g, '#c8b8d8', -13, 14, 26, 2); } else g.drawImage(F.garment(i * 2 + 1), -9, 0, 18, 18); g.restore(); } a = line(0.955); if (o.vest !== 0) vestSmall(g, a[0], a[1], 1, sin(t / 18) * 0.12);
    for (i = 0; i < 4; i++) { X = mx - 14 - i * 22; g.save(); g.translate(X, my + 20 + i * 16); g.rotate(sin(t / 15 + i) * 0.13); g.drawImage(F.garment(i * 3 + 2), -9, 0, 18, 18); g.restore(); } L(g, '#e8ecf8', mx, my + 12, mx - 90, my + 78, 1);
    for (w of WH) if (!w.back) wheel(g, w, x - w.x, y - w.r, (o.roll || 0) / w.r);
    /* the five that work */
    if (o.arms > 0) { var A = o.arms; [[60, 40, 34, -40, function (g, x, y) { L(g, '#c8d0dc', x - 6, y + 6, x + 8, y - 10, 3); D(g, '#c8d0dc', x + 9, y - 11, 4); D(g, O, x + 11, y - 13, 2); }], [110, 40, -8, -66, function (g, x, y) { D(g, O, x + 4, y - 4, 8); D(g, '#5a6478', x + 4, y - 4, 7); L(g, '#8a5a34', x, y, x - 10, y + 8, 3); }], [180, 30, -70, -78, function (g, x, y) { L(g, '#c89058', x, y + 10, x + 4, y - 22, 2); P4(g, '#f0c860', [[x - 2, y - 22], [x + 10, y - 22], [x + 14, y - 34], [x - 6, y - 34]]); }], [240, 40, -150, -60, function (g, x, y) { R(g, O, x - 5, y - 11, 12, 10); R(g, '#f4f0f4', x - 4, y - 10, 10, 8); R(g, '#e8505a', x - 4, y - 7, 10, 2); }], [320, 40, -210, -76, function (g, x, y) { R(g, '#f6c445', x - 2, y - 12, 4, 12); g.drawImage(F.garment(4), x - 9, y - 14, 16, 16); }]].forEach(function (q, k) { var u = clamp(A * 2.4 - k * 0.3, 0, 1); if (u <= 0) return; armDraw(g, x - q[0], top + q[1], x - q[0] + (q[0] + q[2] * 1) * u * 0.6 + sin(t / 14 + k) * 2, top + q[1] + (q[3] - q[1] + 40) * u + sin(t / 11 + k * 2) * 2, 5, u > 0.7 ? q[4] : null); }); }
    /* the front of a bus, on a neck. Where the number should be it says what he's thinking */
    var nk = o.neck || 0, hx = x + 14 + nk * 38, hy = top + 12 + nk * 86 + (o.nod ? sin(o.nod) * 4 : 0), z = 0.72, bl = t % 190 < 7; for (i of [[15, O], [11, '#c89a4a']]) { L(g, i[1], x - 8, top + 92, hx - 8, hy + 10, i[0]); } for (i = 0; i < 5; i++) { a = i / 5; R(g, '#8a6430', x - 9 + hx * a - x * a, top + 87 + (hy - top - 82) * a, 3, 11); }
    o.hx = hx = Math.round(hx); o.hy = hy = Math.round(hy); g.save(); g.translate(hx, hy); R(g, O, -34, -26, 68, 55); R(g, '#e8b84a', -33, -25, 66, 53); R(g, '#ffe08a', -33, -25, 66, 2); R(g, '#a87a24', -33, 24, 66, 4); R(g, O, -31, -22, 62, 11); R(g, '#1a1428', -30, -21, 60, 9); dots(g, o.sign || '61', 0, -20, '#ffc46a', 1);
    R(g, O, -31, -9, 62, 19); R(g, '#9ad0e0', -30, -8, 60, 17); R(g, '#c8ecf4', -30, -8, 60, 4); R(g, O, -1, -9, 2, 19); var lk = o.look || [0, 0], lid = bl ? 1 : o.lid || 0; for (i of [-15, 15]) { D(g, O, i, 1, 8); D(g, '#ffffff', i, 1, 7); X = i + Math.round(lk[0] * 3); var ey0 = 1 + Math.round(lk[1] * 3); D(g, O, X, ey0, 3); R(g, '#ffffff', X - 2, ey0 - 2, 2, 2); if (lid) { R(g, '#c8a04a', i - 8, -7, 17, Math.round(15 * lid * 0.62)); R(g, O, i - 8, -7 + Math.round(15 * lid * 0.62), 17, 1); } var s = i < 0 ? 1 : -1; L(g, O, i - 7 * s, -7, i, -9, 2); L(g, O, i, -9, i + 6 * s, -10, 2); }
    for (i of [-25, 25]) { D(g, O, i, 17, 5); D(g, o.low ? '#c89a60' : '#fff6c0', i, 17, 4); D(g, o.low ? '#e0b880' : '#ffffff', i - 1, 16, 1.5); } R(g, O, -15, 13, 30, 10); for (i = 0; i < 6; i++) R(g, '#c9d4dc', -13 + i * 5, 14 + (o.talk && (t >> 2) % 6 === i ? 2 : 0), 3, 7); g.restore(); if (!o.low) { glow(g, hx - 25, hy + 17, 15, 'rgba(255,246,200,.7)', 0.5); glow(g, hx + 25, hy + 17, 15, 'rgba(255,246,200,.7)', 0.5); }
    /* the smallest arm. It is always shut */
    if (o.jar) { X = x + (o.jx == null ? -14 : o.jx); var Y = y + (o.jy == null ? -30 : o.jy), ex = x - 40 + (X - x + 40) * 0.3, ey = Math.min(y - 34, Y) - 6; D(g, O, x - 40, y - 30, 5); D(g, '#8b98ac', x - 40, y - 30, 4); if (o.raise) { L(g, O, x - 40, y - 30, X, Y + 4, 5); L(g, '#c89a4a', x - 40, y - 30, X, Y + 4, 3); L(g, '#f4cc80', x - 40, y - 30, X, Y + 4, 1); } else { L(g, O, x - 40, y - 30, ex, ey, 5); L(g, O, ex, ey, X, Y - (o.jar < 3 ? 8 : 0), 5); L(g, '#c89a4a', x - 40, y - 30, ex, ey, 3); L(g, '#c89a4a', ex, ey, X, Y - (o.jar < 3 ? 8 : 0), 3); D(g, '#8b98ac', ex, ey, 2.5); } if (o.jar < 3) { jarDraw(g, X, Y + 18, 0.62, o.jar); gripDraw(g, X, Y - 4, 0.8); } else handDraw(g, X, Y, o.hand || 0, 1.1, o.raise); }
  }
  function truckPic() { return F.pic('tw_truck', 104, 46, function (g) { R(g, '#8b979c', 2, 4, 64, 28); R(g, '#dfe5e4', 2, 4, 64, 4); R(g, '#c3cace', 2, 10, 64, 8); R(g, '#66727a', 2, 27, 64, 5); R(g, '#ff7a59', 22, 13, 20, 9); R(g, '#fff3dc', 26, 16, 12, 2); R(g, '#e8505a', 68, 8, 20, 24); R(g, '#ff8a80', 68, 8, 20, 3); R(g, '#e8505a', 88, 18, 12, 14); R(g, '#ff8a80', 88, 18, 12, 2); R(g, O, 72, 12, 13, 9); R(g, '#8a78a8', 73, 13, 11, 7); R(g, '#3a3f4a', 2, 32, 98, 4); R(g, '#ffe9a0', 98, 22, 2, 4); for (var x of [14, 30, 82]) { D(g, '#22222e', x, 38, 7); D(g, '#c3cace', x, 38, 3); } }); }

  /* ======== THE PLACE ======== */
  /* looking back: the whole road, from home to here, with twenty-six lamps on it. 620 wide, 330 high */
  var ROADP = function (u) { return [70 + 60 * sin(u * 7.2 + 0.9) * (0.6 + u) + u * 330, 58 + 210 * Math.pow(u, 1.9), 0.1 + 1.1 * Math.pow(u, 2.4)]; };
  function globe(g, x, y, r, C, st) { for (var v = -r; v <= r; v++) for (var u = -r; u <= r; u++) { var z = (u * u + v * v) / (r * r); if (z > 1) continue; var t = -u / r * 0.4 - v / r * 0.7 + Math.sqrt(1 - z) * 0.5 + (st ? 0.12 * sin(v * st + sin(u * 0.1)) : 0); R(g, C[t > 0.62 ? 0 : t > 0.22 ? 1 : t > -0.12 ? 2 : 3], x + u, y + v, 1, 1); } }
  function vista() { return F.pic('tw_vista', 620, 330, function (g) {
    var i, p, q, z, k; p = ROADP(0); globe(g, p[0] - 22, p[1] - 14, 11, ['#8cd0f8', '#4c98e0', '#3478c4', '#205494']); V(g, '#6cc088', p[0] - 25, p[1] - 17, 5, 3); V(g, '#6cc088', p[0] - 18, p[1] - 9, 4, 2); V(g, '#ffffff', p[0] - 22, p[1] - 24, 6, 2);
    globe(g, 214, 46, 20, ['#eef4f6', '#cddbe6', '#a8bed4', '#7a92ba']); for (i = 0; i < 6; i++) V(g, '#98aeca', 206 + (i * 17) % 24, 38 + (i * 11) % 20, 2 + i % 3, 1.5 + i % 2); globe(g, 34, 118, 34, ['#ffd090', '#f49860', '#dc6c50', '#94384c'], 0.22);
    var ring = function (back) { for (i = 0; i < 13; i++) for (k = 0; k < 420; k++) { var w = k / 420 * PI2, a = 62 + i * 3.6, Y = sin(w) * a * 0.24, X = cos(w) * a; if (sin(w) < 0 !== back || i === 5) continue; R(g, ['#ffd0f0', '#e08cd8', '#fff0c8', '#a868d8', '#8ce8f0'][i % 5], 330 + X * 0.985 - Y * 0.17, 100 - X * 0.17 + Y * 0.985, 2, 1); } }; ring(true); globe(g, 330, 100, 42, ['#fff0d0', '#ffc49c', '#ee9890', '#9c5494'], 0.5); ring(false);
    R(g, '#5c2854', 96, 150, 62, 180); R(g, '#8c4470', 96, 150, 3, 180); for (i = 0; i < 9; i++) { R(g, '#e8a088', 96, 166 + i * 20, 62, 2); for (k = 0; k < 6; k++) { z = 4 + hash(i, k) % 7; R(g, mix(F.HUES[hash(i, k + 3) % 8], '#a05080', 0.35), 101 + k * 9, 166 + i * 20 - z, 6, z); } }
    for (i = 0; i < 260; i++) { p = ROADP(i / 260); q = ROADP((i + 1) / 260); z = p[2]; P4(g, '#182050', [[p[0] - 22 * z, p[1] + 3 * z], [p[0] + 22 * z, p[1] + 3 * z], [q[0] + 22 * q[2], q[1] + 1.4 + 3 * z], [q[0] - 22 * q[2], q[1] + 1.4 + 3 * z]]); P4(g, i > 200 ? '#c8dcf8' : i > 150 ? '#c89478' : i > 100 ? '#8c70c8' : i > 50 ? '#b4706c' : '#8ca0c0', [[p[0] - 22 * z, p[1]], [p[0] + 22 * z, p[1]], [q[0] + 22 * q[2], q[1] + 1.4], [q[0] - 22 * q[2], q[1] + 1.4]]); if (i % 4 === 0) R(g, '#ffe48c', p[0] - z, p[1], Math.max(1, 2 * z), Math.max(1, q[1] - p[1])); }
  }, true); }
  /* the lamps of the vista are live: they jump, they can be counted. n: so many are counted already */
  function vistaDraw(g, x, y, o) {
    g.drawImage(vista(), Math.round(x), Math.round(y)); for (var i = 0; i < 26; i++) { var p = ROADP((i + 0.6) / 26), z = p[2], n = i % 2 ? 1 : -1, X = x + p[0] + n * 28 * z, Y = y + p[1] - (o.jump ? Math.abs(sin(o.jump * 0.35 + i * 0.4)) * 9 * z * Math.min(1, o.jump / 10) : 0), h = 58 * z, on = o.n == null || i < o.n; R(g, '#2c3c6c', X - z, Y - h, Math.max(1, 2.4 * z), h); if (z > 0.34 && !o.calm) g.drawImage(F.owlPic('sit', i % 3), X - 12 * z, Y - h - 17 * z, 24 * z, 18 * z); var lx = X - n * 10 * z; glow(g, lx, Y - h * 0.84, 6 + 22 * z + (o.n != null && on && i === o.n - 1 ? 10 : 0), 'rgba(255,224,130,.9)', on ? 0.85 : 0.5); D(g, on ? '#ffffff' : '#ffe48c', lx, Y - h * 0.84, Math.max(1, 3.4 * z)); if (on && o.n != null) glow(g, lx, Y - h * 0.84, 5 + 9 * z, 'rgba(255,255,255,.9)', 0.6); }
    /* something with sixty-one wheels, still small */
    if (o.w != null) { for (i = 0; i < 30; i++) { p = ROADP(clamp(o.w - i * 0.006, 0, 1)); z = p[2]; R(g, i ? ['#e8b84a', '#5a9ab0', '#d8604a', '#8fbf7a', '#d8d0c4'][Math.floor(i / 3) % 5] : '#ffe08a', x + p[0] - 4 * z, y + p[1] - 13 * z, Math.max(2, 9 * z), Math.max(2, 12 * z)); R(g, O, x + p[0] - 4 * z, y + p[1] - 2 * z, Math.max(1, 3 * z), Math.max(1, 3 * z)); } p = ROADP(o.w); glow(g, x + p[0] + 3, y + p[1] - 5 * p[2], 5 + 10 * p[2], 'rgba(255,250,200,.9)', 0.9); }
  }
  function sky(g, x0, y0, W, H, c, z) {
    var q = g.createLinearGradient(0, y0, 0, y0 + H), i; ['#040820', '#0c1a4c', '#243478', '#54509c', '#b47ca8'].forEach(function (c, i) { q.addColorStop(i / 4, c); }); g.fillStyle = q; g.fillRect(x0 - 2, y0 - 2, W + 4, H + 4);
    for (i = 0; i < 150; i++) { var X = x0 + ((hash(i, 3) - c[0] * 0.05) % (W + 8) + W + 8) % (W + 8), Y = y0 + ((hash(i, 9) - c[1] * 0.04) % H + H) % H, tw = (NOW() + i * 23) % 210 < 9; R(g, i % 5 ? '#b8ccf8' : '#ffffff', X, Y, i % 13 ? 1 : 2, i % 13 ? 1 : 2); if (tw) { R(g, '#ffffff', X - 1, Y, 3, 1); R(g, '#ffffff', X, Y - 1, 1, 3); } }
    if (!B.lite) for (var k = 0; k < 2; k++) for (i = 0; i < W; i += 6) { var e = 0.5 + 0.5 * sin((i + c[0] * 0.1) / 43 + NOW() / 80 + k * 2) * sin(i / 19 - NOW() / 120), top = y0 + H * 0.1 + k * 18 + 12 * sin(i / 63 + NOW() / 100 + k); if (e < 0.15) continue; for (var p = 0; p < 6; p++) { g.fillStyle = (k ? 'rgba(180,130,255,' : 'rgba(110,255,190,') + (e * 0.2 * (1 - p / 6)).toFixed(2) + ')'; g.fillRect(x0 + i, top + p * 11, 6, 11); } }
  }
  /* the post at the end of the road: its foot at (x, 0), the lamp to the left of it; owl: the pose of who sits on it */
  function postDraw(g, x, y, o) { o = o || {}; var j = o.jump || 0; y = y - j; R(g, O, x - 4, y - 128, 8, 128); R(g, '#3c4c80', x - 3, y - 128, 6, 128); R(g, '#8ca8e0', x - 3, y - 128, 2, 128); R(g, O, x - 9, y - 7, 18, 8); R(g, '#3c4c80', x - 8, y - 6, 16, 6); R(g, '#8ca8e0', x - 8, y - 6, 16, 1); for (var q of [40, 90]) { R(g, O, x - 5, y - q, 10, 5); R(g, '#a8c0f0', x - 4, y - q + 1, 8, 1); } R(g, O, x - 11, y - 131, 22, 5); R(g, '#ffd880', x - 10, y - 130, 20, 2); L(g, O, x - 2, y - 122, x - 20, y - 128, 5); L(g, '#8ca8e0', x - 2, y - 122, x - 20, y - 128, 2); P4(g, O, [[x - 38, y - 106], [x - 31, y - 122], [x - 17, y - 122], [x - 10, y - 106]]); P4(g, '#d89830', [[x - 36, y - 107], [x - 30, y - 121], [x - 18, y - 121], [x - 12, y - 107]]); P4(g, '#ffe08c', [[x - 36, y - 107], [x - 30, y - 121], [x - 26, y - 121], [x - 30, y - 107]]); D(g, '#fff6d0', x - 24, y - 105, 6); D(g, '#ffffff', x - 25, y - 106, 4);
    var im = F.owlPic(o.owl || ((NOW() + x) % 200 < 7 ? 'shut' : 'sit'), 1); g.drawImage(im, x - 18, y - 155 + (o.owl ? 0 : Math.floor(NOW() / 40) % 2), 36, 28); }
  function lampLight(g, x, y) { glow(g, x - 24, y - 105, 66, 'rgba(255,226,140,.9)', 0.6); g.globalAlpha = 0.1; for (var i = 0; i < 3; i++) P4(g, '#fff0b0', [[x - 34, y - 102], [x - 14, y - 102], [x + 40 + i * 22, y + 6], [x - 88 - i * 22, y + 6]]); g.globalAlpha = 1; }
  /* snow, trodden hard; prints; and under it the ribs, down into the mist. From a to b */
  function ground(g, a, b, seed) {
    var x, i; a = Math.floor(a); for (x = a - a % 2; x < b; x += 2) { var e = Math.round(1.6 * sin(x * 0.09) + 1.1 * sin(x * 0.23)); R(g, '#8cacdf', x, -1 - e * 0.5, 2, 24); R(g, '#c0d6f6', x, -1 - e * 0.5, 2, 19); R(g, '#dfeafc', x, -1 - e * 0.5, 2, 11); R(g, '#ffffff', x, -1 - e * 0.5, 2, 2); }
    for (i = Math.floor(a / 9); i * 9 < b; i++) { x = i * 9 + hash(i, 4) % 4; R(g, '#93b0e0', x, 4 + hash(i, 6) % 9, 4, 2); R(g, '#93b0e0', x + 1, 3 + hash(i, 6) % 9, 2, 1); if (i % 11 === 3) { V(g, '#a4c0ea', x, 13, 15, 3); V(g, '#93b0e0', x, 13, 12, 2); } }
    R(g, '#5c7cb8', a, 22, b - a, 5); R(g, '#2c4480', a, 27, b - a, 7); for (i = Math.floor(a / 22); i * 22 < b; i++) { L(g, '#2c4480', i * 22, 33, i * 22 + 22, 46, 2); L(g, '#2c4480', i * 22 + 22, 33, i * 22, 46, 2); P4(g, '#d8ecff', [[i * 22 + 3, 26], [i * 22 + 7, 26], [i * 22 + 5, 34 + hash(i, 2) % 8]]); } R(g, '#5c7cb8', a, 46, b - a, 3); R(g, '#2c4480', a, 49, b - a, 4);
    var q = g.createLinearGradient(0, 30, 0, 90); q.addColorStop(0, 'rgba(100,92,164,0)'); q.addColorStop(1, 'rgba(100,92,164,.9)'); g.fillStyle = q; g.fillRect(a, 30, b - a, 600);
  }

  /* ---- Kinan, as the game draws him ---- */
  function kid(g, x, y) { var P = B.P; g.save(); g.translate(Math.round(x) - (P.x + 5 - B.camX), Math.round(y) - (P.y + P.h)); B.kid(); g.restore(); }
  function shadow(g, x, w) { V(g, 'rgba(60,84,150,.4)', x, 2, w, 2); }

  /* ======== WHAT IS SAID ======== */
  var CUES = 420, talk = F.AT(CUES, [
    ['KINAN', 'I brought you... some light.', 2.2],                                   /* 0 */
    ['KINAN', 'So you can come back tomorrow. And look some more.', 2.6],
    ['PIM', 'Did you say sorry to the owls?', 1.8],
    ['KINAN', 'Twenty-six times.', 1.6],
    ['PIM', 'What\'s THAT?', 1.2],
    ['WALTER', 'SAME. IT IS PAST SIX. I WAS WORRIED, SO I CAME.', 3],                  /* 5 */
    ['WALTER', 'I COULD NOT FIND THE BEND. THEN SOMEBODY PUT A LAMP ON.', 3.2],
    ['MOM', 'KINAN! An OWL told me where you were!', 2.2],
    ['DAD', 'The truck couldn\'t do the bend! So HE picked us up!', 2.6],
    ['DAD', 'He says it COULD BE USEFUL!', 1.8],
    ['KINAN', 'Walter? ...Whose is that?', 2],                                         /* 10 */
    ['WALTER', 'IT DOES NOT FIT ME ANY MORE.', 2.4],
    ['GLITCHY', 'Come. I walk you.', 1.8],
    ['GLITCHY', 'Helped.', 1.4],
    ['PIM', 'You got BIG.', 1.6],
    ['WALTER', 'YOU A BIT.', 1.6],                                                     /* 15 */
    ['PIM', 'Why didn\'t you come BACK?', 2],
    ['WALTER', 'TEACHER SAID, IF YOU ARE LOST, STAY WHERE YOU ARE.', 3],
    ['WALTER', 'I STAYED. I ONLY DROVE IN A CIRCLE.', 2.6],
    ['MISS TALLY', 'I did say that.', 2],
    ['MISS TALLY', 'And I went on looking for somebody little.', 2.8],                 /* 20 */
    ['MOM', 'I know. You do.', 1.8],
    ['PIM', 'You\'ve got the biggest phone in the SKY! You could\'ve CALLED!', 2.8],
    ['WALTER', 'I DID NOT KNOW THE NUMBER.', 1.9],
    ['PIM', 'And we shone the light on you! A HUNDRED times! You were supposed to put your HAND up!', 3.8],
    ['WALTER', 'I SAW IT. EVERY NIGHT. MY HANDS WERE FULL.', 2.8],                     /* 25 */
    ['PIM', 'ALL of them?', 1.2],
    ['WALTER', 'FIVE FOR WORK. ONE FOR THE ROCK.', 2.4],
    ['PIM', 'What rock?', 1.2],
    ['WALTER', 'THE ONE I WENT TO GET.', 2],
    ['PIM', '...You could\'ve put it DOWN.', 2],                                       /* 30 */
    ['WALTER', 'IT IS YOURS.', 1.8],
    ['PIM', 'Is it a good one?', 1.8],
    ['WALTER', 'IT IS THE BEST ONE. I HAVE CHECKED FOUR THOUSAND AND SIXTEEN.', 3.6],
    ['MISS TALLY', '...seventeen. Eighteen. Nineteen.', 3],
    ['MISS TALLY', 'And one is twenty.', 2.6],                                         /* 35 */
    ['MISS TALLY', 'I took a little one out of a window tonight, because he had his hand up.', 3.6],
    ['MISS TALLY', 'I never asked whose he was. I, of all people.', 2.8],
    ['MOM', 'No, you didn\'t.', 1.8],
    ['MOM', 'Next time you ring the bell. There\'ll be coffee.', 2.6],
    ['MISS TALLY', 'New rules, class. If you\'re lost, stay where you are, and make a LOT of noise.', 3.6],   /* 40 */
    ['MISS TALLY', 'And if you want to go and help somebody, you ask at home FIRST. Not on a pillow.', 3.8],
    ['GLITCHY', 'Sorry, Mom.', 1.4],
    ['KINAN', 'Me too. I told an owl.', 1.8],
    ['OWL', 'I thought it worked very well.', 2],
    ['SAME', '...SAME.', 1.4],                                                         /* 45 */
    ['GLITCHY', 'Home now?', 1.4],
    ['KINAN', 'Home now.', 1.4],
    ['MOM', 'Is that jacket zipped UP?', 1.6],
    ['MISS TALLY', 'We\'ll walk you. It\'s only polite.', 2.2]
  ]);

  /* ======== THE FILM ======== where everybody stands at the start */
  var PLACE = function (i) { return [60 + i * 11 + (i % 2) * 2, i % 2 ? 5 : 0]; };   /* the class: two by two, along the rope */
  var gust = function (v) { F.B.AudioSys.noise(1.6, { vol: v || 0.02, freq: 500, filter: 'bandpass' }); };
  var clank = function (v) { F.B.AudioSys.tone(90 + hash(NOW(), 3) % 60, 0.12, { type: 'square', vol: 0.03 * (v || 1) }); F.B.AudioSys.noise(0.06, { vol: 0.05 * (v || 1), freq: 1400 }); };
  var bong = function (v) { [131, 262, 330, 392].forEach(function (f, i) { F.B.AudioSys.tone(f, 2.6 - i * 0.4, { type: 'sine', vol: (v || 0.12) / (1 + i * 0.8) }); }); };
  function word(S, x, y, w, c, n, z) { S.words.push({ x: x, y: y, w: w, c: c, t: 0, n: n || 60, z: z || 9 }); }
  function hopAll(S, v) { for (var i = 0; i < 18; i++) S.cl[i].v = (v || 2.4) + hash(i, NOW()) % 10 / 14; S.pim.v = v || 2.6; S.gl.v = v || 2.4; S.sm.v = (v || 2.4) * 0.8; S.ki.v = (v || 2.4) * 0.9; }
  var turn = function (S, x, y) { S.look = [x, y || 0]; };   /* where the class looks */
  var STEPS = [
    /* ---- 8. A road ---- */
    [null, 150, { cam: [96, -62, 1], cut: 1, do: function (S, k) { S.fade = 1 - ease(6, 80, k); if (k === 1) { S.hide = 1; S.pant = 1; S.ta.hide = 1; } S.ki.x = -2; if (k % 46 === 20) F.tone(230, 0.16, 'sine', 0.03, 170); } }],
    [0, 60, { cam: [26, -21, 2.8], do: function (S, k) { if (k === 40) S.pant = 0; } }],
    [1, 100, { cam: [74, -44, 1.6], slow: 0.03, do: function (S, k) { var n = Math.floor(k / 5); if (k % 5 === 0 && n < 18) { S.cl[n].hide = 0; note(72 + [0, 4, 7, 12, 16][n % 5], 0.16, 0.025, 'sine'); } if (k === 92) { S.pim.hide = 0; } if (k === 60) S.ta.hide = 0; turn(S, -1); } }],
    /* she looks back along the road. We see what she sees */
    [null, 210, { shot: 'vista', do: function (S, k) { if (k === 1) { S.vi = {}; gust(0.03); } if (k === 40) [60, 67, 72, 76].forEach(function (m, i) { note(m, 2.4, 0.035, 'sine', i * 0.24); }); } }],
    [null, 96, { cam: [120, -78, 1.5], cut: 1, do: function (S, k) { S.ta.nose = k < 80 ? 1 : 0; if (k === 34) { F.B.AudioSys.tone(180, 0.5, { type: 'sawtooth', vol: 0.09, slide: 120 }); F.B.AudioSys.tone(243, 0.5, { type: 'square', vol: 0.05, slide: 160 }); word(S, 150, -150, 'HOOONK', '#ffe27a', 50, 15); hopAll(S, 3); S.shake = 8; S.ljump = 20; } } }],
    [2, 50, { cam: [26, -13, 4], cut: 1, do: function (S, k) { S.pim.face = -1; S.pim.look = [-1, -1]; S.ki.f = 1; S.gl.face = -1; } }],
    [3, 60, { cam: [6, -13, 5] }],
    [null, 128, { shot: 'vista', do: function (S, k) { S.vi = { n: clamp(Math.floor((k - 14) / 3.4), 0, 26) }; if (k > 14 && k < 14 + 89 && Math.floor((k - 14) / 3.4) !== Math.floor((k - 15) / 3.4)) note(64 + Math.floor((k - 14) / 3.4) % 13 * 2, 0.12, 0.03, 'sine'); } }],
    [null, 54, { cam: [40, -11, 5], cut: 1, do: function (S, k) { S.pim.nod = k < 40 ? Math.abs(sin(k / 5)) * 2 : 0; if (k === 1) S.words = []; } }],
    [4, 50, { cam: [40, -14, 4], do: function (S, k) { S.pim.look = [-1, -1]; if (k === 1) S.pim.v = 2; } }],
    [null, 190, { shot: 'vista', do: function (S, k) { S.vi = { w: 0.12 + ease(0, 190, k) * 0.86, jump: k > 60 ? 6 + (k - 60) * 0.1 : 0 }; if (k % 11 === 0) clank(0.4 + k / 190); if (k === 50) bong(0.05); if (k === 130) bong(0.09); } }],
    [null, 210, { cam: [-70, -84, 1], cut: 1, do: function (S, k) { var W = S.wa; W.on = 1; W.x = -640 + ease(0, 104, k) * 400 + ease(128, 176, k) * 112; W.v = k < 100 || k > 128 && k < 172 ? 1 : 0; turn(S, -1, -1); S.pim.back = ease(30, 90, k) * 8; S.ki.f = -1; S.gl.face = -1; S.owl = 'wide'; if (W.v && k % 9 === 0) clank(1.4); if (k === 104 || k === 176) { F.tone(700, 0.3, 'sawtooth', 0.03, 300); word(S, W.x, -130, k === 104 ? 'SKRRRK' : 'TSSSS', '#c8d0dc', 40, 11); } if (k === 118 || k === 186) { W.bell = 1; bong(0.13); word(S, W.x - 380, -190, 'BONG', '#ffe08a', 60, 16); hopAll(S, 2); } if (k === 180) W.sink = 0; W.lookX = 1; } }],
    [5, 60, { cam: [-74, -44, 1.7], do: function (S, k) { S.wa.sign = 'PAST SIX'; S.wa.neck = ease(0, 60, k) * 0.45; S.wa.look = [0.6, 0.8]; S.sm.face = -1; S.owl = null; if (k === 70) word(S, S.sm.x, -34, 'SAME!', '#8fe8ff', 50, 9); if (k === 71) S.sm.v = 2.6; S.pim.back = 8; } }],
    [6, 60, { cam: [-74, -92, 1.6], do: function (S, k) { S.wa.sign = '...LAMP ON'; S.wa.neck = 0.45 * (1 - ease(10, 50, k)); S.wa.look = [0.8, -0.8]; S.ki.f = -1; } }],
    [7, 50, { cam: [-162, -86, 2.3], cut: 1, do: function (S, k) { S.wa.wave = 1; S.wa.sign = '61'; S.wa.look = [0.4, 0.2]; } }],
    [8, 60, { cam: [-196, -84, 2.3], do: function () { } }],
    [9, 60, { cam: [-262, -152, 1.8], do: function (S, k) { if (k === 50) { word(S, S.wa.x - 158, -176, 'COULD BE USEFUL', '#ffe27a', 90, 10); note(84, 0.2, 0.04); } } }],
    /* the washing. The last thing on the line hangs right under the lamp */
    [null, 116, { cam: [-250, -210, 1.5], slow: 0.03, do: function (S, k) { S.wa.wave = 0; if (k === 60) gust(0.03); } }],
    [null, 170, { shot: 'vest', do: function (S, k) { S.sk = k; if (k === 1) gust(0.03); if (k === 60) { note(76, 1.4, 0.05, 'sine'); note(72, 1.8, 0.04, 'sine', 0.4); } } }],
    [null, 120, { cam: [96, -12, 3], cut: 1, slow: 0.01, do: function (S, k) { S.drift = 1; S.glint = clamp((k - 20) / 70, 0, 1); turn(S, -1, -1); } }],
    [null, 84, { cam: [8, -11, 5], cut: 1, do: function (S, k) { S.glint = 0; S.gl.x = 18; S.ki.f = k > 30 ? 1 : -1; S.gl.face = -1; S.gl.look = k > 40 ? -1 : 0; S.wa.wave = 0; } }],
    [10, 60, { cam: [-58, -46, 1.8], do: function (S, k) { S.ki.f = -1; S.wa.look = [0.6, 0.5]; } }],
    [11, 90, { cam: [-116, -92, 2.4], slow: 0.03, do: function (S, k) { S.wa.sign = '...'; S.wa.lid = 0.5; S.wa.look = [ease(20, 60, k) * 0.7, 0.4 - ease(20, 60, k) * 1.2]; } }],
    [null, 130, { cam: [10, -62, 1], cut: 1, do: function (S, k) { S.wa.look = [0.5, 0.4]; S.dim = ease(0, 60, k) * 0.5; S.focus = [48, -10, 90]; if (k === 20) gust(0.03); S.ta.mood = 'small'; turn(S, 1, 0); } }],
    [null, 110, { cam: [50, -11, 5], cut: 1, slow: 0.02, do: function (S, k) { S.pim.hands = 'rope'; S.pim.shiver = 1; S.pim.sad = 1; S.pim.look = [-1, k < 60 ? -1 : 1]; S.focus = [48, -10, 40]; } }],
    [12, 70, { cam: [38, -12, 5], do: function (S, k) { S.gl.x = 18 + ease(0, 30, k) * 10; S.gl.face = 1; S.gl.out = ease(24, 48, k); S.pim.shiver = k < 40; S.pim.look = [-1, 0]; } }],
    ['WALK', 0, { cam: [0, 0, 2.3] }],
    [13, 70, { cam: [-2, -14, 4], do: function (S, k) { S.dim = 0.35 * (1 - ease(0, 60, k)); S.ki.f = 1; S.gl.face = -1; S.gl.out = 0; } }],
    /* ---- 9. Number one ---- he brings his head down, till they are eye to eye */
    [null, 130, { cam: [-104, -40, 2], cut: 1, do: function (S, k) { var A = S.wa; A.sink = 0.6; A.low = k < 70 ? 1 : 0; A.neck = ease(0, 90, k); A.look = [-0.7, 0.4 + 0.3 * ease(0, 60, k)]; A.sign = ''; S.pim.x = -128 + ease(14, 60, k) * 6; S.pim.face = k < 14 ? -1 : 1; S.pim.look = [1, k < 60 ? -1 : 0]; S.pim.sad = 0; S.pim.hands = ''; A.lid = 0; if (k % 16 === 0 && k < 90) F.tone(230 - k, 0.1, 'triangle', 0.03, 200 - k); S.gl.out = 0; } }],
    [14, 50, { cam: [-108, -14, 4] }],
    [15, 50, { cam: [-92, -22, 3], do: function (S) { S.wa.sign = 'A BIT'; } }],
    [16, 70, { cam: [-116, -11, 5], cut: 1, do: function (S, k) { S.pim.sad = 1; S.pim.tear = k > 30; } }],
    [17, 70, { cam: [-94, -24, 2.6], do: function (S, k) { S.wa.sign = 'LOST = STAY'; } }],
    [18, 100, { cam: [-90, -26, 2.4], do: function (S, k) { if (k > 40) { S.wa.sign = 'O'; S.wa.look = [-0.7 + ease(40, 70, k) * 1.5, 0.3]; S.wa.lid = 0.3; } } }],
    /* it's quiet for a long time, and the game lets it be quiet */
    [null, 250, { cam: [40, -62, 1], cut: 1, do: function (S, k) { S.dim = ease(0, 80, k) * 0.45; S.focus = [150, -80, 130]; S.ta.low = 1; S.ta.mood = 'small'; S.ta.look = [-0.6, 0.6]; turn(S, 1, -1); S.wa.look = [0.9, 0]; S.pim.tear = 0; if (k === 60) gust(0.03); if (k === 90) S.mom = 1; } }],
    [19, 90, { cam: [132, -92, 2.5], slow: 0.02, do: function (S, k) { S.ta.look = [-0.8, 0.8]; S.mom = 1; } }],
    [20, 90, { cam: [128, -90, 2.5], do: function (S, k) { S.ta.look = [0, 1]; S.ta.tear = 1; } }],
    [21, 90, { cam: [92, -64, 1.8], cut: 1, do: function (S, k) { S.ta.look = [-1, 1]; } }],
    [22, 40, { cam: [-108, -18, 3.6], cut: 1, do: function (S, k) { S.dim = 0; S.ta.tear = 0; S.pim.sad = 0; if (k % 24 === 4 && k < 90) { S.pim.v = 1.8; } S.wa.look = [-0.7, 0.3]; S.wa.lid = 0; S.wa.sign = ''; } }],
    [23, 50, { cam: [-88, -26, 2.6], do: function (S, k) { S.wa.sign = 'NO NUMBER'; S.wa.look = [-0.6, 0.8]; } }],
    [24, 150, { cam: [-104, -26, 2.2], do: function (S, k) { if (k === 60 || k === 80) S.pim.v = 2; S.pim.up = k > 120 ? 1 : 0; S.wa.look = [-0.7, 0.3]; } }],
    [25, 60, { cam: [-86, -30, 2.4], do: function (S, k) { S.wa.sign = 'I SAW IT'; S.wa.lid = 0.35; if (k > 60) S.pim.up = 0; } }],
    [26, 40, { cam: [-114, -11, 5], cut: 1 }],
    [27, 130, { cam: [-206, -84, 1], cut: 1, do: function (S, k) { S.wa.arms = ease(0, 80, k); S.wa.sign = 'FULL'; S.wa.lid = 0; if (k % 14 === 2 && k < 72) { clank(1); note(67 + k / 7, 0.1, 0.03, 'square'); } S.pim.face = -1; S.pim.look = [1, -1]; } }],
    [28, 40, { cam: [-118, -14, 4], cut: 1, do: function (S, k) { S.wa.arms = 1 - ease(0, 40, k); S.pim.face = -1; S.pim.look = [1, 0]; } }],
    [null, 100, { cam: [-134, -13, 4], do: function (S, k) { S.wa.jar = 1; S.wa.jx = -34 + ease(0, 70, k) * 17; S.wa.jy = -20 - sin(ease(0, 70, k) * 3.14) * 8; S.wa.look = [-0.9, 0.7]; if (k === 70) note(79, 1, 0.04, 'sine'); } }],
    [29, 90, { shot: 'jar', do: function (S, k) { S.sk = k; } }],
    [30, 70, { cam: [-132, -11, 5], cut: 1, do: function (S, k) { S.pim.look = [1, k < 40 ? 1 : 0]; S.pim.sad = 1; } }],
    [31, 80, { cam: [-108, -20, 3], do: function (S, k) { if (k === 40) { S.wa.jar = 2; F.tone(500, 0.08, 'square', 0.04, 900); word(S, S.wa.x - 17, -36, 'pop', '#ffffff', 30, 7); } } }],
    [32, 80, { cam: [-134, -10, 5.4], slow: 0.03, do: function (S, k) { S.pim.look = [1, 1]; } }],
    [33, 120, { cam: [-92, -26, 2.6], cut: 1, do: function (S, k) { S.wa.sign = '1 OF 4016'; S.wa.lid = 0.2; } }],
    [null, 150, { cam: [-130, -11, 5], cut: 1, do: function (S, k) { if (k === 40) { S.pim.hands = 'rock'; S.wa.jar = 3; S.wa.hand = 0.2; note(72, 1.2, 0.05, 'sine'); note(79, 1.4, 0.04, 'sine', 0.2); } S.pim.sad = k < 60 ? 1 : 0; S.pim.glad = k > 70; if (k > 84) S.pim.tear = 1; } }],
    /* for the first time in all those years it's empty. He looks at it */
    [null, 130, { cam: [-116, -26, 2.8], do: function (S, k) { S.pim.glad = 0; S.pim.tear = 0; S.wa.hand = 0.5 - 0.5 * cos(k / 14); S.wa.look = [-1, 0.6]; S.wa.sign = '0'; S.pim.face = 1; S.pim.look = [1, 0]; S.wa.lid = 0; } }],
    ['HAND', 0, { cam: [-112, -60, 2.2] }],
    [null, 172, { cam: [-116, -11, 5], cut: 1, do: function (S, k) { S.pim.hands = 'shake'; S.pim.rock = 1; S.pim.face = 1; S.pim.still = k > 40 && k < 74 || k > 118; if (!S.pim.still && k % 5 === 0) F.B.AudioSys.noise(0.03, { vol: 0.05, freq: 3000 }); if (k === 56 || k === 134) word(S, S.pim.x + 14, -20, 'click', '#a8b4d8', 26, 7); S.pim.look = [k > 118 ? 0 : 1, k > 118 ? -1 : 1]; } }],
    [null, 180, { cam: [-96, -76, 1.15], cut: 1, do: function (S, k) { S.pim.hands = 'shake'; S.pim.still = 1; if (k === 18) { S.pim.lit = 1; S.beam = 60; } if (k === 24) { S.ding = 1; bong(0.1); [84, 88, 91, 96].forEach(function (m, i) { note(m, 2.2, 0.07, 'sine', i * 0.04); }); word(S, S.wa.x + 60, -148, 'DING', '#fffbe0', 120, 24); S.ljump = 40; hopAll(S, 3); S.shake = 6; } S.wa.look = [-0.6, -0.8]; if (k > 24) S.pim.glad = 1; if (k === 78) S.pim.lit = 0; } }],
    /* ---- 10. And one is twenty ---- */
    [34, 150, { cam: [104, -40, 1.9], cut: 1, slow: 0.03, count: 1, do: function (S, k) { S.ta.low = 0; S.ta.mood = 'kind'; S.wa.sign = 'HERE'; S.pim.glad = 0; S.pim.hands = 'rock'; S.pim.rock = 0; turn(S, -1, 0); S.gl.face = -1; var n = k < 56 ? 16 : k < 104 ? 17 : 18; S.cn = n; if (k === 6 || k === 56 || k === 104) note(67 + (n - 16) * 2, 0.3, 0.05); S.camx = n === 16 ? 104 : n === 17 ? 86 : -30; } }],
    [null, 130, { cam: [-90, -84, 1.35], slow: 0.02, count: 1, do: function (S, k) { S.cn = 18 + ease(20, 100, k); S.ta.mood = k > 40 ? 'small' : 'kind'; if (k === 100) note(72, 1.6, 0.05, 'sine'); } }],
    [35, 120, { cam: [-20, -88, 1], slow: 0.03, count: 1, do: function (S, k) { S.cn = 19; S.ta.mood = 'glad'; S.ta.tear = 1; } }],
    [null, 170, { cam: [70, -70, 1], do: function (S, k) { S.cn = null; S.ta.sit = ease(10, 22, k); S.ta.mood = 'cry'; if (k === 22) { S.shake = 16; S.ljump = 70; hopAll(S, 4.6); F.tone(60, 0.7, 'sine', 0.26, 34); B.haptic(26); word(S, 150, -160, 'WHUMP', '#ffe27a', 60, 18); S.snow = 60; } if (k > 60) S.ta.nose = k < 130 ? 1 : 0; if (k === 86) { F.B.AudioSys.tone(180, 0.4, { type: 'sawtooth', vol: 0.06, slide: 130 }); word(S, 150, -150, 'honk', '#ffe27a', 40, 10); } for (var i = 0; i < 18; i++) S.cl[i].up = ease(40 + i * 3, 56 + i * 3, k); S.pim.up = 0; } }],
    [36, 90, { cam: [92, -62, 1.8], cut: 1, do: function (S, k) { S.ta.nose = 0; S.ta.mood = 'small'; S.ta.look = [-0.8, 0.8]; S.mom = 1; for (var i = 0; i < 18; i++) S.cl[i].up = 0; S.gl.x = 18; } }],
    [37, 80, { cam: [122, -88, 2.4], do: function (S) { S.ta.look = [-0.9, 1]; } }],
    [38, 100, { cam: [44, -17, 4], cut: 1 }],
    [39, 90, { cam: [84, -58, 1.8], slow: 0.03, do: function (S, k) { if (k > 60) S.ta.mood = 'kind'; S.ta.look = [-0.7, 0.9]; } }],
    [40, 160, { cam: [130, -62, 1.5], do: function (S, k) { S.ta.sit = 1 - ease(0, 30, k); S.ta.mood = 'kind'; S.ta.look = [0, 0.4]; turn(S, 1, -1); if (k === 130) { S.noise = 60; for (var i = 0; i < 12; i++) { word(S, 66 + i * 16, -26 - hash(i, 3) % 26, ['TOOT', 'CLANG', 'HEY!', 'BEEP', 'DING', 'YOO-HOO'][i % 6], F.HUES[i % 7], 44, 8 + i % 3); F.B.AudioSys.tone(300 + hash(i, 7) % 700, 0.16, { type: i % 2 ? 'square' : 'sawtooth', vol: 0.025, at: i * 0.05 }); } hopAll(S, 3); } } }],
    [41, 100, { cam: [96, -50, 1.8], do: function (S, k) { S.ta.look = [-0.9, 0.9]; S.gl.face = k > 60 ? -1 : 1; } }],
    [42, 60, { cam: [26, -14, 4.4], cut: 1, do: function (S, k) { S.gl.calm = 1; S.gl.face = 1; S.momf = -1; } }],
    [43, 60, { cam: [14, -14, 4.4], do: function (S) { S.ki.f = 1; S.gl.calm = 0; } }],
    [44, 70, { cam: [-20, -120, 2.4], do: function (S, k) { S.owlT = 1; } }],
    /* the small vest won't go over one of his wheels. It fits somebody else */
    [null, 210, { cam: [-118, -24, 2.6], cut: 1, do: function (S, k) { S.owlT = 0; S.wa.vest = 0; S.wa.neck = 0.35; S.wa.look = [-0.4, 1]; S.pim.x = -106; S.pim.face = -1; S.pim.look = [1, 0]; S.pim.hands = 'rock'; S.pim.rock = 0; S.pim.glad = 0; S.wa.jar = 3; S.wa.hand = 0; S.wa.raise = 0; S.sm.x = -80; S.sm.face = -1; var u = ease(0, 40, k), v = ease(120, 160, k); S.vs = k < 162 ? [S.wa.x - 32 + v * (-80 - S.wa.x + 32), -34 + u * 16 + (k > 44 && k < 112 ? sin(k / 3) * 2.4 : 0) - sin(v * 3.14) * 26 + v * 5, k > 44 && k < 112 ? sin(k / 4) * 0.4 : 0] : null; S.wa.jx = S.vs ? S.vs[0] - S.wa.x : -20; S.wa.jy = S.vs ? S.vs[1] - 2 : -34; if (k > 44 && k < 112 && k % 16 === 0) { F.tone(300 + k * 2, 0.08, 'triangle', 0.04, 420 + k * 2); word(S, S.wa.x - 32, -44, 'nnngh', '#c8d0dc', 24, 7); } if (k === 162) { S.sm.vest = 1; S.sm.v = 1.6; note(72, 0.3, 0.05); note(76, 0.3, 0.05, 'triangle', 0.12); note(79, 0.5, 0.05, 'triangle', 0.24); word(S, -80, -36, 'pop', '#ffffff', 30, 8); } } }],
    [45, 90, { cam: [-80, -12, 5], do: function (S, k) { S.sm.face = k < 60 ? 1 : -1; S.wa.jar = 0; } }],
    [46, 60, { cam: [10, -12, 5], cut: 1, do: function (S, k) { S.gl.x = 18; S.gl.face = -1; S.ki.f = 1; S.gl.tug = Math.abs(sin(k / 6)) * (k < 50 ? 1 : 0); } }],
    [47, 60, { cam: [8, -13, 4.4], do: function (S) { S.gl.tug = 0; } }],
    [48, 60, { cam: [22, -17, 3.6] }],
    [49, 172, { cam: [66, -68, 1.15], do: function (S, k) { S.ta.mood = 'kind'; S.ta.look = [-0.5, 0.6]; S.fade = ease(130, 168, k); } }],
    ['HOME', 0, { cam: [0, 0, 1] }]
  ];
  var SONG = [67, 64, 67, 64, 69, 67, 64, 0, 65, 62, 65, 62, 67, 65, 62, 0, 67, 64, 67, 64, 69, 67, 72, 0, 67, 64, 67, 64, 0, 0, 64, 62], SUNG = SONG.filter(function (m) { return m; }), WORDS = 'One and two and hold the rope, - mind the pud- dle, mind the slope, - left and right and heel and toe, - one and two, and... - - ...home we'.split(' '), SECOND = { 67: 64, 64: 60, 69: 65, 65: 62, 62: 59, 72: 67 };
  var css = function (a, b) { var d = document.documentElement.classList; d.toggle('spfilm', a); d.toggle('sppress', !!b); };

  /* ---- PLAYED: twenty steps ---- he's Glitchy. He holds her hand, and she only comes as fast as she dares. Each step is the next note of the walking song */
  function walkTick(M, S) {
    var W = S.walk, I = B.input, G = S.gl, p = S.pim, A = S.wa; if (!W) { W = S.walk = { t: 0, n: 0, halt: 0, calm: 0, at: 44, st: 0, prints: [] }; G.x = 30; p.x = 44; p.sad = 1; S.ask = 1; }
    W.t++; var want = I.left && !I.right, back = I.right && !I.left; if (want || back) S.ask = 0; W.idle = want || back ? 0 : (W.idle || 0) + 1; if (W.idle > 420 && !W.halt) want = true;   /* nobody plays: they still get there, a step at a time */
     if (S.ask === 0 && !want && !back && !W.halt && W.t % 400 === 399) S.ask = 1;
    if (W.fin) {   /* he puts her hand on the smallest of the sixty-one */
      W.fin++; S.ask = 0; if (W.fin < 40) { G.x = p.x - 11 - ease(0, 30, W.fin) * 6; G.y = 0; G.out = 1; p.hands = 'hold'; } else if (W.fin === 40) { p.hands = 'touch'; G.out = 0; A.roll += 3; F.tone(1200, 0.05, 'square', 0.03); note(79, 1.4, 0.05, 'sine'); note(84, 1.8, 0.04, 'sine', 0.3); word(S, A.x - 8, -22, 'tik', '#fff6d0', 50, 8); } p.shiver = 0; p.look = [-1, 0];
      if (W.fin > 80) { G.face = 1; G.x += 1.9; G.walk = 1; if (G.x > 18) { G.x = 18; G.walk = 0; G.face = -1; return true; } } S.cx = [W.fin > 90 ? clamp(-120 + (W.fin - 90) * 1.7, -120, -30) : -130, -13 - (W.fin > 90 ? 6 : 0), W.fin > 90 ? 2.6 : 3.8]; return false;
    }
    var gap = p.x - G.x; G.walk = 0; G.face = -1; if (want && gap < 19) { G.x -= 0.62; G.walk = 1; } else if (back && gap > 9) { G.x += 0.5; G.walk = 1; G.face = 1; } W.pull = want && gap >= 19;
    if (W.halt) {   /* she can't. He waits for her: that's all there is to do */
      W.halt++; p.shiver = 1; p.step = 0; if (!want) W.calm++; else W.calm = Math.max(0, W.calm - 0.5); G.face = 1; if (W.calm === 12) word(S, G.x, -24, '♥', '#ff8ab0', 50, 9);
      if (W.calm > 20 || W.halt > 170) { var u = W.n === 6 ? 'low' : W.n === 12 ? 'sink' : 'lid'; if (!W.did || W.did !== W.n) { W.did = W.n; W.dt = 0; if (u === 'low') { A.low = 1; F.tone(500, 0.2, 'triangle', 0.04, 240); word(S, A.x + 14, -150, 'click', '#c8d0dc', 40, 8); } if (u === 'sink') { F.B.AudioSys.noise(0.8, { vol: 0.06, freq: 2600 }); word(S, A.x - 30, -30, 'psssshhh', '#c8d0dc', 60, 9); } } W.dt++; if (u === 'sink') A.sink = ease(0, 50, W.dt); if (u === 'lid') A.lid = ease(0, 40, W.dt); if (W.dt > 58) { W.halt = 0; W.calm = 0; p.shiver = 0; } }
    } else if (W.st > 0) { W.st--; p.x = W.at + 8.4 * ease(0, 20, W.st); p.step = W.st > 10 ? 1 : 2; if (!W.st) { p.step = 0; if ([6, 12, 17].includes(W.n)) { W.halt = 1; W.calm = 0; p.v = 1; } if (W.n >= 20) W.fin = 1; } }
    else if (gap > 13) { W.n++; W.st = 20; W.idle = Math.min(W.idle, 260); W.at -= 8.4; W.prints.push(p.x); note(SUNG[W.n - 1], 0.6, 0.07); note(SUNG[W.n - 1] + 12, 0.4, 0.02, 'sine'); F.B.AudioSys.noise(0.05, { vol: 0.03, freq: 900, filter: 'bandpass' }); }
    p.hands = 'hold'; p.dx = Math.max(-19, G.x - p.x + 8); p.dy = -5; p.face = 1; p.look = [W.halt ? 1 : -1, W.halt ? 0 : -1]; p.look[0] *= -1; p.fl = -1; G.out = -1; A.look = [0.5, W.n > 12 ? 0.8 : 0.4]; if (W.n > 17) A.look = [0, 1]; S.dim = 0.42; S.focus = [(G.x + p.x) / 2, -14, 74 + W.n * 2]; turn(S, -1, 0);
    S.cx = [(G.x + p.x) / 2 - 12, -19 - W.n * 0.9, 2.8 - W.n * 0.045]; if (W.n >= 20) return false; return false;
  }
  /* ---- PLAYED: one button. HAND UP. Very slowly, like in class ---- */
  function handTick(M, S) {
    var H = S.hand, I = B.input, A = S.wa; if (!H) { H = S.hand = { t: 0, u: 0, idle: 0, n: 0 }; S.ask = 1; } H.t++; var d = I.fireHeld || I.jump ? 0.0085 : 0; if (S.press) d += 0.035; if (d) { H.idle = 0; S.ask = 0; } else if (++H.idle > 420 || H.u > 0 && H.idle > 200) d = 0.006; H.u = Math.min(1, H.u + d * (B.easy ? 1.2 : 1)); S.press = 0;
    A.raise = 1; A.jar = 3; A.hand = ease(0.5, 0.95, H.u); A.jx = -17 + H.u * 7 + sin(H.t / 9) * 0.6; A.jy = -24 - ease(0, 1, H.u) * 132; A.look = [-0.9, 0.6 - ease(0.1, 0.9, H.u) * 1.6]; A.sign = H.u > 0.6 ? 'HERE' : '...'; var n = Math.floor(H.u * 9); if (n > H.n) { H.n = n; note([60, 62, 64, 67, 69, 72, 74, 76, 79][n - 1], 0.9, 0.05, 'sine'); }
    S.pim.face = -1; S.pim.look = [1, H.u > 0.2 ? -1 : 0]; S.pim.hands = 'rock'; S.dim = 0.4; S.focus = [A.x - 12, A.jy, 96]; S.cx = [-112, -24 - H.u * 62, 2.8 - H.u * 1.3]; if (H.u >= 1) { H.done = (H.done || 0) + 1; if (H.done > 60) { S.dim = 0; return true; } } return false;
  }
  /* ---- PLAYED: the way home ---- the class in front, two by two, then Pim, and beside her sixty-one wheels, going very, very slowly, and the family. He walks beside whoever he likes */
  var LAMP = 300, DOOR = 640;
  function homeTick(M, S) {
    var H = S.home, P = B.P, I = B.input, i, q; if (!H) { H = S.home = { t: 0, g: 1500, mt: 0, beat: -1, hop: {}, say: {}, round: 0, end: 0, wide: 0, slam: 0 }; P.x = H.g - 26; P.y = FY - P.h; P.vx = 0; P.face = 1; S.words = []; S.hc = P.x; }
    H.t++; S.fade = Math.max(0, 1 - H.t / 70); if (!H.end) H.g += 0.72; if (H.g > 4600) { H.g -= 2400; P.x -= 2400; S.hc -= 2400; S.words.forEach(function (w) { w.x -= 2400; }); } if (!H.end) H.door = H.g + DOOR; else { H.wide = Math.min(1, H.wide + 0.012); if (H.g < H.door - 484) { H.g += 1.9; H.roll += 1.2; } } H.roll = (H.roll || 0) + (H.end ? 0 : 0.72);
    P.x = clamp(P.x, H.g - 780, H.door - 12); for (i in H.hop) { q = H.hop[i]; if (q.w > 0) { q.w--; continue; } q.y += q.v; q.v -= 0.34; if (q.y <= 0) { q.y = 0; q.v = 0; } }
    /* the song: a step to a beat. Whoever he walks beside is the loudest */
    var bt = B.easy ? 34 : 29, near = function (x) { return clamp(1.25 - Math.abs(P.x - H.g - x) / 220, 0.3, 1); }, to = function (m, len, w, v, o) { B.AudioSys.tone(hz(m), len, Object.assign({ wave: w, vol: v }, o)); };
    if (H.end !== 3 && ++H.mt % bt === 1) {
      H.beat = (H.beat + 1) % 32; if (H.end === 1 && H.beat % 4 === 0 && H.beat < 24) H.beat = 24; if (H.beat === 0) H.round++; var b = H.beat, m = SONG[b], q1 = bt / 60, cl = near(170), mo = near(-40), gapp = b === 28 || b === 29;
      if (H.end === 2 && b === 0) { H.end = 3; H.et = 0; to(60, 2.4, 'hollow', 0.07, { env: [0.05, 0.3, 0.7, 0.8] }); to(64, 2.4, 'reed', 0.035, { env: [0.1, 0.3, 0.7, 0.8] }); to(48, 2.4, 'bass', 0.12, { env: [0.02, 0.4, 0.5, 0.8] }); lyric(S, H, 'go.'); }
      else {
        if (!gapp) B.AudioSys.noise(0.05, { vol: 0.045, freq: b % 2 ? 700 : 1100, filter: 'bandpass' }); if (m) { to(m, q1 * 0.94, 'hollow', 0.05 * cl + 0.02, { env: [0.04, 0.1, 0.8, 0.09], det: 7 }); to(m, q1 * 0.94, 'hollow', 0.05 * cl + 0.02, { env: [0.05, 0.1, 0.8, 0.09], det: -8 }); to(m + 12, q1 * 0.9, 'flute', 0.03 * near(30) + 0.01, { env: [0.03, 0.1, 0.6, 0.08] }); to(SECOND[m] || m - 3, q1 * 0.94, 'reed', 0.035 * mo, { env: [0.05, 0.1, 0.8, 0.09] }); if (WORDS[b] !== '-') lyric(S, H, WORDS[b]); }
        if (!gapp) { to([48, 48, 43, 43, 48, 41, 48, 43][b >> 2] - (b % 2 ? 5 : 0), q1 * 0.7, 'bass', 0.08); if (b % 2) to([48, 48, 43, 43, 48, 41, 48, 43][b >> 2] + 12, 0.1, 'horn', 0.02 * near(-200)); }
        if (H.end === 1 && b === 28) H.end = 2; if (H.end === 2 && b === 28) { H.bell = 90; bong(0.15); word(S, H.g - 420, -190, 'BONG', '#ffe08a', 90, 18); for (i = 0; i < 40; i++) hopOne(H, 'c' + i, 1.6, i); }
      }
    }
    if (H.bell > 0) H.bell--; if (H.end === 3) { H.et++; S.fade = ease(70, 170, H.et); if (H.et > 176) return true; }
    if (!H.end && P.x > H.door - 46 && P.onGround && H.t > 200) { H.end = 1; } if (!H.end && H.t > 60 * 170 && H.round > 4) H.end = 1; if (H.end) { P.vx *= 0.8; I.jumpBuf = 0;
      /* at the door the family catches up with him, one after the other */
      q = crew(H); var n2 = 0; for (i of q) if (i.fam) { var goal = Math.min(P.x + 5, H.door) - H.g - 20 - n2++ * 17, step2 = clamp(goal - i.x, 0, 3.4); i.x += step2; i.run = step2 > 0.4; if (i.id === 'dad') q.gl = i.x; } for (i of q) if (i.id === 'gl') i.x = q.gl; }
    /* KICK: a pat, and whoever it is says something */
    if (S.press === 2) { S.press = 0; var X = P.x + 5 - H.g, best = null; crew(H).forEach(function (c) { var d = Math.abs(c.x - X); if (d < 22 && (!best || d < best.d)) best = { d: d, c: c }; }); if (best) { hopOne(H, best.c.id, 2.6, 0); var L2 = best.c.says; H.say[best.c.id] = (H.say[best.c.id] || 0) + 1; word(S, H.g + best.c.x, best.c.top || -34, L2[(H.say[best.c.id] - 1) % L2.length], best.c.col || '#fffbe0', 64, 10); note(72 + Math.floor(Math.abs(best.c.x)) % 8, 0.2, 0.05); } }
    S.hc += ((H.end ? H.door - 96 : P.x + 5 + (P.face || 1) * 34) - S.hc) * (H.end ? 0.03 : 0.05); return false;
  }
  function lyric(S, H, w) { var c = H.beat % 3, x = H.g + [214, 160, 236][c] - (H.beat % 7) * 5; if (Math.abs(B.P.x - x) > 170) x = B.P.x + 5 + [40, -40, 70][c]; word(S, x, -46 - (H.beat % 2) * 9, w, ['#fff6d0', '#ffe0b0', '#d8e8ff'][c], 46, 10); }
  function hopOne(H, id, v, wait) { H.hop[id] = { y: H.hop[id] ? H.hop[id].y : 0, v: v, w: wait || 0 }; }
  /* who walks where, counted from the middle of it all */
  function crew(H) {
    if (H.crew) return H.crew; var a = [], i; a.push({ id: 'ta', x: 366, top: -160, says: ['One and two!', 'Hold the rope, sweetie.', 'Twenty. ...Twenty!'], col: '#c0d0ff' }); for (i = 0; i < 18; i++) a.push({ id: 'c' + i, i: i, x: 292 - Math.floor(i / 2) * 25 - (i % 2) * 4, y: i % 2 ? 7 : 0, says: [NAMES[i] + '!', ['Hi, Kinan!', 'Are you home soon?', 'My boots are wet.', 'Again! Hop again!', 'I can whistle.', 'La la la!'][i % 6]], col: '#d8e4ff' });
    a.push({ id: 'pim', x: 38, says: ['He STAYED.', 'Look how SLOW he goes!', 'I\'ve got a rock.'], col: '#e0c8ff' }, { id: 'sm', x: 62, says: ['SAME.', 'SAME!'], col: '#8fe8ff' }, { id: 'wa', x: 4, top: -132, says: ['I AM NOT IN A HURRY.', 'LEFT. AND RIGHT. AND 59 MORE.', 'IT DOES NOT FIT. IT DOES NOT MATTER.'], col: '#ffe08a' });
    [['mom', -44, ['I WAS in a band, you know.', 'Zipper. ...Good.']], ['dad', -78, ['My feet are SO cold! ...Best night ever.', 'Hey, little buddy!']], ['shad', -112, ['Good road, bud. Nice and level.']], ['chenoa', -142, ['Hold still, I\'m drawing you. ...Okay, WALK still.']], ['annie', -172, ['I\'ve got the timing. Left. Right.']]].forEach(function (q) { a.push({ id: q[0], x: q[1], fam: 1, says: q[2], col: '#fff0d0' }); }); a.push({ id: 'gl', x: -78, top: -56, says: ['High!', 'Home now!'], col: '#d8a8ff' }); return H.crew = a;
  }

  F.level('20-twenty', {
    init: function (M) {
      B = F.B; var i, S = M.s = { st: 0, k: 0, t: 0, c: [96, -62, 1], v: [0, 0, 0], fade: 1, hide: 1, words: [], look: [-1, 0], cl: [], pim: { x: 44, face: -1, y: 0, v: 0, hide: 1, look: [-1, 0], hands: 'rope' }, gl: { x: 26, face: -1, y: 0, v: 0, look: 0 }, ki: { x: -2, f: 1, y: 0, v: 0 }, sm: { x: -22, face: 1, y: 0, v: 0 }, ta: { mood: 'kind', look: [-0.5, 0.5] }, wa: { on: 0, x: -640, roll: 0, look: [0, 0], sign: '61' }, ljump: 0, shake: 0, press: 0, dim: 0, focus: [0, 0, 80], momx: 0 };
      for (i = 0; i < 18; i++) S.cl.push({ hide: 1, y: 0, v: 0, up: 0 }); M.noKick = 1;
    },
    start: function (M) { css(true, false); if (!F.tw20tap) { F.tw20tap = 1; window.addEventListener('pointerdown', function () { var m = F.cur(); if (m && m.run && m.s && m.s.isTwenty) m.s.press = m.s.press || 1; }, true); } M.s.isTwenty = 1; vista(); walterBody(); },
    kick: function (M) { M.s.press = 2; return true; },
    slam: function (M, x, y) { var S = M.s, H = S.home; if (!H) return true; H.slam++; F.tone(98, 0.4, 'sine', 0.2, 46); B.haptic(14); crew(H).forEach(function (c) { hopOne(H, c.id, c.id === 'wa' ? 1.6 : c.id === 'ta' ? 2.2 : 3.6, Math.round(Math.abs(H.g + c.x - x) / 9)); }); S.ljump = 26; for (var i = 0; i < 5; i++) note([67, 72, 76, 79, 84][i], 0.3, 0.03, 'triangle', i * 0.05); if (H.slam % 5 === 1) word(S, x, -60, 'HOP!', '#ffe27a', 40, 14); return true; },
    scene: function () { return true; }, tile: function () { return true; },
    hall: function () { return 0; }, cam: function () { return 0; },
    pre: function (M) {
      var S = M.s, P = B.P, I = B.input, s = STEPS[S.st], o, k, i, q, done; M.notes.length = 0; if (M.t % 20 === 1) F.music(false); for (i of B.pets()) { i.x = P.x; i.vx = 0; if (i.pb) { i.pb.cool = 9; i.pb.safe = null; } } S.t++;
      for (q of S.cl.concat([S.pim, S.gl, S.ki, S.sm])) if (q.v || q.y) { q.y += q.v; q.v -= 0.34; if (q.y <= 0) { q.y = 0; q.v = 0; } } if (S.ljump > 0) S.ljump--; if (S.shake > 0) S.shake--; if (S.snow > 0) S.snow--; if (S.beam > 0) S.beam--; for (q of S.words) q.t++; S.words = S.words.filter(function (w) { return w.t < w.n; }); if (S.pim.nod == null) S.pim.nod = 0;
      if (!s) { css(true, false); if (!S.over) { S.over = 1; S.fade = 1; if (B.filmOver) B.filmOver(); else if (B.L.goal) { B.L.goal.x = 0; B.L.goal.tx = 0; } } return; }
      o = s[2]; k = S.k++; var play = typeof s[0] === 'string'; css(true, play && S.fade < 0.6);
      if (s[0] !== 'HOME') { if (I.jumpBuf > 0 && !S.press) S.press = 1; I.jumpBuf = 0; P.x = 60 * T; P.vx = 0; if (I.down) I.down = false; }
      if (s[0] === 'WALK') { S.press = 0; done = walkTick(M, S); S.ki.f = -1; } else if (s[0] === 'HAND') done = handTick(M, S); else if (s[0] === 'HOME') done = homeTick(M, S);
      else {
        S.cx = null; if (k === 0 && s[0] != null) F.cue(s[0]); if (o.do) o.do(S, k); done = k >= s[1] && (s[0] == null || !B.line() || k > s[1] + 600);
        if (S.press && !done && k > 22) { var a = B.AudioSys, on = a.on; a.on = false; for (k++; k <= (s[0] == null ? s[1] : Math.max(s[1], 170)); k++) if (o.do) o.do(S, k); a.on = on; if (s[0] != null) B.hushAll(); done = true; } S.press = 0;
      }
      if (done) { S.st++; S.k = 0; S.ask = 0; if (play) { S.cx = null; if (s[0] === 'WALK') { S.gl.out = 0; S.wa.sink = 0.6; S.wa.lid = 0; } } }
      if (S.t % 30 === 5) { q = document.getElementById('storyLine'); if (q && !q.hidden) { i = q.getBoundingClientRect(); if (i.height) S.high = i.top < window.innerHeight * 0.4 && window.innerWidth > window.innerHeight; } }   /* where the talk is at the top, the picture stands a little lower */
      /* the camera */
      if (!S.cx && !o.cam) return; var tall = B.VT > 0, c = S.cx || o.cam, z = c[2] * (tall && c[2] > 1 ? 1.12 : 1), v = o.slow || 0.05, X = S.camx != null && o.count ? (s[0] === 34 ? S.camx : c[0]) : c[0]; if (o.cut && k <= 0) { S.c = [X, c[1], z]; S.v = [0, 0, 0]; } if (S.drift && o.slow === 0.01) S.c[0] -= 0.28; else [X, c[1], z].forEach(function (q, j) { var d = (q - S.c[j]) * v; S.v[j] += (d - S.v[j]) * 0.12; S.c[j] += S.v[j]; });
      if (s[0] !== 'HOME') { P.face = S.ki.f; }
    },
    over: function (M, g) {
      var S = M.s, m = g.getTransform(), W = B.W, x0 = -m.e / m.a, y0 = -m.f / m.d, H = g.canvas.height / m.d, y1 = y0 + H, s = STEPS[Math.min(S.st, STEPS.length - 1)], home = s[0] === 'HOME' && S.home, c = home ? [S.hc, -44 - S.home.wide * 14, (B.VT ? 1.7 : 1.4) - S.home.wide * 0.4] : S.c, z = c[2], py = y0 + H * (H > 300 ? 0.54 : 0.6) + (S.high && !home ? 8 : 0), shot = s[2].shot;
      g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = 1; if (S.shake) g.translate(0, Math.round(sin(S.shake * 1.9) * S.shake * 0.35)); sky(g, x0, y0 - 8, W, H + 16, c, z);
      var X = function (x) { return W / 2 + (x - c[0]) * z; }, Y = function (y) { return py + (y - c[1]) * z; };
      if (shot === 'vista') vistaShot(g, S, x0, y0, W, H, py); else if (shot === 'vest') vestShot(g, S, x0, y0, W, H, py); else if (shot === 'jar') jarShot(g, S, x0, y0, W, H, py);
      else {
        if (home) homeDraw(g, S, c, z, py, x0, y0, W, H); else stageDraw(g, S, c, z, py, x0, y0, W, H);
        /* where it's quiet it gets darker round them */
        if (S.dim > 0.01 && !home) { var f = S.focus, r = Math.max(30, f[2] * z), q = g.createRadialGradient(X(f[0]), Y(f[1]), r * 0.55, X(f[0]), Y(f[1]), r * 2.1); q.addColorStop(0, 'rgba(6,10,38,0)'); q.addColorStop(1, 'rgba(6,10,38,' + (S.dim * 1.5).toFixed(2) + ')'); g.fillStyle = q; g.fillRect(x0 - 2, y0 - 10, W + 4, H + 20); }
        for (var w of S.words) { var wx = clamp(X(w.x), x0 + w.w.length * w.z * 0.32 + 6, x0 + W - w.w.length * w.z * 0.32 - 6), wy = clamp(Y(w.y) - Math.min(14, w.t * 0.7), y0 + 30, y1 - 30); g.globalAlpha = Math.min(1, (w.n - w.t) / 14); F.text(g, w.w, wx, wy, w.c, Math.round(w.z * (w.t < 5 ? 0.6 + w.t * 0.08 : 1) * (z > 2.4 ? 1.35 : z > 1.4 ? 1.15 : 1))); g.globalAlpha = 1; }
        if (S.ask && s[0] === 'WALK') F.keyTag(g, X(S.gl.x) - 34, Y(-34), 'WALK HER', '◀'); if (S.ask && s[0] === 'HAND') F.keyTag(g, X(S.wa.x - 17) - 70, Y(S.wa.jy) - 30, 'HAND UP'); if (s[0] === 'WALK' && S.walk && S.walk.halt > 10) { for (var i = 0; i < 3; i++) D(g, '#e0e8ff', X(S.pim.x) - 5 + i * 5, Y(-26) - (Math.floor(S.t / 9) % 3 === i ? 2 : 0), 1.5); if (S.walk.pull && S.walk.halt > 40) F.text(g, 'let her take her time', X(S.pim.x), Y(-34), '#d8e4ff', 10); }
        if (home && S.home.t > 80 && S.home.t < 420) F.keyTag(g, X(B.P.x + 5), Y(-34), S.home.t < 250 ? 'HOP' : 'SAY HI', S.home.t < 250 ? 'JUMP ▼' : 'KICK');
      }
      /* it snows, softly; more, when a teacher sits down */
      if (!B.lite) for (i = 0; i < (S.snow ? 110 : 44); i++) { var n = 0.5 + (i % 4) * 0.3; R(g, '#ffffff', x0 + ((hash(i, 91) + sin(NOW() / 50 + i) * 9 - c[0] * z * n * 0.5) % (W + 20) + W + 20) % (W + 20) - 10, y0 + (hash(i, 93) + NOW() * (0.3 + n * 0.3) * (S.snow ? 2 : 1)) % H, n > 1 ? 2 : 1, n > 1 ? 2 : 1); }
      if (H < 300 && s[0] !== 'HOME') { R(g, '#050818', x0, y0 - 9, W + 2, 21); R(g, '#050818', x0, y1 - 12, W + 2, 24); }
      if (S.fade > 0) { g.globalAlpha = clamp(S.fade, 0, 1); R(g, '#050818', x0 - 2, y0 - 12, W + 6, H + 26); g.globalAlpha = 1; } g.restore();
    },
    look: function (M) { var S = M.s, s = STEPS[S.st]; return { s: { st: S.st, of: STEPS.length, k: S.k, play: s && typeof s[0] === 'string' ? s[0] : '', line: s ? s[0] : null, shot: s && s[2].shot || '', walk: S.walk ? { n: S.walk.n, halt: S.walk.halt, calm: S.walk.calm, fin: S.walk.fin || 0 } : null, hand: S.hand ? S.hand.u : null, home: S.home ? { t: S.home.t, round: S.home.round, end: S.home.end, door: S.home.door, g: S.home.g } : null, fade: S.fade } }; }
  });

  /* ---- the pictures ---- */
  var HUSH = [10, 39].map(function (l) { return STEPS.findIndex(function (q) { return q[0] === l; }); });   /* from 'Whose is that?' to the coffee */
  function talks(S, who) { if (!B.line || !B.line()) return false; var s = STEPS[Math.min(S.st, STEPS.length - 1)]; return typeof s[0] === 'number' && talk[s[0]][1] === who; }
  function backdrop(g, S, c, z, x0, y0, W, H, py) { var zz = 1 + (z - 1) * 0.16, yh = (0 - c[1]) * z; g.save(); g.translate(Math.round(W / 2), Math.round(py + yh)); g.scale(zz, zz); vistaDraw(g, -470 - c[0] * 0.3, -238 + (1 - 1 / zz) * 20, { jump: S.ljump, calm: 1 }); g.restore(); }
  function rope(g, pts) { for (var i = 0; i + 1 < pts.length; i++) { var a = pts[i], b = pts[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + 2; L(g, '#a8783c', a[0], a[1] + 1, mx, my + 1, 1); L(g, '#a8783c', mx, my + 1, b[0], b[1] + 1, 1); L(g, '#f0cc80', a[0], a[1], mx, my, 1); L(g, '#f0cc80', mx, my, b[0], b[1], 1); } }
  function stageDraw(g, S, c, z, py, x0, y0, W, H) {
    var A = S.wa, a = c[0] - W / 2 / z - 30, b = c[0] + W / 2 / z + 30, jump = S.ljump ? Math.abs(sin(S.ljump * 0.4)) * S.ljump * 0.25 : 0, s = STEPS[Math.min(S.st, STEPS.length - 1)], tp = S.ta, m = null, line = typeof s[0] === 'number' ? s[0] : -1; QUIET = S.st >= HUSH[0] && S.st < HUSH[1];
    backdrop(g, S, c, z, x0, y0, W, H, py);
    layer(g, c, z, W, H, x0, y0, py, function (g) {
      var i, q, p; ground(g, a, b);
      /* another post, further on, and the last one */
      if (A.on !== 1 || A.x < -330) { postDraw(g, -334, 0, { jump: jump }); lampLight(g, -334, 0); }
      /* Miss Tally, behind them all */
      shadow(g, 152, 92); q = null; if (S.cn != null) { var T = [[73, -16], [60, -12], [S.pim.x, -14], [A.x + (A.jx || 0), A.jy || -150]], n = clamp(S.cn - 16, 0, 3), k = Math.floor(n), f = n - k, t0 = T[k], t1 = T[Math.min(3, k + 1)]; p = [t0[0] + (t1[0] - t0[0]) * f - 152, t0[1] + (t1[1] - t0[1]) * f]; var dx = p[0] + 64, dy = p[1] + 66, d = Math.hypot(dx, dy) || 1, len = Math.min(d - 16, 66); q = [-64 + dx / d * len, -66 + dy / d * len, dx / d * 14, dy / d * 14]; m = [t0[0] + (t1[0] - t0[0]) * f, t0[1] + (t1[1] - t0[1]) * f]; }
      tallyDraw(g, 152, 0, { mood: tp.mood, look: tp.look, nose: tp.nose, sit: tp.sit, low: tp.low, tear: tp.tear, full: S.cn >= 19, arm: q, talk: talks(S, 'MISS TALLY') });
      if (tp.hide) for (i of [-19, 19]) { V(g, BLUE[2], 152 + i, -110, 16, 12); V(g, BLUE[1], 151 + i, -111, 14, 10); }
      /* Walter */
      if (A.on) { A.fam = { mom: S.mom ? 0 : 1 }; A.talk = talks(S, 'WALTER'); if (A.v) A.roll += 3.2; V(g, 'rgba(60,84,150,.35)', A.x - 400, 3, 420, 4); walterDraw(g, A.x, 0, A); }
      postDraw(g, -34, 0, { jump: jump, owl: S.owl || (S.owlT ? (NOW() % 30 < 16 ? 'wide' : 'sit') : null) }); lampLight(g, -34, -jump);
      /* the class, two by two, on their rope */
      var pts = [S.pim.x > 40 ? [S.pim.x + 5, -4] : [52, -4]]; for (i = 0; i < 18; i++) { p = PLACE(i); pts.push([p[0], p[1] - 4 - S.cl[i].y]); } rope(g, pts); for (var row = 0; row < 2; row++) for (i = row; i < 18; i += 2) { p = PLACE(i); q = S.cl[i]; shadow(g, p[0], 6); smallDraw(g, p[0], p[1], i, { hide: q.hide, up: q.up, hop: q.y, look: S.look, glad: line === 40 && S.k > 130, talk: line === 40 && S.k > 130 }); if (S.glint > 0) { var u = (S.glint * 1.4 - i * 0.04); if (u > 0 && u < 0.6) { R(g, '#ffffff', p[0] - 1, p[1] - 9, 5, 1); R(g, '#ffffff', p[0] + 1, p[1] - 11, 1, 5); } } }
      if (m) for (i = 0; i < 24; i++) R(g, i % 2 ? '#ffe48c' : '#ffffff', m[0] + cos(i * 0.262 + S.t / 30) * 14, m[1] + 3 + sin(i * 0.262 + S.t / 30) * 14, 1, 1);
      if (S.walk) for (q of S.walk.prints) { R(g, '#7a9cdc', q - 2, 1, 2, 1); R(g, '#7a9cdc', q + 1, 2, 2, 1); glow(g, q, 1, 6, 'rgba(255,240,180,.9)', 0.5); }
      if (S.mom) { shadow(g, 40, 8); person(g, 'mom', 40, 3, S.momf || 1, talks(S, 'MOM')); }
      shadow(g, S.sm.x, 11); F.sameDraw(g, S.sm.x, 0, { sq: 0, face: S.sm.face, up: S.sm.y, g: S.sm.y ? 0 : 1, t: S.t }); if (S.sm.vest) sameVest(g, S.sm.x, -S.sm.y); shadow(g, S.ki.x, 7);
    });
    /* Kinan */
    g.save(); g.translate(Math.round(W / 2 - c[0] * z), Math.round(py - c[1] * z)); g.scale(z, z); kid(g, S.ki.x, -S.ki.y + (S.pant ? Math.floor(S.t / 23) % 2 : 0)); g.restore();
    layer(g, c, z, W, H, x0, y0, py, function (g) {
      var i, q, p = S.pim, G = S.gl; if (S.pant && S.t % 46 < 26) { q = (S.t % 46) / 26; D(g, '#e4eeff', S.ki.x + 10 + q * 8, -8 - q * 4, 3 - q * 2); }
      if (s[0] === 'WALK' || !S.walk || S.gl.x > 0) { } shadow(g, G.x, 8); glitchyDraw(g, G.x, 0, { face: G.face, look: G.face < 0 ? -1 : 1, hop: G.y, walk: G.walk, calm: G.calm, out: G.out ? s[0] === 'WALK' ? [Math.min(13, p.x - G.x - 6), -4] : [Math.max(4, G.out * 12), -5] : null }); if (G.tug) L(g, '#e0404c', G.x - 7, -5, S.ki.x + 7, -7 - G.tug * 2, 2);
      shadow(g, p.x, 6); if (p.hands === 'hold') { p.dx = clamp(G.x + 13 - p.x, -14, -5); p.dy = -4; } pimDraw(g, p.x, 0, { face: p.hands === 'hold' ? 1 : p.face, look: p.hands === 'hold' ? [p.look[0], p.look[1]] : p.look, hands: p.hands, dx: p.dx, dy: p.dy, sad: p.sad, glad: p.glad, tear: p.tear, talk: talks(S, 'PIM'), lit: p.lit, still: p.still, shiver: p.shiver, step: p.step, hop: p.y - (p.nod || 0) }); if (p.hide) { R(g, '#f4c860', p.x - 5, -15, 5, 4); R(g, '#f4c860', p.x + 1, -15, 5, 4); } if (p.rock) rock(g, p.x - 11, -3, 0.6); if (p.up) { L(g, '#e8a0b8', p.x - 6, -7, p.x - 8, -20, 2); D(g, '#f4c860', p.x - 8, -22, 2); }
      if (S.vs) vestSmall(g, S.vs[0], S.vs[1], 1, S.vs[2]);
    });
    /* one blink of a flashlight */
    if (S.beam > 0) { var X = function (x) { return W / 2 + (x - c[0]) * z; }, Y = function (y) { return py + (y - c[1]) * z; }, hx = A.x + (A.jx || 0), hy = A.jy || -150, al = S.beam > 50 ? (60 - S.beam) / 10 : S.beam / 50, px = S.pim.x + 9; for (var i = 0; i < 4; i++) { g.globalAlpha = 0.2 * al; P4(g, '#fff6c0', [[X(px), Y(-12)], [X(px), Y(-8)], [X(hx + 12 + i * 7), Y(hy + 4)], [X(hx - 14 - i * 7), Y(hy - 6)]]); } g.globalAlpha = 1; glowNow(g, X(hx), Y(hy - 6), (60 * al + 6) * z, 'rgba(255,250,210,.95)', al); glowNow(g, X(px), Y(-10), 14 * z, 'rgba(255,250,210,.95)', al); }
  }
  function sameVest(g, x, y) { y = Math.round(y); x = Math.round(x); R(g, O, x - 12, y - 11, 24, 8); R(g, '#f8c8a0', x - 11, y - 10, 22, 6); R(g, '#f0a060', x - 11, y - 6, 22, 1); R(g, '#fff4d8', x - 11, y - 9, 22, 1); R(g, O, x, y - 10, 1, 6); R(g, '#f8c8a0', x - 11, y - 14, 3, 4); R(g, '#f8c8a0', x + 8, y - 14, 3, 4); }
  function person(g, who, x, y, face, tk, walk, hop) { var n = { mom: 'm', dad: 'd', shad: 's', chenoa: 'c', annie: 'annie' }[who], im = walk && Math.floor(NOW() / 8) % 2 && B.sprite(n + 'Walk') || portrait(n, tk); if (!im) return; var b = Math.floor((NOW() + who.length * 9) / (walk ? 8 : 28)) % 2; F.flip(g, x, y - im.height + 1 + (walk ? -b : b) - (hop || 0) - (tk && NOW() % 14 < 7 ? 1 : 0), face, function (q) { q.beginPath(); q.rect(-30, -4, 60, im.height + 3 + (walk ? 1 : -b)); q.clip(); q.drawImage(im, -Math.round(im.width / 2), 0); }); }

  /* she looks back along the whole road. We stand behind her */
  function vistaShot(g, S, x0, y0, W, H, py) {
    var v = S.vi || {}, z = H > 300 ? 1.15 : 1, k = S.k, x = W / 2 - 330 * z + (v.w != null ? 20 : v.n != null ? 30 : 60) - k * 0.06, y = py - 176 * z, side = v.n != null ? 1 : 0, i; g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(z, z); vistaDraw(g, 0, 0, v); g.restore();
    /* the snow at our feet, and whoever is looking, big against it */
    for (i = 0; i < W + 4; i += 2) { var e = py + 78 + sin(i / 40) * 4 + sin(i / 13) * 1.4; R(g, '#6c8ccc', x0 + i, e, 2, H); R(g, '#c4d8f8', x0 + i, e, 2, 3); }
    if (v.w != null) { for (i = 0; i < 6; i++) (function (i) { cel(g, x0 + W * (0.52 + i * 0.085), py + 106 - i % 2 * 4, 3, 40, 44, function (q) { smallDraw(q, 0, -Math.abs(sin(S.t / 9 + i)) * 1.5, i, { look: [-1, -1] }); }); }(i)); cel(g, x0 + W * 0.4, py + 106, 3, 50, 44, function (q) { pimDraw(q, 0, 0, { face: -1, look: [1, -1], hands: '' }); }); }
    else if (side) { var a = v.n / 26, tx = -11 - 5 * sin(a * 3), ty = -21 + a * 6; cel(g, x0 + W * 0.8, py + 112, 5, 60, 50, function (q) { pimDraw(q, 0, 0, { face: -1, look: [1, -1], hands: '' }); L(q, '#e8a0b8', -4, -6, tx, ty, 2); D(q, '#f4c860', tx, ty, 2); L(q, '#f4c860', tx, ty, tx - 4, ty - 1, 1); }); }
    else { cel(g, x0 + W * 0.74, py + 84, 1, 220, 190, function (q) { tallyDraw(q, 0, 0, { back: 1 }); }); g.save(); g.translate(x0 + W * 0.42, py + 88); g.scale(2, 2); kid(g, 0, 0); g.restore(); }
  }
  /* the last thing on the line, right under the lamp: very small, and orange, and faded nearly to white */
  function vestShot(g, S, x0, y0, W, H, py) {
    var k = S.sk || 0, z = 3, t = S.t, up = k * 0.03, bf = (y0 + H + 96 - py) / 286; glowNow(g, W * 0.6, py - 96, 230, 'rgba(255,226,140,.9)', 0.9);
    g.globalAlpha = 0.07; for (var i = 0; i < 4; i++) P4(g, '#fff0b0', [[W * 0.6 - 26, py - 86], [W * 0.6 + 26, py - 86], [W * 0.6 + 26 + (84 + i * 26) * bf, y0 + H + 10], [W * 0.6 - 26 - (84 + i * 26) * bf, y0 + H + 10]]); g.globalAlpha = 1;
    layer(g, [0, up, 1], z, W, H, x0, y0, py, function (g) {
      var lx = W * 0.1 / z, ln = function (x) { return -13 + x * 0.05 + sin((x + 80) / 160 * 3.14) * 5; }, i; P4(g, O, [[lx - 13, -30], [lx - 7, -43], [lx + 7, -43], [lx + 13, -30]]); P4(g, '#d89830', [[lx - 12, -31], [lx - 6, -42], [lx + 6, -42], [lx + 12, -31]]); P4(g, '#ffe08c', [[lx - 12, -31], [lx - 6, -42], [lx - 2, -42], [lx - 6, -31]]); D(g, '#ffffff', lx, -29, 5);
      for (i = -100; i < 100; i++) { R(g, '#7c88b8', i, ln(i) + 1, 1, 1); R(g, '#f0f4ff', i, ln(i), 1, 1); }
      [[-58, 1], [-26, 7], [58, 12]].forEach(function (q, j) { g.save(); g.translate(q[0], Math.round(ln(q[0]))); g.rotate(sin(t / 24 + j) * 0.07); g.drawImage(F.garment(q[1]), -13, 0, 27, 27); g.restore(); });
      vestSmall(g, lx, ln(lx), 2.5, sin(t / 30) * 0.08); for (i of [-9, 9]) { R(g, '#a06a3a', lx + i - 1, ln(lx) - 3, 2, 6); R(g, '#e8b070', lx + i - 1, ln(lx) - 3, 1, 6); }
    });
  }
  /* the smallest arm. It's number one */
  function jarShot(g, S, x0, y0, W, H, py) {
    var k = S.sk || 0, u = ease(0, 50, k), z = 3; R(g, '#bc8c30', x0, y0 - 10, W + 2, H + 20);
    layer(g, [0, 0, 1], z, W, H, x0, y0, py, function (g) {
      var i, w = W / z / 2 + 4, h2 = H / z; for (i = -6; i < 7; i++) { R(g, i % 2 ? '#c49838' : '#b88c30', -w, i * 14 - 5, w * 2, 14); R(g, '#a87c28', -w, i * 14 - 5, w * 2, 1); } for (i = 0; i < 12; i++) { D(g, '#7c5818', -w + 6 + (i % 6) * w / 2.8, i < 6 ? -30 : 23, 2); D(g, '#e8c870', -w + 5 + (i % 6) * w / 2.8, (i < 6 ? -30 : 23) - 1, 1); }
      var x = 4, y = 24 - u * 3; L(g, O, w, -52, x + 1, y - 45, 11); L(g, '#c89a4a', w, -52, x + 1, y - 45, 8); L(g, '#f4cc80', w, -53, x + 1, y - 46, 2); jarDraw(g, x, y, 1.35, 1); gripDraw(g, x, y - 45, 1.55); pimDraw(g, -46, 34, { face: 1, look: [1, -1], hands: '' });
    }); glowNow(g, W * 0.52, py + 20, 150, 'rgba(255,236,170,.9)', 0.35);
  }

  /* the way home */
  function homeDraw(g, S, c, z, py, x0, y0, W, H) {
    QUIET = 0; var h = S.home, a = c[0] - W / 2 / z - 30, b = c[0] + W / 2 / z + 30, G = h.g, hp = function (id) { return h.hop[id] ? h.hop[id].y : 0; }, P = B.P, lj = S.ljump ? Math.abs(sin(S.ljump * 0.4)) * S.ljump * 0.25 : 0, gy = py + (0 - c[1]) * z, i, q;
    /* the hills, and the one that they have been on */
    for (var n = 0; n < 2; n++) { var p = [0.1, 0.3][n], col = ['#3c4c94', '#2c3a7c'][n], hi = ['#5c70b8', '#4458a0'][n]; if (!n) { q = ((900 - c[0] * 0.05) % (W + 200) + W + 200) % (W + 200) - 60; g.drawImage(moon2(), Math.round(q), Math.round(gy - 200)); } for (i = 0; i < W; i += 2) { var X = i + c[0] * p * z, y = gy - 64 + n * 20 - 26 * (0.5 + 0.5 * sin(X / 441 * 6.28 + n)) - 9 * sin(X / 41 + n); R(g, col, x0 + i, y, 2, H); R(g, hi, x0 + i, y, 2, 2); } }
    layer(g, c, z, W, H, x0, y0, py, function (g) {
      var i, q, w; ground(g, a, b);
      for (i = Math.floor(a / LAMP) - 1; i * LAMP < b + 60; i++) { if (Math.abs(i * LAMP - h.door - 40) < 80) continue; postDraw(g, i * LAMP, 0, { jump: lj * (1 - Math.min(1, Math.abs(i * LAMP - P.x) / 500)), owl: (NOW() + i * 31) % 120 < 14 ? 'wide' : 'sit' }); lampLight(g, i * LAMP, 0); }
      /* the front door, with the light on. It waits */
      q = h.door; if (q - 70 < b) { g.drawImage(housePic(), Math.round(q - 20), -118); glow(g, q + 24, -60, 60, 'rgba(255,214,120,.9)', 0.7); glow(g, q + 24, -8, 40, 'rgba(255,214,120,.9)', 0.4); }
      var C = crew(h), at = {}; C.forEach(function (v) { at[v.id] = v; });
      if (G - 860 < b && G + 60 > a) { V(g, 'rgba(60,84,150,.35)', G - 400, 3, 420, 4); walterDraw(g, G + at.wa.x, -hp('wa'), { roll: h.roll, look: [clamp((P.x - G) / 60, -1, 1), 0.6], sign: h.end ? 'HOME' : ['NO HURRY', 'LINE 20', 'TOGETHER'][Math.floor(h.t / 260) % 3], neck: 0.18 + sin(h.mt / 58) * 0.06, bell: h.bell > 0 ? 1 : 0.12, v: h.end ? 0 : 0.4, fam: { mom: 0, dad: 0, shad: 0, chenoa: 0, annie: 0 }, vest: 0, talk: 0 }); }
      if (G + 480 > a) { shadow(g, G + at.ta.x, 92); tallyDraw(g, G + at.ta.x, -hp('ta') - Math.abs(sin(h.mt / 58 * 3.14)) * 2, { mood: h.beat === 28 || h.beat === 29 ? 'kind' : 'glad', look: [-0.8, 0.5], talk: SONG[h.beat] > 0, full: 1 }); lantern(g, G + at.ta.x + 74, -46 - hp('ta')); }
      var pts = [[G + at.pim.x + 5, -1 - hp('pim')]]; for (i = 17; i >= 0; i--) { w = at['c' + i]; if (i % 2 === 0) pts.push([G + w.x, -4 - hp('c' + i)]); } rope(g, pts); for (var row = 0; row < 2; row++) for (i = row; i < 18; i += 2) { w = at['c' + i]; if (G + w.x < a - 10 || G + w.x > b + 10) continue; q = P.x - G - w.x; shadow(g, G + w.x, 6); smallDraw(g, G + w.x, w.y || 0, i, { walk: !h.end, hop: hp('c' + i), look: Math.abs(q) < 60 ? [q > 0 ? 1 : -1, -1] : [1, 0], talk: SONG[h.beat] > 0, glad: hp('c' + i) > 3 }); }
      /* the family: they walk along beside his wheels, and somebody rides on Dad's shoulders */
      C.forEach(function (v) { if (v.fam) { shadow(g, G + v.x, 8); person(g, v.id, G + v.x, 6, 1, SONG[h.beat] > 0, !h.end || v.run, hp(v.id)); } }); glitchyDraw(g, G + at.gl.x + 1, -14 - hp('dad') - hp('gl'), { calm: hp('gl') > 1, wave: 1, look: 1 });
      shadow(g, G + at.sm.x, 11); F.sameDraw(g, G + at.sm.x, 4 - hp('sm'), { sq: 0, face: 1, up: 0, g: 1, t: h.t }); sameVest(g, G + at.sm.x, 4 - hp('sm'));
      shadow(g, G + at.pim.x, 6); pimDraw(g, G + at.pim.x, 4, { face: 1, look: [-1, -1], hands: 'rock', glad: hp('pim') > 2 || SONG[h.beat] > 0 && h.t % 200 > 90, talk: SONG[h.beat] > 0, step: h.end ? 0 : 1 + Math.floor(h.mt / 15) % 2, hop: hp('pim') }); shadow(g, P.x + 5, 7);
    });
    g.save(); g.translate(Math.round(W / 2 - c[0] * z), Math.round(py - c[1] * z)); g.scale(z, z); kid(g, P.x + 5, P.y + P.h - FY + 5); g.restore();
  }
  function lantern(g, x, y) { L(g, '#c8d0dc', x, y - 14, x, y - 6, 1); R(g, O, x - 6, y - 7, 13, 16); R(g, '#c89030', x - 5, y - 6, 11, 2); R(g, '#ffe48c', x - 4, y - 4, 9, 9); R(g, '#ffffff', x - 1, y - 2, 3, 6); R(g, '#c89030', x - 5, y + 5, 11, 3); glow(g, x, y, 34, 'rgba(255,214,110,.9)', 0.8); }
  function moon2() { return F.pic('tw_moon', 74, 74, function (g) { globe(g, 36, 36, 34, ['#f4f8fa', '#d4e2ec', '#aac0d8', '#7c94be']); for (var i = 0; i < 9; i++) V(g, '#a0b6d2', 22 + (i * 17) % 32, 20 + (i * 13) % 34, 2 + i % 4, 1.6 + i % 3); }, true); }
  function housePic() { return F.pic('tw_house', 130, 124, function (g) { var x, y; R(g, '#5c84b8', 8, 44, 122, 76); R(g, '#84acd8', 8, 44, 4, 76); for (y = 52; y < 120; y += 8) R(g, '#4a6c9c', 8, y, 122, 1); P4(g, '#3c4c80', [[0, 46], [60, 4], [130, 8], [130, 46]]); for (x = 0; x < 130; x++) { y = x < 60 ? 46 - x * 0.7 : 4 + (x - 60) * 0.06; R(g, '#a8c8f0', x, y - 1, 1, 9); R(g, '#ffffff', x, y - 2, 1, 6); } R(g, '#fff4dc', 28, 62, 32, 58); R(g, '#d8504c', 31, 65, 26, 55); R(g, '#f08078', 31, 65, 26, 2); R(g, '#ffe48c', 36, 70, 16, 14); R(g, '#fff4dc', 43, 70, 2, 14); D(g, '#ffd860', 53, 96, 2); R(g, '#fff4dc', 72, 64, 40, 32); R(g, '#ffd880', 75, 67, 34, 26); R(g, '#fff0b8', 75, 67, 34, 7); R(g, '#fff4dc', 91, 67, 2, 26); R(g, '#ffffff', 70, 96, 44, 4); R(g, '#c8a040', 40, 54, 8, 8); R(g, '#fff6d0', 42, 57, 4, 5); R(g, '#8a5a34', 24, 117, 40, 4); for (x = 0; x < 3; x++) { R(g, ['#e8605a', '#4cb884', '#5a90e8'][x], 66 + x * 9, 112, 4, 7); R(g, ['#e8605a', '#4cb884', '#5a90e8'][x], 66 + x * 9, 117, 7, 3); } }); }

  var W0 = CUES + talk.length * 4 + 8, h = []; for (var c = 0; c < W0; c++) h.push(192);
  KinanLevels.register({
    id: 'lab-w20-twenty', world: 0, name: 'AND ONE IS TWENTY', theme: 500, up: 6, song: 'space',
    spawn: { col: 60, row: 11 },
    areas: [{ id: 'moon', name: 'AND ONE IS TWENTY', cols: W0, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, moon: { cues: CUES, len: 400, same: false }, talk: talk, goal: { col: W0 - 6, row: 11 } }]
  });
})();
