/* ============================================================================
   WORLD 19, THE LOST AND FOUND, THE CASTLE: THE CLAW
   ONLY WHAT'S LOST GOES UP. Kinan is one of the prizes, Dad's at the machine, and Dad always misses by three tiles to the left.
   So the prize has to get himself won.
     the talk     he doesn't know where he is at all. The family runs ahead to the door: everybody gives him something on the way
     one          bears on the giraffe's neck, up to where the string ends. Dad aims at him: so jump where he'll miss. It lets go, beside the chute
     two          higher, the floor runs, and a ball on a string swings past the giraffe: duck it, or kick it round her neck. What hangs in his way swings, too
     three        an octopus has the giraffe's left side, and Dad takes the other hand: now he misses to the RIGHT, and goes the wrong way first.
                  And beside the chute, where it always drops him, there he puts a cushion
     the end      won. A hand on each side of the glass. One, two, three. SAME! And up the pipe
   Three quarters without a catch: the machine shakes, and two bears come off (not in easy mode).
   The claw: `clawTick` (aim, lock, down, shut, up, carry, over). The prizes that hang in his way he kicks aside: each bump opens a finger.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, R = F.R, O = F.O, FL = 192, clamp = F.clamp, hash = F.hash, BEAT = 27;
  var CUES = 86, W = CUES + 4 * 34 + 6, h = [], c; for (c = 0; c < W; c++) h.push(FL);
  var X0 = 480, XL = 496, CW = 800, DENT = 787, NECK = 650, PARK = -34, RAIL = -72, LOW = [38, 4, 4];   /* the box: left glass, floor from XL to the chute's wall CW */

  var L = [
    ['KINAN', 'THAT\'S how you get to the roof?', 1.6],                                                     /* 0 */
    ['KEEPER', 'Well, there\'s the road. But it\'s solid ice. You\'d want about sixty wheels.', 2.6],   /* 1 */
    ['KEEPER', '...Or there\'s this.', 1.5],                                                                /* 2 */
    ['DAD', 'OTHER hand, then!', 1.2],                                                                      /* 3 */
    ['MOM', 'We\'re not lost. I always know where everybody is.', 1.9],                                     /* 4 */
    ['KINAN', 'I don\'t.', 1.2],                                                                            /* 5 */
    ['KINAN', 'I know where HE is. I don\'t know what to say when I get there.', 2.5],                      /* 6 */
    ['KINAN', 'I don\'t know where I am at ALL.', 2],                                                     /* 7 */
    ['KEEPER', 'Ah. Then you\'re lost, son. In you go.', 1.9],                                              /* 8 */
    ['SHAD', 'Then we\'ll take the truck, and see about that road.', 1.7],                                  /* 9 */
    ['CHENOA', 'My sketchbook. Everybody\'s in it. So you\'ve got company.', 1.9],                          /* 10 */
    ['ANNIE', 'My headlamp. It doesn\'t work. I\'m fixing it. Take it anyway.', 1.9],                       /* 11 */
    ['MOM', '...Go get him.', 2.4],                                                                         /* 12 */
    ['DAD', 'Thirty-one years. Tonight\'s the night.', 1.8],                                                /* 13 */
    ['DAD', 'The string\'s too short! Stick those bears on the giraffe, buddy, and climb!', 2.8],           /* 14 */
    ['DAD', 'I\'m going to miss, buddy! Be where I MISS!', 2.2],                                            /* 15 */
    ['DAD', 'Did you SEE that? It opened its little FINGERS!', 2.2],                                        /* 16 */
    ['DAD', 'It\'s the shoulder. It\'s always the shoulder.', 2],                                           /* 17 */
    ['KINAN', 'It dropped me there LAST time, too...', 2],                                                  /* 18 */
    ['DAD', 'That\'s my last quarter, buddy.', 1.5],                                                        /* 19 */
    ['DAD', 'I WON! I WON! THIRTY-ONE YEARS!', 2.4],                                                        /* 20 */
    ['SAME', 'SAME!', 1],                                                                                   /* 21 */
    ['KEEPER', 'Well, HE\'S lost the minute that boy\'s out of sight. The rule\'s the rule.', 2.8],         /* 22 */
    ['MOM', '...That\'s the first time I\'ve ever been glad somebody ran off after him.', 3],               /* 23 */
    ['DAD', 'That\'s a DUCK. I don\'t want a duck!', 1.6]                                                   /* 24 */
  ];
  /* the talk, step by step: [line, what happens]; then who stands on the way to the door: [who, column, line, what he gets] */
  var STEPS = [[2, 'rule'], [4], [5], [6], [7, 'alone'], [8]];
  var GIVE = [['shad', 20.2, 9, ''], ['chenoa', 23, 10, 'book'], ['annie', 25.8, 11, 'lamp']], MOMX = 29.1 * T;

  /* ---- THE TEDDIES: flat on their tummies they're good steps ---- */
  F.kind('bear', { w: 28, h: 15, spring: 0.5, draw: function (g, t, x, y) { g.drawImage(bearPic(t.c | 0, t.sq > 0 ? 1 : 0), x - 16, y - 12 + (t.sq > 0 ? 2 : 0)); } });
  function bearPic(v, sq) { return F.pic('clawbear' + v + sq, 30, 19 - sq * 2, function (g) { var a = [['#b07a48', '#d8a470', '#84542e'], ['#d88aa8', '#ffc0d4', '#a85c7c'], ['#7a9ad0', '#b4d0f4', '#4c6ca4'], ['#d8b04c', '#ffe08c', '#a47c28'], ['#8ab878', '#c4e4a8', '#5c8850']][v % 5], y = sq ? -2 : 0; F.disc(g, a[2], 3, 12 + y, 3); F.disc(g, a[2], 26, 12 + y, 3); F.oval(g, a[2], 15, 13 + y, 13, 5); F.oval(g, a[0], 15, 11 + y, 13, 5); R(g, a[1], 5, 7 + y, 20, 2); F.disc(g, a[0], 7, 3 + y, 2.4); F.disc(g, a[0], 17, 3 + y, 2.4); F.oval(g, a[0], 12, 8 + y, 7, 6); F.oval(g, a[1], 12, 11 + y, 3, 2); R(g, O, 8, 7 + y, 2, 2); R(g, O, 15, 7 + y, 2, 2); R(g, O, 11, 10 + y, 3, 1); }); }

  F.level('19-castle', {
    init: function (M) {
      M.s = { m: 'walk', t: 0, si: -1, st: 0, g: 1, miss: 0, coin: 3, falls: 0, c: { x: 716, y: 40, open: 0.3, st: 'aim', t: 0, sw: 0, lamp: 0, tx: 0, look: 0, eye: 0, hold: null }, hang: [], caps: [], got: {}, still: null, tilt: 0, belt: 0, flash: 0, dadx: 55.6 * T, dadhop: 0, joy: 0, gift: null };
      M.drift = 0; M.keep.forEach(function (k) { k.face = -1; }); M.same.hide = false;
      M.targets.push({ x: NECK - 8, y: -22, w: 16, h: 200, kinds: ['bear'], hit: function (t, e) { var d = t.x0 <= NECK ? -1 : 1; if (t.vx * d > 0) return 'pass'; if (d < 0 && M.s.oct) { M.s.oct.sq = 16; F.say(NECK - 34, t.y - 16, 'SQUEAK!', '#e0b0ff', 30, 13); F.tone(900, 0.16, 'triangle', 0.09, 1500); return 'stop'; } return { x: NECK + d * 21, y: e.y, d: -d }; }, test: function () { return !(M.s.oct && F.B.P.x + 5 <= NECK); } });
      M.s.dent = { x: CW - 5, y: 106, w: 5, h: 86, kinds: ['cushion'], off: true, hit: function (t) { M.s.cush = t; t.keep = 1; t.slide = 1; return { x: DENT, y: 186 }; } }; M.targets.push(M.s.dent);
      hangUp(M);
    },
    free: function (M) { return M.s.m !== 'walk' && M.s.m !== 'talk' && M.s.m !== 'go'; },
    still: function (M) { return M.s.m === 'film'; },
    again: function (M) { var S = M.s; if (S.m === 'in' || S.m === 'play' || S.m === 'film') { M.same.x = 59.3 * T; M.same.f = FL; M.same.face = -1; } },
    kick: function (M, d) {
      var S = M.s, P = F.B.P; if (S.m !== 'play') return true;
      if (S.c.st === 'carry') { S.leg = 13; swat(M, d); return true; }
      if (tbKick(M, d)) return true;
      var i, q = S.caps.find(function (q) { var dx = (q.x - P.x - 5) * d; return dx > -10 && dx < 32 && Math.abs(q.y - P.y - 9) < 22; }); if (q) { q.dead = 1; F.say(q.x, q.y - 16, 'POP!', '#ffe27a', 24, 12); F.B.addCandle(1); F.B.SFX.pop && F.B.SFX.pop(); F.B.dust(q.x, q.y, 8, 'rgba(255,240,200,.9)'); S.bits.push.apply(S.bits, [0, 1].map(function (k) { return { x: q.x, y: q.y, vx: d * (1 + k), vy: -3 - k, half: k, c: q.c, t: 0 }; })); return true; }
      /* the cushion goes to the chute; everything else first */
      i = M.held.findIndex(function (t) { return t.k === 'cushion'; }); if (i >= 0) { var cu = M.held.splice(i, 1)[0]; if (d > 0 && P.x > NECK + 14 && P.x > CW - 13 * T) M.held.unshift(cu); else if (M.held.length) M.held.push(cu); else { M.held.unshift(cu); } }
      return false;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P; S.t++; S.bits = (S.bits || []).filter(function (b) { b.t++; b.vy += 0.22; b.x += b.vx; b.y += b.vy; return b.t < 70; }); if (S.flash > 0) S.flash--; if (S.tilt > 0) S.tilt--; if (S.dadhop > 0) S.dadhop--;
      if (S.gift) { S.gift.t++; if (S.gift.t > 34) { S.got[S.gift.k] = 1; S.gift = null; F.tone(784, 0.14, 'triangle', 0.08, 1046); } }
      if (S.aside) { var k0 = M.keep[0]; if (k0.x > 14.4 * T && (S.m === 'talk' || S.m === 'go')) { k0.x -= 1.3; S.aside += 1.3; k0.talk = { walk: S.aside }; if (S.t % 14 === 0) F.tone(120, 0.05, 'triangle', 0.05, 90); } else if (S.m === 'go') k0.talk = null; }   /* he makes room */
      M.fam.forEach(function (f) { if (f.tx != null) { var d = f.tx - f.x; if (Math.abs(d) > (f.v || 1.5)) { f.x += Math.sign(d) * (f.v || 1.5); f.face = Math.sign(d); f.hop = Math.abs(Math.sin(S.t / 4)) * 2; } else { f.x = f.tx; f.hop = 0; f.face = f.end || 0; f.tx = null; } } });
      if (S.m === 'walk') { if (P.x > 4.6 * T && !S.w0) { S.w0 = 1; F.soon(0); } if (P.x > 8 * T && S.w0 === 1) { S.w0 = 2; F.soon(1); } if (P.x > 18.4 * T) { P.x = 18.4 * T; P.vx = Math.min(0, P.vx); } if (S.w0 === 2) S.w1 = (S.w1 || 0) + 1; S.hush = S.w1 > 150 && !B.line() && !M.cq.length ? (S.hush || 0) + 1 : 0; if (P.x > 14 * T && P.onGround && S.hush > 10) { S.m = 'talk'; S.hush = 0; S.si = -1; S.px = P.x; S.st = 0; } }
      else if (S.m === 'talk') talkTick(M);
      else if (S.m === 'go') goTick(M);
      else if (S.m === 'in') { S.st++; if (P.onGround && S.st > 10) { S.m = 'play'; F.soon(13); S.c.t = -40; B.shake(2); B.dust(P.x + 5, FL, 12, 'rgba(255,240,220,.9)'); } }
      else if (S.m === 'play') { clawTick(M); floorTick(M); if (S.m === 'play') { P.x = clamp(P.x, XL, 838); if (P.y < -66 && S.c.st !== 'carry') { P.y = -66; P.vy = Math.max(0, P.vy); } } }
      else if (S.m === 'film') film(M);
      if (S.m === 'play') { var g = B.gold(); if (g && !g.got) { g.x = XL + 26; g.y = 4 + Math.sin(S.t / 22) * 2; } }
      
    },
    hall: function (M) { var S = M.s; if (S.m === 'walk') return null; if (S.m === 'talk' && S.rule > 0 && S.st > 6) return 440; if (S.m === 'talk' || S.m === 'go') return 158; if (S.pan) return X0 + S.pan; return X0; },
    cam: function (M, want) { var S = M.s, P = F.B.P; if (S.m === 'walk' || S.m === 'talk' || S.m === 'go') return 0; if (S.m === 'film') return S.camY == null ? -20 : S.camY; var c = S.c.st === 'carry' || S.c.st === 'over', y = c ? -74 : clamp(P.y - 100, -60, S.g > 1 ? -26 : -14); if (S.m === 'in') y = -14; return y; },
    back: back, mid: mid, over: over, tile: tile,
    look: function (M) { var S = M.s; return { m: S.m, si: S.si, g: S.g, go: S.g, c: { st: S.c.st, x: Math.round(S.c.x), y: Math.round(S.c.y), t: S.c.t, tx: Math.round(S.c.tx), f: S.fing }, hang: S.hang.filter(function (q) { return !q.off; }).map(function (q) { return Math.round(q.x); }), caps: S.caps.map(function (q) { return [Math.round(q.x), Math.round(q.y)]; }), cush: S.cush ? S.cush.st : 0, tb: S.tb ? [Math.round(S.tb.x), Math.round(S.tb.y), S.tb.wrap | 0] : 0, oct: S.oct ? 1 : 0, zip: S.zip | 0, turn: S.c.turn | 0, still: S.still || '', ft: S.ft, miss: S.miss }; }
  });

  /* ---- THE TALK: he stands still, JUMP or a tap is the next line ---- */
  function nextLine() { var b = document.getElementById('storyLine'); if (b && !b.hidden) b.dispatchEvent(new PointerEvent('pointerdown', { cancelable: true })); }
  function talkTick(M) {
    var S = M.s, B = F.B, P = B.P, q = STEPS[S.si]; P.x = S.px; P.vx = 0; S.st++; S.lone = (S.lone || 0) + ((S.si >= 2 && S.si <= 4 ? 1 : 0) - (S.lone || 0)) * 0.06; if (P.onGround) P.face = S.si >= 2 && S.si <= 4 ? -1 : 1;
    if (B.input.jumpBuf > 0) { B.input.jumpBuf = 0; if (S.st > 16) nextLine(); }
    if (S.rule > 0) S.rule--; S.hush = B.line() || M.cq.length || S.rule > 0 ? 0 : (S.hush || 0) + 1;
    if (S.st > 20 && S.hush > 4) {
      S.si++; S.st = 0; if (S.si >= STEPS.length) { S.m = 'go'; return; }
      q = STEPS[S.si]; F.cue(q[0], true);
      if (q[1] === 'rule') { S.rule = 112; [523, 659, 784].forEach(function (n, i) { B.AudioSys.tone(n, 0.5, { type: 'square', vol: 0.05, at: 0.3 + i * 0.12 }); }); }
      if (S.si === STEPS.length - 1) {   /* they're off already, and wait for him on the way */
        S.give = GIVE.map(function (w) { var f = M.fam.find(function (f) { return f.who === w[0]; }); f.tx = w[1] * T; f.v = 2.7; f.end = -1; return { f: f, x: w[1] * T, line: w[2], k: w[3], done: 0 }; });
        var mo = M.fam.find(function (f) { return f.who === 'mom'; }); mo.tx = MOMX; mo.v = 2.9; mo.end = -1; S.aside = 1; M.fam.find(function (f) { return f.who === 'dad'; }).sob = 1; }
    }
  }
  /* to the door: a present from everybody, in passing. And at the door, Mom */
  function goTick(M) {
    var S = M.s, B = F.B, P = B.P; S.lone = (S.lone || 0) * 0.94;
    S.give.forEach(function (w) { if (w.done || w.f.tx != null || P.x + 5 < w.x - 20) return; w.done = 1; F.soon(w.line); w.f.vy = 1.7; w.f.hop = Math.max(w.f.hop, 0.1); F.tone(587, 0.1, 'triangle', 0.07, 880); if (w.k) { if (S.gift) S.got[S.gift.k] = 1; S.gift = { k: w.k, t: 0, x: w.f.x, y: P.y }; } });
    var at = MOMX - 24; if (!S.zip) { if (P.x + 5 > at) { P.x = at - 5; P.vx = Math.min(0, P.vx); S.wait = (S.wait || 0) + 1; S.hush = B.line() || M.cq.length ? 0 : (S.hush || 0) + 1; if (P.onGround && (S.hush > 6 || S.wait > 70 && !M.cq.length && M.t > (M.cw || 0) + 55 || B.input.jumpBuf > 0 && S.wait > 40)) { M.cq.length = 0; S.zip = 1; S.st = 0; B.input.jumpBuf = 0; F.cue(12, true); } } }
    else if (S.zip === 1) { P.x = at - 5; P.vx = 0; P.vy = Math.max(0, P.vy); P.face = 1; S.st++; if (S.st === 16) { S.still = 'zip'; S.stT = 0; } if (S.still) { S.stT++; if (S.stT === 60) { F.tone(330, 0.5, 'sine', 0.07, 440); S.got.jacket = 1; } if (S.stT > 150) { S.still = null; S.zip = 2; M.fam.forEach(function (f) { if (f.who === 'mom') { f.tx = MOMX - 40; f.v = 1.2; f.end = 1; } }); } } B.input.jumpBuf = 0; }
    else if (P.x > X0 - 24) { P.x = X0 - 24; P.vx = Math.min(0, P.vx); goIn(M); }
  }
  function goIn(M) {
    var S = M.s, B = F.B, P = B.P; S.m = 'in'; S.st = 0; S.still = null; P.x = 37 * T; P.y = -50; P.vx = 0; P.vy = 0; P.onGround = false; F.tone(300, 0.5, 'sine', 0.1, 900); B.SFX.slamSpin && B.SFX.slamSpin(); B.flash && B.flash('#ffffff');
    M.fam.forEach(function (f) { if (f.who === 'dad') { f.x = S.dadx; f.sob = 0; f.face = -1; f.tx = null; } else if (f.who === 'mom') { f.x = 57.4 * T; f.face = -1; f.tx = null; } else { f.off = 1; f.tx = null; } f.v = 0; }); S.got.book = S.got.lamp = 1; M.keep[0].x = 63.2 * T; M.same.stay = 1; M.same.x = 59.3 * T; M.same.f = FL; M.same.q = []; M.same.face = -1; M.same.g = 1; M.same.shx = 0; S.c.x = 560; S.c.y = 6;
  }

  /* ---- WHAT HANGS IN THE WAY ---- */
  var HANG = [[752, 696, 640], [752, 694, 636], [676, 624, 572]], KS = ['ball', 'robot', 'hat', 'teddy', 'car', 'boot'];
  function hangUp(M, back) { var S = M.s; S.hang = (back ? [608, 670, 732] : HANG[S.g - 1]).map(function (x, i) { return { x: x, y: back ? -70 - i * 14 : -2, to: -2, vy: 0, k: KS[(i * 2 + S.g + (back ? 1 : 0)) % 6], c: i + S.g, a: 0, va: 0, w: S.g === 2 ? i * 2 : null, off: false, fly: 0 }; }); }
  function hx(q) { return q.x + (q.fly ? 0 : Math.sin(q.a) * 46); }
  function swat(M, d) { var S = M.s, P = F.B.P, f = function (d) { return S.hang.find(function (q) { var dx = (hx(q) - P.x - 5) * d; return !q.off && !q.fly && !q.hit && dx > -10 && dx < 40; }); }, q = f(d); if (!q && (q = f(-d))) P.face = d = -d; if (!q) return; q.x = hx(q); q.fly = 1; q.vx = d * 5; q.vy = -2; F.say(q.x, q.y + 26, 'POK!', '#ffe27a', 24, 13); F.tone(620, 0.1, 'square', 0.06, 1100); F.B.addCandle(1); F.B.haptic(8); F.B.dust(q.x, q.y, 6, 'rgba(255,240,200,.9)'); }

  /* ---- THE BALL ON A STRING (the second go): it hangs from the giraffe, and one kick winds it round her neck ---- */
  var TBL = 100, TBY = -36;
  function tbTick(M) {
    var S = M.s, B = F.B, P = B.P, q = S.tb, w; if (!q) return; q.t++;
    if (q.wrap) { q.wrap++; var u = Math.min(1, q.wrap / 84), ph = q.ph + q.d * u * (2 - u) * 21; q.r = 72 * (1 - u) + 9 * u; q.x = NECK + Math.cos(ph) * q.r; q.z = Math.sin(ph); q.y = q.y0 + (6 - q.y0) * u; if (u < 1 && q.wrap % 16 === 0) { F.tone(500 + u * 700, 0.08, 'triangle', 0.08, 900 + u * 700); } if (q.wrap === 84) { F.say(NECK, -4, 'WRAPPED!', '#ffe27a', 44, 15); B.addCandle(3); B.shake(2); F.tone(1047, 0.3, 'triangle', 0.08, 1568); S.dizzy = 160; } return; }
    w = 6.283 / (B.easy ? 300 : 216); q.a = Math.sin(q.t * w) * Math.min(0.74, q.t / 200); q.x = NECK + Math.sin(q.a) * TBL; q.y = TBY + Math.cos(q.a) * TBL; if (q.t % (B.easy ? 150 : 108) === 0) F.tone(170, 0.3, 'sine', 0.06, 320);
    if (q.hit > 0) q.hit--; else if (S.c.st !== 'carry' && S.c.st !== 'over' && S.c.st !== 'drop' && !P.dead && Math.abs(q.x - P.x - 5) < 15 && Math.abs(q.y - P.y - 9) < 17) { var d = Math.cos(q.t * w) > 0 ? 1 : -1; q.hit = 50; q.hits = (q.hits || 0) + 1; P.vx = d * 3; P.vy = -3; P.onGround = false; F.say(P.x + 5, P.y - 14, 'BONK!', '#ff9aa8', 30, 14); F.tone(170, 0.14, 'square', 0.07, 90); B.shake(2); B.haptic(12); }
  }
  function tbKick(M, d) { var q = M.s.tb, P = F.B.P, dx; if (!q || q.wrap) return false; dx = (q.x - P.x - 5) * d; if (dx < -14 || dx > 32 || Math.abs(q.y - P.y - 9) > 25) return false; wrap(M, d); F.say(q.x, q.y - 16, 'POK!', '#ffe27a', 26, 15); F.B.haptic(12); return true; }
  function wrap(M, d) { var q = M.s.tb; q.wrap = 1; q.d = d; q.y0 = q.y; q.ph = -Math.acos(clamp((q.x - NECK) / 72, -1, 1)); }

  /* ---- THE CLAW ---- */
  /* how far the string goes; after five misses it gets a bit longer every time, and the fingers a bit wider */
  function lowY(S) { return LOW[S.g - 1] + Math.min(32, Math.max(0, S.miss - 4) * 8); }
  function plink(M, i) { var S = M.s, n = [523, 659, 784, 1047, 1319][i % 5] * [1, 1.06, 1.12][S.g - 1]; F.tone(n, 0.16, 'square', 0.035, n); F.tone(n * 2, 0.08, 'sine', 0.05, n * 2); }
  function clawTick(M) {
    var S = M.s, B = F.B, P = B.P, c = S.c, easy = B.easy, px = P.x + 5, low = lowY(S), i, u; c.t++; c.look += (clamp((px - c.x) / 40, -1, 1) - c.look) * 0.1; if (c.eye > 0) c.eye--; if (S.t % 190 === 0) c.eye = 8;
    if (S.t % BEAT === 0 && c.st !== 'over') { F.tone(S.t % (BEAT * 2) ? 196 : 131, 0.1, 'triangle', 0.05, 120); }
    if (c.st === 'aim') {
      var n = [6, 5, 4][S.g - 1] + (easy ? 2 : 0) + (S.fresh ? 2 : 0), wob = Math.sin(S.t / 7) * 9; c.open += (0.35 - c.open) * 0.1; c.x += clamp(clamp(px + wob, XL + 30, CW - 26) - c.x, -2.7, 2.7); c.y += (low - 10 - c.y) * 0.1; c.sw *= 0.94; S.joy = clamp((px - c.x) / 10, -1, 1);
      if (c.t >= 0 && c.t % BEAT === 0) { c.lamp = Math.min(5, c.t / BEAT); plink(M, c.lamp); }
      if (c.t >= n * BEAT) { c.st = 'lock'; c.t = 0; c.x0 = c.x; c.y0 = c.y; c.tx = clamp(px + (S.oct ? 48 : -48), XL + 62, CW - 60); S.fresh = 0; S.joy = 0; F.tone(1568, 0.3, 'square', 0.06, 1568); F.say(S.dadx - 8, FL - 44, ['NOW!', 'GOTCHA!', 'HA!'][S.miss % 3], '#8fe8ff', 34, 13); S.dadhop = 12; }
    } else if (c.st === 'lock') { u = Math.min(1, c.t / 18); c.x = c.x0 + (c.tx - c.x0) * u * u * (3 - 2 * u); c.y += (low - 36 - c.y) * 0.18; c.open = Math.min(1, c.open + 0.06); if (c.t >= 20) { c.st = 'down'; c.t = 0; c.y0 = c.y; F.tone(500, 0.6, 'sawtooth', 0.03, 160); } }
    else if (c.st === 'down') { var D = [40, 36, 32][S.g - 1] + (easy ? 10 : 0); u = Math.min(1, c.t / D); c.y = c.y0 + (low - c.y0) * u * u; c.open = 1; if (c.t > D - 12) catchHim(M); if (c.st === 'down' && c.t >= D) { c.st = 'shut'; c.t = 0; B.shake(1.6); F.tone(180, 0.12, 'square', 0.07, 90); } }
    else if (c.st === 'shut') { c.open = Math.max(0, 1 - c.t / 15); if (c.t < (easy ? 23 : 18)) catchHim(M); if (c.st === 'shut' && c.t > 26) { c.st = 'up'; c.t = 0; missed(M); } }
    else if (c.st === 'up') { c.y += (PARK - c.y) * 0.07; if (c.hold) { c.hold.x = c.x; c.hold.y = c.y + 26; } if (c.t > 46) { if (c.hold) { if (c.hold.k) { c.hold.x0 = c.x; F.back(M, c.hold); } c.hold = null; } c.st = 'aim'; c.t = 0; c.lamp = 0; } }
    else if (c.st === 'carry') {
      if (c.t <= 10) { u = c.t / 10; u = u * (2 - u); c.x = c.x0 + (c.px + 5 - c.x0) * u; c.y = c.y0 + (c.py0 - 14 - c.y0) * u; c.open = 1 - u * 0.88; c.sw = 0; P.x = c.px; P.y = c.py0; P.vx = P.vy = 0; P.onGround = false; P.rideM = null; P.slam = null; return; }   /* it comes to him, and shuts */
      var v = [1.5, 1.8, 2.1][S.g - 1] * (easy ? 0.8 : 1);
      if (c.t < 36) c.y += (-20 - c.y) * 0.16;
      else if (S.g === 3 && !c.turn) { c.x -= v; if (c.t === 37) { F.say(P.x + 5, P.y + 30, 'Wrong WAY, Dad!', '#ffffff', 60, 13); } if (c.x < 548) { c.turn = 1; hangUp(M, true); S.fing = Math.max(2, S.fing); B.shake(3); F.say(S.dadx - 20, FL - 44, 'Oops! THAT way!', '#8fe8ff', 60, 13); F.tone(140, 0.2, 'square', 0.08, 70); } }
      else if (c.turn && c.turn < 26) c.turn++;
      else c.x += v;
      c.open = 0.12 + (3 - S.fing) * 0.16; c.va = (c.va || 0) * 0.985 - c.sw * 0.006 + (B.input.left ? -0.0016 : 0) + (B.input.right ? 0.0016 : 0); c.sw = clamp(c.sw + c.va, -0.6, 0.6); hold(P, c); if (c.t % BEAT === 0) plink(M, c.t / BEAT);
      if (S.leg > 0) { S.leg--; swat(M, P.face || 1); }
      for (i = 0; i < S.hang.length; i++) { var q = S.hang[i]; if (!q.off && !q.fly && !q.hit && Math.abs(hx(q) - P.x - 5) < 14 && q.y > -20) { q.hit = 1; q.va = 0.16; q.w = null; S.fing--; c.va -= 0.05; F.say(P.x + 5, P.y + 30, 'BONK!', '#ff9aa8', 30, 13); F.tone(150, 0.14, 'square', 0.07, 80); B.shake(2); if (S.fing <= 0) { letGo(M, 1); return; } } }
      if (c.x >= DENT && (S.g < 3 || c.turn)) { c.x = DENT; c.st = 'over'; c.t = 0; }
    } else if (c.st === 'over') { c.va = (c.va || 0) * 0.9 - c.sw * 0.03; c.sw += c.va; c.sw *= 0.94; hold(P, c); if (c.t === 22 || c.t === 38 || c.t === 54) { F.say(c.x + (c.t - 38) * 1.6, c.y + 62, ['plip', 'plip', '...plip'][(c.t - 22) / 16], '#ffffff', 40, 12); F.tone(900 - c.t * 6, 0.1, 'triangle', 0.08, 700); } c.open = c.t < 22 ? 0.12 : c.t < 38 ? 0.4 : c.t < 54 ? 0.7 : 1; if (c.t > 70) letGo(M, 0); }
    else if (c.st === 'drop') { P.x = c.early ? P.x : DENT - 5; P.vx = 0; c.y += (PARK - c.y) * 0.05; if (c.t < 12) { P.vy = 0; P.y = c.py; P.onGround = false; } else if (!c.early && S.cush && P.y + P.h > 176) { S.cush.sq = 12; S.m = 'film'; S.ft = 0; S.y0 = P.y; } else if (P.onGround || c.t > 90) landed(M); }
    S.hang.forEach(function (q) { if (q.fly) { q.x += q.vx; q.vy += 0.25; q.y += q.vy; if (q.y > 230) q.off = 1; } else { if (q.y !== q.to) { q.vy += (q.to - q.y) * 0.05; q.vy *= 0.82; q.y += q.vy; if (Math.abs(q.to - q.y) < 0.3 && Math.abs(q.vy) < 0.1) q.y = q.to; } if (q.w != null) q.a = Math.sin(S.t / 26 + q.w) * 0.42; else { q.va = q.va * 0.97 - q.a * 0.01; q.a += q.va; } } });
  }
  function hold(P, c) { P.x = c.x + Math.sin(c.sw) * 26 - 5; P.y = c.y + Math.cos(c.sw) * 26 - 12; P.vx = 0; P.vy = 0; P.onGround = false; P.rideM = null; P.slam = null; }
  function catchHim(M) {
    var S = M.s, B = F.B, P = B.P, c = S.c, r = (B.easy ? 22 : 17) + Math.min(10, Math.max(0, S.miss - 3) * 2), ex = c.x - P.x - 5; if (P.dead) return; if (!P.onGround && Math.abs(ex) < 34 && Math.abs(P.y - c.y - 14) < 70) P.x += clamp(ex * 0.12, -1.3, 1.3);   /* (a breath of help) */
    if (Math.abs(ex) > r || P.y < c.y - (B.easy ? 26 : 16) || P.y > c.y + (B.easy ? 42 : 34)) return;   /* only between the fingers */
    M.held.forEach(function (t) { if (t.k !== 'bear') return; t.st = 'gone'; var p = M.piles.slice().sort(function (a, b) { return a.n - b.n; })[0]; p.n++; }); M.held = M.held.filter(function (t) { return t.st === 'held'; }); c.st = 'carry'; c.t = 0; c.turn = 0; c.px = P.x; c.py0 = P.y; c.x0 = c.x; c.y0 = c.y; S.fing = 3; c.sw = 0; c.va = clamp(P.vx * 0.012, -0.03, 0.03); c.lamp = 5; S.got1 = 1; F.say(c.x, c.y - 26, 'GOT HIM!', '#ffe27a', 50, 18); [392, 523, 659, 784].forEach(function (n, i) { B.AudioSys.tone(n, 0.25, { type: 'square', vol: 0.05, at: i * 0.07 }); }); B.shake(3); B.haptic(20); S.dadhop = 40; B.freeze && B.freeze(5);
  }
  function missed(M) {
    var S = M.s, B = F.B, P = B.P, c = S.c, t = M.things.find(function (t) { return t.st === 'stuck' && !t.by && !t.keep && Math.abs(t.x - c.x) < 22 && t.y > c.y - 6 && t.y < c.y + 34; }); S.miss++; S.coin--;
    if (t) { t.st = 'claw'; c.hold = t; F.say(c.x, c.y - 24, 'A BEAR!', '#8fe8ff', 40, 13); } else if (S.miss === 2 && S.g === 1) { c.hold = { duck: 1 }; F.soon(24); }
    F.say(S.dadx - 10, FL - 44, ['ARGH!', 'SO close!', 'Oh, come ON!', 'NO!'][S.miss % 4], '#ffb0a0', 46, 13); F.tone(300, 0.4, 'sawtooth', 0.04, 140);
    if (P.y > lowY(S) + 44 && !S.l14) { S.l14 = 1; F.soon(14); } else if (S.miss >= 2 && !S.l15) { S.l15 = 1; F.soon(15); } else if (S.miss % 4 === 0) F.cue(P.y > lowY(S) + 70 ? 14 : 15, true);
    if (S.coin === 1) { S.last = 90; if (S.g === 3 && !S.l19) { S.l19 = 1; F.soon(19); } F.tone(880, 0.12, 'square', 0.05); F.tone(660, 0.2, 'square', 0.05); }
    if (S.coin <= 0) { S.coin = 3; F.say(S.dadx - 20, FL - 60, 'Hang on! Quarter!', '#fff6d8', 60, 12); S.c.t = 0;
      if (!B.easy) { var up = M.things.filter(function (t) { return t.st === 'stuck' && t.k === 'bear' && P.rideM !== t.pad && M.onT !== t; }).sort(function (a, b) { return a.y - b.y; }).slice(0, 2); S.tilt = 34; S.tilted = 60; B.shake(5); B.haptic(24); F.tone(90, 0.5, 'sawtooth', 0.07, 60); up.forEach(function (t) { F.say(t.x, t.y - 14, 'whoops', '#ffffff', 34, 12); F.back(M, t); }); } }
  }
  function letGo(M, early) { var S = M.s, B = F.B, P = B.P, c = S.c; if (!early) M.things.forEach(function (t) { if (t.st === 'stuck' && !t.keep && Math.abs(t.x - DENT) < 32) F.back(M, t); });   /* (no bear in the way of his fall) */
    c.st = 'drop'; c.t = 0; c.early = early; c.py = P.y; c.open = 1; P.vy = 0; P.vx = 0; F.say(P.x + 5, P.y - 14, early ? '!!!' : '...oh.', '#ffffff', 40, 14); F.tone(880, 0.7, 'sine', 0.07, 220); }
  function landed(M) {
    var S = M.s, B = F.B, P = B.P, c = S.c; B.shake(5); B.dust(P.x + 5, P.y + P.h, 18, 'rgba(255,240,220,.95)'); F.say(P.x + 5, P.y - 18, c.early ? 'oof!' : 'DOOF!', '#ffe27a', 40, 18); F.tone(110, 0.3, 'square', 0.1, 50); B.haptic(26); P.vy = -3; c.st = 'aim'; c.t = -50; c.lamp = 0; hangUp(M); M.stats.kicks += 0;
    if (c.early) { return; }
    S.falls++; if (S.g < 3) { S.g++; S.miss = 0; S.coin = 3; S.tilt = 40; S.fresh = 1; c.t = -120; M.things.forEach(function (t) { if (t.st === 'stuck' && !t.keep) F.back(M, t); }); hangUp(M); F.soon(S.g === 2 ? 16 : 17); if (S.g === 2) S.tb = { t: 0, a: 0, x: NECK, y: TBY + TBL, hit: 0, wrap: 0, z: 0 }; if (S.g === 3) { M.cap = 6; F.soon(3, 18); S.dent.off = false; S.cap3 = 60; S.oct = { y: -110, vy: 0, sq: 0, t: 0 }; } } else { F.cue(18, true); }
  }
  /* the third go: somebody has the giraffe's left side, and won't let go of it */
  function octTick(M) { var S = M.s, q = S.oct, B = F.B; if (!q) return; q.t++; if (q.sq > 0) q.sq--; if (!q.on) { q.vy += 0.3; q.y += q.vy; if (q.y >= 74) { q.y = 74; q.on = 1; q.sq = 16; B.shake(4); B.dust(NECK - 20, 90, 12, 'rgba(230,200,255,.9)'); F.say(NECK - 40, 34, 'HUG!', '#e0b0ff', 50, 17); F.tone(220, 0.25, 'triangle', 0.1, 520); if (S.tb && !S.tb.wrap) wrap(M, 1); } } }
  /* the floor runs, balls hop across it, and in the third go one of them has a cushion in it */
  function floorTick(M) {
    var S = M.s, B = F.B, P = B.P, sp = S.g === 1 ? 0 : (S.g === 2 ? -0.7 : Math.sin(S.t / 150) > 0 ? -0.9 : 0.9) * (B.easy ? 0.6 : 1); S.belt += (sp - S.belt) * 0.04; S.bx = (S.bx || 0) + S.belt;
    if (!S.b && S.g > 1) { S.b = { x0: XL, x1: CW, y: FL, spd: 0 }; B.L.tw.belts.push(S.b); } if (S.b) S.b.spd = Math.abs(S.belt) < 0.08 ? 0 : S.belt;
    M.piles.forEach(function (p) { p.x += S.belt; if (p.x < XL + 24) p.x = CW - 60; if (p.x > CW - 60) p.x = XL + 24; });
    /* never without a bear: what sticks somewhere useless comes back to him, and after that there's one more on the heap */
    if (M.held.length || S.c.st === 'carry') S.dry = 0; else S.dry = (S.dry || 0) + 1; if (S.dry > 80 && P.onGround) { var far = M.things.filter(function (t) { return t.st === 'stuck' && !t.keep && P.rideM !== t.pad && Math.abs(t.x - NECK) > 24; }); if (!far.length) { var st = M.things.filter(function (t) { return t.st === 'stuck' && !t.keep; }); far = st.filter(function (t) { return P.rideM !== t.pad && st.some(function (q) { return q !== t && Math.abs(q.x - t.x) < 10 && Math.abs(q.y - t.y) < 24 && (q.t < t.t || P.rideM === q.pad); }); }).slice(0, 1); }   /* (two in the same place: one is enough) */
      if (far.length) far.forEach(function (t) { F.back(M, t); }); else if (P.y > 150 && !M.piles.some(function (p) { return p.n > 0; })) { M.piles[1].n = 1; M.cap = Math.min(7, M.cap + 1); F.say(M.piles[1].x, FL - 30, 'POP!', '#ffe27a', 30, 13); } S.dry = 0; }
    tbTick(M); octTick(M); if (S.last > 0) S.last--; if (S.tilted > 0) S.tilted--; if (S.dizzy > 0) S.dizzy--;
    if (S.g === 3 && !S.cush && F.owned(M) >= M.cap && M.things.some(function (t) { return t.k === 'cushion' && t.st === 'drop'; })) M.cap = Math.min(9, F.owned(M) + 1);   /* there's always room for the cushion */
    if (S.cap3 > 0 && --S.cap3 === 0) { S.caps.push({ x: 600, y: -60, vx: 0.4, vy: 0, c: 3, cu: 1 }); }
    if (S.g > 1 && S.t % (BEAT * (S.g === 2 ? 5 : 6)) === 0 && S.caps.length < 3 && S.c.st !== 'over' && S.c.st !== 'drop') { S.caps.push({ x: CW - 16, y: 76, vx: -(S.g === 2 ? 1.5 : 2), vy: -1, c: S.t % 5 }); F.tone(700, 0.08, 'triangle', 0.04, 500); }
    S.caps.forEach(function (q) { q.vy = Math.min(5, q.vy + 0.2); q.x += q.vx; q.y += q.vy; if (q.y > FL - 10) { q.y = FL - 10; q.vy = -3.9; q.sq = 6; B.dust(q.x, FL, 2, 'rgba(255,240,220,.7)'); F.tone(240, 0.05, 'triangle', 0.04, 330); if (q.cu) { q.dead = 1; F.drop(M, 'cushion', q.x, FL - 30, 0); F.say(q.x, FL - 40, 'POP!', '#ffe27a', 30, 16); B.dust(q.x, FL - 10, 14, 'rgba(255,240,200,.95)'); } } if (q.sq > 0) q.sq--; if (q.x < XL + 8) { q.dead = 1; B.dust(q.x, q.y, 5, 'rgba(255,240,220,.8)'); }
      if (!q.dead && !(q.hit > 0) && S.c.st !== 'carry' && S.c.st !== 'over' && Math.abs(q.x - P.x - 5) < 13 && Math.abs(q.y - P.y - 9) < 17) { q.hit = 40; P.vx = -3.2; P.vy = -3; P.onGround = false; F.say(P.x + 5, P.y - 12, 'BOINK!', '#ff9aa8', 26, 12); F.tone(200, 0.12, 'square', 0.06, 120); B.shake(1.5); q.vx = Math.abs(q.vx) * 0.6; setTimeoutless(q); } if (q.hit > 0) q.hit--; });
    S.caps = S.caps.filter(function (q) { return !q.dead; });
    if (M.things.length && S.cush && S.cush.st !== 'stuck') S.cush = null;
  }
  function setTimeoutless(q) { q.vx = -Math.abs(q.vx) * 1.4; }

  /* ---- THE END ---- */
  function lid(open) { var B = F.B; for (var k = 51; k < 53; k++) B.L.g[(7 + (B.L.up | 0)) * B.L.w + k] = open ? 0 : 1; }
  function film(M) {
    var S = M.s, B = F.B, P = B.P, t = ++S.ft, u, dad = M.fam.find(function (f) { return f.who === 'dad'; }), mouth = 832; P.vx = 0; P.vy = 0; P.onGround = false; P.rideM = null; P.slam = null; B.input.jumpBuf = 0; S.c.y += (PARK - S.c.y) * 0.05; S.c.open += (0.2 - S.c.open) * 0.05; if (S.b) S.b.spd = 0; S.belt *= 0.95; S.caps.forEach(function (q) { q.dead = 1; B.dust(q.x, q.y, 6, 'rgba(255,240,200,.9)'); }); S.caps = [];
    if (t === 1) { lid(1); S.camY = -46; F.say(DENT - 20, 150, 'BOIOIOING!', '#ffe27a', 70, 26); B.SFX.spring && B.SFX.spring(); B.shake(4); B.haptic(30); B.freeze && B.freeze(7); F.cue(-1); }
    if (t <= 62) { u = t / 62; P.x = DENT - 5 + (mouth - DENT) * Math.min(1, u * 1.25); P.y = u < 0.55 ? 172 - 215 * Math.sin(u / 0.55 * 1.57) : -43 + 217 * Math.pow((u - 0.55) / 0.45, 2); P.face = 1; if (t % 3 === 0) B.part && B.part(P.x + 5, P.y + 14, { vx: 0, vy: 0.4, life: 24, size: 2, color: ['#ffe27a', '#ff8aa8', '#8fe8ff'][t % 3], glow: true }); if (t === 34) F.say(P.x, P.y - 20, 'whoa...', '#ffffff', 34, 13); }
    else if (!S.up1) { P.x = mouth - 5; P.y = FL - 18; }
    if (t === 62) { B.shake(5); S.win = 1; S.won = t; B.dust(mouth, FL, 14, 'rgba(255,240,200,.95)'); B.confetti(true); B.SFX.win(); F.cue(20, true); S.camY = -10; }
    if (S.won && !S.see) { dad.hop = Math.abs(Math.sin(t / 7)) * 13; if (t % 34 === 0) B.confetti(true); if (t > S.won + 60 && !B.line() || t > S.won + 260) { S.see = t; dad.hop = 0; dad.vy = 0; } }
    if (S.see) { var k = t - S.see; if (k === 40) { dad.tx = 54.7 * T; dad.end = -1; } P.face = 1;
      if (k === 84) { S.still = 'hands'; S.stT = 0; [262, 330, 392, 523].forEach(function (n, i) { B.AudioSys.tone(n, 2.6, { type: 'sine', vol: 0.05, at: i * 0.35 }); }); } if (S.still === 'hands') S.stT++; if (S.still === 'hands' && S.stT > 210) { S.still = null; S.up1 = t; S.pan = 0; }
    }
    if (S.up1) { var q = t - S.up1; if (q === 24) { F.say(mouth, 120, 'WHOOOOSH!', '#bff0ff', 60, 20); B.AudioSys.noise(1.1, { filter: 'bandpass', freq: 900, vol: 0.2 }); F.tone(200, 1, 'sine', 0.09, 1400); B.shake(4); } S.wind = q > 10 && q < 90; if (q > 24) { P.y = FL - 18 - Math.pow(q - 24, 2) * 0.35; if (P.y < -190) P.y = -400; }
      if (q > 60) S.pan = Math.min(150, (q - 60) * 1.7);
      if (q === 106 || q === 138 || q === 170) { var n = (q - 74) / 32; F.say(57.4 * T, FL - 34, ['One...', 'Two...', 'Three...'][n - 1], '#ffffff', 34, 14); F.tone([392, 392, 523][n - 1], 0.2, 'triangle', 0.08, 392); }
      if (q === 198) { F.cue(21, true); S.same = 0; F.tone(880, 0.12, 'square', 0.05); F.tone(1175, 0.2, 'square', 0.05); }
      if (S.same != null) { S.same++; var v = Math.min(1, S.same / 40), Z = M.same; if (S.same <= 40) { Z.x = 59.3 * T + (mouth - 59.3 * T) * v; Z.f = FL - Math.sin(v * 3.14) * 190 * (1 - v * 0.1) - v * 40 * (1 - v); Z.g = 0; Z.t++; Z.face = -1; } else { if (S.same === 46) { F.say(mouth, 110, 'WHOOSH!', '#bff0ff', 50, 18); B.AudioSys.noise(0.8, { filter: 'bandpass', freq: 1100, vol: 0.18 }); F.tone(300, 0.8, 'sine', 0.08, 1700); } S.wind = S.same < 100; if (S.same > 46) Z.f = FL - Math.pow(S.same - 46, 2) * 0.4; if (Z.f < -190) Z.hide = true; }
        if (S.same === 66) F.cue(22, true);
        /* and up the pipe: he isn't alone in it. Mom's line is said over it */
        if (S.same > 186 && !S.mom) { S.mom = t; S.still = 'pipe'; S.stT = 0; B.AudioSys.noise(3.4, { filter: 'bandpass', freq: 700, vol: 0.13 }); }
        if (S.still === 'pipe') { S.stT++; if (!S.said23 && S.stT > 40 && !B.line()) { S.said23 = S.stT; F.cue(23, true); } if (S.stT === 96) { F.tone(988, 0.1, 'square', 0.05); F.tone(1319, 0.2, 'square', 0.05); } if (S.stT % 27 === 0) F.tone([392, 440, 494, 523, 587, 659, 784, 880][Math.min(7, S.stT / 27 | 0)], 0.3, 'triangle', 0.06); if (!S.end && (S.said23 && S.stT > S.said23 + 60 && S.stT > 200 && !B.line() || S.stT > 560)) { S.end = t; F.tone(523, 1.2, 'triangle', 0.08, 1047); F.tone(659, 1.2, 'triangle', 0.06, 1319); } }
        if (S.end && t > S.end + 60) { P.x = 80 * T; P.y = -400; } }
    }
  }

  /* ---- PICTURES ---- */
  function tile(M, t, tx, ty, sx, sy) {
    var g = F.B.ctx, S = M.s; if (tx < 30 || tx > 54) return false;
    if (ty >= 12 && tx > 53) return false; if (ty >= 12) { var d = ty - 12; if (d === 0) { R(g, '#3c4668', sx, sy, T, T); R(g, '#8a98c0', sx, sy, T, 2); R(g, '#1f2644', sx, sy + 9, T, 7); if (tx < 50) { var q = (((tx * T + Math.round(S.bx || 0)) % 12) + 12) % 12; for (var i = -q; i < T; i += 12) for (var j = 0; j < 5; j++) if (i + j >= 0 && i + j < T) R(g, '#5a6894', sx + i + j, sy + 2 + j, 3, 1); } R(g, '#e8b43c', sx, sy + 8, T, 1); } else { R(g, d % 6 === 1 ? '#d23a54' : '#b02a48', sx, sy, T, T); if (d === 1) { R(g, '#ff7a8a', sx, sy, T, 2); var on = (Math.floor(F.B.frame / 9) + tx) % 3 === 0; F.disc(g, on ? '#ffffff' : ['#ffe27a', '#8fe8ff', '#ff9ac0'][((tx % 3) + 3) % 3], sx + 8, sy + 9, 2.4); } if (tx === 30) R(g, '#ff7a8a', sx, sy, 2, T); if (d === 2) R(g, '#8a1c3a', sx, sy, T, 2); } return true; }
    if (tx === 51 || tx === 52) { if (ty === 7) { R(g, O, sx, sy, T, 8); R(g, '#ffe27a', sx, sy + 1, T, 5); for (var z = tx === 51 ? 0 : 4; z < T; z += 8) R(g, '#c8344c', sx + z, sy + 1, 4, 5); } return true; }
    /* glass */
    R(g, 'rgba(190,236,255,.34)', sx + 3, sy, 10, T); R(g, 'rgba(255,255,255,.75)', sx + (tx === 50 ? 12 : 3), sy, 1, T); R(g, 'rgba(255,255,255,.35)', sx + 7, sy, 2, T); R(g, 'rgba(40,70,120,.6)', sx + (tx === 50 ? 3 : 12), sy, 1, T); if (ty === 7 && tx === 50) { R(g, O, sx, sy - 1, T, 6); R(g, '#d8dce8', sx + 1, sy, T - 2, 4); R(g, '#ffffff', sx + 1, sy, T - 2, 1); }
    return true;
  }
  function plushHeap(g, x, y, n, k) { for (var i = 0; i < n; i++) { var z = 18 + hash(i, k) % 12; g.drawImage(F.item(['teddy', 'robot', 'ball', 'teddy', 'hat', 'car', 'teddy', 'sock'][hash(i, k + 3) % 8], hash(i, k), true), x + (i * 23) % 330, y - z + hash(i, k + 5) % 8, z, z); } }
  var bgPic = function () { return F.pic('clawbg', 352, 300, function (g) {
    var i, k = g.createLinearGradient(0, 0, 0, 300); k.addColorStop(0, '#16345c'); k.addColorStop(0.55, '#2a6a90'); k.addColorStop(1, '#58a8b8'); g.fillStyle = k; g.fillRect(0, 0, 352, 300);
    for (i = 0; i < 11; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,30,.07)'; g.fillRect(i * 32, 0, 32, 300); } for (i = 0; i < 40; i++) F.disc(g, ['rgba(255,226,122,.5)', 'rgba(143,232,255,.5)', 'rgba(255,154,192,.5)'][i % 3], 10 + (i * 37) % 340, 14 + (i % 5) * 9, 1.5);
    plushHeap(g, 0, 262, 15, 3); g.fillStyle = 'rgba(42,106,144,.62)'; g.fillRect(0, 190, 352, 110); plushHeap(g, 8, 272, 14, 9); g.fillStyle = 'rgba(42,106,144,.38)'; g.fillRect(0, 200, 352, 100);
  }, true); };
  function giraffe(g, x, S) {
    var lx = S.c.st === 'carry' && S.c.x < NECK + 60 ? -8 : Math.round(Math.sin(S.t / 40) * 2), im = F.pic('giraffe', 96, 178, function (g) { var a = '#f0b840', b = '#ffdc80', d = '#b87c24', s = '#a4602c', i; R(g, d, 22, 124, 12, 54); R(g, a, 22, 124, 8, 54); R(g, d, 62, 124, 12, 54); R(g, a, 62, 124, 8, 54); R(g, '#7a4424', 22, 171, 12, 7); R(g, '#7a4424', 62, 171, 12, 7); F.oval(g, d, 48, 118, 34, 20); F.oval(g, a, 47, 115, 32, 18); F.oval(g, b, 40, 106, 18, 6); R(g, d, 40, 0, 16, 110); R(g, a, 40, 0, 13, 112); R(g, b, 41, 0, 3, 104); for (i = 0; i < 8; i++) { R(g, s, 45 + (i % 2) * 4, 6 + i * 13, 6, 6); } for (i = 0; i < 7; i++) F.oval(g, s, 24 + i * 8, 112 + (i % 3) * 6, 3, 3); F.poly(g, s, [[80, 108], [90, 124], [86, 126], [78, 114]]); });
    g.drawImage(im, x - 49, 14); R(g, O, x - 9, -24, 18, 42); R(g, '#b87c24', x + 5, -24, 3, 42); R(g, '#f0b840', x - 8, -24, 13, 42); R(g, '#ffdc80', x - 7, -24, 3, 42); R(g, '#a4602c', x - 3, -14, 6, 6); R(g, '#a4602c', x + 1, 2, 5, 6);
    var hd = F.pic('giraffehead', 40, 34, function (g) { R(g, '#b87c24', 9, 0, 3, 9); R(g, '#b87c24', 19, 0, 3, 9); F.disc(g, '#7a4424', 10, 2, 2.4); F.disc(g, '#7a4424', 20, 2, 2.4); F.oval(g, '#f0b840', 4, 12, 4, 2); F.oval(g, '#f0b840', 16, 17, 11, 9); F.oval(g, '#ffe8b0', 28, 22, 10, 8); F.oval(g, '#ffdc80', 13, 12, 6, 3); F.disc(g, '#ffffff', 18, 14, 3.6); R(g, O, 18, 12, 3, 4); R(g, '#a4602c', 33, 18, 2, 2); R(g, '#a4602c', 26, 27, 9, 1); }); g.drawImage(hd, x - 16 + lx, -54);
  }
  /* Dad, with his nose nearly on the glass */
  function dadFace(M, g, x, y) {
    var S = M.s, c = S.c, st = c.st, big = st === 'carry' || S.m === 'film', sad = st === 'up' || st === 'drop' || st === 'over' && c.t > 40, X = Math.round(x), Y = Math.round(y);
    var im = F.pic('dadface' + (big ? 1 : sad ? 2 : 0), 150, 140, function (g) {
      var cx = 75, sk = '#e4ac84', hi = '#f6caa4', dk = '#c08460', b = big ? -4 : sad ? 1 : -1;
      /* shoulders, work jacket with its silver stripes */
      F.poly(g, '#27324e', [[8, 140], [14, 104], [40, 88], [110, 88], [136, 104], [142, 140]]); F.poly(g, '#3c4c70', [[8, 140], [14, 104], [40, 88], [52, 88], [26, 108], [20, 140]]); R(g, '#d8dce8', 38, 92, 6, 48); R(g, '#d8dce8', 106, 92, 6, 48); R(g, '#d8dce8', 12, 122, 126, 6); R(g, dk, 60, 80, 30, 14);
      F.oval(g, '#9aa0ac', cx - 32, 46, 6, 13); F.oval(g, '#9aa0ac', cx + 32, 46, 6, 13); F.oval(g, sk, cx, 50, 31, 34); F.oval(g, hi, cx - 8, 46, 19, 22); F.oval(g, dk, cx - 34, 52, 4, 7); F.oval(g, dk, cx + 34, 52, 4, 7);
      F.oval(g, '#5a6678', cx, 23, 34, 19); F.oval(g, '#7a889c', cx - 8, 15, 19, 8); R(g, '#46505f', cx - 41, 28, 82, 8); R(g, '#7a889c', cx - 41, 28, 82, 2);
      F.oval(g, '#ffffff', cx - 13, 49, 8, big ? 9 : 7); F.oval(g, '#ffffff', cx + 13, 49, 8, big ? 9 : 7); F.oval(g, '#7c726c', cx - 13, 39 + b, 9, 2); F.oval(g, '#7c726c', cx + 13, 39 + b + (sad || big ? 0 : 1), 9, 2); if (sad) { R(g, sk, cx - 23, 41, 20, 4); R(g, sk, cx + 3, 41, 20, 4); }
      F.oval(g, '#d08c68', cx, 60, 6, 5); F.oval(g, hi, cx - 2, 58, 3, 2); F.oval(g, '#f0a890', cx - 24, 62, 5, 3); F.oval(g, '#f0a890', cx + 24, 62, 5, 3);
      if (big) { F.oval(g, '#6a2430', cx, 76, 15, 8); R(g, '#ffffff', cx - 10, 70, 20, 4); F.oval(g, '#ec8494', cx, 81, 8, 3); } else if (sad) F.oval(g, '#8a3c3c', cx, 78, 8, 3); else { F.oval(g, '#8a3c3c', cx, 75, 11, 4); F.oval(g, '#f08c98', cx + 9, 78, 5, 4); }
      F.oval(g, '#5a4030', cx - 10, 68, 13, 5); F.oval(g, '#5a4030', cx + 10, 68, 13, 5); F.oval(g, '#7a5a42', cx - 14, 66, 7, 2); });
    g.save(); g.globalAlpha = 0.62; g.drawImage(im, X - 76, Y - 50); R(g, '#27324e', X - 67, Y + 91, 134, 60); R(g, '#3c4c70', X - 67, Y + 91, 12, 60); R(g, '#d8dce8', X - 37, Y + 91, 6, 60); R(g, '#d8dce8', X + 31, Y + 91, 6, 60);  var lx = clamp((c.x - 720) / 26, -4, 4), ly = clamp((c.y - 40) / 26, -3, 3); for (var i = 0; i < 2; i++) { F.disc(g, O, X - 13 + i * 26 + lx, Y + ly, 3); R(g, '#ffffff', X - 14 + i * 26 + lx, Y + ly - 1, 1, 1); } g.restore();
  }
  function clawDraw(M, g, ox) {
    var S = M.s, c = S.c, x = Math.round(c.x - ox), y = Math.round(c.y), i, on;
    /* the rail and the cart */
    R(g, O, X0 - ox, RAIL - 1, 384, 8); R(g, '#8a98b8', X0 - ox, RAIL, 384, 6); R(g, '#e8eefa', X0 - ox, RAIL, 384, 1); R(g, O, x - 19, RAIL - 5, 38, 17); R(g, '#c8344c', x - 18, RAIL - 4, 36, 15); R(g, '#ff7a86', x - 18, RAIL - 4, 36, 2); for (i = 0; i < 5; i++) { on = i < c.lamp && c.st === 'aim' || c.st === 'lock' || c.st === 'carry' && (S.t >> 2) % 5 === i; F.disc(g, O, x - 12 + i * 6, RAIL + 4, 3); F.disc(g, on ? '#fff6c0' : '#7a2038', x - 12 + i * 6, RAIL + 4, 2); if (on) F.B.glowDisc(x - 12 + i * 6, RAIL + 4, 8, '#ffe27a', 0.6); }
    g.save(); g.translate(x, RAIL + 12); var len = y - RAIL - 30, sw = c.sw * 26 / Math.max(40, len + 40); 
    for (i = 0; i < len; i += 3) { R(g, i % 6 ? '#6a7490' : '#dfe6f4', -1 + Math.round(Math.sin(i * sw / 26) * 0), i, 3, 3); } g.translate(0, len); g.rotate(-c.sw);
    /* chrome, two sleepy lamps for eyes, three fingers */
    var o = c.open, L = 22, f = function (d) { var a = (0.32 + o * 0.62) * d, kx = Math.sin(a) * L, ky = Math.cos(a) * L + 14, tx = kx - d * (8 - o * 3), ty = ky + 13; F.line(g, O, d * 9 - 3, 11, kx - 3, ky - 1, 7); F.line(g, O, kx - 3, ky - 1, tx - 2, ty - 1, 6); F.line(g, '#aab6d0', d * 9 - 2, 12, kx - 2, ky, 5); F.line(g, '#aab6d0', kx - 2, ky, tx - 1, ty, 4); F.line(g, '#ffffff', d * 9 - 2, 12, kx - 2, ky, 1); F.line(g, '#ffffff', kx - 2, ky, tx - 1, ty, 1); F.disc(g, '#5c6888', kx, ky + 1, 2); };
    F.line(g, O, -3, 12, -3, 30 - o * 5, 7); F.line(g, '#8894b4', -2, 12, -2, 29 - o * 5, 5); f(-1); f(1); g.drawImage(hubPic(), -23, -14);
    var sad = c.st === 'up', wide = c.st === 'down' || c.st === 'shut' || c.st === 'carry'; for (i = -1; i < 2; i += 2) { F.disc(g, O, i * 9, 0, 6.6); F.disc(g, wide ? '#ffffff' : '#fff2b0', i * 9, 0, 5.4); R(g, O, Math.round(i * 9 + c.look * 2.4) - 1, 0, 3, 4); R(g, '#ffffff', Math.round(i * 9 + c.look * 2.4) - 1, 0, 1, 1); if (c.eye > 0) { F.disc(g, '#9aa6c4', i * 9, 0, 5.4); R(g, O, i * 9 - 5, 1, 10, 1); } else if (!wide) { g.save(); g.beginPath(); g.rect(i * 9 - 6, -6, 13, sad ? 8 : 5); g.clip(); F.disc(g, '#9aa6c4', i * 9, 0, 5.4); g.restore(); R(g, O, i * 9 - 5, sad ? 2 : -1, 11, 1); } } if (wide) F.B.glowDisc(0, 0, 26, 'rgba(255,246,190,.8)', 0.35);
    g.restore();
    if (c.hold) { if (c.hold.duck) duck(g, x, y + 28); else g.drawImage(bearPic(c.hold.c | 0, 0), x - 16, y + 18); }
  }
  var hubPic = function () { return F.pic('clawhub', 44, 28, function (g) { var i, cs = ['#5c6888', '#8894b4', '#c4cee4', '#f4f8ff', '#e0e8f6', '#c0cae0', '#a4b0cc', '#8894b4', '#707ca0', '#5c6888']; for (i = 0; i < 28; i++) { var w = i < 8 ? 12 + Math.sqrt(i / 8) * 10 : i > 22 ? 22 - (i - 22) * 1.4 : 22; R(g, cs[Math.min(9, Math.floor(i / 2.8))], 22 - w, i, w * 2, 1); } R(g, '#ffffff', 8, 4, 10, 2); R(g, '#c8344c', 0, 21, 44, 4); R(g, '#ff7a86', 0, 21, 44, 1); for (i = 0; i < 7; i++) R(g, '#ffe27a', 3 + i * 6, 22, 2, 2); R(g, '#8894b4', 18, 0, 8, 2); }); };
  function duck(g, x, y) { g.drawImage(F.pic('duck', 18, 16, function (g) { F.oval(g, '#ffd23a', 8, 11, 8, 5); F.disc(g, '#ffd23a', 11, 5, 4.5); F.oval(g, '#ffee90', 6, 9, 4, 2); R(g, '#ff8a2a', 15, 5, 3, 3); R(g, O, 12, 3, 2, 2); }), x - 10, y - 8); }
  function capsule(g, q, x, y) { var c = F.HUES[q.c % 7]; F.disc(g, O, x, y, 11); F.disc(g, c[0], x, y, 10); g.save(); g.beginPath(); g.rect(x - 11, y - 11, 22, 11); g.clip(); F.disc(g, 'rgba(230,248,255,.92)', x, y, 10); g.drawImage(F.item(q.cu ? 'hat' : F.INAMES[(q.c * 3 + 1) % F.INAMES.length], q.c, true), x - 6, y - 9, 12, 12); g.restore(); R(g, O, x - 10, y - 1, 20, 2); R(g, '#ffffff', x - 5, y - 8, 3, 2); }
  function lamps(g, x0, x1, y, k) { for (var x = x0, i = 0; x < x1; x += 11, i++) { var on = (Math.floor(F.B.frame / (k ? 4 : 9)) + i) % 3 === 0; F.disc(g, O, x, y, 3); F.disc(g, on ? '#ffffff' : ['#ff6f8f', '#ffe27a', '#8fe8ff'][i % 3], x, y, 2); if (on) F.B.glowDisc(x, y, 9, '#fff2b0', 0.5); } }
  function back(M, g, ox) {
    var S = M.s, B = F.B, x = X0 - ox, i; if (F.seen(X0 - 20, 460)) {
      /* the whole machine: a red case with a golden roof */
      R(g, O, x - 3, -126, 392, 320); R(g, '#c8344c', x - 2, -125, 390, 318); R(g, '#ffd84a', x - 8, -124, 402, 36); R(g, '#fff6c0', x - 8, -124, 402, 3); R(g, '#b87820', x - 8, -91, 402, 3); F.text(g, S.win ? 'WINNER!  WINNER!' : 'ONLY WHAT\'S LOST GOES UP', x + 192, -105, S.win && (S.t >> 3) % 2 || S.rule > 0 && (S.t >> 4) % 2 ? '#ff4a6a' : '#96283a', 20, false); lamps(g, x + 2, x + 388, -88, S.win);
      g.drawImage(bgPic(), x + 8, -84); g.drawImage(bgPic(), 0, 0, 26, 276, x + 360, -84, 14, 276);
      /* somebody very keen is looking in */
      if (S.m !== 'walk' && S.m !== 'talk' && S.m !== 'go' && !S.see && !(S.neon > 0.25)) dadFace(M, g, x + 266 + clamp((S.c.x - 650) * 0.1, -20, 20), 72 + Math.round(Math.sin(S.t / 16) * 1.5) + (S.dadhop > 0 ? -Math.abs(Math.sin(S.dadhop / 5)) * 5 : 0));
      /* the rule, in neon on the glass. It goes out when a go starts, and comes on again when somebody's won */
      S.neon = (S.neon == null ? 1 : S.neon) + ((S.m === 'walk' || S.m === 'talk' || S.m === 'go' ? 1 : 0) - (S.neon == null ? 1 : S.neon)) * 0.1; if (S.neon > 0.05) { var nb = S.rule > 0 && (S.t >> 3) % 2; g.save(); g.globalAlpha = S.neon * (S.neon < 0.9 && (S.t >> 1) % 2 ? 0.3 : 1); B.glowDisc(x + 252, 74, 74, nb ? '#ffe27a' : '#ff8ab0', 0.45); F.text(g, 'ONLY WHAT\'S', x + 252, 62, nb ? '#ffffff' : '#ffe27a', 18); F.text(g, 'LOST GOES UP', x + 252, 84, nb ? '#ffffff' : '#ffe27a', 18); g.restore(); }
      /* how far the string goes */
      if (S.m === 'play' && S.c.st !== 'carry' && S.c.st !== 'over') { var yl = lowY(S) + 40; for (i = 0; i < 300; i += 10) R(g, 'rgba(255,255,255,.4)', x + 20 + i, yl, 5, 1); F.text(g, 'STRING ENDS HERE', x + 66, yl - 6, '#cfeaf4', 9); }
      /* bulbs up both sides: they go with the beat, and faster every go */
      for (i = 0; i < 12; i++) { var sp = [BEAT, 14, 7][S.g - 1], on = S.m === 'play' && (Math.floor(S.t / sp) + i) % 3 === 0 || S.win && (S.t >> 2) % 2, ly = -70 + i * 22, lc = S.g === 3 ? '#ff5a6e' : ['#ffe27a', '#8fe8ff'][i % 2]; [x + 13, x + 316].forEach(function (lx) { if (lx > x + 300 && ly > 96) return; F.disc(g, O, lx, ly, 3.4); F.disc(g, on ? '#ffffff' : lc, lx, ly, 2.4); if (on) B.glowDisc(lx, ly, S.g === 3 ? 20 : 12, lc, 0.55); }); }
      if (S.tb && S.tb.wrap && S.tb.z < 0) tbDraw(g, S, ox); giraffe(g, NECK - ox, S); if (S.tb && S.tb.wrap) { if (S.tb.wrap > 60) { F.line(g, '#f4ecdc', NECK - ox - 9, 2, NECK - ox + 8, 5, 2); F.line(g, '#f4ecdc', NECK - ox - 9, 8, NECK - ox + 8, 11, 2); } if (S.tb.z >= 0) tbDraw(g, S, ox); }
      /* where it always lets him go */
  if (S.falls > 0) { var dx = DENT - ox; F.oval(g, '#10162c', dx, FL + 4, 12, 2); if (S.falls > 1) { R(g, '#10162c', dx - 6, FL - 1, 12, 5); R(g, '#10162c', dx - 13, FL, 26, 3); for (i = 0; i < 6; i++) F.line(g, '#10162c', dx, FL + 2, dx - 22 + i * 7, FL + 7 + (i % 2) * 4, 1); } if (S.g === 3 && !S.cush && S.falls > 2) { var bl = Math.sin(S.t / 7) * 0.25 + 0.55; g.globalAlpha = bl; R(g, '#ffe27a', dx - 13, FL - 11, 26, 1); R(g, '#ffe27a', dx - 13, FL - 2, 26, 1); R(g, '#ffe27a', dx - 13, FL - 11, 1, 10); R(g, '#ffe27a', dx + 12, FL - 11, 1, 10); g.globalAlpha = 1; if (M.held.some(function (t) { return t.k === 'cushion'; })) F.keyTag(g, dx - 6, FL - 32, 'HERE'); } }
      /* the pipe up, over the chute */
      R(g, O, x + 333, -84, 40, 26); R(g, '#e0a040', x + 334, -84, 38, 24); R(g, '#fff2c0', x + 337, -84, 4, 24); R(g, '#7c481c', x + 366, -84, 5, 24); R(g, '#8a5420', x + 332, -64, 42, 6); R(g, '#e8b050', x + 332, -64, 42, 2); F.text(g, 'UP', x + 353, -74, '#5a2c1a', 11, false); F.text(g, S.win ? 'WON!' : 'PRIZES', x + 352, 132, '#ffe27a', 9); 
    }
    /* the desk outside where Dad stands */
    if (S.m !== 'walk' && S.m !== 'talk' && S.m !== 'go') { var qx = 54.15 * T - ox; R(g, O, qx - 1, FL - 17, 16, 18); R(g, '#c8344c', qx, FL - 16, 14, 16); R(g, '#ffd84a', qx, FL - 16, 14, 3); F.line(g, O, qx + 6, FL - 17, qx + 6 + S.joy * 4, FL - 25, 2); F.disc(g, '#ff4a6a', qx + 7 + S.joy * 4, FL - 26, 3); for (i = 0; i < 3; i++) F.disc(g, i < S.coin ? S.coin === 1 && (S.t >> 3) % 2 ? '#ffffff' : '#ffe27a' : '#5a1830', qx + 3 + i * 4, FL - 7, 1.6); var dd = M.fam.find(function (f) { return f.who === 'dad'; }); if (S.dadhop > 0 && !S.win) dd.hop = Math.abs(Math.sin(S.dadhop / 5)) * 5; else if (S.m === 'play') dd.hop = 0; }
  }
  function mid(M, g, ox) {
    var S = M.s, B = F.B; if (F.seen(X0, 384)) {
      var c = S.c, x = Math.round(c.x - ox), lock = c.st === 'lock' || c.st === 'down' || c.st === 'shut';
      /* its shadow says where it'll grab */
      if (S.m === 'play' && c.st !== 'over' && c.st !== 'drop' && c.st !== 'carry') { var sx = lock ? Math.round(c.tx - ox) : x, w = lock ? 20 : 15; F.oval(g, 'rgba(8,10,30,.55)', sx, FL + 3, w, 3); if (lock) { var pu = (S.t >> 2) % 2; g.save(); var lg = g.createLinearGradient(0, lowY(S), 0, FL); lg.addColorStop(0, 'rgba(255,90,110,.5)'); lg.addColorStop(1, 'rgba(255,90,110,.06)'); g.fillStyle = lg; g.fillRect(sx - 17, lowY(S) + 6, 34, FL - lowY(S) - 6); R(g, pu ? '#ffffff' : '#ff5a6e', sx - 18, lowY(S) + 4, 2, 32); R(g, pu ? '#ffffff' : '#ff5a6e', sx + 16, lowY(S) + 4, 2, 32); for (var k = 0; k < 4; k++) { R(g, pu ? '#ffffff' : '#ff5a6e', sx + [-18, 10, -18, 10][k], lowY(S) + [4, 4, 34, 34][k], 8, 2); } g.restore(); F.line(g, '#ff5a6e', sx - 20, FL + 3, sx + 20, FL + 3, 2); } }
      S.hang.forEach(function (q) { if (q.off) return; var hx = q.x - ox, a = q.a; if (!q.fly) { F.line(g, 'rgba(240,246,255,.75)', hx, RAIL + 6, hx + Math.sin(a) * 46, q.y - 4, 1); } g.save(); g.translate(Math.round(hx + (q.fly ? 0 : Math.sin(a) * 46)), Math.round(q.y + 8)); g.rotate(q.fly ? S.t * 0.4 : -a); g.drawImage(F.item(q.k, q.c, false), -13, -15, 26, 26); g.restore(); });
      S.caps.forEach(function (q) { capsule(g, q, Math.round(q.x - ox), Math.round(q.y + (q.sq > 0 ? 2 : 0))); });
      if (S.tb && !S.tb.wrap) { F.line(g, '#f4ecdc', NECK - ox, TBY, S.tb.x - ox, S.tb.y - 9, 1); var td = Math.sin(S.tb.t * 6.283 / 216); for (var ti = 1; ti < 4; ti++) { g.globalAlpha = 0.16; F.disc(g, '#ffe27a', NECK + Math.sin(S.tb.a - Math.cos(S.tb.t * 6.283 / (B.easy ? 300 : 216)) * ti * 0.05) * TBL - ox, S.tb.y, 9); } g.globalAlpha = 1; tbDraw(g, S, ox); if (S.tb.hits > 1 && S.m === 'play' && c.st !== 'carry' && c.st !== 'over' && Math.abs(S.tb.x - B.P.x - 5) < 64 && Math.abs(S.tb.y - B.P.y - 9) < 46) F.keyTag(g, S.tb.x - ox, S.tb.y - 30, 'IT!'); }
      if (S.oct) octDraw(g, S, ox);
      if (S.dizzy > 0) for (i = 0; i < 3; i++) F.text(g, '★', NECK - ox - 2 + Math.cos(S.t / 9 + i * 2.1) * 20, -56 + Math.sin(S.t / 9 + i * 2.1) * 5, '#ffe27a', 9);
      clawDraw(M, g, ox);
    }
    if (S.m === 'go' || S.m === 'talk') { var hx2 = X0 - ox + 8; R(g, O, hx2 - 1, FL - 35, 24, 35); R(g, '#ffd84a', hx2, FL - 34, 22, 34); R(g, '#241c48', hx2 + 3, FL - 30, 16, 30); F.text(g, 'IN', hx2 + 11, FL - 16, '#8fe8ff', 12); if (S.m === 'go' && S.zip === 2) F.keyTag(g, X0 - ox - 6, FL - 58, 'IN', '▶'); }
    /* Dad, with his back to them, telling the microphone a joke */
    var dd = M.fam.find(function (f) { return f.who === 'dad'; }); if ((S.m === 'talk' || S.m === 'go') && dd) { dd.face = -1; if (dd.sob) dd.hop = (S.t >> 3) % 2; R(g, O, dd.x - ox - 12, FL - 13, 4, 6); R(g, '#c4c8d4', dd.x - ox - 11, FL - 12, 2, 3); if (dd.sob && !S.still && S.t % 70 === 1) F.say(dd.x - 4, FL - 26, ['...knock, knock...', 'who\'s... there...'][(S.t / 70 | 0) % 2], '#c8d4e8', 60, 10); }
  }
  function tbDraw(g, S, ox) { var q = S.tb; g.drawImage(F.pic('tether', 24, 24, function (g) { var i; F.disc(g, '#b87820', 12, 12, 11); F.disc(g, '#ffc93a', 11, 11, 10); F.disc(g, '#ffe88a', 8, 7, 4); R(g, '#d8504a', 2, 11, 21, 3); R(g, '#d8504a', 11, 1, 3, 22); R(g, '#fff6e0', 6, 5, 3, 2); }), Math.round(q.x - ox - 13), Math.round(q.y - 13)); }
  /* a purple octopus, very fond of the giraffe */
  function octDraw(g, S, ox) {
    var q = S.oct, x = NECK - ox, y = q.y, sq = q.sq > 0 ? Math.sin(q.sq / 16 * 3.14) : 0, i, w = 23 + sq * 4, h = 25 - sq * 6, br = Math.sin(S.t / 24), c = ['#6a3a94', '#9a62c8', '#c496ec', '#eecbff'];
    var arm = function (x0, y0, x1, y1, r, k) { for (var j = 0; j <= 16; j++) { var u = j / 16, X = x0 + (x1 - x0) * u, Y = y0 + (y1 - y0) * u + Math.sin(u * 3.14) * k; F.disc(g, O, X, Y, r - u * 1.5 + 1.2); } for (j = 0; j <= 16; j++) { u = j / 16; X = x0 + (x1 - x0) * u; Y = y0 + (y1 - y0) * u + Math.sin(u * 3.14) * k; F.disc(g, c[1], X, Y, r - u * 1.5); F.disc(g, c[2], X - 1, Y - 1, Math.max(1, r - u * 1.5 - 2)); if (j % 4 === 2) R(g, c[3], X, Y + 1, 2, 2); } };
    if (!q.on) { for (i = 0; i < 4; i++) arm(x - 34 + i * 10, y + 14, x - 44 + i * 16, y - 26 - (i % 2) * 10, 5, 4); }
    else { [[-56, 0], [-38, -4], [32, 5], [46, 8]].forEach(function (a, i) { arm(x - 26, y + a[0] * 0.3, x + 9, y + a[0], 5.5, a[1] + br); }); [0, 1, 2].forEach(function (i) { arm(x - 32 + i * 7, y + 18, x - 46 + i * 15, y + 46 + (i % 2) * 8 + br * 2, 5.5, 3); }); }
    F.oval(g, O, x - 26, y - 2 + sq * 5, w + 1.5, h + 1.5); F.oval(g, c[0], x - 26, y - 2 + sq * 5, w, h); F.oval(g, c[1], x - 27, y - 4 + sq * 5, w - 2, h - 3); F.oval(g, c[2], x - 33, y - 14 + sq * 5, 9, 6); F.oval(g, c[3], x - 35, y - 16 + sq * 5, 4, 2); for (i = 0; i < 3; i++) F.disc(g, c[0], x - 40 + i * 5, y + 6 + (i % 2) * 5 + sq * 3, 1.6);
    for (i = 0; i < 2; i++) { var ex = x - 34 + i * 17, ey = y + sq * 5, px = clamp((F.B.P.x + 5 - NECK + 20) / 30, -2.4, 2.4), py = clamp((F.B.P.y - y) / 30, -2, 2); if (sq > 0.1) { F.line(g, O, ex - 4, ey - 3, ex + 3, ey, 2); F.line(g, O, ex + 3, ey, ex - 4, ey + 3, 2); } else { F.disc(g, O, ex, ey, 7); F.disc(g, '#ffffff', ex, ey, 6); F.disc(g, O, ex + px, ey + py, 3); R(g, '#ffffff', ex + px - 2, ey + py - 2, 1.6, 1.6); } }
    F.oval(g, O, x - 26, y + 12 + sq * 4, 5, sq > 0.1 ? 4 : 2); if (!(sq > 0.1)) R(g, c[1], x - 32, y + 9, 12, 2); F.oval(g, '#ff9ac0', x - 43, y + 8 + sq * 4, 3, 2); F.oval(g, '#ff9ac0', x - 9, y + 8 + sq * 4, 3, 2);
  }
  /* what he's got with him */
  function gear(M, g, ox) { var S = M.s, P = F.B.P, x = Math.round(P.x + 5 - ox), y = Math.round(P.y + P.h), d = P.face || 1; if (P.dead || S.still) return; if (S.got.jacket) { R(g, '#7a4cc0', x - 6, y - 7, 12, 2); R(g, '#b48cf0', x - 6, y - 7, 12, 1); R(g, '#7a4cc0', x - d * 5 - 1, y - 6, 3, 4); } if (S.got.lamp) { R(g, O, x - 6, y - 17, 12, 4); R(g, '#3f78c8', x - 6, y - 16, 12, 2); R(g, O, x + (d > 0 ? 2 : -7), y - 18, 5, 6); R(g, '#e8a020', x + (d > 0 ? 3 : -6), y - 17, 3, 4); R(g, '#fff0a0', x + (d > 0 ? 3 : -6) + (d > 0 ? 1 : 0), y - 16, 2, 2); } if (S.got.book) { R(g, O, x - d * 7 - 2, y - 11, 4, 6); R(g, '#f4ecdc', x - d * 7 - 1, y - 10, 2, 4); } }
  function hand(g, cx, cy, z, c, back) {   /* flat on the glass, fingers up */
    var cap = function (x0, y0, x1, y1, r, k) { var n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (var i = 0; i <= n; i += 2) F.disc(g, k, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, r); };
    var fs = [[-20, -14, -26, -50, 8], [-7, -18, -9, -62, 8.5], [7, -18, 9, -60, 8.5], [20, -14, 25, -48, 7.5], [-24, 14, -48, -12, 9]]; [[4, O], [0, c[0]]].forEach(function (p) { fs.forEach(function (f) { cap(cx + f[0] * z, cy + f[1] * z, cx + f[2] * z, cy + f[3] * z, f[4] * z + p[0] / 2, p[1]); }); F.oval(g, p[1], cx, cy + 4 * z, 28 * z + p[0] / 2, 30 * z + p[0] / 2); });
    fs.forEach(function (f) { cap(cx + f[0] * z - 2.5 * z, cy + f[1] * z, cx + f[2] * z - 2.5 * z, cy + f[3] * z, f[4] * z * 0.45, c[1]); }); F.oval(g, c[1], cx - 7 * z, cy - 2 * z, 15 * z, 15 * z);
    if (back) { fs.slice(0, 4).forEach(function (f) { F.disc(g, c[3], cx + f[2] * z, cy + f[3] * z - z, f[4] * z * 0.5); }); for (var i = 0; i < 3; i++) F.line(g, c[2], cx + (-14 + i * 13) * z, cy - 16 * z, cx + (-14 + i * 13) * z, cy - 8 * z, Math.max(1, Math.round(2 * z))); }
    else { F.line(g, c[2], cx - 18 * z, cy - 4 * z, cx + 16 * z, cy - 10 * z, 2); F.line(g, c[2], cx - 16 * z, cy + 8 * z, cx + 18 * z, cy, 2); F.line(g, c[2], cx - 12 * z, cy - 8 * z, cx - 4 * z, cy + 24 * z, 2); }
  }
  function stillDraw(M, g, ox) {
    var S = M.s, B = F.B, t = S.stT, W = B.W, y0 = B.camY - (B.VT || 0) - 4, H = B.H + (B.VT || 0) + 8, a = Math.min(1, t / 16, (S.still === 'hands' ? 210 : S.still === 'pipe' ? 9999 : 150) / 16 - t / 16 + 0.01), sn = B.seen || [0, W], cy = Math.round(B.camY + 112), cx = Math.round((sn[0] + sn[1]) / 2), i, r; g.save(); g.globalAlpha = clamp(a, 0, 1); g.fillStyle = '#0c1026'; g.fillRect(0, y0, W, H + 400);
    if (S.still === 'hands') {
      var k = g.createLinearGradient(0, cy - 140, 0, cy + 140); k.addColorStop(0, '#152c50'); k.addColorStop(1, '#3c86a4'); g.fillStyle = k; g.fillRect(0, y0, W, H + 400); for (i = 0; i < 26; i++) B.glowDisc((i * 61) % W, cy - 110 + (i * 37) % 220, 10 + i % 4 * 5, ['#ffe27a', '#ff8ab0', '#8fe8ff'][i % 3], 0.22 + 0.1 * Math.sin(S.t / 20 + i));
      /* his: big, on the other side */
      var up = Math.max(0, 30 - t) * 2, dn = Math.max(0, 74 - Math.max(44, t)) * 3; F.poly(g, O, [[cx - 34, cy + 40 + up], [cx + 38, cy + 40 + up], [cx + 66, cy + 132], [cx - 58, cy + 132]]); F.poly(g, '#27324e', [[cx - 31, cy + 44 + up], [cx + 35, cy + 44 + up], [cx + 62, cy + 132], [cx - 54, cy + 132]]); F.poly(g, '#d8dce8', [[cx - 41, cy + 78 + up], [cx + 47, cy + 78 + up], [cx + 52, cy + 92 + up], [cx - 45, cy + 92 + up]]); R(g, '#3c4c70', cx - 32, cy + 44 + up, 68, 5); hand(g, cx, cy + up, 1.5, ['#d89a74', '#f0bc94', '#b0704e', '#f8d8c0'], false);
      g.fillStyle = 'rgba(120,200,230,.24)'; g.fillRect(0, y0, W, H + 400);
      /* the glass, and the little one, on this side */
      if (t > 44) { F.poly(g, O, [[cx - 16, cy + 34 + dn], [cx + 20, cy + 34 + dn], [cx + 26, cy + 132 + dn], [cx - 26, cy + 132 + dn]]); F.poly(g, '#d8344c', [[cx - 14, cy + 37 + dn], [cx + 18, cy + 37 + dn], [cx + 23, cy + 132 + dn], [cx - 23, cy + 132 + dn]]); R(g, '#ff7a86', cx - 14, cy + 40 + dn, 6, 90); R(g, '#ffffff', cx - 16, cy + 34 + dn, 36, 6); hand(g, cx + 1, cy + 12 + dn, 0.72, ['#c88a62', '#e8b088', '#9c6040', '#f4d4bc'], true); if (t > 76) { r = Math.min(70, (t - 76) * 1.4); B.glowDisc(cx, cy, 60 + r, '#ffe8b0', 0.32); } }
      for (i = 0; i < 3; i++) F.poly(g, 'rgba(255,255,255,' + [0.13, 0.08, 0.16][i] + ')', [[60 + i * 110, cy - 130], [84 + i * 110 + i * 10, cy - 130], [-20 + i * 110 + i * 10, cy + 130], [-44 + i * 110, cy + 130]]);
    } else if (S.still === 'pipe') pipeShot(M, g, ox, W, y0, H, cx, cy, sn);
    else {
      /* the zipper */
      var o = clamp((t - 62) / 34, 0, 1); o = o * o * (3 - 2 * o); g.fillStyle = '#5a2a5c'; g.fillRect(0, y0, W, H + 400); for (i = 0; i < 9; i++) B.glowDisc(30 + i * 50, cy - 90 + (i % 3) * 30, 30, '#ff9ac0', 0.2);
      F.poly(g, O, [[cx - 118, cy + 132], [cx - 92, cy - 62], [cx - 40, cy - 92], [cx + 40, cy - 92], [cx + 92, cy - 62], [cx + 118, cy + 132]]); F.poly(g, '#d8344c', [[cx - 114, cy + 132], [cx - 89, cy - 59], [cx - 38, cy - 88], [cx + 38, cy - 88], [cx + 89, cy - 59], [cx + 114, cy + 132]]); F.poly(g, '#f0586a', [[cx - 114, cy + 132], [cx - 89, cy - 59], [cx - 38, cy - 88], [cx - 26, cy - 88], [cx - 66, cy - 40], [cx - 84, cy + 132]]); F.poly(g, '#a82440', [[cx + 114, cy + 132], [cx + 89, cy - 59], [cx + 70, cy - 70], [cx + 84, cy + 132]]);
      R(g, O, cx - 42, cy - 98, 84, 20); R(g, '#b82c46', cx - 40, cy - 96, 80, 16); R(g, '#f0586a', cx - 40, cy - 96, 80, 3); R(g, '#7a1830', cx - 5, cy - 94, 10, 226); for (i = 0; i < 38; i++) { R(g, '#dfe6f4', cx - 3 + (i % 2) * 3, cy - 92 + i * 6, 4, 3); R(g, '#8894b4', cx - 3 + (i % 2) * 3, cy - 90 + i * 6, 4, 1); }
      /* the small jacket, round his middle, by the sleeves */
      R(g, O, cx - 112, cy + 74, 224, 26); R(g, '#7a4cc0', cx - 110, cy + 76, 220, 22); R(g, '#b48cf0', cx - 110, cy + 76, 220, 4); F.poly(g, O, [[cx - 8, cy + 90], [cx - 40, cy + 131], [cx - 14, cy + 131], [cx + 6, cy + 96]]); F.poly(g, '#7a4cc0', [[cx - 7, cy + 92], [cx - 36, cy + 130], [cx - 17, cy + 130], [cx + 4, cy + 97]]); F.poly(g, O, [[cx + 2, cy + 90], [cx + 40, cy + 131], [cx + 16, cy + 131], [cx - 8, cy + 98]]); F.poly(g, '#9468dc', [[cx + 2, cy + 93], [cx + 36, cy + 130], [cx + 19, cy + 130], [cx - 6, cy + 98]]); F.oval(g, O, cx, cy + 88, 16, 13); F.oval(g, '#9468dc', cx, cy + 88, 14, 11); F.oval(g, '#c4a0f8', cx - 4, cy + 84, 7, 4);
      /* the pull, and the hand that has always had it */
      R(g, O, cx - 6, cy - 82, 13, 24); R(g, '#c4cee4', cx - 4, cy - 80, 9, 20); R(g, '#ffffff', cx - 4, cy - 80, 2, 20); var hx = cx + 14 + o * 62, hy = cy - 60 + o * 30 - Math.sin(o * 3.14) * 12; for (i = 0; i < 1; i++) { F.poly(g, O, [[hx + 22, hy - 23], [W + 10, hy + 21], [W + 10, hy + 109], [hx + 16, hy + 38]]); F.poly(g, '#6a4a9c', [[hx + 25, hy - 20], [W + 10, hy + 24], [W + 10, hy + 106], [hx + 19, hy + 35]]); F.poly(g, '#8c6cc0', [[hx + 25, hy - 20], [W + 10, hy + 24], [W + 10, hy + 38], [hx + 24, hy - 8]]); }
      F.oval(g, O, hx + 6, hy + 6, 26, 24); F.oval(g, '#d89a74', hx + 6, hy + 6, 24, 22); F.oval(g, '#f0bc94', hx + 2, hy - 2, 16, 11); for (i = 0; i < 4; i++) { var fx = hx - 12 - o * 12 + i * 2, fy = hy - 8 + i * 9; F.oval(g, O, fx, fy, 13 + o * 7, 6); F.oval(g, i % 2 ? '#e0a47e' : '#e8b088', fx, fy, 11 + o * 7, 4.4); F.oval(g, '#f8d8c0', fx - 8 - o * 6, fy - 1, 3, 2); }
    }
    if (B.VT) { R(g, '#0c1026', 0, y0, W, cy - 130 - y0); R(g, '#0c1026', 0, cy + 130, W, 500); } R(g, '#ffe2b0', 0, cy - 132, W, 2); R(g, '#ffe2b0', 0, cy + 130, W, 2); g.restore();
  }
  /* inside the pipe: a big brass throat, everything rushes down past them, and he isn't alone */
  function pipeShot(M, g, ox, W, y0, H, cx, cy, sn) {
    var S = M.s, B = F.B, P = B.P, t = S.stT, i, j, hw = 118, out = S.end ? clamp((S.ft - S.end) / 50, 0, 1) : 0, cs = ['#2a1420', '#4a2620', '#6a3e18', '#a8682a', '#e0a040', '#ffd880', '#e0a040', '#a8682a', '#7c481c'];
    R(g, '#1a0e1c', 0, y0, W, H + 400); for (i = 0; i < 9; i++) { R(g, cs[i], cx - hw - 40 + i * 5, y0, 5, H + 400); R(g, cs[8 - i], cx + hw - 5 + i * 5, y0, 5, H + 400); }
    var k = g.createLinearGradient(cx - hw, 0, cx + hw, 0); k.addColorStop(0, '#4a2a2c'); k.addColorStop(0.3, '#8a5430'); k.addColorStop(0.5, '#b87a3c'); k.addColorStop(0.7, '#8a5430'); k.addColorStop(1, '#4a2a2c'); g.fillStyle = k; g.fillRect(cx - hw + 5, y0, hw * 2 - 10, H + 400);
    for (i = 0; i < 9; i++) { var ry = ((i * 74 + t * 9) % 666) - 200 + cy - 110; for (j = -hw + 5; j < hw - 5; j += 3) { var rr = Math.sqrt(1 - (j / hw) * (j / hw)) * 13; R(g, '#5a3422', cx + j, ry + rr, 3, 5); R(g, '#e8b050', cx + j, ry + rr, 3, 1); } }
    for (i = 0; i < 16; i++) { var wy = ((hash(i, 9) + t * (14 + i % 5 * 2)) % 420) + cy - 220; R(g, i % 3 ? 'rgba(255,240,200,.4)' : 'rgba(190,240,255,.6)', cx - hw + 12 + hash(i, 4) % (hw * 2 - 26), wy, 2, 26 + i % 4 * 10); }
    /* what else was lost goes up, too */
    [['sock', 0, -78, 0.9], ['teddy', 2, 74, 0.55], ['key', 0, -50, 1.5], ['umbrella', 4, 88, 1.2], ['mitten', 1, 50, 1.9]].forEach(function (q, i) { var yy = cy + 170 - ((t * q[3] * 1.7 + i * 73) % 340); g.save(); g.translate(Math.round(cx + q[2] + Math.sin(t / 22 + i) * 8), Math.round(yy)); g.rotate(t * 0.03 * (i % 2 ? 1 : -1)); g.drawImage(F.item(q[0], q[1], false), -14, -14, 28, 28); g.restore(); });
    /* the light at the top */
    B.glowDisc(cx, cy - 150 + out * 60, 130 + out * 120, '#fff0c0', 0.5 + out * 0.4);
    var py = cy + 6 + Math.max(0, 40 - t) * 5 + Math.sin(t / 14) * 7 - out * out * 210, px = cx + 26 + Math.sin(t / 25) * 10, sy = cy + 72 + Math.max(0, 118 - t) * 3.2 + Math.sin((t - 81) / 14) * 7 - out * out * 180, sx = cx - 46 + Math.sin((t - 81) / 25) * 10, a = Math.sin(t / 25) * 0.16, sc = 3.6;
    g.save(); g.translate(Math.round(px), Math.round(py)); g.rotate(a); g.scale(sc, sc); var ov = P.vy, oi = P.inv, oy = P.y, od = P.dead; P.vy = -5; P.inv = 0; P.y = B.camY + 100; P.dead = false; P.face = t > 104 ? -1 : 1; g.translate(-(P.x + 5 - Math.round(B.camX)), -(P.y + 9)); B.kid(); S.still = null; gear(M, g, ox); S.still = 'pipe'; P.vy = ov; P.inv = oi; P.y = oy; P.dead = od; g.restore();
    g.save(); g.translate(Math.round(sx), Math.round(sy)); g.rotate(Math.sin((t - 81) / 25) * 0.16); g.scale(2.2, 2.2); F.sameDraw(g, 0, 0, { face: 1, g: 0, t: t, scarf: M.same.scarf }); g.restore();
    if (t > 100 && t < 160) F.text(g, 'SAME!', sx, sy - 58, '#8fe8ff', 15);
    if (out > 0) { g.fillStyle = 'rgba(255,248,224,' + out + ')'; g.fillRect(0, y0, W, H + 400); }
  }
  function over(M, g, ox) {
    var S = M.s, B = F.B, x = X0 - ox, i; gear(M, g, ox); (S.bits || []).forEach(function (b) { var c = F.HUES[(b.c | 0) % 7]; F.oval(g, O, b.x - ox, b.y, 9, 5); F.oval(g, b.half ? c[0] : '#e6f8ff', b.x - ox, b.y, 8, 4); });
    if (S.m === 'talk') { if (S.lone > 0.02) { var qx = B.P.x + 5 - ox, rg = g.createRadialGradient(qx, FL - 14, 20, qx, FL - 14, 120); rg.addColorStop(0, 'rgba(20,10,40,0)'); rg.addColorStop(1, 'rgba(20,10,40,' + 0.72 * S.lone + ')'); g.fillStyle = rg; g.fillRect(0, B.camY - (B.VT || 0) - 4, B.W, B.H + (B.VT || 0) + 500); } }
    if (S.gift) { var P = B.P, u = S.gift.t / 34, gx = S.gift.x - 8 + (P.x + 5 - S.gift.x + 8) * u - ox, gy = P.y + 4 - Math.sin(u * 3.14) * 22; if (S.gift.k === 'book') g.drawImage(F.item('book', 4, false), gx - 9, gy - 9); else { R(g, O, gx - 9, gy - 3, 18, 6); R(g, '#3f78c8', gx - 8, gy - 2, 16, 4); F.disc(g, O, gx, gy, 5.6); F.disc(g, '#e8a020', gx, gy, 4.6); F.disc(g, '#fff0a0', gx - 1, gy - 1, 2.6); } }
    if (F.seen(X0, 384)) { /* the glass in front of it all */ for (i = 0; i < 3; i++) F.poly(g, 'rgba(255,255,255,' + [0.05, 0.035, 0.05][i] + ')', [[x + 90 + i * 100, -86], [x + 112 + i * 104, -86], [x + 20 + i * 104, FL], [x - 2 + i * 100, FL]]); if (S.wind) for (i = 0; i < 9; i++) { var wy = FL - ((S.t * 9 + i * 33) % 270); R(g, 'rgba(210,244,255,.8)', x + 338 + (i * 11) % 28, wy, 1, 16); } }
    if (S.m === 'talk' && S.si < 4 && S.st > 20) F.text(g, 'JUMP: next', B.W - 44, B.camY + 40, '#cfd6e6', 9);
    if (S.tilted > 0 && (S.tilted >> 3) % 2 === 0) F.text(g, 'TILT!', x + 160, B.camY + 78, '#ff5a6e', 30);
    if (S.last > 0 && S.m === 'play' && S.g < 3) F.text(g, 'LAST QUARTER!', x + 160, B.camY + 44, (S.last >> 3) % 2 ? '#ffffff' : '#ffb0a0', 13);
    if (S.still) stillDraw(M, g, ox);
  }

  KinanLevels.register({
    id: 'lab-w19-castle', world: 0, name: 'THE CLAW', theme: 500, up: 24, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE CLAW', cols: W, heights: h,
      solid: [[30, -5, 30, 11], [50, 7, 50, 11], [51, 7, 52, 7], [53, -5, 53, 11]],
      s2checkpoints: [],
      candles: [[7, 10], [9, 9], [11, 10], [15, 8], [16, 7], [17, 8], [36, 3], [37, 2], [38, 3], [34, 8], [47, 8]], tiles: {}, goldenCandle: { col: 74, row: -18 },
      moon: {
        cues: CUES, len: 70, hue: 'pink', far: [0, 0], cap: 4, max: 5, leave: 40,
        piles: [[35, 11, 'bear', 2, 0], [46, 11, 'bear', 2, 3]],
        fam: [['dad', 10.4, 11], ['annie', 11.7, 11], ['chenoa', 12.7, 11], ['shad', 13.7, 11], ['mom', 14.7, 11]],
        keeper: [[23, 11]], signs: [], props: [['teddy', 1, 11, 0, 'big']], hints: []
      },
      talk: F.AT(CUES, L),
      goal: { col: 79, row: 11 }
    }]
  });
})();
