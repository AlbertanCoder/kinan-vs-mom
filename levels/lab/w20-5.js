/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 5: NEW SNOW
   A garden on a very big roof, and it has been snowing: snow swallows the stamp, and nothing under it takes colour. So he rolls it up.
   KICK in deep snow starts a snowball. It grows a tile for every ten that it rolls, and where it has been the roof is bare: that rings, and takes colour.
     A  Fff.                    the mitten. And then a ball, and a path, and a wall of snow that only the ball gets through
     B  the slope               it gets away, and throws lumps back at him: hop on them, kick them, or OOF. At the bottom there's a hole, and by then it's as big as the hole
     C  past it                 the ledge is too high, the ball rolls right past under it. Somebody has to stand in the way
     D  the big fir             one kick, and he is ON it: down all the roofs, and it rolls up whatever stands there, and that comes round again: hop! (Same says when.)
                                Half way a low branch: lie flat. It sweeps the ball clean
     E  a snowman, sort of      it's got one eye
   The golden candle: that snowman has no proper head. Roll it one.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, h = [], c;
  F.AIR.mint = { sky: ['#06102a', '#0c2c4c', '#1c5c74', '#5aa89c', '#dcf0c4'], far: ['#1c5478', '#24607e', '#2c6c80'], aur: ['150,255,170', '240,240,140', '110,230,230'] };
  var run = function (n, y) { for (var i = 0; i < n; i++) h.push(y); }, down = function (n, y) { for (var i = 1; i <= n; i++) h.push(y + i * 8); }, gap = function (n) { for (var i = 0; i < n; i++) h.push(null); };
  run(38, -400); down(32, -400); run(8, -144); gap(6); run(12, -208); down(6, -208); run(15, -160); gap(10); run(14, -256);
  /*  0..37          38..69          70..77      78..83  84..95       96..101        102..116    117..126   127..140 */
  var RIDE = h.length; down(10, -256); run(8, -176); down(8, -176); run(4, -112); gap(5); run(10, -64); down(8, -64); run(10, 0); down(6, 0); run(4, 48); gap(5); run(12, 96); down(8, 96); run(12, 160); down(6, 160); var FLAT = h.length; run(40, 208);
  var LEN = h.length - 2, CUES = LEN + 6, W = CUES + 70, LEDGE = -16; while (h.length < W) h.push(null);
  var O = F.O, R = F.R, disc = F.disc, oval = F.oval, line = F.line, poly = F.poly, tone = F.tone, clamp = F.clamp, hash = F.hash, SN = F.SNOW;
  var STOP = (FLAT + 13) * T;

  /* the ground under x, as a ball feels it */
  function HT(x) { var i = Math.floor(x / T), b = h[i]; if (i < 0) return -900; if (b == null) return 9999; var a = h[i - 1]; if (a == null || a === b) return b; return a + (b - a) * (x / T - i); }
  var PAL = [['#e0705a', '#b84a44', '#843038', '#fff4dc', '#8ccabc', '#62a49c', '#407478'], ['#6e8ad8', '#4a64b4', '#33468a', '#ffffff', '#e8cc98', '#c8a470', '#94744c'], ['#e8a850', '#c07c38', '#8a5430', '#fff4dc', '#9cb0e4', '#7088c4', '#4c6098'], ['#b07cd0', '#8454a8', '#5c3a80', '#ffffff', '#f0bcc8', '#d090a4', '#98647c'], ['#5cbc94', '#3a9078', '#28645c', '#fff4dc', '#f0b080', '#d48c60', '#985c48']];
  var SEG = []; (function () { var n = 0, i; for (i = 0; i < W; i++) { if (h[i] == null && i && h[i - 1] != null) n++; SEG[i] = n; } })();

  var talk = F.AT(CUES, [
    ['KINAN', 'Oh.', 0.8],                                                                     /* 0 */
    ['KINAN', 'Mom would say: put your MITTS on.', 1.9],
    ['KINAN', '...He gave me his mitten.', 2.2],                                               /* 2 */
    ['SAME', 'SAME.', 0.9],
    ['KINAN', '"That\'s not a mess. It\'s a LINE. Follow it."', 2.2],                          /* 4 */
    ['KINAN', 'It went right past.', 1.3],
    ['KINAN', 'It needs somebody to stand in the way.', 1.8],                                  /* 6 */
    ['KINAN', 'Whoa. Whoa, whoa, WHOA!', 1.4],
    ['KINAN', '...It\'s a snowman. Sort of.', 1.8]                                             /* 8 */
  ]);

  var C = [], arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - Math.sin(u * 3.14) * up)]); } };
  [6, 9, 17, 20, 31, 34].forEach(function (q) { C.push([q, -27]); }); for (c = 41; c < 70; c += 4) C.push([c, Math.floor(HT(c * T) / T) - 2]); arc(78, -14, 84, -17, 2, 3); C.push([87, -15], [90, -15]); C.push([104, -12], [107, -12], [111, -14], [112, -14], [113, -18], [117, -19], [121, -19], [125, -18]);
  for (c = RIDE + 8; c < FLAT - 4; c += 5) { if (c > RIDE + 53 && c < RIDE + 66) continue; var gy = HT(c * T + 8), rr = 34 + (c - RIDE) / (FLAT - RIDE) * 48; if (gy > 900) gy = HT((c - 6) * T) + 20; C.push([c, Math.max(-28, Math.round((gy - rr * 2 - [34, 58, 34, 64][((c - RIDE) / 5 | 0) % 4]) / T))]); }

  /* ---- SNOW: how deep it lies, every 4 px ---- */
  var DEEP = 11;
  function lay(S) { S.sd = new Float32Array(W * 4); for (var i = 0; i < W * 4; i++) { var x = i * 4 + 2, y = HT(x); S.sd[i] = y > 900 ? 0 : DEEP + 1.6 * Math.sin(x * 0.05) + 1.2 * Math.sin(x * 0.13 + 2); }
    [[23.5, 29, 84], [RIDE + 2, RIDE + 7.5, 92]].forEach(function (q) { for (var i = Math.round(q[0] * 4); i < q[1] * 4; i++) { var u = (i / 4 - q[0]) / (q[1] - q[0]); S.sd[i] = Math.max(S.sd[i], q[2] * Math.pow(Math.sin(u * 3.1416), 0.7) + Math.sin(i * 0.9) * 1.5 + Math.sin(i * 0.31) * 3); } }); }
  var deep = function (S, x) { return S.sd[clamp(Math.floor(x / 4), 0, W * 4 - 1)]; };

  /* ---- THE BALL ---- */
  function ball(M, x, y, r, max) {
    var S = M.s, b = { x: x, y: y, r: r, vx: 0, vy: 0, a: 0, on: 0, max: max || 60, items: [], sq: 0, t: 0, roll: 0, n: ++S.nb };
    b.pad = F.pad(M, x - r, y - r, r * 2, function (m) { var P = F.B.P, rel = P.x + 5 + (P.rideM === m ? b.x - m.bx : 0) - b.x, k = M.lift ? 0 : rel, w = b.r * (b.stuck ? 0.97 : 0.9); m.bx = b.x; m.x = b.x - w; m.w = w * 2; m.y = Math.round(b.y - Math.sqrt(Math.max(0, b.r * b.r - Math.min(k * k, b.r * b.r * 0.9)))) + 1; m.off = b.gone || b.r < 11; }, { ball: b }); b.pad.bx = x; S.balls.push(b); return b;
  }
  function crumble(M, b, quiet) { if (b.gone) return; b.gone = 1; b.pad.off = true; if (quiet) return; var n = Math.min(26, 8 + b.r), i; for (i = 0; i < n; i++) F.B.part(b.x + (Math.random() - 0.5) * b.r * 1.6, b.y + (Math.random() - 0.5) * b.r * 1.4, { vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2.6, g: 0.12, life: 34, size: 2 + Math.floor(Math.random() * 3), color: i % 3 ? '#ffffff' : '#bcd6f8' }); tone(160, 0.2, 'triangle', 0.08, 70); }
  var squeak = function (b) { var f = 1500 / (4 + Math.sqrt(b.r) * 1.6); tone(f * (0.9 + Math.random() * 0.2), 0.05, 'triangle', 0.05, f * 1.5); if (b.r > 30) tone(60, 0.1, 'sine', 0.07, 44); };
  function rollBall(M, b) {
    var S = M.s, B = F.B, i, dx, top = 9999, at = 0, y, r = b.r, x0 = b.x; b.t++; if (b.sq > 0) b.sq--; if (b.stuck || b.held) { b.vx = b.vy = 0; if (b.held && !b.held()) b.held = null; return; }
    b.vy = Math.min(9, b.vy + 0.34); b.x += b.vx; b.y += b.vy;
    var fd = b.vx > 0 ? 1 : -1; if ((S.ride !== b && b.x > 130 * T || r < 8) && deep(S, b.x + fd * (r + 2)) > 24) { b.x -= b.vx; if (Math.abs(b.vx) > 0.8) { F.say(b.x + fd * r, b.y - r - 10, r < 8 ? 'pff' : 'pfff', '#cfe0ff', 30, 10); tone(140, 0.1, 'triangle', 0.05, 90); } b.vx *= -0.3; }
    /* a wall */
    for (dx = 2; dx < r; dx += 3) for (i = -1; i < 2; i += 2) if (HT(b.x + i * dx) < b.y - 2 && Math.abs(HT(b.x + i * dx) - HT(b.x + i * (dx - 3))) > 20) { b.x -= i * (r - dx); if (b.vx * i > 0) { if (Math.abs(b.vx) > 2) { tone(90, 0.3, 'sine', 0.16, 50); B.shake(3); } b.vx *= -0.12; } dx = 999; break; }
    for (dx = -r * 0.86; dx < r * 0.86; dx += 3) { y = HT(b.x + dx) - Math.sqrt(r * r - dx * dx); if (y < top) { top = y; at = dx; } }
    var was = b.on; b.on = 0; if (b.y >= top || was && top - b.y < 5 && b.vy < 3) { var hit = b.vy - (was ? 1.2 : 0); b.y = top; b.on = 1; b.vx += -0.225 * at / r; if (Math.abs(at) > r * 0.52) b.vx *= 0.86; b.vy = Math.max(0, -b.vx * at / Math.max(1, Math.sqrt(r * r - at * at)));
      if (!was && hit > 2.4) { b.sq = 10; b.drop = hit; var big = r > 26; tone(big ? 70 : 150, big ? 0.5 : 0.16, 'sine', big ? 0.24 : 0.1, big ? 38 : 80); if (big) { B.shake(4); B.haptic(18); } for (i = 0; i < (B.lite ? 6 : 16); i++) B.part(b.x + (i - 8) * r / 8, b.y + r - 2, { vx: (i - 8) * 0.26, vy: -1 - Math.random() * 2.4, g: 0.12, life: 30, size: 2 + i % 2, color: i % 3 ? '#ffffff' : '#bcd6f8' }); if (S.ride === b) boom(M, b, 13); }
      else if (!was && hit > 1.4) b.vy = -hit * 0.2;
      b.vx *= Math.abs(at) < 2 ? 0.992 : 0.981; if (Math.abs(at) < 2) b.vx -= clamp(b.vx, -0.007, 0.007);
    }
    b.vx = clamp(b.vx, -5.6, 5.6); var d = b.x - x0; b.a += d / r; b.roll += Math.abs(d);
    if (b.on) { eat(M, b, d); if (Math.abs(d) > 0.25) { b.sqk = (b.sqk || 0) + Math.abs(d); if (b.sqk > 9 + r * 0.55) { b.sqk = 0; squeak(b); } } if (r > 26 && Math.abs(b.vx) > 2.2 && S.ride !== b && b.t % 34 === 0) boom(M, b, 9); }
    /* Same stands in the way */
    var Q = M.same; if (Q.stay && !Q.on && b.on && Math.abs(Q.f - b.y - r) < 20 && r > 9) { var w = Math.sqrt(Math.max(0, r * r - Math.pow(r - 10, 2))) + 11, rel = Q.x - b.x; if (Math.abs(rel) < w && rel * (b.vx || rel) > 0) { b.x = Q.x - (rel > 0 ? 1 : -1) * w; if (Math.abs(b.vx) > 1) { F.say(Q.x, Q.f - 34, 'BEEP!', '#8fe8ff', 50, 15); tone(880, 0.14, 'square', 0.05, 620); tone(80, 0.3, 'sine', 0.18, 50); Q.sq = 10; Q.heart = 60; b.sq = 10; B.shake(3); B.dust(Q.x, Q.f, 8, 'rgba(255,255,255,.95)'); S.stopped = 1; } b.vx = 0; } }
    if (b.y - r > 250 || HT(b.x) > 900 && b.y - r > (h[Math.max(0, Math.floor(b.x / T) - 12)] || 0) + 230 && S.ride !== b) { b.gone = 1; b.pad.off = true; F.say(b.x, B.camY + 214, '...poff.', '#a8bce4', 70, 12); tone(90, 0.4, 'sine', 0.06, 50); S.lost++; var Xb = b.x / T; if (Xb > 100 && Xb < 130) { S.past = (S.past || 0) + 1; F.soon(S.past === 1 ? 5 : 6); if (S.past > 2 && !M.same.stay) S.volun = 1; } else if (S.lost > 1) F.soon(4); }
  }
  /* it takes the snow along: bigger, and behind it the roof is bare */
  function eat(M, b, d) {
    var S = M.s, B = F.B, w = Math.min(b.r * 0.72, 40), i, a = Math.floor((b.x - w) / 4), e = Math.floor((b.x + w) / 4), got = 0, wall = 0; for (i = a; i <= e; i++) { if (i < 0 || i >= S.sd.length) continue; var q = S.sd[i]; if (q > 1.5 && S.keep && i * 4 > S.keep[0] && i * 4 < S.keep[1] && S.ride === b) continue; if (q > 1.5) { got++; if (q > 22) wall++; S.sd[i] = 0; } }
    if ((got || b.wet) && Math.abs(d) > 0.02) { b.r += Math.abs(d) * (Math.abs(b.vx) > 2.4 ? 0.088 : 0.05) * (b.gr || 1) * Math.max(0, 1 - Math.pow(b.r / b.max, 4)); if (b.x < 40 * T && M.t % 4 === 0) { F.paint(M, b.x - b.vx * 6, b.y + b.r + 4, 22 + b.r); F.B.part(b.x, b.y + b.r - 4, { vx: 0, vy: -1.4, g: 0.02, life: 26, size: 2, color: '#ffe9a0' }); } if (M.t % 3 === 0 && !B.lite) B.part(b.x + (d > 0 ? 1 : -1) * b.r * 0.7, b.y + b.r - 3, { vx: d * 0.3, vy: -0.8 - Math.random(), g: 0.1, life: 18, size: 2, color: '#ffffff' }); }
    if (wall) { b.r = Math.min(b.max, b.r + wall * 0.34); b.vx *= 0.9; for (i = 0; i < wall * 3; i++) B.part(b.x + (Math.random() - 0.3) * 30, b.y + b.r - Math.random() * 70, { vx: (Math.random() - 0.3) * 3, vy: -Math.random() * 3, g: 0.12, life: 36, size: 2 + i % 3, color: i % 3 ? '#ffffff' : '#bcd6f8' }); tone(200 + wall * 30, 0.12, 'triangle', 0.07, 90); B.shake(1); }
  }
  /* the runaway throws lumps: they come up the slope at him. On top of one, or a kick: a candle was in it */
  function clods(M) {
    var S = M.s, B = F.B, P = B.P, X = P.x + 5, feet = P.y + P.h; S.balls.forEach(function (b) { if (b.on && !b.stuck && b.x > 41 * T && b.x < 70 * T && b.vx > 1.4 && b.x - X > 96 && (b.cl = (b.cl || 0) + 1) % 19 === 6 && S.clod.length < 6) { S.clod.push({ x: b.x - b.r * 0.6, y: b.y - b.r * 0.4, vx: -0.9 - (b.cl % 3) * 0.3, vy: -4.4, r: 8, a: 0, t: 0 }); tone(300, 0.1, 'triangle', 0.06, 520); } });
    S.clod.forEach(function (o) { o.t++; o.vy += 0.24; o.x += o.vx; o.y += o.vy; o.a -= 0.12; var g = HT(o.x) - o.r; if (o.y > g) { o.y = g; if (o.vy > 1.2) { B.dust(o.x, g + o.r, 2, 'rgba(255,255,255,.95)'); tone(230, 0.05, 'triangle', 0.04, 150); } o.vy = -3.1; } if (o.gone || M.lift || P.dead) return; if (Math.abs(o.x - X) < 14 && feet > o.y - o.r - 4 && P.y < o.y + o.r) { if (P.vy > 0.4 && feet < o.y + 5) { P.vy = -6.6; P.onGround = false; P.springy = true; P.cuttable = false; pop(M, o, 1); } else if (!(S.ouch > S.t)) { S.ouch = S.t + 40; P.vx = -1.6; P.vy = -2.6; P.onGround = false; F.say(X, P.y - 12, ['OOF', 'pfff', 'Cold!'][S.oof2++ % 3], '#cfe0ff', 34, 11); tone(200, 0.12, 'square', 0.04, 110); pop(M, o, 0); } } });
    S.clod = S.clod.filter(function (o) { if (o.t > 230 && !o.gone) pop(M, o, 0); return !o.gone; });
  }
  function pop(M, o, good) { var B = F.B, i; o.gone = 1; for (i = 0; i < 12; i++) B.part(o.x + (i - 6), o.y, { vx: (i - 6) * 0.34, vy: -1 - Math.random() * 2, g: 0.12, life: 26, size: 2 + i % 2, color: i % 3 ? '#ffffff' : '#bcd6f8' }); if (good) { M.s.pops = (M.s.pops || 0) + 1; B.addCandle(1); F.say(o.x, o.y - 14, '+1', '#ffe27a', 34, 12); F.chime(72 + [0, 4, 7, 12, 16, 19][Math.min(5, M.s.pops)], 0.9); } }
  function boom(M, b, n) { F.ring(M, b.x, b.y + b.r, { max: n * T, v: 6.4 }); tone(98, 0.5, 'sine', 0.12, 49); }

  /* ---- Kinan and the ball ---- */
  function meet(M, b) {
    var S = M.s, B = F.B, P = B.P, I = B.input, X = P.x + 5, rel = X - b.x, feet = P.y + P.h; if (b.gone || M.lift || P.dead) return; if (P.rideM === b.pad) { onTop(M, b, rel); return; } b.top = 0;
    var yy = clamp(feet - 9 - b.y, -b.r, b.r), w = Math.sqrt(b.r * b.r - yy * yy) + 4.5, sf = b.y - Math.sqrt(Math.max(0, b.r * b.r - Math.min(rel * rel, b.r * b.r))); if (Math.abs(rel) >= w || feet < sf + 7 || P.y > b.y + b.r || b.r < 11 && feet < b.y) return;
    var s = rel < 0 ? -1 : 1; if (S.ride === b || b.vx * s > 1.7 && b.r > 12) { P.vy = Math.min(P.vy, -8.2); P.onGround = false; P.cuttable = false; P.springy = true; P.vx = b.vx; F.say(X, P.y - 12, 'hup!', '#fffbe0', 24, 10); tone(300, 0.12, 'triangle', 0.06, 600); return; }
    P.x = b.x + s * w - 5; var into = s < 0 ? I.right : I.left; if (into && P.onGround && !b.stuck && !b.held) { var cap = clamp(2.9 - b.r * 0.032, 0.7, 2.5), v = b.vx * -s; if (v < cap) b.vx += -s * clamp(1.9 / b.r, 0.03, 0.22); b.push = 6; }
    P.vx = b.vx; if (s < 0 ? P.vx > 3 : P.vx < -3) P.vx = 0;
  }
  function onTop(M, b, rel) {
    var S = M.s, B = F.B, P = B.P, I = B.input, d = (I.right ? 1 : 0) - (I.left ? 1 : 0); b.top = (b.top || 0) + 1; if (b.stuck || b.held) return;
    if (S.ride === b) { P.x += b.vx * (B.easy ? 0.16 : 0.27); if (rel > b.r * 0.62) P.x += 0.5; if (rel < -b.r * 0.62) P.x -= 0.3; }
    else { P.x += b.vx * 0.25 + (Math.abs(rel) > b.r * 0.5 ? (rel > 0 ? 0.5 : -0.5) : 0); b.vx += d * 0.02; if (M.same.stay && Math.abs(M.same.x - b.x) < b.r + 16) { b.vx *= 0.7; } if (Math.abs(rel) > b.r * 0.6 && b.on) b.vx += (rel > 0 ? 1 : -1) * 0.012; }
    /* what it has rolled up comes round */
    b.items.forEach(function (q) { if (q.cd > 0) { q.cd--; return; } var a = q.a + b.a, ix = b.x + Math.cos(a) * (b.r + 6), iy = b.y + Math.sin(a) * (b.r + 6); if (Math.abs(ix - P.x - 5) < 9 && Math.abs(iy - P.y - 14) < 13) { q.cd = 40; P.vy = -5; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; P.vx = 1.5; F.say(P.x + 5, P.y - 14, ['OOF', 'Sorry!', 'HEY'][S.oof++ % 3], '#ffc890', 30, 11); tone(220, 0.1, 'square', 0.04, 120); } });
  }

  /* ---- FIRS: kick one, and the snow comes off ---- */
  function kickFir(M, f, d) {
    var S = M.s, B = F.B; f.t = 0; f.sh = 40; tone(150, 0.2, 'triangle', 0.12, 80); if (f.load < 0.9) { F.say(f.x, f.y - 60, 'fft.', '#cfe0ff', 30, 10); return; } f.load = 0; for (var i = 0; i < 26; i++) B.part(f.x + (Math.random() - 0.5) * 60 * f.s, f.y - 20 - Math.random() * 60 * f.s, { vx: (Math.random() - 0.5) * 1.6, vy: Math.random() * 1.5, g: 0.16, life: 34, size: 2 + i % 3, color: i % 3 ? '#ffffff' : '#bcd6f8' });
    if (f.big) { start(M, f); return; } S.balls.forEach(function (b) { if (!b.stuck && !b.held) crumble(M, b); }); var b = ball(M, f.x + 19, f.y - 66, f.r || 14, f.max); b.vy = 1; b.wet = 1; b.gr = f.gr || 1; if (f.max < 40) f.r = Math.min(25, f.r + 3); F.say(f.x + 20, f.y - 76, 'PLOMP', '#ffffff', 36, 13);
  }
  /* D: one kick too many */
  function start(M, f) {
    var S = M.s, B = F.B, P = B.P, b = ball(M, f.x + 34, f.y - 84, 27, 84), i; S.ride = b; b.gr = 1.15; b.items = []; b.vx = 0.4; P.vy = -8; P.onGround = false; P.springy = true; P.cuttable = false; P.x = f.x + 26; P.y = Math.min(P.y, f.y - 140); b.pad.home = 1; M.canStay = false; M.safe = { m: b.pad, x: b.x, y: b.y - b.r - 18 }; B.shake(6); F.say(f.x + 30, f.y - 150, 'WHOMP!', '#ffffff', 50, 20); tone(60, 0.8, 'sine', 0.3, 34); F.soon(7);
    S.mate = F.pad(M, b.x, b.y, 8, function (m) { m.x = b.x - Math.min(20, b.r * 0.4); m.y = b.y - Math.sqrt(b.r * b.r - Math.min(400, b.r * b.r * 0.16)) + 2; }, { off: true }); M.same.on = S.mate; M.same.ox = 0; M.same.stay = 1; M.same.run = 0; M.same.q = []; M.same.echo = [];
  }

  function think(M) {
    var S = M.s, B = F.B, P = B.P, X = (P.x + 5) / T, Q = M.same, i, x, feet = P.y + P.h; S.t++;
    /* deep snow: he leaves a trail. And what is higher than his knees holds him */
    if (P.onGround && !P.rideM) for (i = -5; i <= 5; i += 4) { var k = Math.floor((P.x + 5 + i) / 4); if (S.sd[k] > 7 && S.sd[k] < 20) S.sd[k] -= 0.7; }
    for (i = -1; i < 2; i += 2) if (deep(S, P.x + 5 + i * 8) > 24 && feet > HT(P.x + 5 + i * 8) - deep(S, P.x + 5 + i * 8) + 6) { P.x -= i * 1.2; if (P.vx * i > 0) P.vx = 0; if ((i > 0 ? B.input.right : B.input.left) && S.t % 26 === 0) { F.say(P.x + 5 + i * 14, P.y - 6, 'fff', '#cfe0ff', 24, 10); S.wall = (S.wall || 0) + 1; } }
    /* it goes on snowing, by the tree that he needs */
    if (S.t % 8 === 0 && X > 84 && X < 128 && !S.ride) for (i = 84 * 4; i < 117 * 4; i++) if (S.sd[i] < 9 && Math.abs(i * 4 - P.x) > 44 && HT(i * 4) < 900 && !S.balls.some(function (b) { return Math.abs(b.x - i * 4) < b.r + 16; })) S.sd[i] += 0.12;
    S.firs.forEach(function (f) { f.t++; if (f.sh > 0) f.sh--; if (f.load < 1 && f.t > 150) f.load = Math.min(1, f.load + 0.008); });
    S.balls.forEach(function (b) { rollBall(M, b); meet(M, b); if (b.push > 0) b.push--; }); S.balls = S.balls.filter(function (b) { if (b.gone) { M.tw.movers = M.tw.movers.filter(function (m) { return m !== b.pad; }); return false; } return true; });
    /* A: the mitten. Nobody says anything else for a while */
    if (!S.mitt && (S.fff >= 2 || S.nb > 0 || X > 21) && P.onGround && !B.line()) { S.mitt = 1; S.mt = 0; F.soon(1); } if (S.mitt === 1 && M.said[1] && !B.line() && !M.cq.length && ++S.mt > 1) { S.mitt = 2; S.mt = 0; F.soon(2); [67, 64, 67].forEach(function (n) { M.notes.push(n, 0, 0, 0); }); } if (S.mitt === 2) S.mt++;
    /* Same makes one, too */
    if (S.nb > 0 && !S.egg) { S.eggT = (S.eggT || 0) + 1; if (S.eggT > 150) { S.egg = { r: 3, a: 0, x: Q.x }; F.soon(3); Q.heart = 60; } } if (S.egg) { S.egg.a += (Q.x - S.egg.x) / 4; S.egg.x = Q.x; }
    /* B: the hole */
    S.balls.forEach(function (b) { if (b.stuck || S.ride === b) return; if (b.x > 77.5 * T && b.x < 84 * T && b.on && b.y < -100 && b.y > -204 && Math.abs(b.vx) < 0.35 && b.r > 40) { b.wait = (b.wait || 0) + 1; if (b.wait > 8) { b.stuck = 1; F.say(b.x, b.y - b.r - 18, 'WHUMP.', '#ffffff', 60, 20); tone(60, 0.7, 'sine', 0.28, 36); B.shake(6); boom(M, b, 15); M.stats.plug = 1; } } if (b.x > 36 * T && b.x < 70 * T && b.vx > 3 && !S.away) { S.away = 1; F.say(P.x + 5, P.y - 16, 'HEY!', '#fffbe0', 44, 14); } });
    /* C: Same is held up here, not up there */
    if (X > 128 && Q.stay && !S.ride) F.come(M); M.call = Q.stay && feet < LEDGE * T + 4 && X > 108 ? 1 : 0;
    if (S.owlT > 0 && !S.ride) { S.owlT--; var f1 = S.firs[S.owlF]; if (S.owlT === 60) { f1.load = 1; kickFir(M, f1, 1); F.say(f1.x, f1.y - 90, 'Shhh.', '#ffc890', 50); } if (S.owlT === 14) S.balls.forEach(function (b) { if (!b.stuck && Math.abs(b.x - f1.x) < 60) b.vx = 4; }); }
    if (S.volun && !S.ride && X < 128) { Q.stay = 1; Q.q = []; Q.echo = []; Q.shx = 0; if (Math.abs(Q.x - 111 * T) > 4) { Q.x += clamp(111 * T - Q.x, -4, 4); Q.f = HT(Q.x) > 900 ? Q.f : HT(Q.x); Q.face = Q.x < 111 * T ? 1 : -1; } else { S.volun = 0; F.say(Q.x, Q.f - 34, 'SAME!', '#8fe8ff', 60, 14); Q.heart = 60; } }
    clods(M);
    /* a ball on its way to Same: the picture goes with it, and comes back */
    if (S.watch) { var wb = S.watch, far = wb.b; wb.t++; if (far.gone || Math.abs(far.vx) < 0.06) wb.e++; if (wb.e > 46 || wb.t > 420 || X > 101) S.watch = null; }
    if (S.ride) ride(M, S.ride);
    if (S.man) man(M);
    if (!S.pic && S.man && X > FLAT + 31 && P.onGround && !B.line() && !M.cq.length) { S.pic = 1; for (i = 0; i < LEN; i += 3) for (x = -1; x < 3; x++) F.paint(M, i * T, (HT(i * T) > 900 ? HT((i > 6 ? i - 6 : 0) * T) : HT(i * T)) + x * 70, 74); F.picture(M, 2.6); }
  }
  /* half way: a branch over the roof, as high as the ball. Whoever lies flat gets under it; it sweeps off all that sticks to the ball */
  function branch(M, b, on) {
    var S = M.s, B = F.B, P = B.P, br = S.br, dx = br.x - b.x, i; S.flat = 0; if (br.st > 1 && dx < -120) return; if (dx > 60) br.y = HT(br.x) - b.r * 2 - 14 - dx * 0.012; else if (br.y0 == null) br.y0 = br.y;
    if (dx > 230 || dx < -90) return; if (dx > -40) { b.items.forEach(function (q) { q.cd = Math.max(q.cd, 12); }); }
    if (P.downWas && on) S.flatT = 36; else if (S.flatT > 0) S.flatT--; S.flat = on && P.onGround && S.flatT > 0 ? 1 : 0; if (S.flat) { P.vx = clamp(P.vx, -0.1, 0.1); B.input.jumpBuf = 0; }
    var X = P.x + 5; if (!br.hit && Math.abs(X - br.x) < 24 && P.y < br.y + 8 && P.y + P.h > br.y - 12 && !S.flat && !M.lift) { br.hit = 1; br.sh = 40; P.vy = -3; P.vx = -4.2; P.onGround = false; P.rideM = null; F.say(X, br.y - 34, 'BONK!', '#ffc890', 50, 16); tone(150, 0.3, 'square', 0.07, 70); B.shake(3); for (i = 0; i < 18; i++) B.part(br.x - 40 + i * 4, br.y - 6, { vx: 0, vy: Math.random(), g: 0.14, life: 34, size: 2 + i % 3, color: i % 3 ? '#ffffff' : '#bcd6f8' }); }
    if (!br.st && dx < 6) { br.st = 1; br.sh = 40; tone(120, 0.5, 'triangle', 0.14, 60); b.items.forEach(function (q, n) { S.hung.push({ q: q, x0: b.x + Math.cos(q.a + b.a) * b.r, y0: b.y + Math.sin(q.a + b.a) * b.r, x1: br.x - 40 + n * 27, t: 0 }); }); b.items = []; F.say(br.x - 30, br.y - 40, 'FLUMP', '#ffffff', 40, 14); }
    if (br.st === 1 && X > br.x + 16) { br.st = 2; if (!br.hit && P.y > br.y - 24) { for (i = 0; i < 3; i++) M.notes.push(76 + i * 4); B.addCandle(5); F.say(X, P.y - 20, '+5', '#ffe27a', 50, 15); S.under = 1; } }
  }
  /* D: down all the roofs */
  function ride(M, b) {
    var S = M.s, B = F.B, P = B.P, on = P.rideM === b.pad, X; if (!on && !P.onGround && !M.lift && P.y < b.y && Math.abs(P.x + 5 - b.x) < b.r + 70) P.x += b.vx * 0.93; X = P.x + 5; S.rt = (S.rt || 0) + 1; var want = (B.easy ? 2.7 : 3.4) + clamp((b.x / T - RIDE) / 110, 0, 1) * 0.7; if (b.x < STOP - 150) { if (b.vx < want) b.vx += S.rt < 40 ? 0.02 : 0.05; else b.vx += (want - b.vx) * 0.04; if (M.lift) b.vx = Math.min(b.vx, 2); } else { b.vx = Math.max(0, Math.min(b.vx, Math.sqrt(Math.max(0, STOP - b.x)) * 0.26)); if (STOP - b.x < 8 || Math.abs(b.vx) < 0.14 && b.on) { if (S.crack == null) { S.crack = 0; b.vx = 0; } } }
    if (S.rt % 40 === 0 && b.on && S.crack == null) boom(M, b, 11); branch(M, b, on);
    /* what comes up behind them reaches Same first: he jumps, and says so */
    var Q = M.same, as = -1.5708 - Math.asin(Math.min(0.9, 20 / b.r)), to = 0; b.items.forEach(function (q) { var w = Math.atan2(Math.sin(q.a + b.a), Math.cos(q.a + b.a)), d = as - w; if (w > -1) q.bp = 0; if (d > -0.2 && d < 0.42 && w < -1.5 && Math.abs(S.br.x - b.x) > 190) { to = 15; if (!q.bp) { q.bp = 1; F.say(Q.x - 30, Q.f - 26, 'BEEP!', '#8fe8ff', 26, 11); tone(980, 0.09, 'square', 0.04, 1300); } } }); if (Math.abs(S.br.x - b.x) < 70) to = -8; Q.up = (Q.up || 0) + (to - (Q.up || 0)) * 0.4;
    /* it rolls up what stands there */
    M.finds.forEach(function (o) { if (o.gone || o.fix || !TAKE[o.k]) return; if (Math.abs(o.x - b.x) < b.r * 0.55 && o.y > b.y && o.y - o.h < b.y + b.r + 20 && o.x > (RIDE + 4) * T && o.x < (FLAT + 2) * T) { o.gone = 1; b.items.push({ k: o.k, v: o.v, a: Math.atan2(o.y - 10 - b.y, o.x - b.x) - b.a, cd: 0, o: o }); o.x0 = o.x; o.x = -999; F.say(b.x + b.r, b.y + 10, o.k === 'owl' ? 'WHOOO!' : ['SHLUP', 'FLOMP', 'SHLUP'][b.items.length % 3], '#ffffff', 34, 12); tone(300, 0.12, 'triangle', 0.09, 120); b.r = Math.min(b.max, b.r + 1); } });
    /* off it? An owl puts him back */
    if (!on && !M.lift && S.crack == null) { S.off = (S.off || 0) + 1; if ((P.onGround && S.off > 26) || X < b.x - b.r - 90 || X > b.x + b.r + 120 || P.y > b.y + b.r + 60) { S.off = 0; M.safe = { m: b.pad, x: b.x - 5, y: b.y - b.r - 18 }; F.carry(M, M.safe.x, M.safe.y, 1); M.stats.rides = (M.stats.rides || 0) + 1; } } else S.off = 0;
    if (S.crack != null) { S.crack++; b.vx = 0; if (S.crack % 14 === 3 && S.crack < 60) { tone(900 + S.crack * 8, 0.04, 'square', 0.05, 300); B.shake(1); } if (S.crack === 64) burst(M, b); }
  }
  var TAKE = { snowman: 1, crate: 1, bucket: 1, pots: 1, birdhouse: 1, dish: 1, owl: 1, boots: 1, vane: 1, antenna: 1 };
  /* and that was the ball */
  function burst(M, b) {
    var S = M.s, B = F.B, P = B.P, i, g = HT(b.x); S.ride = null; for (i = 0; i < (B.lite ? 40 : 120); i++) { var a = Math.random() * 6.28, q = Math.random() * b.r; B.part(b.x + Math.cos(a) * q, b.y + Math.sin(a) * q, { vx: Math.cos(a) * (1 + Math.random() * 3), vy: Math.sin(a) * 2 - 2 - Math.random() * 2, g: 0.09, life: 50 + Math.random() * 30, size: 2 + i % 4, color: i % 4 ? '#ffffff' : '#bcd6f8' }); }
    crumble(M, b, 1); b.pad.home = 0; F.say(b.x, b.y - b.r, 'POOOF', '#ffffff', 70, 26); tone(110, 0.9, 'triangle', 0.2, 40); B.shake(7); B.haptic(30); P.vy = -5; P.onGround = false; P.springy = true; P.rideM = null; F.ring(M, b.x, g, { max: 34 * T, v: 7.5, c: '255,250,225' }); B.confetti(true);
    for (i = 0; i < S.sd.length; i++) if (i * 4 > (FLAT - 30) * T && !(S.keep && i * 4 > S.keep[0] && i * 4 < S.keep[1])) S.sd[i] = 0;
    b.items.forEach(function (q, n) { var o = q.o, to = b.x + (n % 2 ? 1 : -1) * (54 + (n >> 1) * 40); if (Math.abs(to - S.keep[0] - 60) < 80 && n % 2) to = b.x - 70 - n * 24; S.back.push({ o: o, x0: b.x + Math.cos(q.a + b.a) * b.r, y0: b.y + Math.sin(q.a + b.a) * b.r, x1: to, y1: HT(to), t: -n * 4 }); });
    S.man = { x: b.x, y: g, t: 0, head: 0 }; var Q = M.same; Q.up = 0; Q.on = null; Q.stay = 0; Q.q = []; Q.x = b.x - 60; Q.f = g; F.soon(8);
  }
  function man(M) {
    var S = M.s, m = S.man, Q = M.same; m.t++; S.back = S.back.filter(function (q) { q.t++; if (q.t < 0) return true; var u = Math.min(1, q.t / 46), o = q.o; o.x = q.x0 + (q.x1 - q.x0) * u; o.y = q.y0 + (q.y1 - q.y0) * u - Math.sin(u * 3.14) * 70; if (u < 1) return true; o.y = q.y1; o.lit = 1; o.pop = 18; o.t = 0; o.fix = 1; tone(200 + Math.random() * 300, 0.08, 'triangle', 0.06); return false; });
    if (m.t === 70 && S.egg) { S.egg.fly = 1; S.egg.x0 = Q.x; S.egg.y0 = Q.f - 8; } if (S.egg && S.egg.fly && S.egg.fly < 40) { S.egg.fly++; if (S.egg.fly === 40) { m.egg = 1; tone(1047, 0.4, 'sine', 0.08); F.say(m.x, m.y - 90, 'SAME!', '#8fe8ff', 60, 13); } }
    if (m.hop) { m.hop++; var b = m.b, u = Math.min(1, m.hop / 34); b.x = m.hx + (m.x - m.hx) * u; b.y = m.hy + (m.y - 66 - b.r - m.hy) * u - Math.sin(u * 3.14) * 46; b.a += 0.2; if (u >= 1) { m.hop = 0; m.head = b.r; crumble(M, b, 1); F.say(m.x, m.y - 110, 'TA-DA!', '#ffe27a', 80, 18); F.B.confetti(true); tone(523, 0.3, 'triangle', 0.1, 1047); var g = F.B.gold(); if (g) { S.gold = g; S.gt = 0; } } }
    if (S.gold && !S.gold.got) { S.gt++; var e = Math.min(1, S.gt / 50); S.gold.x = m.x + 40 * e - 6; S.gold.y = m.y - 96 + 74 * e * e - Math.sin(e * 3.14) * 20; }
  }

  function kick(M, d) {
    var S = M.s, B = F.B, P = B.P, X = P.x + 5, feet = P.y + P.h, Q = M.same, best = null, i; if (S.ride || M.lift) return true;
    /* the ball: a small one flies along, a big one only gives a bit */
    S.balls.forEach(function (b) { if (b.gone) return; var rel = b.x - X; if (rel * d > -4 && Math.abs(rel) < b.r + 27 && feet > b.y - b.r * 0.3 && P.rideM !== b.pad) best = b; });
    if (!best || Math.abs(best.x - X) > best.r + 16) for (i = 0; i < S.clod.length; i++) { var cl = S.clod[i]; if ((cl.x - X) * d > -8 && Math.abs(cl.x - X) < 34 && Math.abs(cl.y - feet + 8) < 26) { pop(M, cl, 1); return true; } }
    var m = S.man; if (m && !m.head && !m.hop && best && best.r >= 8 && best.r < 30 && Math.abs(best.x - m.x) < best.r + 52 && (m.x - best.x) * d > 0) { m.hop = 1; m.b = best; m.hx = best.x; m.hy = best.y; best.held = function () { return true; }; best.r = Math.min(best.r, 13); tone(300, 0.2, 'triangle', 0.1, 900); return true; }
    if (best && !best.stuck) { best.held = null; var v = clamp(5.4 - best.r * 0.075, 0.8, 4.8); best.vx += d * v; if (best.vx * d > 5.4) best.vx = d * 5.4; best.sq = 8; B.dust(best.x - d * best.r * 0.7, feet - 6, 6, 'rgba(255,255,255,.95)'); if (best.x > 88 * T && best.x < 104 * T && d > 0) S.watch = { b: best, t: 0, e: 0 }; tone(210, 0.1, 'triangle', 0.12, 120); squeak(best); B.haptic(10); return true; }
    for (i = 0; i < S.firs.length; i++) { var f = S.firs[i]; if (Math.abs(f.x - X) < 26 && Math.abs(f.y - feet) < 14) { kickFir(M, f, d); return true; } }
    if (Q.stay || F.beside(M) && X > 101.5 * T && X < 117 * T) return false;
    /* deep snow in front of his boots: a new one */
    if (P.onGround && !P.rideM && deep(S, X + d * 11) > 4 && deep(S, X + d * 11) < 24) { S.balls.forEach(function (b) { if (!b.stuck && !b.held) crumble(M, b); }); var gy = HT(X + d * 12), n = ball(M, X + d * 13, gy - 7, 6.5, X < 80 * T ? 62 : X < 128 * T ? 40 : 26); n.vx = d * 1.7; for (i = -3; i < 4; i++) S.sd[Math.floor((X + d * 13) / 4) + i] = 0; B.dust(n.x, gy, 8, 'rgba(255,255,255,.95)'); tone(480, 0.08, 'triangle', 0.08, 800); F.say(n.x, gy - 24, 'squeak', '#ffffff', 26, 10); return true; }
    return P.onGround && deep(S, X) > 4;
  }

  F.level('20-5', {
    init: function (M) {
      var S = M.s = { t: 0, balls: [], nb: 0, fff: 0, lost: 0, oof: 0, oof2: 0, clod: [], hung: [], br: { x: (RIDE + 60) * T, y: 0, st: 0 }, firs: [], back: [], mitt: 0, keep: [(FLAT + 20) * T, (FLAT + 29) * T] }; lay(S);
      S.firs.push({ x: 36 * T, y: -400, s: 1, load: 1, t: 999, sh: 0, max: 62 }, { x: 92 * T, y: -208, s: 1, load: 1, t: 999, sh: 0, max: 31, r: 16, gr: 1.6 }, { x: 137 * T, y: -256, s: 1.9, load: 1, t: 999, sh: 0, big: 1 });
    },
    start: function (M) { M.lamps = [{ x: 15.5 * T, y: -400 - 34, r: 96, a: 0.62 }]; var g = F.B.gold(); if (g) g.y = 9999; M.house = M.house.map(function (q, i) { return h[i] == null ? q : -9; }); },
    pre: think, kick: kick,
    slam: function (M, x, y) {
      var S = M.s, P = F.B.P, r = P.rideM; if (r && r.ball) { r.ball.sq = 10; F.say(x, y - 30, 'Fff.', '#cfe0ff', 40); tone(90, 0.2, 'sine', 0.05, 60); return true; }
      if (deep(S, x) > 3.5 && Math.abs(y - HT(x)) < 6) { S.fff++; F.say(x, y - 30, 'Fff.', '#a8bce4', 50, 14); if (S.fff === 1) F.soon(0); tone(90, 0.2, 'sine', 0.05, 60); for (var i = 0; i < 12; i++) F.B.part(x + (i - 6) * 3, y - 6, { vx: (i - 6) * 0.2, vy: -1.4 - Math.random(), g: 0.12, life: 24, size: 2, color: i % 2 ? '#ffffff' : '#bcd6f8' }); for (i = -3; i < 4; i++) { var k = Math.floor(x / 4) + i; if (S.sd[k] < 20) S.sd[k] = Math.max(4.6, S.sd[k] - 5); } return true; } return false;
    },
    rough: function (M, x, y) { return x < W && h[x] != null && y * T >= h[x] - 20; },
    tile: function (M, g, t, tx, ty, sx, sy, dark) { if (h[tx] == null) return false; var r = Math.floor(Math.min(h[tx], h[tx - 1] == null ? 9999 : h[tx - 1]) / T); if (ty < r) return false; if (ty === r) strip(g, tx, sx, sy - ty * T); return true; },
    cam: function (M, want) { var S = M.s, b = S.ride; if (b) return clamp(b.y - b.r - 92 + clamp((b.r - 40) * 0.42, 0, 19) + clamp((F.B.P.y + 18 - b.y + b.r) * 0.62, -52, 10), -M.up * T, 0); return null; },
    hall: function (M) { var w = M.s.watch, B = F.B, sn = B.seen || [0, B.W]; return !w ? null : sn[1] - sn[0] < 340 ? Math.max(B.P.x - B.W * 0.5, w.b.x - (sn[0] + sn[1]) / 2) : clamp(w.b.x - (sn[0] + sn[1]) / 2, B.P.x - B.W * 0.5, B.P.x - sn[0] - 24); },
    lead: function (M) { var S = M.s; if (S.ride) return 40; return 0; },
    /* four times into the same hole: Same goes and stands there, and an owl shakes the tree */
    fell: function (M) { var S = M.s, x = M.safe.x / T; if (x > 66 && x < 84 && !M.stats.plug) { S.hf = (S.hf || 0) + 1; if (S.hf >= 4 && !S.balls.length) { S.hf = 2; S.owlT = 150; S.owlF = 0; } } if (x > 100 && x < 128 && !S.ride) { S.cf = (S.cf || 0) + 1; if (S.cf === 2) F.soon(6); if (S.cf >= 4 && !S.balls.some(function (b) { return b.x > 104 * T && b.x < 116 * T; })) { S.cf = 2; S.volun = 1; S.owlT = 150; S.owlF = 1; } } },
    back: function (M, g, ox, dark) { for (var i = 0; i < 14; i++) { var x = i * 150 - ox * 0.34 + hash(i, 4) % 60; if (x < -90 || x > F.B.W + 90) continue; firAt(g, Math.round(x), Math.round(F.B.camY + 236 - hash(i, 9) % 30), 2.1 + (hash(i, 6) % 5) * 0.16, 1, dark ? 2 : 1, 0); } },
    front: front, mid: mid, over: over,
    look: function (M) { var S = M.s; return { s: { balls: S.balls.map(function (b) { return { x: +(b.x / T).toFixed(1), y: Math.round(b.y), r: +b.r.toFixed(1), vx: +b.vx.toFixed(2), on: b.on, stuck: b.stuck || 0, top: b.top || 0 }; }), mitt: S.mitt, ride: S.ride ? [+(S.ride.x / T).toFixed(1), +S.ride.r.toFixed(0), S.ride.items.length] : 0, rel: S.ride ? Math.round(F.B.P.x + 5 - S.ride.x) : 0, near: S.ride && F.B.P.rideM === S.ride.pad ? S.ride.items.reduce(function (a, q) { var w = q.a + S.ride.a, ix = S.ride.x + Math.cos(w) * (S.ride.r + 6), up = Math.sin(w) < -0.5; return up && q.cd <= 0 && F.B.P.x + 5 - ix > 0 && F.B.P.x + 5 - ix < a ? F.B.P.x + 5 - ix : a; }, 999) : 999, man: S.man ? [S.man.x / T, S.man.head, S.man.egg || 0] : 0, load: S.firs.map(function (f) { return +f.load.toFixed(1); }), lost: S.lost, oof: S.oof, pops: S.pops || 0, under: S.under || 0, br: Math.round(S.br.x - F.B.P.x - 5), hit: S.br.hit || 0, clod: S.clod.map(function (o) { return [Math.round(o.x - F.B.P.x - 5), Math.round(o.y - F.B.P.y - 18)]; }), wall: S.wall, deep: +deep(S, F.B.P.x + 5).toFixed(1), gold: S.gold ? [S.gold.x, S.gold.y, S.gold.got ? 1 : 0] : 0 } }; }
  });

  /* ---- PICTURES ---- */
  /* the big roof: one column of px, from the ridge down to the wall with its windows */
  function strip(g, tx, sx, dy) {
    var p = PAL[SEG[tx] % 5], q, k, y0, X, y, end = 41 * T; for (q = 0; q < T; q++) { X = tx * T + q; y0 = Math.round(HT(X + 0.5)); for (k = 0; k < 8; k++) { y = y0 + k * 5; var e = (X + (k % 2) * 4) % 8 === 7; R(g, e ? p[2] : p[1], sx + q, y + dy, 1, 5); if (!e) R(g, p[0], sx + q, y + dy, 1, 1); else R(g, p[2], sx + q, y + dy, 1, 5); }
      R(g, p[3], sx + q, y0 + 40 + dy, 1, 6); R(g, '#b8c4dc', sx + q, y0 + 45 + dy, 1, 2); R(g, X % 8 === 0 ? p[6] : p[5], sx + q, y0 + 47 + dy, 1, end - y0); if (X % 8 !== 0) R(g, p[4], sx + q, y0 + 52 + dy, 1, end - y0);
      var lo = (X % 72 + 72) % 72; if (lo > 18 && lo < 46) for (k = Math.ceil((y0 + 62) / 76); k * 76 < end; k++) { var yy = k * 76, on = hash(Math.floor(X / 72), k) % 4, fr = lo < 21 || lo > 43; R(g, p[3], sx + q, yy + dy, 1, 34); if (!fr) { R(g, on ? '#ffd070' : '#3a4a86', sx + q, yy + 3 + dy, 1, 26); if (on) R(g, '#fff0b4', sx + q, yy + 3 + dy, 1, 8); if (lo === 32) R(g, p[3], sx + q, yy + dy, 1, 30); else R(g, p[3], sx + q, yy + 15 + dy, 1, 2); } R(g, SN[0], sx + q, yy + 32 + dy, 1, 3); }
      for (k = 0; k < 5; k++) R(g, 'rgba(18,18,66,.17)', sx + q, y0 + 100 + k * 70 + dy, 1, end);
      if (hash(X >> 2, 5) % 3 && X % 4 < 2) { k = 3 + hash(X >> 2, 7) % 9; R(g, X % 4 ? '#9cc8f4' : '#eef8ff', sx + q, y0 + 47 + dy, 1, k); }
    }
  }
  /* a fir. night: 0 colour, 1 far away, 2 a shape in the dark; load: how much snow is on it */
  function fir(g, x, y, s, load, night, sh) {
    var A = F.air(), G = night === 2 ? ['#0c1430', '#0c1430', '#111b40'] : night === 1 ? [F.mix('#1c5a4c', A.sky[2], 0.55), F.mix('#2c7c60', A.sky[2], 0.55), F.mix('#4aa878', A.sky[2], 0.5)] : ['#1c5248', '#2a7c5c', '#54b47c'], W1 = night === 2 ? '#1c2a58' : night === 1 ? F.mix('#ffffff', A.sky[3], 0.45) : '#ffffff', W2 = night === 2 ? '#141f46' : night === 1 ? F.mix('#bcd6f8', A.sky[2], 0.5) : '#bcd6f8', i, k, w, top = y - 74 * s;
    R(g, night === 2 ? '#0a1028' : '#5a3a30', x - 3 * s, y - 14 * s, 6 * s, 14 * s); if (!night) { R(g, O, x - 11 * s, y - 9 * s, 22 * s, 9 * s); R(g, '#b0503c', x - 10 * s, y - 8 * s, 20 * s, 8 * s); R(g, '#e08058', x - 10 * s, y - 8 * s, 20 * s, 2 * s); }
    for (i = 0; i < 4; i++) { w = (30 - i * 6.5) * s; var y1 = y - (12 + i * 15) * s, y2 = y1 - 24 * s, dx = sh * (i + 1) * 0.5; if (!night) poly(g, O, [[x + dx - w - 2, y1 + 1], [x + dx, y2 - 2], [x + dx + w + 2, y1 + 1]]); poly(g, G[1], [[x + dx - w, y1], [x + dx, y2], [x + dx + w, y1]]); poly(g, G[0], [[x + dx + w * 0.1, y1], [x + dx, y2], [x + dx + w, y1]]); poly(g, G[2], [[x + dx - w, y1], [x + dx - 2, y2 + 4], [x + dx - w * 0.5, y1]]);
      if (load > 0.05) { k = load; poly(g, W2, [[x + dx - w * 0.98, y1 + 1], [x + dx, y2 - 2 * s], [x + dx + w * 0.98, y1 + 1], [x + dx + w * 0.55, y1 - 7 * s * k], [x + dx + w * 0.1, y1 - 3 * s], [x + dx - w * 0.4, y1 - 8 * s * k]]); poly(g, W1, [[x + dx - w * 0.95, y1], [x + dx, y2 - 2 * s], [x + dx + w * 0.6, y1 - 6 * s], [x + dx + w * 0.2, y1 - 10 * s * k], [x + dx - w * 0.35, y1 - 9 * s * k]]); } }
    void top;
  }
  /* the same one, kept as a picture */
  function firAt(g, x, y, s, load, night, sh) { if (sh) return fir(g, x, y, s, load, night, sh); var l = Math.round(load * 6), w = Math.ceil(33 * s), H = Math.ceil(90 * s), m = F.pic('fir' + s.toFixed(2) + '.' + l + '.' + night, w * 2, H + 2, function (q) { fir(q, w, H, s, l / 6, night, 0); }, true); g.drawImage(m, Math.round(x) - w, Math.round(y) - H); }
  /* a glasshouse: it is warm in there */
  function glass(g, x, y, w, H, dark) {
    var i, u, yy, rib = dark ? '#1c2a58' : '#e8f4f0', pane = dark ? '#0a1230' : '#2c7c74', gl = dark ? '#0e1838' : '#8fd8b0', cx = x + w / 2; for (i = 0; i < w; i += 2) { u = (i + 1 - w / 2) / (w / 2); yy = Math.round(H * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.5)); R(g, pane, x + i, y - yy, 2, yy); if (!dark) { R(g, 'rgba(255,224,130,.38)', x + i, y - yy * 0.62, 2, yy * 0.62); R(g, gl, x + i, y - yy, 2, 3); } }
    if (!dark) for (i = 0; i < 7; i++) { var px = x + 14 + i * (w - 28) / 6, ph = 16 + hash(i, w) % 26; for (u = 0; u < 5; u++) { var an = -2.6 + u * 0.55; line(g, u % 2 ? '#3a9a5c' : '#5cc074', px, y - ph * 0.4, px + Math.cos(an) * ph * 0.5, y - ph * 0.4 + Math.sin(an) * ph * 0.6, 2); } R(g, '#b0503c', px - 5, y - 8, 10, 8); if (i % 2) disc(g, ['#ff8a5c', '#ffd23c', '#ff7ab0'][i % 3], px, y - ph, 3); }
    for (i = 0; i <= 6; i++) { u = -1 + i / 3; yy = H * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.5); R(g, rib, cx + u * w / 2 - 1, y - yy, 2, yy); } R(g, rib, x, y - H * 0.45, w, 2); R(g, rib, x - 3, y - 5, w + 6, 5); for (i = 0; i < w; i += 2) { u = (i + 1 - w / 2) / (w / 2); yy = Math.round(H * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.5)); R(g, rib, x + i, y - yy - 1, 2, 2); if (Math.abs(u) < 0.72) { var sn = 4 + 3 * Math.sin(i * 0.13); R(g, dark ? '#1c2a58' : '#bcd6f8', x + i, y - yy - sn, 2, sn + 1); R(g, dark ? '#24346a' : '#ffffff', x + i, y - yy - sn - 1, 2, 3); } }
  }
  var HOUSES = [[10, 11, 88], [44, 0, 0], [104, 12, 96], [129, 6, 60], [153, 7, 74], [176, 9, 92], [204, 10, 84], [FLAT + 3, 9, 88], [FLAT + 22, 11, 104]];
  function front(M, g, ox, dark) {
    var S = M.s, i, x; HOUSES.forEach(function (q) { var y = HT(q[0] * T + 8); if (!q[1] || !F.seen(q[0] * T - 10, q[1] * T + 20)) return; var H = q[2] + 14, w = q[1] * T, m = F.pic('gls' + q[0] + (dark ? 'n' : ''), w + 8, H, function (z) { glass(z, 4, H, w, q[2], dark); }, true); g.drawImage(m, Math.round(q[0] * T - ox) - 4, y - H); });
    S.firs.forEach(function (f) { if (!F.seen(f.x - 70, 140)) return; firAt(g, Math.round(f.x - ox), f.y, f.s, f.load, dark ? 2 : 0, f.sh > 0 ? Math.sin(f.sh * 0.9) * f.sh / 14 : 0); });
    if (dark) for (i = 0; i < F.B.W; i += 2) { x = HT(i + ox); if (x < 900) { R(g, '#1c2852', i, x, 2, 1); R(g, '#0f1732', i, x + 1, 2, 2); } }
  }
  var SB = [10, 20, 40, 84];
  function sphere(n) { return F.pic('sb' + n, n * 2 + 2, n * 2 + 2, function (g) { var d = g.createImageData(n * 2 + 2, n * 2 + 2), P = [[255, 255, 255], [240, 248, 255], [214, 230, 252], [176, 204, 242], [128, 164, 222], [92, 124, 192]], x, y; for (y = 0; y < n * 2 + 2; y++) for (x = 0; x < n * 2 + 2; x++) { var u = (x - n - 0.5) / n, v = (y - n - 0.5) / n, r = u * u + v * v; if (r > 1) continue; var k = 0.36 + (u * 0.45 + v * 0.72) * 0.5 + (r > 0.86 ? 0.1 : 0) + (hash(x >> 1, y >> 1) % 100 - 50) / 900, q = P[clamp(Math.floor(k * 6.4), 0, 5)], i = (y * (n * 2 + 2) + x) * 4; d.data[i] = q[0]; d.data[i + 1] = q[1]; d.data[i + 2] = q[2]; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }); }
  var knob = function (i, r) { return 3 + r * 0.03 + (hash(i, 3) % 4) * (0.4 + r * 0.012); };
  function drawBall(g, x, y, r, a, on, sq, items) {
    var i, n = SB[0], k, s = sq > 0 ? Math.sin(sq * 0.6) * sq * 0.012 : 0, rx = r * (1 + s), ry = r * (1 - s); for (i = 0; i < 4; i++) { n = SB[i]; if (n >= r - 1) break; }
    y += r - ry; if (items) items.forEach(function (q) { stuckOn(g, x, y, r, q.a + a, q, on); });
    var m = Math.max(9, Math.round(r * 0.62)); for (i = 0; i < m; i++) { k = a + i * 6.2832 / m; disc(g, O, x + Math.cos(k) * (rx - 3), y + Math.sin(k) * (ry - 3), knob(i, r) + 1); } for (i = 0; i < m; i++) { k = a + i * 6.2832 / m; disc(g, Math.sin(k) < 0 ? '#f4faff' : Math.sin(k) < 0.6 ? '#bcd6f8' : '#8cb0e6', x + Math.cos(k) * (rx - 3), y + Math.sin(k) * (ry - 3), knob(i, r)); }
    g.drawImage(sphere(n), Math.round(x - rx) - 1, Math.round(y - ry) - 1, Math.round(rx * 2) + 2, Math.round(ry * 2) + 2);
    /* its dents turn with it: so one sees it roll */
    var c = Math.min(22, 3 + Math.round(r * 0.3)); for (i = 0; i < c; i++) { var d = r * [0.3, 0.58, 0.8, 0.45, 0.7][i % 5], X = x + Math.cos(a + i * 2.4) * d, Y = y + Math.sin(a + i * 2.4) * d, z = Math.max(1, r * 0.05 + (i % 3) * 0.6); oval(g, 'rgba(110,146,214,.42)', X, Y, z * (1.2 + i % 3 * 0.4), z); oval(g, 'rgba(255,255,255,.75)', X + 0.6, Y + z, z * 1.2, Math.max(1, z * 0.3)); if (i % 6 === 2 && r > 12) { R(g, i % 4 ? '#7a5238' : '#3a9a5c', X, Y - 2, 2 + r * 0.05, 1 + r * 0.02); } }
    if (!on) { g.globalAlpha = 0.34; disc(g, '#101a44', x, y, r + 1); g.globalAlpha = 1; }
  }
  /* what sticks to it */
  function stuckOn(g, x, y, r, a, q, on) { var K = F.FIND[q.k], c = q.k === 'owl' ? F.owlPic('wide', q.v || 0) : F.pic(q.k + '9', K.w, K.h, function (z) { K.art(z, 2, K.w); }); g.save(); g.translate(Math.round(x + Math.cos(a) * (r - 4)), Math.round(y + Math.sin(a) * (r - 4))); g.rotate(a + 1.5708); var s = c.height > 40 ? 0.62 : 0.86; g.drawImage(c, -c.width * s / 2, -c.height * s, c.width * s, c.height * s); g.restore(); }
  function drawSnow(M, g, ox, x0, x1, lift) {
    var S = M.s, i, x, d, y, col = -1, on = false, LT = ['#dcebff', '#b4cef4', '#86a8e0'], DK = ['#4a62a4', '#2c3f7c', '#1f2d60']; for (i = Math.floor(x0 / 4); i * 4 < x1; i++) { if (i < 0 || i >= W * 4) continue; d = S.sd[i]; if (d < 0.8) continue; x = i * 4; y = HT(x + 2); if (y > 900) continue; if (Math.floor(x / T) !== col) { col = Math.floor(x / T); on = F.lit(x, y - 26) || F.lit(x, y + 24); } var c = on ? LT : DK, dl = S.sd[i - 1] < 1 ? 1 : 0, dr = S.sd[i + 1] < 1 ? 1 : 0, dd = Math.max(1, d - lift); y = Math.round(y);
      for (var q = 0; q < 2; q++) { var e = (q === 0 ? dl : dr) * 3, yy = Math.round(HT(x + q * 2 + 1)), H = Math.max(1, Math.round(dd + 1.2 * Math.sin((x + q * 2) * 0.21)) - e); R(g, c[2], x + q * 2 - ox, yy - H, 2, H + 2); R(g, c[1], x + q * 2 - ox, yy - H, 2, Math.max(1, H * 0.62)); R(g, c[0], x + q * 2 - ox, yy - H, 2, Math.min(3, H)); if (d > 24 && hash(i, q) % 5 === 0) R(g, c[0], x + q * 2 - ox, yy - H * (hash(i, 3) % 80) / 100, 2, 2); } }
  }
  function branchDraw(M, g, ox) {
    var S = M.s, br = S.br, x = Math.round(br.x - ox), y = Math.round(br.y0 == null ? br.y : br.y0), i, k, w; if (!S.ride && !S.hung.length || !br.y || !F.seen(br.x - 90, 220)) return; if (br.sh > 0) br.sh--; y += br.sh > 0 ? Math.round(Math.sin(br.sh * 0.8) * br.sh / 9) : 0; k = x + 74;
    poly(g, O, [[k - 14, y + 420], [k - 10, y - 90], [k + 10, y - 90], [k + 14, y + 420]]); poly(g, '#5a3a30', [[k - 12, y + 420], [k - 8, y - 88], [k + 8, y - 88], [k + 12, y + 420]]); poly(g, '#8a5c44', [[k - 12, y + 420], [k - 8, y - 88], [k - 3, y - 88], [k - 5, y + 420]]);
    for (i = 0; i < 4; i++) { w = 62 - i * 13; var yy = y - 34 - i * 30; poly(g, O, [[k - w - 2, yy + 1], [k, yy - 46], [k + w + 2, yy + 1]]); poly(g, '#2a7c5c', [[k - w, yy], [k, yy - 44], [k + w, yy]]); poly(g, '#1c5248', [[k + 6, yy], [k, yy - 44], [k + w, yy]]); poly(g, '#bcd6f8', [[k - w * 0.9, yy - 3], [k, yy - 45], [k + w * 0.8, yy - 3], [k + w * 0.3, yy - 16], [k - w * 0.3, yy - 12]]); poly(g, '#ffffff', [[k - w * 0.85, yy - 5], [k, yy - 45], [k + w * 0.5, yy - 12], [k - w * 0.2, yy - 17]]); }
    poly(g, O, [[k, y - 24], [x - 62, y - 11], [x - 66, y - 5], [x - 60, y + 1], [k, y + 5]]); poly(g, '#8a5c44', [[k, y - 20], [x - 60, y - 8], [x - 60, y - 2], [k, y + 1]]); poly(g, '#5a3a30', [[k, y - 7], [x - 60, y - 4], [x - 60, y - 1], [k, y + 2]]);
    for (i = 0; i < 9; i++) { w = x - 60 + i * 13; var nl = 5 + hash(i, 5) % 5; poly(g, '#1c5248', [[w - 6, y - 4], [w + 7, y - 4], [w + 1, y - 2 + nl]]); poly(g, '#2a7c5c', [[w - 5, y - 6], [w + 5, y - 6], [w - 1, y - 4 + nl]]); }
    for (i = 0; i < 128; i++) { w = 9 + 3 * Math.sin(i * 0.13) + 2 * Math.sin(i * 0.31) - (i < 5 ? 5 - i : 0); yy = y - 10 - i * 0.09; R(g, '#bcd6f8', x - 60 + i, yy - w + 5, 1, w); R(g, '#ffffff', x - 60 + i, yy - w + 5, 1, w * 0.6); }
    S.hung.forEach(function (q) { q.t++; var u = Math.min(1, q.t / 22), X = q.x0 + (q.x1 - q.x0) * u, Y = q.y0 + (y - 14 - q.y0) * u - Math.sin(u * 3.14) * 34; stuckOn(g, X - ox, Y + 4, 4, -1.57 + Math.sin(q.t / 16) * 0.12, q.q, true); });
  }
  function mid(M, g, ox) {
    var S = M.s, B = F.B, x, y; drawSnow(M, g, ox, ox - 4, ox + B.W + 4, 0); F.B.P.s2crawl = !!(S.ride && S.flat);
    S.clod.forEach(function (o) { B.glowDisc(o.x - ox, o.y, 15, 'rgba(255,220,130,.6)', 0.45); drawBall(g, o.x - ox, o.y, o.r, o.a, true, 0); R(g, '#ffe27a', o.x - ox - 1, o.y - 2, 3, 4); });
    var m = S.man; if (m && F.seen(m.x - 60, 120)) { x = Math.round(m.x - ox); y = m.y; var up = m.t < 26 ? Math.round((26 - m.t) * 1.2) : 0; line(g, '#5a3a30', x - 14, y - 52 + up, x - 36, y - 66 + up, 2); line(g, '#5a3a30', x + 14, y - 52 + up, x + 35, y - 60 + up, 2); drawBall(g, x, y - 21 + up, 22, 0.4, true, 0); drawBall(g, x, y - 52 + up, 15, 1.4, true, 0); for (var i = 0; i < 2; i++) disc(g, O, x, y - 55 + i * 9 + up, 1.6);
      if (m.head) { drawBall(g, x, y - 66 - m.head + 3, m.head, 0.2, true, 0); disc(g, O, x + 4, y - 70 - m.head * 0.9, 2.4); disc(g, '#5a90e8', x + 4, y - 70 - m.head * 0.9, 1.4); poly(g, '#f08a3a', [[x + 1, y - 64 - m.head], [x + 13, y - 62 - m.head], [x + 1, y - 60 - m.head]]); if (m.egg) { disc(g, SN[3], x - 1, y - 68 - m.head * 2, 5); disc(g, SN[0], x - 2, y - 69 - m.head * 2, 4); } } else if (m.egg) { disc(g, O, x, y - 71, 6); disc(g, SN[2], x, y - 71, 5); disc(g, SN[0], x - 1, y - 72, 4); disc(g, O, x + 1, y - 72, 1.6); } }
    S.balls.forEach(function (b) { if (!F.seen(b.x - b.r - 30, b.r * 2 + 60)) return; B.glowDisc(Math.round(b.x - ox), Math.round(b.y), b.r * 1.35 + 8, 'rgba(190,220,255,.5)', 0.22); drawBall(g, b.x - ox, b.y, b.r, b.a, F.lit(b.x, b.y + b.r - 4) || S.ride === b, b.sq, b.items); if (S.crack != null && S.ride === b) for (var i = 0; i < S.crack / 8; i++) { var an = i * 1.9; line(g, '#5f82c4', b.x - ox, b.y, b.x - ox + Math.cos(an) * b.r * Math.min(1, (S.crack - i * 8) / 16), b.y + Math.sin(an) * b.r * Math.min(1, (S.crack - i * 8) / 16), 2); } });
    var e = S.egg, Q = M.same; if (e && !(m && m.egg)) { if (e.fly && m) { var u = e.fly / 40; x = e.x0 + (m.x - e.x0) * u; y = e.y0 + (m.y - 71 - e.y0) * u - Math.sin(u * 3.14) * 50; } else { x = Q.x + Q.shx + (Q.face < 0 ? -17 : 17); y = Q.f - 4; } disc(g, O, x - ox, y, 5); disc(g, SN[2], x - ox, y, 4); disc(g, SN[0], x - ox - 1, y - 1, 3); R(g, '#8cb0e6', x - ox + Math.cos(e.a) * 2, y + Math.sin(e.a) * 2, 1, 1); }
  }
  function mitten(g, x, y) { g.drawImage(F.pic('hismitt', 22, 24, function (q) { poly(q, '#6c3ca8', [[4, 6], [8, 1], [14, 1], [17, 6], [17, 18], [4, 18]]); poly(q, '#9c64e0', [[4, 6], [8, 1], [13, 1], [13, 18], [4, 18]]); poly(q, '#9c64e0', [[16, 9], [20, 8], [21, 12], [17, 16]]); R(q, '#c8a0f8', 6, 4, 2, 9); R(q, '#f4ecdc', 3, 17, 15, 6); R(q, '#c8b8a8', 3, 21, 15, 2); for (var i = 0; i < 4; i++) R(q, '#c8b8a8', 5 + i * 4, 17, 1, 5); }), Math.round(x - 12), Math.round(y - 13)); }
  function over(M, g, ox) {
    var S = M.s, B = F.B, P = B.P, X = P.x + 5, Q = M.same, i, x, y; if (P.onGround && !P.rideM && !M.lift) drawSnow(M, g, ox, X - 12, X + 12, 6); if (!S.ride && !M.lift && !B.L.cleared) branchDraw(M, g, ox);
    /* the mitten: small, and purple, and it isn't his */
    if (S.mitt === 2 && S.mt < 190) { var u = Math.min(1, S.mt / 16), v = clamp((S.mt - 160) / 30, 0, 1); x = X - ox + (P.face || 1) * 4; y = P.y - 20 - u * 10 + v * 34; g.globalAlpha = 1 - v * 0.9; B.glowDisc(x, y, 24, 'rgba(200,150,255,.7)', 0.55); g.save(); g.translate(x, y); g.scale(u, u); mitten(g, 0, Math.sin(S.mt / 14) * 1.5); g.restore(); g.globalAlpha = 1; }
    if (S.ride || M.lift || B.L.cleared) { branchDraw(M, g, ox); var bd = S.br.x - X; if (S.ride && bd < 230 && bd > -40) { S.db = S.db || document.getElementById('slamBtn'); if (S.db && S.db.hidden) S.db.hidden = false; } if (S.ride && !M.lift && !S.br.hit && bd < 220 && bd > 84) F.keyTag(g, X - ox, S.ride.y - S.ride.r + 30, 'LIE FLAT', '\u25BC'); else if (S.ride && S.rt < 170 && S.rt > 30 && !M.lift) F.keyTag(g, X - ox, P.y - 24, 'STAY ON', '\u25C0'); else if (S.ride && P.rideM === S.ride.pad && S.oof < 3 && S.ride.items.length && S.ride.items.length < 4 && S.ride.items.some(function (q) { var w = Math.atan2(Math.sin(q.a + S.ride.a), Math.cos(q.a + S.ride.a)); return q.cd <= 0 && w > -2.75 && w < -1.7; })) F.keyTag(g, X - ox, P.y - 24, 'HOP', 'JUMP'); return; }
    var near = null; S.balls.forEach(function (b) { if (!b.stuck && !b.held && Math.abs(b.x - X) < b.r + 22) near = b; }); var m = S.man; if (m && !m.head && !m.hop && near && near.r >= 8 && near.r < 30 && Math.abs(near.x - m.x) < near.r + 52) { F.keyTag(g, near.x - ox, near.y - near.r - 18, 'HEAD!'); return; }
    if (M.idle > 14 || S.wall > 1 && M.idle > 4) { for (i = 0; i < S.firs.length; i++) if (Math.abs(S.firs[i].x - X) < 26 && Math.abs(S.firs[i].y - P.y - P.h) < 8 && S.firs[i].load > 0.9 && !near) { F.keyTag(g, X - ox, P.y - 24, S.firs[i].big ? 'KICK IT' : 'SHAKE'); return; } if (!near && !S.nb && P.onGround && deep(S, X) > 4 && S.mitt && !B.line()) F.keyTag(g, X - ox, P.y - 24, 'ROLL SOME'); }
  }

  KinanLevels.register({
    id: 'lab-w20-5', world: 0, name: 'NEW SNOW', theme: 500, up: 39, song: 'space',
    spawn: { col: 3, row: -26 },
    areas: [{
      id: 'moon', name: 'NEW SNOW', cols: W, heights: h,
      solid: [],
      s2checkpoints: [[32, -26], [86, -14], [131, -17], [FLAT + 8, 12]],
      candles: C, tiles: {}, goldenCandle: { col: LEN + 40, row: 5 },
      moon: {
        cues: CUES, len: LEN, hue: 'mint', stay: [[102, 116]], same: 1, sameRow: -25,
        shelves: [[110, LEDGE, 126, 'plank']],
        finds: [['pots', 6, -26], ['vane', 14, -26], ['birdhouse', 21, -26], ['skylight', 31, -26], ['lights', 73, -10, { cols: 6 }], ['owl', 71, -10, { v: 1 }], ['snowman', 87, -14, { v: 0 }], ['bump', 106, -11, { v: 4 }], ['lights', 121, -17, { cols: 7 }], ['pots', 130, -17],
          ['crate', RIDE + 15, -12], ['snowman', RIDE + 28, -8], ['owl', RIDE + 39, -5, { v: 1, mute: 1 }], ['bucket', RIDE + 71, 2], ['pots', RIDE + 79, 5], ['birdhouse', RIDE + 81, 5], ['dish', RIDE + 86, 5], ['crate', RIDE + 99, 9], ['owl', RIDE + 104, 9, { v: 2, mute: 1 }],
          ['boots', FLAT + 34, 12], ['lights', FLAT + 30, 12, { cols: 7 }]],
        yellow: { col: 85, row: -13, from: 78, to: 142, text: 'Dad says every snowflake is different. How does he KNOW? Did he check?' },
        hints: [[70, 84, 4]]
      },
      talk: talk,
      goal: { col: FLAT + 36, row: 12 }
    }]
  });
})();
