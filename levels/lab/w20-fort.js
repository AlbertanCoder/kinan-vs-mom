/* ============================================================================
   WORLD 20, THE QUIET, THE FORT: THE MOTH
   As big as a bus, soft, yellow, and never quite awake. It flies to the brightest thing in the picture and eats the light: there it is dark again.
   Kinan hangs under it by his zipper, and Same hangs from his boot. So he steers it by what he lights: he kicks what stands there, and what it hits begins to glow.
     hanging: left, right = swing    JUMP = pull at its leg, it flaps    DOWN = hang heavy    KICK = kick what stands beside his feet (the dots show where it goes)
     0  a warm hill on the roof            he stamps, and it opens an eye
     1  over the roof                      kick, clang, "Ooh."
     G1 THE WRONG CHIMNEY                  something behind it is bright, too. He has to show it something nicer
     2  three in a row                     a bell that swings, one over a chimney, one under a dish
     G2 THE YELLOW RING                    it likes that one very much. And then it likes its own wing: round and round
     3  the noodle                         a string of fairy lights, and it slurps up all of it
     G3 BED                                it is full, and it goes to sleep in the air. The tin is very far off: swing, and kick it on the way forward
     4  warm                               full to the brim it sinks and sinks; two cold chimneys on the way (tug!), and then the warm one. And all the light that it has eaten comes down on the town
   The golden candle: let it have the wrong chimney, and look what is behind that.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, LEN = 236, CUES = 240, W = CUES + 100, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 41 ? 192 : null);
  var O = F.O, R = F.R, disc = F.disc, oval = F.oval, line = F.line, poly = F.poly, tone = F.tone, clamp = F.clamp, hash = F.hash;
  var MX = 48, HX = 4, HY = 24, LEN1 = 30, VK = 6.6, VS = 1.7, GK = 0.15, EL = 0.95;   /* its mouth, the leg that he hangs from, how long that is; how hard he kicks, how much a swing adds, how things fall, how steep */
  var GOLD = '255,224,130', HIGH = 4.4;

  /* ---- THE MOTH: painted pixel by pixel, once ---- */
  var FUR = [[255, 253, 240], [255, 240, 204], [246, 218, 158], [222, 178, 116], [168, 120, 88]];
  /* a ball of fur, light from the top left */
  function blob(g, cx, cy, rx, ry, P, tuft, seed) {
    for (var y = Math.floor(cy - ry - 4); y <= cy + ry + 4; y++) for (var x = Math.floor(cx - rx - 4); x <= cx + rx + 4; x++) {
      var u = (x - cx) / rx, v = (y - cy) / ry, r = Math.sqrt(u * u + v * v), a = Math.atan2(v, u), e = 1 + tuft * (0.5 * Math.sin(a * 19 + seed) + 0.5 * Math.sin(a * 31 + seed * 3)); if (r > e) continue;
      var s = 0.5 + (u * 0.42 + v * 0.75) * 0.62 + (hash(x * 3 + y, (y - x) >> 1) % 100 - 50) / 420, k = clamp(Math.floor(s * 5), 0, 4), q = P[k]; g.fillStyle = 'rgb(' + q[0] + ',' + q[1] + ',' + q[2] + ')'; g.fillRect(x, y, 1, 1);
    }
  }
  var WF = 11, wingAt = function (i) { return -0.75 + i / (WF - 1) * 2.05; };   /* the wing's angle in picture i: down, level, up */
  /* one wing. near: the one on our side. i < 0: folded, lying over it like a blanket */
  function wing(i, near) {
    return F.pic('mw' + i + near, 118, 176, function (g) {
      var f = i < 0 ? -0.5 : wingAt(i), k = Math.sin(f) - (near ? 0.26 : -0.2) * Math.cos(f), hx = 84, hy = 88, x, y; if (Math.abs(k) < 0.09) k = k < 0 ? -0.09 : 0.09;
      for (y = 0; y < 176; y++) for (x = 0; x < 118; x++) {
        var b = -(y - hy) / k; if (b < -3 || b > 84) continue; var a = x - hx + 0.34 * b, a1 = a + 3 - (b - 38) * 0.22, n1 = Math.hypot(a1 / 27, (b - 39) / 39), a2 = a + 31, n2 = Math.hypot(a2 / 25, (b - 25) / 27), an = Math.atan2(b - 39, a1), fore = n1 < 1 + 0.03 * Math.sin(an * 13), hind = n2 < 1 + 0.04 * Math.sin(Math.atan2(b - 25, a2) * 11); if (!fore && !hind) continue;
        var n = fore ? n1 : n2, sp = fore ? Math.hypot(a1 + 1, b - 47) : Math.hypot(a2 + 3, b - 27), z = fore ? 11 : 8, c, ve = Math.abs(((Math.atan2(a, b + 6) * 9) % 1 + 1) % 1 - 0.5) < 0.07;
        if (n > 0.93) c = [196, 122, 66]; else if (n > 0.86) c = [255, 246, 214]; else if (n > 0.8) c = [236, 160, 74]; else c = b < 16 ? [255, 238, 176] : n > 0.55 ? [250, 200, 92] : [255, 222, 120]; if (ve && n < 0.8) c = [232, 172, 80];
        if (sp < z + 2) c = [255, 246, 214]; if (sp < z) c = [240, 108, 96]; if (sp < z * 0.66) c = [92, 44, 96]; if (sp < z * 0.4) c = [120, 170, 240]; if (Math.hypot(a + (fore ? 4 : 36) - (fore ? (b - 38) * 0.22 - 3 : 0), b - (fore ? 50 : 29)) < z * 0.22) c = [255, 255, 255];
        var sh = near ? (fore ? 1 : 0.9) : 0.72; if (fore && near && hind && false) sh = 1; g.fillStyle = 'rgb(' + Math.round(c[0] * sh) + ',' + Math.round(c[1] * sh * (near ? 1 : 0.95)) + ',' + Math.round(c[2] * (near ? sh : 0.86)) + ')'; g.fillRect(x, y, 1, 1);
      }
    });
  }
  var belly = function () { return F.pic('mbelly', 72, 52, function (g) { var q = document.createElement('canvas'), x, y; blob(g, 36, 26, 31, 21, FUR, 0.06, 2); g.globalCompositeOperation = 'source-atop'; for (var i = 0; i < 4; i++) for (y = 0; y < 52; y++) { x = 12 + i * 13 - Math.round(Math.pow((y - 26) / 21, 2) * 5); R(g, 'rgba(226,142,70,.75)', x, y, 5, 1); R(g, 'rgba(255,196,110,.7)', x, y, 1, 1); } }); };
  var chest = function () { return F.pic('mchest', 56, 52, function (g) { blob(g, 28, 26, 23, 21, FUR, 0.09, 5); }); };
  var headp = function () { return F.pic('mhead', 50, 46, function (g) { blob(g, 25, 23, 20, 18, FUR, 0.05, 8); }); };
  var ruff = function () { return F.pic('mruff', 30, 50, function (g) { blob(g, 15, 25, 11, 21, [[255, 255, 252], [255, 250, 232], [255, 238, 204], [240, 208, 160], [206, 160, 120]], 0.16, 3); }); };
  /* its feelers: two feathers */
  function feeler(g, x, y, up, k, lean) { var u4 = Math.round(up * 5); g.drawImage(F.pic('mfl' + k + u4, 64, 48, function (q) { feeler0(q, 32, 40, u4 / 5, k, lean); }, true), Math.round(x) - 32, Math.round(y) - 40); }
  function feeler0(g, x, y, up, k, lean) { for (var i = 0; i <= 20; i++) { var u = i / 20, X = x + (u * 20 + Math.sin(u * 2.4) * 3) * (lean || 1), Y = y - Math.sin(u * 1.9) * (13 + up * 9) + u * u * 7 * (1 - up), w = Math.round(Math.sin(u * 2.9) * 5 + 1); if (i % 2 === 0) { line(g, k ? '#b8743c' : '#d89448', X, Y, X - w * 0.5, Y - w, 1); line(g, k ? '#b8743c' : '#d89448', X, Y, X + w * 0.9, Y + w * 0.5, 1); } R(g, k ? '#7c4a2c' : '#a4602c', X, Y, 2, 2); } }
  /* all of it. o: { f: -1..1 which way (between: it turns), w: wing picture, fold, lid 0..1 (shut), look [x, y], mouth 'smile' | 'ooh' | 'munch' | 'sleep' | 'puff', full 0..1, up: its feelers, t } */
  function moth(g, x, y, o) {
    var B = F.B, t = o.t || 0, sx = Math.abs(o.f) < 0.22 ? (o.f < 0 ? -0.22 : 0.22) : o.f, i, w = clamp(Math.round(o.w), 0, WF - 1), by = Math.round(Math.sin(t / 17)), full = o.full || 0, img = function (p, X, Y) { g.drawImage(p, Math.round(X), Math.round(Y)); };
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(sx, 1);
    if (!o.fold) img(wing(w, false), 8 - 85, -16 - 89);
    /* the belly gets bigger and brighter with all that it has eaten */
    var bw = 1 + full * 0.16; g.save(); g.translate(-34, 8 + by); g.rotate(-0.12); g.scale(bw, bw); img(belly(), -37, -27); if (full > 0.02) { g.globalAlpha = Math.min(0.85, full); oval(g, '#fff6b8', 0, 1, 27, 17); g.globalAlpha = 1; oval(g, '#ffffff', -6, -5, 10 * full, 5 * full); } g.restore();
    /* legs, in socks */
    if (!o.fold) for (i = 0; i < 4; i++) { var lx = -14 + i * 9, sw = Math.sin(t / 9 + i * 1.3) * 2.5; line(g, O, lx - 1, 16, lx - 1 + sw, 25, 4); line(g, '#a8744c', lx, 16, lx + sw, 25, 2); disc(g, O, lx + 1 + sw, 27, 3.6); disc(g, i % 2 ? '#f08a7a' : '#7cc0e8', lx + 1 + sw, 27, 2.6); }
    img(chest(), -29, -27); feeler(g, 25, -15, o.up || 0, 1, -0.55);
    img(ruff(), 4, -26); img(headp(), 5, -26 + by); feeler(g, 33, -15 + by, o.up || 0, 0, 0.9);
    /* its face */
    var ey = -4 + by, lid = clamp(o.lid == null ? 0.45 : o.lid, 0, 1), L = o.look || [0, 0];
    [[25, 9, 10], [42, 6, 8]].forEach(function (q, n) { var X = q[0], rx = q[1], ry = q[2]; oval(g, O, X, ey, rx, ry); oval(g, '#4a2350', X, ey, rx - 1, ry - 1); oval(g, '#7a3f78', X, ey + ry * 0.45, rx - 3, ry * 0.35); disc(g, '#ffffff', X - rx * 0.3 + L[0] * 2, ey - ry * 0.35 + L[1] * 2, n ? 2 : 3); R(g, '#ffffff', X + rx * 0.35 + L[0] * 2, ey + ry * 0.3 + L[1], 2, 2);
      var hgt = Math.round((ry * 2 + 2) * lid); if (hgt > 1) { g.save(); g.beginPath(); g.rect(X - rx - 1, ey - ry - 1, rx * 2 + 2, hgt); g.clip(); oval(g, '#ffe9b4', X, ey, rx, ry); oval(g, '#fff8dc', X - 1, ey - ry * 0.4, rx - 3, ry * 0.4); g.restore(); var lw = lid > 0.95 ? 1 : Math.sqrt(Math.max(0.05, 1 - Math.pow(hgt / (ry + 1) - 1, 2))); R(g, O, X - rx * lw, ey - ry - 1 + hgt, rx * 2 * lw, 1); if (lid > 0.95) for (var e = -1; e < 2; e++) R(g, O, X + e * 4, ey - ry + hgt, 1, 2); } });
    g.globalAlpha = 0.75; oval(g, '#ff9c94', 21, 7 + by, 4, 2.4); oval(g, '#ff9c94', 44, 6 + by, 3, 2); g.globalAlpha = 1;
    var m = o.mouth || 'smile'; if (m === 'ooh') { oval(g, O, 36, 11 + by, 4 + (o.big || 0), 4.6 + (o.big || 0)); oval(g, '#e0606c', 36, 12 + by, 2.4 + (o.big || 0), 2.6 + (o.big || 0)); } else if (m === 'munch') { var q = (t >> 3) % 2; oval(g, '#ffe9b4', 38, 10 + by, 8, 5 - q); R(g, O, 33, 10 + by + q, 9, 1); R(g, O, 32, 9 + by + q, 1, 1); R(g, O, 42, 9 + by + q, 1, 1); } else if (m === 'puff') { disc(g, '#ffd8a0', 30, 10 + by, 5); disc(g, '#ffd8a0', 43, 9 + by, 4); R(g, O, 36, 10 + by, 3, 2); } else if (m === 'sleep') oval(g, O, 36, 10 + by, 2 + Math.sin(t / 26) * 0.8, 1.6 + Math.sin(t / 26)); else { R(g, O, 32, 9 + by, 1, 1); R(g, O, 33, 10 + by, 6, 1); R(g, O, 39, 9 + by, 1, 1); }
    if (o.fold) { g.save(); g.translate(-2, -12 + by); img(wing(-1, true), -85, -89); g.restore(); } else img(wing(w, true), -4 - 85, -14 - 89);
    g.restore();
  }

  /* ---- WHAT CAN GLOW ---- */
  /* a station: something stands on a roof at column `can` (row `top` is the roof), and the light hangs up in front of it. The moth eats that light, and then Kinan hangs beside the next can */
  var ST = [
    { can: 23, top: 12, no: 1 }, { can: 34, top: 12, k: 'lamp', v: 2 }, { can: 45.3, top: 11, k: 'lamp', v: 2 }, { can: 56, top: 11, k: 'bell', v: 2 }, { can: 68.2, top: 11, k: 'hotel', v: 3 },
    { can: 78.6, top: 10, k: 'bell', v: 2, sway: 1 }, { can: 89, top: 9, k: 'lamp', v: 2 }, { can: 100.5, top: 11, k: 'bell', v: 2 }, { can: 114, top: 9, no: 1, post: 1 }, { can: 125.5, top: 9, k: 'sun', v: 4 }, { can: 186, top: 11, k: 'end', v: 3 }
  ];
  var KIND = {
    lamp: { r: 15, R: 6, s: function () { tone(1320, 0.4, 'sine', 0.05); } }, bell: { r: 16, R: 6.5, s: function () { tone(784, 1.2, 'sine', 0.1); tone(1568, 0.8, 'sine', 0.04); } }, hotel: { r: 24, R: 8, s: function () { tone(120, 0.3, 'square', 0.04); tone(990, 0.3, 'square', 0.02, 1320); } },
    sun: { r: 26, R: 9, s: function () { tone(440, 1.6, 'sine', 0.1); tone(660, 1.4, 'sine', 0.06); } }, stack: { r: 20, R: 7, s: function () { tone(140, 0.6, 'sawtooth', 0.04, 90); } }, dish: { r: 24, R: 7, s: function () { tone(330, 0.9, 'triangle', 0.12, 300); tone(990, 0.5, 'sine', 0.04); } }, round: { r: 18, R: 7, s: function () { tone(1047, 0.8, 'sine', 0.08); } },
    snow: { r: 1, R: 2.6, s: function () { tone(300, 0.1, 'triangle', 0.05, 160); } }, bulb: { r: 16, R: 4, s: function () { tone(1047, 0.5, 'sine', 0.07); } }, end: { r: 16, R: 6, s: function () { } }, gong: { r: 46, R: 15, s: function () { tone(98, 4, 'sine', 0.26, 92); tone(147, 3.4, 'sine', 0.16, 140); tone(392, 2.4, 'sine', 0.08); tone(588, 2, 'triangle', 0.04); } }
  };
  function light(M, id, k, x, y, v, o) { var L = Object.assign({ id: id, k: k, x: x, y: y, v: v, st: 'dark', t: 0, r: KIND[k].r, R: KIND[k].R, sh: 0 }, o); M.s.L.push(L); return L; }
  var sprite = {
    lamp: function (g) { R(g, '#3c4a80', 12, 0, 3, 5); poly(g, '#3c4a80', [[4, 12], [8, 4], [19, 4], [23, 12]]); poly(g, '#7c94cc', [[4, 12], [8, 4], [12, 4], [9, 12]]); R(g, '#5a6ca4', 3, 11, 21, 2); disc(g, '#8a94b8', 13.5, 17, 7); disc(g, '#b8c4e4', 11.5, 15, 3); R(g, '#c8a040', 10, 12, 7, 3); },
    bell: function (g) { R(g, '#7c481c', 11, 0, 5, 4); poly(g, '#a8682a', [[8, 5], [19, 5], [21, 16], [26, 22], [1, 22], [6, 16]]); poly(g, '#d09038', [[8, 5], [15, 5], [15, 22], [1, 22], [6, 16]]); poly(g, '#ffd880', [[9, 6], [11, 6], [9, 17], [6, 20], [8, 15]]); R(g, '#7c481c', 1, 21, 25, 2); disc(g, '#5a3420', 13.5, 25, 3); },
    round: function (g) { disc(g, '#e8d8c0', 18, 18, 17); disc(g, '#8a7aa0', 18, 18, 14); disc(g, '#56628e', 18, 18, 13); R(g, '#e8d8c0', 17, 4, 2, 28); R(g, '#e8d8c0', 4, 17, 28, 2); },
    dish: function (g) { poly(g, '#7484b0', [[2, 14], [18, 0], [44, 26], [40, 44], [20, 36]]); poly(g, '#e8f0fe', [[2, 14], [16, 2], [41, 27], [38, 42], [19, 33]]); poly(g, '#a8bce4', [[8, 18], [30, 36], [38, 42], [19, 33]]); line(g, '#5c6c94', 24, 20, 42, 6, 2); disc(g, '#ffcc50', 43, 5, 4); },
    hotel: function (g) { R(g, '#3a2c5c', 0, 0, 24, 58); R(g, '#5a4884', 2, 2, 20, 54); R(g, '#46386c', 4, 4, 16, 50); 'ROOMS'.split('').forEach(function (q, i) { F.text(g, q, 12, 10 + i * 10, '#8a7ab0', 10, false); }); },
    sun: function (g) { for (var i = 0; i < 12; i++) { var a = i * 0.5236; poly(g, i % 2 ? '#b8843c' : '#d8a850', [[30 + Math.cos(a - 0.16) * 20, 30 + Math.sin(a - 0.16) * 20], [30 + Math.cos(a) * 30, 30 + Math.sin(a) * 30], [30 + Math.cos(a + 0.16) * 20, 30 + Math.sin(a + 0.16) * 20]]); } disc(g, '#8a5a2c', 30, 30, 20); disc(g, '#d8a850', 30, 30, 18.5); disc(g, '#f0c878', 26, 26, 12); disc(g, '#d8a850', 28, 28, 12); for (i = -1; i < 2; i += 2) { R(g, '#7c4a24', 30 + i * 7 - 3, 26, 6, 1); R(g, '#7c4a24', 30 + i * 7 - 2, 27, 4, 1); } R(g, '#7c4a24', 25, 36, 10, 1); R(g, '#7c4a24', 24, 35, 1, 1); R(g, '#7c4a24', 35, 35, 1, 1); },
    bulb: function (g) { R(g, '#4a5a8c', 6, 0, 4, 5); disc(g, '#8a94b8', 8, 11, 6); disc(g, '#c8d4f0', 6, 9, 2); }, end: function (g) { R(g, '#4a5a8c', 6, 0, 4, 5); disc(g, '#8a94b8', 8, 11, 6); disc(g, '#c8d4f0', 6, 9, 2); }
  };
  var SZ = { lamp: [27, 25, 17], bell: [27, 28, 14], round: [36, 36, 18], dish: [46, 45, 22], hotel: [24, 58, 28], sun: [60, 60, 30], bulb: [16, 18, 11], end: [16, 18, 11] };
  var GLOW = { lamp: ['#ffe27a', 26], bell: ['#ffd070', 26], round: ['#ffd070', 34], dish: ['#ffe8a0', 34], hotel: ['#ff7ac0', 36], sun: ['#ffd84a', 54], bulb: ['#fff0a0', 20], end: ['#fff0a0', 22], stack: ['#ff8a4a', 44], gong: ['#ffd84a', 96], snow: ['#fff6c0', 14] };
  function drawLight(g, L, ox, dark, S) {
    if (L.k === 'snow' || L.k === 'stack' || L.k === 'gong') return; var z = SZ[L.k], x = L.x - ox, y = L.y, t = F.B.frame, im = F.pic('ml' + L.k, z[0], z[1], sprite[L.k]), sw = L.sway ? 0 : L.sh > 0 ? Math.sin(t * 0.7) * L.sh / 16 : 0;
    /* what it hangs from */
    var pc = dark ? '#1c2a58' : '#4a5a8c', pl = dark ? '#2a3b74' : '#8ca4d8', px = Math.round(x + (L.back || 14)), base = L.base || y + 90;
    if (L.k === 'lamp' || L.k === 'bell') { var arm = L.arm || y - 26; R(g, pc, px, arm, 4, base - arm); R(g, pl, px, arm, 1, base - arm); R(g, pc, Math.min(px, x - 3), arm, Math.abs(px - x) + 6, 3); R(g, pl, Math.min(px, x - 3), arm, Math.abs(px - x) + 6, 1); line(g, pl, x + (L.ax || 0), arm, x, y - z[2], 1); }
    if (L.k === 'hotel') { R(g, pc, x + 11, y - 20, 14, 3); R(g, pc, x + 11, y + 14, 14, 3); R(g, pc, x + 23, y - 40, 4, base - y + 40); R(g, pl, x + 23, y - 40, 1, base - y + 40); }
    if (L.k === 'sun') { R(g, pc, x - 3, y + 26, 6, base - y - 26); R(g, pl, x - 3, y + 26, 2, base - y - 26); R(g, pc, x - 12, base - 5, 24, 5); }
    if (L.k === 'round') { }
    var b = dark ? F.night('ml' + L.k, im) : im; g.save(); g.translate(Math.round(x), Math.round(y)); if (sw || L.a) g.rotate((L.a || 0) + sw); g.drawImage(b, -Math.round(im.width / 2), -z[2] - 1);
    if (!dark && L.st === 'lit') { g.globalCompositeOperation = 'source-over'; var c = GLOW[L.k][0]; if (L.k === 'lamp') { disc(g, '#fff6c8', 0, 0, 7); disc(g, '#ffffff', -1, -1, 4); } else if (L.k === 'hotel') 'ROOMS'.split('').forEach(function (q, i) { F.text(g, q, 0, -19 + i * 10, i === (t >> 3) % 7 ? '#fff0fa' : '#ff8ad0', 10, false); }); else if (L.k === 'bulb' || L.k === 'end') { disc(g, '#fffbe0', 0, 0, 6); } else { g.globalAlpha = 0.45 + 0.15 * Math.sin(t / 7); disc(g, '#fff6b0', 0, 0, L.k === 'sun' ? 19 : L.k === 'dish' ? 15 : L.k === 'round' ? 13 : 9); g.globalAlpha = 1; } }
    if (!dark && L.st === 'eaten') { g.globalAlpha = 0.45; disc(g, '#141a3a', 0, 0, L.k === 'sun' ? 19 : 9); g.globalAlpha = 1; } g.restore();
  }

  /* ---- WHAT HE KICKS ---- */
  var CAN = ['can', 'puck', 'can', 'boot', 'can', 'pot', 'puck', 'can'];
  var canPic = function (k) { return F.pic('mc' + k, 16, 14, function (g) { if (k === 'puck') { oval(g, '#14182c', 8, 10, 8, 4); oval(g, '#2c3450', 8, 7, 8, 4); oval(g, '#4a5680', 7, 6, 5, 2); } else if (k === 'boot') { R(g, '#a83c48', 3, 0, 7, 9); R(g, '#e8605a', 3, 0, 3, 9); R(g, '#a83c48', 3, 8, 12, 5); R(g, '#e8605a', 3, 8, 11, 2); R(g, '#5a2430', 3, 12, 13, 2); R(g, '#fff4dc', 2, 0, 9, 3); } else if (k === 'pail') { poly(g, '#5c6c9c', [[1, 3], [15, 3], [13, 14], [3, 14]]); poly(g, '#d4e2fa', [[2, 4], [6, 4], [6, 14], [4, 14]]); poly(g, '#94a4cc', [[6, 4], [14, 4], [12, 14], [6, 14]]); R(g, '#ffffff', 1, 2, 14, 2); R(g, '#3c4870', 3, 9, 11, 1); } else if (k === 'pot') { poly(g, '#a8503c', [[2, 3], [14, 3], [12, 14], [4, 14]]); poly(g, '#e08058', [[2, 3], [7, 3], [7, 14], [4, 14]]); R(g, '#c86848', 1, 1, 14, 3); R(g, '#ffb088', 1, 1, 14, 1); } else { R(g, '#d8504a', 3, 1, 10, 12); R(g, '#ff8a7a', 3, 1, 3, 12); R(g, '#f8f0dc', 3, 5, 10, 4); R(g, '#d4dae8', 3, 0, 10, 2); R(g, '#8a92aa', 3, 12, 10, 2); } }); };
  function solidAt(M, x, y) { return y < 15 * T && F.B.solid(Math.floor(x / T), Math.floor(y / T)); }
  /* one step of something that he kicked: it falls, and it leans a bit towards what could glow. Returns what it hit */
  function step(M, o) {
    var S = M.s, i, L, d, best = null, bd = F.B.easy ? 58 : 26; o.vy += GK; o.n++;
    for (i = 0; i < S.L.length; i++) { L = S.L[i]; if (L.st !== 'dark' || L.no) continue; d = Math.hypot(L.x - o.x, L.y - o.y) - L.r; if (L.high && !(S.lift > 0 || o.up) && d >= 5) continue; if (d < 5) { o.x += o.vx * 0.5; o.y += o.vy * 0.5; return L; } if (d < bd && (L.x - o.x) * o.vx > 0) { bd = d; best = L; } }
    if (best && o.n > 14) { d = Math.max(1, Math.hypot(best.x - o.x, best.y - o.y)); o.vx += (best.x - o.x) / d * 0.34; o.vy += (best.y - o.y) / d * 0.5; }
    o.x += o.vx; o.y += o.vy; if (o.n > 6 && solidAt(M, o.x, o.y)) return 'roof'; if (o.y > 262 || o.n > 150) return 'deep'; return null;
  }
  function shot(M, k, d, a0, w0) { var S = M.s, a = (a0 == null ? S.a : a0) * d, w = clamp((w0 == null ? S.w : w0) * d / 0.062, -0.5, 1), v = (k.id === 10 ? 5.5 : VK) + VS * w + (S.lift > 0 ? 1.7 : 0), e = clamp(EL + a * 0.3 + (S.lift > 0 ? 0.1 : 0), 0.55, 1.3); if (k.id === 5 && !(S.lift > 0)) v *= 0.74;   /* (a pot full of snow: too heavy, unless the moth lifts him at that moment) */ return { x: k.x, y: k.y, vx: Math.cos(e) * v * d, vy: -Math.sin(e) * v, n: 0, k: k.k }; }
  function reach(M) { var S = M.s, best = null, bd = F.B.easy ? 44 : 36; S.cans.forEach(function (k) { if (k.st !== 'on') return; var d = Math.hypot(k.x - S.kx, (k.y - S.ky - 8) * 0.9); if (d < bd) { bd = d; best = k; } }); return best; }
  function preview(M) { var S = M.s, k = reach(M); S.near = k; S.dots = null; S.aim = null; if (!k || !S.hang) return; var o = shot(M, k, F.B.P.face || 1), D = [], i, q = null; for (i = 0; i < 150 && !q; i++) { q = step(M, o); if (i % 5 === 3) D.push([o.x, o.y]); } S.dots = D; S.aim = q && q.id != null ? q : null; S.land = q; }

  /* ---- LIGHT ON, LIGHT OUT ---- */
  function lightUp(M, L) {
    var S = M.s, B = F.B; if (L.st === 'lit') return; L.st = 'lit'; L.t = 0; L.sh = 60; L.n = ++S.n; KIND[L.k].s(); F.ring(M, L.x, L.y + 4, { max: L.R * T, v: L.k === 'gong' ? 6 : 4.4, c: GOLD }); if (L.k !== 'snow') { F.chime(SCALE[S.note++ % SCALE.length], 1); for (var i = 0; i < 12; i++) B.part(L.x, L.y, { vx: Math.cos(i * 0.52) * 2.2, vy: Math.sin(i * 0.52) * 2.2, g: 0.02, life: 30, size: 2, color: i % 2 ? '#fff6b0' : '#ffffff', glow: true }); }
    B.haptic(12); if (L.on) L.on(M, L);
  }
  var COLD = [[207.5, 8.6], [213, 7.4]];   /* chimneys that nobody has lit: column of the middle, top */
  var SCALE = [67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67];
  /* it goes dark again: the colour runs back to where the light was */
  function unpaint(M, x, y, r, a) { var g = M.mg, X = x / 4, Y = (y + M.mu * T) / 4, q = r / 4, k = g.createRadialGradient(X, Y, q * 0.7, X, Y, q); k.addColorStop(0, 'rgba(0,0,0,' + a + ')'); k.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = k; g.fillRect(X - q, Y - q, q * 2, q * 2); g.restore(); }
  function forget(M, x, y, r) { var a = Math.floor((x - r) / T), b = Math.floor((x + r) / T), p = Math.floor((y - r) / T), q = Math.floor((y + r) / T); for (var j = p; j <= q; j++) for (var i = a; i <= b; i++) { var n = (j + M.up) * M.w + i; if (i >= 0 && i < M.w && n >= 0 && n < M.pt.length && Math.hypot(i * T + 8 - x, j * T + 8 - y) < r) M.pt[n] = 0; } }
  function ooh(M, L) { var S = M.s, z = L.v > 4 ? 26 : L.v > 2 ? 17 : 13; S.mouth = 'ooh'; S.mt = 40 + L.v * 8; S.big = L.v > 4 ? 3 : 0; S.lidTo = L.v > 4 ? 0.02 : 0.3; if (L.v > 4) S.oohT = -99; if (!S.quiet && !(S.t - (S.oohT || -99) < 80)) F.say(S.x + S.f * 40, S.y - 34, L.v > 4 ? 'OOOOOH.' : L.v > 2 ? 'Oooh.' : 'Ooh.', '#fff0b8', 54, z); tone(196, 0.5, 'sine', 0.1, L.v > 2 ? 330 : 262); S.oohT = S.t; }

  /* ---- THE NOODLE: a string of fairy lights all over the town ---- */
  var KNOT = [[139, 4.65], [144, 7], [149.5, 5.5], [154, 0.5], [159, -5], [165, -8.5], [169.5, -5], [167, -0.5], [162.5, -3.5], [165.5, -9], [172, -10], [177, -4.5], [181, 2.5], [184.5, 6.4], [187.75, 6.65]], ROPE = null;
  function rope() { if (ROPE) return ROPE; var P = [], i, u, j; for (i = 0; i < KNOT.length - 1; i++) { var a = KNOT[Math.max(0, i - 1)], b = KNOT[i], d = KNOT[i + 1], e = KNOT[Math.min(KNOT.length - 1, i + 2)]; for (u = 0; u < 1; u += 0.02) P.push([0, 1].map(function (n) { return T * 0.5 * (2 * b[n] + (d[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * u * u + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * u * u * u); })); }
    var Q = [P[0]], left = 0; for (i = 1; i < P.length; i++) { var dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], l = Math.hypot(dx, dy); while (left + l >= 4) { var f = (4 - left) / l; Q.push([P[i - 1][0] + dx * f, P[i - 1][1] + dy * f]); P[i - 1] = Q[Q.length - 1]; dx = P[i][0] - P[i - 1][0]; dy = P[i][1] - P[i - 1][1]; l = Math.hypot(dx, dy); left = 0; } left += l; } return ROPE = Q; }   /* a point every 4 px */

  var talk = F.AT(CUES, [
    ['KINAN', 'This hill is warm.', 1.3],                                                    /* 0 */
    ['KINAN', 'I\'m not a lamp! I\'m a KID!', 1.5],
    ['MOTH', 'Ooh, kid.', 1.1],
    ['KINAN', 'No no no no, not LEFT!', 1.3],                                                 /* 3 */
    ['MOTH', 'Ooh, left.', 1.1],
    ['KINAN', 'That one\'s not for you! It\'s for Glitchy!', 1.8],                             /* 5 */
    ['MOTH', 'Ooh. Glitchy.', 1.3],
    ['MOTH', 'Ooh. ...Oh. That\'s me.', 1.7],                                                 /* 7 */
    ['KINAN', 'That\'s not a NOODLE!', 1.2],
    ['MOTH', 'Mm. Noodle.', 1.1],                                                             /* 9 */
    ['KINAN', 'Don\'t go to SLEEP! We\'re in the AIR!', 1.7],
    ['KINAN', 'Up THERE! That one\'s REALLY shiny!', 1.8],                                     /* 11 */
    ['MOTH', 'Warm.', 1.1],
    ['KINAN', 'Can I have my zipper back?', 1.6],                                             /* 13 */
    ['MOTH', 'Mm. Same time tomorrow.', 1.8],
    ['KINAN', '"Don\'t fight the wheel, buddy. Just show it something nicer."', 2.6],          /* 15 */
    ['SAME', 'SAME?!', 0.7]
  ]);

  /* candles: along the way he hangs, some up, some down */
  var C = [[6, 10], [9, 10], [12, 10]], way = function (a, b, d) { for (var i = 1; i < 5; i++) { var u = i / 5, x = (ST[a].can - 1) * (1 - u) + (ST[b].can - 1) * u, y = (ST[a].top - 1.2) * (1 - u) + (ST[b].top - 1.2) * u; C.push([Math.round(x), Math.round(y + Math.sin(u * 3.14) * d)]); } };
  way(0, 1, 0); way(1, 2, -2); way(2, 3, 2); way(3, 4, -2); way(4, 5, 2); way(5, 6, -2); way(6, 7, -1); way(7, 8, 2); way(8, 9, -2);

  (function () { var Q = rope(), i, n = 0; for (i = 20; i < Q.length - 14; i += 11) { n++; var a = Q[i], u = i / Q.length, dx = u > 0.4 && u < 0.62 ? 0 : 1, off = [[0, 0], [26, -4], [0, -40], [-24, -4], [0, 34]][n % 5]; C.push([Math.round((a[0] - 44 * dx + off[0]) / T), Math.round((a[1] + 50 + off[1]) / T)]); } })();

  F.level('20-fort', {
    init: function (M) {
      var S = M.s = { mode: 'sleep', t: 0, x: 19 * T, y: 12 * T - 26, vx: 0, vy: 0, f: 1, fa: 1, bob: 0, bv: 0, flap: 0, fv: 0.13, a: 0, w: 0, kx: 0, ky: 0, hang: 0, L: [], cans: [], fly: [], full: 0, n: 0, note: 0, lid: 1, lidTo: 1, mouth: 'sleep', mt: 0, home: 0, tg: null, eat: 0, near: null, dust: [], sx: 0, sy: 0, spx: 0, spy: 0, miss: 0, past: [], st: 0, chain: 0, hx: HX };
      ST.forEach(function (q, i) { var y = q.top * T - 8; q.x = q.can * T; if (!q.post || 1) S.cans.push({ id: i, x: q.x, y: y, k: i === 10 ? 'pail' : CAN[i % CAN.length], st: i === 10 ? 'wait' : 'on', t: 99 }); if (!q.no) light(M, i, q.k, q.x + 1.75 * T, (q.top - 4.35) * T, q.v, { main: 1, sway: q.sway, base: q.top * T, ax: 0 }); });
      var by = function (id) { return S.L.filter(function (q) { return q.id === id; })[0]; }; S.by = by; by(4).base = 15 * T; by(6).y -= HIGH * T; by(6).high = 1;
      /* the wrong chimney, and what is behind it */
      light(M, 'W', 'stack', 49 * T, 3 * T, 2.6, { no: 1 }); S.cans.push({ id: 'W', x: 50.75 * T, y: 7 * T - 8, k: 'can', st: 'on', t: 99 });
      light(M, 'G', 'round', 37.6 * T, 2.4 * T, 2.7, { on: function (M) { M.s.gold = F.B.gold(); if (M.s.gold) { M.s.gt = 0; } } });
      light(M, 'D', 'dish', 103.4 * T, 0.6 * T, 2.5, {});
      light(M, 'B', 'bulb', 139 * T, 4.65 * T, 3, { on: function (M) { M.s.nood = { u: 0, lit: 0, t: 0 }; } }); by(10).no = 1;
      light(M, 'T', 'gong', 203.8 * T, 3.2 * T, 9, {});
      S.rope = rope(); S.end = { x: 219 * T, y: 9 * T };
    },
    start: function (M) { var g = F.B.gold(); if (g) g.y = 9999; },
    pre: function (M) { think(M); },
    slam: function (M, x, y) { var S = M.s; if (S.mode === 'sleep' && Math.abs(x - S.x) < 9.5 * T) S.poke = 1; if (S.mode === 'sleep' && F.B.P.rideM) { F.say(x, y - 30, 'Fff.', '#fff0b8', 40); S.poke = 1; S.boing = 12; return true; } return false; },
    kick: function (M, d) {
      var S = M.s, B = F.B, P = B.P; if (S.mode === 'nap' && Math.abs(P.x - S.x) < 60) { F.say(S.x + 30, S.y - 30, '♥', '#ff8a9a', 60, 16); tone(262, 0.4, 'sine', 0.08, 330); S.pat = 30; return true; } if (!S.hang) return false;
      S.echo = M.t + 81; var k = reach(M); if (!k) { S.w += d * 0.02; return true; }
      var z = S.past[Math.max(0, S.past.length - 4)] || S, o = shot(M, k, d, z.a, z.w); o.id = k.id; o.a = 0; o.up = S.lift > 0; if (k.id === 5 && !o.up) F.say(k.x, k.y - 26, 'heavy!', '#ffc8a8', 40, 11); k.st = 'gone'; k.t = 0; S.fly.push(o); tone(520, 0.06, 'square', 0.06, 200); tone(1200, 0.14, 'triangle', 0.05, 700); B.dust(k.x, k.y + 4, 5, 'rgba(255,255,255,.9)'); F.say(k.x, k.y - 12, k.k === 'boot' ? 'TONK' : 'TINK', '#ffe27a', 24, 10); S.w -= d * 0.012; return true;
    },
    flip: function (M) { var S = M.s; if (!S.hang) return 0; var k = -S.a * (F.B.P.face || 1) / 6.2832; k = (k % 1 + 1) % 1; return k < 0.004 || k > 0.996 ? 0 : k; },
    cam: function (M) { var S = M.s; if (S.mode === 'sleep' || S.mode === 'nap') return null; var y = S.y - 90; if (M.yel && M.yel.on && M.yel.t < 200) y -= 46; if (S.tg && S.mode === 'fly') y += clamp((S.tg.y - S.y) * 0.3, -30, 24); return clamp(y, -M.up * T, 40); },
    hall: function (M) {
      var S = M.s, B = F.B, W2 = B.W / 2; if (!S.hang && S.mode !== 'wake') return null; var to = S.x + 24; if (S.mode === 'fly' || S.mode === 'whirl') { var n = S.tg || (S.aim && S.aim.k !== 'snow' ? S.aim : null) || next(M), room = Math.max(20, (B.seen[1] - B.seen[0]) / 2 - 66); if (n) to = S.x + clamp((n.x - S.x) * 0.5, -room, room); } if (S.mode === 'noodle') to = S.x + 40; if (S.mode === 'land' || S.mode === 'sit') to = S.x + 20;
      S.cx = S.cx == null ? B.camX + W2 : S.cx + clamp((to - S.cx) * 0.045, -5, 5); return S.cx - W2;
    },
    back: function (M, g, ox, dark) { far(M, g, ox, dark); },
    front: function (M, g, ox, dark) { front(M, g, ox, dark); },
    mid: function (M, g, ox) { mid(M, g, ox); },
    over: function (M, g, ox) { over(M, g, ox); },
    look: function (M) { var S = M.s; return { s: { mode: S.mode, home: S.home, x: +(S.x / T).toFixed(1), y: +(S.y / T).toFixed(1), kx: +(S.kx / T).toFixed(1), ky: +(S.ky / T).toFixed(1), a: +S.a.toFixed(2), w: +S.w.toFixed(3), eat: S.eat, tg: S.tg ? S.tg.id : null, near: S.near ? S.near.id : null, aim: S.aim ? S.aim.id : null, miss: S.miss, full: +S.full.toFixed(2), u: S.nood ? S.nood.u : 0, gold: S.gold ? [S.gold.x, S.gold.y, S.gold.got ? 1 : 0] : 0, cans: S.fly.length, lift: S.lift || 0, cold: S.cold || 0, lz: S.lz || 0, ask: S.ask || 0, pail: S.cans.filter(function (k) { return k.id === 10; })[0].st, fl: S.fly.map(function (o) { return [Math.round(o.x / T * 10) / 10, Math.round(o.y / T * 10) / 10, o.done || 0]; }), dz: S.dz, id: S.id, idw: S.pulls } }; }
  });
  /* the light that would take him on from here */
  function next(M) { var S = M.s, id = S.home + 1; if (S.home === 7) return S.by(9); if (S.home === 9) return S.by('B'); if (S.home === 10) return S.by('T'); if (S.home === 8) return S.by(9); return S.by(id) || null; }

  /* ---- EVERY FRAME ---- */
  function think(M) {
    var S = M.s, B = F.B, P = B.P, I = B.input, i, L, X = (P.x + 5) / T; S.t++; M.lamps = [];
    if (S.mt > 0 && --S.mt === 0) { S.mouth = 'smile'; S.lidTo = 0.45; } S.lid += clamp(S.lidTo - S.lid, -0.05, 0.05); if (S.pat > 0) S.pat--; if (S.boing > 0) S.boing--;
    S.L.forEach(function (q) { q.t++; if (q.sh > 0) q.sh--; if (q.sway) { q.a = Math.sin(S.t / 34) * 0.62; q.x = q.x0 == null ? (q.x0 = q.x) : q.x0 + Math.sin(q.a) * 40; q.y0 = q.y0 == null ? q.y - 40 : q.y0; q.y = q.y0 + Math.cos(q.a) * 40; q.arm = q.y0; q.ax = q.x0 - q.x; q.back = 14 + q.x0 - q.x; } });
    S.cans.forEach(function (k) { k.t++; if (k.st === 'gone' && k.t > 46) { k.st = 'on'; k.t = 0; if (k.id !== 10) k.k = CAN[(CAN.indexOf(k.k) + 1 + k.id * 3 || 1) % CAN.length]; } });
    if (S.mode === 'sleep') return asleep(M, X);
    if (S.mode === 'nap') { S.f = 1; S.fa = 1; if (!S.pic && P.onGround && X > 224.6 && !B.line() && !M.cq.length) { S.pic = 1; F.picture(M, 2.4); } return; }
    var px = S.x, py = S.y; S.st++;
    if (Math.sin(S.flap) > 0.2 && Math.sin(S.flap + S.fv) <= 0.2 && !S.fold) tone(74, 0.16, 'sine', 0.035, 46); S.flap += S.fv; S.fv += (0.12 + Math.hypot(S.vx, S.vy) * 0.03 - S.fv) * 0.05; S.fa += clamp(S.f - S.fa, -0.13, 0.13);
    MODE[S.mode](M);
    S.x += S.vx; S.y += S.vy;
    /* he pulls at its leg, or hangs heavy */
    if (S.hang) { if (I.jumpBuf > 0) { I.jumpBuf = 0; if (!(S.tug > 0)) { S.tug = 20; S.tugs = (S.tugs || 0) + 1; S.lift = B.easy ? 60 : 44; S.bv = -3.1; S.fv = 0.5; S.nod = 0; tone(240, 0.2, 'triangle', 0.05, 420); B.SFX.whoosh && B.SFX.whoosh(); for (i = 0; i < 14; i++) glit(S, S.x - 40 + i * 6, S.y - 10, 1); } } }
    if (S.tug > 0) S.tug--; S.bv += -S.bob * 0.006 + (S.hang && (I.down) ? 0.24 : 0); S.bv *= 0.93; S.bob = clamp(S.bob + S.bv, -52, 44);
    var my = S.y + S.bob + Math.sin(S.flap) * 2.5; S.my = my; var hx = S.x + S.hx * S.fa, hy = my + HY, ax = hx - (S.lhx == null ? hx : S.lhx) - (S.lvx || 0), ay = hy - (S.lhy == null ? hy : S.lhy) - (S.lvy || 0); if (S.lhx != null) { S.lvx = hx - S.lhx; S.lvy = hy - S.lhy; } S.lhx = hx; S.lhy = hy;
    if (S.hang) {
      /* he swings. What his feet do is what a swing does */
      var d = (I.right ? 1 : 0) - (I.left ? 1 : 0); S.w += -((0.29 + clamp(ay, -0.5, 0.8)) * Math.sin(S.a) + clamp(ax, -0.5, 0.5) * Math.cos(S.a)) / LEN1 + d * 0.0048; S.w *= Math.abs(S.a) > 1.05 && S.mode !== 'noodle' && S.mode !== 'whirl' ? 0.9 : 0.982; S.w = clamp(S.w, -0.16, 0.16); S.a += S.w; if (S.a > 3.1416) S.a -= 6.2832; if (S.a < -3.1416) S.a += 6.2832;
      if (!d && (S.mode === 'whirl' || S.mode === 'noodle' || S.tg) && Math.abs(S.vx) > 0.8 && !(P.kickT > 0)) P.face = S.vx > 0 ? 1 : -1;
      var kx = hx + Math.sin(S.a) * LEN1, ky = hy + Math.cos(S.a) * LEN1, u = S.hang < 1 ? S.hang : 1; if (S.hang < 1) { S.hang = Math.min(1, S.hang + 0.045); kx = S.hx0 + (kx - S.hx0) * u; ky = S.hy0 + (ky - S.hy0) * u; }
      /* over a roof his feet run along */
      var top = 999; for (i = -6; i <= 6; i += 6) for (var r = Math.max(-M.up, Math.floor((ky - 40) / T)); r < 15; r++) if (B.solid(Math.floor((kx + i) / T), r)) { top = Math.min(top, r * T); break; } S.run = 0; if (ky > top - 10.5) { ky = top - 10.5; S.run = 1; S.a *= 0.94; if (Math.abs(S.vx) > 0.5 && S.t % 6 === 0) { B.dust(kx, top, 1, 'rgba(230,242,255,.8)'); tone(300 + S.t % 4 * 40, 0.02, 'triangle', 0.02); } }
      S.past.push({ a: S.a, w: S.w }); if (S.past.length > 6) S.past.shift(); S.kx = kx; S.ky = ky; P.x = kx - 5; P.y = ky - 9; P.vx = 0; P.vy = -0.42; P.onGround = false; P.slam = null; P.slamCd = 9; P.coyote = 0; P.s2grabCd = 9; P.cuttable = false; P.springy = false; P.squash = 0; P.rideM = null; P.kickCd = 0; M.safe = null;
      if (S.lift > 0) S.lift--; hangSame(M); preview(M); cans(M);
    } else { S.kx = P.x + 5; S.ky = P.y + 9; if (S.mode !== 'wake') cans(M); }
    /* the light that it carries, and the dust from its wings */
    var gl = 122 + S.full * 110 + Math.sin(S.t / 23) * 3; M.lamps.push({ x: S.x + S.fa * 20, y: my + 24, r: gl, a: 0.95 }, { x: S.x + S.fa * 12, y: my + 30, r: gl * 0.7, a: 0.8 });
    if (S.t % (B.lite ? 9 : 3) === 0) glit(S, S.x - 60 * S.fa + (hash(S.t, 1) % 90 - 45), my + hash(S.t, 2) % 24 - 14, 0);
    S.dust.forEach(function (q) { q.t++; q.x += q.vx + Math.sin(q.t / 13 + q.p) * 0.35; q.y += q.vy; q.vx *= 0.97; q.vy = Math.min(0.55, q.vy + 0.012); }); S.dust = S.dust.filter(function (q) { return q.t < q.n; });
    if (S.help) { var H = S.help; H.t++; H.x += (H.L.x - 10 - H.x) * 0.06; H.y += (H.L.y - 16 - H.y) * 0.06; if (H.t === 60) { F.say(H.x, H.y - 18, 'Shhh.', '#ffc890', 50); if (H.L.st === 'dark') lightUp(M, H.L); } if (H.t > 60) { H.x += 2 + H.t * 0.03; H.y -= 2; } if (H.t > 130) S.help = null; }
    if (S.echo && M.t >= S.echo) { S.echo = 0; if (S.hang && !B.line()) { F.say(S.sx, S.sy + 24, 'SAME.', '#8fe8ff', 40, 10); tone(523, 0.08, 'square', 0.02, 300); } }
    if (S.gold && !S.gold.got) { S.gt++; var e = Math.min(1, S.gt / 40); S.gold.x = 40.3 * T - 6; S.gold.y = 5.6 * T - 6 + (1 - e) * -40; }
  }
  function glit(S, x, y, burst) { if (S.dust.length > 150) return; S.dust.push({ x: x, y: y, vx: burst ? (Math.random() - 0.5) * 2.4 : -S.vx * 0.1, vy: burst ? Math.random() * 1.2 : 0.1, t: 0, n: 70 + Math.floor(Math.random() * 70), p: Math.random() * 6, c: Math.floor(Math.random() * 4) }); }
  /* Same holds on to his boot */
  function hangSame(M) {
    var S = M.s, Q = M.same, fx = S.kx + Math.sin(S.a) * 9, fy = S.ky + Math.cos(S.a) * 9; Q.hide = 1; Q.q = []; Q.echo = []; Q.stay = 0; Q.run = 0; M.stamp = 0; if (!S.sx) { S.sx = S.spx = Q.x; S.sy = S.spy = Q.f - 14; }
    var vx = (S.sx - S.spx) * 0.985, vy = (S.sy - S.spy) * 0.985; S.spx = S.sx; S.spy = S.sy; S.sx += clamp(vx, -9, 9); S.sy += clamp(vy, -9, 9) + 0.32; var dx = S.sx - fx, dy = S.sy - fy, d = Math.max(0.1, Math.hypot(dx, dy)), l = 19; if (S.hang < 1) l = Math.max(19, d * 0.86); if (d > l) { S.sx = fx + dx / d * l; S.sy = fy + dy / d * l; } var fl = F.floorAt(S.sx, S.sy + 10); if (S.sy + 10 > 0 && F.B.solid(Math.floor(S.sx / T), Math.floor((S.sy + 11) / T)) && fl != null) S.sy = Math.min(S.sy, fl - 11);
    Q.x = S.sx; Q.f = S.sy + 12; Q.shx = 0; Q.g = 0; Q.face = F.B.P.face || 1;
  }
  /* what flies through the air */
  function cans(M) {
    var S = M.s, B = F.B; S.fly.forEach(function (o) {
      o.a += o.vx * 0.05; if (o.done) { o.vy += 0.2; o.x += o.vx; o.y += o.vy; o.n++; return; } var q = step(M, o); if (S.t % 2 === 0) S.dust.push({ x: o.x, y: o.y, vx: 0, vy: 0, t: 40, n: 62, p: 0, c: 3 }); if (!q) return;
      if (q === 'roof') { o.done = 1; o.n = 0; o.vx *= 0.3; o.vy = -2.6; S.miss++; tone(200, 0.08, 'triangle', 0.08, 120); if (o.y > 0) { var L = light(M, 's' + S.t, 'snow', o.x, Math.round(o.y / T) * T - 4, 1, { tmp: 1 }); lightUp(M, L); F.say(o.x, o.y - 14, 'poff', '#cfe0ff', 34, 10); } B.dust(o.x, o.y, 6, 'rgba(255,255,255,.95)'); oops(M); }
      else if (q === 'deep') { o.done = 1; o.n = 200; S.miss++; F.say(o.x, 200, '...tink.', '#8fa4dc', 60, 10); tone(1700, 0.05, 'sine', 0.02); oops(M); }
      else { o.done = 1; o.n = 0; o.vx *= -0.3; o.vy = -2; if (q.main || q.id === 'B' || q.id === 'T') S.miss = 0; lightUp(M, q); }
    }); S.fly = S.fly.filter(function (o) { return !(o.done && (o.n > 80 || o.y > 280)); });
  }
  function oops(M) { var S = M.s; if (S.miss === 2) F.soon(15); if (S.miss >= 4) { S.miss = 0; var L = next(M); if (L && L.st === 'dark') { S.help = { t: 0, L: L, x: L.x - 90, y: L.y - 70 }; } } }

  /* ---- 0: a warm hill ---- */
  function asleep(M, X) {
    var S = M.s, B = F.B, P = B.P, on = P.onGround && P.rideM && P.rideM.hill; M.lamps.push({ x: S.x + 6, y: S.y + 6, r: 86, a: 0.3 + 0.1 * Math.sin(S.t / 34) }); if (!S.hill) { S.hill = [[-52, 34, 24], [-34, 62, 38], [20, 34, 26]].map(function (q) { return F.pad(M, S.x + q[0], 12 * T - q[2], q[1], null, { hill: 1 }); }); }
    S.sink = (S.sink || 0) + ((on ? 3 : 0) - (S.sink || 0)) * 0.2; if (X > 11 && !S.said0 && P.onGround) { S.said0 = 1; F.soon(0); }
    if (S.t % 130 === 0 && Math.abs(P.x - S.x) < 300) { F.say(S.x + 34, S.y - 26, 'zzz', '#cfd8ff', 70, 10); tone(82, 1.2, 'sine', 0.05, 70); }
    if (on) S.onT = (S.onT || 0) + 1; if (S.onT > 150 || X > 30) S.poke = 1; if (!S.poke) return; S.hill.forEach(function (m) { m.off = true; }); S.poke = 0; S.mode = 'wake'; S.st = 0; S.lidTo = 0.5; S.y0 = S.y; S.cx = null; B.shake(2); tone(70, 1.4, 'sine', 0.12, 110);
  }
  var MODE = {
    /* it opens an eye, and there is something shiny: his zipper */
    wake: function (M) {
      var S = M.s, B = F.B, P = B.P, t = S.st, i, Q = M.same; Q.q = []; Q.echo = []; M.stamp = 0; if (Q.f < 12 * T) { Q.f = Math.min(12 * T, Q.f + 2.4 + t * 0.1); if (Q.x > S.x - 80) Q.x -= 1.2; } else if (Math.abs(Q.x - P.x) > 26) { Q.x += Q.x < P.x ? 2 : -2; Q.face = Q.x < P.x ? 1 : -1; } S.vx = S.vy = 0; if (t === 1) { P.vy = -4; P.onGround = false; M.cq = []; } if (t < 60) { S.f = P.x + 5 > S.x ? 1 : -1; S.y = S.y0 + Math.sin(t * 0.9) * (t < 30 ? 1 : 0); }
      if (t === 34) ooh(M, { v: 2 }); if (t === 40) { for (i = 0; i < 26; i++) B.part(S.x - 60 + i * 5, S.y - 20, { vx: (i - 13) * 0.14, vy: -2 - Math.random() * 2, g: 0.12, life: 40, size: 2, color: i % 2 ? '#ffffff' : '#cfe0ff' }); B.shake(3); S.open = 1; S.fv = 0.4; }
      if (t > 46) { var u = Math.min(1, (t - 46) / 60); S.y = S.y0 - 76 * u * u * (3 - 2 * u); S.x += clamp(P.x + 5 - S.f * 10 - S.x, -1.6, 1.6); if (t % 14 === 0) for (i = 0; i < 6; i++) glit(S, S.x - 60 + i * 24, S.y + 10, 1); }
      if (t === 96) { S.hang = 0.02; S.hx0 = P.x + 5; S.hy0 = P.y + 9; S.a = 0; S.w = 0; F.say(P.x + 5, P.y - 12, 'ZIP!', '#ffe27a', 44, 15); tone(500, 0.18, 'sawtooth', 0.04, 1500); B.haptic(16); P.stretch = 8; }
      if (t === 118) { F.say(M.same.x, M.same.f - 30, 'CLONK', '#8fe8ff', 36, 11); tone(420, 0.08, 'square', 0.04, 200); }
      if (t > 60 && t < 96) S.f = 1; if (t === 128) { S.mode = 'fly'; S.f = 1; S.home = 0; S.st = 0; S.lidTo = 0.45; F.soon(1, 2); }
    },
    fly: function (M) {
      var S = M.s, B = F.B, best = null, L, hq; S.L.forEach(function (q) { if (q.st === 'lit' && q.k === 'snow' && q.t > 330) { q.st = 'eaten'; unpaint(M, q.x, q.y, 50, 1); } if (q.st === 'lit' && !(q.k === 'end') && !(q.k === 'snow' && S.home === 7) && Math.abs(q.x - S.x) < (q === S.tg || q.k === 'gong' ? 24 : q.k === 'snow' ? 12 : 17.5) * T && (!best || q.v > best.v || q.v === best.v && q.n > best.n)) best = q; });
      S.more = S.eat && best !== S.tg; if (best !== S.tg && !S.eat) { if (best) { S.linger = 0; if (S.tg && S.tg !== best && !S.eat) S.chain++; ooh(M, best); S.eat = 0; S.tst = 0; } S.tg = best; }
      L = S.tg; var gx, gy, v = Math.min(2.8, ((B.easy ? 1.45 : 1.85) + S.chain * 0.12) * (L && (L.id === 4 || L.id === 5 || L.id === 7) ? 1.45 : 1));
      if (L && L.k === 'gong') v = 2.5;
      if (L && L.id === 'B') { S.mode = 'noodle'; S.st = 0; S.eat = 0; F.soon(8, 9); return; }
      if (L) { S.tst++; if (Math.abs(L.x - S.x) > 34 && !S.eat) S.f = L.x > S.x ? 1 : -1; gx = L.x - S.f * MX; gy = L.y - 2; if (L.sway) { gx = L.x0 - S.f * MX; gy = L.y0 + 38; } if (Math.hypot(gx - S.x, gy - S.y) < 10 && !S.eat) { S.eat = 1; } if (S.eat) munch(M, L); }
      else { hq = ST[S.home]; gx = hq.x + 1.75 * T - MX; gy = (hq.top - 4.35) * T - 2; if (S.linger > 0) { S.linger--; gx = S.lx; gy = S.ly; } else S.f = 1; idle(M); if (S.home === 10) gy += doze(M); }
      var dx = gx - S.x, dy = gy - S.y, d = Math.hypot(dx, dy), w = Math.min(v, d * 0.055 + 0.05), tx = d > 1 ? dx / d * w : 0, ty = d > 1 ? dy / d * w : 0; if (L && S.tst < 26) { tx *= S.tst / 26; ty *= S.tst / 26; } S.vx += (tx - S.vx) * 0.07; S.vy += (ty - S.vy) * 0.07;
      /* the wrong chimney */
      if (S.tg && S.tg.id === 3 && !S.wrong && S.eat > 14) { S.wrong = 1; var W1 = S.by('W'); W1.no = 0; W1.v = 3.5; lightUp(M, W1); W1.sh = 90; } if (S.wrong && S.by('W').t === 96) S.by('W').v = 2.6;
      if (S.wrong === 1 && S.tg && S.tg.id === 'W' && S.tst > 8) { S.wrong = 2; F.soon(3, 4); }
      /* the yellow ring */
      if (S.home === 7 && !S.eat && !S.tg && !S.ring) { S.ring = 1; var Y = M.yel; Y.on = 1; Y.t = 0; Y.f = Math.max(Y.x0, B.camX - 40); S.rt = 0; } if (S.ring === 1 && ++S.rt > 48 && !S.tg) { S.mode = 'ring'; S.ring = 2; S.st = 0; S.f = 1; ooh(M, { v: 5 }); F.soon(5, 6); }
      if (L && L.k === 'gong' && !S.eat && S.t % 4 === 0) glit(S, S.x - 50, S.y, 1);
    },
    /* after it! */
    ring: function (M) { var S = M.s, q = ST[8], gx = q.x - 6, gy = q.top * T - 8 - 8 - 54 - 30 - 30, d = gx - S.x; S.lidTo = 0; S.mouth = 'ooh'; S.big = 2; S.mt = 5; S.vx += (Math.min(4.4, d * 0.06 + 0.2) - S.vx) * 0.09; S.vy += ((gy - S.y) * 0.05 - S.vy) * 0.1; if (d < 14) { S.mode = 'whirl'; S.st = 0; S.home = 8; S.cy = S.y; S.cxx = gx; S.wa = -1.57; S.wx = S.x; S.wy = S.y; S.mt = 40; S.mouth = 'smile'; S.lidTo = 0.45; } },
    /* there is something shiny behind it, and when it turns round it is still behind it */
    whirl: function (M) {
      var S = M.s, B = F.B, t = S.st, q = ST[8], r = 30, cy = q.top * T - 8 - 8 - 54 - r, L9 = S.by(9), sp = (B.easy ? 0.042 : 0.052) * clamp((t - 70) / 60, 0, 1), px = S.x, py = S.y; if (t === 20) F.soon(7); if (t === 74) { ooh(M, { v: 2 }); }
      if (t < 70) { S.f = t > 34 && t < 56 ? -1 : 1; S.vx *= 0.9; S.vy = 0; S.wa = -1.57; return; }
      /* round and round: at the bottom it flies to the right, and there the tin stands */
      S.wa -= sp; var x = S.cxx + Math.cos(-S.wa) * r * 1.35, y = cy + Math.sin(-S.wa) * r; x = S.cxx + Math.sin(S.wa + 1.57 + 3.1416) * -r * 1.35; y = cy - Math.cos(S.wa + 1.57) * r; var k = clamp((t - 70) / 30, 0, 1); S.vx = (x - S.x) * (0.1 + 0.5 * k); S.vy = (y - S.y) * (0.1 + 0.5 * k); if (Math.abs(S.vx) > 0.3) S.f = S.vx > 0 ? 1 : -1; S.lidTo = 0.2;
      if (t % 3 === 0) glit(S, S.x - S.f * 50, S.y - 10, 1); if (t > 150 && t % 120 === 100) F.say(S.x, S.y - 40, ['Ooh.', 'Me.', 'Ooh, me.'][Math.floor(t / 120) % 3], '#fff0b8', 44, 11);
      if (L9.st === 'lit') { S.mode = 'fly'; S.tg = null; S.st = 0; }
    },
    noodle: function (M) {
      var S = M.s, B = F.B, N = S.nood, Q = S.rope, n = Q.length - 1; N.t++; if (N.t > 20 && N.t < 90) { unpaint(M, 139 * T, 4.65 * T, 86, 0.14); if (N.t === 88) forget(M, 139 * T, 4.65 * T, 86); } N.lit = Math.min(n, N.lit + 9);
      if (N.u === 0) { var gx = Q[0][0] - MX, gy = Q[0][1] - 2; S.f = 1; S.vx += (clamp((gx - S.x) * 0.06, -2, 2) - S.vx) * 0.1; S.vy += (clamp((gy - S.y) * 0.06, -2, 2) - S.vy) * 0.1; if (Math.hypot(gx - S.x, gy - S.y) < 8) { N.u = 0.01; N.v = 0.2; S.quiet = 1; } return; }
      N.v = Math.min(B.easy ? 0.68 : 0.88, N.v + 0.012); var u0 = Math.floor(N.u / 6); N.u = Math.min(n, N.u + N.v); if (Math.floor(N.u / 6) > u0) { tone(330 * Math.pow(1.0595, [0, 2, 4, 7, 9, 12][u0 % 6] + (Math.floor(u0 / 6) % 2) * 5), 0.09, 'triangle', 0.045); for (var i = 0; i < 2; i++) glit(S, S.x + S.f * MX, S.y, 1); S.full = Math.min(0.86, S.full + 0.005); }
      var p = Q[Math.floor(N.u)], q = Q[Math.min(n, Math.floor(N.u) + 5)]; if (Math.abs(q[0] - p[0]) > 5) S.f = q[0] > p[0] ? 1 : -1; S.dxf = (S.dxf == null ? 1 : S.dxf) + (S.f - (S.dxf == null ? 1 : S.dxf)) * 0.08; S.mouth = 'munch'; S.mt = 10; S.lidTo = 0.25;
      S.vx = (p[0] - S.dxf * MX - S.x) * 0.5; S.vy = (p[1] - 2 - S.y) * 0.5; unpaintAlong(M, p);
      if (N.u >= n) { S.mode = 'fly'; S.quiet = 0; S.home = 10; S.tg = null; S.st = 0; S.vx *= 0.2; S.vy *= 0.2; S.w *= 0.25; S.a *= 0.5; var L = S.by(10); L.st = 'eaten'; S.mouth = 'puff'; S.mt = 70; S.burp = 44; S.by('B').st = 'eaten'; S.f = 1; }
    },
    /* the warmest chimney */
    land: function (M) {
      var S = M.s, B = F.B, I = B.input, E = S.end, i, C; S.f = 1; S.hx += (46 - S.hx) * 0.03; S.lidTo = S.brr > 0 ? 0 : 0.85; if (S.st === 1) { S.lz = 0; S.brr = 0; } if (S.st > 60 && S.st % 90 === 0 && !(S.brr > 0)) F.say(S.x + 40, S.y - 34, 'zzz', '#cfd8ff', 60, 10);
      if (S.brr > 0) { S.brr--; S.vx *= 0.8; S.vy *= 0.8; if (S.brr === 0) { S.vy = -4.4; S.vx = 1.6; S.fv = 0.6; } return; }
      /* so full that it only goes down. Whoever pulls gets a flap out of it */
      if (S.tug === 19) { S.vy = -2.9; S.lz++; S.mouth = 'ooh'; S.mt = 16; }
      var warm = Math.abs(S.x - E.x) < 10 && !(S.y > E.y - 10), to = E.x - S.x, want = clamp(to * 0.05, -1.35, 1.35) + ((I.right ? 1 : 0) - (I.left ? 1 : 0)) * 0.3; if (S.x > E.x + 8) want = Math.min(want, -0.4); S.vx += (want - S.vx) * 0.06; S.vy = Math.min(B.easy ? 0.6 : 0.85, S.vy + 0.07); if (S.y < 1.4 * T && S.vy < 0) S.vy *= 0.8;
      for (i = 0; i < COLD.length; i++) { C = COLD[i]; if (S.vy > 0 && Math.abs(S.x - C[0] * T) < 26 && S.y + 20 > C[1] * T && S.y < C[1] * T) { S.y = C[1] * T - 20; S.vy = 0; S.brr = 46; S.cold = (S.cold || 0) + 1; F.say(S.x + 38, S.y - 32, ['BRRR!', 'C-c-cold.', 'Brrr. Not that one.'][Math.min(2, S.cold - 1)], '#a8d8ff', 60, 13); tone(900, 0.4, 'square', 0.02, 700); B.shake(2); B.dust(S.x, S.y + 20, 12, 'rgba(220,240,255,.95)'); S.mouth = 'ooh'; S.mt = 46; S.big = 1; return; } }
      if (S.y > E.y - 21 && Math.abs(to) < 16 && S.vy >= 0) { S.mode = 'sit'; S.st = 0; S.vx = S.vy = 0; S.x = E.x; S.y = E.y - 20; S.tugs = 0; F.B.dust(E.x, E.y, 16, 'rgba(255,255,255,.95)'); tone(90, 0.4, 'sine', 0.14, 60); F.B.shake(2); return; }
      if (S.y > E.y - 21 && S.vy > 0) { S.vy = 0; S.y = E.y - 21; if (Math.abs(to) > 16) S.vx = to > 0 ? 1.1 : -1.1; }   /* (it never touches the roof) */
    },
    sit: function (M) {
      var S = M.s, B = F.B, P = B.P, t = S.st; S.vx = S.vy = 0; S.lidTo = t < 60 ? 0.7 : 1; S.fold = t > 24; if (t === 40) F.soon(12); if (t === 90) { S.mouth = 'sleep'; S.mt = 0; }
      /* and all of it comes down on the town */
      if (t === 96) { S.rain = 1; tone(131, 3.4, 'sine', 0.12, 262); F.ring(M, S.x, S.y, { max: 44 * T, v: 5, c: GOLD }); S.L.forEach(function (q) { if (q.k !== 'snow' && q.k !== 'end') { q.st = 'lit'; q.n = 0; } }); S.L = S.L.filter(function (q) { return q.k !== 'snow'; }); B.shake(3); B.confetti(true); [60, 64, 67, 72, 76, 79, 84].forEach(function (n) { M.notes.push(n, 0); }); }
      if (t > 96 && t < 270) { S.full = Math.max(0.12, S.full - 0.006); for (var i = 0; i < 3; i++) if (S.dust.length < 150) S.dust.push({ x: B.camX + Math.random() * B.W, y: B.camY - B.VT - 10, vx: 0, vy: 0.6 + Math.random(), t: 0, n: 260, p: Math.random() * 6, c: Math.floor(Math.random() * 4) }); }
      if (t === 200) { M.mg.fillStyle = '#fff'; M.mg.fillRect(0, 0, M.mask.width, M.mask.height); for (i = 0; i < M.pt.length; i++) M.pt[i] = 1; for (i = 0; i < LEN; i++) if (!M.cols[i]) { M.cols[i] = 1; M.nc++; } M.finds.forEach(function (o) { if (!o.lit) { o.lit = 1; o.t = 0; } }); }
      if (S.tug === 19 && t > 60) { S.pull = (S.pull || 0) + 1; F.say(S.x + 44, S.y - 28, ['Mm.', 'Mm?', 'Mmmm.'][S.pull % 3], '#fff0b8', 34, 11); }
      /* he pulls: may he have it back? */
      if (!S.ask && (S.pull > 0 && t > 110 || t > 330)) { S.ask = t; F.soon(13, 14); } if (S.ask && t > S.ask + 60 && M.said[14] && !B.line() && !M.cq.length && !S.drop) { S.drop = t; }
      if (S.drop && t === S.drop + 14) { S.hang = 0; S.mode = 'nap'; P.vy = 0; M.same.hide = 0; M.same.x = S.sx; M.same.f = 12 * T; M.same.q = []; S.free = S.t; F.say(P.x + 5, P.y - 14, 'zip.', '#ffe27a', 40, 10); tone(1500, 0.16, 'sawtooth', 0.03, 500); }
    }
  };
  /* it chews, and it gets dark round it */
  function munch(M, L) {
    var S = M.s, B = F.B, N = L.k === 'gong' ? 110 : L.k === 'snow' || S.more ? 28 : 46, r = L.R * T + 10, t = S.eat++, i, a; S.mouth = 'munch'; S.mt = 6; S.lidTo = 0.35; if (t % 12 === 5) { tone(150, 0.07, 'triangle', 0.08, 90); tone(700 + t * 6, 0.05, 'sine', 0.03); }
    unpaint(M, L.x, L.y, r + 6, 0.08); if (!B.lite) for (i = 0; i < 2; i++) { a = Math.random() * 6.28; var q = r * (0.5 + Math.random() * 0.4), n = 22; B.part(L.x + Math.cos(a) * q, L.y + Math.sin(a) * q, { vx: -Math.cos(a) * q / n, vy: -Math.sin(a) * q / n, g: 0, life: n, size: 2, color: i ? '#fff6b0' : '#ffd84a', glow: true }); }
    if (t < N) return; var R0 = r + 10; for (i = 0; i < 3; i++) unpaint(M, L.x, L.y, R0, 1); forget(M, L.x, L.y, R0); L.st = 'eaten'; L.t = 0; S.eat = 0; S.tg = null; S.full = Math.min(1, S.full + 0.035 + L.v * 0.012); if (L.tmp) S.L = S.L.filter(function (q) { return q !== L; });
    if (L.k === 'gong') { S.full = 1; S.mode = 'land'; S.st = 0; return; } if (L.main) { S.home = Math.max(S.home, L.id); S.miss = 0; } else { S.chain = 0; if (L.k !== 'snow') { S.linger = 150; S.lx = L.x - S.f * MX; S.ly = L.y - 2; } } S.lidTo = 0.5; S.mouth = 'puff'; S.mt = 26; if (L.k !== 'snow') { F.say(S.x + S.f * 40, S.y - 28, 'Mm.', '#fff0b8', 34, 11); tone(110, 0.2, 'sine', 0.08, 80); }
  }
  function unpaintAlong(M, p) { unpaint(M, p[0], p[1], 60, 0.5); if (M.t % 8 === 0) forget(M, p[0], p[1], 56); }
  /* nothing glows: it hangs about, and nods */
  function idle(M) {
    var S = M.s; S.id = S.idh === S.home ? (S.id || 0) + 1 : 0; S.idh = S.home; if (S.id === 840) F.soon(15); if (S.id > 1700 && !S.help) { S.id = 200; S.miss = 4; oops(M); } if (S.home !== 10) { if (S.id > 100) S.lidTo = 0.8; if (S.id % 170 === 120) F.say(S.x + 40, S.y - 34, 'zz', '#cfd8ff', 50, 10); }
    if (S.burp > 0 && --S.burp === 0) { F.say(S.x + 44, S.y - 26, 'Burp.', '#ffe27a', 50, 15); tone(90, 0.3, 'sawtooth', 0.06, 60); for (var i = 0; i < 24; i++) glit(S, S.x + 48, S.y + 4, 1); S.w -= 0.05; S.dz = 0; F.soon(10); }
    /* a light that is needed and has gone: a new bulb */
    var L = next(M); if (L && L.st === 'eaten' && S.id % 60 === 59) L.st = 'dark'; if (S.home === 3 && S.id > 330 && S.by('W').st === 'eaten' && !S.linger) { S.by('W').st = 'dark'; lightUp(M, S.by('W')); S.id = 0; }
  }
  /* full, and warm, and tired: it sinks, until somebody pulls at its leg */
  function doze(M) { var S = M.s; if (S.burp > 0) return 0; S.dz = S.dz || 0; if (S.tug === 19) { S.dz = Math.max(0, S.dz - 46); S.lidTo = 0.2; S.mouth = 'ooh'; S.mt = 26; S.pulls = (S.pulls || 0) + 1; F.say(S.x + 40, S.y - 34, ['Hm?', 'Ooh?', 'M awake.'][S.pulls % 3], '#fff0b8', 40, 11); if (S.pulls === 1) F.soon(11); } else { if (S.dz > 22) { var pl = S.cans.filter(function (k) { return k.id === 10; })[0]; if (pl.st === 'wait') { pl.st = 'on'; pl.t = 0; tone(1200, 0.1, 'triangle', 0.05, 1700); F.B.dust(pl.x, pl.y + 8, 6, 'rgba(255,255,255,.95)'); F.say(pl.x, pl.y - 16, 'clink', '#d4e2fa', 40, 10); } } S.dz = Math.min(66, S.dz + (F.B.easy ? 0.2 : 0.42)); S.lidTo = S.dz > 14 ? 0.97 : 0.6; if (S.dz > 20 && S.t % 80 === 0) F.say(S.x + 40, S.y - 34, 'zzz', '#cfd8ff', 60, 10); } return S.dz; }

  /* ---- PICTURES ---- */
  /* big round water tanks on thin legs, a long way off */
  function tank(g, x, y, s, dark, near) {
    var A = F.air(), wall = dark ? '#0b1130' : F.mix('#c87848', A.sky[2], near ? 0.3 : 0.55), hi = dark ? '#121b40' : F.mix('#f0b070', A.sky[2], near ? 0.3 : 0.55), lo = dark ? '#080c22' : F.mix('#8a4a3c', A.sky[2], near ? 0.3 : 0.55), sn = dark ? '#18234c' : F.mix('#ffffff', A.sky[3], near ? 0.2 : 0.45), w = 34 * s, H = 40 * s, i;
    for (i = -1; i < 2; i++) { R(g, lo, x + i * w * 0.8 - 2, y + H, 4 * s, 300); } for (i = 0; i < 4; i++) { line(g, lo, x - w * 0.8, y + H + i * 50 * s, x + w * 0.8, y + H + (i + 1) * 50 * s, 1); line(g, lo, x + w * 0.8, y + H + i * 50 * s, x - w * 0.8, y + H + (i + 1) * 50 * s, 1); }
    R(g, wall, x - w, y, w * 2, H); R(g, hi, x - w, y, w * 0.5, H); R(g, lo, x + w * 0.55, y, w * 0.45, H); for (i = 1; i < 4; i++) R(g, lo, x - w, y + H * i / 4, w * 2, Math.max(1, s)); poly(g, lo, [[x - w - 4 * s, y + 1], [x, y - 24 * s], [x + w + 4 * s, y + 1]]); poly(g, sn, [[x - w - 4 * s, y + 1], [x, y - 26 * s], [x + w + 4 * s, y + 1], [x + w * 0.6, y - 3 * s], [x + w * 0.2, y - 7 * s], [x - w * 0.3, y - 2 * s]]); R(g, sn, x - 1, y - 32 * s, 2, 8 * s);
  }
  function far(M, g, ox, dark) { var i, x; for (i = 0; i < 9; i++) { x = 120 + i * 210 - ox * 0.3 + (hash(i, 3) % 60); if (x > -90 && x < F.B.W + 90) { var sz = 0.8 + (hash(i, 5) % 4) * 0.12, m = F.pic('tnk' + sz.toFixed(2) + (dark ? 'n' : ''), 100, 420, function (q) { tank(q, 50, 44, sz, dark, 0); }, true); g.drawImage(m, Math.round(x) - 50, 60 - hash(i, 8) % 50 + Math.round(F.B.camY * 0.1) - 44); } } }
  function front(M, g, ox, dark) {
    var S = M.s, i, x, y;
    /* the wrong chimney: tall, thin, and hot */
    x = 49 * T - ox; if (F.seen(46 * T, 100)) { var W1 = S.by('W'), hot = W1.st === 'lit'; for (y = 3 * T + 12; y < 26 * T; y += 6) for (i = -14; i < 14; i += 7) R(g, dark ? '#0c1230' : ['#b8483c', '#a03c38', '#c8583f'][hash(i, y) % 3], x + i + (y / 6 % 2) * 2, y, 6, 5); R(g, dark ? '#1c2a58' : '#8a3338', x - 18, 3 * T + 6, 36, 8); R(g, dark ? '#24356c' : '#e0785a', x - 18, 3 * T + 6, 36, 2); if (!dark && hot) { oval(g, '#ff7a3a', x, 3 * T + 6, 13, 3); oval(g, '#ffe27a', x, 3 * T + 6, 9, 2); } }
    /* two chimneys that nobody has lit: blue, with ice on them */
    COLD.forEach(function (C, n) { var X = C[0] * T - ox, Y = C[1] * T; if (!F.seen(C[0] * T - 40, 80)) return; for (y = Y + 8; y < 26 * T; y += 6) for (i = -17; i < 14; i += 8) R(g, dark ? '#0c1230' : ['#5474b4', '#46649f', '#6486c4'][hash(i + n, y) % 3], X + i + (y / 6 % 2 | 0) * 2, y, 7, 5); R(g, dark ? '#1c2a58' : '#3a5490', X - 21, Y + 2, 42, 8); R(g, dark ? '#24356c' : '#a8c8f4', X - 21, Y + 2, 42, 2); F.icicles && !dark && [-18, -4, 8].forEach(function (q, k) { F.icicles(g, X + q, Y + 10, k + n * 5, 2); }); oval(g, dark ? '#18234c' : '#ffffff', X, Y + 2, 19, 3); });
    /* the tin: a tank as big as a house, and he is going to kick a can at it */
    var L = S.by('T'); if (F.seen(L.x - 80, 170)) { x = Math.round(L.x - ox); y = Math.round(L.y); var sh = L.sh > 0 ? Math.round(Math.sin(F.B.frame * 1.3) * L.sh / 18) : 0; x += sh; for (i = -1; i < 2; i += 2) { R(g, dark ? '#101a3c' : '#6c5a7c', x + i * 34 - 3, y + 36, 7, 26 * T - y); R(g, dark ? '#24346a' : '#b0a0cc', x + i * 34 - 3, y + 36, 2, 26 * T - y); } line(g, dark ? '#101a3c' : '#6c5a7c', x - 34, y + 42, x + 34, 14 * T, 2); line(g, dark ? '#101a3c' : '#6c5a7c', x + 34, y + 42, x - 34, 14 * T, 2); var im = F.pic('tin', 104, 104, tin); g.drawImage(dark ? F.night('tin', im) : im, x - 53, y - 60); if (!dark && L.st === 'lit') { g.globalAlpha = 0.5 + 0.2 * Math.sin(F.B.frame / 6); oval(g, '#fff0a0', x, y, 42, 36); g.globalAlpha = 1; } }
    /* the noodle: what is left of it */
    if (!(S.nood && S.nood.u >= S.rope.length - 2)) { var Q = S.rope, u = S.nood ? Math.floor(S.nood.u) : 0; for (i = u; i < Q.length; i++) { x = Q[i][0] - ox; if (x < -20 || x > F.B.W + 20) continue; R(g, dark ? '#24346a' : '#c4d0ec', x - 2, Q[i][1], 4, 1); if (i % 6 === 0) { var hue = F.HUES[(i / 6) % 7], on = S.nood && i < S.nood.lit; R(g, dark ? '#18234a' : F.mix(hue, '#20244c', on ? 0 : 0.55), x - 2, Q[i][1] + 1, 5, 6); if (!dark && on) R(g, '#ffffff', x - 1, Q[i][1] + 2, 2, 2); } } }
    if (!dark && S.mode !== 'sleep' && S.mode !== 'nap' && S.mode !== 'sit') for (i = -52; i < 52; i += 4) { var wx = S.x + i, col = Math.floor(wx / T); for (var rr = Math.max(-M.up, Math.floor(S.y / T) + 2); rr < 15; rr++) if (B0().tileAt(col, rr)) { var dd = 1 - (i * i) / 2900; R(g, 'rgba(8,10,44,' + (0.42 * dd).toFixed(2) + ')', wx - ox, rr * T - 1, 4, 3 + dd * 5); break; } }
    S.L.forEach(function (q) { if (F.seen(q.x - 60, 120)) drawLight(g, q, ox, dark, S); });
    /* a mast in the middle of nothing */
    x = ST[8].x - ox; if (F.seen(ST[8].x - 40, 80)) { R(g, dark ? '#101a3c' : '#4a5a8c', x - 3, 9 * T, 6, 300); R(g, dark ? '#24346a' : '#8ca4d8', x - 3, 9 * T, 2, 300); R(g, dark ? '#101a3c' : '#6c3c34', x - 14, 9 * T, 28, 5); R(g, dark ? '#24346a' : '#e0785a', x - 14, 9 * T, 28, 2); }
    /* asleep, it is a hill with snow on it */
    if (S.mode === 'sleep' && F.seen(S.x - 90, 180)) { im = hill(); g.drawImage(dark ? F.night('mhill', im) : im, Math.round(S.x - ox - 85), Math.round(12 * T - 74 + (S.sink || 0) + Math.sin(S.t / 34) * 1.4)); }
  }
  /* the tin's face: rings, rivets, a dent */
  function tin(g) { var x, y; for (y = 0; y < 104; y++) for (x = 0; x < 104; x++) { var u = (x - 52) / 48, v = (y - 58) / 42, r = Math.hypot(u, v), q; if (r < 1) { q = 0.5 + (u * 0.5 + v * 0.7) * 0.6 + Math.sin(r * 24) * 0.05; g.fillStyle = ['#fff4c8', '#f8d880', '#e4b050', '#b87c3c', '#80502c'][clamp(Math.floor(q * 5), 0, 4)]; g.fillRect(x, y, 1, 1); } } for (x = 0; x < 16; x++) { var a = x * 0.3927; disc(g, '#80502c', 52 + Math.cos(a) * 43, 58 + Math.sin(a) * 37, 2); R(g, '#fff4c8', 51 + Math.cos(a) * 43, 57 + Math.sin(a) * 37, 1, 1); } poly(g, '#8a4a3c', [[8, 32], [52, 2], [96, 32], [88, 34], [52, 10], [16, 34]]); poly(g, '#ffffff', [[6, 32], [52, 0], [98, 32], [84, 27], [70, 18], [52, 8], [34, 17], [18, 28]]); disc(g, '#c89048', 52, 58, 9); disc(g, '#f8d880', 51, 57, 7); }
  /* the sleeping moth, all in one picture */
  function hill() { return F.pic('mhill', 170, 78, function (g) { moth(g, 82, 47, { f: 1, w: 0, fold: 1, lid: 1, mouth: 'smile', t: 0, up: 0 }); for (var x = 6; x < 100; x++) { var u = (x - 6) / 94, y = 30 - Math.sin(u * 3.0) * 12 + Math.sin(x * 0.3) * 1.2, d = 5 + Math.sin(u * 3.14) * 5 + Math.sin(x * 0.5) * 1.5; R(g, F.SNOW[2], x, y + 1, 1, d); R(g, F.SNOW[1], x, y, 1, d - 2); R(g, F.SNOW[0], x, y - 1, 1, 3); } }, true); }
  function B0() { return F.B; }
  function drawMoth(M, g, ox) {
    var S = M.s, y = S.mode === 'nap' || S.mode === 'sit' ? S.y + Math.sin(S.t / 30) * 1.2 : S.my == null ? S.y : S.my, wi = (0.5 + 0.5 * Math.sin(S.flap)) * (WF - 1); if (S.tug > 8) wi = 0; var tx = S.tg ? S.tg : null, lk = tx ? [clamp((tx.x - S.x) * S.f / 120, -1, 1), clamp((tx.y - S.y) / 80, -1, 1)] : S.hang && S.id > 40 && S.mode === 'fly' ? [-0.6, 1] : [0, 0];
    moth(g, S.x - ox, y, { f: S.fa, w: wi, fold: S.fold || S.mode === 'wake' && !S.open, lid: S.t % 190 < 5 ? 1 : S.lid, mouth: S.mouth, big: S.big, full: S.full, up: S.tg ? 1 : S.mt > 0 ? 0.7 : 0.15, t: S.t, look: lk });
  }
  function mid(M, g, ox) {
    var S = M.s, B = F.B, P = B.P, i, x, y, t = B.frame;
    /* lights: what glows shines over the dark, and what could glow glints */
    S.L.forEach(function (q) { if (!F.seen(q.x - 100, 200)) return; x = Math.round(q.x - ox); y = Math.round(q.y); if (q.st === 'lit') { var z = GLOW[q.k]; B.glowDisc(x, y, z[1] * (1 + Math.min(0.5, q.sh / 90)), z[0], 0.6 + 0.08 * Math.sin(t / 6)); if (q.k === 'stack') { for (i = 0; i < 5; i++) { var u = ((t * 0.9 + i * 17) % 60) / 60; g.globalAlpha = 1 - u; disc(g, i % 2 ? '#ffb04a' : '#ff7a3a', x + Math.sin(u * 7 + i) * 6, y - u * 30, 5 - u * 4); } g.globalAlpha = 1; } } else if (q.st === 'dark' && !q.no) { var a = S.aim === q; if (a) { g.globalAlpha = 0.6 + 0.4 * Math.sin(t / 4); g.strokeStyle = '#ffe27a'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, q.r + 4, 0, 6.29); g.stroke(); g.globalAlpha = 1; } else if (q.id === 'G' && (t + 40) % 90 < 40) { var kk = Math.sin(((t + 40) % 90) / 40 * 3.14); B.glowDisc(x, y, 20, '#ffd84a', 0.35 * kk); R(g, '#fff6b0', x - 6 * kk, y - 1, 1 + 12 * kk, 2); R(g, '#fff6b0', x - 1, y - 6 * kk, 2, 1 + 12 * kk); } else if ((t + q.x) % 100 < 24) { var k = Math.sin(((t + q.x) % 100) / 24 * 3.14) * 4; R(g, '#ffffff', x - 4 - k, y - 5, 1 + k * 2, 1); R(g, '#ffffff', x - 4, y - 5 - k, 1, 1 + k * 2); } } });
    if (S.mode !== 'sleep') { var my = S.my || S.y; B.glowDisc(Math.round(S.x - ox), Math.round(my), 60 + S.full * 60, 'rgba(255,226,130,.5)', 0.16 + S.full * 0.34); drawMoth(M, g, ox); }
    if (S.nood && S.nood.u < S.rope.length - 2) { for (i = Math.ceil(S.nood.u / 6) * 6; i < Math.min(S.nood.lit, S.rope.length); i += 6) { x = Math.round(S.rope[i][0] - ox); if (x < -20 || x > B.W + 20) continue; y = Math.round(S.rope[i][1]); var hc = F.HUES[(i / 6) % 7], big = i < S.nood.u + 20 ? 2 : 0; if ((i / 6 + (t >> 3)) % 3) B.glowDisc(x, y + 4, 13, hc, 0.55); R(g, O, x - 3, y, 7, 8 + big); R(g, hc, x - 2, y + 1, 5, 6 + big); R(g, '#ffffff', x - 1, y + 2, 2, 2); } }
    if (S.help) g.drawImage(F.owlPic((t >> 2) % 2 ? 'fly0' : 'fly1', 1), Math.round(S.help.x - ox - 17), Math.round(S.help.y - 13));
    /* what stands there to be kicked */
    S.cans.forEach(function (k) { if (k.st !== 'on' || !F.seen(k.x - 20, 40)) return; var up = k.t < 14 ? (14 - k.t) * 0.7 : 0, b = S.near === k ? 1 : 0; x = Math.round(k.x - ox); y = Math.round(k.y + 7 + up); if (b) B.glowDisc(x, y - 7, 15, 'rgba(255,240,170,.9)', 0.5); g.save(); g.beginPath(); g.rect(x - 12, y - 24, 24, 24 - up); g.clip(); g.drawImage(canPic(k.k), x - 9, y - 15); g.restore(); });
    S.fly.forEach(function (o) { g.save(); g.translate(Math.round(o.x - ox), Math.round(o.y)); g.rotate(o.a); g.drawImage(canPic(o.k), -9, -8); g.restore(); });
    if (S.dots && S.hang) S.dots.forEach(function (q, n) { g.globalAlpha = 1 - n / (S.dots.length + 6); var p = (n + (t >> 2)) % 3 === 0 ? 3 : 2; R(g, O, q[0] - ox - p / 2 - 1, q[1] - p / 2 - 1, p + 2, p + 2); R(g, S.aim ? '#ffe27a' : '#a8bce4', q[0] - ox - p / 2, q[1] - p / 2, p, p); }); g.globalAlpha = 1;
    /* he hangs from its leg, by the cord of his zipper */
    if (S.hang) { var hx = S.x + S.hx * S.fa - ox, hy = S.my + HY, nx = S.kx - Math.sin(S.a) * 8 - ox, ny = S.ky - Math.cos(S.a) * 8; line(g, O, hx - 1, hy, nx - 1, ny, 3); line(g, '#e8404a', hx, hy, nx, ny, 1); disc(g, O, hx, hy + 1, 4); disc(g, '#f08a7a', hx, hy, 3); R(g, '#fff0a0', (hx + nx) / 2 - 1, (hy + ny) / 2 - 2, 3, 4); if (t % 50 < 8) { R(g, '#ffffff', (hx + nx) / 2 - 3, (hy + ny) / 2, 7, 1); R(g, '#ffffff', (hx + nx) / 2, (hy + ny) / 2 - 3, 1, 7); }
      var fx = S.kx + Math.sin(S.a) * 8, fy = S.ky + Math.cos(S.a) * 8, an = Math.atan2(S.sx - fx, S.sy - fy), Q = M.same, dd = Q.face < 0 ? -1 : 1; if (S.hang >= 1 || S.st > 118) { g.save(); g.translate(Math.round(fx - ox), Math.round(fy)); g.rotate(-an); F.sameDraw(g, dd * 9, 30, Q); g.restore(); } else F.sameDraw(g, S.sx - ox, S.sy + 14, Q); }
    var DC = ['#fff6b0', '#ffd84a', '#ffffff', '#ffb8d0']; S.dust.forEach(function (q) { if (!F.seen(q.x, 2)) return; g.globalAlpha = Math.min(1, (q.n - q.t) / 26) * (0.45 + 0.55 * Math.abs(Math.sin(q.t / 7 + q.p))); R(g, DC[q.c], q.x - ox, q.y, (q.t >> 3) % 3 ? 1 : 2, (q.t >> 3) % 3 ? 1 : 2); if ((q.t + Math.floor(q.p * 9)) % 34 < 4) { R(g, '#ffffff', q.x - ox - 2, q.y, 5, 1); R(g, '#ffffff', q.x - ox, q.y - 2, 1, 5); } }); g.globalAlpha = 1;
  }
  function over(M, g, ox) {
    var S = M.s, B = F.B, P = B.P; if (S.mode === 'sit' && S.hang && !S.ask && S.st > 100) { F.keyTag(g, S.kx - ox, S.ky + 50, 'MY ZIPPER!', 'JUMP'); return; } if (S.mode === 'land' && S.hang && !(S.lz > 1) && S.st > 16 && !(S.brr > 0) && S.x < 214 * T) { F.keyTag(g, S.kx - ox, S.ky + 58, 'TUG', 'JUMP'); return; } if (!S.hang || S.mode === 'sit' || S.mode === 'land') { if (S.mode === 'nap' && Math.abs(P.x - S.x) < 50 && P.onGround && M.idle > 30 && !(S.pat > 0)) F.keyTag(g, S.x + 30 - ox, S.y - 40, 'PAT'); return; }
    if (S.hang < 1 || S.tg || S.eat || S.mode === 'noodle' || S.mode === 'ring' || S.help) return; var tx = S.kx - ox, ty = S.ky + 58;
    if (S.home === 10 && S.dz > 26 && !(S.pulls > 1)) F.keyTag(g, tx, ty, 'WAKE IT', 'JUMP');
    else if (S.home === 5 && !(S.lift > 0) && S.near && S.id > 14 && !S.aim) F.keyTag(g, tx, ty, 'TUG', 'JUMP'); else if (S.home === 5 && S.lift > 0 && S.aim) F.keyTag(g, tx + 30, ty, 'NOW', 'KICK');
    else if (S.home === 2 && !S.tugs && S.id > 24) F.keyTag(g, tx, ty, 'TUG', 'JUMP');
    else if (S.near && S.aim && S.aim === next(M) && (S.home < 2 || S.mode === 'whirl' || S.id > 200)) F.keyTag(g, tx + 30, ty, 'NOW', 'KICK');
    else if (S.near && !S.aim && S.id > 60 && (S.home === 10 || S.home === 6 || S.id > 240)) F.keyTag(g, tx, ty, 'SWING', '\u25C0 \u25B6'); else if (!S.near && S.home < 2 && S.mode === 'fly' && S.id > 60) F.keyTag(g, tx, ty, 'SWING', '\u25C0 \u25B6');
  }

  KinanLevels.register({
    id: 'lab-w20-fort', world: 0, name: 'THE MOTH', theme: 500, up: 28, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE MOTH', cols: W, heights: h,
      solid: [[43, 13, 58, 14], [97, 11, 104, 14], [121, 9, 131, 14], [181, 11, 190, 14], [211, 12, LEN + 2, 14]],
      s2checkpoints: [[6, 11], [224, 11]],
      candles: C, tiles: {}, goldenCandle: { col: 300, row: 5 },
      moon: {
        cues: CUES, len: LEN, hue: 'gold', same: 2,
        chimneys: [[44, 11, 45], [55, 11, 56], [67, 11, 68], [77, 10, 78], [88, 9, 89], [217, 9, 220, 11]],
        shelves: [[50, 7, 52, 'plank']],
        facades: [[27, 6, 35], [59, 8, 64], [70, 6, 75], [80, 5, 86], [91, 6, 95], [106, 8, 110], [133, 7, 140], [143, 10, 150], [153, 6, 160], [164, 3, 172], [174, 9, 179], [192, 10, 198], [222, 7, 229]],
        finds: [['pots', 9, 11], ['snowman', 13, 11], ['antenna', 27, 11], ['vane', 30, 11], ['owl', 38, 11, { v: 1 }], ['dish', 40, 11], ['bump', 48, 12, { v: 2 }], ['owl', 58, 12, { v: 0 }], ['pots', 103, 10], ['owl', 98, 10, { v: 2 }], ['skylight', 129, 8], ['snowman', 122, 8], ['owl', 183, 10, { v: 1 }], ['antenna', 189, 10], ['lights', 226, 11, { cols: 6 }], ['owl', 222, 11, { v: 0 }], ['snowman', 233, 11]],
        yellow: { col: 9999, from: 92, to: 119, text: 'Do you know what a moth says to a lamp? Nothing. It just stares.' }
      },
      talk: talk,
      goal: { col: 231, row: 11 }
    }]
  });
})();
