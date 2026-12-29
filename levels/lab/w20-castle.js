/* ============================================================================
   WORLD 20, THE QUIET, THE CASTLE: NINETEEN SMALL PEOPLE, ASLEEP
   Twenty worlds of stomping, and here he tiptoes. (The kit: space/moon-q.js.)
   THE RULE: walking is quiet, snow is quiet, everybody on the rope is soft. Only the bare tin is loud (it glints). Whoever hears a CLONK sits up, and then he lies flat (DOWN)
   until they have dropped off again. That is all that can happen. And the stamp? He starts it, nineteen people open one eye, and he lets it be.
   Whoever he lands on softly goes on glowing: the light of this level is people.
     1 TUM      a belly that goes up and down          2 HIX    has the hiccups: up the wall             3 LULU   hugs his leg: a brake, and a slipper      4 YOLI   rolled up in the rope
     ---- safe
     5 ROLO     rolls, and he on top; under the pans   6 WALDA  walks in her sleep, with a plank         7 TIPS   head first in the snow, and ticklish      8, 9 BIM and BAM   a seesaw. Whee.
     ---- safe
     10 BUBB    a bubble at his nose, up to the stars  11 INKA  creeps along in her sleeping bag         12 ASKA  "Is it time?" Whoever stands is seen
     ---- safe
     13 to 17   NOX, OTTI, WEE, OSK, FIZZ              "I have to pee." "Me too." And all of them walk over him, one after another
     ---- safe
     THE HILL   when it snores nobody hears a thing    18 LEFTY  his boots are on the wrong feet         19 PIM   her hand, and another hand in it
   The golden candle is asleep, too: there is one place, and one moment, where a stamp does no harm.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, R = F.R, O = F.O, H = F.HUES, clamp = F.clamp, hash = F.hash, sin = Math.sin, W = 340, CUES = 264, h = [], c, B;
  for (c = 0; c < W; c++) h.push(null);
  var C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); }, arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - sin(u * 3.14) * up)]); } };
  put([18, 8], [20, 9], [29, 10], [33, 8]); put([40, 8], [40, 6], [41, 4]); put([51, 5], [54, 7], [57, 9]); put([66, 7], [66, 5], [67, 3]);
  arc(80, 4, 90, 4, 0, 4); put([101, 8], [106, 8], [111, 8]); put([120, 5], [124, 4], [128, 2], [130, 1]); put([140, 1], [140, -2], [141, -5], [141, -8]);
  put([151, -8], [154, -8], [157, -8], [160, -8], [163, -8], [166, -10]); put([178, -5], [186, -7], [188, -9]); put([198, -9], [203, -8], [208, -6], [213, -6]); put([222, -5], [225, -5]);
  var N = 'NUMBER ', talk = F.AT(CUES, [
    ['KINAN', 'Stay. You go CLANK.', 1.5],
    ['KINAN', 'So the roof\'s loud. THEY\'RE soft.', 2],
    [N + '3', 'Teddy.', 0.9],
    ['KINAN', 'I\'m not Teddy.', 1.1],
    [N + '3', 'Teddy TALKS.', 1.2],
    [N + '6', 'Excuse me. Wide load.', 1.5],
    [N + '12', 'Is it time?', 1.1],
    ['KINAN', 'Not yet.', 0.9],
    [N + '12', 'Did we find him?', 1.3],
    ['KINAN', '...Maybe. Go back to sleep.', 2],
    [N + '15', 'I have to pee.', 1.2],
    ['KINAN', 'When IT snores, nobody hears a thing.', 2.1],
    ['KINAN', 'The OTHER foot.', 1.1],
    ['KINAN', '"Gently. Like when the baby\'s asleep."', 2],
    ['KINAN', 'No. NO. Not HERE.', 1.4]
  ]);
  var NAMES = ['', 'TUM', 'HIX', 'LULU', 'YOLI', 'ROLO', 'WALDA', 'TIPS', 'BIM', 'BAM', 'BUBB', 'INKA', 'ASKA', 'NOX', 'OTTI', 'WEE', 'OSK', 'FIZZ', 'LEFTY', 'PIM'];
  var MUM = ['Five more minutes.', 'Hm. No.', 'Is it pancakes?', 'Nobody there.', 'Good night, Teddy.', 'I wasn\'t asleep.', 'Mm. Soup.', 'It was the wind.', 'You\'re it.'], WHO = ['Hm?', 'Wha?', 'Who\'s there?', 'Is it snowing?'];
  /* bare tin: [first column, last column] */
  var TIN = [[17, 31], [36, 42], [50, 58], [77, 92], [98, 112], [137, 142], [148, 152], [156, 158], [162, 164], [176, 190], [200, 201], [205, 206], [210, 211]];
  var tin = function (c) { for (var i = 0; i < TIN.length; i++) if (c >= TIN[i][0] && c <= TIN[i][1]) return true; return false; };

  /* ---- THE NINETEEN. As high as his elbow, in snowsuits and orange vests: painted once for every pose ---- */
  var SK = '#5c74d8', SKD = '#4058b0', DK = '#1c2458', VE = '#ff8a2c', VD = '#c85a1c', YE = '#fff6a8';
  var SU = ['#5a90e8', '#4cb884', '#f088b4', '#b078e0', '#58c0c4', '#a4cc50', '#e8dcc8'], HA = ['#f0b040', '#f088b4', '#4cb884', '#e8605a', '#5a90e8', '#f4ecdc', '#b078e0', '#a4cc50'], suit = function (i) { return SU[(i * 3 + 1) % 7]; }, hat = function (i) { return i === 3 ? '#f0b040' : HA[(i * 5 + 3) % 8] === suit(i) ? '#f0b040' : HA[(i * 5 + 3) % 8]; }, dk = function (q) { return F.mix(q, '#2a1c58', 0.42); }, lt = function (q) { return F.mix(q, '#ffffff', 0.45); };
  function head(g, x, y, i, eye, open) {
    var q = hat(i), k; F.oval(g, SKD, x, y + 1, 6, 4); F.oval(g, SK, x, y, 6, 4); R(g, SK, x - 5, y - 3, 10, 3);
    for (k = -1; k < 2; k += 2) { if (eye === 2) { R(g, '#ffffff', x + k * 3 - 1, y - 1, 3, 3); R(g, DK, x + k * 3, y, 1, 2); } else if (eye === 1) { R(g, DK, x + k * 3 - 1, y, 3, 1); R(g, '#ffffff', x + k * 3 - 1, y + 1, 3, 1); } else { R(g, DK, x + k * 3 - 1, y + 1, 3, 1); R(g, DK, x + k * 3 + (k < 0 ? -2 : 2), y, 1, 1); } R(g, '#a4f6ff', x + k * 5 + (k < 0 ? 0 : -1), y + 3, 1, 1); R(g, '#a4f6ff', x + k * 3, y + 3, 1, 1); }
    if (open) R(g, DK, x - 1, y + 3, 2, 2); else R(g, DK, x, y + 3, 1, 1);
    R(g, q, x - 5, y - 7, 10, 4); R(g, q, x - 4, y - 8, 8, 1); R(g, lt(q), x - 4, y - 7, 3, 3); R(g, dk(q), x + 3, y - 7, 2, 4); R(g, '#fff4dc', x - 6, y - 4, 12, 2); R(g, '#c8c0d0', x - 6, y - 3, 12, 1); F.disc(g, '#fff4dc', x, y - 8, 1.6);
  }
  /* a round body with a vest on it: middle, half its size, and where the vest is */
  function body(g, x, y, rx, ry, q, v0, v1) {
    F.oval(g, dk(q), x, y + 1, rx, ry); F.oval(g, q, x, y, rx, ry); F.oval(g, lt(q), x - rx * 0.3, y - ry * 0.55, rx * 0.4, Math.max(1, ry * 0.2));
    for (var k = v0; k <= v1; k++) { var u = (k - x) / rx, a = ry * Math.sqrt(Math.max(0, 1 - u * u)); if (a < 1) continue; R(g, VE, k, y - a, 1, a * 2 + 1); R(g, VD, k, y + a * 0.55, 1, a * 0.5); if (k === Math.round((v0 + v1) / 2)) R(g, YE, k, y - a, 2, a * 2); }
  }
  function boot(g, x, y, d) { R(g, '#b05418', x, y - 4, 4, 5); R(g, '#f08a3c', x, y - 4, 1, 4); R(g, '#b05418', d > 0 ? x : x - 2, y - 1, 6, 2); R(g, '#ffd8a8', x, y - 5, 4, 1); }
  var PW = 48, PH = 34;   /* the floor is at y = 33, the middle at x = 24, and they look to the right */
  var POSE = {
    loaf: function (g, i, b, e) { var q = suit(i); boot(g, 3, 32, -1); boot(g, 7, 32, -1); body(g, 18, 27 - b * 0.5, 12, 5 + b * 0.6, q, 18, 24); head(g, 33, 27, i, e, b > 2); R(g, dk(q), 24, 30, 6, 3); R(g, hat(i), 29, 30, 4, 3); },
    belly: function (g, i, b, e) { var q = suit(i); body(g, 18, 25 - b, 11, 7 + b, q, 13, 23); boot(g, 5, 30, -1); boot(g, 9, 32, -1); head(g, 34, 28, i, e, b > 1); R(g, dk(q), 23, 30, 5, 3); R(g, hat(i), 27, 30, 4, 3); },
    sit: function (g, i, b, e) { var q = suit(i); body(g, 24, 28, 7, 4, q, 20, 28); boot(g, 18, 32, -1); boot(g, 27, 32, 1); R(g, dk(q), 16, 25, 4, 3); R(g, hat(i), 15, 27, 3, 3); R(g, dk(q), 29, 25, 4, 3); R(g, hat(i), 31, 27, 3, 3); head(g, 24, 20, i, e == null ? 1 : e, b > 1); },
    walk: function (g, i, b, e) { var q = suit(i); boot(g, b % 2 ? 19 : 21, 32, 1); boot(g, b % 2 ? 26 : 23, b % 2 ? 31 : 32, 1); body(g, 24, 27, 6, 4, q, 20, 28); R(g, dk(q), 28, 25, 6, 3); R(g, hat(i), 33, 25, 3, 3); head(g, 25, 19 + b % 2, i, e, false); },
    ball: function (g, i, b, e) { var q = suit(i); body(g, 24, 23, 10, 9, q, 14, 20); F.disc(g, dk(q), 27, 23, 7); head(g, 27, 22, i, e, false); boot(g, 26, 32, 1); },
    legs: function (g, i, b) { var q = suit(i), d = b % 2; body(g, 24, 32, 9, 5, q, 17, 31); R(g, q, 17, 20, 5, 11); R(g, lt(q), 17, 20, 1, 11); R(g, q, 26, 20, 5, 11); R(g, lt(q), 26, 20, 1, 11); for (var k = 0; k < 2; k++) { var x = k ? 25 : 16, y = 17 - (k === d ? 1 : 0); R(g, '#b05418', x, y, 8, 5); R(g, '#f08a3c', x, y, 8, 1); R(g, '#ffd8a8', x + 1, y - 1, 6, 1); R(g, '#b05418', k ? x + 5 : x - 2, y, 5, 3); } }
  };
  function zpic(i, pose, b, e) { return F.pic('z' + i + pose + b + (e || 0), PW, PH, function (g) { POSE[pose](g, i, b, e || 0); }); }
  function stamp(g, i, pose, b, e, x, y, d, dark, o) { var im = zpic(i, pose, b, e); if (dark) im = F.night('z' + i + pose + b + (e || 0), im); g.save(); g.translate(Math.round(x), Math.round(y)); if (o && o.r) { g.translate(0, -10); g.rotate(Math.round(o.r * 5) / 5); g.translate(0, 10); } if (d < 0) g.scale(-1, 1); if (o && o.sy) g.scale(2 - o.sy, o.sy); g.drawImage(im, -25, -34); g.restore(); }

  /* somebody small. m: what one can stand on (its top is `up` over the ground) */
  function person(M, i, x, y, pose, o) {
    var q = Object.assign({ i: i, x: x, y: y, d: 1, pose: pose, up: 11, w: 30, off: 0, sit: 0, sq: 0, flop: 0, lit: 0, see: 0, ph: hash(i, 5) % 108, top: 0 }, o); M.s.z[i] = q;
    if (!q.none) q.m = F.pad(M, x - q.w / 2, y - q.up, q.w, function (m) { if (q.move) q.move(q, m); else { m.x = q.x - q.w / 2; m.y = q.y - q.up - breath(q) * 0.8 + (q.sq > 0 ? sin(q.sq / 14 * 3.14) * 4 : 0); } m.w = q.w; m.off = !!q.gone; }, { who: q }); return q;
  }
  var breath = function (q) { return (sin((B.frame + q.ph) / 108 * 6.283) + 1) * 1.6; };
  /* a frying pan on a string: whoever stands bumps into it */
  function pan(M, col, y) { M.s.pans.push({ x: col * T + 8, y: y, sw: 0, v: 0 }); }
  /* somebody goes on glowing */
  function glow(M, q) { if (q.lit) return; q.lit = 1; q.lt = 0; var v = [1, 3, 5].map(function (k) { return parseInt(lt(hat(q.i)).substr(k, 2), 16); }).join(','); F.ring(M, q.x, q.y - 4, { max: 38, v: 1.1, c: v }); F.chime([67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 72][q.i - 1], 0.8); F.say(q.x, q.y - 47, NAMES[q.i], lt(hat(q.i)), 70, 10); }

  /* ---- LOUD, AND WHAT COMES OF IT ---- */
  function clonk(M, x, y, w) {
    var S = M.s, best = null, d = 1e9; if (S.snore > 0 || S.st === 9) { F.say(x, y - 24, '(clonk)', '#8fa4dc', 40, 9); return; }
    S.woken++; S.bad = (S.bad || 0) + 1; F.say(x, y - 26, w || 'CLONK!', '#ffffff', 46, 18); F.tone(196, 0.5, 'square', 0.05, 180); F.tone(523, 0.7, 'triangle', 0.09, 500); F.tone(1310, 0.5, 'sine', 0.05, 1290); B.shake(3); B.haptic(18); S.wave = { x: x, y: y, t: 0 };
    S.z.forEach(function (q) { if (!q || q.sit || q.deep || q.hide || q.i === 19 || B.P.rideM === q.m && q.m) return; var e = Math.abs(q.x - x) + Math.abs(q.y - y) * 0.6; if (e < d) { d = e; best = q; } if (e < 260) q.twitch = 24; });
    if (best && d < 300) wake(M, best); else F.say(x + 150, y - 30, 'Shhh!', '#ffc890', 60);
    if (S.woken === 3 && !M.said[13]) F.soon(13);
  }
  function wake(M, q) { q.sit = 1; if (!M.s.ice || M.s.ice.done !== 1 || M.s.lesson !== 1) lose(M, q); q.calm = 0; q.look = 0; M.s.up.push(q); F.tone(330, 0.18, 'triangle', 0.05, 520); }
  /* a bead of the rope: it's his as long as its owner hasn't been woken. Once it is broken off it stays plain, glow or not */
  function lose(M, q) { if (q.lost || q.i > 18) return; q.lost = 1; q.lostT = 50; F.tone(520, 0.3, 'triangle', 0.05, 200); }
  function calmer(M) {
    var S = M.s, P = B.P; if ((S.up.length || S.z[12].st === 2) && S.flat && (S.t % 54 === 0 || S.t % 54 === 11)) F.tone(S.t % 54 ? 52 : 62, 0.14, 'sine', 0.13, 42); S.up.forEach(function (q) {
      q.sit++; if (q.sit === 36) F.say(q.x, q.y - 30, WHO[(q.i + S.woken) % 4], '#ffe9a8', 50); if (S.flat && Math.abs(P.vx) < 0.8) q.calm++; else { q.calm = Math.max(0, q.calm - 1); q.look++; }
      if (q.calm === 26 && Math.abs(q.x - P.x - 5) < 34) { F.say(P.x + 5, P.y - 8, 'pat. pat.', '#ffd0e0', 44, 10); F.tone(150, 0.08, 'triangle', 0.07, 120); }
      if (q.look === 110) { F.say(q.x, q.y - 32, 'Hm?!', '#ffe9a8', 40); var n = S.z.filter(function (o) { return o && !o.sit && !o.deep && !o.hide && o.i < 19 && o.m !== P.rideM && Math.abs(o.x - P.x) < 200; })[0]; if (n) wake(M, n); } if (q.look > 170 && P.onGround) S.auto = 90;
      if (q.calm > (B.easy ? 44 : 64)) { q.sit = 0; q.flop = 16; F.say(q.x, q.y - 26, MUM[S.mum++ % MUM.length], '#cfe0ff', 80, 10); F.tone(300, 0.3, 'triangle', 0.05, 140); if (S.lesson === 1) { S.lesson = 2; F.soon(1); } }
    }); S.up = S.up.filter(function (q) { return q.sit; });
  }

  /* whoever is loud or falls again and again in the same place: an owl picks him up and sets him down behind it. [from, to, where] */
  var HELP = [[36, 42, 45, 6], [59, 69, 72, 5], [77, 92, 95, 5], [98, 112, 115, 7], [113, 130, 133, 3], [137, 142, 145, -6], [143, 167, 170, -8], [176, 190, 193, -7], [191, 214, 216, -2], [215, 227, 230, -2]];
  function kind(M, X) {
    var S = M.s, P = B.P, z = -1, i; if (!P.onGround || M.lift) return; for (i = 0; i < HELP.length; i++) if (X >= HELP[i][0] && X < HELP[i][1] + 1) z = i; if (z < 0) return; if (z !== S.zone) { S.zone = z; S.bad = 0; }
    if (S.bad >= (B.easy ? 4 : 6) && !S.up.length && S.par.st % 5 === 0) { S.bad = 0; if (S.hug === 1) { S.hug = 2; S.z[3].x = 61.5 * T; S.z[3].y = 192; } F.carry(M, HELP[z][2] * T, HELP[z][3] * T - P.h); F.say(P.x + 5, P.y - 40, 'Shh. Up you go.', '#ffc890', 80, 12); }
  }

  /* ---- WHAT EVERY ONE OF THEM DOES ---- */
  function cast(M) {
    var S = M.s, P = function () { return B.P; }, on = function (q) { return P().rideM === q.m && P().onGround; }, q;
    person(M, 1, 20.5 * T, 192, 'belly', { up: 14, w: 32 });
    q = person(M, 2, 41.3 * T, 192, 'belly', { up: 14, w: 34, deep: 1 }); q.tick = function (q) { var t = S.t % 108, a = on(q) || Math.abs(P().x + 5 - q.x) < 19 && P().y + P().h > q.y - 44 && P().y + P().h < q.y - 8; if (t === 78 && Math.abs(P().x - q.x) < 260) F.tone(240, 0.25, 'triangle', 0.03, 480); q.puff = t > 78 ? t - 78 : 0; if (t === 0) { q.hop = 12; if (Math.abs(P().x - q.x) < 260) { F.tone(700, 0.09, 'square', 0.05, 1500); F.say(q.x + 12, q.y - 24, 'HIC!', '#ffe27a', 34, 14); } if (a) { fling(P(), -9.9); S.hics = (S.hics || 0) + 1; } } if (q.hop > 0) q.hop--; q.off = q.hop > 0 ? sin(q.hop / 12 * 3.14) * 9 : 0; };
    q = person(M, 3, 46.5 * T, 96, 'loaf', { none: 1 }); q.tick = hug;
    q = person(M, 4, 66.5 * T, 150 + 18, 'ball', { up: 18, w: 26, deep: 1 }); q.ty = 150; q.vy = 0; q.r = 0; q.move = function (q, m) { var a = on(q), y0 = q.ty; if (a) q.go = (q.go || 0) + 1; else if (P().rideM !== q.m && q.go) q.go = 0; var to = !a ? 150 : q.go < 46 ? 192 : 64; if (a && q.go === 46) { F.tone(200, 1.1, 'triangle', 0.06, 640); } q.vy = clamp(q.vy + clamp((to - q.ty) * 0.02 - q.vy * 0.16, -0.2, 0.2), -2.4, 2.4); q.ty += q.vy; q.r += (q.ty - y0) / 9; m.x = q.x - 13; m.y = q.ty; q.y = q.ty + 18; };
    q = person(M, 5, 79 * T, 112, 'ball', { up: 18, w: 22 }); q.v = 0; q.r = 0; q.move = roll;
    q = person(M, 6, 101 * T, 192, 'walk', { up: 24, w: 76 }); q.sp = 1; q.move = march;
    q = person(M, 7, 121 * T, 144, 'legs', { up: 18, w: 20, deep: 1 }); q.tick = function (q) { var a = on(q); q.tk = a ? (q.tk || 0) + 1 : 0; if (q.tk === 16) { F.say(q.x, q.y - 34, 'hee', '#ffd0e0', 30, 10); F.tone(900, 0.08, 'triangle', 0.05, 1200); } if (q.tk > 44) { fling(P(), -8); F.say(q.x, q.y - 30, 'HEE HEE!', '#ffd0e0', 50, 14); F.tone(900, 0.1, 'triangle', 0.06, 1300); F.tone(1200, 0.2, 'triangle', 0.05, 1700); q.sq = 14; } };
    /* the seesaw */
    S.see = { x: 126.5 * T, y: 104, a: 0 }; S.see.m = F.pad(M, S.see.x - 54, 104, 108, function (m) { var E = S.see, x = clamp((P().x + 5 - E.x) / 52, -1, 1), up = S.z[8] && (S.z[8].sit || S.z[9].sit), w = P().rideM === m ? x * 5 : 0; if (!up) E.t = (E.t || 0) + 1; var to = sin((E.t || 0) / 216 * 6.283) * 23 + w; E.a += clamp(to - E.a, -1.2, 1.2); m.y = E.y + E.a * x; if (Math.abs(P().x - E.x) < 200 && !up) { if (E.t % 216 === 54) whee(S.z[8], 'Whee.', 660); if (E.t % 216 === 162) whee(S.z[9], '...Whee.', 740); } }, { who: { i: 8, see: 1 } });
    [8, 9].forEach(function (i, k) { var q = person(M, i, 0, 0, 'loaf', { none: 1, d: k ? -1 : 1 }); q.tick = function (q) { var E = S.see, s = k ? 1 : -1; q.x = E.x + s * 40; q.y = E.y + E.a * s * 0.78 - 1; }; q.tick(q); });
    /* the bubble */
    person(M, 10, 139 * T, 80, 'belly', { up: 14, w: 32 }); S.bub = { x: 141 * T, y: 62, r: 2, st: 0, t: 0 }; S.bub.m = F.pad(M, 0, 0, 24, function (m) { bubble(M, S.bub, m); }, { who: { i: 10, bub: 1 }, off: true });
    /* the sleeping bag */
    q = person(M, 11, 150 * T, -80, 'bag', { up: 13, w: 34, deep: 1 }); q.tail = 149 * T; q.len = 30; q.move = creep;
    q = person(M, 12, 170 * T, -128, 'loaf', { d: -1, deep: 1 }); q.tick = time;
    /* the five */
    S.par = { st: 0, t: 0 }; [[13, 177.7, 0], [14, 179.5, 0], [16, 178.6, 1], [15, 181.3, 0], [17, 180.4, 1]].forEach(function (a) { person(M, a[0], a[1] * T, -32 - a[2] * 11, 'loaf', { d: a[0] % 2 ? 1 : -1 }); });
    q = person(M, 18, 218 * T, -32, 'loaf', { d: 1 }); q.move = function (q, m) { var u = q.str || 0; q.w = 30 + u * 84; m.x = q.x - 15; m.y = q.y - q.up + (q.sq > 0 ? sin(q.sq / 14 * 3.14) * 4 : 0); };
    person(M, 19, 240 * T, -32, 'loaf', { none: 1, deep: 1 });
  }
  var whee = function (q, w, f) { F.say(q.x, q.y - 26, w, '#ffe9a8', 50, 11); F.tone(f * 0.7, 0.5, 'triangle', 0.05, f * 1.4); };
  var fling = function (P, v) { P.vy = v; P.onGround = false; P.rideM = null; P.cuttable = false; P.springy = true; P.coyote = 0; P.stretch = 8; B.haptic(12); };
  /* 3: she thinks he is Teddy. She is heavy, and she is soft */
  function hug(q) {
    var S = F.cur().s, P = B.P, X = (P.x + 5) / T, near; if (q.sit || S.hug !== 1) S.ask3 = 0; if (q.sit) return;
    if (!S.hug && X > 45 && X < 60 && P.onGround) { S.hug = 1; glow(F.cur(), q); F.soon(2, 3); F.tone(520, 0.15, 'triangle', 0.06, 390); P.squash = 6; }
    if (S.hug === 1) { q.x += (P.x + 5 - (P.face || 1) * 7 - q.x) * 0.5; q.y = P.y + P.h; q.d = P.face || 1; if (P.vy < -4.6 && !P.springy) P.vy = -4.6; near = Math.abs(X - 61.5) < 2.2 && P.onGround; S.ask3 = near; if (near) S.act = function () { S.hug = 2; S.ask3 = 0; q.x = 61.5 * T; q.y = 192; q.d = 1; q.sq = 14; F.soon(4); F.tone(390, 0.3, 'triangle', 0.07, 780); B.dust(q.x, 190, 6, 'rgba(255,255,255,.9)'); }; }
  }
  /* 5: he runs on the spot, and the ball rolls */
  function roll(q, m) {
    var S = F.cur().s, P = B.P, a = P.rideM === m && P.onGround, x0 = q.x; if (q.sit) { q.v = 0; q.r = 0; m.x = q.x - 11; m.y = q.y - 18; return; } if (a) { if (!S.flat && Math.abs(P.vx) > 0.4) q.v = clamp(q.v + Math.sign(P.vx) * 0.09, -2.1, 2.1); else q.v *= S.flat ? 0.998 : 0.97; } else q.v *= 0.96;
    q.x += q.v; if (q.x < 78.2 * T) { q.x = 78.2 * T; q.v = Math.max(0, q.v); } if (q.x > 92.2 * T) { q.x = 92.2 * T; if (q.v > 0.8) { F.tone(110, 0.2, 'sine', 0.09, 70); B.shake(2); } q.v = Math.min(0, q.v); }
    q.r += (q.x - x0) / 9; m.x = q.x - 11; m.y = q.y - 18; if (a) { P.x += (q.x - 5 - P.x - (q.x - x0)) * 0.35; if (Math.floor(q.r / 1.57) !== Math.floor((q.r - (q.x - x0) / 9) / 1.57)) { F.tone(130 + 40 * (Math.floor(q.r / 1.57) & 3), 0.16, 'triangle', 0.05, 90); } }
  }
  /* 6: she carries a plank from one end to the other. Nobody knows why */
  function march(q, m) {
    var S = F.cur().s, P = B.P; m.x = q.x - 38; m.y = q.y - 24; if (q.sit) return; if (q.turn > 0) { q.turn--; if (q.turn === 14) q.sp = -q.sp; } else { q.x += q.sp * 0.95; q.d = q.sp; if (q.x > 109.6 * T || q.x < 101.4 * T) { q.x = clamp(q.x, 101.4 * T, 109.6 * T); q.turn = 28; } if (Math.abs(P.x - q.x) < 170 && B.frame % 14 === 0) F.tone(B.frame % 28 ? 150 : 130, 0.05, 'triangle', 0.035, 100); }
    m.x = q.x - 38; if (P.rideM === m && !S.wide) { S.wide = 1; F.soon(5); }
  }
  /* the bubble at the tenth one's nose: it waits for him, and then it goes up */
  function bubble(M, U, m) {
    var P = B.P, S = M.s, a = P.rideM === m, q = S.z[10]; U.t++; if (U.st === 0) { U.r = 3 + (12 - 3) * clamp(U.t / 70, 0, 1) + sin(U.t / 17) * (U.t > 70 ? 0.8 : 0); U.x = q.x + 22; U.y = q.y - 8 - U.r; if (q.sit) { U.t = 0; U.r = 0; } if (a) { U.st = 1; U.t = 0; U.v = 0; F.tone(260, 1.6, 'sine', 0.06, 520); } }
    else if (U.st === 1) { U.r = 12.5 + sin(U.t / 13) * 0.7; if (U.t > 10) U.v = Math.min(U.v + 0.02, 1.15); if (U.y > -92) { U.y -= U.v; U.x = q.x + 22 + sin(U.t / 40) * 9 + (1 - (U.y + 92) / 150) * 6; } else { U.y += sin(U.t / 20) * 0.1; U.late = (U.late || 0) + 1; } if (U.t % 34 === 0) F.tone(392 + U.t * 1.3, 0.5, 'sine', 0.03, 400 + U.t * 1.3); if (U.late > 110 || !a && U.t > 12 && (U.gone = (U.gone || 0) + 1) > 40) { U.st = 2; U.t = 0; F.say(U.x, U.y - 12, 'pop', '#dff4ff', 40, 11); F.tone(800, 0.06, 'square', 0.05, 1500); } }
    else { U.r = 0; if (U.t > 30) { U.st = 0; U.t = 0; U.late = U.gone = 0; } }
    m.x = U.x - 12; m.y = U.y - U.r + (a ? 1.5 : 0); m.off = U.st === 2 || U.r < 10;
  }
  /* 11: the front goes on, and then the back comes after it. Only while he stands up on it: whoever lies flat is as still as a log */
  function creep(q, m) {
    var S = F.cur().s, P = B.P, a = P.rideM === m, k, t0 = q.tail; m.w = q.w = q.len + 6; if (a && !q.stop && !S.flat && q.tail < 163.4 * T) { q.k = ((q.k || 0) + 1) % 84; k = q.k; if (k < 40) q.len = 30 + 44 * (0.5 - 0.5 * Math.cos(k / 40 * 3.1416)); else if (k > 42 && k <= 82) { var u = 0.5 - 0.5 * Math.cos((k - 42) / 40 * 3.1416), e = q.tail + q.len; q.len = 74 - 44 * u; q.tail = e - q.len; } if (k === 1) F.tone(180, 0.4, 'triangle', 0.04, 260); if (k === 44) F.tone(260, 0.4, 'triangle', 0.04, 170); }
    q.hump = q.k > 42 ? sin((q.k - 42) / 40 * 3.14) * 7 : 0; q.x = q.tail + q.len / 2; m.x = q.tail - 3; m.y = q.y - 13 - q.hump; m.w = q.w = q.len + 6;
    if (a) { var x = P.x + 5; if (x > m.x + m.w - 8) P.x -= Math.min(2.4, x - (m.x + m.w - 8)); if (x < m.x + 15) P.x += Math.min(2, m.x + 15 - x); if (q.tail !== t0) P.x -= (q.tail - t0) * clamp((x - m.x) / m.w, 0, 1); }
  }
  /* 12: "Is it time?" She sits up and has a look: whoever lies down is only somebody asleep */
  function time(q) {
    var M = F.cur(), S = M.s, P = B.P, Z = S.z[11], at = [153, 158.6], n = q.n || 0; q.t = (q.t || 0) + 1;
    if (!q.st && n < 2 && Z.tail > at[n] * T && P.rideM === Z.m) { q.st = 1; q.t = 0; q.seen = 0; F.say(q.x, q.y - 26, 'Mm...', '#ffe9a8', 40); F.tone(300, 0.4, 'triangle', 0.05, 500); }
    if (q.st === 1 && q.t > (B.easy ? 84 : [56, 46][n])) { q.st = 2; q.t = 0; F.say(q.x - 10, q.y - 36, ['Is it time?', 'Is it time NOW?'][n], '#fff2a8', 80, 14); F.tone(520, 0.2, 'triangle', 0.08, 780); }
    if (q.st === 2) { if (!S.flat) { q.seen++; if (q.seen === 14) { Z.stop = 1; lose(M, q); F.say(q.x - 10, q.y - 34, 'Who\'s THAT?', '#ffb8a0', 60, 14); F.tone(780, 0.2, 'square', 0.03, 400); S.woken++; } if (q.seen > 200 && P.onGround) S.auto = 80; q.ok = 0; } else q.ok = (q.ok || 0) + 1; if (q.t > 70 && (q.ok || 0) > 50) { q.st = 0; q.n = n + 1; q.t = 0; q.flop = 16; Z.stop = 0; F.say(q.x, q.y - 26, ['Hm. Okay.', 'Aww.'][n], '#cfe0ff', 70, 10); if (!n) F.say(P.x + 5, P.y - 16, 'Not yet.', '#fffbe0', 70, 11); F.tone(300, 0.3, 'triangle', 0.05, 140); } }
    q.sit = q.st === 2 ? 1 : 0; q.eye = q.st === 2 ? 2 : 0;
    /* up there with her: the talk */
    if (P.onGround && P.x > 168 * T && P.y < -120 && P.x < 176 * T && !S.ask12) { S.ask12 = 1; S.t12 = 0; F.soon(8, 9); glow(M, q); } if (S.ask12 === 1 && P.x > 177 * T) M.cq = M.cq.filter(function (k) { return k !== 8 && k !== 9; }); if (S.ask12 === 1) { S.t12++; q.sit = 1; q.eye = 1; if (S.t12 > 40 && !M.cq.length && !B.line()) { S.ask12 = 2; q.sit = 0; q.flop = 16; } }
  }
  /* 13 to 17: all of them have to. And he lies in the middle */
  function parade(M) {
    var S = M.s, A = S.par, P = B.P, X = P.x + 5, V = [15, 13, 14, 16, 17].map(function (i) { return S.z[i]; }), DOOR = 189.4 * T, k, q; A.t++; A.ask = 0;
    if (A.st === 0) { if (P.onGround && X > 176.5 * T && X < 191 * T && P.y > -70) { A.in = (A.in || 0) + 1; if (!S.up.length && (A.in > 300 || A.in > 30 && X > 183.4 * T)) { A.st = 1; A.t = 0; } } return; }
    if (A.st === 1) { V.forEach(function (q) { q.deep = 1; }); if (A.t === 1) { V[0].sit = 1; F.soon(10); F.tone(392, 0.3, 'triangle', 0.06, 520); } for (k = 1; k < 5; k++) if (A.t === 80 + k * 20) { V[k].sit = 1; F.say(V[k].x, V[k].y - 30 - k % 2 * 10, 'Me too.', '#ffe9a8', 60, 11); F.tone(330 + k * 60, 0.15, 'triangle', 0.06, 420 + k * 60); } if (A.t > 206) { A.st = 2; A.t = 0; V.sort(function (a, b) { return b.x - a.x; }).forEach(function (q, k) { q.sit = 0; q.gone = 1; q.pose = 'walk'; q.y = -32; q.k = k; q.d = 1; }); A.v = V; } return; }
    if (A.st === 2) {   /* over him, one after the other */
      var wait = false, all = true; A.v.forEach(function (q) { if (!q.hide && P.y > -56 && X > q.x + 2 && X < q.x + 15 && !S.flat && P.onGround) wait = true; }); if (wait) { A.ask = 1; if (++A.w === 6) { F.say(X + 6, P.y - 34, 'Oh. Excuse me.', '#ffe9a8', 60, 11); } if (A.w > 240) S.auto = 60; } else A.w = 0; if (!wait && P.onGround && !S.flat && A.v.some(function (q) { return !q.hide && X > q.x && X - q.x < 90; })) A.ask = 1;
      A.v.forEach(function (q, k) { if (q.hide) return; all = false; if (!wait && (k === 0 || A.v[k - 1].hide || A.v[k - 1].x - q.x > 25)) { q.x += 1.3; q.st = 1; if (q.x > DOOR) { q.hide = 1; A.open = 14; F.tone(300 + k * 70, 0.1, 'triangle', 0.05, 200); } } else q.st = 0; var d = Math.abs(q.x - X); if (S.flat && d < 13 && P.y > -56) { q.off = Math.min(9, (q.off || 0) + 2.2); if (d < 2.2 && !q.over) { q.over = 1; glow(M, q); S.over = (S.over || 0) + 1; F.say(X + (k % 2 ? 12 : -12), P.y - 18 - k * 3, ['tup', 'tup', 'boop', 'tup', 'TUP'][k], '#fff4dc', 40, 11); F.tone([196, 220, 247, 262, 294][k], 0.12, 'triangle', 0.1, 150); P.squash = 6; B.haptic(8); } } else q.off = Math.max(0, (q.off || 0) - 1.4); });
      if (all) { A.st = 3; A.t = 0; F.tone(140, 0.12, 'square', 0.04, 90); }
    }
    if (A.st === 3) { A.wob = A.t > 14 && A.t < 80 ? 1 : 0; if (A.t === 20) F.say(DOOR, -92, 'Move over.', '#ffe9a8', 40, 10); if (A.t === 46) F.say(DOOR, -92, 'YOU move over.', '#ffe9a8', 50, 10); if (A.t === 76) { F.say(DOOR, -92, 'Fsssssh.', '#bfe4ff', 50, 12); F.tone(1400, 0.8, 'sine', 0.03, 300); } if (A.t > 92) { A.st = 4; A.t = 0; A.v.reverse().forEach(function (q, k) { q.out = k * 20; q.to = [[184.7, 0], [186.6, 0], [185.4, 1], [187.1, 1], [186.2, 2]][k]; q.off = 0; q.x = DOOR; q.d = -1; }); } }
    if (A.st === 4) { var done = true; A.v.forEach(function (q, k) { if (q.down) return; done = false; if (A.t < q.out) return; if (q.hide) { q.hide = 0; A.open = 16; } var tx = q.to[0] * T, ty = -32 - q.to[1] * 11; if (q.x > tx) { q.x = Math.max(tx, q.x - 1.9); q.st = 1; q.y += (( q.x < tx + 20 ? ty : -32) - q.y) * 0.16; } else { q.y = ty; q.down = 1; q.pose = 'loaf'; q.d = k % 2 ? 1 : -1; q.gone = 0; q.flop = 16; q.st = 0; F.tone(160 + k * 20, 0.2, 'triangle', 0.07, 90); F.say(q.x, ty - 24, ['fump', 'fump', 'oof', 'fump', 'Aah.'][k], '#cfe0ff', 46, 10); } }); if (done) { A.st = 5; A.v.forEach(function (q) { q.deep = 0; }); } }
    if (A.open > 0) A.open--;
  }
  /* the hill: from the fourth safe place on it snores, and that drowns everything */
  function snore(M) {
    var S = M.s, X = (B.P.x + 5) / T, U = S.hill; S.snore = 0; U.in = 0; if (X < 191 || X > 234 || S.st === 9 || S.up.length && !U.on) return; if (!U.on) { U.on = 1; U.t = 40; F.soon(11); }
    var len = B.easy ? 190 : 150, per = len + 130, t = U.t = (U.t + 1) % per, a = per - len; if (t > a - 56 && t <= a) { U.in = (t - a + 56) / 56; if (t === a - 55) { F.tone(60, 0.9, 'sawtooth', 0.03, 130); F.say(B.P.x + 40, B.P.y - 66, 'Hhhhh...', '#9fb8f0', 56, 14); } }
    if (t > a) { S.snore = per - t; if (t === a + 1 || (t - a) % 50 === 1) { F.tone(74, 0.85, 'sawtooth', 0.075, 44); F.tone(37, 0.8, 'square', 0.04, 30); } if (t % 5 === 0) B.shake(1.2); }
  }

  /* the bar with the keys, on a computer: DOWN is something else in here */
  function bar() { var k = document.getElementsByTagName('kbd'), i, e; for (i = 0; i < k.length; i++) { e = k[i].parentNode; if (/slam, in the air/.test(e.textContent)) { while (e.children.length > 1) e.removeChild(e.firstElementChild); e.lastChild.nodeValue = ' lie flat'; return; } } }
  F.level('20-castle', {
    quiet: true,
    init: function (M) {
      B = F.B; M.s = { z: [], pans: [], up: [], t: 0, st: 0, woken: 0, mum: 0, auto: 0, lesson: 0, hug: 0, eyes: 0, snore: 0, airT: 0, hill: { t: 0 }, top: 0, patT: 0 }; M.lamps = [];
      cast(M); pan(M, 83, 82); pan(M, 88, 82); pan(M, 104, 157); pan(M, 107, 157);
    },
    start: function (M) { var g = B.gold(); if (g) g.y = 9999; },
    pre: function (M) {
      var S = M.s, P = B.P, I = B.input, X = (P.x + 5) / T, Q = M.same, q, i, m = P.rideM, soft, c, r, u; S.t++; S.act = null; if (S.t % 20 === 1) F.music(0); if (S.auto > 0) S.auto--; if (S.eyes > 0) S.eyes--;
      /* the first thing: Same has to stay here */
      if (!S.pat && (Q.stay || X > 12)) { S.pat = 1; if (!Q.stay) F.stay(M); M.canStay = false; F.soon(0); }
      if (S.pat && ++S.patT > 150 && !Q.on) Q.on = { x: 5 * T, y: 160 };   /* (from here on there is no small picture of him at the edge) */
      /* down flat, and tiptoe */
      P.s2crawl = false; if (S.low) { P.y -= S.low; S.low = 0; } if (P.onGround && X > 212) B.pets().forEach(function (c, i) { c.x = Math.min(c.x, P.x - 34 - i * 14); }); if (S.t % 30 === 1) bar(); S.flat = P.onGround && !M.lift && (P.downWas || S.auto > 0) && !P.dead && S.st !== 9; if (S.flat) { P.vx = clamp(P.vx, -0.05, 0.05); if (S.auto > 0) I.jumpBuf = 0; }
      c = Math.floor((P.x + 5) / T); r = Math.floor((P.y + P.h + 3) / T); S.tin = P.onGround && !m && tin(c) && B.solid(c, r); if (P.onGround && (S.tin || m) && !S.flat) P.vx = clamp(P.vx, -1.35, 1.35);
      if (P.onGround && !S.flat && Math.abs(P.vx) > 0.5) { S.stp = (S.stp || 0) + Math.abs(P.vx); if (S.stp > 13) { S.stp = 0; S.nt = ((S.nt || 0) + 1) % 8; if (S.tin || m) { if (S.lesson === 2 && (S.tips = (S.tips || 0) + 1) < 9) F.say(P.x + 5 + (S.tips % 2 ? -7 : 7), P.y - 12, S.tips % 2 ? 'tip' : 'toe', '#a8c0f4', 24, 9); F.tone([330, 262, 330, 262, 349, 330, 262, 294][S.nt], 0.07, 'triangle', 0.045); } else F.tone(120, 0.05, 'sine', 0.03, 80); } }
      /* the stamp: he begins it, and thinks better of it. Only under the big snore it is let through */
      if (P.onGround) S.air = S.airT = 0; else S.airT++; if (P.slam && S.snore <= 0) { P.slam = null; P.slamCd = 9999; if (!S.air && S.airT > 12) { S.air = 1; S.hang = 24; S.eyes = 80; S.no = (S.no || 0) + 1; F.say(P.x + 5, P.y - 20, '!', '#ffe27a', 30, 18); F.tone(1200, 0.05, 'square', 0.03); if (S.no === 1) F.soon(14); } } if (S.hang > 0) { S.hang--; P.vy = Math.min(P.vy, 0.05); P.vx *= 0.8; } if (P.onGround && P.slamCd > 100) P.slamCd = 0;
      /* what he came down on */
      if (!P.onGround && !M.lift) { S.top = S.was ? P.y : Math.min(S.top, P.y); S.was = 0; } else if (P.onGround && !S.was) {
        S.was = 1; var fall = P.y - S.top; q = m && m.who; soft = !!m || !S.tin; if (fall > 3) {
          if (q) { var z = q.see ? null : S.z[q.i]; if (z) { z.sq = 14; glow(M, z); F.tone(170, 0.14, 'triangle', 0.07, 100); if (!q.bub) F.say(P.x + 5, P.y - 12, ['pff', 'fump', 'mf', 'pff'][S.t % 4], '#cfe0ff', 26, 10); } if (q.see) { glow(M, S.z[8]); glow(M, S.z[9]); } }
          else if (S.tin && S.hug === 1) { F.say(P.x + 5, P.y - 14, 'thup', '#ffd0e0', 30, 11); F.tone(150, 0.12, 'triangle', 0.07, 90); }
          else if (S.tin && fall > 22) clonk(M, P.x + 5, P.y + P.h);
          else if (S.tin) { F.say(P.x + 5, P.y - 12, 'tk', '#a8b8e4', 24, 9); F.tone(880, 0.03, 'triangle', 0.03); }
          else F.tone(110, 0.12, 'sine', 0.05, 60);
        }
      }
      /* the pans */
      S.pans.forEach(function (o) { o.v += -o.sw * 0.02; o.v *= 0.985; o.sw += o.v; var y = P.y + (S.flat ? 11 : 0); if (Math.abs(P.x + 5 - o.x) < 11 && y < o.y && P.y + P.h > o.y - 12 && !(o.cd > 0)) { o.cd = 70; o.v += (P.vx > 0 || S.z[5].v > 0 ? 1 : -1) * 0.09; o.sw += 0.02; clonk(M, o.x, o.y + 10, 'PONNNG!'); } if (o.cd > 0) o.cd--; });
      /* the lesson: something falls, and it wasn't him */
      if (!S.lesson && X > 24 && X < 32 && P.onGround) { if (S.woken) S.lesson = 1; else { S.ice = S.ice || { x: P.x + 34, y: 60, v: 0 }; } } if (S.ice && !S.ice.done) { S.ice.v += 0.3; S.ice.y += S.ice.v; if (S.ice.y > 190) { S.ice.done = 1; S.lesson = 1; clonk(M, S.ice.x, 192, 'TINK!'); S.woken = 0; B.dust(S.ice.x, 190, 8, 'rgba(200,235,255,.9)'); } }
      /* everybody */
      S.z.forEach(function (q) { if (q.tick) q.tick(q); if (q.sq > 0) q.sq--; if (q.flop > 0) q.flop--; if (q.twitch > 0) q.twitch--; if (q.lit) q.lt++; }); calmer(M); parade(M); snore(M); kind(M, X);
      /* 18: his boots are on the wrong feet */
      q = S.z[18]; if (!S.boots && Math.abs(P.x + 5 - q.x) < 34 && P.onGround && Math.abs(P.y + P.h - q.y) < 16 && !q.sit) { S.ask18 = 1; S.act = function () { S.boots = 1; S.bt = 0; S.ask18 = 0; F.soon(12); }; } else S.ask18 = 0; if (S.boots === 1) { S.bt++; if (S.bt % 16 === 1 && S.bt < 70) F.tone(400 + S.bt * 3, 0.06, 'triangle', 0.05, 300); q.deep = 1; if (S.bt === 92) { F.say(q.x + 10, q.y - 28, 'Mmmmmmmh.', '#cfe0ff', 90, 12); F.tone(200, 1, 'triangle', 0.08, 420); glow(M, q); } if (S.bt > 92) { q.str = Math.min(1, (S.bt - 92) / 56); q.str = q.str * q.str * (3 - 2 * q.str); } if (S.bt > 150) S.boots = 2; }
      /* KICK is a hand here, never a foot */
      if (I.fireBuf > 0 && (S.pat || !F.beside(M))) { I.fireBuf = 0; if (S.act) S.act(); else S.z.some(function (q) { if (q.sit || q.hide || q.i === 19 || Math.abs(q.x - P.x - 5) > 26 || Math.abs(q.y - P.y - P.h) > 24) return false; q.sq = 14; glow(M, q); F.say(q.x + 8, q.y - 20, ['mm.', 'hm.', '♥'][S.t % 3], '#ffd0e0', 50, 11); F.tone(300 + q.i * 12, 0.16, 'triangle', 0.05, 380 + q.i * 12); return true; }); }   /* (a pat, and nobody wakes from a pat) */
      if (S.gold && !S.gold.got) { S.gt++; S.gold.x = 208 * T + 2; S.gold.y = -9 * T + 4 + sin(S.gt / 16) * 2; }
      if (!S.feet && X > 229 && P.onGround) { S.feet = 1; F.say(P.x + 5, P.y - 24, S.z.some(function (q) { return q && q.lost; }) ? 'Forty feet. Phew.' : 'Forty feet, and not ONE sat up!', '#fffbe0', 110, 12); }
      /* the end of the rope */
      if (S.st === 0 && X > 236.2 && P.onGround) { S.st = 9; S.et = 0; S.ex = P.x; } if (X > 229 && S.st === 0) P.vx = clamp(P.vx, -1, 0.7);
      if (S.st === 9) { S.et++; P.x = S.ex; P.vx = 0; P.face = 1; I.jumpBuf = 0; if (S.et === 1) glow(M, S.z[19]); if (S.et === 200) document.documentElement.classList.add('spfilm'); if (S.et === 150) { F.tone(196, 1.2, 'sine', 0.06, 196); F.tone(233, 1.2, 'sine', 0.04, 233); } if (S.et === 560 && B.L.goal) { u = B.SFX.win; B.SFX.win = function () { B.SFX.win = u; }; B.L.goal.x = 0; B.L.goal.tx = 0; } }
      /* the lamps: everybody a small one */
      var L = M.lamps; L.length = 0; if (S.st !== 9) L.push({ x: P.x + 5, y: P.y + 8, r: 84, a: 0.6 }); var dim = S.st === 9 ? clamp(1 - S.et / 90, 0.12, 1) : 1; S.z.forEach(function (q) { if (q.hide || !F.seen(q.x - 60, 120)) return; if (q.i === 19) { L.push({ x: q.x + 8 + (S.st === 9 ? clamp((S.et - 60) / 100, 0, 1) * 22 : 0), y: q.y - 6, r: S.st === 9 ? 44 : 34, a: 0.95 }); return; } var y = q.y - 8 - (q.off || 0); L.push({ x: q.x, y: y, r: (q.sit ? 84 : 69) + sin((B.frame + q.ph) / 108 * 6.28) * 4, a: 0.95 * dim }); if (q.w > 60) L.push({ x: q.x + q.w * 0.4, y: y, r: 62, a: 0.9 }); });
      if (F.seen(S.see.x - 60, 120)) L.push({ x: S.see.x, y: S.see.y, r: 50, a: 0.7 }); if (S.bub.r > 4 && F.seen(S.bub.x - 40, 80)) L.push({ x: S.bub.x, y: S.bub.y, r: 40, a: 0.8 }); if (S.hug < 2 && F.seen(61 * T, 40)) L.push({ x: 61.5 * T, y: 186, r: 34, a: 0.8 }); if (F.seen(184 * T, 120)) L.push({ x: 189.4 * T, y: -52, r: S.par.st === 3 ? 60 : 44, a: 0.85 }); S.pans.forEach(function (o) { if (F.seen(o.x - 30, 60)) L.push({ x: o.x, y: o.y - 4, r: 26, a: 0.7 }); });
      /* nineteen different snores, and together they are the walking song, very slowly */
      if (S.st !== 9) S.z.forEach(function (q) { if (q.sit || q.hide || q.pose === 'walk' || q.i === 19) return; var t = (S.t + q.ph) % 108, d = Math.abs(q.x - P.x) + Math.abs(q.y - P.y); if (d > 150 || t !== 20 && t !== 66) return; var v = 0.028 * (1 - d / 160), n = [67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 67][q.i - 1]; if (t === 20) F.tone(70 + q.i * 5, 0.4, 'sawtooth', v * 0.7, 90 + q.i * 5); else { var f = 440 * Math.pow(2, (n + 12 - 69) / 12); F.tone(f, 0.45, 'sine', v, f * 0.92); } });
    },
    fell: function (M) { M.s.bad = (M.s.bad || 0) + 1; },
    stay: function () { }, come: function () { return true; },
    again: function (M) { var S = M.s, Q = M.same; if (S.pat && Q) { Q.stay = 1; Q.x = 5 * T; Q.f = 160; Q.q = []; S.patT = 200; } S.was = 1; S.top = B.P.y; },
    slam: function (M, x, y) {
      var S = M.s, g; F.ring(M, x, y, { max: 13 * T, v: 5.4 }); F.tone(98, 0.5, 'sine', 0.16, 49); F.tone(392, 0.9, 'triangle', 0.05, 784); B.freeze(5);
      if (!S.gold && x > 191 * T && (g = B.gold())) { S.gold = g; S.gt = 0; F.tone(660, 0.5, 'triangle', 0.09, 1320); F.tone(1320, 0.7, 'sine', 0.06, 1980); F.say(208.4 * T, -11 * T, 'Hm? Oh!', '#ffe27a', 70, 12); B.confetti(); } return true;
    },
    lead: function (M) { var S = M.s; return S.ask12 === 1 && S.t12 > 150 ? -110 : S.st === 9 ? 46 : 0; },
    /* bare tin: ribbed, blue, and it shines */
    tile: function (M, g, t, tx, ty, sx, sy, dark) {
      if (t !== 1 || !tin(tx) || B.tileAt(tx, ty - 1) === 1) return false; var l = !tin(tx - 1) || B.tileAt(tx - 1, ty) !== 1 || B.tileAt(tx - 1, ty - 1) === 1, r = !tin(tx + 1) || B.tileAt(tx + 1, ty) !== 1 || B.tileAt(tx + 1, ty - 1) === 1, k;
      R(g, '#4a5a94', sx, sy, T, T); R(g, '#8fa8e8', sx, sy, T, 9); R(g, '#e8f4ff', sx, sy, T, 1); R(g, '#b8ccf8', sx, sy + 1, T, 2); for (k = 0; k < 4; k++) { R(g, '#5f76bc', sx + k * 4 + 3, sy + 1, 1, 9); R(g, '#d4e4ff', sx + k * 4, sy + 1, 1, 7); } R(g, '#33407a', sx, sy + 9, T, 2); R(g, '#6f86c8', sx, sy + 11, T, 5); if (tx % 2) { R(g, '#ffffff', sx + 7, sy + 5, 2, 2); R(g, '#33407a', sx + 7, sy + 7, 2, 1); } if (l) R(g, '#e8f4ff', sx, sy, 2, 10); if (r) R(g, '#33407a', sx + 14, sy, 2, 10); return true;
    },
    back: function (M, g, ox, dark) { hillDraw(M, g, ox, dark); },
    front: function (M, g, ox, dark) { front(M, g, ox, dark); },
    mid: function (M, g, ox) { mid(M, g, ox); },
    over: function (M, g, ox) { over(M, g, ox); },
    look: function (M) { var S = M.s; return { s: { flat: S.flat, on: B.P.rideM && B.P.rideM.who ? B.P.rideM.who.i : 0, tin: S.tin, up: S.up.map(function (q) { return q.i; }), hug: S.hug, woken: S.woken, snore: S.snore, ht: S.hill.t, par: S.par.st, bub: S.bub.st, by: Math.round(S.bub.y), ask12: S.ask12, st12: S.z[12].st, boots: S.boots, st: S.st, et: S.et, lit: S.z.filter(function (q) { return q.lit; }).length, a: +S.see.a.toFixed(1), x5: Math.round(S.z[5].x), x6: Math.round(S.z[6].x), sp6: S.z[6].sp, turn: S.z[6].turn, tail: Math.round(S.z[11].tail), len: Math.round(S.z[11].len), y4: Math.round(S.z[4].ty), over: S.over, gold: S.gold ? [S.gold.x, S.gold.y] : 0, pt: S.t % 108, bt: S.bt, ask: S.par.ask, act: !!S.act } }; }
  });

  /* ---- DRAWING ---- */
  /* their teacher, from behind: a hill in an orange vest */
  function hillDraw(M, g, ox, dark) {
    var S = M.s, p = 0.34, x = Math.round(205 * T - ox) * p + B.W * 0.5, U = S.hill, cy = B.camY, w = 520, t = B.frame, br = 0.5 + 0.5 * sin(t / 110), k, y; if (x + w < 0 || x - w > B.W) return;
    var im = F.pic('hill' + (dark ? 1 : 0), 640, 270, function (q) {
      /* her toque has slid off to the right (it's the one from the roof before this) */
      F.cast.on(q, 432, 92, 1.1, function (p) { p.turn(0.95); F.cast.toque(p, 78, 62, 0); }); if (dark) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(11,16,40,.86)'; q.fillRect(0, 0, 640, 270); q.globalCompositeOperation = 'source-over'; }
      var y, a, b, i, sk = dark ? '#0b1230' : '#4058b0', sh = dark ? '#090f28' : '#293c84', ve = dark ? '#2a1a24' : '#f58a30', st = dark ? '#4a4632' : '#fff0a0', ed = dark ? '#33457c' : '#8ca0f0';
      for (y = 0; y < 270; y++) { a = 250 * Math.sqrt(1 - Math.pow(1 - Math.min(1, (y + 0.4) / 250), 2)); b = clamp((y - 84) / 26, 0, 1); R(q, sk, 260 - a, y, a * 2, 1); R(q, sh, 260 + a * 0.35, y, a * 0.65, 1); R(q, ed, 260 - a, y, 3 - (y > 60 ? 1 : 0), 1); if (y < 26) { i = 250 * Math.sqrt(1 - Math.pow(1 - Math.max(0, y - 1.6) / 250, 2)); R(q, ed, 260 - a, y, a - i, 1); if (y < 9) R(q, ed, 260 + i, y, a - i, 1); } if (b > 0) { R(q, ve, 260 - a * 0.97, y, a * 1.72, 1); if (y > 104 && y < 116 || y > 206 && y < 218) R(q, st, 260 - a * 0.97, y, a * 1.72, 1); } }
      for (i = 0; i < 26; i++) R(q, dark ? '#58b8d8' : '#c4f8ff', 150 + hash(i, 3) % 220, 10 + hash(i, 7) % 66, i % 3 ? 2 : 3, i % 3 ? 2 : 3); F.text(q, 'SMALL HANDS', 232, 144, dark ? '#5a5040' : '#fff6d0', 40, false); F.text(q, 'ON BOARD', 232, 180, dark ? '#5a5040' : '#fff6d0', 40, false);
    }, true), up = (U.in || 0) * 26 + br * 9 - (S.snore > 0 ? sin((150 - S.snore) / 8) * 1.5 - 14 * clamp(S.snore / 140, 0, 1) : 0), H0 = 270 + up, W0 = w + up * 0.7; g.drawImage(im, Math.round(x - W0 / 2), Math.round(cy + 78 - up - cy * 0.05), Math.round(W0 * 640 / 520), Math.round(H0)); if (B.H > 300 || B.VT > 0) { y = Math.round(cy + 78 - up - cy * 0.05 + H0) - 1; R(g, dark ? '#2a1a24' : '#f07c28', x - 243 * W0 / 520, y, 430 * W0 / 520, 500); }
    if (S.snore > 0 && dark) for (k = 0; k < 4; k++) { var u = ((t * 1.6 + k * 34) % 136) / 136; g.globalAlpha = (1 - u) * 0.9; F.text(g, k % 2 ? 'ZZZ' : 'HHHNNK', x - 60 - u * 120 + sin(u * 9 + k) * 8, cy + 96 - u * 90, '#7f98e0', 14 + Math.round(u * 14), false); g.globalAlpha = 1; }
  }
  function rope(M, g, ox, dark) {
    var S = M.s, P = [], k, i, z = S.z, at = function (q, dx) { P.push([q.x + (dx == null ? q.d * 6 : dx), q.y - 2 - (q.off || 0)]); }, xy = function (c, r) { P.push([c * T, r * T - 2]); };
    xy(14, 10); xy(17, 10); at(z[1]); xy(31.8, 12); xy(32, 10); xy(36, 10); at(z[2]); xy(43, 6); xy(50, 6); xy(53, 7); xy(56, 9); xy(59, 11); at(z[3]); xy(64, 12); P.push([z[4].x, z[4].y - 9]); P.push([66.5 * T, 10]); xy(70, 5); xy(77, 5); at(z[5], 0); xy(93, 5); xy(98, 5); P.push([z[6].x, z[6].y - 8]); xy(113, 7); xy(118, 7); P.push([z[7].x - 6, 142]); at(z[8]); at(z[9]); xy(131, 3); xy(137, 3); at(z[10]); xy(143, -6); xy(148, -6); P.push([z[11].tail + z[11].len, -82]); xy(168, -8); at(z[12]); xy(176, -8); [13, 14, 16, 15, 17].forEach(function (i) { if (!z[i].hide) at(z[i]); }); if (S.par.st === 3) xy(189.4, -4); xy(191, -7); xy(197, -7); xy(200, -5); xy(202, -5); xy(205, -3); xy(207, -3); xy(210, -4); xy(212, -4); xy(215, -2); at(z[18], (z[18].str || 0) * 80 + 10); xy(228, -2); at(z[19], -8); P.sort(function (a, b) { return a[0] - b[0]; });
    for (i = 0; i + 1 < P.length; i++) { var a = P[i], b = P[i + 1], x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]); if (!F.seen(x0, x1 - x0)) continue; var n = Math.max(2, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 2)), len = Math.abs(b[0] - a[0]), sg = len > 30 ? Math.min(3 + len * 0.05, 9) : 1; for (k = 0; k < n; k++) { var u = k / n, x = a[0] + (b[0] - a[0]) * u - ox, y = a[1] + (b[1] - a[1]) * u + sin(u * 3.14) * sg; var c0 = Math.floor((x + ox) / T), r = Math.floor((y + 2) / T); if (B.solid(c0, r)) y = Math.min(y, r * T - 2); R(g, dark ? '#3c3652' : '#5a3a3c', x, y - 1, 2, 4); R(g, dark ? '#5a5070' : (k >> 1) % 2 ? '#fff0c0' : '#e8b870', x, y, 2, 2); } }
  }
  function draw(M, g, q, ox, dark) {
    var S = M.s, x = q.x - ox, y = q.y - (q.off || 0), b = Math.round(breath(q)), e = q.eye || (S.eyes > 0 && (S.eyes + q.i * 3) % 9 > 0 ? 2 : 0), sh = q.twitch > 0 ? sin(q.twitch * 2) * 1.2 : 0, sy = q.sq > 0 ? 1 - sin(q.sq / 14 * 3.14) * 0.22 : 1; if (q.hide || !F.seen(q.x - 50, 160)) return;
    if (q.pose === 'bag') { bag(g, q, ox, dark, S.eyes > 0 ? 2 : 0); return; }
    if (q.sit) { stamp(g, q.i, 'sit', q.sit % 60 < 30 ? 0 : 2, q.eye || (q.look > 90 ? 2 : 1), x + sin(q.sit / 14) * 1.2, y, q.i === 12 ? -1 : B.P.x > q.x ? 1 : -1, dark, { sy: q.sit < 8 ? 0.7 + q.sit * 0.04 : 1 }); return; }
    if (q.flop > 0) sy = 1 - sin(q.flop / 16 * 3.14) * 0.3;
    if (q.i === 18 && q.str > 0) { long(g, q, ox, dark); return; }
    if (q.pose === 'walk') { stamp(g, q.i, 'walk', q.st || q.i === 6 && !(q.turn > 0) ? (B.frame >> 3) % 2 : 0, e, x, y, q.d, dark); return; }
    if (q.pose === 'ball') { stamp(g, q.i, 'ball', 0, e, x, y, 1, dark, { r: q.r, sy: sy }); if (q.i === 4 && !dark) for (var k = -1; k < 2; k++) R(g, k ? '#c89858' : '#fff0c0', x - 9 + Math.abs(k), y - 10 + k * 4 + sin(q.r) * 2, 18 - Math.abs(k) * 2, 2); return; }
    if (q.pose === 'legs') { stamp(g, q.i, 'legs', q.tk > 8 ? (B.frame >> 2) % 2 : (B.frame >> 5) % 2, 0, x + (q.tk > 16 ? sin(q.tk * 1.3) : 0), y + 1, 1, dark, { sy: sy }); if (!dark) { F.oval(g, F.SNOW[2], x, y, 15, 4); F.oval(g, F.SNOW[0], x - 1, y - 1, 13, 3); } return; }
    stamp(g, q.i, q.pose, q.pose === 'belly' && q.puff > 0 ? 3 : b, e, x + sh, y, q.d, dark, { sy: sy });
    if (q.i === 18 && !dark && S.boots !== 2) { var u = S.boots === 1 ? clamp(S.bt / 80, 0, 1) : 0, bx = x - 20; for (var n = 0; n < 2; n++) { var v = n ? 1 - u : u; bootBig(g, bx + (n ? 9 : 0) + (u && u < 1 ? (n ? -1 : 1) * 9 * u : u ? (n ? -9 : 9) : 0), y - (u && u < 1 ? sin(u * 3.14) * (n ? 16 : 24) : 0), (n ? -1 : 1) * (u < 1 ? 1 : -1) * -1, n ? '#e8605a' : '#58c0c4'); } }
  }
  function bootBig(g, x, y, d, c) { R(g, O, x - 1, y - 8, 7, 9); R(g, O, d > 0 ? x - 1 : x - 4, y - 4, 10, 5); R(g, c, x, y - 7, 5, 7); R(g, c, d > 0 ? x : x - 3, y - 3, 8, 3); R(g, '#fff4dc', x, y - 7, 5, 1); }
  /* the one who stretches */
  function long(g, q, ox, dark) { var x = q.x - 15 - ox, w = q.w, s = suit(q.i), y = q.y, k, a; head0(g, q, x + w - 6, y - 7, dark); for (k = 6; k < w - 12; k++) { a = 5 + sin(k * 0.35) * 0.6 - (k < 9 ? 2 : 0); R(g, O, x + k, y - 2 * a - 1, 1, 2 * a + 2); R(g, dark ? '#080c1e' : k % 6 === 0 ? dk(s) : s, x + k, y - 2 * a, 1, 2 * a); if (!dark) { R(g, lt(s), x + k, y - 2 * a, 1, 1); R(g, dk(s), x + k, y - 3, 1, 3); if (k > w - 32 && k < w - 18) R(g, k === Math.round(w - 25) ? YE : VE, x + k, y - 2 * a, 1, 2 * a); } } if (!dark) { bootBig(g, x + 1, y - 2, -1, '#58c0c4'); bootBig(g, x + 7, y, -1, '#e8605a'); } }
  function head0(g, q, x, y, dark) { var id = 'zh' + q.i, im = F.pic(id, 18, 20, function (z) { head(z, 9, 14, q.i, 0, true); }); if (dark) im = F.night(id, im); g.drawImage(im, Math.round(x - 10), Math.round(y - 15)); }
  /* the sleeping bag */
  function bag(g, q, ox, dark, e) { var x = q.tail - ox, w = q.len, k, y, a, u, s = suit(q.i); for (k = 0; k < w; k++) { u = k / w; a = 9 + (q.hump || 0) * sin(u * 3.14) - (u < 0.1 ? (0.1 - u) * 40 : 0); y = q.y - (q.hump || 0) * sin(u * 3.14) * 0.35; R(g, O, x + k, y - a - 2, 1, a + 3); R(g, dark ? '#080c1e' : Math.floor(u * 6) % 2 ? s : lt(s), x + k, y - a - 1, 1, a); if (!dark) { R(g, '#ffffff', x + k, y - a - 1, 1, 1); R(g, dk(s), x + k, y - 3, 1, 2); if (Math.abs(u - 0.72) < 0.09) R(g, Math.abs(u - 0.72) < 0.025 ? YE : VE, x + k, y - a - 1, 1, a); } } head0(g, q, x + w + 1, q.y - 6, dark); }
  function front(M, g, ox, dark) {
    var S = M.s, x, y, i, k, E = S.see, z = S.z, t = B.frame;
    /* tin that nobody has painted yet: it glints, and that is how one knows it */
    if (dark) TIN.forEach(function (q) { if (!F.seen(q[0] * T, (q[1] - q[0] + 1) * T)) return; for (var c = q[0]; c <= q[1]; c++) { var y = S['r' + c]; if (y == null) { for (var r = -20; r < 15 && B.tileAt(c, r) !== 1; r++); y = S['r' + c] = r * T; } R(g, '#050918', c * T - ox, y - 3, T, 3); R(g, '#4c66ac', c * T - ox, y, T, 1); R(g, '#1c2a58', c * T - ox, y + 1, T, 8); for (var k = 0; k < 4; k++) R(g, '#31468a', c * T + k * 4 - ox, y + 1, 1, 7); } var gl = (t * 1.5) % 340 - 40 + q[0] * T; for (k = 0; k < 12; k++) { var X = gl + k; if (X > q[0] * T && X < (q[1] + 1) * T) { var y2 = S['r' + Math.floor(X / T)]; R(g, k > 3 && k < 8 ? '#e8f4ff' : '#8fb0f0', X - ox, y2, 1, 1); R(g, '#6f8cd8', X - ox - 3, y2 + 2, 1, 5); } } });
    /* the arm that the fourth one hangs from */
    if (F.seen(62 * T, 9 * T)) { R(g, dark ? '#141e44' : '#6c5a7c', 71 * T - ox, 4, 4, 78); R(g, dark ? '#24346a' : '#b0a0cc', 71 * T - ox, 4, 1, 78); R(g, dark ? '#141e44' : '#6c5a7c', 66 * T - ox, 4, 5 * T, 4); R(g, dark ? '#2a3b74' : '#c4b4e0', 66 * T - ox, 4, 5 * T, 1); F.line(g, dark ? '#141e44' : '#6c5a7c', 71 * T - ox, 26, 69 * T - ox, 8, 2); }
    /* the pillow */
    if (F.seen(60 * T, 50)) { x = 61.5 * T - ox + (S.hug === 2 ? 14 : 0); y = 192; if (!dark) { F.oval(g, O, x, y - 5, 12, 6); F.oval(g, '#d8c4f0', x, y - 5, 11, 5); F.oval(g, '#fbf0ff', x - 1, y - 6, 9, 3); R(g, '#f088b4', x - 8, y - 5, 2, 2); R(g, '#f088b4', x + 5, y - 4, 2, 2); } }
    /* the pans, on their line */
    [[81, 90, 34, 82], [102, 109, 104, 157]].forEach(function (q) { if (!F.seen(q[0] * T, (q[1] - q[0]) * T)) return; for (i = q[0] * T; i < q[1] * T; i += 2) R(g, dark ? '#2a3b74' : '#c4d0ec', i - ox, q[2] + sin((i / T - q[0]) / (q[1] - q[0]) * 3.14) * 5, 2, 1); [q[0], q[1]].forEach(function (c) { R(g, dark ? '#141e44' : '#6c5a7c', c * T - ox, q[2] - 4, 3, 30 + (q[2] > 90 ? 60 : 52)); R(g, dark ? '#24346a' : '#b0a0cc', c * T - ox, q[2] - 4, 1, 30 + (q[2] > 90 ? 60 : 52)); }); });
    S.pans.forEach(function (o) { if (!F.seen(o.x - 30, 60)) return; var y0 = o.y < 100 ? 38 : 108; g.save(); g.translate(Math.round(o.x - ox), y0); g.rotate(o.sw); R(g, dark ? '#24346a' : '#c4d0ec', 0, 0, 1, o.y - y0 - 20); R(g, O, -2, o.y - y0 - 21, 5, 9); R(g, dark ? '#141e44' : '#8a5a3c', -1, o.y - y0 - 20, 3, 8); F.disc(g, O, 0, o.y - y0 - 7, 8); F.disc(g, dark ? '#101a3c' : '#7484b0', 0, o.y - y0 - 7, 7); F.disc(g, dark ? '#1a2650' : '#38446c', 0, o.y - y0 - 7, 5); R(g, dark ? '#5068b0' : '#e8f0fe', -4, o.y - y0 - 11, 3, 1); R(g, dark ? '#5068b0' : '#e8f0fe', -5, o.y - y0 - 10, 1, 3); g.restore(); });
    /* the seesaw */
    if (F.seen(E.x - 70, 140)) { x = E.x - ox; R(g, dark ? '#101a3c' : '#8a3338', x - 3, E.y + 8, 7, 420); R(g, dark ? '#24346a' : '#d8644c', x - 3, E.y + 8, 2, 420); F.poly(g, dark ? '#141e44' : '#c8543f', [[x - 10, E.y + 18], [x, E.y + 2], [x + 10, E.y + 18]]); for (i = -54; i < 54; i += 2) { y = E.y + E.a * i / 52; R(g, O, x + i, y - 1, 2, 8); R(g, dark ? '#141e44' : (i >> 3) % 5 ? '#c88a54' : '#a86c40', x + i, y, 2, 6); R(g, dark ? '#2a3b74' : '#ffd49c', x + i, y, 2, 1); } }
    /* the little house on the roof */
    if (F.seen(187 * T, 80)) { var A = S.par, wb = A.wob ? sin(t * 0.9) * 1.6 : 0; x = Math.round(188.3 * T - ox + wb); y = -32; R(g, O, x - 1, y - 39, 30, 39); for (i = 0; i < 28; i += 4) { R(g, dark ? '#0c1430' : '#b07444', x + i, y - 38, 4, 38); R(g, dark ? '#16204a' : '#d89c68', x + i, y - 38, 1, 38); } R(g, dark ? '#050918' : '#5a3a34', x + 6, y - 31, 17, 31); if (A.open > 0) R(g, dark ? '#3a3040' : '#ffe9a0', x + 7, y - 30, 15, 30); else { R(g, dark ? '#101a3c' : '#c8864c', x + 7, y - 30, 15, 30); R(g, dark ? '#24346a' : '#f0b87c', x + 7, y - 30, 1, 30); R(g, O, x + 19, y - 15, 2, 2); } F.disc(g, dark ? '#5a4a30' : A.st === 3 ? '#fff6a8' : '#ffcf6c', x + 14, y - 23, 3); F.disc(g, dark ? '#101a3c' : A.open > 0 ? '#ffe9a0' : '#c8864c', x + 16, y - 24, 3); F.poly(g, dark ? '#1a2650' : F.SNOW[1], [[x - 5, y - 37], [x + 14, y - 49], [x + 33, y - 37], [x + 33, y - 33], [x - 5, y - 33]]); if (!dark) F.poly(g, F.SNOW[0], [[x - 5, y - 37], [x + 14, y - 49], [x + 20, y - 45], [x + 2, y - 36]]); }
    /* a candle that is asleep, too */
    if (!S.gold && F.seen(208 * T, 16)) { x = 208 * T + 2 - ox; y = -9 * T + 4; R(g, '#2c3b6e', x + 3, y + 1, 6, 11); R(g, '#4a5c98', x + 3, y + 1, 1, 11); R(g, '#e8605a', x + 2, y - 1, 8, 3); R(g, '#fff4dc', x + 5, y - 4, 2, 2); var zu = t % 120 / 120; if (S.par.st === 5) { g.globalAlpha = 1 - zu; F.text(g, 'z', x + 14 + zu * 8, y - 6 - zu * 16, '#ffe27a', 9, false); g.globalAlpha = 1; } }
    rope(M, g, ox, dark); [11, 12, 1, 2, 10, 13, 14, 16, 15, 17, 18, 8, 9, 7, 5, 4, 6, 19].forEach(function (i) { if (i === 19) return; draw(M, g, z[i], ox, dark); }); if (S.hug !== 1) draw(M, g, z[3], ox, dark);
    /* her plank */
    if (F.seen(z[6].x - 50, 100)) { var tu = z[6].turn > 0 ? Math.abs(Math.cos(z[6].turn / 28 * 3.14)) : 1, w = Math.max(8, 38 * tu); x = z[6].x - ox; y = z[6].y - 24; R(g, O, x - w - 1, y - 1, w * 2 + 2, 7); R(g, dark ? '#141e44' : '#c88a54', x - w, y, w * 2, 5); R(g, dark ? '#2a3b74' : '#ffd49c', x - w, y, w * 2, 1); if (!dark) { for (i = -3; i < 4; i++) R(g, '#a86c40', x + i * w / 4, y + 1, 1, 4); R(g, '#e8605a', x + w - 6, y + 1, 5, 4); R(g, '#e8605a', x - w + 1, y + 1, 5, 4); } }
    /* 19, and the hand */
    if (F.seen(z[19].x - 40, 160)) { x = z[19].x - ox; y = z[19].y; stamp(g, 19, 'loaf', Math.round(breath(z[19])), 0, x, y, 1, dark); if (!dark) { R(g, O, x + 5, y - 13, 15, 8); R(g, hat(19), x + 5, y - 17, 14, 8); R(g, lt(hat(19)), x + 6, y - 17, 3, 7); R(g, '#fff4dc', x + 3, y - 9, 18, 3); F.disc(g, '#fff4dc', x + 14, y - 19, 3); }
      hand(g, S, x + 17, y, dark); }
  }
  /* her mitten, and in it a hand with no mitten on. It is purple */
  function hand(g, S, x, y, dark) {
    var sq = S.st === 9 && S.et > 200 && S.et < 262 ? Math.max(0, sin((S.et - 200) / 10)) : 0, k, a; if (dark) { R(g, '#150f34', x + 14, y - 6, 16, 4); return; }
    R(g, 'rgba(40,60,140,.45)', x, y - 1, 34, 2);
    for (k = 28; k > 0; k--) { a = clamp((28 - k) / 15, 0, 1); g.globalAlpha = a; R(g, O, x + 21 + k, y - 10 - k * 0.14, 1, 9); R(g, '#7c3fc0', x + 21 + k, y - 9 - k * 0.14, 1, 7); R(g, '#a864ea', x + 21 + k, y - 9 - k * 0.14, 1, 5); R(g, '#dcb4ff', x + 21 + k, y - 9 - k * 0.14, 1, 1); } g.globalAlpha = 1;
    R(g, O, x - 2, y - 8, 11, 8); R(g, dk(suit(19)), x - 2, y - 7, 10, 6); R(g, suit(19), x - 2, y - 7, 10, 3); R(g, '#fff4dc', x + 7, y - 8, 3, 7); R(g, '#c8c0d0', x + 9, y - 8, 1, 7);
    F.disc(g, O, x + 14, y - 5, 5); F.disc(g, hat(19), x + 14, y - 5, 4); F.disc(g, lt(hat(19)), x + 13, y - 7, 1.5);
    F.disc(g, O, x + 21, y - 5, 5.4); F.disc(g, '#a864ea', x + 21, y - 5, 4.4); F.disc(g, '#dcb4ff', x + 21, y - 8, 1.6);
    for (k = 0; k < 3; k++) { var fy = y - 9 + k * 3, fl = 6 + (k === 1 ? 1 : 0) + sq; R(g, O, x + 19 - fl, fy - 1, fl + 1, 4); R(g, '#a864ea', x + 20 - fl, fy, fl + 1, 2); R(g, '#dcb4ff', x + 20 - fl, fy, fl - 1, 1); }
  }
  function mid(M, g, ox) {
    var S = M.s, P = B.P, z = S.z, x, y, i, q, u; P.s2crawl = !!S.flat; if (S.low) { P.y -= S.low; S.low = 0; } { var bg = z[11], U0 = P.rideM === bg.m && P.onGround ? clamp((P.x + 5 - bg.tail) / bg.len, 0.02, 1) : 0; if (U0) { S.low = clamp(13 + (bg.hump || 0) - (11 + (bg.hump || 0) * sin(U0 * 3.14) * 1.35 - (U0 < 0.1 ? (0.1 - U0) * 40 : 0)) + 1, 0.1, 12); P.y += S.low; } }
    z.forEach(function (q) { if (q.hide || !F.seen(q.x - 30, 60)) return; if (S.eyes > 0) { x = q.x - ox + (q.pose === 'loaf' || q.pose === 'belly' ? q.d * 9 : 0); y = q.y - (q.pose === 'ball' ? 11 : q.pose === 'walk' ? 16 : 7); if (q.pose !== 'legs' && q.i !== 19) for (i = -1; i < 2; i += 2) { R(g, '#ffffff', x + i * 3 - 1, y, 3, 3); R(g, DK, x + i * 3, y + 1, 1, 2); } return; }
      if (q.sit || q.pose === 'walk' || q.i === 19 || S.st === 9) return; u = (B.frame + q.ph * 2) % 130 / 130; g.globalAlpha = Math.max(0, 1 - u); F.text(g, u < 0.5 ? 'z' : 'Z', q.x - ox + q.d * 9 + u * 9, q.y - 18 - u * 20, lt(hat(q.i)), 8 + Math.round(u * 3), false); g.globalAlpha = 1; });
    /* the bubble */
    var U = S.bub; if (U.r > 1 && F.seen(U.x - 20, 40)) { x = U.x - ox; y = U.y; g.lineWidth = 1; g.globalAlpha = 0.16; F.disc(g, '#a8d8ff', x, y, U.r); g.globalAlpha = 0.95; for (i = 0; i < 90; i++) { u = i / 90 * 6.283; R(g, ['#ff9ad0', '#ffe27a', '#8ff0c0', '#8fd0ff', '#d0a0ff'][Math.floor((u + B.frame / 40) * 1.2) % 5], x + Math.cos(u) * U.r, y + sin(u) * U.r * (P.rideM === U.m ? 0.94 : 1), 1, 1); } R(g, '#ffffff', x - U.r * 0.5, y - U.r * 0.6, 3, 1); R(g, '#ffffff', x - U.r * 0.6, y - U.r * 0.5, 1, 3); g.globalAlpha = 1; }
    if (S.ice && !S.ice.done) { R(g, '#bfe4ff', S.ice.x - ox, S.ice.y, 2, 9); R(g, '#ffffff', S.ice.x - ox, S.ice.y, 1, 7); }
    /* Same, right where he left him: two small lights, very far off */
    if (S.ask12 === 1 && S.t12 > 150) { var c = B.seen || [0, B.W], a = clamp((S.t12 - 170) / 40, 0, 1); for (i = 0; i < 2; i++) { B.glowDisc(c[0] + 40 + i * 7, B.camY + 196, 9, 'rgba(255,246,192,.9)', 0.7 * a); g.globalAlpha = a; R(g, '#fff6c0', c[0] + 39 + i * 7, B.camY + 195, 2, 2); g.globalAlpha = 1; } }
    if (S.hug === 1) { draw(M, g, z[3], ox, false); }
    /* something blinks, further on */
    if (F.seen(246 * T, 20) && S.st !== 9) B.glowDisc(247 * T - ox, -38, 12, 'rgba(255,210,60,.9)', B.frame % 90 < 40 ? 0.5 : 0.12);
  }
  /* the end of the rope from near by: the last one, and whose hand that is. It's the picture that the next part (w20-hello.js) begins in: the same roof, the same light */
  function near(M, g) {
    var S = M.s, C = F.cast, z = 4.3, tall = C.view(g, [0, 0, 1]), a = g.globalAlpha, V, p, u = clamp((S.et - 196) / 330, 0, 1), sq = sin(clamp((S.et - 330) / 40, 0, 1) * 3.14) * 0.8; V = C.view(g, [-8 + 34 * u * u * (3 - 2 * u) - (tall.W - 1) / 2 / z, tall.tall ? -20 : -23, z]);
    C.sky(g, V); p = V.pen(); C.snow(p, V, { below: 1 }); p.limb('#8a6a44', [[-140, 6], [-90, 5], [-58, 6], [-30, -1], [-41, 0]], 2.6, 1); p.limb('#d8b47c', [[-140, 5.5], [-90, 4.5], [-58, 5.5], [-30, -1.5]], 1.1);
    [[1, -58, 13], [2, -85, 5], [3, -112, 13]].forEach(function (q) { if (V.sx(q[1]) < V.x0 - 90) return; p.push(); p.move(q[1], q[2]); C.small(p, { i: q[0], pose: 'sleep', a: 0.2, lid: 1, smile: 0.35, t: B.frame }); p.pop(); });
    p.push(); p.move(-30, 3); p.oval('rgba(40,70,140,.45)', 0, 0.6, 12, 2.4); C.small(p, { i: 0, pose: 'sleep', a: 0.2, lid: 1, smile: 0.35, hR: [15.5, -11], tilt: 0.12, torch: 1, t: B.frame }); p.pop();
    C.glitchy(p, { a: 3.14, ears: 0.12, sad: 0.9, lid: 0.35, hL: [-16 + sq, -12 + sq * 0.5], hR: [15, -5], t: B.frame });
    C.dark(g, V, 0.56, [[-20, -14, 46, 0.95], [4, -18, 40, 0.75 * u], [-58, -8, 40, 0.4]]); g.globalAlpha = a;
  }
  function over(M, g, ox) {
    var S = M.s, P = B.P, sn = B.seen || [0, B.W], cy = Math.round(B.camY), i, x, y, u; if (S.low) { P.y -= S.low; S.low = 0; }
    /* on a phone the round button with the arrow down is only there in the air (the slam): here he needs it on the ground, too */
    if (S.st !== 9 && !P.dead) { S.db = S.db || document.getElementById('slamBtn'); if (S.db && S.db.hidden) S.db.hidden = false; }
    if (S.wave && ++S.wave.t < 40) { u = S.wave.t / 40; g.globalAlpha = 1 - u; g.strokeStyle = '#dff0ff'; g.lineWidth = 1; for (i = 0; i < 3; i++) { g.beginPath(); g.arc(S.wave.x - ox, S.wave.y - 4, u * 130 + i * 9, 3.5, 5.93); g.stroke(); } g.globalAlpha = 1; }
    if (S.st !== 9 && !M.lift) {
      if (!S.flat && P.onGround && (S.up.some(function (q) { return q.sit > 30; }) || S.z[12].st || S.par.ask)) F.keyTag(g, P.x + 5 - ox, P.y - 24, 'LIE FLAT', '▼');
      if (S.ask3) F.keyTag(g, 61.5 * T - ox, 192 - 40, 'PILLOW'); if (S.ask18) F.keyTag(g, S.z[18].x - 14 - ox, S.z[18].y - 40, 'BOOTS');
    }
    /* the rope: how far he is, and who glows */
    if (S.st !== 9) { var n = 19, w = Math.min(11, Math.floor((sn[1] - sn[0] - 60) / 19)), x0 = Math.round((sn[0] + sn[1]) / 2 - (n - 1) * w / 2), at = 0; y = cy - B.VT + 42 + Math.round(B.VT * 0.5); for (i = 1; i < 19; i++) if (P.x > S.z[i].x + (i === 3 && S.hug === 1 ? 99 : -10)) at = i; var hs = [0, 20.5, 41.3, 47, 66.5, 78, 101, 121, 124, 129, 139, 150, 170, 178, 180, 181, 183, 185, 218, 240]; at = 0; for (i = 1; i < 20; i++) { if ((P.x + 5) / T > hs[i]) at = i; else { at = i - 1 + clamp(((P.x + 5) / T - hs[i - 1]) / (hs[i] - hs[i - 1]), 0, 1); break; } } R(g, O, x0 - 12, y - 1, n * w + 8, 4); R(g, '#c89858', x0 - 11, y, n * w + 6, 2); for (i = 0; i < n * w + 6; i += 4) R(g, '#fff0c0', x0 - 11 + i, y, 2, 1);
      for (i = 1; i < 20; i++) { x = x0 + (i - 1) * w; var q = S.z[i]; R(g, O, x - 3, y - 2, 7, 6); R(g, O, x - 2, y - 3, 5, 8); var bc = q.sit ? '#ffffff' : q.lost ? '#7c86a8' : q.lit ? hat(i) : F.mix(hat(i), '#1c2450', 0.62), by = y + (q.lostT > 0 ? Math.round(sin(q.lostT) * 2) : 0); if (q.lostT > 0) q.lostT--; if (q.lt < 24 && q.lit && !q.lost) B.glowDisc(x, y, 14, hat(i), 0.8 * (1 - q.lt / 24)); R(g, bc, x - 2, by - 1, 5, 4); R(g, bc, x - 1, by - 2, 3, 6); if (q.lost) { R(g, O, x, by - 2, 1, 3); R(g, O, x - 1, by, 1, 2); } else if (q.lit) R(g, '#ffffff', x - 1, y, 1, 1); } x = x0 + (at - 1) * w; R(g, O, x - 3, y - 9, 7, 7); R(g, '#e8404a', x - 2, y - 8, 5, 2); R(g, '#ffd8b0', x - 2, y - 6, 5, 3); }
    if (S.st === 9 && S.et > 60) { var e = clamp((S.et - 60) / 190, 0, 1), zo = 1 + 1.9 * e * e * (3 - 2 * e), m = g.getTransform(), cv = g.canvas, hx = m.e + (S.z[19].x + 30 - ox) * m.a, hy = m.f + (S.z[19].y - 8) * m.d, tx = hx + (cv.width / 2 - hx) * e, ty = hy + (cv.height * 0.6 - hy) * e; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; if (!S.cp || S.cp[0].width !== cv.width || S.cp[0].height !== cv.height) S.cp = F.canvas(cv.width, cv.height); S.cp[1].drawImage(cv, 0, 0); g.fillStyle = '#010208'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(S.cp[0], Math.round(tx - hx * zo), Math.round(ty - hy * zo), Math.round(cv.width * zo), Math.round(cv.height * zo)); g.restore(); }
    if (S.st === 9 && S.et > 196) { g.save(); g.globalAlpha = clamp((S.et - 196) / 26, 0, 1); near(M, g); g.restore(); }
    if (S.st === 9) { u = S.et; var W2 = (sn[0] + sn[1]) / 2; if (u > 290) { g.globalAlpha = clamp((u - 290) / 40, 0, 1) * clamp((500 - u) / 40, 0, 1); F.text(g, 'There\'s one who isn\'t asleep.', W2, cy + 62 - B.VT * 0.3, '#e8d4ff', 14); g.globalAlpha = 1; } if (u > 470) { g.globalAlpha = clamp((u - 470) / 60, 0, 1); R(g, '#010208', 0, cy - B.VT - 4, B.W, B.H + B.VT + 90); g.globalAlpha = 1; } }
  }

  KinanLevels.register({
    id: 'lab-w20-castle', world: 0, name: 'NINETEEN SMALL PEOPLE, ASLEEP', theme: 500, up: 28, song: 'space',
    spawn: { col: 3, row: 9 },
    areas: [{
      id: 'moon', name: 'NINETEEN SMALL PEOPLE, ASLEEP', cols: W, heights: h,
      solid: [[0, 10, 16, 14], [17, 12, 31, 14], [32, 10, 35, 14], [36, 12, 42, 14], [43, 6, 49, 14], [50, 7, 52, 14], [53, 9, 55, 14], [56, 11, 58, 14], [59, 12, 63, 14], [70, 5, 76, 14], [77, 7, 92, 14], [93, 5, 97, 14], [98, 12, 112, 14], [113, 7, 117, 14], [131, 3, 136, 14], [137, 5, 142, 14], [143, -6, 147, 14], [148, -5, 152, 14], [156, -5, 158, 14], [162, -5, 164, 14], [168, -8, 175, 14], [176, -2, 190, 14], [191, -7, 197, 14], [215, -2, 219, 14], [228, -2, 258, 14], [262, 12, W - 1, 14]],
      s2checkpoints: [[74, 4], [134, 2], [173, -9], [194, -8]],
      candles: C, tiles: {}, goldenCandle: { col: 330, row: 5 },
      moon: {
        cues: CUES, len: 250, hue: 'violet', stay: true, same: 5, sameRow: 10,
        chimneys: [[120, 9, 121, 14, 0], [200, -5, 201, 14, 0], [205, -3, 206, 14, 0], [210, -4, 211, 14, 0]],
        hidden: [[207, -6, 209, 'plank']],
        hints: [[59, 72, 13], [113, 132, 13], [143, 169, 13], [197, 229, 13]],
        finds: [['antenna', 9, 9], ['skylight', 34, 9], ['dish', 48, 5], ['vane', 72, 4], ['pots', 96, 4], ['antenna', 116, 6], ['snowman', 133, 2], ['birdhouse', 145, -7], ['lights', 194, -8, { cols: 5 }], ['boots', 232, -3], ['boots', 234, -3]]
      },
      talk: talk,
      goal: { col: W - 4, row: 11 }
    }]
  });
})();
