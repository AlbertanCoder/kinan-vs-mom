/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 6: A LESSON
   A red phone booth on the roof, and it rings. Sabumnim's lesson for the Rings arrives at last, and every word of it stands in the air.
   A word is as long as it is written. Two beats before it is said there is a thin outline of it (it fills up: full = said). It holds for 6 beats, gets dull, shakes, and falls.
   STAMP on a word: he says it LOOONGER, and it holds again. Same's stamp does that, too, a bit less.
   Who falls lands on AGAIN. That one carries him back to where the sentence began.
     0  HELLO. THIS IS SABUMNIM.           over the roof: short words are steps, a long one is a bridge
     1  WHEN NOBODY ANSWERS, KINAAAN       over nothing; and his own name has to be said a bit longer
     2  THAT IS NOT A NO                   straight up. (Golden candle: stand on NOT)
     3  ... IT IS ONLYYY F  A  R           the pause: three dots, and then he has to jump before the word is there. FAR is far. The yellow ring goes by under him
     4  YOUR FIRST BOARD DID NOT ANSWER... the road: a whole sentence is spoken in front of him, and falls down behind him
     5  NOW YOU WILL SAY: "..."            the other road, down to a small Mars
     6  I KNOW. THE MAIL IS SLOOOOOW       he has to stamp it across
     7  "It's only faaaaar."               the tape is over. Now every stamp of his own says the next word, and the last one he has to make longer himself
     8  the quick call                     and a slipper
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, BT = 27, UPS = 28, c, i, C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); };

  /* ---- THE LAYOUT: ledges (houses) and words, one after the other ---- */
  var LED = [], SEN = [], X = 0, solid = [], checks = [], fac = [], h = [];
  function ledge(c0, row, w) { LED.push({ c0: c0, row: row, c1: c0 + w - 1 }); return c0 + w; }
  /* a sentence: words [text, columns after the last one's end, row, beats after the last one, { hold, dl (frames a letter), big, pal, pad }] */
  function sentence(col, words, o) {
    var at = (o && o.wait || 2) * BT, e = col, S = Object.assign({ words: [], from: LED.length - 1 }, o);
    words.forEach(function (q) { var p = q[4] || {}, w = { s: q[0], c: e + q[1], r: q[2], big: p.big || 1, pal: p.pal || (o && o.pal) || 'gold', dl: p.dl || 0, hold: (p.hold || S.hold || 6) * BT, quiet: p.quiet, mat: p.mat, key: p.key }; at += q[3] * BT; w.at = at; at += w.dl * w.s.length; w.n = w.s.length; e = w.c + w.n * w.big; S.words.push(w); }); S.end = e; S.len = at; SEN.push(S); return e;
  }
  X = ledge(0, 12, 31);
  sentence(13, [['HELLO', 2, 9, 1], ['THIS', 2, 7, 3], ['IS', 2, 5, 3], ['SABUMNIM', 2, 4, 3]], { trig: 11.5, wait: 2 });
  X = SEN[0].end; X = ledge(X + 2, 4, 12);
  X = sentence(X, [['WHEN', 2, 4, 1], ['NOBODY', 2, 3, 3], ['ANSWERS', 2, 1, 3], ['KINAN', 2, -1, 3, { pal: 'me', key: 1 }]], {});
  X = ledge(X + 7, -2, 11);
  X = sentence(X, [['THAT', 2, -4, 1], ['IS', 2, -7, 2.5], ['NOT', -8, -10, 2.5, { pal: 'green', key: 2 }], ['A', 2, -13, 2.5], ['NO', 2, -15, 2.5, { big: 2, pal: 'red' }]], {});
  X = ledge(X + 2, -15, 11);
  X = sentence(X, [['.', 2, -15, 2, { quiet: 1, hold: 5 }], ['.', 2, -15, 2, { quiet: 1, hold: 5 }], ['.', 2, -15, 2, { quiet: 1, hold: 5.6 }], ['IT', 3, -15, 5, { pal: 'ice' }], ['IS', 2, -16, 2.5, { pal: 'ice' }], ['ONLY', 2, -17, 2.5, { pal: 'ice', key: 1 }], ['F', 7, -17, 3, { big: 2, pal: 'ice', hold: 9 }], ['A', 4, -17, 1, { big: 2, pal: 'ice', hold: 9 }], ['R', 4, -17, 1, { big: 2, pal: 'ice', hold: 99, key: 3 }]], { wait: 1 });
  X = ledge(X + 3, -17, 12);
  var ROAD = 5;
  function road(list, o) { var first = 1, out = []; list.forEach(function (q) { out.push([q[0], q[1], q[2], q[3] || 0, Object.assign({ dl: ROAD, hold: 4 }, q[4])]); }); return out; }
  X = sentence(X, road([['YOUR', 1, -17, 1], ['FIRST', 1, -16, .2], ['BOARD', 1, -14, .2, { mat: 'wood', pal: 'wood' }], ['DID', 1, -13, .2], ['NOT', 1, -15, .2], ['ANSWER', 1, -16, .2], ['DID', 3, -16, .6], ['YOU', 1, -14, .2], ['GO', 1, -12, .2], ['HOME?', 1, -11, .2], ['NO', 3, -12, .7, { big: 2, pal: 'red', dl: 9 }], ['YOU', 3, -11, .5], ['KICKED', 1, -9, .2], ['IT', 1, -8, .2], ['AGAIN', 1, -6, .2]]), { road: 1, wait: 2, half: 10 });
  X = ledge(X + 2, -5, 12);
  X = sentence(X, [['NOW', 2, -6, 1], ['YOU', 2, -7, 2], ['WILL', 2, -8, 2], ['SAY', 2, -9, 2, { hold: 5 }]].concat(road([['I', 3, -9, .6, { pal: 'me' }], ['COULD', 1, -9, .2, { pal: 'me' }], ['HAVE', 1, -11, .2, { pal: 'me' }], ['USED', 1, -10, .2, { pal: 'me' }], ['THAT', 1, -8, .2, { pal: 'me' }], ['ON', 1, -7, .2, { pal: 'me' }], ['MARS', 2, -8, .4, { big: 2, mat: 'mars', pal: 'mars', dl: 11, hold: 8 }]])), { road: 1, wait: 1.4, half: 4 });
  X = ledge(X + 2, -6, 13);
  X = sentence(X, [['I', 2, -7, 1], ['KNOW', 2, -8, 2], ['THE', 2, -9, 2.5], ['MAIL', 2, -9, 2.5], ['IS', 2, -9, 2.5], ['SLOW', 2, -9, 3, { key: 1, dl: 9 }]], {});
  X = ledge(X + 13, -9, 12);
  /* his own words */
  var ME = [['IT\'S', 2, -10], ['ONLY', 3, -12], ['FAR', 3, -14]], me = [];
  ME.forEach(function (q) { me.push({ s: q[0], c: X + q[1], r: q[2], big: 1, pal: 'me', dl: 0, hold: 9 * BT, n: q[0].length, me: 1, at: null, key: q[0] === 'FAR' ? 1 : 0 }); X += q[1] + q[0].length; });
  var LAST = LED.length; X = ledge(X + 13, -15, 40); var LEN = X, CUES = X + 3, W = CUES + 60;
  LED.forEach(function (q, i) { if (i) solid.push([q.c0, q.row, q.c1, 14]); if (i && i !== LAST) checks.push([q.c0 + 2, q.row - 1]); }); checks.push([LED[LAST].c0 + 2, LED[LAST].row - 1]);
  for (c = 0; c < W; c++) h.push(c < 31 ? 192 : null);
  var TOP = LED[LAST], GOAL = TOP.c0 + 35;
  /* the quick call, at the very end: [text, column, row, he is here when it comes, where it comes from: -1 the left, 0 above, 1 the right: never through another one] */
  var FAST = [['KINAN!', TOP.c0 + 3, -24, 3, -1], ['A', TOP.c0 + 10, -24, 5, 0], ['SLIPPER', TOP.c0 + 12, -24, 7, 1], ['HAS', TOP.c0 + 20, -24, 9.5, 0], ['COME', TOP.c0 + 13, -20, 12, -1], ['THROUGH', TOP.c0 + 18, -20, 15, 1], ['MY', TOP.c0 + 26, -20, 18, 0], ['CEILING!', TOP.c0 + 29, -20, 20.5, 1]].map(function (q) { return { from: q[4],  s: q[0], c: q[1], r: q[2], go: TOP.c0 + q[3], pal: 'gold', big: 1, n: q[0].length, fast: 1, t: -1 }; });
  /* candles: over the words (so they show the way before there is one), a few past the end of a word that can be said longer */
  SEN.forEach(function (S, k) { if (k === 3) S.words.forEach(function (w, i) { if (i > 2) put([w.c + (w.n * w.big >> 1), w.r - 2]); }); else S.words.forEach(function (w, i) { if ((k === 4 || k === 5 && i > 3) ? i % 2 === 0 : 1) put([w.c + (w.n * w.big - 1 >> 1), w.r - 2]); if (w.big === 2) put([w.c + 1, w.r - 2]); if (w.key === 1) put([w.c + w.n + 2, w.r - 2], [w.c + w.n + 4, w.r - 3]); }); });
  me.forEach(function (w, i) { put([w.c + 1, w.r - 2]); }); put([me[2].c + 6, -16], [me[2].c + 9, -16], [me[2].c + 12, -17]);

  /* houses down below, so that the words have something to light up */
  (function () { var c = 33, k = 0, r; while (c < LEN - 6) { var hit = LED.find(function (q) { return c + 7 >= q.c0 - 1 && c <= q.c1 + 1; }); if (hit) { c = hit.c1 + 2; continue; } var near = 12, s; SEN.forEach(function (S) { S.words.forEach(function (w) { if (w.c + w.n * w.big > c - 1 && w.c < c + 9) near = Math.min(near, 90) && (near === 12 ? w.r : Math.max(near, w.r)); }); }); me.forEach(function (w) { if (w.c + w.n > c - 1 && w.c < c + 9) near = near === 12 ? w.r : Math.max(near, w.r); }); r = Math.min(12, near + 5 + (F.hash(c, 3) % 4)); s = 6 + F.hash(c, 8) % 3; fac.push([c, r, c + s]); c += s + 2 + F.hash(c, 5) % 3; k++; } })();

  var talk = F.AT(CUES, [
    ['KINAN', 'Who calls a ROOF?', 1.5],
    ['SABUMNIM', 'Kinan. This is your lesson for the Rings.', 1.9],
    ['KINAN', 'If I stamp on it, he says it LONGER!', 1.8],
    ['KINAN', '"Jump. Then. Worry."', 1.7],
    ['KINAN', 'I could have...', 1.6],
    ['KINAN', 'It\'s only far.', 1.4],
    ['KINAN', '...Sorry!', 1.4],
    ['KINAN', 'I have to jump BEFORE he says it.', 1.8],
    ['KINAN', 'So I wait.', 1.3]
  ]);

  /* ---- THE LETTERS: five by seven, every bit of them three pixels big, cut from a block ---- */
  var FONT = { A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vgguggv', F: 'vgguggg', G: 'ehgnhhf', H: 'hhhvhhh', I: 'v44444v', J: '72222ic', K: 'hikokih', L: 'ggggggv', M: 'hrllhhh', N: 'hhpljhh', O: 'ehhhhhe', P: 'uhhuggg', R: 'uhhukih', S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', V: 'hhhhha4', W: 'hhhllra', Y: 'hha4444', '.': 'evvve00', '!': '4444404', '?': 'eh12404', '\'': '4480000' };
  /* face light, face, face dark, side */
  var PAL = { gold: ['#fff6d0', '#ffd25c', '#f0a038', '#8c4a20'], me: ['#ffe4dc', '#ff7468', '#d83848', '#701c38'], green: ['#e8ffd8', '#8ce070', '#3ca868', '#185848'], red: ['#ffc8b0', '#f4584c', '#b42848', '#54122e'], ice: ['#ffffff', '#b4ecff', '#68b4ec', '#2c4c94'], wood: ['#ffe0a8', '#d89c5c', '#a86a3c', '#54301f'], mars: ['#ffd0a0', '#f08048', '#c04c38', '#64202c'], old: ['#d8a08c', '#a8645c', '#74405c', '#38203c'] };
  function glyph(ch, pal, big, mode, mat) {
    var z = 3 * (big || 1), W = 5 * z, H = 7 * z, D = 4 * (big || 1) - 1, f = FONT[ch] || FONT.O, on = function (x, y) { return x >= 0 && y >= 0 && x < 5 && y < 7 && parseInt(f[y], 32) >> (4 - x) & 1; }, id = 'L' + ch + pal + z + mode + (mat || '');
    return F.pic(id, W + 2, H + D + 2, function (g) {
      var R = F.R, p = PAL[pal], x, y, a, b, q;
      if (mode === 'line2') { for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) { a = 1 + x * z; b = y * z; R(g, p[2], a - 1, b, z + 2, z + 1); } for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) { a = 1 + x * z; b = y * z; R(g, p[0], a, b, z, z); } for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) R(g, '#2a1840', 1 + x * z + (on(x - 1, y) ? 0 : 1), y * z + (on(x, y - 1) ? 0 : 1), z - (on(x - 1, y) ? 0 : 1) - (on(x + 1, y) ? 0 : 1), z - (on(x, y - 1) ? 0 : 1) - (on(x, y + 1) ? 0 : 1)); return; }
      if (mode === 'line') { for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) { a = 1 + x * z; b = y * z; if (!on(x - 1, y)) R(g, p[0], a, b, 1, z); if (!on(x + 1, y)) R(g, p[0], a + z - 1, b, 1, z); if (!on(x, y - 1)) R(g, p[0], a, b, z, 1); if (!on(x, y + 1)) R(g, p[0], a, b + z - 1, z, 1); } return; }
      if (mode === 'fill') { for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) R(g, p[1], 1 + x * z, y * z, z, z); return; }
      var dark = F.mix(p[3], '#0c1026', .35);
      for (q = D; q >= 1; q--) for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) R(g, q > D - 1 ? dark : p[3], 1 + x * z + (q > 1 ? 1 : 0), y * z + q, z, z);
      for (y = 0; y < 7; y++) for (x = 0; x < 5; x++) if (on(x, y)) {
        a = 1 + x * z; b = y * z; R(g, y < 2 ? F.mix(p[1], p[0], .45) : y < 4 ? p[1] : y < 6 ? F.mix(p[1], p[2], .5) : p[2], a, b, z, z);
        if (mat === 'wood') { for (q = 0; q < z; q += 3) R(g, q % 2 ? p[2] : p[0], a, b + q + (x + y) % 3, z, 1); }
        if (mat === 'mars' && F.hash(x * 3 + ch.charCodeAt(0), y) % 3 === 0) { F.disc(g, p[2], a + z / 2, b + z / 2, z / 3); R(g, p[0], a + z / 2 - 1, b + z / 2 + z / 4, 3, 1); }
        if (!on(x, y - 1)) R(g, p[0], a, b, z, big > 1 ? 2 : 1); if (!on(x - 1, y)) R(g, p[0], a, b, 1, z); if (!on(x + 1, y)) R(g, p[2], a + z - 1, b, 1, z); if (!on(x, y + 1)) R(g, p[3], a, b + z - 1, z, 1);
      }
    }, mode === 'line' || mode === 'line2' || mode === 'fill');
  }
  /* what is written on it when it has been said longer: its last vowel comes again and again */
  function spell(w) { var s = w.s, k = -1, j; if (!w.more) return s; for (j = 0; j < s.length; j++) if (/[AEIOU]/.test(s[j])) k = j; if (s === 'ONLY') k = 3; if (k < 0) k = s.length - 1; return s.slice(0, k + 1) + new Array(w.more + 1).join(s[k]) + s.slice(k + 1); }
  var LONG = 13;

  /* ---- SABUMNIM IN THE STARS: he does the form, one move for every word ---- */
  /*            head      neck      hip       elbows             hands               knees              feet  */
  var POSE = [
    [[0, 0], [0, 14], [0, 46], [-14, 30], [14, 30], [-8, 42], [8, 42], [-7, 66], [7, 66], [-9, 90], [9, 90]],
    [[2, 2], [2, 16], [0, 48], [-14, 24], [20, 18], [-6, 40], [40, 16], [-16, 68], [18, 64], [-28, 90], [20, 90]],
    [[-2, 2], [-2, 16], [0, 48], [-18, 28], [12, 32], [-28, 50], [6, 42], [-18, 62], [16, 70], [-20, 90], [28, 90]],
    [[-8, 0], [-7, 14], [-2, 46], [-20, 28], [8, 28], [-12, 40], [14, 18], [-4, 68], [24, 38], [-6, 92], [48, 28]],
    [[0, 2], [0, 16], [0, 48], [-18, 14], [18, 14], [-10, -6], [10, -6], [-16, 66], [16, 66], [-22, 90], [22, 90]],
    [[0, -2], [0, 12], [0, 44], [-22, 14], [22, 14], [-40, 8], [40, 8], [4, 68], [14, 58], [2, 92], [2, 62]],
    [[12, 24], [8, 32], [-6, 48], [0, 40], [6, 42], [2, 54], [6, 56], [-6, 70], [0, 70], [-8, 92], [2, 92]]
  ], BONES = [[1, 2], [1, 3], [3, 5], [1, 4], [4, 6], [2, 7], [7, 9], [2, 8], [8, 10]];

  /* ---- RUNNING IT ---- */
  var letterY = function (w) { return w.r * T; }, right = function (w) { return (w.c + (w.n + (w.more || 0)) * w.big) * T; };
  function hold(w) { var S = w.S, k = S && S.road ? 1 + (F.B.easy ? .35 : 0) + Math.min(.5, .15 * (S.miss || 0)) : S ? 1 + Math.min(1.5, .25 * Math.max(0, (S.miss || 0) - 1)) : 1; return w.hold * k + (w.ext || 0); }
  /* how it is with letter i of word w: its clock (frames since it was said; less than 0: not yet) */
  function clock(S, w, i) { if (w.fast) return w.t; if (w.me) return w.at == null ? -999 : S.t - w.at; if (S.cur < 0 || S.sen !== w.S) return -999; return S.u - w.at - Math.min(i, w.s.length) * w.dl; }
  function alive(S, w, i) { var u = clock(S, w, i); if (w.dl > 5 && !(w.S && w.S.road)) u = Math.max(u, Math.min(clock(S, w, 0), 0)); return w.fast ? w.in : u >= (S.sen && S.sen.road ? -9 : -8) && u < hold(w); }
  function mkWord(M, w, S) {
    w.S = S; w.more = 0; w.ext = 0; w.pads = []; var max = w.key === 1 ? w.n + LONG : w.n + (w.big > 1 || S && S.road ? 0 : 4);
    for (var i = 0; i < max; i++) (function (i) { if (w.fast && w.s[i] === ' ') return; var ed = w.n < 3 ? 6 : 4; w.pads.push(F.pad(M, (w.c + i * w.big) * T - (i ? 0 : ed), w.r * T, T * w.big + (i ? ed : ed * 2), function (m) { m.off = i >= w.n + w.more || !alive(M.s, w, i); }, { off: true, word: w, i: i, home: 1 })); })(i);
  }
  function start(M, k) { var S = M.s; S.sen = SEN[k]; S.cur = k; S.u = 0; S.sen.words.forEach(function (w) { w.more = 0; w.ext = 0; w.said = 0; w.st = 0; w.hit = null; }); }
  /* a long road is not walked twice: from its middle on he begins at the middle again */
  function resume(M, k) { var S = M.s, q = SEN[k]; start(M, k); S.u = q.words[q.half].at - 2.6 * BT; q.words.forEach(function (w) { if (S.u > w.at) { w.said = w.s.length; if (clock(S, w, w.n - 1) >= hold(w)) w.dead = w.n; } }); }
  function stop(M) { var S = M.s; if (S.sen) S.sen.words.forEach(function (w) { for (var i = 0; i < w.n + w.more; i++) if (alive(S, w, i)) drop(S, w, i); }); S.cur = -1; S.sen = null; S.pause = 30; }
  function drop(S, w, i) { S.fall.push({ ch: spell(w)[i], x: (w.c + i * w.big) * T, y: w.r * T + (w.dy || 0), vy: -1 - F.hash(i, w.c) % 10 / 10, vx: (F.hash(w.c, i) % 10 - 5) / 12, a: 0, va: (F.hash(i, 7) % 10 - 5) / 60, big: w.big, pal: w.me ? 'me' : w.mat ? w.pal : 'old', mat: w.mat, t: 0 }); if (S.fall.length > 60) S.fall.shift(); }
  var BELL = [60, 64, 67, 69, 72, 69, 67, 64];
  /* the moment a word is said */
  function said(M, w, i) {
    var S = M.s, B = F.B, n = S.bell++, x = (w.c + (w.dl ? i + .5 : w.n / 2) * w.big) * T, road = w.S && w.S.road;
    if (w.quiet) { F.tone(1200, .04, 'square', .02); return; }
    if (!w.dl || i === 0) { F.chime(BELL[n % 8] + (w.big > 1 ? -12 : 0) - 0, 1); F.tone(w.big > 1 ? 62 : 92, .22, 'triangle', .13, 48); S.pose = 1 + (S.moves++ % 5); if (w.s === '.') S.pose = 6; F.ring(M, (w.c + w.n * w.big / 2) * T, w.r * T + 10, { max: (road ? 4 : 4.5 + w.n * w.big / 2) * T, v: 5, c: PALC[w.pal] || '255,220,140', who: 'voice' }); if (w.big > 1 && F.seen(x, 60)) { B.shake(3); B.haptic(14); } else if (F.seen(x, 60)) B.haptic(5); }
    if (road) F.tone(330 * Math.pow(2, [0, 4, 7, 11, 12, 11, 7, 4][(S.tick++) % 8] / 12) * (w.big > 1 ? .5 : 1), .09, 'triangle', .045);
    if (F.seen(x, 40)) B.dust(x, w.r * T + 20, w.dl ? 1 : 5, 'rgba(255,236,190,.8)');
  }
  var PALC = { me: '255,150,140', green: '150,240,150', red: '255,130,110', ice: '190,236,255', mars: '255,160,110' };
  function wordUnder(M, x, y) { var S = M.s, best = null, all = (S.sen ? S.sen.words : []).concat(me); all.forEach(function (w) { if (Math.abs(w.r * T - y) < 9 && x > w.c * T - 9 && x < right(w) + 9 && alive(S, w, 0) || Math.abs(w.r * T - y) < 9 && x > w.c * T - 9 && x < right(w) + 9 && alive(S, w, w.n - 1)) best = w; }); return best; }
  function longer(M, w, n, who) {
    var S = M.s, max = w.key === 1 ? LONG : w.big > 1 || w.S && w.S.road ? 0 : 4, u = clock(S, w, w.n - 1), add = Math.min(n, max - w.more); if (w.quiet || w.dl && u < 0) return; if (w.S && w.S.road) return;
    w.more += add; w.st = 14; w.ext = Math.max(w.ext, u - w.hold + (who ? 3 : 4.4) * BT); if (add) { S.long = (S.long || 0) + 1; var s = w.s === 'SLOW'; F.tone(s ? 220 - w.more * 9 : 330, .5, 'sawtooth', .035, s ? 150 - w.more * 6 : 300); F.tone(s ? 440 - w.more * 18 : 660, .5, 'triangle', .06, s ? 300 - w.more * 12 : 600); F.B.dust(right(w), w.r * T + 10, 6, 'rgba(255,236,190,.9)'); }
  }

  F.find('mailbox', { w: 22, h: 34, art: function (g) { var R = F.R; R(g, '#6a4a3c', 9, 16, 4, 18); R(g, '#e8504a', 2, 6, 18, 11); F.oval(g, '#e8504a', 11, 6, 9, 5); F.oval(g, '#ff8a7a', 9, 4, 6, 2); R(g, '#a42c3c', 2, 15, 18, 2); R(g, '#ffd34a', 19, 2, 2, 8); R(g, '#ffd34a', 19, 2, 5, 4); R(g, F.O, 5, 9, 9, 2); } });
  F.find('postbox', { w: 20, h: 26, art: function (g) { var R = F.R; for (var i = 0; i < 4; i++) { R(g, ['#f4ecdc', '#e4d4b8', '#ffffff', '#f0e0c4'][i], 1 + i % 2 * 2, 21 - i * 5, 16, 5); F.line(g, '#a08870', 1 + i % 2 * 2, 21 - i * 5, 9 + i % 2 * 2, 24 - i * 5, 1); F.line(g, '#a08870', 17 + i % 2 * 2, 21 - i * 5, 9 + i % 2 * 2, 24 - i * 5, 1); R(g, '#e8504a', 13 + i % 2 * 2, 22 - i * 5, 2, 2); } } });

  F.level('20-6', {
    init: function (M) {
      SEN.forEach(function (s) { s.miss = 0; });
      var S = M.s = { t: 0, cur: -1, sen: null, u: 0, pause: 0, fall: [], bell: 0, tick: 0, moves: 0, pose: 0, P: POSE[0].map(function (q) { return q.slice(); }), st: 0, miss: {}, fast: 0, best: 0, words: [], slip: null };
      S.ag = { off: 1, x: 0, y: 0, t: 0 }; S.ag.m = F.pad(M, 0, 0, 5 * T + 8, function (m) { var a = S.ag; m.off = !!a.off; m.x = Math.round(a.x) - 4; m.y = Math.round(a.y); }, { off: true, again: 1 });
      SEN.forEach(function (s) { s.words.forEach(function (w) { mkWord(M, w, s); }); }); me.forEach(function (w) { w.at = null; mkWord(M, w, null); }); FAST.forEach(function (w) { w.t = -1; w.in = 0; mkWord(M, w, null); });
      M.lamps = [{ x: 10.5 * T, y: 10 * T, r: 60, a: .75 }];
    },
    start: function () { var g = F.B.gold(); if (g) g.y = 9999; },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, x = P.x + 5, X = x / T, f = P.y + P.h, easy = B.easy ? .8 : 1, k, w, i, j, L; S.t += 1;
      /* the booth rings until he picks it up */
      if (S.st === 0) { if (S.t % 96 === 8 || S.t % 96 === 22) { for (i = 0; i < 6; i++) F.tone(i % 2 ? 1180 : 940, .05, 'square', .02 * F.clamp(1.4 - Math.abs(X - 10) / 20, .3, 1)); S.shake = 12; } if (S.t % 96 === 8) { F.say(10.5 * T, 8 * T - 4, 'RIIING!', '#ffe27a', 50, 13); F.ring(M, 10.5 * T, 11 * T, { max: 5 * T, v: 3, c: '255,120,110', who: 'voice' }); } if (X > 5 && !M.said[0]) F.soon(0); }
      if (S.st === 1 && ++S.pt > 40 && !M.cq.length && !B.line()) { S.st = 2; } if (S.sum && !(M.yel.on && M.yel.t < 212) && ++S.sum.t > 150) S.sum = null;
      if (S.shake > 0) S.shake--;
      /* which sentence: it begins when he stands at its ledge, and again when all of it is gone */
      if (S.pause > 0) S.pause--;
      if (S.st === 2 && S.cur < 0 && S.pause <= 0 && P.onGround && !P.dead && !M.lift && S.ag.off && !(M.yel.on && !M.yel.done && M.yel.t < 60)) for (k = 0; k < SEN.length; k++) { L = LED[SEN[k].from]; if (Math.abs(f - L.row * T) < 3 && X > (SEN[k].trig || L.c0 + .4) && X < L.c1 + 1.4) { if (k === 1 && !(S.les > 34)) { if (!S.les) F.soon(1); S.les = (S.les || 0) + 1; break; } if (k === 6 && !S.shut) { if (!S.sh0) { S.sh0 = 1; F.soon(4); S.sht = 0; } if (++S.sht > 50) S.shut = 1; else break; } start(M, k); break; } }
      if (S.sen) {
        var q = S.sen, slow = 1 - Math.min(.24, Math.max(0, (S.miss[S.cur] || 0) - 1) * .08); S.rate = q.road ? 1 : easy * slow; S.u += S.rate;
        for (i = 0; i < q.words.length; i++) { w = q.words[i]; if (w.st > 0) w.st--; for (j = w.said; j < (w.dl ? w.s.length : 1); j++) if (S.u >= w.at + j * w.dl) { w.said = j + 1; said(M, w, j); } for (j = w.dead || 0; j < w.n + w.more; j++) if (clock(S, w, j) >= hold(w)) { drop(S, w, j); w.dead = j + 1; } else break; if (S.u < w.at) w.dead = 0; }
        /* he is still standing there, and the first word is gone: from the beginning, at once */
        L = LED[q.from]; if (S.u > q.words[0].at + hold(q.words[0]) - 2 && S.u < q.len && P.onGround && !P.rideM && Math.abs(f - L.row * T) < 3 && X < L.c1 + 1.4) { q.miss += .5; stop(M); S.pause = 14; return; }
        var last = q.words[q.words.length - 1], over = S.u > q.len + hold(last) + 20, next = LED[q.from + 1], home = P.onGround && !P.rideM && Math.abs(f - next.row * T) < 3 && X > next.c0 - .5 && X < next.c1 + 1;
        if (home && !(S.done || (S.done = {}))[S.cur]) { S.done[S.cur] = 1; S.sum = { k: S.cur, t: 0 }; if (S.cur === 2) F.soon(8); F.tone(523, .5, 'sine', .06); F.tone(784, .6, 'sine', .05); }
        if (home && S.u > q.len || home && q.road) { stop(M); S.pause = 12; } else if (over) { q.words.forEach(function (w) { w.dead = 0; }); S.cur = -1; S.sen = null; S.pause = 50; if (S.last === S.t) S.last = 0; if (P.onGround && !P.rideM) F.say(x + 30, f - 60, 'AGAIN.', '#ffd25c', 60, 14); }
        if (q === SEN[3] && P.rideM && P.rideM.word && P.rideM.word.key === 3) S.farOn = 1;
        /* NOT: whoever stays on it */
        if (S.cur === 2) { w = q.words[2]; if (P.rideM && P.rideM.word === w && P.onGround) { w.stand = (w.stand || 0) + easy; if (!S.g && w.stand > 66) { S.g = B.gold(); if (S.g) { S.gt = 0; B.confetti(); F.tone(660, .5, 'triangle', .09, 1320); w.ext = Math.max(w.ext, clock(S, w, 0) - w.hold + 5 * BT); q.words[3].ext = q.words[4].ext = 3 * BT; } } } else w.stand = Math.max(0, (w.stand || 0) - 3); }
      }
      if (S.g && !S.g.got) { S.gt++; w = SEN[2].words[2]; var gu = Math.min(1, S.gt / 40); S.g.x = (w.c + 1) * T + 2; S.g.y = w.r * T - 10 - Math.sin(gu * 1.57) * 34 + Math.sin(S.gt / 14) * 2; }
      /* his own words */
      me.forEach(function (w) { if (w.st > 0) w.st--; if (w.at != null) for (j = 0; j < w.n + w.more; j++) if (S.t - w.at === Math.ceil(hold(w)) + j * 0) { drop(S, w, j); if (j === w.n + w.more - 1) { w.at = null; w.more = 0; w.ext = 0; } } });
      if (!S.tape && P.onGround && !P.rideM && Math.abs(f - LED[7].row * T) < 3 && X > LED[7].c0 && X < LED[7].c1) { S.tape = 1; S.tt = 0; } if (S.tape && S.tt < 400) { S.tt++; if (S.tt === 30) { F.tone(1000, .9, 'sine', .05); F.say(x + 20, f - 62, 'BEEEEP.', '#a8b8e4', 70, 13); } if (S.tt === 120) { F.tone(1400, .03, 'square', .04); F.say(x + 20, f - 62, 'Click.', '#a8b8e4', 50, 11); S.pose = 0; } if (S.tt === 200 && !S.mine) F.soon(5); }
      /* AGAIN: it catches him */
      if (P.onGround && !(P.rideM && P.rideM.again)) S.fy = f; var A = S.ag, L0;
      if (A.off && !M.lift && !P.dead && !P.onGround && P.vy > 1.5 && S.fy != null && f > S.fy + 40 && !below(M, x, f)) {
        k = S.cur >= 0 ? S.cur : S.lastS; L0 = X > LED[7].c1 ? LED[7] : k != null && k >= 0 ? LED[SEN[k].from] : null; if (L0 && X > L0.c1 - 1 && L0 !== LED[LAST]) { if (S.cur >= 0) { S.miss[S.cur] = SEN[S.cur].miss = (S.miss[S.cur] || 0) + 1; if (S.miss[S.cur] === 2) F.soon(3); if (S.cur === 3 && S.miss[3] === 1 && S.u < SEN[3].words[3].at + 60) F.soon(7); } A.half = 0; if (S.cur >= 0 && SEN[S.cur].half && x > SEN[S.cur].words[SEN[S.cur].half].c * T + 8) { A.half = S.cur; w = SEN[S.cur].words[SEN[S.cur].half - 1]; L0 = { c0: w.c, c1: w.c + 5, row: w.r }; } M.stats.falls++; A.mine = L0 === LED[7]; stop(M); if (A.mine) me.forEach(function (w) { if (w.at != null) { for (j = 0; j < w.n; j++) drop(S, w, j); w.at = null; w.more = w.ext = 0; } }); A.off = 0; A.t = 0; A.x = x - 40 + P.vx * 6; A.y = f + 34; A.L = L0; S.pose = 0; A.st = 0; F.chime(A.mine ? 67 : 55, 1); F.tone(80, .25, 'triangle', .14, 50); F.ring(M, x, A.y, { max: 4 * T, v: 5, c: A.mine ? '255,150,140' : '255,220,140', who: 'voice' }); }
      }
      if (S.cur >= 0) S.lastS = S.cur;
      if (!A.off) { A.t++; if (A.st === 0) { A.dip = Math.max(0, (A.dip || 0) - 1); if (P.rideM === A.m && P.onGround) { A.st = 1; A.t = 0; A.x0 = A.x; A.y0 = A.y; A.x1 = (A.L.c1 - 3) * T - 40; A.y1 = A.L.row * T - 3; A.n = Math.max(40, Math.hypot(A.x1 - A.x0, A.y1 - A.y0) / 7); B.dust(x, A.y, 8, 'rgba(255,236,190,.9)'); B.shake(2); } else if (P.y > A.y + 4 || A.t > 90) { A.off = 1; } else { A.x += (x - 40 - A.x) * .3; } }
        else if (A.st === 1) { var u = F.clamp((A.t - 10) / A.n, 0, 1), e = u * u * (3 - 2 * u), ey = 1 - Math.pow(1 - F.clamp(u * 1.7, 0, 1), 2); A.x = A.x0 + (A.x1 - A.x0) * e; A.y = A.y0 + (A.y1 - 10 - A.y0) * ey + F.clamp(u * 5 - 4, 0, 1) * 10; if (u >= 1) { A.st = 2; A.t = 0; if (A.half) resume(M, A.half); } if (A.st === 1 && P.rideM !== A.m && A.t > 12) { A.st = 2; A.t = 20; } }
        else if (A.t > (A.half ? 44 : 26)) { for (i = 0; i < 5; i++) S.fall.push({ ch: 'AGAIN'[i], x: A.x + i * T, y: A.y, vy: -1, vx: 0, a: 0, va: .02 * (i - 2), big: 1, pal: A.mine ? 'me' : 'gold', t: 0 }); A.off = 1; S.pause = 12; } }
      S.fall.forEach(function (o) { o.t++; o.vy += .22; o.y += o.vy; o.x += o.vx; o.a += o.va; }); S.fall = S.fall.filter(function (o) { return o.t < 90; });
      /* the quick call */
      if (X > TOP.c0 && f < (TOP.row + 1) * T) { S.end = (S.end || 0) + 1; if (S.end === 1) { S.ring2 = 200; } }
      if (S.ring2 > 0) { S.ring2--; if (S.ring2 % 40 === 30) for (i = 0; i < 6; i++) F.tone(i % 2 ? 1180 : 940, .05, 'square', .02); }
      FAST.forEach(function (w, n) { if (w.t < 0 && S.end && X > w.go && S.fast === n) { w.t = 0; S.fast++; F.tone(300, .25, 'sawtooth', .03, 1400); } if (w.t >= 0) { w.t++; if (!w.in && w.t >= 16) { w.in = 1; F.chime(BELL[n % 8] + 12, 1); F.tone(92, .2, 'triangle', .12, 48); w.st = 14; F.ring(M, (w.c + w.n / 2) * T, w.r * T + 10, { max: (n === 7 ? 13 : 5 + w.n / 2) * T, v: 6, c: '255,220,140', who: 'voice' }); S.pose = 1 + S.moves++ % 5; } if (w.st > 0) w.st--; } });
      var Z = S.slip, ce = FAST[7]; if (!Z && ce.in && ce.t > 30) { Z = S.slip = { x: (ce.c + 4) * T + 8, y: B.camY - B.VT - 30, vy: 2, t: 0 }; F.tone(1400, .5, 'sine', .05, 500); }
      if (Z) { Z.t++; if (!Z.rest) { Z.vy += .25; Z.y += Z.vy; if (!Z.hit && Z.y > ce.r * T) { Z.hit = 1; ce.gone = 4; Z.vy = 1; drop(S, { s: 'CEILING!', c: ce.c, r: ce.r, big: 1, n: 8, mat: 0, more: 0 }, 4); B.shake(4); F.tone(180, .3, 'square', .08, 60); F.say(Z.x, Z.y - 8, 'CRACK!', '#ffc890', 44, 15); ce.pads.forEach(function (m) { if (m.i === 4) m.f = function (m) { m.off = true; }; }); } if (Z.y > TOP.row * T - 5) { Z.y = TOP.row * T - 5; if (Z.vy > 2.5) { Z.vy *= -.45; F.tone(200, .1, 'triangle', .08, 120); B.dust(Z.x, Z.y + 4, 5, 'rgba(240,248,255,.9)'); } else { Z.rest = 1; F.soon(6); } } } }
      /* he moves the way the stars do */
      var to = POSE[S.pose]; S.P.forEach(function (q, i) { q[0] += (to[i][0] - q[0]) * .16; q[1] += (to[i][1] - q[1]) * .16; });
      /* prompts: who doesn't know that it can be said longer */
      S.tip = 0; if (P.onGround && P.rideM && P.rideM.word) { w = P.rideM.word; if (w.key === 1 && w.more < (w.s === 'SLOW' || w.me ? 8 : 3) && clock(S, w, w.n - 1) > 24) S.tip = 1; } if (P.onGround && S.tape && S.tt > 215 && Math.abs(f - LED[7].row * T) < 3 && X > LED[7].c1 - 5 && me[0].at == null) S.tip = 1;
    },
    fell: function (M) { M.s.fy = null; },
    kick: function (M) { var S = M.s, X = (F.B.P.x + 5) / T; if (S.st === 0 && Math.abs(X - 10.5) < 2.6) { S.st = 1; S.pt = 0; M.said[0] = 1; M.cq = []; F.tone(700, .06, 'square', .05); F.tone(500, .06, 'square', .05); F.say(10.5 * T, 8 * T - 4, 'Crackle.', '#a8b8e4', 60, 11); return true; } return false; },
    slam: function (M, x, y) {
      var S = M.s, w = wordUnder(M, x, y), n = -1, i; if (w && !w.me) { longer(M, w, w.s === 'SLOW' ? 4 : 3); if (S.long === 1 && !M.said[2]) F.soon(2); }
      if (!S.tape) return false; if (w && w.me) n = me.indexOf(w); else if (!(Math.abs(y - LED[7].row * T) < 4 && x > (LED[7].c0 + 1) * T && x < (LED[7].c1 + 2) * T)) return false;
      if (w && w.me) { w.at = Math.max(w.at, S.t - 60); if (w === me[2]) { longer(M, w, 4); F.chime(79 + w.more / 2, 1); F.B.haptic(12); } } S.mine = 1; var q = me[n + 1]; if (q) { if (S.tt < 199) S.tt = 201; if (q.at == null) { q.at = S.t; q.st = 14; F.chime([67, 71, 74, 76, 79, 84][n + 1], 1); F.B.haptic(12); F.ring(M, (q.c + q.n / 2) * T, q.r * T + 8, { max: 8 * T, v: 5, c: '255,150,140', who: 'voice' }); F.B.dust((q.c + q.n / 2) * T, q.r * T + 12, 8, 'rgba(255,220,210,.9)'); S.pose = 1 + S.moves++ % 5; } else q.at = S.t; }
      return false;
    },
    ring: function (M, q) { if (q.who !== 'same') return; var w = wordUnder(M, q.x, q.y + 4), S = M.s; if (w && !w.me) longer(M, w, 2, 1); else if (w) { w.at = Math.max(w.at, S.t - 80); w.st = 14; if (w === me[2]) longer(M, w, 2, 1); } },
    lead: function (M) { var S = M.s; return S.sen && S.sen.road ? 64 : S.cur >= 0 && S.cur !== 2 || S.tape && !S.end ? 34 : 0; },
    sky: function (M, g, dark, ox, cy) { stars(M, g, cy, dark); },
    back: function (M, g, ox, dark) { wires(M, g, ox, dark); },
    mid: function (M, g, ox) {
      var S = M.s, R = F.R, i; booth(M, g, ox);
      /* what he has just walked across, in one piece (behind him) */
      if (S.sum && S.sum.t) { var seen = F.B.seen || [0, F.B.W], cy = Math.round(F.B.camY), TX = [['HELLO. THIS IS SABUMNIM.'], ['WHEN NOBODY ANSWERS, KINAN:'], ['THAT IS NOT A NO.'], ['IT IS ONLY FAR.'], ['YOUR FIRST BOARD DID NOT ANSWER.', 'DID YOU GO HOME? NO. YOU KICKED IT AGAIN.'], ['NOW YOU WILL SAY:', '"I COULD HAVE USED THAT ON MARS."'], ['I KNOW. THE MAIL IS SLOW.']][S.sum.k], u = S.sum.t, al = F.clamp(u / 10, 0, 1) * F.clamp((150 - u) / 16, 0, 1), mx = Math.round((seen[0] + seen[1]) / 2), wd = Math.min(seen[1] - seen[0] - 8, Math.max.apply(null, TX.map(function (q) { return q.length; })) * 6.6 + 20), yy = cy + 52 - Math.round((1 - F.clamp(u / 10, 0, 1)) * 8) - Math.round(F.B.VT * .3); g.globalAlpha = al * .8; F.R(g, '#1a1030', mx - wd / 2, yy, wd, TX.length * 14 + 6); g.globalAlpha = al; F.R(g, '#ffd25c', mx - wd / 2, yy, wd, 1); F.R(g, '#ffd25c', mx - wd / 2, yy + TX.length * 14 + 5, wd, 1); TX.forEach(function (q, i) { F.text(g, q, mx, yy + 10 + i * 14, '#ffe9a8', q.length * 6.6 + 12 > wd ? 8 : 11); }); g.globalAlpha = 1; }
      if (F.seen(marsX() - 50, 100)) mars(g, marsX() - ox);
      S.fall.forEach(function (o) { if (!F.seen(o.x, 40)) return; g.save(); g.globalAlpha = F.clamp((90 - o.t) / 30, 0, 1); g.translate(Math.round(o.x - ox + 8 * o.big), Math.round(o.y + 11 * o.big)); g.rotate(o.a); var p = glyph(o.ch, o.pal, o.big, 'solid', o.mat); g.drawImage(p, -Math.round(p.width / 2), -Math.round(p.height / 2)); g.restore(); });
      if (S.sen) S.sen.words.forEach(function (w) { drawWord(M, g, w, ox); }); me.forEach(function (w, n) { if (w.at != null) drawWord(M, g, w, ox); else if (S.tape && S.tt > 200) { var p = n ? me[n - 1].at != null : 1; if (p && F.seen(w.c * T, w.n * T)) { g.globalAlpha = .35 + .2 * Math.sin(F.B.frame / 10); for (var j = 0; j < w.n; j++) g.drawImage(glyph(w.s[j], 'me', 1, 'line'), (w.c + j) * T - ox - 1, w.r * T); g.globalAlpha = 1; } } }); FAST.forEach(function (w) { if (w.t >= 0) drawWord(M, g, w, ox); });
      var A = S.ag; if (!A.off) for (i = 0; i < 5; i++) { var on = F.B.P.rideM === A.m && Math.abs(F.B.P.x + 5 - A.x - i * T - 8) < 14 ? 2 : 0; g.drawImage(glyph('AGAIN'[i], A.mine ? 'me' : 'gold', 1, 'solid'), Math.round(A.x + i * T - ox) - 1, Math.round(A.y) + on - 1); }
      snail(M, g, ox); var Z = S.slip; if (Z) slipper(g, Z.x - ox, Z.y, Z.rest ? 0 : Z.t / 6);
    },
    over: function (M, g, ox) {
      var S = M.s, P = F.B.P, seen = F.B.seen || [0, F.B.W], cy = Math.round(F.B.camY);
      if (S.st === 0 && Math.abs(P.x + 5 - 10.5 * T) < 42) F.keyTag(g, 10.5 * T - ox, 8 * T - 2, 'PICK UP');
      if (S.tip && P.onGround && (M.idle > 4 || (M.s.long || 0) < 1)) F.keyTag(g, P.x + 5 - ox, P.y - 28, 'then ▼', 'JUMP');
      if (S.ring2 > 0) { var j = S.ring2 % 40 > 20 ? (S.ring2 % 4 < 2 ? 1 : -1) : 0, bx = seen[0] + 24 + j, by = cy + 178; F.disc(g, F.O, bx, by, 19); F.disc(g, '#40284c', bx, by, 18); F.poly(g, '#40284c', [[bx - 16, by - 6], [bx - 16, by + 6], [bx - 23, by]]); g.save(); g.beginPath(); g.arc(bx, by, 17, 0, 6.3); g.clip(); g.drawImage(boothPic(), bx - 11, by - 17, 22, 37); g.restore(); if (S.ring2 % 40 > 20) F.text(g, 'RIIING!', bx + 14, by - 26, '#ffe27a', 11); }
    },
    look: function (M) { var S = M.s, P = F.B.P; return { s: { st: S.st, rate: S.rate || 1, cur: S.cur, u: Math.round(S.u), pause: S.pause, ag: S.ag.off ? 0 : S.ag.st + 1, tape: S.tape ? S.tt : 0, long: S.long || 0, gold: S.g ? [S.g.x, S.g.y] : 0, miss: S.miss, slip: S.slip ? S.slip.rest || 0 : -1, on: P.rideM && P.rideM.word ? P.rideM.word.s : '', ws: (S.sen ? S.sen.words : me).map(function (w) { return { s: w.s, c0: w.c, c1: right(w) / T, r: w.r, u: Math.round(clock(S, w, 0)), ul: Math.round(clock(S, w, w.n - 1)), on: alive(S, w, 0) || alive(S, w, w.n - 1), left: Math.round(hold(w) - clock(S, w, 0)) }; }), led: LED.map(function (q) { return [q.c0, q.row, q.c1]; }) } }; }
  });
  /* is there anything under him that will hold him? */
  function below(M, x, f) {
    var B = F.B, c0 = Math.floor((x - 5) / T), c1 = Math.floor((x + 5) / T), r, S = M.s, hit = false; for (r = Math.max(-UPS, Math.floor(f / T)); r < 15; r++) if (B.solid(c0, r) || B.solid(c1, r)) return true;
    (S.sen ? S.sen.words : []).concat(me, FAST).forEach(function (w) { for (var i = 0; i < w.n + w.more; i++) { var X0 = (w.c + i * w.big) * T, u = clock(S, w, i); if (w.r * T > f - 4 && x > X0 - 10 && x < X0 + w.big * T + 10 && (w.fast ? w.in : u > -12 && u < hold(w))) hit = true; } }); return hit;
  }
  function drawWord(M, g, w, ox) {
    var S = M.s, B = F.B, P = B.P, s = spell(w), i, x, y, u, H = hold(w), z = w.big, p, on, d; if (!F.seen(w.c * T - 20, (s.length * z + 3) * T)) return;
    for (i = 0; i < s.length; i++) {
      if (s[i] === ' ' || w.gone === i) continue; x = (w.c + i * z) * T - ox; y = w.r * T; u = clock(S, w, i);
      if (w.fast) { if (!w.in) { var k = 1 - w.t / 16; for (d = 2; d >= 0; d--) { g.globalAlpha = d ? .2 : 1; g.drawImage(glyph(s[i], w.pal, z, 'solid'), Math.round(x + w.from * (k * 420 + d * 26)), Math.round(y - 1 - (w.from ? 0 : k * 170 + d * 14))); } g.globalAlpha = 1; continue; } u = 40; H = 9e9; }
      if (u < -54) continue;
      if (u < 0) { /* the outline, and it fills up from below */
        var a = F.clamp((u + 54) / 12, 0, 1); p = glyph(s[i], w.pal, z, w.S === SEN[0] || w.S === SEN[1] ? 'line2' : 'line'); g.globalAlpha = a * (.75 + .25 * Math.sin(B.frame / 4)); g.drawImage(p, x - 1, y); var fl = glyph(s[i], w.pal, z, 'fill'), hh = Math.round(21 * z * (u + 54) / 54); g.globalAlpha = a * .38; if (hh > 0) g.drawImage(fl, 0, 21 * z - hh, fl.width, hh, x - 1, y + 21 * z - hh, fl.width, hh); g.globalAlpha = 1; continue; }
      if (u >= H) continue;
      on = P.onGround && P.rideM && P.rideM.word === w ? Math.max(0, 3 - Math.abs(P.x + 5 + ox * 0 - (x + ox) - 8 * z) / 9) : 0; var late = u > H - 46, old = u > H - 100 && !w.me; d = w.st > 0 ? Math.sin(w.st / 14 * 3.14) * -4 : 0; var pop = u < 8 && !w.fast ? (8 - u) * 1.6 : 0; if (late) { d += (B.frame + i * 3) % 4 < 2 ? 1 : 0; x += (B.frame + i * 5) % 6 < 3 ? 1 : 0; }
      if (!w.quiet && u < 40 && !w.fast) B.glowDisc(x + 8 * z, y + 11 * z, 22 * z, 'rgba(255,220,130,.6)', .7 * (1 - u / 40));
      p = glyph(s[i], late && !w.mat && !w.me ? 'old' : w.pal, z, 'solid', w.mat); y = Math.round(y - 1 + on + d - pop); g.drawImage(p, Math.round(x) - 1, y);
      if (old && !late) { g.globalAlpha = F.clamp((u - H + 100) / 54, 0, 1) * .7; g.drawImage(glyph(s[i], 'old', z, 'solid', w.mat), Math.round(x) - 1, y); g.globalAlpha = 1; }
      if (w.key === 2 && w.stand > 8) { var n = Math.floor(w.stand / 22); if (i <= n) { g.drawImage(glyph(s[i], 'gold', z, 'solid'), Math.round(x) - 1, y); B.glowDisc(x + 8, y + 11, 20, 'rgba(255,230,120,.8)', .6); } }
      if (u < 5 && !w.fast) { g.globalAlpha = 1 - u / 5; g.globalCompositeOperation = 'lighter'; g.drawImage(p, Math.round(x) - 1, y); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
    }
  }
  function stars(M, g, cy, dark) {
    var S = M.s; if (!S.P || S.st === 0) return; var sn = F.B.seen || [0, F.B.W], z = 1.4, x0 = Math.round(sn[0] + (sn[1] - sn[0]) * .77), y0 = cy + 36 - (F.B.VT ? F.B.VT * .5 : 0), P = S.P, a = Math.min(1, (S.pt || 0) / 60) * (S.tape && S.tt > 120 ? Math.max(0.25, 1 - (S.tt - 120) / 120) : 1), i, q;
    g.globalAlpha = .75 * a; BONES.forEach(function (b) { F.line(g, '#9cb4f0', x0 + P[b[0]][0] * z, y0 + P[b[0]][1] * z, x0 + P[b[1]][0] * z, y0 + P[b[1]][1] * z, 1); }); F.line(g, '#ffd25c', x0 + P[2][0] * z - 7, y0 + P[2][1] * z - 4, x0 + P[2][0] * z + 7, y0 + P[2][1] * z - 4, 2);
    for (i = 0; i < 14; i++) { q = i / 14 * 6.283; F.R(g, '#9cb4f0', x0 + P[0][0] * z + Math.cos(q) * 8, y0 + P[0][1] * z + Math.sin(q) * 9, 1, 1); }
    P.forEach(function (p, i) { if (!i) return; var x = Math.round(x0 + p[0] * z), y = Math.round(y0 + p[1] * z), tw = (F.B.frame + i * 23) % 90 < 12; g.globalAlpha = a; F.R(g, '#ffffff', x - 1, y - 1, 3, 3); g.globalAlpha = a * (tw ? .9 : .5); F.R(g, '#cfe0ff', x - 3 - tw, y, 7 + tw * 2, 1); F.R(g, '#cfe0ff', x, y - 3 - tw, 1, 7 + tw * 2); }); g.globalAlpha = 1;
  }
  /* the line that the voice comes along: from pole to pole, and sparks run in it */
  var POLES = LED.map(function (q, i) { return i === 0 ? [2, 12] : [q.c0 + (i === LAST ? 2 : 1), q.row]; });
  function wires(M, g, ox, dark) {
    var S = M.s, i, k, a, b, x, u, y, R = F.R; for (i = 0; i < POLES.length; i++) {
      a = POLES[i]; x = a[0] * T + 8 - ox; y = a[1] * T; if (F.seen(a[0] * T - 30, 70)) { R(g, dark ? '#121c40' : '#5a4050', x - 2, y - 74, 5, 74); R(g, dark ? '#2a3b74' : '#94707c', x - 2, y - 74, 1, 74); for (k = 0; k < 2; k++) { R(g, dark ? '#121c40' : '#5a4050', x - 13 + k * 3, y - 70 + k * 10, 27 - k * 6, 3); R(g, dark ? '#2a3b74' : '#ffffff', x - 13 + k * 3, y - 72 + k * 10, 27 - k * 6, 2); } for (k = -1; k < 2; k += 2) R(g, dark ? '#24346a' : '#8fe0d8', x + k * 10, y - 75, 3, 4); }
      b = POLES[i + 1]; if (!b) continue; var x0 = a[0] * T + 8, x1 = b[0] * T + 8, y0 = a[1] * T - 73, y1 = b[1] * T - 73, n = (x1 - x0) / 6, lo = Math.max(0, Math.floor((ox - 10 - x0) / 6)), hi = Math.min(n, (ox + F.B.W + 10 - x0) / 6); for (k = lo; k < hi; k++) { u = k / n; y = y0 + (y1 - y0) * u + Math.sin(u * 3.14) * 34; R(g, dark ? '#1a2650' : '#b8a0c0', x0 + k * 6 - ox, y, 6, 1); if (S.sen && ((k - Math.floor(M.t * .9)) % 40 + 40) % 40 < 3) R(g, '#ffe9a0', x0 + k * 6 - ox, y - 1, 6, 3); }
    }
  }
  function boothPic() { return F.pic('booth', 30, 50, function (g) { var R = F.R, x, y; R(g, '#a8242c', 0, 4, 30, 46); R(g, '#e8403c', 1, 5, 26, 44); R(g, '#ff7a68', 1, 5, 2, 44); R(g, '#c8303a', 0, 2, 30, 6); F.oval(g, '#e8403c', 15, 3, 13, 3); R(g, '#fff4dc', 5, 8, 20, 5); for (x = 0; x < 5; x++) R(g, '#8a2c3c', 7 + x * 4, 9, 2, 3); R(g, '#7a1c28', 4, 15, 22, 30); for (y = 0; y < 5; y++) for (x = 0; x < 3; x++) { R(g, '#ffd878', 5 + x * 7, 16 + y * 6, 6, 5); R(g, '#fff4c0', 5 + x * 7, 16 + y * 6, 3, 2); } R(g, '#a8242c', 0, 47, 30, 3); F.oval(g, F.SNOW[0], 15, 1, 14, 2); }); }
  function booth(M, g, ox) {
    var S = M.s, x = 10.5 * T - ox, y = 12 * T; if (!F.seen(9 * T, 50)) return; var j = S.shake > 0 ? (S.shake % 4 < 2 ? 1 : -1) : 0; F.B.glowDisc(x, y - 26, 46, 'rgba(255,190,110,.5)', .6 + (S.shake > 0 ? .3 : 0)); g.drawImage(boothPic(), Math.round(x - 16 + j), y - 51);
    if (S.st > 0) { var a = Math.sin(M.t / 22) * .3, hx = x + 20 + Math.sin(a) * 18, hy = y - 30 + Math.cos(a) * 16; F.line(g, '#2c1c30', x + 12, y - 32, hx, hy, 1); F.R(g, '#2c1c30', hx - 2, hy - 1, 5, 9); F.R(g, '#5a4460', hx - 2, hy - 1, 2, 9); if (S.sen && M.t % 24 < 12) F.text(g, '))', hx + 9, hy + 6, '#ffe27a', 8, false); }
  }
  function marsX() { var w = SEN[5].words[10]; return (w.c + w.n) * T; }
  function mars(g, x) { var w = SEN[5].words[10]; g.drawImage(F.pic('mars', 100, 100, function (g) { F.disc(g, '#7c2c38', 50, 50, 49); F.disc(g, '#b84c3c', 48, 48, 46); F.disc(g, '#e07848', 42, 42, 36); F.disc(g, '#f4a068', 36, 34, 22); [[30, 60, 9], [66, 40, 11], [52, 74, 7], [40, 26, 5], [76, 62, 5]].forEach(function (q) { F.disc(g, '#a84038', q[0], q[1], q[2]); F.disc(g, '#c85c44', q[0] + 1, q[1] + 2, q[2] - 2); }); F.oval(g, '#fff4e8', 50, 5, 16, 3); }), Math.round(x - 51), w.r * T + 34); }
  /* the mail */
  function snail(M, g, ox) {
    var S = M.s, w = SEN[6].words, x0 = (w[0].c - 2) * T, on = S.cur === 6 || S.sn > 0; if (on) S.sn = (S.sn || 0) + .22; var x = x0 + (S.sn || 0), a = POLES[6], b = POLES[7], ax = a[0] * T + 8, uu = (x - ax) / ((b[0] - a[0]) * T), y = a[1] * T - 73 + (b[1] - a[1]) * T * uu + Math.sin(uu * 3.14) * 34 + 2; if (!F.seen(x - 20, 40)) return; x -= ox; 
    F.B.glowDisc(x + 14, y - 12, 16, 'rgba(255,230,150,.7)', .6); g.drawImage(F.pic('snail', 36, 26, function (g) { var R = F.R; F.oval(g, '#e8c890', 17, 23, 15, 3); R(g, '#e8c890', 26, 11, 5, 13); R(g, '#fff0c8', 26, 11, 1, 12); R(g, '#e8c890', 27, 6, 1, 6); R(g, '#e8c890', 31, 7, 1, 5); R(g, F.O, 27, 5, 2, 2); R(g, F.O, 31, 6, 2, 2); F.disc(g, '#8a4c7c', 13, 13, 9); F.disc(g, '#c878a8', 12, 12, 7); F.disc(g, '#8a4c7c', 12, 12, 4); F.disc(g, '#f0a8c8', 11, 11, 2); R(g, '#3f78c8', 23, 8, 10, 3); R(g, '#78a8ec', 24, 6, 7, 3); R(g, '#ffd34a', 27, 7, 2, 2); R(g, '#b07444', 14, 16, 10, 7); R(g, '#d89c68', 14, 16, 10, 2); R(g, '#ffffff', 16, 13, 6, 4); }), Math.round(x - 18), Math.round(y - 26 + (M.t % 40 < 20 ? 0 : 0)));
  }
  function slipper(g, x, y, a) { g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(a); g.drawImage(F.pic('slipper', 24, 12, function (g) { F.oval(g, '#6c3c8c', 12, 9, 11, 3); F.oval(g, '#f088b4', 12, 7, 11, 3); F.oval(g, '#b04c80', 7, 6, 5, 2); F.oval(g, '#ff9ec8', 17, 5, 6, 4); F.disc(g, '#ffffff', 18, 2, 3); }), -13, -8); g.restore(); }

  var R0 = LED[4];
  KinanLevels.register({
    id: 'lab-w20-6', world: 0, name: 'A LESSON', theme: 500, up: UPS, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'A LESSON', cols: W, heights: h, solid: solid, s2checkpoints: checks,
      candles: C, tiles: {}, goldenCandle: { col: W - 6, row: 5 },
      moon: {
        cues: CUES, len: LEN, hue: 'rose', same: 6,
        facades: fac,
        finds: [['mailbox', 5, 11], ['snowman', 24, 11], ['pots', 28, 11], ['antenna', 18, 11]].concat(LED.slice(1, LAST).map(function (q, i) { return [['birdhouse', 'dish', 'vane', 'skylight', 'postbox', 'mailbox', 'postbox'][i % 7], q.c0 + 4, q.row - 1]; }), [['snowman', TOP.c0 + 9, TOP.row - 1], ['lights', TOP.c0 + 17, TOP.row - 1, { cols: 8 }], ['pots', TOP.c0 + 26, TOP.row - 1]]),
        yellow: { col: SEN[3].words[6].c, row: -18, from: 120, to: LED[5].c1 - 4, text: 'I saved you the window seat. It\'s still saved.' }
      },
      talk: talk,
      goal: { col: GOAL, row: TOP.row - 1 }
    }]
  });
})();
