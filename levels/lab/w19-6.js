/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 6: THE PUCK STORM (this is where the world turns)
   Pucks don't stick. They go on, same angle in, same angle out, until they hit something. He has one, and it comes back.
     1  the net           he shoots, he scores
     2  over the boards   one bank, off the ceiling (the dotted line still shows all of it; from here on only the first bounce)
     3  over the top      a net with its back to him, and a ledge: from up there the shot goes over it, and comes in from behind
     4  the yard          Dad in goal. He stops everything, but he jumps when Kinan jumps, and he hangs up there. So: fake him out,
                          or jump when Same's puck is on its way (or off the ceiling, right over his glove). And there's a hat on the fence
     5  the puck storm    a practice machine that nobody switched off. Its own pucks back to it: two flat ones, then it puts up a plate, and
                          only a hopping one goes over that, met in the air. Then the shutter comes down, and nothing goes back any more:
                          rows to jump, low and high ones by turns, two snakes. Then once more
     6  the pond          a floe that goes up and down, three beats each time. Only from the very top his puck gets as far as the snow. Three beats
                          later Same's comes behind (jump!) and knocks it on, round the last corner. And the pond freezes over, right to the other side
     7  three lamps       the net hangs high. Shad drives the ice machine: from its roof the shot goes flat (or a bank from the ice).
                          One, SAME, and one short. So he knocks
        the red ring goes by. After that the pipe doesn't answer any more
   The golden candle: the mouse has it, in a helmet high up on the wall at the very start. Only what comes down off the ceiling goes in there.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 330, CUES = 236, FL = 192, CE = 32, WET = 147, SHORE = 166, h = [], c, B = function () { return F.B; };
  for (c = 0; c < W; c++) h.push(c >= 66 && c < 71 || c >= 99 && c < 106 || c >= WET && c < SHORE ? null : 192);
  var C = [], put = function (c, r) { C.push([c, r]); }, row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) put(k, r); };
  row(11, 15, 11); row(23, 27, 7); put(28, 5); put(30, 4); put(33, 4); put(35, 5); put(48, 9); put(50, 8); put(52, 6); put(54, 6); put(57, 7); put(59, 7); put(61, 7); put(62, 9); put(66, 8); put(67, 7); put(69, 7); put(70, 8); row(75, 82, 11); put(100, 8); put(102, 7); put(104, 7); put(105, 8); row(110, 134, 11, 4); row(112, 132, 7, 5); row(143, 146, 11); put(149, 5); put(150, 5); row(152, 164, 11, 3); row(173, 181, 11, 4); put(186, 7); put(188, 7); put(190, 7); row(203, 219, 11, 4);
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
    ['ANNIE', 'Step aside, buddy! Same\'s right behind you.', 2.2],
    ['CHENOA', 'He jumps when YOU jump!', 1.8],
    ['ANNIE', 'That\'s ours, buddy. Send it back its OWN ones!', 2.4],
    ['SHAD', 'It\'s got a flat roof, bud. Just saying.', 2],
    ['ANNIE', 'Wait till it\'s all the way UP, buddy!', 1.9],
    ['ANNIE', 'It hops! Get it while it\'s up!', 1.8]
  ]);

  /* ---- A PUCK: straight on, and off everything ---- */
  F.kind('puck', { w: 12, h: 6, stick: false, range: 1, draw: function (g, t, x, y) { puck(g, x, y, t.by ? 1 : 0); } });
  function puck(g, x, y, k) { var R = F.R; x = Math.round(x); y = Math.round(y); R(g, '#0c0a18', x - 7, y - 3, 14, 7); R(g, '#0c0a18', x - 6, y - 4, 12, 9); R(g, k === 2 ? '#1f5a3c' : k === 5 ? '#8a1c14' : k === 4 ? '#5a6284' : '#2c2a3c', x - 6, y - 3, 12, 6); R(g, ['#ffd34a', '#5fe0f0', '#5fe08a', '#ffd34a', '#8a94b4', '#ff7a2a'][k], x - 6, y - 3, 12, 2); R(g, ['#fff6c0', '#d8ffff', '#d0ffd8', '#fff6c0', '#b4bcd4', '#ffe8a0'][k], x - 4, y - 3, 5, 1); }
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
      for (k = 0; k < S.boards.length; k++) { q = S.boards[k]; if (t.lb !== q && Math.abs(t.x - q.x) < 5 && Math.abs(t.y - q.y) < 5) { t.x = q.x; t.y = q.y; var a = t.vx; if (q.dn) { t.vx = t.vy; t.vy = a; } else { t.vx = -t.vy; t.vy = -a; } t.lb = q; t.nb++; if (!quiet) { knock(M, t); q.hit = 12; } } }
      for (k = 0; k < S.nets.length; k++) { q = S.nets[k]; if (q.off || q.mouse && (S.gold && !q.keep || t.vy <= 0 || t.nb !== 1)) continue; if (t.x > q.x && t.x < q.x + q.w && t.y > q.y && t.y < q.y + q.h) { if (q.face === 'l' ? t.vx > 0 && ox < q.x + 14 : q.face === 'r' ? t.vx < 0 && ox > q.x + q.w - 14 : t.vy > 0) { if (q.can && !q.can(t)) { t.vx = -t.vx; t.x = ox; t.nb++; if (!quiet) knock(M, t); } else return { net: q }; } else if (q.face !== 'u' && t.vx) { t.x = ox; t.vx = -t.vx; t.nb++; if (!quiet) knock(M, t); } } }
      if (S.dad.st && S.dad.st !== 'beat' && Math.abs(t.x - S.dad.x) < 11 && S.dad.stops(t)) return { dad: 1 };
      if (S.mach && S.mach.n < 4 && t.vx > 0 && t.x > S.mach.x - 6 && t.x < S.mach.x + 30 && t.y > FL - 70) { t.x = ox; t.vx = -t.vx; t.nb++; if (!quiet) return { mach: 1 }; }
      if (Math.abs(t.vy) < 1) { for (k = 0; k < M.things.length; k++) { q = M.things[k]; if (q !== t && q.st === 'sit' && Math.abs(q.x - t.x) < 12 && Math.abs(q.y - t.y) < 8 && !quiet) return { sit: q }; } if (!t.shoved) for (k = 0; k < S.snow.length; k++) if (t.x > S.snow[k].x0 + 14 && t.x < S.snow[k].x1 && Math.abs(t.y - S.snow[k].y) < 8) return { snow: S.snow[k] }; }
      if (!quiet && S.hat && !S.hat.t && Math.abs(t.x - S.hat.x) < 11 && Math.abs(t.y - S.hat.y) < 11) hatTrick(M, t);
      if (!S.ice && B().P.x < S.X(SHORE) && B().P.x > S.X(141) && (t.x > S.X(171) || t.x < S.X(140)) || t.y > 250) return 'lost';
      if (t.go > 74 * T || t.x < 0) return 'lost';
    }
    return null;
  }
  function knock(M, t) { var S = M.s; F.tone(t.by ? 300 : 210 + t.nb * 40, 0.07, 'square', t.by ? 0.02 : 0.045, 130); F.tone(900 + t.nb * 160, 0.05, 'triangle', t.by ? 0.02 : 0.05); S.marks.push({ x: t.x, y: t.y, t: 0 }); if (S.marks.length > 12) S.marks.shift(); if (!t.by && !t.foe) { S.scuff.push([Math.round(t.x), Math.round(t.y)]); if (S.scuff.length > 40) S.scuff.shift(); F.say(t.x, t.y - 12, ['CLACK!', 'TOCK!', 'CLACK!'][t.nb % 3], '#ffffff', 22, 11); } }
  /* (the floe is at the top as good as: then it goes exactly along the shelf) */
  function shotOf() { var P = B().P, d = P.face || 1, S = F.cur().s; return P.onGround ? { x: P.x + 5 + d * 6, y: S.floe && P.rideM === S.floe && atTop(S) ? TOPY - 6 : FL - 6 + (P.y + P.h - FL), vx: d * 8, vy: 0 } : { x: P.x + 5 + d * 4, y: P.y + 8, vx: d * 6, vy: -6 }; }
  var TOPY = 128, atTop = function (S) { return S.floe.y < TOPY + (B().easy ? 14 : 9); };
  /* which net this shot would end in (for the robots) */
  function ahead(M) { if (!M.held.length) return -1; var t = Object.assign(shotOf(), { go: 0, nb: 0, lb: null }), e = null, n = 0; while (!e && n++ < 200) e = glide(M, t, true); return e && e.net ? M.s.nets.indexOf(e.net) : -1; }
  /* (the kit takes a thing's pad away with the thing: so each has one, even if nobody can stand on it) */
  function nopad(M) { var m = { kind: 'pad', ride: 'moon', own: true, off: true, x: 0, y: -999, x0: 0, y0: 0, w: 1, h: 1, dx: 0, dy: 0, f: function () {} }; M.tw.movers.push(m); return m; }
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
    if (q.mouse) { q.lamp = 0; S.found--; S.cheer = 60; if (q.done) q.done(t, first); return; }
    if (first) { horn(); S.cheer = 170; S.hang = 78; S.flash = 26; G.shake(4); G.haptic(40); F.say(q.x + q.w / 2 - 14, Math.max(74, q.y - 42), 'GOAL!', '#ffe27a', 90, 26); G.confetti(true); for (var i = 0; i < 6; i++) F.tone([523, 659, 784, 1047, 784, 1047][i], 0.12, 'square', 0.0001 + 0.045); }
    else { horn(1); S.cheer = Math.max(S.cheer, 50); F.say(q.x + q.w / 2, q.y - 30, t.by ? 'SAME!' : 'GOAL!', t.by ? '#8fe8ff' : '#ffe27a', 50, 14); }
    if (q.done) q.done(t, first);
  }

  F.level('19-6', {
    init: function (M, a, base) {
      var X = function (c) { return (base + c) * T; }, S = M.s = { base: base, nets: [], boards: [], slots: [], snow: [], gates: [], marks: [], scuff: [], foes: [], shots: [], rain: [], hats: [], cheer: 0, flash: 0, found: 0, miss: 0, dad: { st: '', x: X(87), t: 0, hop: 0, up: 0, saves: 0, stops: function (t) { return t.y > FL - 34 - this.hop && t.y < FL - this.hop + 2; } }, dim: 0, tn: 0, tt: 0, ring: null, calm: 0 };
      M.noKick = 1; S.X = X; S.pucks = 0; S.short = 0;
      var g1 = gate(S, 20, 20, 2, 11), g2 = gate(S, 30, 31, 7, 11), g3 = gate(S, 64, 64, 2, 11), g4 = gate(S, 93, 93, 2, 11), g5 = gate(S, 139, 139, 2, 11), g7 = gate(S, 199, 199, 2, 11); S.g5 = g5; S.g7 = g7;
      var net = function (o) { o.on = 0; o.lamp = 0; o.sh = 0; S.nets.push(o); return o; };
      net({ x: X(17), y: 154, w: 40, h: 38, face: 'l', sinks: 1, done: function (t, f) { if (f) { F.soon(0); open(M, g1); } } });
      net({ x: X(36), y: 164, w: 60, h: 28, face: 'u', done: function (t, f) { if (f) { F.soon(1, 2, 3); open(M, g2); } } });
      net({ x: X(56) + 5, y: 150, w: 42, h: 42, face: 'r', low: 1, done: function (t, f) { if (f) open(M, g3); } });
      net({ x: X(90), y: 150, w: 42, h: 42, face: 'l', dadnet: 1, done: function (t, f) { if (f) { open(M, g4); var D = S.dad; if (!t.by) { t.st = 'gone'; D.has = 1; } D.st = 'beat'; D.t = 0; F.soon(4); } } });
      net({ x: X(166) + 8, y: 56, w: 34, h: 40, face: 'l', up: 1, done: function (t, f) { if (f) S.ice = 1; } });
      S.last = net({ x: X(195), y: 110, w: 42, h: 44, face: 'l', three: 1, n: 0, done: function (t) { t.st = 'in'; if (S.last.n < 3) S.last.n++; S.last.on = 1; if (S.last.n === 3) { S.end = 1; } } });
      S.mouse = net({ x: X(1) + 2, y: 100, w: 30, h: 26, face: 'u', mouse: 1, done: function (t, f) { if (S.gold) return; S.gold = 1; S.goldT = 0; B().confetti(true); B().freeze(4); F.say(X(3), 84, 'SQUEAK!', '#ffc0d8', 90, 16); F.tone(1400, 0.2, 'square', 0.04, 2200); } });
      S.boards.push({ x: X(62) + 6, y: TOPY - 6, dn: 1, arm: X(64) }, { x: X(62) + 6, y: 176 }, { x: X(163), y: TOPY - 6, arm: X(163) }, { x: X(163), y: 76 }); S.snow.push({ x0: X(158), x1: X(161), y: TOPY - 6 });
      S.hat = { x: X(71) + 305, y: 129, t: 0 };
      /* the one over the second hole goes to and fro; the one on the pond goes up and down, as long as Same is behind him: so Same's shot comes at the same height */
      var pad = function (w, f) { var m = { kind: 'pad', ride: 'moon', own: true, x: -99, y: 0, x0: 0, y0: 0, w: w, h: 6, dx: 0, dy: 0, off: false, f: f }; M.tw.movers.push(m); return m; };
      S.raft = pad(46, function (m) { m.x = X(99) + 33 - 27 * Math.cos(M.t / (B() && B().easy ? 50 : 38)); m.y = FL - 3 + Math.round(Math.sin(M.t / 20)); });
      S.floe = pad(50, function (m) { m.x = X(148); var y = TOPY + 16 - 16 * F.clamp(1.5 * Math.cos(M.t / F.LAG * 6.2832), -1, 1); m.y = S.ice ? Math.min(FL - 1, Math.max(m.y || 0, y) + 2) : y; m.off = S.ice > 40; });
      S.mach = { x: X(128), t: 0, n: 0, sh: 0, seq: 0, shut: 0, own: 0, plate: 0 };
      cart(M, S, X);
    },
    kick: function (M, d) {
      var S = M.s, G = B(), P = G.P, Z = M.pipe, i, q; if (S.hold) return true;
      /* a one-timer: straight back where it came from */
      q = S.foes.find(function (f) { return !f.mine && !f.hot && Math.abs(f.x - P.x - 5 - d * 14) < 26 && Math.abs(f.y - P.y - 9) < 18; }); if (!q) { q = S.foes.find(function (f) { return !f.mine && !f.hot && Math.abs(f.x - P.x - 5) < 30 && Math.abs(f.y - P.y - 9) < 18; }); if (q) { d = -d; P.face = d; } }                 /* (he may have looked the other way: he turns round for it) */
      if (q) { q.mine = 1; S.taught = (S.taught || 0) + 1; q.vx = Math.abs(q.vx) * 1.7 * d; if (Math.abs(q.vx) < 7) q.vx = 7 * d; q.vy = q.y > FL - 20 || q.hop ? 0 : q.vy * 0.4; q.hop = 0; P.inv = Math.max(P.inv, 10); G.freeze(4); F.say(q.x, q.y - 22, 'ONE-TIMER!', '#ffe27a', 40, 16); F.tone(700, 0.1, 'square', 0.07, 200); F.tone(180, 0.12, 'triangle', 0.12, 90); G.haptic(20); spray(M, q.x, q.y, d, 8); return true; }
      if (S.foes.some(function (f) { return f.hot && Math.abs(f.x - P.x - 5 - d * 10) < 28 && Math.abs(f.y - P.y - 9) < 20; })) { F.say(P.x + 5, P.y - 18, 'TOO HOT!', '#ff9a5a', 34, 13); F.tone(200, 0.1, 'square', 0.05, 120); return true; }
      if (Z && S.last.n >= 2 && Math.abs(Z.spots[0].x - (P.x + 5 + d * 12)) < 17 && P.y < Z.spots[0].y + 12 && P.y > 130) { if (S.tn > 1 && S.tn < 4 || S.tn > 5) return true; return false; }
      if (M.held.length) { var t = M.held.shift(), s = shotOf(); shoot(M, t, s); M.stats.kicks++; if (!S.calm) S.shots.push({ at: M.t + 81, q: s }); return true; }
      for (i = 0; i < M.things.length; i++) { q = M.things[i]; if (!q.by && q.st === 'sit') { gone(M, q); return true; } } return true;
    },
    answers: function () { return 1; },
    knock: function (M, n, s) { turnKnock(M, n, s); return true; },
    again: function (M) { var S = M.s; S.shots = []; S.foes = []; S.mach.t = -60; if (S.mach.n === 3) { S.mach.w = 0; S.mach.lands = []; } M.things.forEach(function (t) { if (!t.by && (t.st === 'go' || t.st === 'sit') && S.last.n < 1) gone(M, t); }); if (M.held.length === 0 && !M.things.some(function (t) { return !t.by && t.st !== 'gone'; })) S.lack = 1; },
    pre: function (M) {
      var S = M.s, G = B(), P = G.P, X = S.X, i, t, e; M.recKick = null; S.tt++; if (S.tt % 60 === 1 && !S.calm && G.AudioSys.music) S.vol = Math.max(S.vol || 0, G.AudioSys.music.gain.value);
      if (S.cheer > 0) S.cheer--; if (S.flash > 0) S.flash--; S.marks.forEach(function (q) { q.t++; }); S.marks = S.marks.filter(function (q) { return q.t < 14; }); S.boards.forEach(function (q) { if (q.hit > 0) q.hit--; });
      S.gates.forEach(function (g) { if (g.open && g.u < 1) g.u = Math.min(1, g.u + (S.calm ? 0.012 : 0.03)); }); S.nets.forEach(function (q) { if (q.sinks && q.on && q.lamp < 60) { q.off = 1; q.dn = (q.dn || 0) + 1; } if (q.lamp > 0) q.lamp--; if (q.sh > 0) q.sh--; });
      if (S.hang > 0) S.hang--;
      /* the mouse tips her helmet, and out it rolls */
      if (S.gold && S.goldT < 60) { S.goldT++; if (S.goldT === 24) { e = G.gold(); if (e && !e.got) { e.x = X(4); e.y = 166; G.dust(X(3) + 8, 180, 8, 'rgba(255,240,180,.9)'); } } }
      /* pucks on their way */
      for (i = 0; i < M.things.length; i++) {
        t = M.things[i]; if (t.st === 'back' && t.by) t.st = 'gone'; if (t.st !== 'go') continue; e = glide(M, t);
        if (!e) { if (t.by && P.x > X(94) && Math.abs(t.vy) < 1 && !P.dead && P.onGround && t.t > 0 && Math.abs(t.x - P.x - 5) < 9 && P.y + P.h > t.y - 3 && P.y < t.y) { t.st = 'gone'; F.say(P.x + 5, P.y - 18, 'BONK!', '#8fe8ff', 36, 14); P.vy = -3.4; P.onGround = false; F.tone(240, 0.12, 'triangle', 0.08, 120); S.inway = (S.inway || 0) + 1; if (S.inway === 1 || S.inway === 4) F.soon(14); } continue; }
        if (e === 'lost') { if (!t.by && P.x > X(45) && P.x < X(92)) { if (++S.miss === 2) F.soon(5); } if (!t.by && P.x > X(146) && !S.ice && ++S.short === 2) F.soon(18); gone(M, t); }
        else if (e.net) { goal(M, e.net, t); if (t.st === 'go') gone(M, t); }
        else if (e.dad) dadHit(M, t);
        else if (e.mach) { machOwn(M, t); }
        else if (e.sit) { var q = e.sit; q.st = 'go'; q.t = 0; q.go = 0; q.nb = 0; q.lb = null; q.vx = t.vx; q.vy = 0; q.shoved = 1; q.x += t.vx > 0 ? 8 : -8; t.st = 'sit'; t.t = 0; t.x = q.x - (t.vx > 0 ? 18 : -18); if (t.by) t.dies = 1; F.say(q.x, q.y - 24, 'CLACK!', '#ffe27a', 50, 22); G.freeze(5); G.shake(3); F.tone(1200, 0.08, 'square', 0.08, 500); F.tone(200, 0.12, 'triangle', 0.14, 90); spray(M, q.x, q.y, -1, 10); }
        else if (e.snow) { t.st = 'sit'; t.t = 0; t.y = e.snow.y; F.say(t.x, t.y - 22, 'FLUMP.', '#d8f0ff', 50, 13); F.tone(160, 0.2, 'triangle', 0.06, 70); spray(M, t.x, t.y, -1, 8); spray(M, t.x, t.y, 1, 8); }
      }
      M.things.forEach(function (t) { if (t.st === 'sit' && (t.dies && t.t > 40 || t.by && t.t > 200)) t.st = 'gone'; if (t.st === 'sit' && !t.by && Math.abs(t.x - P.x) > 26 * T) gone(M, t); });
      if (S.shots.length && M.t >= S.shots[0].at) { var sh = S.shots.shift(); if (!P.dead) { var nt = { k: 'puck', by: 1, a: 0, sq: 0, c: 1, pad: nopad(M) }; M.things.push(nt); if (sh.q.x > X(94) && !sh.q.vy) sh.q.x -= sh.q.vx > 0 ? 34 : -34; shoot(M, nt, sh.q); if (M.same) { M.same.sq = 7; F.say(M.same.x, M.same.f - 34, 'SAME!', '#8fe8ff', 30, 11); } } }
      /* he lost his only one down a hole, or came back without: there's one more on the pile */
      if (S.lack) { S.lack = 0; M.piles.forEach(function (p) { if (Math.abs(p.x - P.x) < 40 * T) p.n = 1; }); }
      /* Same's shin was in the way: the net gives the first one back, and so does the snow */
      e = M.things.some(function (t) { return t.st === 'go'; }) || S.shots.length; S.still = e ? 0 : (S.still || 0) + 1;
      if (S.last.n === 1 && S.still > 70) { S.last.n = 0; S.last.sh = 14; t = M.things.find(function (t) { return t.st === 'in' && !t.by; }); if (t) { gone(M, t); F.say(S.last.x + 20, 78, 'PTOO!', '#ffffff', 40, 14); } }
      if (S.still > 150) M.things.forEach(function (t) { if (t.st === 'sit' && !t.by) gone(M, t); });
      if (P.onGround && Math.abs(P.vx) > 2.4 && G.frame % 6 === 0) G.part(P.x + 5 - (P.face || 1) * 5, P.y + P.h - 1, { vx: -(P.face || 1) * 0.5, vy: -0.7, g: 0.08, life: 14, size: 1, color: '#ffffff' });
      dadTick(M); machTick(M); cartTick(M); iceTick(M); hatTick(M); turn(M); homeward(M);
      if (S.calm) M.fam.forEach(function (f) { if (G.L.cleared) { f.vy = 0; f.hop = 0; } });
    },
    cam: function (M) { return window.innerWidth > window.innerHeight * 1.9 ? -34 : -12; },
    hall: function (M) { var G = B(), S = M.s, X = S.X, w = G.seen[1], x = G.P.x + 5 - w * (S.tn > 1 ? 0.5 : w < 340 ? 0.17 : 0.36); var l = G.seen[0], fit = function (c) { return Math.min(G.P.x - 24 - l, X(c) - w); };
      if (G.P.x < X(15) && G.P.face < 0 && !S.gold && S.nets[0].on) x = G.P.x < X(15) ? Math.min(x, -l) : x;                /* he looks back: there's somebody up there */
      if (G.P.x > X(71) && G.P.x < X(93) && (!S.gates[3].open || S.hang > 0)) x = Math.max(X(70), fit(94.4));              /* a goal is held in the picture until it has been one */
      if (G.P.x > X(142) && G.P.x < X(154) && (!S.ice || S.hang > 0)) x = fit(169.8);
      if (G.P.x > X(50) && G.P.x < X(56) && w > 340) x = Math.min(x, X(46) - l);
      if (G.P.x > X(173) && (S.tn === 0 || S.tn >= 6 && G.P.x < X(192))) x = Math.max(x, fit(199)); return Math.max(-l, x); },
    look: function (M) { var S = M.s; return { ahead: ahead(M), sit: S.shots.length, foev: S.foes.filter(function (f) { return !f.mine; }).map(function (f) { return +f.vy.toFixed(1); }), found: S.found, nets: S.nets.map(function (n) { return n.on; }).join(), ice: S.ice | 0, floe: Math.round(S.floe.y), raft: Math.round(S.raft.x), hops: S.foes.filter(function (f) { return f.hop && !f.mine; }).map(function (f) { return [Math.round(f.x), Math.round(f.y), +f.vy.toFixed(1)]; }), hat: S.hat.t, gates: S.gates.map(function (g) { return g.open; }).join(), dad: S.dad.st, mach: S.mach.n, foes: S.foes.filter(function (f) { return !f.mine; }).map(function (f) { return [Math.round(f.x), Math.round(f.y), Math.round(f.vx)]; }), tn: S.tn, last: S.last.n, cart: S.cart ? Math.round(S.cart.x) : 0, dhop: Math.round(S.dad.hop), w: S.mach.w | 0, lands: (S.mach.lands || []).map(function (q) { return [Math.round(q.x), q.t]; }), wild: S.mach.wild | 0, gold: S.gold | 0, hold: S.hold | 0 }; },
    tile: tile, below: below, back: back, mid: mid, over: over
  });

  /* ---- DAD IN GOAL: up when Kinan goes up, and he hangs there like the big ones on television ---- */
  function dsay(M, x, y, w, t, z) { M.words = M.words.filter(function (q) { return !q.dad; }); F.say(x, y, w, '#ffd0a0', t, z); M.words[M.words.length - 1].dad = 1; }
  function dadHit(M, t) {
    var S = M.s, D = S.dad, G = B(), high = D.hop > 6; G.freeze(5); G.shake(3); G.haptic(20); D.saves++;
    if (high) { dsay(M, D.x, FL - 66 - D.hop, 'GLOVE!', 50, 18); F.tone(300, 0.14, 'square', 0.09, 160); } else { dsay(M, D.x, 128, 'OOF!', 50, 20); F.tone(170, 0.25, 'triangle', 0.15, 80); D.st = 'oof'; D.t = 0; }
    if (high) { D.st = 'show'; D.t = 0; D.up = 0; } if (!t.by) D.has = 1; t.st = 'gone'; if (!high) F.soon(4); if (D.saves === 3) F.soon(15); spray(M, t.x, t.y, -1, 6);
  }
  function dadTick(M) {
    var S = M.s, D = S.dad, P = B().P, x = P.x, X = S.X, net = S.nets[3], u; D.t++;
    if (!D.st) { if (x > X(68)) { D.st = 'guard'; D.t = 0; } return; }
    /* he goes up a blink after Kinan, and takes his time to come down */
    if (!net.on && x > X(67) && x < X(93)) { if (D.wasG && !P.onGround && P.vy < -2 && !D.up && D.st !== 'oof') { D.up = 1; D.u0 = 5; } D.wasG = P.onGround; }
    if (D.up) { if (D.u0 > 0) D.u0--; else { u = D.up++ / 58; D.hop = 44 * Math.sin(3.1416 * Math.min(1, u)); if (D.up === 6) { dsay(M, D.x, FL - 84, 'HUP!', 34, 14); F.tone(260, 0.1, 'triangle', 0.05, 420); } if (u >= 1) { D.up = 0; D.hop = 0; B().dust(D.x, FL, 6, 'rgba(255,255,255,.9)'); F.tone(120, 0.1, 'triangle', 0.07, 70); D.sq = 8; } } }
    if (D.sq > 0) D.sq--;
    if (D.st === 'guard') { D.x = X(87) + Math.sin(D.t / 22) * 9; if (!D.up) D.hop = 0; }
    else if (D.st === 'oof') { if (D.t > 26) { D.st = 'show'; D.t = 0; } }
    else if (D.st === 'show') {                                                                                       /* he holds it up for everybody to see, and slides it back */
      if (D.t === 4) dsay(M, D.x, 118, 'WHAT A SAVE!', 40, 13); if (D.t > 48) { D.st = 'guard'; D.t = 0; if (D.has && !net.on) { D.has = 0; var n = F.drop(M, 'puck', D.x - 20, 170, 0); n.st = 'back'; n.own = true; n.t = 0; n.x0 = n.x; n.y0 = n.y; if (!D.up) dsay(M, D.x, 126, 'AGAIN!', 40, 13); } }
    } else D.hop = D.t < 90 ? Math.abs(Math.sin(D.t / 6)) * 5 : 0;
  }
  /* ---- THE PRACTICE MACHINE ---- */
  /* the storm: L a low row (jump), H a high one (stay down), S a snake that comes down where he stands. [frame, what] */
  var STORM = [[50, 'L'], [104, 'L'], [178, 'L'], [222, 'H'], [262, 'L'], [306, 'H'], [388, 'S'], [508, 'S'], [532, 'L']], STORME = [[50, 'L'], [120, 'L'], [200, 'L'], [262, 'H'], [322, 'L'], [384, 'H'], [470, 'S']], stormLen = function () { return B().easy ? 625 : 660; };
  function machTick(M) {
    var S = M.s, Q = S.mach, G = B(), P = G.P, ez = G.easy, i; if (Q.sh > 0) Q.sh--;
    S.rain.forEach(function (q) { q.vy += 0.2; q.x += q.vx; q.y += q.vy; if (q.y > FL - 5 && q.vy > 0) { q.y = FL - 5; q.vy *= -0.45; q.vx *= 0.8; q.b = (q.b || 0) + 1; } if (q.x > S.X(138)) { q.x = S.X(138); q.vx = -Math.abs(q.vx); } q.t++; }); S.rain = S.rain.filter(function (q) { return q.t < 220; });
    S.foes.forEach(function (f) {
      f.t++; if (f.hop) f.vy += 0.17; for (i = 0; i < 3; i++) { f.x += f.vx / 3; f.y += f.vy / 3; if (f.hop) { if (f.y > FL - 6 && f.vy > 0) { f.y = FL - 6; f.vy = -4.5; F.tone(330, 0.07, 'square', 0.025, 520); spray(M, f.x, FL - 2, 1, 2); } } else if (f.vy && (f.y > FL - 6 || f.y < CE + 5)) { f.vy = -f.vy; f.y = F.clamp(f.y, CE + 5, FL - 6); if (Math.abs(f.x - P.x) < 220) F.tone(500, 0.04, 'square', 0.015, 260); } }
      if (f.mine) { if (Q.n < 4 && f.x > Q.x - (Q.plate > 0.5 ? 14 : 4) && f.vx > 0) { f.dead = 1; if (Q.plate > 0.5 && f.y > FL - 38) { F.say(Q.x - 8, FL - 62, 'CLANK! TOO LOW', '#c8d4ec', 40, 13); F.tone(900, 0.1, 'square', 0.05, 700); Q.ding = 12; spray(M, f.x, f.y, -1, 5); if (++Q.low === 2) F.soon(19); } else machHit(M); } S.foes.forEach(function (o) { if (!o.mine && !o.dead && Math.abs(o.x - f.x) < 12 && Math.abs(o.y - f.y) < 10) { o.dead = 1; F.say(o.x, o.y - 12, 'CLACK!', '#fff', 24, 12); for (i = 0; i < 6; i++) G.part(o.x, o.y, { vx: (i - 3) * 0.7, vy: -1.5, g: 0.12, life: 18, size: 2, color: '#ff8a5a' }); } }); }
      else if (!P.dead && P.inv <= 0 && Math.abs(f.x - P.x - 5) < 9 && f.y > P.y - 2 && f.y < P.y + P.h + 1) { G.hurt({ x: f.x, y: P.y }); f.dead = 1; F.say(P.x + 5, P.y - 16, 'OUCH!', '#ffb4a0', 34, 13); }
      if (f.x < S.X(106) || f.x > Q.x + 40 || f.t > 500) f.dead = 1;
    }); S.foes = S.foes.filter(function (f) { return !f.dead; });
    if (Q.n >= 4) { Q.end = (Q.end || 0) + 1; if (Q.end === 40) boomMach(M); return; }
    if (!P.dead && P.x + 10 > Q.x - 14 && P.x < Q.x + 36) { P.x = Q.x - 24; P.vx = -1.6; if (!(Q.sh > 0)) { Q.sh = 10; F.say(Q.x + 14, 96, 'BEEP!', '#ffb060', 30, 13); F.tone(180, 0.12, 'square', 0.05); } }               /* nobody walks past it */
    var wild = Q.n === 3 && (Q.w || 0) < stormLen(); Q.wild = wild ? 1 : 0; if (!wild) Q.lands = []; Q.lane = null; Q.shut = F.clamp(Q.shut + (wild ? 0.08 : -0.08), 0, 1); Q.plate = F.clamp(Q.plate + (Q.n === 2 ? 0.07 : -0.1), 0, 1); Q.low = Q.low || 0; if (Q.ding > 0) Q.ding--;
    if (P.x < S.X(106) || P.x > Q.x || P.dead) { Q.t = Math.min(Q.t, 0); return; }
    Q.t++; var sp = ez ? 0.75 : 1, low = function (vx, dy, vy, o) { S.foes.push(Object.assign({ x: Q.x - 6, y: FL - (dy || 6), vx: vx * sp, vy: (vy || 0) * (o && o.hop ? 1 : sp), t: 0 }, o)); Q.sh = 6; F.tone(260, 0.1, 'sawtooth', 0.045, 110); spray(M, Q.x, FL - 14, -1, 3); };
    if (wild) {
      i = Q.w = (Q.w || 0) + 1; if (i % 4 === 0) G.part(Q.x + 24, 100, { vx: (i % 5 - 2) * 0.5, vy: -1.6, g: 0.05, life: 26, size: 2, color: '#ffb04a' }); if (!Q.lands) Q.lands = []; Q.lands.forEach(function (q) { q.t++; }); Q.lands = Q.lands.filter(function (q) { return q.t < 132; }); Q.warn = 0;
      var list = ez ? STORME : STORM; Q.no = i < list[2][0] - 34 ? 1 : i < (ez ? 440 : 360) ? 2 : 3; if (i === 20 || i === list[2][0] - 34 || i === (ez ? 440 : 360)) { F.tone(1100, 0.08, 'square', 0.05); F.tone(740, 0.16, 'square', 0.03); }
      list.forEach(function (q) { var k = i - q[0], n = q[1] === 'S' ? (ez ? 6 : 9) : ez ? 2 : 3; if (k > -30 && k < 0) { Q.warn = 1; if (q[1] !== 'S') { Q.lane = q[1]; Q.lt = -k; if (k === -28) F.tone(q[1] === 'H' ? 1320 : 440, 0.1, 'square', 0.05); } } if (k < 0 || k % 5 || k / 5 >= n) return; if (q[1] === 'L') low(-4.1, 6, 0, { hot: 1 }); else if (q[1] === 'H') low(-4.1, 37, 0, { hot: 1 }); else { if (!k) { Q.aim = F.clamp((Q.x - 6 - P.x - 5) / 89, 1.5, 3.3); Q.lands.push({ x: Q.x - 6 - Q.aim * 89, t: 0 }); } low(-Q.aim, 8, -3.3, { hot: 1 }); } }); return;
    }
    /* two back to it, flat. Then it puts up a plate, and sends one that hops: that one goes over the plate, if he meets it up there */
    if (Q.n === 2) { var e2 = ez ? 130 : 104; Q.warn = Q.t % e2 > e2 - 20 ? 1 : 0; if (Q.plate >= 1 && Q.t % e2 === 0) { if (Q.seq++ % 3 === 2) low(-3.2); else low(ez ? -2.6 : -2.3, 30, -3.6, { hop: 1 }); } return; }
    var every = Math.round((Q.n === 3 ? 54 : 60 - Q.n * 6) * (ez ? 1.5 : 1)); Q.warn = Q.t % every > every - 16 ? 1 : 0;
    if (Q.t > 30 && Q.t % every === 0) { var k = Q.seq++ % 3, v = -(3.2 + Q.n * 0.3); if (Q.n === 1 && k === 1) low(v * 0.86, 24, -2.6); else low(v); }
  }
  /* his own puck, and Same's: it doesn't even look up */
  function machOwn(M, t) { var S = M.s, Q = S.mach; F.say(Q.x + 8, 104, 'CLANK.', '#c8d4ec', 34, 13); F.tone(900, 0.1, 'square', 0.05, 700); spray(M, t.x, t.y, -1, 4); gone(M, t); if (!t.by && ++Q.own === 2) F.soon(16); }
  function machHit(M) { var S = M.s, Q = S.mach, G = B(); if (Q.n >= 4) return; if (Q.shut > 0.3) { F.say(Q.x + 14, 96, 'CLANK.', '#c8d4ec', 30, 14); F.tone(900, 0.1, 'square', 0.05, 700); return; } Q.n++; Q.t = Q.n === 2 ? 60 : 0; if (Q.n === 3) { S.cheer = 230; Q.w = 0; } Q.sh = 20; Q.hurt = 40; G.freeze(5); G.shake(4); G.haptic(25); F.say(Q.x + 14, 96, ['CLANG!', 'CLONK!', 'STORM!', 'UH-OH.'][Q.n - 1], '#ffe27a', 50, 20); F.tone(320, 0.2, 'square', 0.1, 90); F.tone(1500, 0.08, 'triangle', 0.08); for (var i = 0; i < 10; i++) G.part(Q.x, 150, { vx: -1 - i % 4 * 0.6, vy: -2 + i % 5 * 0.4, g: 0.12, life: 24, size: 2, color: i % 2 ? '#ffe27a' : '#ffffff' }); S.cheer = Math.max(S.cheer, 60); }
  function boomMach(M) { var S = M.s, Q = S.mach, G = B(), i; horn(); G.flash('rgba(255,250,220,.8)'); G.shake(6); G.haptic(50); G.SFX.crack && G.SFX.crack(); S.cheer = 200; S.flash = 26; S.foes = []; for (i = 0; i < 34; i++) S.rain.push({ x: Q.x + 10, y: 130, vx: (F.hash(i, 5) % 100 - 74) / 11, vy: -2.4 - F.hash(i, 8) % 70 / 11, t: 0 }); M.words = []; F.say(Q.x - 20, 90, 'HE SCORES!', '#ffe27a', 90, 24); open(M, S.g5); G.addCandle(5); G.confetti(true); }

  /* ---- THE POND FREEZES OVER, a slab at a time, and each one has its note ---- */
  function iceTick(M) {
    var S = M.s, P = B().P, k, c; if (!S.ice || S.ice > 200) return; S.ice++; k = S.ice - 26; if (k < 0 || k % 3) return; c = S.base + WET + k / 3; if (c >= S.base + SHORE) { S.ice = 201; return; }
    if (P.y + P.h > FL + 2 && P.x + 10 > c * T && P.x < c * T + T) { S.ice--; return; }
    for (var r = 12; r < 15; r++) cell(c, r, 1); S.slab = S.slab || []; S.slab.push([c, M.t]); F.tone([523, 587, 659, 784, 880][k / 3 % 5] * (k / 3 > 9 ? 2 : 1), 0.12, 'triangle', 0.06); F.tone(1800, 0.03, 'square', 0.02); spray(M, c * T + 8, FL, k % 2 ? 1 : -1, 4);
  }
  /* ---- THE HAT ON THE FENCE: hit it, and everybody throws theirs ---- */
  function hatTrick(M, t) { var S = M.s, G = B(), i; S.hat.t = 1; S.cheer = 230; F.say(S.hat.x - 26, 92, 'HAT TRICK!', '#ffe27a', 110, 24); G.shake(3); G.haptic(30); G.addCandle(3); for (i = 0; i < 6; i++) F.tone([392, 494, 587, 784, 587, 784][i], 0.14, 'square', 0.0001 + 0.03); for (i = 0; i < 16; i++) S.hats.push({ x: S.X(72) + (i * 53 + 20) % 330, y: 20 - i * 13, vy: 0.4, c: i, a: (i % 5 - 2) * 0.1, t: 0 }); S.hats.push({ x: S.hat.x, y: S.hat.y - 9, vy: -2.6, vx: -1.2, c: 2, a: 0.3, t: 0 }); }
  function hatTick(M) { var S = M.s; if (!S.hat.t) return; S.hat.t++; S.hats.forEach(function (q) { q.t++; if (q.y < FL - 4 || q.vy < 0) { q.vy = Math.min(1.9, q.vy + 0.07); q.y += q.vy; q.x += (q.vx || 0) + Math.sin(q.t / 11 + q.c) * 0.7; q.a = Math.sin(q.t / 11 + q.c) * 0.4; if (q.y >= FL - 4 && q.vy > 0) { q.y = FL - 4; q.a = 0; F.tone(150, 0.05, 'triangle', 0.03); } } }); if (S.hat.t === 60 && S.dad.st) dsay(M, S.dad.x, 116, 'HEY!', 40, 14); }
  /* ---- HOME: they all come along behind him. Under the end of the pipe he stands still and looks up, once. Then the gate ---- */
  function homeward(M) {
    var S = M.s, G = B(), P = G.P, L = G.L, X = S.X, k = 0; if (L.goal) L.goal.x = S.up > 116 ? X(222) + 8 : 1e7; if (S.tn < 7) return;
    if (P.x > X(196)) S.walk = 1; if (!S.walk) return; if (!S.out && P.x > X(200)) { S.out = 1; M.fam.forEach(function (f) { if (f.who === 'shad' && f.cart) { f.off = 0; f.x = S.cart.x + 4; } }); }
    ['dad', 'mom', 'annie', 'chenoa', 'shad'].forEach(function (w) { var f = M.fam.find(function (f) { return f.who === w && f.x > X(170); }); if (!f || f.off) return; var to = P.x + 5 - 46 - k++ * 21, d = to - f.x; f.face = 1; if (d < -200) f.x = to; if (d > 5) { f.x += Math.min(d, 2.1 + d * 0.004); f.hop = Math.abs(Math.sin(M.t / 6 + k)) * 2; f.vy = 0; } else if (f.hop > 0) { f.hop = 0; f.vy = 0; } });
    if (P.x > X(212) && !S.up && P.onGround) { S.up = 1; S.ux = P.x; M.pipe.wave = []; }
    if (S.up && S.up < 118) { S.up++; P.x = S.ux; P.vx = 0; G.input.jump = false; G.input.jumpBuf = 0; P.face = 1; if (S.up > 14 && S.up < 98) P.skid = 3; if (S.up === 30 && M.same) M.same.ear = 70; if (S.up === 40) F.tone(196, 1.6, 'sine', 0.035, 194); }
  }

  /* ---- THE ICE MACHINE: Shad drives it up and down, very slowly, the way they all do. When somebody's on the roof, he stops ---- */
  function cart(M, S, X) {
    var K = S.cart = { x: X(178), v: 0.5, d: 1, on: 0, a: X(177), b: X(180), t: 0 };
    K.roof = { kind: 'pad', ride: 'moon', own: true, x: K.x + 20, y: 143, x0: 0, y0: 0, w: 46, h: 6, dx: 0, dy: 0, off: false, f: function (m) { m.x = K.x + 20; m.y = 143 + (K.sq || 0); } };
    K.hood = { kind: 'pad', ride: 'moon', own: true, x: K.x, y: 168, x0: 0, y0: 0, w: 20, h: 6, dx: 0, dy: 0, off: false, f: function (m) { m.x = K.x; m.y = 168; } };
    M.tw.movers.push(K.roof, K.hood); M.tw.on = true;
  }
  function cartTick(M) {
    var S = M.s, K = S.cart, P = B().P, on = P.onGround && (P.rideM === K.roof || P.rideM === K.hood) ? 1 : 0; K.t++; if (P.x < S.X(166)) return;
    if (on && !K.on) { K.sq = 2; F.tone(196, 0.12, 'square', 0.04); F.tone(247, 0.16, 'square', 0.03); K.hi = 1; } if (!K.hi && !S.last.n && P.x > S.X(173) && (K.near = (K.near || 0) + 1) === 260) F.soon(17); K.on = on; if (K.sq > 0) K.sq -= 0.25;
    var stop = on || S.tn > 0 || S.last.n || S.shots.length || Math.abs(P.x + 5 - K.x - 33) < 46 && P.y > 120; K.v += ((stop ? 0 : 0.55) - K.v) * 0.08; K.x += K.v * K.d; if (K.x > K.b) K.d = -1; if (K.x < K.a) K.d = 1; K.wh = (K.wh || 0) + K.v;
    var f = M.fam.find(function (f) { return f.who === 'shad' && f.cart; }) || M.fam.find(function (f) { return f.who === 'shad' && f.x > S.X(170); }); if (f && !S.out) { f.cart = 1; f.off = 1; }
  }
  function cartDraw(M, g, ox) {
    var S = M.s, K = S.cart, R = F.R, O = F.O, x = Math.round(K.x - ox), y = FL, i; if (x < -80 || x > B().W + 20) return; var h = Math.round(K.sq || 0);
    F.oval(g, 'rgba(40,60,110,.25)', x + 34, y + 1, 40, 2);
    /* Shad at the wheel, behind the hood */
    g.save(); g.beginPath(); g.rect(0, -300, B().W, 300 + 168); g.clip(); if (!S.out) F.person(g, 'shad', x + 9, y - 19, B().P.x > K.x ? 1 : -1, 0); g.restore();
    R(g, O, x - 1, y - 25, 24, 19); R(g, '#e8a838', x, y - 24, 22, 17); R(g, '#ffd070', x, y - 24, 22, 2); R(g, '#b07020', x, y - 12, 22, 5); F.disc(g, O, x + 4, y - 17, 4); F.disc(g, '#fff6c0', x + 4, y - 17, 3);
    R(g, O, x + 19, y - 50 + h, 49, 44 - h); R(g, '#e8edf6', x + 20, y - 49 + h, 47, 41 - h); R(g, '#ffffff', x + 20, y - 49 + h, 47, 3); R(g, '#1f2c54', x + 20, y - 46 + h, 47, 1); R(g, '#c2cfe0', x + 60, y - 45 + h, 7, 36); R(g, '#3f78d8', x + 20, y - 26, 47, 6); R(g, '#8fb8f4', x + 20, y - 26, 47, 1); F.text(g, 'ICE', x + 41, y - 35 + h, '#d8404c', 13, false); 
    R(g, O, x + 62, y - 10, 12, 9); R(g, '#565e80', x + 63, y - 9, 10, 7); if (K.v > 0.1) for (i = 0; i < 3; i++) R(g, 'rgba(255,255,255,.7)', x + 68 + (K.t * 2 + i * 9) % 18, y - 2 - (i % 2), 4, 1);
    for (var w of [13, 53]) { F.disc(g, O, x + w, y - 6, 7); F.disc(g, '#4a5070', x + w, y - 6, 5); F.disc(g, '#c8d0e0', x + w, y - 6, 2); var a = (K.wh || 0) / 6; R(g, '#8a94b4', x + w + Math.cos(a) * 4 - 1, y - 6 + Math.sin(a) * 4 - 1, 2, 2); }
  }

  /* ---- WHERE THE WORLD TURNS ---- */
  /* the band stops. When he has left this level, it gets its old loudness back (S.vol) */
  function hush(M) {
    var A = B().AudioSys, S = M.s; try { if (A.music && A.ctx) { var g = A.music.gain, t = A.ctx.currentTime, v = S.vol || g.value; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + 1.6);
      var id = setInterval(function () { if (F.cur() === M) { if (g.value > 0.02 && A.ctx.currentTime > t + 2) { g.cancelScheduledValues(0); g.value = 0.0001; } return; } clearInterval(id); if (g.value < 0.02) { g.cancelScheduledValues(0); g.value = v; } }, 400); } } catch (e) {}
  }
  function turnKnock(M, n, s) {
    var S = M.s, Z = M.pipe;
    if (S.tn === 1) { S.tn = 2; S.t0 = 0; M.pipe.dead = 1; F.say(s.x + 8, 92, 'THUMP.', '#c79bff', 60, 15); return; }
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
      if (S.mit) { S.mit.t++; if (S.mit.y < FL - 6) { S.mit.vy = Math.min(1.5, S.mit.vy + 0.05); S.mit.y += S.mit.vy; S.mit.x += Math.sin(S.mit.t / 12) * 0.5 + (S.mit.x < P.x + 26 ? 0.34 : 0); } else if (!S.mit.down) { S.mit.down = S.mit.t; F.tone(140, 0.12, 'sine', 0.05, 90); } if (S.mit.down && S.mit.t === S.mit.down + 14) { S.lost = 1; F.tone(110, 0.25, 'square', 0.05, 90); F.tone(1500, 0.03, 'square', 0.03); } if (S.mit.down && S.mit.t > S.mit.down + 50 && !S.l3) { S.l3 = 1; F.soon(10, 11, 12); } if (S.l3 && !B().line() && !M.cq.length && S.mit.t > S.mit.down + 60) { S.tn = 5; S.t0 = 0; } }
    } else if (S.tn === 5) {                                                                                          /* Dad has one left */
      var D = S.dad, f = S.dadw || (S.dadw = M.fam.find(function (f) { return f.who === 'dad'; }));
      var to = P.x + 5 - (P.x > f.x ? 22 : -22); if (S.mit && Math.abs(to - S.mit.x) < 17) to = S.mit.x + (f.x > S.mit.x ? 19 : -19);                  /* (he doesn't step on the mitten) */
      f.face = P.x + 5 > f.x ? 1 : -1; if (Math.abs(to - f.x) > 3 && !f.there) { f.x += F.clamp(to - f.x, -1.9, 1.9); f.hop = Math.abs(Math.sin(S.t0 / 6)) * 2; f.vy = 0; } else if (!f.there) { f.there = S.t0; f.hop = 0; f.vy = 0; }
      if (f.there && S.t0 === f.there + 30) { F.soon(13); S.give = { t: 0, x0: f.x + f.face * 8, y0: FL - 18 }; }
      if (S.give && !S.given && ++S.give.t > 40) { S.given = 1; var t = { k: 'puck', c: 0, own: true, x: P.x, y: P.y - 8, by: 0, w: 12, h: 6, a: 0, sq: 0, dads: 1, pad: nopad(M) }; M.things.push(t); F.take(M, t); S.tn = 6; S.t0 = 0; S.shots = []; }
    } else if (S.tn === 6) { if (S.end) { S.tn = 7; S.t0 = 0; open(M, S.g7, 1); } }
    S.dim = S.tn >= 6 ? Math.max(0.45, S.dim - 0.003) : S.dim;
  }
  /* he stands still for a moment */
  function hold(on) { if (!on) return; var i = B().input, P = B().P; i.left = i.right = i.jump = false; i.jumpBuf = 0; P.vx = 0; }

  /* ============================================================ PICTURES ============================================================ */
  var fullAt = function (x, y) { return fullIn ? x >= fullIn.c0 && x <= fullIn.c1 && y >= fullIn.r0 && y <= fullIn.r1 : B().tileAt(x, y) === 1; };
  function tile(M, t, tx, ty, sx, sy) { if (t !== 1) return false; var S = M.s, g = B().ctx; if (ty < 12 && ty >= 8 && tx - S.base > 48 && tx - S.base < 56) benchTile(g, tx - S.base, ty, sx, sy); else if (ty < 12 && ty >= 2) boardTile(S, g, tx, ty, sx, sy); else if (ty < 2) roof(g, tx, ty, sx, sy, tx - S.base); else ice(g, tx, ty, sx, sy, fullAt); return true; }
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
  /* the ledge in the third room: chests that nobody ever came back for, one on top of the other */
  function benchTile(g, c, ty, sx, sy) {
    var R = F.R, up = !fullAt(B().L.s2.moon.s.base + c, ty - 1), l = c === 49 || c === 51 && ty < 10, d = c === 55, k = (ty >> 1) % 2 ? ['#2c5a86', '#4a86bc', '#86b8e4'] : ['#8a3040', '#c4505a', '#f08a80']; if (c < 51) k = ['#2f6a4c', '#4f9a6c', '#8ed0a0'];
    R(g, k[1], sx, sy, T, T); R(g, k[ty % 2 ? 0 : 2], sx, ty % 2 ? sy + 14 : sy, T, 2); if (c % 3 === 0) { R(g, '#2a2440', sx + 5, sy, 4, T); if (ty % 2 === 0) R(g, '#f2c23a', sx + 5, sy + 11, 4, 4); } if (l) { R(g, F.O, sx, sy, 1, T); R(g, k[2], sx + 1, sy, 1, T); } if (d) { R(g, F.O, sx + 15, sy, 1, T); R(g, k[0], sx + 13, sy, 2, T); }
    if (up) { R(g, F.O, sx, sy, T, 1); R(g, '#eef8ff', sx, sy + 1, T, 4); R(g, '#b8d4ec', sx, sy + 5, T, 1); }
  }
  function roof(g, tx, ty, sx, sy, c) { var R = F.R, dn = !fullAt(tx, ty + 1) || ty === 1;
    if (c >= 72 && c < 96) { R(g, '#4a3a5c', sx, sy, T, T); for (var i = 0; i < 2; i++) { R(g, ['#7a6684', '#6c5876'][(tx + i) % 2], sx, sy + i * 8, T, 7); R(g, '#94809e', sx, sy + i * 8, T, 1); } if (ty === 1) { R(g, '#eaf6fe', sx, sy + 11, T, 3); R(g, '#a8c8e6', sx, sy + 14, T, 2); if (tx % 3 === 0) { R(g, '#dff2fc', sx + 5, sy + 15, 3, 7); R(g, '#ffffff', sx + 5, sy + 15, 1, 9); } } if (ty === 0) snowy(g, sx, sy - 3, T, 8); return; }
    if (c >= 142 && c < 171) { R(g, '#5f8fcc', sx, sy, T, T); R(g, '#86b4e4', sx, sy + F.hash(tx, ty) % 12, T, 2); if (ty === 0) snowy(g, sx, sy - 2, T, 7); if (dn) { R(g, '#eafaff', sx, sy + 10, T, 6); for (var j = 0; j < 3; j++) { var L2 = 3 + F.hash(tx, j) % 11; R(g, '#c4e8fa', sx + j * 5 + 1, sy + 15, 3, L2); R(g, '#ffffff', sx + j * 5 + 1, sy + 15, 1, L2 + 2); } } return; }
    if (c >= 106 && c < 142) { R(g, '#3a3266', sx, sy, T, T); R(g, '#52488a', sx, sy, T, 2); if (tx % 4 === 0) { R(g, '#241e48', sx + 6, sy, 4, T); } if (dn) { R(g, F.O, sx, sy + 9, T, 7); R(g, tx % 2 ? '#e07a2c' : '#3c3a58', sx, sy + 10, T, 5); R(g, tx % 2 ? '#ffb060' : '#565478', sx, sy + 10, T, 1); } return; } R(g, '#33488c', sx, sy, T, T); R(g, '#4a64ac', sx, sy, T, 2); if ((tx + ty) % 2) F.line(g, '#26376c', sx, sy + 2, sx + 13, sy + 15, 2); else F.line(g, '#26376c', sx + 14, sy + 2, sx, sy + 15, 2); if (dn) { R(g, '#dff2fc', sx, sy + 11, T, 5); R(g, '#8fc4ec', sx, sy + 15, T, 1); R(g, '#1c2850', sx, sy + 10, T, 1); } if (!fullAt(tx, ty - 1)) { R(g, '#ffffff', sx, sy, T, 4); R(g, '#c4e8fa', sx, sy + 4, T, 1); } }
  function below(M, y, h) { var G = B(), g = G.ctx, ox = Math.round(G.camX), c, r, f = function (x, ty) { return ty > 14 ? G.tileAt(F.clamp(x, 0, G.L.w - 1), 14) === 1 : G.tileAt(x, ty) === 1; }; g.fillStyle = '#c8e4f4'; g.fillRect(0, y, G.W, h); var q = g.createLinearGradient(0, y, 0, y + h + 1); q.addColorStop(0, 'rgba(120,160,210,0)'); q.addColorStop(1, 'rgba(70,96,170,.9)'); g.fillStyle = q; g.fillRect(0, y, G.W, h); var S = M.s; q = g.createLinearGradient(0, y, 0, y + h + 1); q.addColorStop(0, '#2f66b4'); q.addColorStop(1, '#1c3c80'); g.fillStyle = q; POOLS.forEach(function (p) { var a = Math.max(0, S.X(p[0]) - ox), b = Math.min(G.W, S.X(p[1]) - ox); if (b > a) g.fillRect(a, y, b - a, h); });
    for (c = Math.floor(ox / T); c <= Math.floor((ox + G.W) / T); c++) if (f(c, 14)) for (r = 0; r * T < h; r++) ice(g, c, 15 + r, c * T - ox, y + r * T, f); return true; }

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
  /* ---- THREE OTHER PLACES TO PLAY. Each is a strip, painted once, 480 long ---- */
  function place(M, g, ox, c0, c1, f) {
    var S = M.s, G = B(), x0 = S.X(c0) - ox, x1 = S.X(c1) - ox; if (x1 < 0 || x0 > G.W) return; var im = f(c1 - c0), a = Math.max(0, Math.round(x0)), b = Math.min(G.W, Math.round(x1)); g.drawImage(im, a - Math.round(x0), 0, b - a, 160, a, 32, b - a, 160); if (f.live) f.live(M, g, Math.round(x0), S); }
  var snowy = function (g, x, y, w, h) { F.R(g, '#b8d4ec', x, y, w, h); F.R(g, '#f4fbff', x, y, w, Math.max(1, h - 2)); };
  /* behind the house: a rink that somebody floods every night with the garden hose */
  function yard(n) { return F.pic('w196yard', n * T, 160, function (g) { var R = F.R, W2 = n * T, i, x, y, v;
    for (x = 0; x < W2; x += 1) { y = 58 + Math.round(Math.sin(x / 31) * 5 + Math.sin(x / 13) * 3); R(g, '#3d5390', x, y, 1, 60); }                                      /* the hedge, far off */
    var house = function (x, y, w, h, c, d, roof) { R(g, d, x - 2, y - 1, w + 4, h + 2); R(g, c, x, y, w, h); for (i = 0; i < h; i += 5) R(g, d, x, y + i, w, 1); F.poly(g, '#2a3466', [[x - 9, y + 1], [x + w / 2, y - roof], [x + w + 9, y + 1]]); F.poly(g, '#eef8ff', [[x - 10, y - 1], [x + w / 2, y - roof - 5], [x + w + 10, y - 1], [x + w + 4, y - 1], [x + w / 2, y - roof + 1], [x - 4, y - 1]]); };
    var win = function (x, y, w, h) { R(g, '#2a3466', x - 2, y - 2, w + 4, h + 4); R(g, '#ffcf6a', x, y, w, h); R(g, '#fff0b8', x, y, w, 3); R(g, '#2a3466', x + w / 2 - 1, y, 2, h); snowy(g, x - 3, y + h + 1, w + 6, 4); };
    house(40, 34, 86, 70, '#6a78b8', '#54629e', 30); win(56, 50, 18, 16); win(92, 50, 18, 16); R(g, '#2a3466', 74, 78, 16, 30); R(g, '#a84a58', 76, 80, 12, 28); R(g, '#ffd34a', 85, 94, 2, 2); R(g, '#54629e', 104, -4, 13, 26); snowy(g, 102, -6, 17, 5);
    house(306, 44, 100, 60, '#8a6a98', '#6e527e', 26); win(322, 58, 20, 16); win(370, 58, 20, 16);
    for (i = 0; i < 3; i++) { x = [176, 214, 262][i]; var hh = [66, 50, 72][i]; R(g, '#2e3a6c', x - 2, 90, 5, 20); for (v = 0; v < 4; v++) { F.poly(g, ['#2c5a68', '#346a74'][v % 2], [[x - 26 + v * 5, 100 - v * hh / 5], [x, 100 - hh * 0.5 - v * hh / 5 + 4], [x + 26 - v * 5, 100 - v * hh / 5]]); F.poly(g, '#e4f4fc', [[x - 13 + v * 2, 92 - v * hh / 5], [x, 100 - hh * 0.5 - v * hh / 5 + 4], [x + 8 - v, 90 - v * hh / 5]]); } }
    /* the fence, and what the shovel left in front of it */
    for (x = 0; x < W2; x += 11) { v = F.hash(x, 4) % 4; R(g, '#38427a', x, 78 + v, 10, 30); R(g, '#4a5690', x, 78 + v, 3, 30); snowy(g, x, 76 + v, 10, 4); } R(g, '#2c3568', 0, 90, W2, 3);
    for (x = 0; x < W2; x++) { y = 98 - Math.round(Math.abs(Math.sin(x / 38)) * 9 + Math.sin(x / 9) * 1.5); R(g, '#c4def2', x, y, 1, 20); R(g, '#f8fdff', x, y, 1, 4); }
    /* boards: planks from the garage */
    R(g, '#2a2f58', 0, 103, W2, 57); for (x = 0; x < W2; x += 48) for (y = 0; y < 5; y++) { v = F.hash(x, y) % 3; R(g, ['#8f86a8', '#9a90b0', '#867c9e'][v], x + 1, 106 + y * 10, 46, 9); R(g, '#b4aac8', x + 1, 106 + y * 10, 46, 1); R(g, '#6c6288', x + 6 + F.hash(y, x) % 20, 110 + y * 10, 14, 1); R(g, '#4a4268', x + 3, 110 + y * 10, 2, 2); R(g, '#4a4268', x + 43, 110 + y * 10, 2, 2); }
    R(g, '#5a527c', 0, 104, W2, 2); for (x = 0; x < W2; x++) R(g, '#f8fdff', x, 101 - (F.hash(x >> 3, 2) % 3), 1, 4); snowy(g, 0, 153, W2, 7); for (x = 0; x < W2; x += 7) snowy(g, x, 151 + F.hash(x, 1) % 3, 6, 4);
    /* a shovel, a hose, a sled, somebody's jacket */
    F.line(g, '#4a3424', 146, 104, 138, 146, 3); F.line(g, '#c89058', 146, 104, 138, 146, 2); R(g, F.O, 130, 142, 17, 13); R(g, '#d8404c', 131, 143, 15, 11); R(g, '#ff9a90', 131, 143, 15, 2); R(g, F.O, 352, 110, 34, 24); R(g, '#e8edf6', 353, 111, 32, 22); F.text(g, 'HOME', 369, 118, '#3f78d8', 9, false); F.text(g, 'ICE', 369, 127, '#d8404c', 9, false);
  }, true); }
  yard.live = function (M, g, x0) { var G = B(), i, c = ['#ff5a5a', '#ffd34a', '#5fe08a', '#5fb8ff', '#ff8ad8']; for (i = 0; i < 40; i++) { var x = x0 + 6 + i * 12, y = 46 + Math.round(Math.pow(((i % 8) - 3.5) / 3.5, 2) * -9 + 9) + Math.sin(G.frame / 40 + i) * 0.6; F.R(g, '#26305e', x, y - 2, 12, 1); if (x < -10 || x > G.W + 10) continue; F.R(g, F.O, x + 3, y - 1, 5, 6); F.R(g, c[i % 5], x + 4, y, 3, 4); F.R(g, '#fff', x + 4, y, 1, 1); if ((i + (G.frame >> 5)) % 3 === 0) G.glowDisc(x + 5, y + 2, 11, c[i % 5], 0.35); } };
  /* under the seats: where the teams sit, and where one sits when one has been naughty */
  function bench(n) { return F.pic('w196bench', n * T, 160, function (g) { var R = F.R, W2 = n * T, i, x, y, v;
    R(g, '#2c2550', 0, 0, W2, 160); for (y = 0; y < 104; y += 9) for (x = -(y / 9 % 2) * 11; x < W2; x += 22) { v = F.hash(x + 40, y) % 4; R(g, ['#3a3266', '#3e366c', '#362e60', '#423a72'][v], x, y, 21, 8); R(g, '#4a4280', x, y, 21, 1); }
    /* lockers, open ones and shut ones, and everything that hangs in them */
    for (i = 0; i * 46 + 14 < W2 - 60; i++) { x = 14 + i * 46; if (i === 4) { continue; } R(g, F.O, x, 22, 40, 82); R(g, '#5a68a4', x + 1, 23, 38, 81); R(g, '#7a8ac4', x + 1, 23, 38, 2); R(g, '#1c1a3c', x + 4, 34, 32, 70); R(g, '#5a68a4', x + 4, 48, 32, 2); F.text(g, String(1 + (i * 7 + 10) % 30), x + 20, 29, '#ffe27a', 9, false); var a = F.INAMES[(i * 3 + 1) % F.INAMES.length]; g.globalAlpha = 0.8; g.drawImage(F.item(a, i, false), x + 6, 32, 15, 15); g.drawImage(F.item(F.INAMES[(i * 5 + 9) % F.INAMES.length], i + 3, false), x + 20, 32, 15, 15);
      var c = F.HUES[(i * 2) % 7]; F.poly(g, F.O, [[x + 10, 54], [x + 30, 54], [x + 37, 66], [x + 31, 70], [x + 31, 94], [x + 9, 94], [x + 9, 70], [x + 3, 66]]); F.poly(g, c[2], [[x + 11, 55], [x + 29, 55], [x + 35, 66], [x + 30, 68], [x + 30, 93], [x + 10, 93], [x + 10, 68], [x + 5, 66]]); R(g, c[0], x + 10, 80, 20, 4); R(g, '#d8d0e8', x + 10, 86, 20, 2); F.text(g, String(1 + (i * 7 + 10) % 30), x + 20, 72, '#e8e0f0', 12, false); g.globalAlpha = 1; }
    R(g, 'rgba(38,30,78,.34)', 0, 0, W2, 101);
    /* the penalty box, in the gap */
    x = 198; R(g, F.O, x - 1, 14, 46, 92); R(g, '#d8a03a', x, 15, 44, 90); R(g, '#1c1a3c', x + 4, 30, 36, 75); F.text(g, 'PENALTY', x + 22, 23, '#3a1c20', 10, false); g.drawImage(F.item('teddy', 0, false), x + 10, 78, 24, 24); R(g, 'rgba(190,220,255,.14)', x + 4, 30, 36, 75); R(g, 'rgba(255,255,255,.3)', x + 8, 34, 2, 60); F.text(g, '2:00', x + 22, 42, '#ff6a5a', 12, false);
    /* the bench, and the boards in front of it, orange and dented */
    R(g, F.O, 0, 100, W2, 60); R(g, '#c2cbe0', 0, 106, W2, 54); R(g, '#e07a2c', 0, 102, W2, 5); R(g, '#ffb060', 0, 102, W2, 1); R(g, '#a4b0cc', 0, 119, W2, 1); R(g, '#e07a2c', 0, 151, W2, 9); R(g, '#ffb060', 0, 151, W2, 1); for (x = 0; x < W2; x += 64) { R(g, '#94a0be', x, 107, 1, 44); R(g, '#e8eef8', x + 1, 107, 1, 44); } for (i = 0; i < 40; i++) { x = F.hash(i, 6) % (W2 - 20); y = 124 + F.hash(i, 9) % 22; F.disc(g, '#a8b4d0', x, y, 2.6); R(g, '#7e8aac', x - 1, y - 1, 2, 2); R(g, '#6e7a9c', x + 6, y + 3, 6 + i % 6, 1); }
    F.text(g, 'KEEP YOUR STICK DOWN', 110, 134, '#8a94b4', 11, false); F.text(g, 'NO SKATES ON THE BENCH', 400, 134, '#8a94b4', 11, false);
  }, true); }
  bench.live = function (M, g, x0) { var G = B(), i, x; for (i = 0; i < 5; i++) { x = x0 + 60 + i * 112; if (x < -60 || x > G.W + 60) continue; F.R(g, F.O, x - 9, 32, 18, 5); F.R(g, '#fff6c8', x - 8, 34, 16, 3); g.globalAlpha = 0.1; F.poly(g, '#fff0b0', [[x - 8, 37], [x + 8, 37], [x + 34, 134], [x - 34, 134]]); g.globalAlpha = 1; } };
  /* the pond: nobody has shovelled here since January */
  function pond(n) { return F.pic('w196pond', n * T, 160, function (g) { var R = F.R, W2 = n * T, i, x, y, k; for (x = 0; x < W2; x++) { y = 60 + Math.round(Math.sin(x / 60) * 9 + Math.sin(x / 23) * 3); R(g, '#7f9fd0', x, y, 1, 100); R(g, '#a9c6e8', x, y, 1, 3); }
    for (i = 0; i < 17; i++) { x = 12 + i * 28 + F.hash(i, 3) % 12; var h2 = 54 + F.hash(i, 8) % 34, y0 = 108 + i % 3 * 3, d = i % 2; R(g, '#33406e', x - 2, y0 - 8, 4, 12); for (k = 0; k < 4; k++) { var w2 = 19 - k * 4, yy = y0 - 6 - k * h2 / 5; F.poly(g, d ? '#2f5f78' : '#3a7088', [[x - w2, yy], [x, yy - h2 / 3], [x + w2, yy]]); F.poly(g, '#eaf6fe', [[x - w2 + 2, yy - 1], [x, yy - h2 / 3], [x + 3, yy - h2 / 3 + 6], [x - w2 * 0.3, yy - 6]]); } }
    for (x = 0; x < W2; x++) { y = 112 - Math.round(Math.abs(Math.sin(x / 47)) * 12 + Math.sin(x / 11) * 1.6); R(g, '#bcd8ee', x, y, 1, 60); R(g, '#fafeff', x, y, 1, 5); if (x % 3 === 0) R(g, '#d8ebf8', x, y + 8 + F.hash(x, 4) % 30, 2, 1); }
    for (i = 0; i < 5; i++) { x = 50 + i * 96; for (k = 0; k < 6; k++) { F.line(g, '#8a7a5c', x + k * 4, 126, x + k * 4 + (k % 3 - 1) * 3, 100 - k % 2 * 7, 1); R(g, '#5e4630', x + k * 4 + (k % 3 - 1) * 3 - 1, 94 - k % 2 * 7, 3, 7); } }
    R(g, F.O, 394, 100, 60, 30); R(g, '#a06a42', 395, 101, 58, 28); R(g, '#c89058', 395, 101, 58, 2); F.text(g, 'THIN ICE.', 424, 110, '#fff0cc', 10, false); F.text(g, 'JUST KIDDING', 424, 121, '#fff0cc', 8, false); R(g, F.O, 408, 130, 4, 20); R(g, F.O, 436, 130, 4, 20); R(g, '#d4e6f4', 0, 150, W2, 10); R(g, '#ffffff', 0, 150, W2, 2);
  }, true); }
  pond.live = function (M, g, x0) { var G = B(), i; if (G.lite) return; for (i = 0; i < 26; i++) { var x = x0 + F.hash(i, 5) % 460 + Math.sin(G.frame / 50 + i) * 8, y = 34 + (F.hash(i, 9) + G.frame * (0.4 + i % 3 * 0.2)) % 154; if (x > 0 && x < G.W) F.R(g, '#ffffff', x, y, 1 + i % 2, 1 + i % 2); } };
  function lamp(g, x, y, on, G) { F.R(g, F.O, x - 6, y - 2, 12, 4); F.disc(g, F.O, x, y - 5, 6); F.disc(g, on ? '#ff3a4a' : '#8a2a3c', x, y - 5, 5); F.R(g, on ? '#ffd0c8' : '#c45a68', x - 3, y - 9, 3, 2); if (on) { G.glowDisc(x, y - 5, 34, 'rgba(255,70,70,.9)', 0.6); var a = G.frame / 6; for (var i = 0; i < 2; i++) { var q = a + i * 3.14; g.globalAlpha = 0.24; F.poly(g, '#ff8a7a', [[x, y - 5], [x + Math.cos(q) * 70, y - 5 + Math.sin(q) * 26 - 8], [x + Math.cos(q) * 70, y - 5 + Math.sin(q) * 26 + 10]]); g.globalAlpha = 1; } } }
  function netDraw(M, g, q, ox) {
    var S = M.s, G = B(), R = F.R, x = Math.round(q.x - ox + (q.sh > 0 ? Math.sin(q.sh * 2) * 2 : 0)), y = q.y, w = q.w, h2 = q.h, i, on = q.lamp > 0; if (!F.seen(q.x - 50, q.w + 100)) return;
    if (q.mouse) {                                                                                                     /* her house: a goalie's helmet, hung up by its strap */
      var tip = S.gold ? Math.min(1, S.goldT / 22) * (S.goldT < 40 ? 1 : Math.max(0, 1 - (S.goldT - 40) / 20)) : 0, near = Math.max(0, 1 - Math.abs(G.P.x + 5 - q.x - 160) / 90), pk = Math.round(near > 0.2 || S.gold ? 3 : Math.sin(G.frame / 40) * 2); R(g, F.O, x - 8, y - 14, 10, 4); R(g, '#8a94b4', x - 8, y - 13, 9, 2); F.line(g, '#2a2440', x, y - 12, x + 3, y + 8, 2); F.line(g, '#2a2440', x + 1, y - 12, x + 26, y + 8, 1);
      g.save(); g.translate(x + 15, y + 12); g.rotate(tip * 1.1); var X = -15, Y = -12; if (!S.gold) { G.glowDisc(X + 21, Y - 4, 22, 'rgba(255,220,120,.9)', 0.45 + 0.15 * Math.sin(G.frame / 9)); R(g, F.O, X + 18, Y - 7, 6, 14); R(g, '#ffd34a', X + 19, Y - 6, 4, 12); R(g, '#fff6c0', X + 19, Y - 6, 1, 12); R(g, '#ff9a3a', X + 20, Y - 10, 2, 3); R(g, '#fff6c0', X + 20, Y - 9, 1, 2); }
      F.disc(g, F.O, X + 6, Y - 4 - pk, 4); F.disc(g, F.O, X + 14, Y - 4 - pk, 4); F.disc(g, F.O, X + 10, Y - pk, 6.4); F.disc(g, '#ffb0c8', X + 6, Y - 4 - pk, 2.6); F.disc(g, '#ffb0c8', X + 14, Y - 4 - pk, 2.6); F.disc(g, '#c8c0d0', X + 10, Y - pk, 5.2); R(g, F.O, X + 9, Y - 2 - pk, 1, 3); R(g, F.O, X + 13, Y - 2 - pk, 1, 3); R(g, '#ff8aa8', X + 14, Y + 1 - pk, 2, 2);
      for (i = 0; i < 20; i++) { var hw = i < 12 ? 15 : 15 - (i - 11) * (i - 11) * 0.12; R(g, F.O, X + 15 - hw - 1, Y + 4 + i, hw * 2 + 2, 2); } for (i = 0; i < 19; i++) { hw = i < 12 ? 14 : 14 - (i - 11) * (i - 11) * 0.13; R(g, i > 13 ? '#8e2433' : '#d8404c', X + 15 - hw, Y + 5 + i, hw * 2, 1); R(g, '#ff8a86', X + 15 - hw, Y + 5 + i, 3, 1); } R(g, '#f4ecdc', X + 1, Y + 4, 28, 3); R(g, '#fff', X + 13, Y + 8, 4, 11); g.restore(); return; }
    var mesh = function (x, y, w, h2) { R(g, 'rgba(24,36,76,.55)', x, y, w, h2); for (var a = 0; a < w + h2; a += 6) { F.line(g, 'rgba(240,250,255,.85)', x + Math.max(0, a - h2), y + Math.min(h2 - 1, a), x + Math.min(w - 1, a), y + Math.max(0, a - w), 1); F.line(g, 'rgba(240,250,255,.6)', x + Math.max(0, a - h2), y + h2 - 1 - Math.min(h2 - 1, a), x + Math.min(w - 1, a), y + h2 - 1 - Math.max(0, a - w), 1); } };
    if (q.face === 'u') { mesh(x + 2, y + 6, w - 4, h2 - 8); R(g, F.O, x - 1, y, w + 2, 7); R(g, '#e8404c', x, y + 1, w, 5); R(g, '#ff9a90', x, y + 1, w, 1); R(g, F.O, x - 1, y, 6, h2); R(g, '#e8404c', x, y + 1, 4, h2 - 1); R(g, F.O, x + w - 5, y, 6, h2); R(g, '#c4303c', x + w - 4, y + 1, 4, h2 - 1); lamp(g, x + w + 12, y + 26, on, G); }
    else { var f = q.face === 'l' ? 1 : -1, fx = f > 0 ? x : x + w - 5; mesh(f > 0 ? x + 4 : x + 2, y + 4, w - 6, h2 - 4); R(g, F.O, x - 1, y - 1, w + 2, 6); R(g, '#e8404c', x, y, w, 4); R(g, '#ff9a90', x, y, w, 1); R(g, F.O, fx - 1, y - 1, 7, h2 + 1); R(g, '#e8404c', fx, y, 5, h2); R(g, '#ff9a90', fx, y, 1, h2); R(g, F.O, f > 0 ? x + w - 3 : x - 1, y + 6, 4, h2 - 6); R(g, '#a82a38', f > 0 ? x + w - 2 : x, y + 6, 2, h2 - 6); if (q.up) { R(g, F.O, x - 1, y + h2 - 2, w + 2, 6); R(g, '#e8404c', x, y + h2 - 1, w, 4); }
      if (q.three) { for (i = 0; i < 2; i++) { R(g, F.O, x + 1 + i * 34, y + h2 + 1, 6, FL - y - h2 - 1); R(g, '#8a94b4', x + 2 + i * 34, y + h2 + 1, 4, FL - y - h2 - 1); } F.line(g, '#5a648c', x + 5, y + h2 + 6, x + 34, FL - 6, 2); F.line(g, '#5a648c', x + 34, y + h2 + 6, x + 5, FL - 6, 2); R(g, F.O, x - 3, y + h2 - 1, w + 6, 5); R(g, '#b8c4d8', x - 2, y + h2, w + 4, 3); for (i = 0; i < 3; i++) { var lx = x + 6 + i * 15; R(g, F.O, lx - 6, y - 15, 13, 13); R(g, '#24305c', lx - 5, y - 14, 11, 11); var lit = q.n > i; F.disc(g, F.O, lx + 0.5, y - 8.5, 4.6); F.disc(g, lit ? '#ffd34a' : '#4a5478', lx + 0.5, y - 8.5, 3.6); if (lit) { R(g, '#fff6c0', lx - 1, y - 11, 2, 2); G.glowDisc(lx, y - 9, 14, 'rgba(255,220,110,.9)', 0.4); } } for (i = 0; i < q.n; i++) puck(g, x + 25 + (i === 1 ? 5 : 0), y + h2 - 5 - i * 7, i === 1 ? 1 : 0); } else if (q.low) lamp(g, x + 8, y - 4, on, G); else lamp(g, x + w / 2, y - 4, on, G); }
  }
  /* the jumbo on the ceiling */
  function jumbo(M, g, x, y, last) { var S = M.s, R = F.R, G = B(), lost = last && S.lost ? 1 : 0, off = S.dim > 0.4 && !lost, fl = S.cheer > 60 && (G.frame >> 4) % 2; if (x < -70 || x > G.W + 70) return; var hl = last ? 58 : 30; R(g, F.O, x - 30, y - hl, 3, hl + 2); R(g, F.O, x + 27, y - hl, 3, hl + 2); R(g, F.O, x - 53, y - 1, 106, 34); R(g, '#3a4a84', x - 52, y, 104, 32); R(g, '#6478b8', x - 52, y, 104, 2); R(g, fl ? '#ffe27a' : '#101630', x - 48, y + 4, 96, 24); if (off) return; if (lost && S.dim > 0.4) { S.lt = (S.lt || 0) + 1; if (S.lt < 26 && (S.lt >> 2) % 2) return; G.glowDisc(x - 25, y + 17, 22, 'rgba(143,232,255,.8)', 0.4); F.text(g, 'LOST', x - 25, y + 10, '#8fe8ff', 9, false); F.text(g, 'FOUND', x + 25, y + 10, '#6a5a58', 9, false); F.text(g, '1', x - 25, y + 21, '#ffffff', 14, false); F.text(g, String(S.found), x + 25, y + 21, '#8a7a70', 13, false); return; }
    if (S.mach.n === 3 && G.P.x > S.X(106) && G.P.x < S.X(141)) F.text(g, S.mach.shut > 0.3 && S.mach.no ? 'STORM ' + S.mach.no : S.mach.shut > 0.3 ? 'STORM!' : 'ONE MORE!', x, y + 17, (G.frame >> 4) % 2 ? '#ff6a4a' : '#ffe27a', S.mach.shut > 0.3 ? 18 : 15, false); else if (S.cheer > 60) F.text(g, fl ? 'FOUND!' : 'GOAL!', x, y + 17, fl ? '#d8404c' : '#ffe27a', 18, false); else { F.text(g, 'LOST', x - 25, y + 10, '#8fe8ff', 9, false); F.text(g, 'FOUND', x + 25, y + 10, '#ffb04a', 9, false); F.text(g, String(lost), x - 25, y + 21, '#d8f8ff', 13, false); F.text(g, String(S.found), x + 25, y + 21, '#ffe6b0', 13, false); } }
  /* the holes with water in them. Under the floe something big keeps breathing out: it lifts it, three beats each time */
  var POOLS = [[99, 106], [WET, SHORE]];
  function level(S, x) { if (S.ice > 40) return 203; var f = S.floe, d = (x - f.x - 25) / 25; return 203 - Math.max(0, 194 - f.y) * Math.exp(-d * d * 1.1) + Math.sin(x / 9 + B().frame / 16) * 1.4; }
  function water(M, g, ox) {
    var S = M.s, G = B(), R = F.R, bot = G.camY + G.H + 4; POOLS.forEach(function (q, n) { var a = Math.max(S.X(q[0]), ox - 4), b = Math.min(S.X(q[1]), ox + G.W + 4), x, y, i; if (a >= b) return;
      for (x = Math.floor(a / 2) * 2; x < b; x += 2) { y = Math.round(level(S, x)); g.fillStyle = '#2f66b4'; g.fillRect(x - ox, y, 2, bot - y); g.fillStyle = '#4f8cd4'; g.fillRect(x - ox, y + 3, 2, 5); g.fillStyle = '#e8f8ff'; g.fillRect(x - ox, y, 2, 3); }
      if (n && !S.ice) { var f = S.floe, h2 = 196 - f.y; for (i = 0; i < 9; i++) { var u = ((G.frame * 1.7 + i * 23) % 64) / 64, yy = 206 - u * h2; R(g, i % 2 ? '#8fc4f4' : '#d8f0ff', f.x + 8 + (i * 11) % 34 - ox, yy, 2 + i % 3, 5); } }
      for (i = 0; i < 6; i++) { x = S.X(q[0]) + (F.hash(i, n + 3) + G.frame * 0.2) % ((q[1] - q[0]) * T - 12); R(g, '#7ab0ec', x - ox, 214 + i * 5 % 20, 9, 1); } });
    var P = G.P; POOLS.forEach(function (q) { if (P.x > S.X(q[0]) && P.x < S.X(q[1]) && P.y + P.h > 206 && !P.dead && !(S.sp9 > M.t)) { S.sp9 = M.t + 60; F.say(P.x + 5, 180, 'SPLASH!', '#d8f0ff', 40, 15); F.tone(300, 0.3, 'triangle', 0.09, 90); for (var i = 0; i < 14; i++) G.part(P.x + 5, 204, { vx: (i - 7) * 0.4, vy: -2.5 - i % 4 * 0.7, g: 0.16, life: 30, size: 2, color: i % 3 ? '#9fd4f4' : '#ffffff' }); } });
  }
  var slabPic = function (w) { return F.pic('w196s' + w, w, 15, function (g) { var R = F.R; F.poly(g, '#5a90cc', [[2, 4], [w - 2, 4], [w - 7, 15], [8, 15]]); R(g, '#7fbce4', 1, 3, w - 2, 5); R(g, '#c4e8fa', 0, 0, w, 5); R(g, '#ffffff', 0, 0, w, 3); for (var i = 6; i < w - 8; i += 11) F.line(g, '#9fd4f0', i, 7, i + 4, 12, 1); R(g, '#b8dcf0', 7, 2, 9, 1); R(g, '#b8dcf0', w - 18, 1, 7, 1); }); };
  function floes(M, g, ox) {
    var S = M.s, R = F.R, G = B(); [S.raft, S.floe].forEach(function (m, n) { if (m.off || !F.seen(m.x, m.w)) return; var x = Math.round(m.x - ox), y = Math.round(m.y); g.drawImage(slabPic(m.w), x - 1, y - 1); if (n) { var top = !S.ice && atTop(S); if (top && M.held.length) G.glowDisc(x + 25, y + 4, 30, 'rgba(255,240,170,.8)', 0.35); } });
    (S.slab || []).forEach(function (q) { var a = M.t - q[1]; if (a > 16) return; g.globalAlpha = 1 - a / 16; R(g, '#ffffff', q[0] * T - ox, FL - 5, T, 30); g.globalAlpha = 1; });
  }
  function hatDraw(M, g, ox) {
    var S = M.s, G = B(), R = F.R, H9 = S.hat, x = Math.round(H9.x - ox); if (!H9.t && x > -20 && x < G.W + 20) { R(g, '#2a3466', x - 2, H9.y + 6, 4, 12); var w = G.frame % 150 < 24 ? Math.sin(G.frame / 2.4) * 0.22 : 0; g.save(); g.translate(x, H9.y + 9); g.rotate(w); g.drawImage(F.item('hat', 2, false), -9, -17); g.restore(); if (G.frame % 150 < 20) { R(g, '#ffffff', x + 4, H9.y - 6, 5, 1); R(g, '#ffffff', x + 6, H9.y - 8, 1, 5); } }
  }
  function hatsDraw(M, g, ox) { M.s.hats.forEach(function (q) { if (!F.seen(q.x - 10, 20)) return; g.save(); g.translate(Math.round(q.x - ox), Math.round(q.y) + 4); g.rotate(q.a); g.drawImage(F.item('hat', q.c, false), -9, -17); g.restore(); }); }
  function back(M, g, ox) {
    var S = M.s, G = B(), R = F.R, i; backdrop(M, g, ox);
    stand(M, g, ox, 0, 66); place(M, g, ox, 71, 101, yard); place(M, g, ox, 106, 142, bench); place(M, g, ox, 142, 171, pond); stand(M, g, ox, 171, 262); water(M, g, ox); hatDraw(M, g, ox);
    S.scuff.forEach(function (q) { var x = q[0] - ox; if (x > -8 && x < G.W + 8) { R(g, '#3a4058', x - 3, q[1], 6, 1); R(g, '#5a627c', x - 1, q[1] + 1, 5, 1); } });
    [[12, 40], [27, 32], [54, 32], [113, 32], [122, 32], [178.6, 60, 1]].forEach(function (q) { jumbo(M, g, S.X(q[0]) - ox, q[1] + 2, q[2]); });
    /* face-off circles: a good place to stand */
    [8.5, 23, 53.5, 75].forEach(function (c) { var x = S.X(c) - ox; if (x < -40 || x > G.W + 40) return; F.oval(g, '#e8505a', x, FL + 3, 22, 3); F.oval(g, '#f4fcff', x, FL + 3, 19, 2); R(g, '#e8505a', x - 2, FL + 2, 5, 2); });
    S.nets.forEach(function (q) { if (q.dn > 60) return; g.save(); g.beginPath(); g.rect(0, -300, G.W, 300 + FL); g.clip(); if (q.dn) g.translate(0, q.dn); netDraw(M, g, q, ox); g.restore(); });
    /* the bank boards in the corner */
    S.boards.forEach(function (q) { var x = Math.round(q.x - ox), y = q.y; if (x < -30 || x > G.W + 30) return; var k = q.hit > 0 ? 2 : 0; if (q.arm) { var ax = Math.round(q.arm - ox); if (q.y > 100 && q.y < 130 && q.arm < q.x + 30 && q.arm > q.x + 8) { R(g, F.O, x + 14, y - 3, ax - x - 13, 7); R(g, '#8a94b4', x + 14, y - 2, ax - x - 13, 4); } else for (var cy2 = y - 58; cy2 < y - 10; cy2 += 6) R(g, '#8a94b4', x + 12, cy2, 2, 4); } g.save(); if (q.dn) { g.translate(0, y * 2); g.scale(1, -1); } F.poly(g, F.O, [[x - 9 + k, y + 13], [x + 15 + k, y - 13], [x + 21 + k, y - 13], [x + 21 + k, y + 13]]); F.poly(g, '#eef4fa', [[x - 5 + k, y + 12], [x + 17 + k, y - 11], [x + 19 + k, y - 11], [x + 19 + k, y + 12]]); F.line(g, '#3f78d8', x - 6 + k, y + 11, x + 15 + k, y - 11, 3); R(g, '#f2c23a', x + 2 + k, y + 8, 17, 4); g.restore(); });
    /* the shelf over the pond, on two chains, and what January left on it */
    S.snow.forEach(function (q) { var x = Math.round(q.x0 - ox), y = q.y + 6, on = S.lit > 0 ? 1 : 0; if (x < -80 || x > G.W + 20) return; for (i = 0; i < 2; i++) for (var c = 34; c < y; c += 7) { R(g, F.O, x + 4 + i * 37, c, 4, 6); R(g, '#8a94b4', x + 5 + i * 37, c + 1, 2, 4); } if (on) G.glowDisc(x + 24, y - 6, 34, 'rgba(255,240,170,.9)', 0.4 + 0.15 * Math.sin(G.frame / 5)); F.oval(g, '#b8d8ee', x + 25, y + 1, 25, 11); F.oval(g, '#ffffff', x + 23, y + 1, 23, 10); F.oval(g, '#ffffff', x + 34, y, 13, 13); F.oval(g, '#e4f4fc', x + 13, y, 9, 6); });
  }
  function mid(M, g, ox) {
    var S = M.s, G = B(), R = F.R, i, x, y, Q = S.mach, D = S.dad;
    if (S.mit) { G.glowDisc(S.mit.x - ox, S.mit.y, 20, 'rgba(255,240,220,.7)', 0.35); g.save(); g.translate(Math.round(S.mit.x - ox), Math.round(S.mit.y)); g.rotate(S.mit.down ? 1.5 : Math.sin(S.mit.t / 14) * 0.4); g.drawImage(F.item('mitten', 0, false), -8, -8, 16, 16); g.restore(); }
    floes(M, g, ox); cartDraw(M, g, ox); hatsDraw(M, g, ox);
    /* gates that go down into the ice */
    S.gates.forEach(function (q) { if (!q.open || q.u >= 1) return; g.save(); g.beginPath(); g.rect(0, -400, G.W, 400 + FL); g.clip(); var dy = Math.round(q.u * (q.r1 - q.r0 + 1) * T); for (var c = q.c0; c <= q.c1; c++) for (var r = q.r0; r <= q.r1; r++) boardTile(S, g, c, r, c * T - ox, r * T + dy, q); g.restore(); });
    /* where a snake will come down, and which row comes next */
    (Q.lands || []).forEach(function (q) { if (q.t > 90 && (G.frame >> 2) % 2) return; x = Math.round(q.x - ox); F.oval(g, '#d8404c', x, FL + 2, 17, 3); F.oval(g, '#ffd0c8', x, FL + 2, 13, 2); F.poly(g, F.O, [[x - 7, FL - 34], [x + 7, FL - 34], [x, FL - 24]]); F.poly(g, '#ff5a4a', [[x - 5, FL - 33], [x + 5, FL - 33], [x, FL - 26]]); });
    if (Q.lane && (Q.lt >> 2) % 2) { y = Q.lane === 'H' ? FL - 37 : FL - 6; for (x = Q.x - 26; x > S.X(107); x -= 18) { R(g, F.O, x - ox - 6, y - 2, 12, 5); R(g, Q.lane === 'H' ? '#ffd34a' : '#ff6a4a', x - ox - 5, y - 1, 10, 3); } }
    /* the machine */
    if (F.seen(Q.x - 40, 120) && !(Q.end > 40)) { x = Math.round(Q.x - ox + (Q.sh > 0 ? Q.sh % 3 - 1 : 0) + (Q.end ? Q.end % 3 - 1 : 0)); y = FL; if (Q.shut > 0.1) { var bx = Math.round(Q.shut * 12), hot = Q.lane === 'H'; R(g, F.O, x - bx - 1, y - 45, 16, 16); R(g, hot ? '#ffd34a' : '#565e80', x - bx, y - 44, 14, 14); R(g, '#141828', x - bx, y - 41, 9, 8); if (hot) G.glowDisc(x - bx, y - 37, 24, 'rgba(255,211,74,.9)', 0.6); } R(g, F.O, x - 1, y - 66, 50, 66); R(g, '#e07a2c', x, y - 65, 48, 60); R(g, '#ffb060', x, y - 65, 48, 3); R(g, '#a84c1c', x + 40, y - 62, 8, 57); R(g, '#3a4058', x + 4, y - 6, 40, 6); F.disc(g, F.O, x + 10, y - 3, 6); F.disc(g, F.O, x + 38, y - 3, 6); F.disc(g, '#8a90a0', x + 10, y - 3, 3); F.disc(g, '#8a90a0', x + 38, y - 3, 3);
      R(g, F.O, x - 9, y - 20, 16, 18); var wl = Q.warn && Q.lane !== 'H'; R(g, wl ? '#ff5a4a' : '#565e80', x - 8, y - 19, 14, 16); R(g, '#141828', x - 8, y - 14, 10, 8); if (wl) G.glowDisc(x - 4, y - 10, 24, 'rgba(255,90,70,.9)', 0.6);
      var mad = Q.n; for (i = 0; i < 2; i++) { F.disc(g, F.O, x + 13 + i * 18, y - 46, 7); F.disc(g, Q.hurt > 0 ? '#ffb0a0' : '#fff6d8', x + 13 + i * 18, y - 46, 6); R(g, F.O, x + 10 + i * 18, y - 47 + (mad > 2 ? (G.frame >> 2) % 3 - 1 : 0), 3, 4); F.line(g, '#a84c1c', x + 6 + i * 18, y - 53 + (i ? 3 : 0) + (i ? 2 : -1), x + 20 + i * 18, y - 53 + (i ? 0 : 3) + (i ? -1 : 2), 3); } if (Q.shut > 0) { var sh2 = Math.round(Q.shut * 40); R(g, F.O, x + 2, y - 61, 38, sh2 + 1); for (i = 0; i < sh2; i++) R(g, i % 6 < 2 ? '#c8d0e0' : i % 6 < 5 ? '#8a94b4' : '#565e80', x + 3, y - 61 + i, 36, 1); if (Q.shut > 0.9) { F.poly(g, F.O, [[x + 21, y - 57], [x + 33, y - 35], [x + 9, y - 35]]); F.poly(g, '#ffd34a', [[x + 21, y - 54], [x + 30, y - 36], [x + 12, y - 36]]); R(g, F.O, x + 20, y - 49, 3, 7); R(g, F.O, x + 20, y - 40, 3, 2); } } if (Q.hurt > 0) Q.hurt--; if (Q.shut < 0.5) F.text(g, 'PRACTICE', x + 24, y - 30, '#5a2010', 9, false); for (i = 0; i < 4; i++) { F.disc(g, F.O, x + 9 + i * 10, y - 70, 3.8); F.disc(g, i < Q.n ? '#ffd34a' : '#4a5478', x + 9 + i * 10, y - 70, 2.8); }
      if (Q.plate > 0) { var ph = Math.round(38 * Q.plate), jx = x - 17 + (Q.ding > 0 ? Q.ding % 3 - 1 : 0); R(g, F.O, jx - 1, y - ph - 1, 9, ph + 1); R(g, '#c8d0e0', jx, y - ph, 7, ph); for (i = 0; i < ph; i++) if ((i + 2) % 12 < 6) R(g, '#f2c23a', jx, y - ph + i, 7, 1); R(g, '#ffffff', jx, y - ph, 1, ph); R(g, F.O, jx, y - ph + 1, 7, 1); }
      F.poly(g, F.O, [[x + 6, y - 74], [x + 42, y - 74], [x + 48, y - 90], [x, y - 90]]); F.poly(g, '#565e80', [[x + 8, y - 75], [x + 40, y - 75], [x + 45, y - 89], [x + 3, y - 89]]); for (i = 0; i < 5; i++) puck(g, x + 8 + i * 8, y - 91 - (i % 2) * 5, Q.wild ? 5 : 2); if (mad > 1 && G.frame % 12 === 0) G.part(Q.x + 24, y - 92, { vx: 0.2, vy: -0.8, g: -0.01, life: 40, size: 4, color: 'rgba(90,96,120,.5)' }); }
    else if (Q.end > 40 && F.seen(Q.x - 40, 120)) { x = Math.round(Q.x - ox); y = FL; R(g, F.O, x + 1, y - 26, 44, 26); R(g, '#8a90a0', x + 2, y - 25, 42, 25); R(g, '#b8c0d0', x + 2, y - 25, 42, 2); F.poly(g, '#e07a2c', [[x + 2, y - 25], [x + 14, y - 34], [x + 20, y - 25]]); R(g, F.O, x + 10, y - 18, 7, 2); R(g, F.O, x + 28, y - 18, 7, 2); R(g, F.O, x + 17, y - 9, 10, 2); }
    /* Dad in goal, in everything he found in the bag */
    if (D.st && !S.dadw && F.seen(D.x - 40, 80)) { x = Math.round(D.x - ox); y = FL - Math.round(D.hop || 0); var bent = D.st === 'oof' ? 4 : 0; F.person(g, 'dad', x, y + (bent ? 1 : 0), -1, 0); for (i = 0; i < 2; i++) { var wx = x - 11 + i * 12; R(g, F.O, wx, y - 8, 11, 8); R(g, '#f4ecdc', wx + 1, y - 7, 9, 6); R(g, '#d8404c', wx + 1, y - 5, 9, 1); R(g, '#d8404c', wx + 1, y - 3, 9, 1); R(g, '#ffffff', wx + 1, y - 7, 9, 1); } var up = D.st === 'show' ? 16 : D.up ? 14 : 0; F.oval(g, 'rgba(40,60,110,.3)', x, FL + 1, Math.max(6, 15 - (D.hop || 0) * 0.15), 2); if (up) R(g, F.O, x - 13, y - 26, 4, 16); R(g, F.O, x - 21, y - 19 - up, 12, 12); R(g, '#8a5a34', x - 20, y - 18 - up, 10, 10); R(g, '#b07c4c', x - 20, y - 18 - up, 10, 3); for (i = 0; i < 3; i++) R(g, '#5e3a20', x - 18 + i * 3, y - 14 - up, 1, 6); if (D.st === 'show') puck(g, x - 15, y - 22 - up, 0); if (D.st !== 'show') { F.line(g, F.O, x + 16, y - 24, x + 11, y - 3, 3); F.line(g, '#e0b070', x + 16, y - 24, x + 11, y - 3, 2); R(g, F.O, x - 1, y - 4, 14, 5); R(g, '#e0b070', x, y - 3, 12, 3); R(g, '#f4ecdc', x + 1, y - 3, 5, 3); } }
    /* pucks that rained down */
    S.rain.forEach(function (q) { g.globalAlpha = Math.min(1, (220 - q.t) / 40); puck(g, q.x - ox, q.y, 4); }); g.globalAlpha = 1;
    M.things.forEach(function (t) { if (t.st === 'sit') { if (t.by) G.glowDisc(t.x - ox, t.y, 14, 'rgba(143,232,255,.8)', 0.3); puck(g, t.x - ox, t.y, t.by ? 1 : 0); R(g, '#ffffff', t.x - ox - 8, t.y + 3, 16, 3); } });
  }
  function over(M, g, ox) {
    var S = M.s, G = B(), P = G.P, R = F.R, i, x, y;
    /* the dotted line: all of it in the first two rooms, after that only to the first wall, and a little stub */
    if (M.held.length && !P.dead && !G.L.cleared && !S.hold && !(P.x > S.X(106) && P.x < S.X(130) && S.mach.n < 4)) { var q = shotOf(), all = P.x < S.X(46), t = { x: q.x, y: q.y, vx: q.vx, vy: q.vy, go: 0, nb: 0, lb: null }, e = null, n = 0, after = 0; while (!e && n++ < 130) { e = glide(M, t, true); if (t.nb && !all && ++after > 3) break; if (all && t.nb > 2) break; if (n % 3 === (G.frame >> 2) % 3) { R(g, '#10142e', t.x - ox - 3, t.y - 2, 5, 5); R(g, after ? '#ff9a3a' : '#ffe94a', t.x - ox - 2, t.y - 1, 3, 3); } } S.lit = e && e.snow ? 1 : 0; if (e && e.net) { var N = e.net; G.glowDisc(N.x + N.w / 2 - ox, N.y + N.h / 2, 28, 'rgba(255,226,122,.9)', 0.35 + 0.15 * Math.sin(G.frame / 5)); } }
    M.things.forEach(function (t) { if (t.st !== 'go') return; for (i = 1; i < 6; i++) { g.globalAlpha = 0.4 - i * 0.07; R(g, t.by ? '#8fe8ff' : '#ffe27a', t.x - ox - t.vx * i * 0.7 - 5, t.y - t.vy * i * 0.7 - 2, 10, 4); } g.globalAlpha = 1; puck(g, t.x - ox, t.y, t.by ? 1 : 0); });
    S.foes.forEach(function (f) { x = f.x - ox; for (i = 1; i < 5; i++) { g.globalAlpha = 0.4 - i * 0.08; R(g, f.mine ? '#ffe27a' : f.hot ? (i % 2 ? '#ff6a2a' : '#ffd34a') : '#5fe08a', x - f.vx * i * 1.3 - 5, f.y - (f.hop ? 0 : f.vy) * i * 1.3 - 2, 10, 4); } g.globalAlpha = 1; if (f.hot) G.glowDisc(x, f.y, 13, 'rgba(255,140,50,.9)', 0.35); puck(g, x, f.y, f.mine ? 0 : f.hot ? 5 : 2); if (!f.mine && !f.hot && Math.abs(f.x - P.x - 5 - (P.face || 1) * 14) < 34 && Math.abs(f.y - P.y - 9) < 18) { g.globalAlpha = 0.9; F.poly(g, '#ffe27a', [[x - 4, f.y - 16], [x + 4, f.y - 16], [x, f.y - 10]]); g.globalAlpha = 1; } if (!f.mine && !f.hot && ((S.taught || 0) < 2 && S.mach.n < 2 || f.hop && S.mach.n === 2 && f.y < FL - 40 && f.vy < 0) && f.x > P.x && f.x - P.x < 120) F.keyTag(g, x, f.y - 26, f.hop ? 'UP HERE!' : 'BACK!'); });
    S.marks.forEach(function (q) { x = q.x - ox; var k = q.t; g.globalAlpha = 1 - k / 14; for (i = 0; i < 6; i++) { var a = i * 1.05; R(g, '#ffffff', x + Math.cos(a) * (3 + k) - 1, q.y + Math.sin(a) * (3 + k) - 1, 2, 2); } g.globalAlpha = 1; });
    if (S.give && !S.given) { var u = S.give.t / 40; puck(g, S.give.x0 + (P.x + 5 - S.give.x0) * u - ox, S.give.y0 + (P.y - 6 - S.give.y0) * u - Math.sin(u * 3.14) * 14, 0); }
    if (S.flash > 0) { g.globalAlpha = 0.11 * S.flash / 26; R(g, '#ff4a4a', 0, G.camY - G.VT, G.W, G.H + G.VT + 200); g.globalAlpha = 1; }
    if (S.dim > 0) { g.globalAlpha = S.dim * 0.3; R(g, '#10143c', 0, G.camY - G.VT, G.W, G.H + G.VT + 200); g.globalAlpha = 1; }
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
      solid: [[20, 2, 20, 11], [0, 0, 44, 1], [30, 7, 31, 11], [47, 0, 65, 1], [49, 10, 50, 11], [51, 8, 55, 11], [64, 2, 64, 11], [73, 0, 94, 1], [93, 2, 93, 11], [108, 0, 140, 1], [139, 2, 139, 11], [144, 0, 170, 1], [158, 8, 160, 8], [172, 0, 200, 1], [199, 2, 199, 11]],
      s2checkpoints: [[46, 11], [72, 11], [96, 11], [107, 11], [142, 11], [172, 11], [200, 11]],
      candles: C, tiles: {}, goldenCandle: { col: 328, row: 0 },
      moon: {
        cues: CUES, len: 224, cap: 1, far: [0, 0], hue: 'ice', leave: 999,
        piles: [[8, 11, 'puck', 1, 0], [97, 11, 'puck', 1, 0], [144, 11, 'puck', 1, 0]],
        pipe: { row: 2, c0: 171, c1: 215, spots: [[185, 10]] },
        fam: [['mom', 1.8, 11], ['shad', 6, 11], ['annie', 25, 11], ['chenoa', 47.4, 11], ['mom', 173, 11], ['annie', 174.4, 11], ['chenoa', 175.8, 11], ['shad', 178, 11], ['dad', 191, 11]],
        keeper: [], signs: [], props: [], hints: []
      },
      talk: talk,
      goal: { col: 222, row: 11 }
    }]
  });
})();
