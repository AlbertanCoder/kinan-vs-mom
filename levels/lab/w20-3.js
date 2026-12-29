/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 3: THE SHUSHES
   A wood of old telegraph poles at dusk, and round owls with earmuffs on them. They can't hear, but a knock runs along the wire.
   THE ONE RULE: a knock wakes an owl, and it lifts a wing for six beats: a step. A knock on an owl that is awake already is one too many:
   it folds up, and the knock runs on along the wire to the next one.
     A  one knock                          a step, and then a bridge
     B  TWO KNOCKS, and it shuts           far to go: Same's knock comes in between. So he has to stay (and not on the wire)
     C  he shuts one and wakes the next    now that's just what one wants
     D  the yellow ring, five posts up     thump, step, step, thump: the two of them pass him up
     E  PARLIAMENT                         a whole house of them, opening and closing like a flower: AYES, NOES. One member is asleep
     F  SHHHHHHHH                          it blows him right out of the roof
     G  the wing slide                     shh, shh, shh, shh
     H  the last owl                       "Nothing."
   The golden candle: the member who's asleep, up on the left. It takes two knocks.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, W = 392, CUES = 298, h = [], c, BEAT = 27;
  for (c = 0; c < W; c++) h.push(c < 20 ? 192 : null);
  var C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); }, arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - Math.sin(u * 3.14) * up)]); } };
  var talk = F.AT(CUES, [
    ['KINAN', 'Somebody\'s looking at me.', 1.5],
    ['OWL', 'What?', 0.8],
    ['KINAN', 'Have you seen somebody small and PUR...', 1.6],
    ['OWL', 'Shhhhhhhh!', 1.2],
    ['KINAN', 'Two knocks, and it shuts. Same, that was YOU.', 2],
    ['KINAN', 'I\'ll knock, and you stay. Off the wire.', 1.8],
    ['KINAN', '"One knock, buddy. You\'re visiting, not demolishing."', 2.2],
    ['KINAN', 'He shuts one, and he wakes the next! Same! Do that AGAIN!', 2.2],
    ['KINAN', 'I think they\'re in a meeting.', 1.5],
    ['SPEAKER', 'Order! All in favour of shushing?', 1.8],
    ['SPEAKER', 'WHO is that on the back bench?', 1.4],
    ['KINAN', 'Have you seen somebody small and...', 1.2],
    ['KINAN', 'What have you got there, under your other wing?', 1.9],
    ['OWL', 'Nothing.', 1.1],
    ['KINAN', 'Okay. You can tell me when you want to.', 2],
    ['KINAN', 'He\'s still asleep. In a MEETING.', 1.6]
  ]);
  var R = F.R, oval = F.oval, disc = F.disc, poly = F.poly, line = F.line, O = F.O, mix = F.mix;

  /* ---- THE OWLS OF THIS LEVEL. v: 0 strict, 1 vain, 2 sleepy, 3 old, 4 very small and fluffy, 5 the one who always knits ---- */
  var FEA = [['#bcaee0', '#8c78bc', '#efe8ff', '#ff8a3c', '#c0541c'], ['#fbe0cc', '#d6a28c', '#fff8f0', '#ff78b4', '#c04484'], ['#a8c0ee', '#728ac8', '#eaf2ff', '#48c8b4', '#23887c'], ['#d0a070', '#94623c', '#f8e0bc', '#ec5048', '#9c2836'], ['#fbe69c', '#d0a850', '#fffce8', '#a878f0', '#6c44b8'], ['#b4d8c4', '#6ca08c', '#f0fff4', '#f0b83c', '#b4761c']];
  /* mood: zz (asleep), up (awake, wing out), what (one earmuff lifted), shut (one knock too many), shh, smug, far (its back) */
  function owl(v, mood, look) {
    return F.pic('q3owl' + v + mood + (look || 0), 52, 48, function (g) {
      var f = FEA[v], X = 26, k = v === 4 ? 0.9 : 1, i, s, x, y, l = look || 0;
      var puff = mood === 'shut' ? 1.5 : 0;
      for (s = -1; s < 2; s += 2) poly(g, f[1], [[X + s * 7, 12], [X + s * 16, 5], [X + s * 15, 17]]);   /* the tufts */
      oval(g, f[1], X, 28, 18.5 + puff, 18); oval(g, f[0], X - 1, 27, 17 + puff, 16.6); oval(g, mix(f[0], '#ffffff', 0.45), X - 6, 17, 7, 4);
      for (y = 0; y < 3; y++) for (x = -2; x < 3; x++) if (mood === 'far' || Math.abs(x) === 2) R(g, f[1], X - 1 + x * 6 + (y % 2) * 3, 24 + y * 6, 3, 1);
      if (mood === 'far') { for (x = -1; x < 2; x++) R(g, f[1], X + x * 6 - 1, 17, 3, 1); }
      else {
        oval(g, f[2], X, 36, 11, 9); for (y = 0; y < 3; y++) for (x = -1; x < 2; x++) if (y < 2 || !x) { R(g, f[1], X - 2 + x * 6 + (y % 2) * 3, 32 + y * 4, 3, 1); R(g, f[1], X - 1 + x * 6 + (y % 2) * 3, 33 + y * 4, 1, 1); }
        for (s = -1; s < 2; s += 2) {
          x = X + s * 7; disc(g, f[1], x, 20, 8); disc(g, f[2], x, 20, 7);
          if (mood === 'zz' || mood === 'smug') { var up = mood === 'smug' ? -1 : 1; for (i = -4; i < 5; i++) R(g, O, x + i, 20 + up * Math.round(2 - i * i / 7), 1, 2); if (v === 1) for (i = -1; i < 2; i++) R(g, O, x + i * 3 + s * 2, up > 0 ? 23 : 17, 1, 2); }
          else if (mood === 'shut') { line(g, O, x + s * 4, 16, x - s * 3, 20, 2); line(g, O, x - s * 3, 20, x + s * 4, 24, 2); }
          else {
            disc(g, '#e89a28', x, 20, 5.6); disc(g, '#ffd84a', x, 19.5, 5); var big = mood === 'what' ? 3.4 : 2.6; disc(g, O, x + l * 2.2, 20, big); R(g, '#ffffff', x + l * 2 - 2, 17, 2, 2);
            if (v === 2 && mood !== 'what') { R(g, f[0], x - 6, 14, 12, 5); R(g, f[1], x - 6, 18, 12, 1); }   /* it can hardly keep them open */
            if (v === 1) { for (i = 0; i < 3; i++) line(g, O, x + s * (3 + i), 15 + i * 2, x + s * (6 + i), 12 + i * 2, 1); }
          }
          if (v === 0) line(g, f[1], x - s * 6, mood === 'what' ? 10 : 15, x + s * 6, mood === 'what' ? 9 : 10, 3);
          if (v === 3) { oval(g, '#ffffff', x + s * 2, mood === 'what' ? 9 : 12, 6, 2); oval(g, '#d8dcf0', x + s * 3, mood === 'what' ? 10 : 13, 5, 1); }
        }
        if (v === 3) { for (i = 0; i < 40; i++) R(g, '#ffd84a', X + 7 + Math.cos(i / 6.36) * 7.6, 20 + Math.sin(i / 6.36) * 7.6, 1, 1); line(g, '#ffd84a', X + 14, 23, X + 16, 36, 1); }
        poly(g, '#c4601c', [[X - 4, 23], [X + 4, 23], [X, 31]]); poly(g, '#ffa044', [[X - 3, 23], [X + 2, 23], [X, 29]]); if (mood === 'what') { R(g, '#8a2c3c', X - 2, 27, 4, 3); }
      }
      /* the earmuffs. They are very proud of them */
      var lift = mood === 'what' ? 9 : 0; for (x = -17; x <= 17; x++) { y = Math.round(19 - Math.sqrt(324 - x * x)) + 2; R(g, f[4], X + x, y, 1, 4); R(g, f[3], X + x, y, 1, 2); if (v === 5 && (x + 20) % 6 < 3) R(g, '#fff4dc', X + x, y, 1, 3); }
      for (s = -1; s < 2; s += 2) { y = 21 - (s > 0 ? lift : 0); x = X + s * (s > 0 && lift ? 20 : 18); oval(g, f[4], x, y, 5, 8); oval(g, f[3], x - 0.5, y - 1, 4, 7); if (v === 5) for (i = -4; i < 6; i += 4) R(g, '#fff4dc', x - 4, y + i, 8, 2); oval(g, mix(f[3], '#ffffff', 0.5), x - 1, y - 4, 2, 2); if (v === 1) { R(g, '#ffffff', x - 3, y - 2, 2, 2); R(g, '#ffffff', x + 1, y - 2, 2, 2); R(g, '#ffffff', x - 3, y, 6, 1); R(g, '#ffffff', x - 2, y + 1, 4, 1); R(g, '#ffffff', x - 1, y + 2, 2, 1); } if (v === 4) for (i = 0; i < 7; i++) R(g, f[3], x + Math.cos(i) * 6, y + Math.sin(i) * 8, 2, 2); }
      if (mood === 'shh') { poly(g, f[1], [[X + 17, 30], [X + 14, 40], [X + 1, 31], [X - 2, 26], [X + 4, 25]]); poly(g, f[0], [[X + 16, 30], [X + 13, 37], [X + 2, 30], [X, 27], [X + 4, 26]]); }
      for (s = -1; s < 2; s += 2) for (i = -1; i < 2; i++) R(g, '#ff9a3c', X + s * 6 + i * 3 - 1, 44, 2, 4);
    });
  }
  /* the speaker of the house: the oldest one, in a wig, on a very high post */
  function speaker(mood) { return F.pic('q3spk' + mood, 64, 60, function (g) { g.drawImage(owl(3, mood, 0), 5, 10); for (var s = -1; s < 2; s += 2) for (var i = 0; i < 4; i++) { disc(g, '#c4bcd8', 32 + s * (17 + i), 18 + i * 8, 5); disc(g, '#ffffff', 31 + s * (17 + i), 17 + i * 8, 4); disc(g, '#d8d0ec', 32 + s * (17 + i), 18 + i * 8, 1.4); } for (i = -3; i < 4; i++) { disc(g, '#c4bcd8', 32 + i * 5, 12 - (3 - Math.abs(i)), 5); disc(g, '#ffffff', 31 + i * 5, 11 - (3 - Math.abs(i)), 4); } }); }

  /* ---- THE POLES ---- */
  var WOOD = ['#c87c64', '#94504c', '#5c2c40', '#e8a884'];
  function mast(g, x, y0, y1, w, dark) {
    if (dark) { R(g, '#0c1230', x - w / 2, y0, w, y1 - y0); R(g, '#202c5c', x - w / 2, y0, 1, y1 - y0); return; }
    R(g, O, x - w / 2 - 1, y0 - 1, w + 2, y1 - y0 + 1); R(g, WOOD[1], x - w / 2, y0, w, y1 - y0); R(g, WOOD[0], x - w / 2, y0, w * 0.55, y1 - y0); R(g, WOOD[3], x - w / 2 + 1, y0, 1, y1 - y0); R(g, WOOD[2], x + w / 2 - 2, y0, 2, y1 - y0);
    for (var y = y0 + 9, i = 0; y < y1; y += 23, i++) { R(g, WOOD[2], x - w / 2 + 3 + i % 3 * 2, y, 1, 9); if (i % 3 === 1) { R(g, '#6c7ca8', x - w / 2 - 1, y + 14, w + 2, 3); R(g, '#c4d4f4', x - w / 2 - 1, y + 14, w + 2, 1); } }
  }
  /* the arm that an owl sits on, with a glass knob for the wire on each end */
  function arm(g, x, y, w, dark) {
    if (dark) { R(g, '#0c1230', x - w, y, w * 2, 6); R(g, '#26346a', x - w, y, w * 2, 1); return; }
    R(g, O, x - w - 1, y - 1, w * 2 + 2, 8); R(g, WOOD[1], x - w, y, w * 2, 6); R(g, WOOD[3], x - w, y, w * 2, 2); R(g, WOOD[2], x - w, y + 5, w * 2, 1);
    for (var s = -1; s < 2; s += 2) { R(g, '#3c8c94', x + s * (w - 3) - 2, y - 6, 5, 6); R(g, '#a4f0e8', x + s * (w - 3) - 2, y - 6, 2, 5); oval(g, '#ffffff', x + s * (w - 10), y - 1, 4, 1); }
  }
  /* a wire that hangs through a bit; at(u) is a point on it */
  function wireAt(a, b, u) { var s = Math.min(26, Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.12); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 4 * u * (1 - u) * s]; }
  function wire(g, a, b, ox, dark) { var n = Math.max(4, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12)), p = a, q, i; for (i = 1; i <= n; i++) { q = wireAt(a, b, i / n); line(g, dark ? '#1c2854' : '#5c3454', p[0] - ox, p[1], q[0] - ox, q[1], dark ? 1 : 2); if (!dark) line(g, '#ffe8f0', p[0] - ox, p[1] - 1, q[0] - ox, q[1] - 1, 1); p = q; } }

  /* ---- OWLS WITH A WING. col, row: the wing's height there; d: which way it goes; the wing is three and a half tiles long ---- */
  var LEN = 60, IN = 8, LOWER = 15;
  function add(M, col, row, d, o) {
    var q = Object.assign({ x: col * T + 8, y: row * T + LOWER, wy: row * T, d: d, v: 0, a: 0, hold: 0, fold: 0, t: 0, pop: 0, mood: '', mt: 0, dip: 0, foot: 24 * T, mw: 12, i: M.s.ow.length }, o);
    q.m = F.pad(M, d > 0 ? q.x + IN : q.x - IN - LEN, q.wy, LEN, function (m) { m.off = q.a < 0.72; }, { off: true, owl: q });
    q.f = F.thing(M, 'shushowl', q.x, q.foot, { o: q, on: function () { q.lit = 1; q.pop = 16; } }); q.f.h = q.foot - q.y + 40; q.f.w = 40; M.s.ow.push(q); return q;
  }
  F.find('shushowl', { w: 40, h: 60, still: 1, on: function () {}, pic: function (f) { var M = F.cur(), o = f.o; if (!M.pan || M.pan.ok) return null; if (o.ph) return o.ph; var H = Math.min(700, f.y - o.y + 60), q = F.canvas(140, H), g = q[1]; if (!o.arm) mast(g, 70, 56, H, o.mw, false); arm(g, 70, 56, 20, false); var a = o.a, m = o.mood; o.a = o.no ? 0 : 1; wing(g, o, 70 + o.d * 6, 32 - LOWER, false); g.drawImage(owl(o.v, 'up', 0), 43, 9); o.a = a; o.mood = m; return o.ph = q[0]; } });
  function hold() { return 6 * BEAT * (F.B.easy ? 1.34 : 1); }
  var HEY = [['Yes?', 'Hm?', 'Well?'], ['Mind the muffs.', 'These are new.', 'Careful!'], ['Mmwhat...', 'I\'m up.', '...hm?'], ['Who knocks?', 'Eh?', 'Speak up.'], ['Eep!', 'Oh! Hi.', 'Me?'], ['Row nine...', 'Quick, then.', 'One moment.']], TWO = [['TWO knocks. Rude.', 'Once is enough.'], ['My MUFFS!', 'Well!'], ['Night.', 'Zzz.'], ['Hmpf!', 'In my day...'], ['EEP!', 'Eep!'], ['Lost my place!', 'Now look.']];
  function word(M, o, w, c, t) { F.say(o.x, o.y - 46, w, c || '#ffd9b0', t || 50, 11); }
  /* somebody knocked, and it has reached this owl. on: it only ran on to here */
  function knock(M, o, on) {
    if (!o || o.vote || o.end) return; o.lit = 1;
    if (o.hold > 0) {
      if (on) { o.hold = Math.max(o.hold, hold()); o.fold = 0; return; }
      o.hold = Math.min(o.hold, BEAT + 6); o.fold = 1; o.mood = 'shut'; o.mt = 90; o.twice = (o.twice || 0) + 1; M.s.two = o; word(M, o, TWO[o.v][o.twice % 2], '#ffb0a8', 60); F.tone(260, 0.12, 'square', 0.03, 160); if (o.next) run(M, o, o.next, 1); return;
    }
    o.n = (o.n || 0) + 1; o.hold = o.first && o.n === 1 ? 560 : hold() * (o.long || 1); o.fold = 0; o.mood = 'what'; o.mt = 40; o.t = 0; F.tone(420 + o.v * 60, 0.16, 'triangle', 0.07, 700 + o.v * 60); if (!(o.first && o.n === 1)) word(M, o, HEY[o.v][o.n % 3]);
    F.ring(M, o.x + o.d * 24, o.wy + 8, { max: 5.6 * T, v: 5, c: '255,240,200' }); F.B.dust(o.x + o.d * 40, o.wy + 4, 4, 'rgba(255,240,240,.9)');
  }
  /* the knock runs along the wire. from: an owl, or [x, y] on a floor and the pole where the wire begins */
  function run(M, from, to, on) { var p = []; if (Array.isArray(from)) { p.push([from[0], from[1]]); p.push([from[2], from[1]]); p.push([from[2], from[3]]); } else p.push([from.x, from.y - 4]); M.s.run.push({ p: p, w: 1, to: to, on: on, k: 0, u: 0 }); F.tone(180, 0.1, 'triangle', 0.08, 520); }
  function runs(M) {
    var S = M.s; S.run.forEach(function (q) {
      var v = 9; while (v > 0 && !q.done) {
        if (q.k < q.p.length - 1) { var a = q.p[q.k], b = q.p[q.k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (q.k === 0) v *= 1.6; if (q.u + v / l >= 1) { v -= (1 - q.u) * l; q.u = 0; q.k++; q.x = b[0]; q.y = b[1]; } else { q.u += v / l; q.x = a[0] + (b[0] - a[0]) * q.u; q.y = a[1] + (b[1] - a[1]) * q.u; v = 0; } }
        else { var s = q.p[q.p.length - 1], e = [q.to.x, q.to.y - 4], n = Math.hypot(e[0] - s[0], e[1] - s[1]) || 1; q.u += Math.max(v, n / 26) / n; v = 0; if (q.u >= 1) { q.done = 1; knock(M, q.to, q.on); } var z = wireAt(s, e, Math.min(1, q.u)); q.x = z[0]; q.y = z[1]; }
      }
      if (!F.B.lite && !q.done) F.B.part(q.x, q.y, { vx: 0, vy: 0.2, g: 0.02, life: 14, size: 2, color: '#ffe9a0' });
    }); S.run = S.run.filter(function (q) { return !q.done; });
  }
  /* the wing, one column after the other, six feathers: with every beat one of them goes dark */
  function wing(g, o, x, y, dark) {
    var f = FEA[o.v], a = o.a, i, u, X, Y, h, k, w, L = LEN + IN, late = o.hold > 0 && o.hold < BEAT * 1.6 && !o.vote, left = o.vote || o.hold > 900 ? 9 : Math.ceil(o.hold / hold() * 6), t = F.B.frame; if (a < 0.04) return;
    var tip = o.vote === 1 ? '#ffd23c' : o.vote === 2 ? '#7af0c0' : '#fff0a0';
    for (i = 0; i < L; i++) {
      u = i / L; X = x + o.d * (i * (0.3 + 0.7 * a)); Y = y + (1 - a) * i * 0.95 + o.dip * u * u * 1.4 + (late ? Math.sin(t * 1.3 + i * 0.12) * 1.2 * u : 0) + Math.pow(u, 3) * 2; k = Math.floor(i / L * 6); w = (i / L * 6) % 1; h = 15 - 5 * u + 4 * Math.sin(w * 3.14) - (i < 4 ? 3 - i : 0);
      if (dark) { R(g, '#0d1431', X, Y, 1, h); R(g, '#2a3b74', X, Y, 1, 1); continue; }
      R(g, O, X, Y - 1, 1, h + 2); R(g, f[1], X, Y, 1, h); R(g, f[0], X, Y, 1, h * 0.62); R(g, f[2], X, Y, 1, 2); if (w < 0.12) R(g, f[1], X, Y + 3, 1, h - 3); R(g, k < left ? tip : f[1], X, Y + h - 3, 1, 3);
    }
  }
  function look(o, P) { var d = P.x + 5 - o.x; return Math.abs(d) < 14 ? 0 : d > 0 ? 1 : -1; }
  function owlDraw(M, g, o, ox, dark) {
    var x = Math.round(o.x - ox), y = o.y, P = F.B.P; arm(g, x, y + 24, 20, dark); if (o.spk) return;
    if (dark) { wing(g, o, x + o.d * 6, o.wy, true); g.drawImage(F.night('q3o' + o.v, owl(o.v, 'up', 0)), x - 27, y - 23); return; }
    var m = o.sleep ? 'zz' : o.mt > 0 && o.mood ? o.mood : o.vote || o.a > 0.3 ? 'up' : o.idle || 'zz', bob = o.pop > 0 ? Math.sin(o.pop / 16 * 3.14) * 6 : m === 'zz' ? Math.sin((F.B.frame + o.i * 37) / 24) * 0.8 : 0;
    /* what has it got under the other one? */
    if (o.glow !== 0) { var gl = 0.5 + 0.2 * Math.sin(F.B.frame / 17 + o.i); F.B.glowDisc(x - o.d * 17, y + 10, 11, 'rgba(255,214,110,.95)', gl); }
    var p = owl(o.v, m, m === 'up' || m === 'what' ? look(o, P) : 0); g.drawImage(p, x - 27, Math.round(y - 23 - bob));
    oval(g, FEA[o.v][1], x - o.d * 16, y + 9 - bob, 4, 9); oval(g, mix(FEA[o.v][0], FEA[o.v][1], 0.4), x - o.d * 16, y + 7 - bob, 3, 8); if (o.glow !== 0) for (var i = 0; i < 3; i++) R(g, '#ffe27a', x - o.d * 13 - (o.d < 0 ? 1 : 0), y + 4 + i * 5 - bob, 1, 2);
    if (o.a > 0.04) wing(g, o, x + o.d * 6, o.wy, false); else { oval(g, FEA[o.v][1], x + o.d * 16, y + 9 - bob, 4, 9); oval(g, mix(FEA[o.v][0], FEA[o.v][1], 0.4), x + o.d * 16, y + 7 - bob, 3, 8); }
  }
  /* two eyes in the dark. Everybody has somebody looking at him */
  function eyes(g, x, y, l, i, big) { var u = (F.B.frame + i * 53) % 190; if (u < 7) return; for (var s = -1; s < 2; s += 2) { disc(g, '#c88a20', x + s * 7, y, big ? 5 : 3.4); disc(g, '#ffd84a', x + s * 7, y - 0.5, big ? 4 : 2.6); R(g, O, x + s * 7 + l * 1.6 - 1, y - 2, 2, 3); } }

  /* ---- THE PLACE: nothing but poles, one behind the other, as far as one can see, and on nearly every one somebody round ---- */
  function wood(k, dark) {
    return F.pic('q3wood' + k + (dark ? 'n' : ''), 420, 620, function (g) {
      var A = F.AIR.rose, s = [0.5, 0.8, 1.25][k], haze = [0.76, 0.58, 0.4][k], n = [13, 9, 5][k], i, p = null, col = function (a) { return mix(a, A.sky[3], haze); }, P = [];
      for (i = 0; i < n; i++) P.push([Math.round((i + 0.5) * 420 / n + F.hash(i, k + 3) % 16 - 8), 60 + F.hash(i, k * 7 + 1) % 90 - k * 14]);
      for (i = 0; i <= n; i++) { var a = P[i % n], b = P[(i + 1) % n], x0 = a[0] + (i >= n ? 420 : 0) - (i === n ? 0 : 0), x1 = b[0] + (i + 1 >= n ? 420 : 0); if (i === n) { x0 = P[n - 1][0] - 420; x1 = P[0][0]; a = P[n - 1]; b = P[0]; } for (var z = -1; z < 2; z += 2) { var m = 16, q0 = null; for (var j = 0; j <= m; j++) { var u = j / m, q = [x0 + z * 9 * s + (x1 - x0) * u, a[1] + 6 * s + (b[1] - a[1]) * u + 4 * u * (1 - u) * 22 * s]; if (q0) line(g, dark ? ['#0c1128', '#0f1632', '#131c3e'][k] : col('#4c2448'), q0[0], q0[1], q[0], q[1], 1); q0 = q; } } }
      P.forEach(function (q, i) {
        var x = q[0], y = q[1], w = Math.max(2, Math.round(7 * s)), c1 = dark ? ['#080c1f', '#0a0f27', '#0d1430'][k] : col('#8c4a50'), c2 = dark ? ['#0e1530', '#121b3c', '#1a2650'][k] : col('#e09a80'), c3 = dark ? c1 : col('#54283e'), sn = dark ? c2 : col('#ffffff'), aw = Math.round((12 + F.hash(i, 9) % 5) * s);
        R(g, c1, x - w / 2, y, w, 600); R(g, c2, x - w / 2, y, Math.max(1, w * 0.3), 600); R(g, c3, x + w / 2 - Math.max(1, w * 0.25), y, Math.max(1, w * 0.25), 600);
        for (var r = 0; r < 1 + F.hash(i, k) % 2; r++) { var yy = y + 5 * s + r * 15 * s; R(g, c1, x - aw, yy, aw * 2, 3 * s); R(g, sn, x - aw, yy - 1, aw * 2, Math.max(1, s)); for (var e = -1; e < 2; e += 2) R(g, dark ? c2 : col('#6cd0c8'), x + e * (aw - 2) - 1, yy - 4 * s, 2 * s, 3 * s); }
        if (F.hash(i, k + 21) % (k > 1 ? 2 : 3)) { var rr = [7, 7.6, 7.4][k] * s, f = FEA[F.hash(i, 4) % 6], oy = y - rr + 2; for (e = -1; e < 2; e += 2) poly(g, dark ? c1 : col(f[1]), [[x + e * rr * 0.4, oy - rr * 0.8], [x + e * rr * 1.05, oy - rr * 1.35], [x + e * rr * 0.95, oy - rr * 0.2]]); if (dark) { disc(g, c2, x, oy, rr); disc(g, c1, x + 0.6, oy + 0.6, rr - 0.6); } else { disc(g, col(f[1]), x, oy, rr); disc(g, col(f[0]), x - s, oy - s, rr - s); oval(g, col(f[2]), x, oy + rr * 0.45, rr * 0.55, rr * 0.45); for (e = -1; e < 2; e += 2) { disc(g, col('#ffd84a'), x + e * 3.4 * s, oy - 2 * s, 2.2 * s); R(g, col(O), x + e * 3.4 * s - s / 2, oy - 2.6 * s, Math.max(1, s), Math.max(1, 1.6 * s)); oval(g, col(f[3]), x + e * rr, oy, 2 * s, 4 * s); } for (e = -1; e < 1; e += 0.08) R(g, col(f[3]), x + e * rr, oy - Math.sqrt(1 - e * e) * rr - s, 1, Math.max(1, 1.6 * s)); } }
      });
    }, true);
  }
  function far(M, g, dark, ox, cy, y0, h) {
    var W2 = F.B.W, k, x, y, i; if (!dark) {
      /* the sun has only just gone: long flat clouds, and what is left of it */
      var X = Math.round(W2 * 0.62 - ox * 0.012), Y = Math.round(cy + 128 - cy * 0.05); for (i = 5; i >= 0; i--) disc(g, ['#ffe6b8', '#ffd0a0', '#f8a890', '#dc8090', '#b86488', '#8c4c80'][i], X, Y, 26 + i * i * 2.2 + i * 6);
      for (i = 0; i < 9; i++) { var cw = 90 + F.hash(i, 3) % 130, cx = ((F.hash(i, 5) % 620 - ox * 0.02 + F.B.frame * 0.02) % 620 + 620) % 620 - 100, yy = Y - 74 + i * 15; R(g, i % 2 ? 'rgba(255,196,170,.5)' : 'rgba(120,60,120,.55)', cx, yy, cw, 3); R(g, i % 2 ? 'rgba(255,196,170,.5)' : 'rgba(120,60,120,.55)', cx + 14, yy - 2, cw * 0.6, 2); R(g, i % 2 ? 'rgba(255,196,170,.5)' : 'rgba(120,60,120,.55)', cx + 30, yy + 3, cw * 0.7, 2); }
    }
    for (k = F.B.lite ? 1 : 0; k < 3; k++) { var p = ox * [0.08, 0.19, 0.38][k]; y = Math.round(cy + [58, 62, 40][k] - cy * [0.1, 0.18, 0.34][k]); for (var n = Math.floor(p / 420); n * 420 - p < W2; n++) g.drawImage(wood(k, dark), Math.round(n * 420 - p), y); if (y + 618 < y0 + h) R(g, dark ? '#080c1f' : '#5c2c50', 0, y + 618, W2, y0 + h - y - 618); }
    return true;
  }
  /* the ground is the same wood, sawn off: bundles of thick old poles, tied together with rope */
  function tile(M, g, t, tx, ty, sx, sy) {
    if (t !== 1) return false; var up = function (q) { return F.B.tileAt(tx, Math.min(14, q)) === 1; }, d = 0; while (d < 40 && up(ty - d - 1)) d++; var l = ty < 15 ? F.B.tileAt(tx - 1, Math.min(14, ty)) !== 1 : F.B.tileAt(tx - 1, 14) !== 1, r = F.B.tileAt(tx + 1, Math.min(14, ty)) !== 1, v = F.hash(tx, 5), i, y, tone = v % 3, a = ['#c87c64', '#b86c5c', '#d48a6c'][tone], b = ['#94504c', '#864648', '#a05a50'][tone];
    R(g, '#3c1c34', sx, sy, T, T); R(g, b, sx + 1, sy, 14, T); R(g, a, sx + 2, sy, 7, T); R(g, '#f0b490', sx + 3, sy, 1, T); R(g, '#6c3444', sx + 12, sy, 3, T);
    for (i = 0; i < 3; i++) { var q = F.hash(tx * 3 + i, ty); if (q % 3 === 0) R(g, b, sx + 4 + q % 7, sy + q % 9, 1, 4 + q % 6); } if (F.hash(tx, ty) % 13 === 0) { oval(g, '#54283c', sx + 7, sy + 8, 3, 4); oval(g, '#2c1428', sx + 7, sy + 8, 2, 3); }
    if (d % 6 === 3 && ty < 15 || d % 9 === 3 && ty > 14) { R(g, '#8a6a4c', sx, sy + 3, T, 7); R(g, '#e8cc94', sx, sy + 3, T, 2); R(g, '#c49c68', sx, sy + 6, T, 2); for (i = 0; i < 4; i++) R(g, '#8a6a4c', sx + i * 4 + 1, sy + 3, 1, 6); }
    if (d === 0) { oval(g, '#e8b088', sx + 8, sy + 9, 7, 3); oval(g, '#b87860', sx + 8, sy + 9, 5, 2); oval(g, '#f4cca4', sx + 8, sy + 9, 3, 1); }
    if (d > 3) R(g, 'rgba(48,14,58,' + Math.min(0.8, (d - 3) * 0.065) + ')', sx, sy, T, T);
    if (d === 0) F.cap(g, sx, sy, tx, l, r); if (ty < 14 && !up(ty + 1)) { oval(g, '#3c1c34', sx + 8, sy + 13, 7, 3); F.icicles(g, sx, sy + 15, tx, 2); }
    return true;
  }

  /* ---- PARLIAMENT ---- */
  var HC = 145, FL = -7, HOUSE = [128, 162];
  function vote(M) {
    var S = M.s; S.vote = S.vote === 1 ? 2 : 1; S.vt = 0; S.votes = (S.votes || 0) + 1; F.say(HC * T + 8, -17 * T - 6, S.vote === 1 ? 'AYES!' : 'NOES!', S.vote === 1 ? '#ffd23c' : '#7af0c0', 60, 18); F.tone(S.vote === 1 ? 523 : 392, 0.3, 'triangle', 0.09, S.vote === 1 ? 784 : 294); F.tone(110, 0.12, 'square', 0.06, 70);
    S.ow.forEach(function (o) { if (!o.vote || o.vote === 3) return; if (o.vote === S.vote) { o.hold = 9e8; o.fold = 0; } else if (o.hold > 0) { o.hold = Math.min(o.hold, 42); o.fold = 1; } });
  }
  /* the benches: they go up on both sides like the rows in a theatre, and the back rows are full, too */
  var BACK = []; for (c = 0; c < 5; c++) for (var e0 = -1; e0 < 2; e0 += 2) for (var e1 = 0; e1 < 2; e1++) BACK.push({ x: HC * T + 8 + e0 * (52 + c * 62 + e1 * 27), y: (FL - 1.2 - c * 3) * T - e1 * 13, v: (c * 2 + e1 + (e0 > 0 ? 3 : 0)) % 6, s: 1 + (c + e1) % 2, d: -e0 });
  /* (duller and darker than the members in front, on whose wings one can stand) */
  function dim(v, m, l) { return F.pic('q3dim' + v + m + l, 54, 50, function (q) { q.drawImage(owl(v, m, l), 0, 0); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = 0.45; q.fillStyle = '#5a3a5c'; q.fillRect(0, 0, 54, 50); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; }, true); }
  function benches(M, g, ox, dark) {
    if (!F.seen(HOUSE[0] * T, 36 * T)) return; var S = M.s, i, s, x, y, w;
    for (i = 4; i >= 0; i--) for (s = -1; s < 2; s += 2) { x = HC * T + 8 + s * (26 + i * 62) - ox; y = (FL - i * 3) * T - 2; w = 66; var L = s > 0 ? x : x - w; R(g, dark ? '#090e24' : '#5c2446', L, y, w, 60 + i * 48); R(g, dark ? '#0b112a' : '#8c3854', L, y, w, 22); for (var k = 0; k < 8; k++) if (!dark) { disc(g, '#b04c64', L + 5 + k * 8, y + 7, 3); R(g, '#6c2848', L + 5 + k * 8, y + 13, 1, 9); } R(g, dark ? '#1a2550' : '#f0c878', L, y - 3, w, 4); R(g, dark ? '#0b112a' : '#a87840', L, y, w, 1); if (!dark) for (k = 0; k < 4; k++) R(g, '#74304c', L + 8 + k * 16, y + 26, 8, 60 + i * 40); }
    BACK.forEach(function (b, i) { var lt = S.vote === b.s && S.house, X = Math.round(b.x - ox), hop = lt ? Math.max(0, Math.sin(Math.min(1, S.vt / 16) * 3.14)) * 7 : 0, gs = S.gale > 0 ? Math.sin(F.B.frame + i) * 1.5 : 0; if (dark) { g.drawImage(F.night('q3o' + b.v, owl(b.v, 'up', 0)), X - 20 + gs, b.y - 34, 41, 38); return; }
      if (lt) for (var q = 0; q < 2; q++) { var z = X + (q ? 15 : -21); R(g, O, z, b.y - 34 - hop, 7, 18); R(g, mix(FEA[b.v][0], '#5a3a5c', 0.45), z + 1, b.y - 33 - hop, 5, 16); R(g, S.vote === 1 ? '#ffd23c' : '#7af0c0', z + 1, b.y - 33 - hop, 5, 4); }
      g.drawImage(dim(b.v, S.gale > 0 ? 'shh' : S.what > 0 ? 'what' : S.house ? 'up' : 'zz', S.house ? look(b, F.B.P) : 0), X - 20 + gs, b.y - 34 - hop, 41, 38); });
  }

  /* ---- THE WING SLIDE ---- */
  var X0 = 176 * T, X1 = 260 * T, STEP = 72, N = Math.floor((X1 - X0) / STEP), GAP = { 6: 1, 11: 1, 14: 1 };
  function slideY(x) { var u = F.clamp((x - X0) / (X1 - X0), 0, 1); return (-22 + 22.6 * (u * 0.85 + u * u * 0.15)) * T + Math.sin(u * 23) * 13 * Math.min(1, u * 8, (1 - u) * 8); }

  F.level('20-3', {
    init: function (M) {
      M.s = { ow: [], run: [], t: 0, vt: 0 }; var S = M.s, a, i, d = {};
      /* the knocking places: a floor (columns, row), the pole at its end where the wire begins, and the owl it goes to */
      S.fl = [];
      var floor = function (c0, c1, row, pole, o, r) { S.fl.push({ a: c0 * T, b: (c1 + 1) * T, y: row * T, px: pole * T + 8, o: o, reach: r }); };
      a = add(M, 22, 9, -1, { v: 0, first: 1 }); S.o1 = a; floor(0, 19, 12, 18, a);
      a = add(M, 44, 7, -1, { v: 4 }); S.o2 = a; floor(25, 36, 7, 35, a);
      a = add(M, 78, 1, -1, { v: 1, long: 1.5 }); S.o3 = a; floor(58, 60, 8, 60, a);
      d.b = add(M, 108, 6, -1, { v: 3 }); a = add(M, 100, 5, -1, { v: 2, next: d.b }); S.o4 = a; S.o5 = d.b; floor(81, 92, 4, 91, a);
      /* five up, on two masts */
      var up = [[125, -5, -1, 4], [115, -2, 1, 1], [125, 1, -1, 5], [115, 4, 1, 0], [125, 7, -1, 2]], n = null; S.up = [];
      up.forEach(function (q, k) { n = add(M, q[0], q[1], q[2], { v: q[3], next: n, foot: 24 * T, arm: k !== 0 && k !== 1, mw: 14 }); S.up.unshift(n); }); floor(111, 127, 10, 121, n);
      /* the house: ayes and noes, on both sides, one above the other */
      S.mp = []; for (i = 0; i < 4; i++) for (d = -1; d < 2; d += 2) if (d > 0 || i < 3) { a = add(M, HC + d * (3 + i * 4), FL - 3 - i * 3, d, { v: [2, 0, 4, 5, 1, 3, 0][S.mp.length], vote: 1 + i % 2, tier: i, side: d, foot: FL * T, glow: 0, mw: 10 }); S.mp.push(a); }
      a = add(M, 123, -20, 1, { v: 2, vote: 3, sleep: 1, foot: -18 * T, glow: 0 }); a.y = -18 * T - 24; a.wy = a.y - LOWER; S.mpz = a;
      /* the last one */
      S.last = add(M, 281, 0, 1, { v: 0, end: 1, foot: 4 * T, big: 1 });
      S.sl = []; for (i = 0; i < N; i++) S.sl.push({ x: X0 + (i + 1) * STEP - 6, i: i, a: 0, t: 0, v: [1, 4, 0, 5, 2, 3][i % 6], no: GAP[i], y: 0, wy: 0, d: -1, foot: 0, slide: 1, mw: 8 });
      S.sl.forEach(function (o) { o.y = slideY(o.x) + 2; o.wy = o.y - LOWER; o.foot = o.y + 320; var t = F.thing(M, 'shushowl', o.x, o.foot, { o: o }); t.h = 340; t.w = 40; t.lit = 1; });
      S.sm = F.pad(M, X0 - 8, slideY(X0), X1 - X0 + 8, function (m) { var P = F.B.P, x = P ? P.x + 5 : 0; m.y = slideY(x) - 1; var i = Math.floor((x - X0) / STEP); m.off = !S.go || !!GAP[i] && (x - X0) % STEP < STEP - 14 || x > X1 + 6; }, { off: true, slide: 1 });
    },
    start: function () { var g = F.B.gold(); if (g) g.y = 9999; },
    slam: function (M, x, y) { return false; },
    /* a stamp, his or Same's: is there a wire where he stands? */
    ring: function (M, q) {
      var S = M.s, y = q.y + 4, hit = null, i; if (q.c === '255,240,200') return;
      S.ow.forEach(function (o) { if (!o.vote && !o.end && q.x > o.m.x - 8 && q.x < o.m.x + LEN + 8 && Math.abs(y - o.wy) < 9 && (o.a > 0.5 || q.who === 'same')) hit = o; });
      if (hit) { hit.dip = 6; if (hit.next) run(M, hit, hit.next); }
      else for (i = 0; i < S.fl.length; i++) { var f = S.fl[i]; if (q.x > f.a - 6 && q.x < f.b + 6 && Math.abs(y - f.y) < 9) { run(M, [q.x, y - 3, f.px, f.y - 26], f.o); break; } }
      /* on the bench of the one who's asleep: only his own post counts */
      if (Math.abs(y + 18 * T) < 9 && q.x > 121 * T && q.x < 127.5 * T) { var z = S.mpz; z.n = (z.n || 0) + 1; if (z.wake) { } else if (z.n > 1 && S.t - z.at < 200) { z.wake = 1; z.wt = 0; z.sleep = 0; z.hold = 9e8; z.mood = 'what'; z.mt = 60; F.say(z.x, z.y - 50, 'HM? AYE!', '#ffd23c', 90, 16); F.tone(330, 0.4, 'triangle', 0.1, 880); S.gold = F.B.gold(); F.B.confetti(); S.vote === 1 || vote(M); } else F.say(z.x, z.y - 44, 'Mm... five more minutes...', '#d0e0ff', 80, 10); z.at = S.t; return; }
      if (S.house !== 2 && q.x > HOUSE[0] * T && q.x < HOUSE[1] * T + 40 && y <= FL * T + 9 && y > -20.5 * T) {
        if (!S.house) { S.house = 1; S.what = 70; F.ring(M, q.x, y, { max: 24 * T, v: 5, c: '255,240,200' }); for (i = 0; i < BACK.length; i += 3) F.say(BACK[i].x, BACK[i].y - 44 - i % 2 * 10, 'What?', '#ffd9b0', 60, 11); F.soon(9); vote(M); }
        else vote(M);
      }
    },
    stay: function (M) { var S = M.s; if (!S.stayed) { S.stayed = 1; } },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, X = (P.x + 5) / T, Y = (P.y + P.h) / T, Q = M.same, i, o; S.t++; S.vt++; if (S.what > 0) S.what--; runs(M);
      for (i = 0; i < S.ow.length; i++) {
        o = S.ow[i]; o.t++; if (o.mt > 0) o.mt--; if (o.pop > 0) o.pop--; if (o.hold > 0 && !o.end) o.hold--; o.a = F.clamp(o.a + (o.hold > 0 ? 0.1 : -0.09), 0, 1); o.dip *= 0.88;
        var on = P.rideM === o.m && P.onGround; if (on && !o.on) { o.dip = 5; F.tone(240, 0.08, 'sine', 0.06, 180); if (!B.lite) for (var k = 0; k < 3; k++) B.part(P.x + 5 + k * 4 - 4, o.wy, { vx: (k - 1) * 0.5, vy: -0.6, g: 0.03, life: 40, size: 2, color: FEA[o.v][2] }); } o.on = on;
        if (o.hold > 0 && o.hold < 9e7 && o.hold % BEAT === 0 && Math.abs(o.x - P.x) < 260) F.tone(o.hold < BEAT * 2.5 ? 980 : 740, 0.03, 'square', 0.014);
        if (o.hold === 1 && !o.vote && !o.fold) { o.mood = o.v === 1 ? 'smug' : 'shh'; o.mt = 60; }
      }
      /* the last beat of a wing that he is standing on: a kind one waits a moment, on Easy */
      if (B.easy) S.ow.forEach(function (o) { if (o.on && o.hold === 8 && !o.kind) { o.kind = 1; o.hold = 40; } });
      if (S.t === 50) F.soon(0); if (S.o1.n && !S.hi) { S.hi = 1; F.soon(1, 2, 3); S.o1.mt = 400; } if (S.hi === 1 && M.said[3]) { S.hi = 2; S.o1.mood = 'shh'; S.o1.mt = 100; S.o1.hold = Math.min(S.o1.hold, 120); }
      if (S.two && !S.told && X > 46.5 && P.onGround) { S.told = 1; M.cq = M.cq.filter(function (k) { return k > 3; }); F.soon(4, 5); }
      if (Q && Q.met && !S.sees && X > 28) { S.sees = 1; word(M, S.o2, '...', '#fffbe0', 60); }
      M.call = Q.stay && X > 81 && X < 128 && Y < 11 ? 1 : 0;
      if (S.o4.twice && S.o5.n && !S.pass) { S.pass = 1; F.soon(7); }
      if (S.house === undefined && X > 129.5 && Y < -6.5 && P.onGround) { S.house = 0; F.soon(8); if (Q.stay) F.come(M); M.canStay = false; } if (S.house === 0 || S.house === 1) { if (Q.stay && X > 129) F.come(M); }
      if (X > 162 || X < 128) M.canStay = X < 128;
      /* the member who's asleep */
      if (S.house && !S.saw && Y < -14 && X < 137) { S.saw = 1; F.soon(15); }
      o = S.mpz; if (o.wake && ++o.wt < 999) { if (S.gold && !S.gold.got) { var gt = Math.min(1, o.wt / 40); S.gold.x = o.x + 38 * gt; S.gold.y = o.wy - 15 - Math.sin(gt * 3.14) * 36; } if (S.gold && S.gold.got && S.house === 1) { S.house = 2; S.bench = 60; } }
      /* somebody is standing on the back bench */
      if (S.house === 1 && P.onGround && P.rideM && P.rideM.owl && P.rideM.owl.vote && P.rideM.owl.tier === 3) { S.house = 2; S.bench = 1; S.keep = P.rideM.owl; }
      if (S.keep) S.keep.hold = 9e8;
      if (S.bench) { S.bench++; if (S.bench === 3 || S.bench === 62) { if (!S.hush) { S.hush = 1; M.cq = []; } S.what = 9999; F.ring(M, P.x + 5, P.y + 10, { max: 20 * T, v: 5, c: '255,240,200' }); F.soon(10); } if (S.bench === 90) F.soon(11); var ln = B.line ? String(B.line() || '') : ''; if (ln.indexOf('small and') >= 0) S.h13 = (S.h13 || 0) + 1;   /* he gets as far as "small and", and then the whole house answers */
        if (S.bench > 90 && (S.h13 >= 44 || S.bench > 420) && !S.gale) { S.gale = 1; M.cq = []; M.said[11] = 1; S.gx = P.x; S.gy = P.y; S.what = 0; S.keep = null; S.ow.forEach(function (o) { if (o.vote && !o.sleep) { o.hold = 9e8; o.fold = 0; } }); F.tone(5000, 1.4, 'sawtooth', 0.02, 1500); F.tone(3300, 1.4, 'sawtooth', 0.02, 900); B.shake(7); B.SFX.whoosh && B.SFX.whoosh(); } }
      if (S.gale) { S.gale++; var gN = 84, u = Math.min(1, (S.gale - 10) / gN); if (u > 0 && u < 1 || S.gale < 12) { u = Math.max(0, u); P.x = S.gx + (171.5 * T - S.gx) * u; P.y = S.gy + (-22 * T - 18 - S.gy) * u - Math.sin(u * 3.1416) * 66; P.vx = 0; P.vy = 0; P.onGround = false; P.rideM = null; P.slam = null; P.springy = true; if (S.gale % 2 && !B.lite) for (i = 0; i < 3; i++) B.part(P.x - 60 + i * 30, P.y + 20 + (S.gale * 7 + i * 31) % 60, { vx: 6, vy: -2.4, g: 0, life: 16, size: 2, color: '#ffffff' }); if (S.gale === 40) F.ring(M, 160 * T, -20 * T, { max: 20 * T, v: 6, c: '255,240,200' }); } else if (u >= 1) { S.gale = 0; S.bench = 0; S.house = 3; S.vote = 0; P.vy = 1; } }
      if (S.house === 3 && !S.closed) { S.closed = 1; S.ow.forEach(function (o) { if (o.vote) o.hold = 30; }); }
      if (S.house >= 2 && !S.gale && !S.bench && X < 163 && X > 128 && Y > -21 && P.onGround) { S.house = 1; }   /* he came back down */
      slide(M, S, P, X, Y);
      /* the last one */
      o = S.last; if (X > 274 && P.onGround && !S.end) { S.end = 1; F.ring(M, o.x, 3 * T, { max: 19 * T, v: 5, c: '255,240,200' }); F.soon(12, 13, 14); o.mood = 'what'; o.mt = 120; }
      if (S.end === 1 && M.said[13]) { S.end = 2; o.mood = 'up'; o.idle = 'smug'; S.et = 0; } if (S.end === 2) { S.et++; if (M.said[14] && !B.line() && !M.cq.length && S.et > 60 && P.onGround && !B.L.cleared) { S.end = 3; S.et = 0; whole(M); M.picY = -30; F.picture(M, 2.4); } }
      if (S.end === 3 && !M.pan) { S.et++; o.idle = 'what'; if (S.et === 40) F.say(o.x, o.y - 46, '...', '#ffd9b0', 70, 14); if (S.et > 130) o.idle = 'shh'; }
    },
    fell: function (M, n) { var S = M.s; if (S.go) { S.gt = 0; } if (n === 2 && M.safe && M.safe.x < 82 * T && !M.said[6]) { } },
    lead: function (M) { return M.s.go && M.s.fast ? 70 : 0; },
    /* the whole house in the picture, while he's down on its floor */
    hall: function (M) { var P = F.B.P, X = (P.x + 5) / T; return M.s.house === 1 && X > 134 && X < 157 && P.y > -13 * T ? HC * T + 8 - F.B.W / 2 : null; },
    cam: function (M) { var P = F.B.P; return M.s.house === 1 && P.onGround && !P.rideM && P.y > -9 * T && P.x > 133 * T && P.x < 158 * T ? FL * T - 200 : null; },
    sky: function (M, g, dark, ox, cy, y0, h) { return far(M, g, dark, ox, cy, y0, h); },
    tile: tile,
    back: function (M, g, ox, dark) {
      var S = M.s; benches(M, g, ox, dark);
      S.ow.forEach(function (o) { if (!o.arm && F.seen(o.x - 10, 20)) mast(g, Math.round(o.x - ox), o.y + 24, o.foot + (o.foot > 300 ? 260 : 0), o.mw, dark); });
      S.ow.forEach(function (o) { if (o.next) wire(g, [o.x, o.y + 18], [o.next.x, o.next.y + 18], ox, dark); });
      S.fl.forEach(function (f) { wire(g, [f.px, f.y - 26], [f.o.x, f.o.y + 18], ox, dark); });
      if (F.seen(X0 - 40, X1 - X0 + 80)) S.sl.forEach(function (o) { if (!F.seen(o.x - 60, 120)) return; var y = slideY(o.x) + 26; mast(g, Math.round(o.x - ox), y, y + 700, 8, dark); });
    },
    front: function (M, g, ox, dark) {
      var S = M.s, i, x; S.fl.forEach(function (f) { x = Math.round(f.px - ox); if (!F.seen(f.px - 10, 20)) return; mast(g, x, f.y - 22, f.y, 6, dark); R(g, dark ? '#16204a' : '#3c8c94', x - 3, f.y - 30, 6, 8); R(g, dark ? '#2a3b74' : '#a4f0e8', x - 3, f.y - 30, 2, 7); });
      for (i = S.ow.length - 1; i >= 0; i--) { var o = S.ow[i]; if (F.seen(o.x - 90, 180)) owlDraw(M, g, o, ox, dark); }
      if (F.seen(HC * T - 60, 120)) { x = HC * T + 8 - ox; mast(g, x, -13 * T, FL * T, 14, dark); if (dark) { R(g, '#0d1431', x - 22, -14 * T + 6, 44, 18); R(g, '#24346a', x - 22, -14 * T + 6, 44, 1); g.drawImage(F.night('q3sp', speaker('up')), x - 33, -14 * T - 50); } else { g.drawImage(speaker(S.gale ? 'shh' : S.what > 0 ? 'what' : S.house ? 'up' : 'zz'), x - 33, -14 * T - 50); R(g, O, x - 25, -14 * T + 4, 50, 20); R(g, '#8c3854', x - 24, -14 * T + 5, 48, 18); R(g, '#f0c878', x - 24, -14 * T + 5, 48, 3); var gv = S.vt < 12 ? 5 : 0; R(g, '#5c2c40', x + 8, -14 * T - 5 + gv, 12, 7); R(g, '#c87c64', x + 8, -14 * T - 5 + gv, 12, 3); R(g, '#c87c64', x + 13, -14 * T + 1 + gv, 2, 5 - gv); } }
      /* the sign over the door */
      if (F.seen(128 * T, 90)) { x = 129 * T - ox; mast(g, x + 6, -11 * T, FL * T, 4, dark); mast(g, x + 74, -11 * T, FL * T, 4, dark); R(g, dark ? '#1a2550' : O, x - 1, -12 * T - 1, 82, 26); R(g, dark ? '#0d1431' : '#fff4dc', x, -12 * T, 80, 24); if (!dark) { F.text(g, 'PARLIAMENT', x + 40, -12 * T + 8, '#8c3854', 11, false); F.text(g, 'please shush', x + 40, -12 * T + 18, '#5c3454', 9, false); } }
      if (F.seen(X0 - 40, X1 - X0 + 80)) for (i = 0; i < S.sl.length; i++) slideOwl(M, g, S.sl[i], ox, dark);
      /* the heap of snow at the bottom */
      if (F.seen(259 * T, 200)) { x = 266 * T - ox; var hp = S.poof ? 11 : 20; for (i = -56; i <= 56; i++) { var hh = Math.round(hp * Math.sqrt(1 - i * i / 3249) - (S.poof ? 5 * Math.exp(-i * i / 200) : 0)); if (hh > 0) { R(g, dark ? '#0d1431' : F.SNOW[2], x + i, 4 * T - hh, 1, hh + 4); if (!dark) { R(g, F.SNOW[1], x + i, 4 * T - hh, 1, hh * 0.7 + 1); R(g, '#ffffff', x + i, 4 * T - hh, 1, 3); } else R(g, '#24346a', x + i, 4 * T - hh, 1, 1); } } }
    },
    mid: function (M, g, ox) {
      var S = M.s, P = F.B.P; S.ow.forEach(function (o) { if (o.sleep || !F.seen(o.x - 20, 40) || F.lit(o.x, o.y)) return; eyes(g, Math.round(o.x - ox) + 1, o.y - 2, look(o, P), o.i); });
      if (S.house === undefined || S.house === 0) BACK.forEach(function (b, i) { if (F.seen(b.x - 20, 40) && !F.lit(b.x, b.y - 10) && i % 2) eyes(g, Math.round(b.x - ox), b.y - 18, look(b, P), i); });
      if (F.B.lite) return; var z = S.mpz; if (z.sleep && F.seen(z.x, 20)) { var u = (S.t % 120) / 120; F.text(g, u < 0.5 ? 'z' : 'Z', z.x + 16 + u * 18 - ox, z.y - 26 - u * 26, 'rgba(220,235,255,' + (1 - u).toFixed(2) + ')', 9 + Math.round(u * 6), false); }
    },
    over: function (M, g, ox) {
      var S = M.s, P = F.B.P, i; S.run.forEach(function (q) { if (q.x == null) return; F.B.glowDisc(Math.round(q.x - ox), Math.round(q.y), 14, 'rgba(255,230,140,.95)', 0.9); disc(g, '#fffbe0', q.x - ox, q.y, 3); });
      if (!S.o1.n && M.idle > 110 && P.x > 9 * T && P.x < 21 * T) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP');
      if (S.gale > 0) { var sc = F.B.seen || [0, F.B.W], gw = F.clamp((sc[1] - sc[0]) / 15, 20, 30), gk = Math.min(1, S.gale / 8) * (S.gale > 78 ? Math.max(0, 1 - (S.gale - 78) / 14) : 1); for (i = 0; i < 12; i++) { g.globalAlpha = gk; F.text(g, i < 11 ? (i ? 'H' : 'S') : '!', (sc[0] + sc[1]) / 2 + (i - 5.5) * gw * 1.05, Math.round(F.B.camY) + 156 + Math.sin(S.gale / 3 + i * 0.7) * 5, i % 2 ? '#ffffff' : '#ffe8c8', gw * 1.25); } g.globalAlpha = 1; }
      if (S.gale > 0) for (i = 0; i < 26; i++) { var x = ((i * 97 + F.B.frame * 13) % (F.B.W + 120)) - 60, y = Math.round(F.B.camY) + (i * 53) % 240; R(g, 'rgba(255,255,255,.6)', x, y - x * 0.12, 34 + i % 3 * 14, 1); }
    },
    look: function (M) { var S = M.s; return { s: { up: S.ow.map(function (o) { return o.hold > 0 ? (o.hold > 9999 ? 'V' : Math.round(o.hold)) : 0; }).join(' '), house: S.house, vote: S.vote, gale: S.gale, bench: S.bench, go: S.go, end: S.end, runs: S.run.length, a4: S.o4.a, a5: S.o5.a, gold: S.gold ? [S.gold.x, S.gold.y] : 0, zn: S.mpz.n } }; }
  });
  /* for the last picture: the light reaches down between the poles, too, so that nothing is bitten off */
  function whole(M) { for (var c = 104; c < 292; c += 5) { var y0 = c > 176 && c < 260 ? slideY(c * T) - 2 * T : c < 128 ? 0 : -14 * T; for (var y = y0; y < 24 * T; y += 6 * T) F.paint(M, c * T, y, 8 * T); } }
  function slide(M, S, P, X, Y) {
    var B = F.B, x = P.x + 5, i, o; if (!S.go && X > 170 && Y < -21 && P.onGround) S.go = 1; if (!S.go) return;
    var on = P.rideM === S.sm && P.onGround; if (X < 175 || X > 262) { if (!on) S.fast = 0; }
    if (on) { S.fast = 1; S.down = (S.down || 0) + 1; i = (x - X0) % STEP; var g = Math.floor((x - X0) / STEP); if (!GAP[g] && !GAP[g + 1] && (!GAP[g + 2] || i < 40)) M.safe = { x: P.x, y: P.y - 6 }; if (S.t % 3 === 0) B.dust(P.x, P.y + P.h, 1, 'rgba(255,240,245,.9)'); }
    if (S.fast && !M.lift && !P.dead) P.x += Math.max(0, (B.easy ? 3.6 : 4.3) - Math.max(0, P.vx)) * (P.vx < -0.5 ? 0.6 : 1);
    if (S.fast && P.onGround && !on) S.fast = 0; if (M.lift) S.fast = 0;
    for (i = 0; i < S.sl.length; i++) { o = S.sl[i]; if (o.no) { o.a = Math.max(0, o.a - 0.1); continue; } var d = o.x - x, open = d < 230 && d > -110; if (open && !o.t && d < 60 && S.fast) { o.t = 1; F.say(o.x, slideY(o.x) - 48, 'Shh!', i % 2 ? '#ffd9b0' : '#fff4dc', 34, 11); F.tone(2600 + i % 3 * 400, 0.09, 'sawtooth', 0.012, 1400); F.chime([67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64][i % 18] + 0, 0.7); } o.a = F.clamp(o.a + (open ? 0.12 : -0.08), 0, 1); }
    /* into the snow */
    if (!S.poof && X > 261 && X < 272 && P.onGround && S.down) { S.poof = 1; B.dust(P.x + 5, P.y + P.h, 16, 'rgba(255,255,255,.95)'); B.shake(4); B.haptic(16); F.say(P.x + 5, P.y - 20, 'POOF.', '#ffffff', 60, 16); F.tone(160, 0.3, 'sine', 0.12, 60); F.ring(M, P.x + 5, P.y + 10, { max: 20 * T, v: 6, c: '255,240,200' }); }
    if (S.fast && S.t % 14 === 0) F.ring(M, x + 90, P.y, { max: 13 * T, v: 14, c: '255,240,200' });
  }
  /* on the slide every wing is a piece of the way down */
  function slideOwl(M, g, o, ox, dark) {
    if (!F.seen(o.x - STEP - 20, STEP + 60)) return; var f = FEA[o.v], x1 = o.x, a = o.a, i, Y, X, hh, y = slideY(o.x) + 2, m = o.no ? 'smug' : a > 0.5 ? (o.x < F.B.P.x ? 'shh' : 'up') : 'zz', bx = Math.round(o.x - ox);
    arm(g, bx, y + 23, 16, dark); if (dark) g.drawImage(F.night('q3o' + o.v, owl(o.v, 'up', 0)), bx - 27, Math.round(y - 23)); else g.drawImage(owl(o.no ? 1 : o.v, m, m === 'up' ? -1 : 0), bx - 27, Math.round(y - 23));
    if (o.no && !dark) { /* this one is busy: it is looking at its earmuffs in a very small mirror */ R(g, O, bx - 32, y - 6, 9, 14); R(g, '#f0c878', bx - 31, y - 5, 7, 9); R(g, '#c8f4ff', bx - 30, y - 4, 5, 7); R(g, '#f0c878', bx - 29, y + 4, 3, 5); }
    if (a > 0.05) for (i = 0; i < STEP + 2; i++) { X = x1 - 4 - i * (0.3 + 0.7 * a); Y = slideY(X) + (1 - a) * i; var k = (i / STEP * 6) % 1; hh = 13 - i * 0.05 + 4 * Math.sin(k * 3.14); X = Math.round(X - ox); if (dark) { R(g, '#0d1431', X, Y, 1, hh); R(g, '#2a3b74', X, Y, 1, 1); } else { R(g, O, X, Y - 1, 1, hh + 2); R(g, f[1], X, Y, 1, hh); R(g, f[0], X, Y, 1, hh * 0.6); R(g, f[2], X, Y, 1, 2); if (k < 0.1) R(g, f[1], X, Y + 3, 1, hh - 3); } }
  }
  put([14, 10], [19, 7], [20, 7]); arc(38, 6, 41, 5, 1, 2); arc(45, 5, 48, 6, 1, 2); put([59, 6], [64, 3], [61, 0], [69, -2]); arc(74, -1, 77, -1, 1, 2);
  arc(94, 3, 97, 3, 1, 2); arc(102, 4, 105, 4, 1, 2); put([123, 5], [117, 2], [123, -1], [117, -4], [123, -7]);
  put([150, -12], [154, -15], [158, -18], [162, -21], [139, -12], [135, -15], [131, -18]); arc(163, -25, 171, -25, 2, 5);
  for (c = 179; c < 259; c += 3) C.push([c, Math.round(slideY(c * T) / T) - (GAP[Math.floor((c * T - X0) / STEP)] ? 4 : 2)]);
  KinanLevels.register({
    id: 'lab-w20-3', world: 0, name: 'THE SHUSHES', theme: 500, up: 28, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'THE SHUSHES', cols: W, heights: h,
      solid: [[25, 7, 36, 14], [47, 8, 54, 14], [58, 8, 60, 14], [64, 5, 65, 14], [69, 0, 70, 14], [81, 4, 92, 14], [111, 10, 127, 14], [128, -7, 161, 14], [162, -11, 162, 14], [121, -18, 126, -17], [169, -22, 175, 14], [260, 4, 291, 14]],
      s2checkpoints: [[26, 6], [83, 3], [113, 9], [130, -8], [263, 3]],
      candles: C, tiles: {}, goldenCandle: { col: 380, row: 5 },
      moon: {
        cues: CUES, len: 290, hue: 'rose', stay: [[47, 60]], same: 30, sameRow: 7, shelves: [[60, 2, 63, 'plank']],
        finds: [['bump', 5, 11, { v: 2 }], ['birdhouse', 49, 7], ['pots', 86, 3], ['boots', 90, 3], ['snowman', 117, 9], ['bump', 288, 3, { v: 5 }]],
        yellow: { col: 113, row: 9, from: 106, to: 131, text: 'Who\'s there? Owls. Owls who? Yes, they do.' },
        hints: [[46, 81, 6]]
      },
      talk: talk,
      goal: { col: 287, row: 3 }
    }]
  });
})();
