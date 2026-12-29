/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 6: THE PUCK STORM (this is where the world turns)
   Pucks don't stick. They go on, same angle in, same angle out, until they hit something. He has one, and it comes back.
     1  the net           he shoots, he scores
     2  over the boards   one bank, off the ceiling (the dotted line still shows all of it; from here on only the first bounce)
     3  the wrong way     a net with its back to him: two banks
     4  Dad in goal       he stops everything. He doesn't expect two. That's Same's: the same line, three beats later
     5  the puck storm    a practice machine that nobody switched off. Kick them back where they come from
     6  the snow          his puck dies in it. Same's comes behind and knocks it on, round the last corner. Out of the way!
     7  three lamps       one, SAME, and one short. So he knocks
        the red ring goes by. After that the pipe doesn't answer any more
   The golden candle: a puck back through his own legs, into the mouse's net at the very start (she only comes out when he looks away).
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 280, CUES = 214, FL = 192, CE = 32, h = [], c, B = function () { return F.B; };
  for (c = 0; c < W; c++) h.push(c >= 66 && c < 71 || c >= 101 && c < 106 ? null : 192);
  var C = [], put = function (c, r) { C.push([c, r]); }, row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) put(k, r); };
  row(11, 15, 11); row(23, 27, 7); put(28, 5); put(30, 4); put(33, 4); put(35, 5); row(48, 52, 11); put(54, 8); put(56, 6); put(58, 5); put(62, 8); put(66, 8); put(67, 7); put(69, 7); put(70, 8); row(75, 82, 11); put(101, 8); put(102, 7); put(104, 7); put(105, 8); row(110, 134, 11, 4); row(112, 132, 7, 5); row(143, 148, 11); row(153, 157, 9); put(159, 8); put(159, 6); put(161, 4); put(163, 4); row(173, 181, 11, 4); row(202, 205, 11);
  var talk = F.AT(CUES, [
    ['KINAN', 'He shoots... he SCORES!', 1.7],
    ['ANNIE', 'Same angle in, same angle out, buddy.', 2],
    ['ANNIE', 'You\'re doing math.', 1.2],
    ['KINAN', 'Don\'t TELL me that.', 1.4],
    ['DAD', 'He shoots, he hits his FATHER!', 1.9],
    ['ANNIE', 'Look at the wall behind it, not at the net.', 2.2],
    ['KINAN', 'One short.', 1.1],
    ['KINAN', 'That\'s the OLD one!', 1.5],
    ['KINAN', 'There\'s a yellow one right BEHIND it!', 2],
    ['KINAN', 'You only have to WAIT for it!', 1.9],
    ['MOM', 'Kinan.', 1.3],
    ['KINAN', 'He said yes, Mom. He said YES...', 2.2],
    ['KINAN', '...and then he got THAT.', 2.2],
    ['DAD', 'Here, buddy. It\'s the one I got hit with.', 2.4],
    ['ANNIE', 'Step aside, buddy! Same\'s right behind you.', 2.2]
  ]);

  /* ---- A PUCK: straight on, and off everything ---- */
  F.kind('puck', { w: 12, h: 6, stick: false, range: 1, draw: function (g, t, x, y) { puck(g, x, y, t.by ? 1 : 0); } });
  function puck(g, x, y, k) { var R = F.R; x = Math.round(x); y = Math.round(y); R(g, '#0c0a18', x - 7, y - 3, 14, 7); R(g, '#0c0a18', x - 6, y - 4, 12, 9); R(g, k === 2 ? '#7a1420' : k === 4 ? '#5a6284' : '#2c2a3c', x - 6, y - 3, 12, 6); R(g, ['#ffd34a', '#5fe0f0', '#ff5a4a', '#ffd34a', '#8a94b4'][k], x - 6, y - 3, 12, 2); R(g, ['#fff6c0', '#d8ffff', '#ffc0a0', '#fff6c0', '#b4bcd4'][k], x - 4, y - 3, 5, 1); }
  var free = function (S, x, y) { return S.slots.some(function (q) { return !q.off && x > q.x0 - 2 && x < q.x1 + 2 && y > q.y0; }); };
  var wall = function (S, x, y) { return B().solid(Math.floor(x / T), Math.floor(y / T)) && !free(S, x, y); };
  /* one frame. Returns null, 'lost', { net } or { sit } or { snow }; t.nb counts the bounces, `quiet`: only looking ahead */
  function glide(M, t, quiet) {
    var S = M.s, n = 4, i, k, q, d, bump;
    for (i = 0; i < n; i++) {
      var ox = t.x, oy = t.y; t.x += t.vx / n; t.y += t.vy / n; t.go += Math.hypot(t.vx, t.vy) / n; bump = 0;
      if (t.vx) { d = t.vx > 0 ? 1 : -1; if (wall(S, t.x + d * 6, t.y)) { t.x = ox; t.vx = -t.vx; bump = 1; } }
      if (t.vy) { d = t.vy > 0 ? 1 : -1; if (wall(S, t.x, t.y + d * 4)) { t.y = oy; t.vy = -t.vy; bump = 1; } }
      if (bump) { t.nb++; if (!quiet) knock(M, t); }
      for (k = 0; k < S.boards.length; k++) { q = S.boards[k]; if (t.lb !== q && Math.abs(t.x - q.x) < 5 && Math.abs(t.y - q.y) < 5) { t.x = q.x; t.y = q.y; var a = t.vx; t.vx = -t.vy; t.vy = -a; t.lb = q; t.nb++; if (!quiet) { knock(M, t); q.hit = 12; } } }
      for (k = 0; k < S.nets.length; k++) { q = S.nets[k]; if (q.off) continue; if (t.x > q.x && t.x < q.x + q.w && t.y > q.y && t.y < q.y + q.h) { if (q.face === 'l' ? t.vx > 0 && ox < q.x + 14 : q.face === 'r' ? t.vx < 0 && ox > q.x + q.w - 14 : t.vy > 0) { if (q.can && !q.can(t)) { t.vx = -t.vx; t.x = ox; t.nb++; if (!quiet) knock(M, t); } else return { net: q }; } else if (q.face !== 'u' && t.vx) { t.x = ox; t.vx = -t.vx; t.nb++; if (!quiet) knock(M, t); } } }
      if (S.dad.st && t.y > 158 && Math.abs(t.x - S.dad.x) < 10 && S.dad.stops(t)) return { dad: 1 };
      if (S.mach && S.mach.n < 5 && t.vx > 0 && t.x > S.mach.x - 4 && t.x < S.mach.x + 30) { if (B().P.x > S.X(105)) return { mach: 1 }; t.x = ox; t.vx = -t.vx; t.nb++; }
      if (Math.abs(t.vy) < 1) { for (k = 0; k < M.things.length; k++) { q = M.things[k]; if (q !== t && q.st === 'sit' && Math.abs(q.x - t.x) < 12 && Math.abs(q.y - t.y) < 8 && !quiet) return { sit: q }; } if (!t.shoved) for (k = 0; k < S.snow.length; k++) if (t.x > S.snow[k].x0 + 26 && t.x < S.snow[k].x1) return { snow: S.snow[k] }; }
      if (t.go > 74 * T || t.x < 0) return 'lost';
    }
    return null;
  }
  function knock(M, t) { var S = M.s; F.tone(t.by ? 300 : 210 + t.nb * 40, 0.07, 'square', t.by ? 0.02 : 0.045, 130); F.tone(900 + t.nb * 160, 0.05, 'triangle', t.by ? 0.02 : 0.05); S.marks.push({ x: t.x, y: t.y, t: 0 }); if (S.marks.length > 12) S.marks.shift(); if (!t.by && !t.foe) { S.scuff.push([Math.round(t.x), Math.round(t.y)]); if (S.scuff.length > 40) S.scuff.shift(); F.say(t.x, t.y - 12, ['CLACK!', 'TOCK!', 'CLACK!'][t.nb % 3], '#ffffff', 22, 11); } }
  function shotOf() { var P = B().P, d = P.face || 1; return P.onGround ? { x: P.x + 5 + d * 6, y: FL - 6 + (P.y + P.h - FL), vx: d * 8, vy: 0 } : { x: P.x + 5 + d * 4, y: P.y + 8, vx: d * 6, vy: -6 }; }
  function shoot(M, t, q) { t.st = 'go'; t.t = 0; t.x = q.x; t.y = q.y; t.vx = q.vx; t.vy = q.vy; t.go = 0; t.nb = 0; t.lb = null; t.shoved = 0; t.w = 12; t.h = 6; for (var n = 0; n < 20 && wall(M.s, t.x + (t.vx > 0 ? 6 : -6), t.y); n++) t.x -= t.vx > 0 ? 1 : -1; F.tone(t.by ? 520 : 380, 0.09, 'square', t.by ? 0.025 : 0.06, t.by ? 200 : 120); B().SFX.kick && !t.by && B().SFX.kick(); spray(M, t.x, FL - 2, t.vx > 0 ? -1 : 1, 5); }
  var spray = function (M, x, y, d, n) { for (var i = 0; i < n; i++) B().part(x, y, { vx: d * (0.4 + i * 0.35), vy: -0.6 - (i % 3) * 0.6, g: 0.12, life: 16 + i, size: 1 + i % 2, color: i % 3 ? '#ffffff' : '#bfe4f6' }); };
  function gone(M, t) { if (t.by) { t.st = 'gone'; return; } t.st = 'back'; t.t = 0; t.x0 = t.x; t.y0 = t.y; t.on = null; F.tone(500, 0.12, 'triangle', 0.04, 260); }

  /* ---- GATES ---- */
  var cell = function (c, r, v) { var L = B().L; L.g[(r + (L.up | 0)) * L.w + c] = v; };
  function gate(S, c0, c1, r0, r1) { var g = { c0: S.base + c0, c1: S.base + c1, r0: r0, r1: r1, u: 0, open: 0 }; S.gates.push(g); return g; }
  function open(M, g, quiet) { if (g.open) return; g.open = 1; for (var c = g.c0; c <= g.c1; c++) for (var r = g.r0; r <= g.r1; r++) cell(c, r, 0); if (!quiet) { F.tone(120, 0.6, 'sawtooth', 0.05, 60); B().shake(2); } }
  /* ---- HE SCORES ---- */
  function horn(small) { var f = small ? 330 : 233, v = small ? 0.05 : 0.13; F.tone(f, small ? 0.3 : 1.1, 'sawtooth', v); F.tone(f * 1.26, small ? 0.3 : 1.1, 'sawtooth', v * 0.7); F.tone(f * 1.5, small ? 0.3 : 1.1, 'square', v * 0.3); }
  function goal(M, q, t) {
    var S = M.s, G = B(), first = !q.on; if (S.calm) { q.on = 1; q.lamp = 90; F.tone(392, 0.4, 'triangle', 0.09); if (q.done) q.done(t); return; }
    q.lamp = 170; q.sh = 14; q.on++; S.found++; spray(M, t.x, t.y, t.vx > 0 ? -1 : 1, 8);
    if (first) { horn(); S.cheer = 170; S.flash = 26; G.shake(4); G.haptic(40); F.say(q.x + q.w / 2 - 14, Math.max(74, q.y - 42), 'GOAL!', '#ffe27a', 90, 26); G.confetti(true); for (var i = 0; i < 6; i++) F.tone([523, 659, 784, 1047, 784, 1047][i], 0.12, 'square', 0.0001 + 0.045); }
    else { horn(1); S.cheer = Math.max(S.cheer, 50); F.say(q.x + q.w / 2, q.y - 30, t.by ? 'SAME!' : 'GOAL!', t.by ? '#8fe8ff' : '#ffe27a', 50, 14); }
    if (q.done) q.done(t, first);
  }

  F.level('19-6', {
    init: function (M, a, base) {
      var X = function (c) { return (base + c) * T; }, S = M.s = { base: base, nets: [], boards: [], slots: [], snow: [], gates: [], marks: [], scuff: [], foes: [], shots: [], rain: [], cheer: 0, flash: 0, found: 0, miss: 0, dad: { st: '', x: X(87), t: 0, stops: function (t) { return this.st === 'guard' && !t.by || this.st === 'guard' && t.by; } }, dim: 0, tn: 0, tt: 0, ring: null, calm: 0 };
      M.noKick = 1; S.X = X; S.pucks = 0;
      var g1 = gate(S, 20, 20, 2, 11), g2 = gate(S, 30, 31, 7, 11), g3 = gate(S, 64, 64, 2, 11), g4 = gate(S, 93, 93, 2, 11), g5 = gate(S, 139, 139, 2, 11), g6 = gate(S, 150, 151, 2, 11), g7 = gate(S, 199, 199, 2, 11); S.g5 = g5; S.g7 = g7;
      var net = function (o) { o.on = 0; o.lamp = 0; o.sh = 0; S.nets.push(o); return o; };
      net({ x: X(17), y: 154, w: 40, h: 38, face: 'l', sinks: 1, done: function (t, f) { if (f) { F.soon(0); open(M, g1); } } });
      net({ x: X(36), y: 164, w: 60, h: 28, face: 'u', done: function (t, f) { if (f) { F.soon(1, 2, 3); open(M, g2); } } });
      net({ x: X(64) - 122, y: 150, w: 42, h: 42, face: 'r', done: function (t, f) { if (f) open(M, g3); } });
      net({ x: X(90), y: 150, w: 42, h: 42, face: 'l', dadnet: 1, done: function (t, f) { if (f) { open(M, g4); var D = S.dad; if (!D.has) { D.hit = 1; if (!t.by) { t.st = 'gone'; D.has = 1; } D.st = 'oof'; D.t = 0; F.say(D.x, 130, 'OOF!', '#ffd0a0', 50, 16); F.soon(4); } } } });
      net({ x: X(164), y: 56, w: 34, h: 40, face: 'l', up: 1, done: function (t, f) { if (f) open(M, g6); } });
      S.last = net({ x: X(195), y: 150, w: 42, h: 42, face: 'l', three: 1, n: 0, done: function (t) { t.st = 'in'; if (S.last.n < 3) S.last.n++; S.last.on = 1; if (S.last.n === 3) { S.end = 1; } } });
      S.mouse = net({ x: X(0) + 2, y: 170, w: 20, h: 22, face: 'r', mouse: 1, can: function () { return S.peek > 8; }, done: function (t, f) { if (S.gold) return; S.gold = 1; var i = B().gold(); if (i && !i.got) { i.x = X(2); i.y = 166; } B().confetti(); F.say(X(2), 130, 'SQUEAK!', '#ffc0d8', 70, 14); } });
      S.boards.push({ x: X(159) + 8, y: FL - 6 }, { x: X(159) + 8, y: 76 }); S.slots.push({ x0: X(150), x1: X(152), y0: 180 }); S.snow.push({ x0: X(153), x1: X(156) });
      S.mach = { x: X(128), t: 0, n: 0, sh: 0, seq: 0 };
    },
    kick: function (M, d) {
      var S = M.s, G = B(), P = G.P, Z = M.pipe, i, q; if (S.hold) return true;
      /* a one-timer: straight back where it came from */
      q = S.foes.find(function (f) { return !f.mine && Math.abs(f.x - P.x - 5 - d * 14) < 26 && Math.abs(f.y - P.y - 9) < 18; }); if (q) { q.mine = 1; q.vx = Math.abs(q.vx) * 1.7 * d; if (Math.abs(q.vx) < 7) q.vx = 7 * d; q.vy = q.y > FL - 20 ? 0 : q.vy * 0.4; P.inv = Math.max(P.inv, 10); G.freeze(4); F.say(q.x, q.y - 22, 'ONE-TIMER!', '#ffe27a', 40, 16); F.tone(700, 0.1, 'square', 0.07, 200); F.tone(180, 0.12, 'triangle', 0.12, 90); G.haptic(20); spray(M, q.x, q.y, d, 8); return true; }
      if (Z && S.last.n >= 2 && Math.abs(Z.spots[0].x - (P.x + 5 + d * 12)) < 17 && P.y < Z.spots[0].y + 12) { if (S.tn > 1 && S.tn < 4 || S.tn > 5) return true; return false; }
      if (M.held.length) { var t = M.held.shift(), s = shotOf(); shoot(M, t, s); M.stats.kicks++; if (!S.calm) S.shots.push({ at: M.t + 81, q: s }); return true; }
      for (i = 0; i < M.things.length; i++) { q = M.things[i]; if (!q.by && q.st === 'sit') { gone(M, q); return true; } } return true;
    },
    answers: function () { return 1; },
    knock: function (M, n, s) { turnKnock(M, n, s); return true; },
    again: function (M) { var S = M.s; S.shots = []; S.foes = []; S.mach.t = -60; M.things.forEach(function (t) { if (!t.by && (t.st === 'go' || t.st === 'sit') && S.last.n < 1) gone(M, t); }); if (M.held.length === 0 && !M.things.some(function (t) { return !t.by && t.st !== 'gone'; })) S.lack = 1; },
    pre: function (M) {
      var S = M.s, G = B(), P = G.P, X = S.X, i, t, e; M.recKick = null; S.tt++; if (S.tt % 60 === 1 && !S.calm && G.AudioSys.music) S.vol = Math.max(S.vol || 0, G.AudioSys.music.gain.value);
      if (S.cheer > 0) S.cheer--; if (S.flash > 0) S.flash--; S.marks.forEach(function (q) { q.t++; }); S.marks = S.marks.filter(function (q) { return q.t < 14; }); S.boards.forEach(function (q) { if (q.hit > 0) q.hit--; });
      S.gates.forEach(function (g) { if (g.open && g.u < 1) g.u = Math.min(1, g.u + (S.calm ? 0.012 : 0.03)); }); S.nets.forEach(function (q) { if (q.sinks && q.on && q.lamp < 60) { q.off = 1; q.dn = (q.dn || 0) + 1; } if (q.lamp > 0) q.lamp--; if (q.sh > 0) q.sh--; });
      /* the mouse looks out only when he looks away */
      S.peek = F.clamp((S.peek || 0) + (P.face > 0 || P.x > X(40) ? 1 : -4), 0, 40);
      /* pucks on their way */
      for (i = 0; i < M.things.length; i++) {
        t = M.things[i]; if (t.st === 'back' && t.by) t.st = 'gone'; if (t.st !== 'go') continue; e = glide(M, t);
        if (!e) { if (t.by && P.x > X(71) && Math.abs(t.vy) < 1 && !P.dead && P.onGround && t.t > 0 && Math.abs(t.x - P.x - 5) < 9 && P.y + P.h > t.y - 3 && P.y < t.y) { t.st = 'gone'; F.say(P.x + 5, P.y - 18, 'BONK!', '#8fe8ff', 36, 14); P.vy = -3.4; P.onGround = false; F.tone(240, 0.12, 'triangle', 0.08, 120); S.inway = (S.inway || 0) + 1; if (S.inway === 1 || S.inway === 4) F.soon(14); } continue; }
        if (e === 'lost') { if (!t.by && P.x > X(45) && P.x < X(92)) { if (++S.miss === 2) F.soon(5); } gone(M, t); }
        else if (e.net) { goal(M, e.net, t); if (t.st === 'go') gone(M, t); }
        else if (e.dad) dadHit(M, t);
        else if (e.mach) { machHit(M); gone(M, t); }
        else if (e.sit) { var q = e.sit; q.st = 'go'; q.t = 0; q.go = 0; q.nb = 0; q.lb = null; q.vx = t.vx; q.vy = 0; q.shoved = 1; q.x += t.vx > 0 ? 8 : -8; t.st = 'sit'; t.t = 0; t.x = q.x - (t.vx > 0 ? 18 : -18); if (t.by) t.dies = 1; F.say(q.x, q.y - 24, 'CLACK!', '#ffe27a', 50, 22); G.freeze(5); G.shake(3); F.tone(1200, 0.08, 'square', 0.08, 500); F.tone(200, 0.12, 'triangle', 0.14, 90); spray(M, q.x, q.y, -1, 10); }
        else if (e.snow) { t.st = 'sit'; t.t = 0; t.y = FL - 6; F.say(t.x, t.y - 22, 'FLUMP.', '#d8f0ff', 50, 13); F.tone(160, 0.2, 'triangle', 0.06, 70); spray(M, t.x, t.y, -1, 8); spray(M, t.x, t.y, 1, 8); }
      }
      M.things.forEach(function (t) { if (t.st === 'sit' && (t.dies && t.t > 40 || t.by && t.t > 200)) t.st = 'gone'; if (t.st === 'sit' && !t.by && Math.abs(t.x - P.x) > 26 * T) gone(M, t); });
      if (S.shots.length && M.t >= S.shots[0].at) { var sh = S.shots.shift(); if (!P.dead) { var nt = { k: 'puck', by: 1, a: 0, sq: 0, c: 1, pad: { off: true } }; M.things.push(nt); if (sh.q.x > X(71)) sh.q.x -= sh.q.vx > 0 ? 34 : -34; shoot(M, nt, sh.q); if (M.same) { M.same.sq = 7; F.say(M.same.x, M.same.f - 34, 'SAME!', '#8fe8ff', 30, 11); } } }
      /* he lost his only one down a hole, or came back without: there's one more on the pile */
      if (S.lack) { S.lack = 0; M.piles.forEach(function (p) { if (Math.abs(p.x - P.x) < 40 * T) p.n = 1; }); }
      /* Same's shin was in the way: the net gives the first one back, and so does the snow */
      e = M.things.some(function (t) { return t.st === 'go'; }) || S.shots.length; S.still = e ? 0 : (S.still || 0) + 1;
      if (S.last.n === 1 && S.still > 70) { S.last.n = 0; S.last.sh = 14; t = M.things.find(function (t) { return t.st === 'in' && !t.by; }); if (t) { gone(M, t); F.say(S.last.x + 20, 128, 'PTOO!', '#ffffff', 40, 14); } }
      if (S.still > 150) M.things.forEach(function (t) { if (t.st === 'sit' && !t.by) gone(M, t); });
      if (P.onGround && Math.abs(P.vx) > 2.4 && G.frame % 6 === 0) G.part(P.x + 5 - (P.face || 1) * 5, FL - 1, { vx: -(P.face || 1) * 0.5, vy: -0.7, g: 0.08, life: 14, size: 1, color: '#ffffff' });
      dadTick(M); machTick(M); turn(M);
      if (S.calm) M.fam.forEach(function (f) { if (G.L.cleared) { f.vy = 0; f.hop = 0; } });
    },
    cam: function (M) { return window.innerWidth > window.innerHeight * 1.9 ? -34 : -12; },
    hall: function (M) { var G = B(), S = M.s, X = S.X, w = G.seen[1], x = G.P.x + 5 - w * (S.tn > 1 ? 0.5 : w < 340 ? 0.17 : 0.36); if (G.P.x > X(142) && G.P.x < X(151) && !S.gates[5].open) x = Math.min(G.P.x - 24, X(167) - w); return Math.max(0, x); },
    look: function (M) { var S = M.s; return { found: S.found, nets: S.nets.map(function (n) { return n.on; }).join(), gates: S.gates.map(function (g) { return g.open; }).join(), dad: S.dad.st, mach: S.mach.n, foes: S.foes.filter(function (f) { return !f.mine; }).map(function (f) { return [Math.round(f.x), Math.round(f.y), Math.round(f.vx)]; }), tn: S.tn, last: S.last.n, gold: S.gold | 0, hold: S.hold | 0 }; },
    tile: tile, below: below, back: back, mid: mid, over: over
  });

  /* ---- DAD IN GOAL ---- */
  function dadHit(M, t) {
    var S = M.s, D = S.dad, G = B(); D.st = 'oof'; D.t = 0; D.dir = t.vx > 0 ? 1 : -1; G.freeze(5); G.shake(3); F.say(D.x, 132, 'OOF!', '#ffd0a0', 50, 20); F.tone(170, 0.25, 'triangle', 0.15, 80); G.haptic(20);
    if (!t.by) { t.st = 'gone'; D.has = 1; F.soon(4); } else t.st = 'gone';
  }
  function dadTick(M) {
    var S = M.s, D = S.dad, P = B().P, x = P.x, X = S.X, net = S.nets[3]; D.t++;
    if (!D.st) { if (x > X(71)) { D.st = 'guard'; D.t = 0; } return; }
    if (D.st === 'guard') { D.x = X(87) + Math.sin(D.t / 22) * 9; D.hop = Math.abs(Math.sin(D.t / 11)) * 3; }
    else if (D.st === 'oof') { D.hop = 0; if (D.t > 34) { D.st = net.on ? 'laugh' : 'show'; D.t = 0; } }
    else if (D.st === 'show') {                                                                                       /* he holds it up for everybody to see. Behind his back ... */
      D.hop = Math.abs(Math.sin(D.t / 7)) * 7; if (D.t === 4) F.say(D.x, 120, 'WHAT A SAVE!', '#ffd0a0', 70, 13);
      if (net.on) { D.st = 'laugh'; D.t = 0; } else if (D.t > 130) { D.st = 'guard'; D.t = 0; if (D.has) { D.has = 0; var n = F.drop(M, 'puck', D.x - 30, 150, 0); n.vy = -3; F.say(D.x, 126, 'AGAIN!', '#ffd0a0', 50, 13); } }
    } else D.hop = D.t < 60 ? Math.abs(Math.sin(D.t / 6)) * 5 : 0;
  }
  /* ---- THE PRACTICE MACHINE ---- */
  function machTick(M) {
    var S = M.s, Q = S.mach, G = B(), P = G.P, ez = G.easy, i; if (Q.sh > 0) Q.sh--;
    S.rain.forEach(function (q) { q.vy += 0.2; q.x += q.vx; q.y += q.vy; if (q.y > FL - 5 && q.vy > 0) { q.y = FL - 5; q.vy *= -0.45; q.vx *= 0.8; q.b = (q.b || 0) + 1; } if (q.x > S.X(138)) { q.x = S.X(138); q.vx = -Math.abs(q.vx); } q.t++; }); S.rain = S.rain.filter(function (q) { return q.t < 220; });
    S.foes.forEach(function (f) {
      f.t++; for (i = 0; i < 3; i++) { f.x += f.vx / 3; f.y += f.vy / 3; if (f.vy && (f.y > FL - 6 || f.y < CE + 5)) { f.vy = -f.vy; f.y = F.clamp(f.y, CE + 5, FL - 6); if (Math.abs(f.x - P.x) < 220) F.tone(500, 0.04, 'square', 0.015, 260); } }
      if (f.mine) { if (Q.n < 5 && f.x > Q.x - 4 && f.vx > 0) { f.dead = 1; machHit(M); } S.foes.forEach(function (o) { if (!o.mine && !o.dead && Math.abs(o.x - f.x) < 12 && Math.abs(o.y - f.y) < 10) { o.dead = 1; F.say(o.x, o.y - 12, 'CLACK!', '#fff', 24, 12); for (i = 0; i < 6; i++) G.part(o.x, o.y, { vx: (i - 3) * 0.7, vy: -1.5, g: 0.12, life: 18, size: 2, color: '#ff8a5a' }); } }); }
      else if (!P.dead && P.inv <= 0 && Math.abs(f.x - P.x - 5) < 9 && f.y > P.y - 2 && f.y < P.y + P.h + 1) { G.hurt({ x: f.x, y: P.y }); f.dead = 1; F.say(P.x + 5, P.y - 16, 'OUCH!', '#ffb4a0', 34, 13); }
      if (f.x < S.X(106) || f.x > Q.x + 40 || f.t > 500) f.dead = 1;
    }); S.foes = S.foes.filter(function (f) { return !f.dead; });
    if (Q.n >= 5) { Q.end = (Q.end || 0) + 1; if (Q.end === 40) boomMach(M); return; }
    if (P.x < S.X(106) || P.x > Q.x || P.dead) { Q.t = Math.min(Q.t, 0); return; }
    Q.t++; Q.w = Q.n === 4 ? (Q.w || 0) + 1 : 0; var wild = Q.n === 4, every = Math.round((wild ? (Q.w < 210 ? 13 : 46) : 62 - Q.n * 7) * (ez ? 1.6 : 1)); if (wild && Q.w < 210 && Q.t % 4 === 0) { G.part(Q.x + 24, 100, { vx: (Q.t % 5 - 2) * 0.5, vy: -1.6, g: 0.05, life: 26, size: 2, color: '#ffb04a' }); Q.sh = Math.max(Q.sh, 3); } Q.warn = Q.t % every > every - 16 ? 1 : 0;
    if (Q.t > 30 && Q.t % every === 0) { var k = Q.seq++ % 4, v = -(3.2 + Q.n * 0.3) * (ez ? 0.75 : 1); Q.sh = 8; F.tone(260, 0.12, 'sawtooth', 0.05, 110); spray(M, Q.x, FL - 14, -1, 4);
      if (wild && Q.w < 210) { S.foes.push({ x: Q.x + 10, y: FL - 40 - (Q.seq * 37) % 60, vx: v * (0.78 + (Q.seq * 7 % 5) * 0.07), vy: (Q.seq % 2 ? 1 : -1) * (2.2 + Q.seq % 3 * 0.4), t: 0 }); } else if (k === 1 && Q.n > 0) S.foes.push({ x: Q.x - 6, y: FL - 24, vx: v * 0.86, vy: -2.6, t: 0 }); else if (k === 3 && Q.n > 1) { S.foes.push({ x: Q.x - 6, y: FL - 6, vx: v, vy: 0, t: 0 }, { x: Q.x - 6, y: FL - 40, vx: v * 0.8, vy: -2.4, t: 0 }); } else S.foes.push({ x: Q.x - 6, y: FL - 6, vx: v, vy: 0, t: 0 }); }
  }
  function machHit(M) { var S = M.s, Q = S.mach, G = B(); if (Q.n >= 5) return; if (Q.n === 4 && Q.w < 210) { F.say(Q.x + 14, 96, 'CLANK!', '#c8d4ec', 30, 14); F.tone(900, 0.1, 'square', 0.05, 700); return; } Q.n++; if (Q.n === 4) S.cheer = 230; Q.sh = 20; Q.hurt = 40; G.freeze(5); G.shake(4); G.haptic(25); F.say(Q.x + 14, 96, ['CLANG!', 'CLONK!', 'BZZZT!', 'STORM!', 'UH-OH.'][Q.n - 1], '#ffe27a', 50, 20); F.tone(320, 0.2, 'square', 0.1, 90); F.tone(1500, 0.08, 'triangle', 0.08); for (var i = 0; i < 10; i++) G.part(Q.x, 150, { vx: -1 - i % 4 * 0.6, vy: -2 + i % 5 * 0.4, g: 0.12, life: 24, size: 2, color: i % 2 ? '#ffe27a' : '#ffffff' }); S.cheer = Math.max(S.cheer, 60); }
  function boomMach(M) { var S = M.s, Q = S.mach, G = B(), i; horn(); G.flash('rgba(255,250,220,.8)'); G.shake(6); G.haptic(50); G.SFX.crack && G.SFX.crack(); S.cheer = 200; S.flash = 26; S.foes = []; for (i = 0; i < 34; i++) S.rain.push({ x: Q.x + 10, y: 130, vx: (F.hash(i, 5) % 100 - 74) / 11, vy: -2.4 - F.hash(i, 8) % 70 / 11, t: 0 }); M.words = []; F.say(Q.x - 20, 90, 'HE SCORES!', '#ffe27a', 90, 24); open(M, S.g5); G.addCandle(5); G.confetti(true); }

  /* ---- WHERE THE WORLD TURNS ---- */
  /* the band stops. When he has left this level, it gets its old loudness back (S.vol) */
  function hush(M) {
    var A = B().AudioSys, S = M.s; try { if (A.music && A.ctx) { var g = A.music.gain, t = A.ctx.currentTime, v = S.vol || g.value; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + 1.6);
      var id = setInterval(function () { if (F.cur() === M) { if (g.value > 0.02 && A.ctx.currentTime > t + 2) { g.cancelScheduledValues(0); g.value = 0.0001; } return; } clearInterval(id); if (g.value < 0.02) { g.cancelScheduledValues(0); g.value = v; } }, 400); } } catch (e) {}
  }
  function turnKnock(M, n, s) {
    var S = M.s, Z = M.pipe;
    if (S.tn === 1) { S.tn = 2; S.t0 = 0; M.pipe.dead = 1; F.say(s.x + 8, 96, 'THUMP.', '#c79bff', 60, 15); return; }
    if (S.tn === 4) { S.kn++; S.idle = 0; if (S.soft) { M.words = M.words.filter(function (w) { return !/BO/.test(w.w); }); } }
  }
  function turn(M) {
    var S = M.s, G = B(), P = G.P, Z = M.pipe, i; S.t0 = (S.t0 || 0) + 1; if (!Z) return;
    if (S.tn === 0) { Z.dead = 1; if (S.last.n === 2 && !S.shots.length) { S.tn = 1; S.t0 = 0; Z.dead = 0; Z.show = 1; F.soon(6); } return; }
    if (S.tn === 1) { if (S.t0 % 150 === 149 && !Z.beats && !Z.ans) { Z.shake = 12; F.clank(0.3, 330); } if (S.t0 > 60 * 14 && !Z.ans && !Z.beats) { S.tn = 2; S.t0 = 0; } return; }
    if (S.calm) hold(S.hold);
    if (S.tn === 2) {                                                                                                 /* the red ring */
      Z.show = 0; if (S.t0 === 50) { Z.dead = 1; S.calm = 1; M.quiet = 1; S.cheer = 0; hush(M); M.cq = []; B().hushAll(); }
      if (S.t0 === 70) { S.hold = 1; S.ring = { t: 0, x: P.x + 5, y: P.y }; F.tone(196, 2.4, 'sine', 0.05, 185); }
      if (S.t0 > 60 && S.t0 < 200 && S.t0 % (9 + Math.floor(S.t0 / 12)) === 0) F.tone(300 - S.t0 * 0.5, 0.05, 'triangle', 0.045 * (1 - S.t0 / 220), 200);                /* somewhere behind him the pucks roll out, one by one */
      if (S.ring) { S.ring.t++; if (S.ring.t % 40 === 1 && S.ring.t < 200) F.tone([392, 370, 349, 330, 311][Math.floor(S.ring.t / 40) % 5], 1.2, 'sine', 0.035); if (S.ring.t > 250) { S.tn = 3; S.t0 = 0; } }
      S.dim = Math.min(1, S.dim + (S.t0 > 60 ? 0.008 : 0));
    } else if (S.tn === 3) {                                                                                          /* one can hear that there are words */
      if (S.t0 % 9 === 0 && S.t0 < 74) { Z.shake = 5; F.tone(130 + (S.t0 * 7) % 60, 0.12, 'triangle', 0.035, 110); S.mur = 1; }
      if (S.t0 > 66) { S.mur = 0; S.ring = null; S.hold = 0; S.tn = 4; S.t0 = 0; S.kn = 0; S.idle = 0; Z.dead = 1; }
    } else if (S.tn === 4) {
      S.idle++; if (S.idle > 400) { S.idle = 200; S.kn++; Z.shake = 10; Z.wave.push({ x: Z.spots[0].x, t: 0, d: 0 }); F.clank(0.8); F.say(P.x + 5, P.y - 16, 'BONK.', '#ffd27a', 34); }
      if (S.kn >= 1 && !S.l1 && S.idle > 44) { S.l1 = 1; F.soon(7, 8, 9); }
      if (S.l1 && !S.l2 && !B().line() && !M.cq.length && S.idle > 20) { S.l2 = 1; S.kn2 = S.kn; S.t2 = 0; }
      if (S.l2) { S.t2++; if (!S.soft && (S.kn >= S.kn2 + 2 || S.t2 > 260)) { S.soft = 1; S.t3 = 0; } }
      if (S.soft) { S.t3++; if (S.t3 === 1) { F.tone(90, 0.3, 'sine', 0.08, 60); } if (S.t3 === 76) { S.mit = { x: Z.spots[0].x + 4, y: Z.spots[0].y + 2, vy: 0, t: 0 }; Z.off = 1; } }
      if (S.mit) { S.mit.t++; if (S.mit.y < FL - 9) { S.mit.vy = Math.min(1.5, S.mit.vy + 0.05); S.mit.y += S.mit.vy; S.mit.x += Math.sin(S.mit.t / 12) * 0.5 + 0.2; } else if (!S.mit.down) { S.mit.down = S.mit.t; F.tone(140, 0.12, 'sine', 0.05, 90); } if (S.mit.down && S.mit.t > S.mit.down + 36 && !S.l3) { S.l3 = 1; F.soon(10, 11, 12); } if (S.l3 && !B().line() && !M.cq.length && S.mit.t > S.mit.down + 60) { S.tn = 5; S.t0 = 0; } }
    } else if (S.tn === 5) {                                                                                          /* Dad has one left */
      var D = S.dad, f = S.dadw || (S.dadw = { who: 'dad', x: Math.max(S.X(172), P.x - 170), y: FL, face: 1, hop: 0, vy: 0 }); if (!f.in) { f.in = 1; M.fam.push(f); }
      var to = P.x + 5 - (P.x > f.x ? 22 : -22); f.face = P.x + 5 > f.x ? 1 : -1; if (Math.abs(to - f.x) > 3 && !f.there) { f.x += F.clamp(to - f.x, -1.9, 1.9); f.hop = Math.abs(Math.sin(S.t0 / 6)) * 2; f.vy = 0; } else if (!f.there) { f.there = S.t0; f.hop = 0; f.vy = 0; }
      if (f.there && S.t0 === f.there + 30) { F.soon(13); S.give = { t: 0, x0: f.x + f.face * 8, y0: FL - 18 }; }
      if (S.give && !S.given && ++S.give.t > 40) { S.given = 1; var t = { k: 'puck', c: 0, own: true, x: P.x, y: P.y - 8, by: 0, w: 12, h: 6, a: 0, sq: 0, dads: 1, pad: { off: true } }; M.things.push(t); F.take(M, t); S.tn = 6; S.t0 = 0; S.shots = []; }
    } else if (S.tn === 6) { if (S.end) { S.tn = 7; S.t0 = 0; open(M, S.g7, 1); } }
    S.dim = S.tn >= 6 ? Math.max(0.45, S.dim - 0.003) : S.dim;
  }
  /* he stands still for a moment */
  function hold(on) { if (!on) return; var i = B().input, P = B().P; i.left = i.right = i.jump = false; i.jumpBuf = 0; P.vx = 0; }

  /* ============================================================ PICTURES ============================================================ */
  var fullAt = function (x, y) { return fullIn ? x >= fullIn.c0 && x <= fullIn.c1 && y >= fullIn.r0 && y <= fullIn.r1 : B().tileAt(x, y) === 1; };
  function tile(M, t, tx, ty, sx, sy) { if (t !== 1) return false; var S = M.s, g = B().ctx; if (ty < 12 && ty >= 2) boardTile(S, g, tx, ty, sx, sy); else if (ty < 2) roof(g, tx, ty, sx, sy); else ice(g, tx, ty, sx, sy, fullAt); return true; }
  /* the ice: thick, and full of things that fell through before it froze */
  function icePic(v, k) { return F.pic('w196i' + v + '.' + k, 64, 32, function (g) { var R = F.R, A = [['#9fd4f0', '#c4e8fa', '#7fbce4'], ['#6fa8dc', '#8fc4ec', '#5a90cc'], ['#4c7cc0', '#6498d4', '#4068ac'], ['#34589c', '#4870b4', '#2a4888']][k]; R(g, A[0], 0, 0, 64, 32); for (var i = 0; i < 5; i++) { var x = F.hash(i, v) % 64, y = F.hash(v, i) % 32; F.line(g, A[1], x, y, x + 9 - i * 4, y + 9, 1); } R(g, A[2], 0, 31, 64, 1); for (i = 0; i < 4; i++) R(g, A[1], F.hash(v, i + 9) % 62, F.hash(i + 3, v) % 30, 2, 2);
    if (v % 3 !== 1) { var n = F.INAMES[(v * 7 + 3) % F.INAMES.length], c = F.item(n, v, false); g.globalAlpha = [0.55, 0.4, 0.25, 0.16][k]; g.save(); g.translate(20 + v % 5 * 6, 16); g.rotate((v % 7 - 3) * 0.3); g.drawImage(c, -9, -9); g.restore(); g.globalAlpha = 1; R(g, A[1], 14 + v % 5 * 6, 6, 1, 9); } }, true); }
  function ice(g, tx, ty, sx, sy, full) {
    var R = F.R, d = 0; while (d < 9 && full(tx, ty - d - 1) && ty - d - 1 > 11) d++; var k = F.clamp(Math.floor((d + 1) / 2), 0, 3), v = F.hash(Math.floor(tx / 4), Math.floor(ty / 2)) % 20, l = !full(tx - 1, ty), r = !full(tx + 1, ty); g.drawImage(icePic(v, k), (((tx % 4) + 4) % 4) * T, (((ty % 2) + 2) % 2) * T, T, T, sx, sy, T, T);
    if (d === 0) { R(g, '#ffffff', sx, sy, T, 3); R(g, '#e4f6ff', sx, sy + 3, T, 2); var b = B().L.s2.moon.s.base, c = tx - b, col = c % 26 === 9 ? '#e8505a' : c % 26 === 0 || c % 26 === 18 ? '#3f78d8' : ''; if (col) { R(g, col, sx + 4, sy + 1, 8, 3); R(g, col, sx + 5, sy + 4, 6, 2); } if (F.hash(tx, 2) % 3 === 0) R(g, '#b8dcf0', sx + F.hash(tx, 7) % 8, sy + 2, 7, 1); }
    if (l) R(g, '#eafaff', sx, sy, 2, T); if (r) R(g, '#4a7cc0', sx + 13, sy + 3, 3, T); if (!full(tx, ty + 1) && ty < 14) R(g, '#3a64a8', sx, sy + 13, T, 3);
  }
  /* boards: white, blue on top, yellow at the foot, and thirty winters of black marks */
  var fullIn = null;
  function boardTile(S, g, tx, ty, sx, sy, q) {
    var R = F.R; fullIn = q || null; var l = !fullAt(tx - 1, ty), r = !fullAt(tx + 1, ty), up = !fullAt(tx, ty - 1) || ty === 2, dn = ty === 11 || !fullAt(tx, ty + 1), slot = S.slots.some(function (q) { return tx * T >= q.x0 && tx * T < q.x1 && ty === 11; });
    R(g, '#dfe8f2', sx, sy, T, T); R(g, '#f8fcff', sx, sy, 5, T); R(g, '#c2cfe0', sx + 11, sy, 5, T); if (ty % 4 === 2) { R(g, '#b4c2d6', sx, sy, T, 1); R(g, '#8494ac', sx + 7, sy + 3, 2, 2); }
    var v = F.hash(tx, ty); if (v % 2) { R(g, '#3a4058', sx + 2 + v % 6, sy + 3 + v % 9, 5 + v % 4, 1); R(g, '#5a627c', sx + 4 + v % 5, sy + 5 + v % 8, 4, 1); } if (ty === 7 || ty === 6) R(g, ty === 6 ? '#3f78d8' : '#e8505a', sx, sy + 5, T, 5);
    if (l) R(g, '#4a5a80', sx, sy, 1, T); if (r) R(g, '#4a5a80', sx + 15, sy, 1, T); if (up) { R(g, '#1f2c54', sx, sy, T, 5); R(g, '#3f78d8', sx, sy, T, 4); R(g, '#8fb8f4', sx, sy, T, 1); }
    if (dn) { R(g, '#f2c23a', sx, sy + 8, T, 8); R(g, '#ffe58a', sx, sy + 8, T, 1); R(g, '#b88418', sx, sy + 15, T, 1); } if (slot) { R(g, '#141c38', sx, sy + 5, T, 11); R(g, '#3f78d8', sx, sy + 4, T, 1); R(g, '#24305c', sx, sy + 13, T, 3); } fullIn = null;
  }
  function roof(g, tx, ty, sx, sy) { var R = F.R, dn = !fullAt(tx, ty + 1) || ty === 1; R(g, '#33488c', sx, sy, T, T); R(g, '#4a64ac', sx, sy, T, 2); if ((tx + ty) % 2) F.line(g, '#26376c', sx, sy + 2, sx + 13, sy + 15, 2); else F.line(g, '#26376c', sx + 14, sy + 2, sx, sy + 15, 2); if (dn) { R(g, '#dff2fc', sx, sy + 11, T, 5); R(g, '#8fc4ec', sx, sy + 15, T, 1); R(g, '#1c2850', sx, sy + 10, T, 1); } if (!fullAt(tx, ty - 1)) { R(g, '#ffffff', sx, sy, T, 4); R(g, '#c4e8fa', sx, sy + 4, T, 1); } }
  function below(M, y, h) { var G = B(), g = G.ctx, ox = Math.round(G.camX), c, r, f = function (x, ty) { return ty > 14 ? G.tileAt(F.clamp(x, 0, G.L.w - 1), 14) === 1 : G.tileAt(x, ty) === 1; }; g.fillStyle = '#c8e4f4'; g.fillRect(0, y, G.W, h); var q = g.createLinearGradient(0, y, 0, y + h + 1); q.addColorStop(0, 'rgba(120,160,210,0)'); q.addColorStop(1, 'rgba(70,96,170,.9)'); g.fillStyle = q; g.fillRect(0, y, G.W, h); for (c = Math.floor(ox / T); c <= Math.floor((ox + G.W) / T); c++) if (f(c, 14)) for (r = 0; r * T < h; r++) ice(g, c, 15 + r, c * T - ox, y + r * T, f); return true; }

  /* who's watching: everything that was ever left in a hockey bag, and it has waited a long time for a game */
  function fan(k, h2) { return F.pic('w196f' + k + '.' + h2, 20, 20, function (g) { var R = F.R, C = F.HUES[h2 % 7], ey = 9;
    if (k === 0) { F.oval(g, C[0], 10, 8, 8, 7); R(g, C[0], 2, 8, 16, 6); R(g, C[1], 5, 2, 7, 2); R(g, C[2], 2, 12, 16, 2); R(g, '#f4ecdc', 9, 1, 2, 5); R(g, '#8a90a0', 3, 15, 14, 1); R(g, '#8a90a0', 3, 18, 14, 1); for (var i = 3; i < 18; i += 4) R(g, '#8a90a0', i, 14, 1, 5); }
    else if (k === 1) { R(g, C[0], 4, 5, 13, 14); F.oval(g, C[0], 10, 6, 6, 5); for (i = 0; i < 4; i++) { R(g, C[1], 4 + i * 3, 1, 2, 6); R(g, C[2], 6 + i * 3, 2, 1, 6); } F.oval(g, C[0], 2, 12, 2, 4); R(g, '#f4ecdc', 4, 15, 13, 4); }
    else if (k === 2) { R(g, '#2c2a38', 5, 0, 9, 13); F.poly(g, '#2c2a38', [[5, 9], [14, 9], [19, 13], [19, 16], [5, 16]]); R(g, C[0], 6, 2, 7, 1); R(g, C[0], 6, 5, 7, 1); R(g, '#c4c8d4', 3, 18, 16, 2); R(g, '#8a90a0', 6, 16, 2, 2); R(g, '#8a90a0', 15, 16, 2, 2); ey = 8; }
    else { F.poly(g, C[0], [[5, 3], [15, 3], [20, 10], [16, 12], [16, 20], [4, 20], [4, 12], [0, 10]]); R(g, '#f4ecdc', 4, 13, 12, 3); R(g, C[1], 7, 3, 6, 2); ey = 8; }
    R(g, '#ffffff', 6, ey - 2, 4, 4); R(g, '#ffffff', 11, ey - 2, 4, 4); R(g, F.O, 8, ey - 1, 2, 3); R(g, F.O, 13, ey - 1, 2, 3); }); }
  function giant(k) { return F.pic('w196g' + k, 200, 220, function (g) { var R = F.R, a = '#8aa8dc', b = '#a4c0ea', d = '#7090c8'; if (k === 0) { F.poly(g, a, [[120, 0], [140, 0], [74, 170], [54, 170]]); F.poly(g, b, [[120, 0], [126, 0], [60, 170], [54, 170]]); F.poly(g, a, [[54, 160], [80, 160], [20, 200], [0, 200], [0, 184], [30, 180]]); for (var i = 0; i < 5; i++) R(g, d, 8 + i * 9, 180 - i, 4, 20); R(g, d, 118, 0, 24, 26); }
    else if (k === 1) { R(g, a, 40, 20, 76, 110); F.poly(g, a, [[40, 90], [116, 90], [176, 124], [176, 160], [40, 160]]); R(g, b, 40, 20, 10, 140); for (i = 0; i < 6; i++) R(g, d, 58, 36 + i * 16, 50, 5); R(g, d, 30, 176, 160, 8); R(g, d, 54, 160, 14, 18); R(g, d, 146, 160, 14, 18); R(g, a, 30, 10, 96, 16); }
    else { F.oval(g, a, 100, 90, 84, 74); R(g, a, 16, 90, 168, 50); R(g, b, 40, 26, 70, 8); R(g, d, 16, 128, 168, 10); for (i = 0; i < 9; i++) R(g, d, 24 + i * 19, 138, 4, 70); for (i = 0; i < 4; i++) R(g, d, 20, 152 + i * 16, 160, 4); } }, true); }
  function backdrop(M, g, ox) {
    var G = B(), S = M.s, W = G.W, H = G.H, cy = Math.round(G.camY), top = cy - G.VT, i, n, x, y, dm = S.dim;
    var q = g.createLinearGradient(0, top, 0, cy + H); [[0, F.mix('#232c6e', '#1a1c48', dm)], [0.4, F.mix('#4c64b4', '#343c7c', dm)], [0.75, F.mix('#9cc4ea', '#6478ac', dm)], [1, F.mix('#ecfaff', '#94a4cc', dm)]].forEach(function (s) { q.addColorStop(s[0], s[1]); }); g.fillStyle = q; g.fillRect(0, top - 4, W, H + G.VT + 130);
    /* northern lights over the arena */
    if (!G.lite) for (i = 0; i < 3; i++) { g.fillStyle = ['rgba(120,255,214,', 'rgba(190,150,255,', 'rgba(255,170,220,'][i] + (0.17 * (1 - dm)) + ')'; for (x = 0; x < W; x += 4) { y = cy + 6 + i * 17 + Math.sin((x + G.camX * 0.05) / 46 + i * 2 + G.frame / 130) * 15; g.fillRect(x, Math.round(y), 4, 24 + Math.round(Math.sin(x / 23 + i) * 8)); } }
    for (n = Math.floor((G.camX * 0.08 - 220) / 190); n * 190 - G.camX * 0.08 < W; n++) { g.globalAlpha = 0.62 - dm * 0.3; g.drawImage(giant(((n % 3) + 3) % 3), Math.round(n * 190 - G.camX * 0.08), cy + 34 - (n % 2 ? 16 : 0)); g.globalAlpha = 1; }
    if (G.VT > 40) for (i = 0; i < 9; i++) { x = ((F.hash(i, 31) % (W + 60) - G.camX * 0.12 - G.frame * 0.05) % (W + 60) + W + 60) % (W + 60) - 30; y = top + 40 + F.hash(i, 77) % Math.max(20, G.VT - 60) + Math.sin(G.frame / 70 + i) * 5; g.save(); g.globalAlpha = 0.5 - dm * 0.25; g.translate(Math.round(x), Math.round(y)); g.rotate(Math.sin(G.frame / 110 + i) * 0.7); g.drawImage(F.item(F.INAMES[F.hash(i, 5) % F.INAMES.length], i, false), -9, -9); g.restore(); }
    q = g.createLinearGradient(0, cy + 90, 0, cy + H); q.addColorStop(0, 'rgba(236,250,255,0)'); q.addColorStop(1, F.mix('#ecfaff', '#94a4cc', dm)); g.fillStyle = q; g.fillRect(0, cy + 90, W, H + 60);
    /* rinks far away, floating, with their own small lights */
    for (n = Math.floor((G.camX * 0.2 - 160) / 210); n * 210 - G.camX * 0.2 < W; n++) { x = Math.round(n * 210 - G.camX * 0.2 + F.hash(n, 4) % 50); y = cy + 66 + F.hash(n, 8) % 46 + Math.round(Math.sin(G.frame / 80 + n) * 2); F.poly(g, F.mix('#6f94cc', '#5a6ca4', dm), [[x, y], [x + 120, y], [x + 96, y + 13], [x + 60, y + 24], [x + 22, y + 12]]); F.R(g, F.mix('#f6fdff', '#b0bcdc', dm), x, y - 3, 120, 4); F.R(g, '#c06a86', x + 58, y - 3, 3, 3); F.R(g, '#7e9cd4', x + 6, y - 13, 108, 2); for (i = 0; i < 9; i++) F.R(g, '#7e9cd4', x + 6 + i * 13, y - 13, 1, 10); }
  }
  /* the back of a room: glass, boards, and the crowd behind */
  function stand(M, g, ox, c0, c1) {
    var S = M.s, G = B(), R = F.R, x0 = S.X(c0) - ox, x1 = S.X(c1) - ox, i, k, x, dm = S.dim; if (x1 < 0 || x0 > G.W) return; var a = Math.max(x0, 0), b = Math.min(x1, G.W);
    R(g, F.mix('#3c4e94', '#262c5c', dm), a, 86, b - a, 50); for (k = 0; k < 2; k++) { R(g, F.mix(['#54689e', '#6880b8'][k], '#363c70', dm), a, 104 + k * 18, b - a, 3); for (i = Math.floor((a - x0) / 21); x0 + i * 21 < b; i++) { x = x0 + i * 21 + k * 10; if (x < x0 + 2 || x > x1 - 18) continue; var v = F.hash(i + c0, k + 3), up = S.calm ? 0 : S.cheer > 0 ? Math.abs(Math.sin(G.frame / 5 + v)) * 9 : v % 5 === 0 ? Math.abs(Math.sin(G.frame / 18 + v)) * 3 : 0; if (v % 9 === 4) continue; g.globalAlpha = k ? 1 : 0.75; g.drawImage(fan(v % 4, v >> 3), Math.round(x), Math.round(86 + k * 18 - up)); g.globalAlpha = 1; } }
    if (S.cheer > 0) for (i = 0; i < (b - a) / 26; i++) { var fx = a + i * 26 + (G.frame * 7 + i * 31) % 20; if ((G.frame + i * 5) % 14 < 3) R(g, '#ffffff', fx, 88 + (i * 17) % 36, 2, 2); }
    /* boards */
    R(g, '#1f2c54', a, 133, b - a, 59); R(g, F.mix('#eef4fa', '#a4b0cc', dm), a, 138, b - a, 54); R(g, '#3f78d8', a, 134, b - a, 5); R(g, '#8fb8f4', a, 134, b - a, 1); R(g, F.mix('#d8e2ee', '#8c98b8', dm), a, 150, b - a, 1); R(g, F.mix('#f2c23a', '#a88a4a', dm), a, 184, b - a, 8); R(g, F.mix('#ffe58a', '#b89c5c', dm), a, 184, b - a, 1);
    for (x = x0; x < x1; x += 64) if (x > -4 && x < G.W) { R(g, '#b8c4d8', x, 139, 1, 45); R(g, 'rgba(200,226,246,.5)', x, 84, 2, 50); } g.globalAlpha = 0.1; R(g, '#ffffff', a, 84, b - a, 50); g.globalAlpha = 1;
    for (i = Math.floor((a - x0) / 40); x0 + i * 40 < b; i++) { v = F.hash(i, c0 + 1); x = x0 + i * 40 + v % 20; if (x > x1 - 14 || x < x0) continue; R(g, 'rgba(50,56,84,.42)', x, 153 + v % 24, 6 + v % 7, 1); R(g, 'rgba(50,56,84,.3)', x + 3, 156 + v % 22, 5, 1); }
    var ads = ['FOUND: ONE GLOVE', 'TEN MILLIMETRE', 'WHOSE STICK IS THIS?', 'LOST & FOUND']; for (i = 0; x0 + 60 + i * 190 < x1 - 120; i++) F.text(g, ads[(i + c0) % 4], x0 + 118 + i * 190, 167, F.mix(['#d8505a', '#3f78d8', '#3f9a58', '#8a62c8'][(i + c0) % 4], '#eef4fa', 0.55 - dm * 0.2), 10, false);
  }
  function lamp(g, x, y, on, G) { F.R(g, F.O, x - 6, y - 2, 12, 4); F.disc(g, F.O, x, y - 5, 6); F.disc(g, on ? '#ff3a4a' : '#8a2a3c', x, y - 5, 5); F.R(g, on ? '#ffd0c8' : '#c45a68', x - 3, y - 9, 3, 2); if (on) { G.glowDisc(x, y - 5, 34, 'rgba(255,70,70,.9)', 0.6); var a = G.frame / 6; for (var i = 0; i < 2; i++) { var q = a + i * 3.14; g.globalAlpha = 0.24; F.poly(g, '#ff8a7a', [[x, y - 5], [x + Math.cos(q) * 70, y - 5 + Math.sin(q) * 26 - 8], [x + Math.cos(q) * 70, y - 5 + Math.sin(q) * 26 + 10]]); g.globalAlpha = 1; } } }
  function netDraw(M, g, q, ox) {
    var S = M.s, G = B(), R = F.R, x = Math.round(q.x - ox + (q.sh > 0 ? Math.sin(q.sh * 2) * 2 : 0)), y = q.y, w = q.w, h2 = q.h, i, on = q.lamp > 0; if (!F.seen(q.x - 50, q.w + 100)) return;
    if (q.mouse) { var u = Math.min(1, S.peek / 30); R(g, F.O, x - 1, y + 1, w + 2, h2 - 1); R(g, '#d8404c', x, y + 2, w, h2 - 2); R(g, '#141c38', x + 3, y + 5, w - 3, h2 - 5); if (S.gold || u > 0.2) { var mx = x + 5 + Math.round(u * 6); F.oval(g, '#a8a0b0', mx, y + 17, 5, 4); F.disc(g, '#c8c0d0', mx + 3, y + 13, 3); F.disc(g, '#ffb0c8', mx, y + 10, 2); F.disc(g, '#ffb0c8', mx + 5, y + 10, 2); R(g, F.O, mx + 4, y + 13, 1, 2); R(g, '#ff8aa8', mx + 6, y + 14, 1, 1); } else for (i = 0; i < 4; i++) R(g, '#b8c4d8', x + 4 + i * 4, y + 5, 2, h2 - 5); return; }
    var mesh = function (x, y, w, h2) { R(g, 'rgba(24,36,76,.55)', x, y, w, h2); for (var a = 0; a < w + h2; a += 6) { F.line(g, 'rgba(240,250,255,.85)', x + Math.max(0, a - h2), y + Math.min(h2 - 1, a), x + Math.min(w - 1, a), y + Math.max(0, a - w), 1); F.line(g, 'rgba(240,250,255,.6)', x + Math.max(0, a - h2), y + h2 - 1 - Math.min(h2 - 1, a), x + Math.min(w - 1, a), y + h2 - 1 - Math.max(0, a - w), 1); } };
    if (q.face === 'u') { mesh(x + 2, y + 6, w - 4, h2 - 8); R(g, F.O, x - 1, y, w + 2, 7); R(g, '#e8404c', x, y + 1, w, 5); R(g, '#ff9a90', x, y + 1, w, 1); R(g, F.O, x - 1, y, 6, h2); R(g, '#e8404c', x, y + 1, 4, h2 - 1); R(g, F.O, x + w - 5, y, 6, h2); R(g, '#c4303c', x + w - 4, y + 1, 4, h2 - 1); lamp(g, x + w + 12, y + 26, on, G); }
    else { var f = q.face === 'l' ? 1 : -1, fx = f > 0 ? x : x + w - 5; mesh(f > 0 ? x + 4 : x + 2, y + 4, w - 6, h2 - 4); R(g, F.O, x - 1, y - 1, w + 2, 6); R(g, '#e8404c', x, y, w, 4); R(g, '#ff9a90', x, y, w, 1); R(g, F.O, fx - 1, y - 1, 7, h2 + 1); R(g, '#e8404c', fx, y, 5, h2); R(g, '#ff9a90', fx, y, 1, h2); R(g, F.O, f > 0 ? x + w - 3 : x - 1, y + 6, 4, h2 - 6); R(g, '#a82a38', f > 0 ? x + w - 2 : x, y + 6, 2, h2 - 6); if (q.up) { R(g, F.O, x - 1, y + h2 - 2, w + 2, 6); R(g, '#e8404c', x, y + h2 - 1, w, 4); }
      if (q.three) { for (i = 0; i < 3; i++) { var lx = x + 6 + i * 15; R(g, F.O, lx - 6, y - 15, 13, 13); R(g, '#24305c', lx - 5, y - 14, 11, 11); var lit = q.n > i; F.disc(g, F.O, lx + 0.5, y - 8.5, 4.6); F.disc(g, lit ? '#ffd34a' : '#4a5478', lx + 0.5, y - 8.5, 3.6); if (lit) { R(g, '#fff6c0', lx - 1, y - 11, 2, 2); G.glowDisc(lx, y - 9, 14, 'rgba(255,220,110,.9)', 0.4); } } for (i = 0; i < q.n; i++) puck(g, x + 25 + (i === 1 ? 5 : 0), FL - 5 - i * 7, i === 1 ? 1 : 0); } else lamp(g, x + w / 2, y - 4, on, G); }
  }
  /* the jumbo on the ceiling */
  function jumbo(M, g, x, y) { var S = M.s, R = F.R, G = B(), off = S.dim > 0.4, fl = S.cheer > 60 && (G.frame >> 4) % 2; if (x < -70 || x > G.W + 70) return; R(g, F.O, x - 30, y - 30, 3, 32); R(g, F.O, x + 27, y - 30, 3, 32); R(g, F.O, x - 53, y - 1, 106, 34); R(g, '#3a4a84', x - 52, y, 104, 32); R(g, '#6478b8', x - 52, y, 104, 2); R(g, fl ? '#ffe27a' : '#101630', x - 48, y + 4, 96, 24); if (off) return; if (S.mach.n === 4 && G.P.x > S.X(106)) F.text(g, 'STORM!', x, y + 17, (G.frame >> 4) % 2 ? '#ff6a4a' : '#ffe27a', 18, false); else if (S.cheer > 60) F.text(g, fl ? 'FOUND!' : 'GOAL!', x, y + 17, fl ? '#d8404c' : '#ffe27a', 18, false); else { F.text(g, 'LOST', x - 25, y + 10, '#8fe8ff', 9, false); F.text(g, 'FOUND', x + 25, y + 10, '#ffb04a', 9, false); F.text(g, '0', x - 25, y + 21, '#d8f8ff', 13, false); F.text(g, String(S.found), x + 25, y + 21, '#ffe6b0', 13, false); } }
  function back(M, g, ox) {
    var S = M.s, G = B(), R = F.R, i; backdrop(M, g, ox);
    stand(M, g, ox, 0, 66); stand(M, g, ox, 71, 101); stand(M, g, ox, 106, 240);
    S.scuff.forEach(function (q) { var x = q[0] - ox; if (x > -8 && x < G.W + 8) { R(g, '#3a4058', x - 3, q[1], 6, 1); R(g, '#5a627c', x - 1, q[1] + 1, 5, 1); } });
    [[12, 40], [27, 32], [54, 32], [81, 32], [112, 32], [124, 32], [155, 32], [176, 32]].forEach(function (q) { jumbo(M, g, S.X(q[0]) - ox, q[1] === 40 ? 44 : 34 + (q[1] > 90 ? 0 : 0)); });
    /* face-off circles: a good place to stand */
    [8.5, 23, 53.5, 75].forEach(function (c) { var x = S.X(c) - ox; if (x < -40 || x > G.W + 40) return; F.oval(g, '#e8505a', x, FL + 3, 22, 3); F.oval(g, '#f4fcff', x, FL + 3, 19, 2); R(g, '#e8505a', x - 2, FL + 2, 5, 2); });
    S.nets.forEach(function (q) { if (q.dn > 60) return; g.save(); g.beginPath(); g.rect(0, -300, G.W, 300 + FL); g.clip(); if (q.dn) g.translate(0, q.dn); netDraw(M, g, q, ox); g.restore(); });
    /* the bank boards in the corner */
    S.boards.forEach(function (q) { var x = Math.round(q.x - ox), y = q.y; if (x < -30 || x > G.W + 30) return; var k = q.hit > 0 ? 2 : 0; F.poly(g, F.O, [[x - 9 + k, y + 13], [x + 15 + k, y - 13], [x + 21 + k, y - 13], [x + 21 + k, y + 13]]); F.poly(g, '#eef4fa', [[x - 5 + k, y + 12], [x + 17 + k, y - 11], [x + 19 + k, y - 11], [x + 19 + k, y + 12]]); F.line(g, '#3f78d8', x - 6 + k, y + 11, x + 15 + k, y - 11, 3); R(g, '#f2c23a', x + 2 + k, y + 8, 17, 4); });
    S.snow.forEach(function (q) { var x = q.x0 - ox; if (x < -80 || x > G.W + 20) return; F.oval(g, '#b8d8ee', x + 26, FL + 1, 28, 12); F.oval(g, '#ffffff', x + 24, FL + 1, 26, 11); F.oval(g, '#ffffff', x + 38, FL, 14, 14); F.oval(g, '#e4f4fc', x + 14, FL, 10, 6); });
  }
  function mid(M, g, ox) {
    var S = M.s, G = B(), R = F.R, i, x, y, Q = S.mach, D = S.dad;
    /* gates that go down into the ice */
    S.gates.forEach(function (q) { if (!q.open || q.u >= 1) return; g.save(); g.beginPath(); g.rect(0, -400, G.W, 400 + FL); g.clip(); var dy = Math.round(q.u * (q.r1 - q.r0 + 1) * T); for (var c = q.c0; c <= q.c1; c++) for (var r = q.r0; r <= q.r1; r++) boardTile(S, g, c, r, c * T - ox, r * T + dy, q); g.restore(); });
    /* the machine */
    if (F.seen(Q.x - 40, 120) && !(Q.end > 40)) { x = Math.round(Q.x - ox + (Q.sh > 0 ? Q.sh % 3 - 1 : 0) + (Q.end ? Q.end % 3 - 1 : 0)); y = FL; R(g, F.O, x - 1, y - 66, 50, 66); R(g, '#e07a2c', x, y - 65, 48, 60); R(g, '#ffb060', x, y - 65, 48, 3); R(g, '#a84c1c', x + 40, y - 62, 8, 57); R(g, '#3a4058', x + 4, y - 6, 40, 6); F.disc(g, F.O, x + 10, y - 3, 6); F.disc(g, F.O, x + 38, y - 3, 6); F.disc(g, '#8a90a0', x + 10, y - 3, 3); F.disc(g, '#8a90a0', x + 38, y - 3, 3);
      R(g, F.O, x - 9, y - 20, 16, 18); R(g, Q.warn ? '#ff5a4a' : '#565e80', x - 8, y - 19, 14, 16); R(g, '#141828', x - 8, y - 14, 10, 8); if (Q.warn) G.glowDisc(x - 4, y - 10, 24, 'rgba(255,90,70,.9)', 0.6);
      var mad = Q.n; for (i = 0; i < 2; i++) { F.disc(g, F.O, x + 13 + i * 18, y - 46, 7); F.disc(g, Q.hurt > 0 ? '#ffb0a0' : '#fff6d8', x + 13 + i * 18, y - 46, 6); R(g, F.O, x + 10 + i * 18, y - 47 + (mad > 2 ? (G.frame >> 2) % 3 - 1 : 0), 3, 4); F.line(g, '#a84c1c', x + 6 + i * 18, y - 53 + (i ? 3 : 0) + (i ? 2 : -1), x + 20 + i * 18, y - 53 + (i ? 0 : 3) + (i ? -1 : 2), 3); } if (Q.hurt > 0) Q.hurt--; F.text(g, 'PRACTICE', x + 24, y - 30, '#5a2010', 9, false); for (i = 0; i < 5; i++) { F.disc(g, F.O, x + 8 + i * 8, y - 70, 3.5); F.disc(g, i < Q.n ? '#ffd34a' : '#4a5478', x + 8 + i * 8, y - 70, 2.5); }
      F.poly(g, F.O, [[x + 6, y - 74], [x + 42, y - 74], [x + 48, y - 90], [x, y - 90]]); F.poly(g, '#565e80', [[x + 8, y - 75], [x + 40, y - 75], [x + 45, y - 89], [x + 3, y - 89]]); for (i = 0; i < 5; i++) puck(g, x + 8 + i * 8, y - 91 - (i % 2) * 5, 2); if (mad > 1 && G.frame % 12 === 0) G.part(Q.x + 24, y - 92, { vx: 0.2, vy: -0.8, g: -0.01, life: 40, size: 4, color: 'rgba(90,96,120,.5)' }); }
    else if (Q.end > 40 && F.seen(Q.x - 40, 120)) { x = Math.round(Q.x - ox); y = FL; R(g, F.O, x + 1, y - 26, 44, 26); R(g, '#8a90a0', x + 2, y - 25, 42, 25); R(g, '#b8c0d0', x + 2, y - 25, 42, 2); F.poly(g, '#e07a2c', [[x + 2, y - 25], [x + 14, y - 34], [x + 20, y - 25]]); R(g, F.O, x + 10, y - 18, 7, 2); R(g, F.O, x + 28, y - 18, 7, 2); R(g, F.O, x + 17, y - 9, 10, 2); }
    /* Dad in goal, in everything he found in the bag */
    if (D.st && !S.dadw && F.seen(D.x - 40, 80)) { x = Math.round(D.x - ox); y = FL - Math.round(D.hop || 0); var bent = D.st === 'oof' ? 4 : 0; F.person(g, 'dad', x, y + (bent ? 1 : 0), -1, 0); for (i = 0; i < 2; i++) { var wx = x - 11 + i * 12; R(g, F.O, wx, y - 8, 11, 8); R(g, '#f4ecdc', wx + 1, y - 7, 9, 6); R(g, '#d8404c', wx + 1, y - 5, 9, 1); R(g, '#d8404c', wx + 1, y - 3, 9, 1); R(g, '#ffffff', wx + 1, y - 7, 9, 1); } var up = D.st === 'show' ? 16 : 0; if (up) R(g, F.O, x - 13, y - 26, 4, 16); R(g, F.O, x - 21, y - 19 - up, 12, 12); R(g, '#8a5a34', x - 20, y - 18 - up, 10, 10); R(g, '#b07c4c', x - 20, y - 18 - up, 10, 3); for (i = 0; i < 3; i++) R(g, '#5e3a20', x - 18 + i * 3, y - 14 - up, 1, 6); if (D.st === 'show') puck(g, x - 15, y - 22 - up, 0); if (D.st !== 'show') { F.line(g, F.O, x + 16, y - 24, x + 11, y - 3, 3); F.line(g, '#e0b070', x + 16, y - 24, x + 11, y - 3, 2); R(g, F.O, x - 1, y - 4, 14, 5); R(g, '#e0b070', x, y - 3, 12, 3); R(g, '#f4ecdc', x + 1, y - 3, 5, 3); } }
    /* pucks that rained down */
    S.rain.forEach(function (q) { g.globalAlpha = Math.min(1, (220 - q.t) / 40); puck(g, q.x - ox, q.y, 4); }); g.globalAlpha = 1;
    M.things.forEach(function (t) { if (t.st === 'sit') { if (t.by) G.glowDisc(t.x - ox, t.y, 14, 'rgba(143,232,255,.8)', 0.3); puck(g, t.x - ox, t.y, t.by ? 1 : 0); R(g, '#ffffff', t.x - ox - 8, FL - 3, 16, 3); } });
  }
  function over(M, g, ox) {
    var S = M.s, G = B(), P = G.P, R = F.R, i, x, y;
    /* the dotted line: all of it in the first two rooms, after that only to the first wall, and a little stub */
    if (M.held.length && !P.dead && !G.L.cleared && !S.hold) { var q = shotOf(), all = P.x < S.X(46), t = { x: q.x, y: q.y, vx: q.vx, vy: q.vy, go: 0, nb: 0, lb: null }, e = null, n = 0, after = 0; while (!e && n++ < 130) { e = glide(M, t, true); if (t.nb && !all && ++after > 3) break; if (all && t.nb > 2) break; if (n % 3 === (G.frame >> 2) % 3) { R(g, '#10142e', t.x - ox - 3, t.y - 2, 5, 5); R(g, after ? '#ff9a3a' : '#ffe94a', t.x - ox - 2, t.y - 1, 3, 3); } } if (e && e.net) { var N = e.net; G.glowDisc(N.x + N.w / 2 - ox, N.y + N.h / 2, 28, 'rgba(255,226,122,.9)', 0.35 + 0.15 * Math.sin(G.frame / 5)); } }
    M.things.forEach(function (t) { if (t.st !== 'go') return; for (i = 1; i < 6; i++) { g.globalAlpha = 0.4 - i * 0.07; R(g, t.by ? '#8fe8ff' : '#ffe27a', t.x - ox - t.vx * i * 0.7 - 5, t.y - t.vy * i * 0.7 - 2, 10, 4); } g.globalAlpha = 1; puck(g, t.x - ox, t.y, t.by ? 1 : 0); });
    S.foes.forEach(function (f) { x = f.x - ox; for (i = 1; i < 5; i++) { g.globalAlpha = 0.4 - i * 0.08; R(g, f.mine ? '#ffe27a' : '#ff6a4a', x - f.vx * i * 1.3 - 5, f.y - f.vy * i * 1.3 - 2, 10, 4); } g.globalAlpha = 1; puck(g, x, f.y, f.mine ? 0 : 2); if (!f.mine && Math.abs(f.x - P.x - 5 - (P.face || 1) * 14) < 34 && Math.abs(f.y - P.y - 9) < 18) { g.globalAlpha = 0.9; F.poly(g, '#ffe27a', [[x - 4, f.y - 16], [x + 4, f.y - 16], [x, f.y - 10]]); g.globalAlpha = 1; } });
    S.marks.forEach(function (q) { x = q.x - ox; var k = q.t; g.globalAlpha = 1 - k / 14; for (i = 0; i < 6; i++) { var a = i * 1.05; R(g, '#ffffff', x + Math.cos(a) * (3 + k) - 1, q.y + Math.sin(a) * (3 + k) - 1, 2, 2); } g.globalAlpha = 1; });
    if (S.give && !S.given) { var u = S.give.t / 40; puck(g, S.give.x0 + (P.x + 5 - S.give.x0) * u - ox, S.give.y0 + (P.y - 6 - S.give.y0) * u - Math.sin(u * 3.14) * 14, 0); }
    if (S.flash > 0) { g.globalAlpha = 0.11 * S.flash / 26; R(g, '#ff4a4a', 0, G.camY - G.VT, G.W, G.H + G.VT + 200); g.globalAlpha = 1; }
    if (S.dim > 0) { g.globalAlpha = S.dim * 0.3; R(g, '#10143c', 0, G.camY - G.VT, G.W, G.H + G.VT + 200); g.globalAlpha = 1; }
    if (S.mit) { G.glowDisc(S.mit.x - ox, S.mit.y, 26, 'rgba(255,240,220,.7)', 0.35); g.save(); g.translate(Math.round(S.mit.x - ox), Math.round(S.mit.y)); g.rotate(S.mit.down ? 1.5 : Math.sin(S.mit.t / 14) * 0.4); g.drawImage(F.item('mitten', 0, false), -11, -11, 23, 23); g.restore(); }
    if (S.mur) for (i = 0; i < 3; i++) { x = M.pipe.spots[0].x - ox + Math.sin(G.frame / 6 + i * 2) * 5 + 12 + i * 6; y = 150 - i * 11 - (G.frame % 20) * 0.4; g.globalAlpha = 0.7 - i * 0.18; F.text(g, '~', x, y, '#c79bff', 14); g.globalAlpha = 1; }
    if (S.tn === 4 && !S.soft && S.idle > 40 && Math.abs(P.x + 5 - M.pipe.spots[0].x) < 60 && !B().line()) F.keyTag(g, M.pipe.spots[0].x - ox, 134, 'KNOCK');
    if (S.ring && S.ring.t < 260) ringDraw(g, S, G, ox);
  }
  /* the red ring: three words, going by */
  function ringDraw(g, S, G, ox) {
    var u = S.ring.t / 250, x = S.ring.x - ox - 190 + u * 256, y = 160 - u * 50 - Math.pow(Math.max(0, u - 0.6), 1.6) * 950, r = 24, i, a, w = Math.sin(G.frame / 20) * 1.5; g.save(); G.glowDisc(x, y, 62, 'rgba(255,60,80,.8)', 0.55);
    for (i = 0; i < 64; i++) { a = i / 64 * 6.2832; var z = 1 + (i * 7 % 5 === 0 ? 1 : 0) + (i % 3 === 0 ? 1 : 0), px = x + Math.cos(a) * (r + w), py = y + Math.sin(a) * (r * 0.62 + w); g.globalAlpha = 0.95; R2(g, '#a81c34', px - z, py - z + 1, z * 2 + 1, z * 2 + 1); R2(g, i % 4 ? '#ff4a5e' : '#ffb0b4', px - 1, py - 1 - z * 0.4, 3, 3); }
    for (i = 1; i < 6; i++) { g.globalAlpha = 0.2 - i * 0.03; for (a = 0; a < 6.28; a += 0.3) R2(g, '#ff4a5e', x - i * 9 + Math.cos(a) * r, y + i * 8 + Math.sin(a) * r * 0.62, 2, 2); } g.restore(); g.globalAlpha = 1;
  }
  var R2 = function (g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

  KinanLevels.register({
    id: 'lab-w19-6', world: 0, name: 'THE PUCK STORM', theme: 500, up: 8, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE PUCK STORM', cols: W, heights: h,
      solid: [[20, 2, 20, 11], [21, 0, 44, 1], [30, 7, 31, 11], [47, 0, 65, 1], [64, 2, 64, 11], [73, 0, 94, 1], [93, 2, 93, 11], [108, 0, 140, 1], [139, 2, 139, 11], [144, 0, 170, 1], [150, 2, 151, 11], [172, 0, 200, 1], [199, 2, 199, 11]],
      s2checkpoints: [[46, 11], [72, 11], [107, 11], [142, 11], [172, 11]],
      candles: C, tiles: {}, goldenCandle: { col: 276, row: 0 },
      moon: {
        cues: CUES, len: 206, cap: 1, far: [0, 0], hue: 'ice', leave: 999,
        piles: [[8, 11, 'puck', 1, 0], [96, 11, 'puck', 1, 0], [144, 11, 'puck', 1, 0]],
        pipe: { row: 2, c0: 171, c1: 199, spots: [[185, 10]] },
        fam: [['mom', 1.8, 11], ['shad', 6, 11], ['annie', 25, 11], ['chenoa', 48, 11], ['mom', 175, 11], ['shad', 177, 11], ['annie', 179, 11], ['chenoa', 181, 11]],
        keeper: [], signs: [], props: [], hints: []
      },
      talk: talk,
      goal: { col: 205, row: 11 }
    }]
  });
})();
