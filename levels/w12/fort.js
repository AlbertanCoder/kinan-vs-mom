/* 12-fort THE CANDY-STRIPE LIGHT (Hope Town, dusk to night). Mr. Sam's lighthouse, climbed inside. The clock is wound by kicking the crank; while it runs, the
   little lamp on every floor shines, and where the light falls there are steps of glass. When the clock runs down it is dark and still.
     floor 0: the lamp turns like the hand of a clock: climb inside the light       floor 1: two mirrors to kick; the beam becomes a stair
     floor 2: stop the clock on purpose: the moon has steps of its own             floor 3: two lamps on two wheels that turn against each other
     the lamp room: a giant hermit crab lives in the lamp glass. Nobody hurts him: he needs a bigger home (a bucket, the ship's bell, the pink conch)
   Everything is one toy, 'fort-light'. Rows go up to -64. The way in numbers: floors at rows 10, -4, -18, -33, -48. */
(function () {
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };
  run(9, 14); run(5, 14, 10); run(48, 10);
  var F = [10, -4, -18, -33, -48];                                       /* the five floors (the row he stands on) */
  KinanLevels.register({
    id: '12-fort', world: 12, slot: 5, name: 'THE CANDY-STRIPE LIGHT', theme: 304, up: 64, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 2, row: 9 }, goal: { col: 57, row: -49 }, s2checkpoints: [[20, 9], [36, -19], [28, -49]],
    solid: [
      [0, 10, 4, 10], [9, 10, 13, 10],                                   /* the dock, and the gap with the dinghy */
      [22, -62, 23, -26], [22, -25, 22, -23], [22, -22, 23, 6],          /* the tower's left wall: the door is under it; the moon's niche */
      [46, -62, 47, -52], [46, -48, 47, -16], [47, -15, 47, -13], [46, -12, 47, -1], [47, 0, 47, 2], [46, 3, 47, 9],   /* its right wall, with two niches */
      [24, -62, 45, -61],                                                /* the roof */
      [24, -4, 29, -4], [39, -4, 45, -4], [24, -18, 33, -18], [43, -18, 45, -18], [24, -33, 26, -33], [38, -33, 45, -33], [24, -48, 37, -48], [45, -48, 45, -48],
      [33, -49, 36, -49],                                                /* the lamp's foot */
      [48, -48, 61, -48], [61, -58, 61, -49]                             /* the gallery and its rail */
    ],
    tiles: { shelf: [[30, 38, -4], [34, 42, -18], [27, 37, -33], [38, 44, -48], [24, 27, -11], [43, 45, -25], [24, 27, -28], [44, 45, -38], [24, 26, -54], [43, 45, -57]].reduce(function (l, q) { for (var c = q[0]; c <= q[1]; c++) l.push([c, q[2]]); return l; }, []) },   /* the hatches (gratings: he jumps up through them), and the ledges */
    foes: [],
    candles: [
      [6, 8], [7, 8], [8, 8], [6, 12], [7, 13], [17, 8], [18, 7], [19, 8],
      [30, 6], [27, 4], [26, 1], [27, -1], [30, -2], [35, -3], [39, -2], [42, 0],
      [40, -8], [37, -9], [34, -10], [31, -11], [28, -13], [31, -14], [34, -15], [37, -16], [43, -8], [43, -11], [25, -15], [25, -16],
      [39, -22], [42, -25], [39, -27], [36, -28], [33, -29], [29, -22], [30, -30], [34, -32],
      [27, -36], [25, -39], [27, -41], [31, -42], [35, -41], [39, -40], [43, -41], [44, -43], [43, -46],
      [50, -50], [52, -51], [54, -50]
    ],
    goldenCandle: { col: 23, row: -23 },
    secrets: [{ kind: 'hidden', col: 23, row: -23, prize: 'GOLDEN CANDLE' }, { kind: 'visible', col: 46, row: -13, prize: 'heart+candles' }, { kind: 'skill', col: 46, row: 2, prize: 'heart+candles' }],
    talk: [[3, 'KINAN', 'Good morning! Is this the way to the lighthouse?']],   /* (the rest is said in its moment: TALK) */
    sea: {
      water: [[0, 11, 13, 14]],
      fish: [[4, 13, 'silver', 6, 40], [10, 12, 'yellow', 3, 20]],
      folk: [[16, 9, 'sam', { wave: true }]],
      hide: [[0, 10, 4, 10], [9, 10, 13, 10], [14, 10, 74, 14], [22, -64, 47, 9], [48, -58, 61, -48], [24, -64, 45, -1]],
      things: OUTSIDE(),
      toys: [['fort-light', { at: [14, 61] }]]
    }
  });
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA; if (!SEA) return;
  var T = 16, A = SEA.art, XL = 24 * T, XR = 46 * T, CX = 35 * T, TOP = -61 * T, FY = F.map(function (r) { return r * T; }), RAD = Math.PI / 180;
  var LAMPC = '#ffb648', RED = '#d8382c', RED2 = '#b0241f', WHITE = '#fff4e2', INK = '#2a1a2c', BRASS = '#e8b04a', WARM = '#ffd27a', MOON = '#a8d0ff';

  /* ---- THE STEPS. kind: what lights them. hand: ring number and angle (from 12 o'clock, clockwise); beam: which way of the light; lamp, moon, both ------------ */
  var RING = [
    { x: CX, y: 62, rx: 134, ry: 78, from: 218, dir: 1, sec: 0 },
    { x: 505, y: -590, rx: 92, ry: 56, from: 226, dir: 1, sec: 3 },
    { x: 635, y: -668, rx: 84, ry: 56, from: 60, dir: -1, sec: 3 },
    { x: CX, y: -836, rx: 120, ry: 60, from: 200, dir: 1, sec: 4 }
  ];
  function STEPS() {
    var l = [], hand = function (g, a, w) { var R = RING[g]; l.push({ k: 'hand', g: g, a: a, sec: R.sec, x: R.x + R.rx * Math.sin(a * RAD), y: R.y - R.ry * Math.cos(a * RAD), w: w || 44 }); }, at = function (k, sec, x, y, w, o) { l.push(Object.assign({ k: k, sec: sec, x: x, y: y, w: w || 42 }, o || {})); };
    [210, 240, 270, 300, 330, 360, 30, 60, 90].forEach(function (a) { hand(0, a); });
    [0.17, 0.34, 0.51, 0.68, 0.85].forEach(function (t, i) { at('beam', 1, 696 - 288 * t, -84 - 108 * t, 42, { way: 'AB', n: i }); });
    [[696, -104], [696, -148], [704, -192]].forEach(function (q, i) { at('beam', 1, q[0], q[1], 42, { way: 'AU', n: i }); });
    [0.2, 0.4, 0.6, 0.8, 0.98].forEach(function (t, i) { at('beam', 1, 408 + 246 * t, -192 - 70 * t, 42, { way: 'BH', n: i }); });
    [[408, -214], [408, -252]].forEach(function (q, i) { at('beam', 1, q[0], q[1], 40, { way: 'BU', n: i }); });
    [[628, -326], [680, -366], [552, -486]].forEach(function (q, i) { at('lamp', 2, q[0], q[1], 42, { n: i }); });
    at('both', 2, 484, -446, 42, { n: 3 });
    [[640, -410], [588, -423], [536, -435], [452, -322], [410, -352]].forEach(function (q, i) { at('moon', 2, q[0], q[1], 42, { n: i }); });
    [225, 270, 315, 360, 45].forEach(function (a) { hand(1, a, 42); }); [180, 135, 90, 45, 0].forEach(function (a) { hand(2, a, 42); });
    l.forEach(function (s) { if (s.k === 'hand' && s.g === 2 && s.a === 90) s.x = 714; });
    /* the lamp room: round 1 (left), 2 (right), 3 (over the top) */
    at('room', 4, 506, -802, 42, { r: [0, 2], n: 0 }); at('room', 4, 462, -834, 38, { r: [0, 2], n: 1 });
    at('room', 4, 622, -802, 42, { r: [1], n: 0, sway: 1 }); at('room', 4, 694, -834, 42, { r: [1], n: 1, sway: 2 });
    [[480, -888], [534, -900], [588, -904], [642, -904]].forEach(function (q, i) { at('room', 4, q[0], q[1], 42, { r: [2], n: 2 + i, run: i }); });
    return l;
  }
  var CRANKS = [{ x: 27 * T + 8, sec: 0 }, { x: 40 * T + 8, sec: 1 }, { x: 28 * T, sec: 2 }, { x: 25 * T + 6, y: -448, sec: 2 }, { x: 42 * T + 8, sec: 3 }, { x: 25 * T, sec: 4 }, { x: 45 * T, sec: 4 }];
  var LONG = [[62, 46, 32], [54, 38, 28], [40, 30, 22], [56, 42, 31], [34, 25, 19]];      /* how many seconds one full wind lasts on each floor: easy, medium, hard */
  var lev = function (K) { return K.tough.soft ? 0 : K.tough.more ? 2 : 1; };
  var near180 = function (d) { return ((d % 360) + 540) % 360 - 180; };
  var NOTE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];

  SEA.toy('fort-light', {
    build: function (d, base, K) {
      var o = { t: 0, w: 0, wy: FY[0] - 26, sec: 0, top: 0, glow: 0, dark: 0, moon: 0, cracked: 0, tick: 0, turn: RING.map(function (r) { return r.from; }), mirror: { A: 0, B: 0, a: 0, b: 0 }, inT: 0, face: 1, brakeT: 0, slow: 0,
        cranks: CRANKS.map(function (q) { return { x: q.x, y: (q.y == null ? FY[q.sec] : q.y) - 13, sec: q.sec, a: 0, to: 0, n: 0 }; }), won: 0, vy: 0, said: 0, look: 0 };
      o.mA = { x: 696, y: -84 }; o.mB = { x: 408, y: -193 }; o.brakes = [{ x: 724, y: -412, sec: 2 }, { x: 456, y: FY[4] - 12, sec: 4 }, { x: 668, y: FY[4] - 12, sec: 4 }]; o.words = []; o.mute = 0;
      o.steps = STEPS(); o.steps.forEach(function (s, i) { s.i = i; s.lit = 0; s.f = 0; s.ring = 0; s.m = K.pad(s.w, { x: s.x - s.w / 2, y: s.y, look: 'none', own: true, gone: true, f: function (m) { m.x = s.x - s.w / 2; m.y = s.y + (s.dip || 0); m.gone = !(s.lit > 0); } }); });
      o.boss = ROOM.build(K); for (var c = 46; c <= 47; c++) K.wall(c, -51, -49, true);
      return o;
    },
    tick: function (o, K) {
      var P = K.P, cx = K.cx(), feet = P.y + P.h, L = lev(K); o.t++;
      /* which floor */
      var inside = cx > XL - 24 && cx < XR + 40, sec = 0; for (var i = 1; i < 5; i++) if (feet <= FY[i] + 4) sec = i; o.sec = sec; o.in = inside; if (cx > 21.6 * T && cx < 48 * T || feet < 0) o.face = Math.max(0, o.face - 0.05); else o.face = Math.min(1, o.face + 0.05);
      if (inside && P.onGround && sec > o.top) { o.top = sec; }
      TALK(o, K, sec, inside, cx, feet);
      /* the crank: a kick winds a quarter */
      o.cranks.forEach(function (c) {
        if (Math.abs(c.to - c.a) > 0.01) c.a += (c.to - c.a) * 0.2; if (c.sec !== sec || !K.kicked(c, 34, 34)) return; c.to += 1.5708; c.n++; var full = o.w >= 0.98, part = sec === 4 ? 0.34 : 0.25; o.w = Math.min(1, o.w + part); o.wound = (o.wound || 0) + 1;
        for (var k = 0; k < 4; k++) K.tone(150 + o.w * 160 + k * 14, 0.035, { type: 'square', vol: 0.05, at: k * 0.045 }); K.noise(0.12, { filter: 'bandpass', freq: 1600, vol: 0.05 }); K.haptic(10); K.sparks(c.x, c.y, 5, [BRASS, '#fff2c0']);
        if (full) { K.snd.bell(784); if (K.once('full')) K.toast('<b>DING!</b> Wound right up', 1300); } else if (o.w >= 0.98) K.snd.bell(1047);
        if (o.boss.on) ROOM.wound(o, K);
      });
      /* the clock runs */
      var on = o.w > 0; if (on && (inside || o.won)) { var secs = LONG[sec][L]; if (!o.won) o.w = Math.max(0, o.w - (1 + (o.boss.hurry || 0)) / (secs * 60)); o.tick += o.w < 0.16 ? 0.6 : 1; if (o.tick >= 30) { o.tick -= 30; o.tock = !o.tock; if (inside) K.tone(o.tock ? 1250 : 940, 0.022, { type: 'square', vol: o.w < 0.16 ? 0.035 : 0.016 }); }
        if (o.w <= 0) { [330, 262, 196].forEach(function (f, q) { K.tone(f, 0.24, { type: 'triangle', vol: 0.07, at: q * 0.13, slide: f * 0.8 }); }); } }
      on = o.w > 0; o.glow += ((on ? 1 : 0) - o.glow) * (on ? 0.12 : 0.06); o.moon += ((on ? 0 : 1) - o.moon) * 0.05; if (o.w > 0 && o.w < 0.1 && !o.won) o.glow = Math.max(0.25, o.glow - (Math.floor(o.t / 7) % 2 ? 0.12 : 0));
      /* the weight on its chain is the clock's hand: right up when it is wound */
      var top = (sec === 4 ? -930 : FY[sec + 1] + 40), bot = FY[sec] - 26, want = bot + (top - bot) * o.w; o.wv = Math.max(-5, Math.min(5, (want - o.wy) * 0.12)); o.wy += o.wv; o.wx = (o.wx || 0) + ((sec === 4 ? 46 : 0) - (o.wx || 0)) * 0.1;
      HANDS(o, K, sec, on, L); MIRRORS(o, K, sec); o.brakes.forEach(function (b) { if (b.sec !== sec || P.dead || !K.kicked(b, 30, 34) || sec === 4 && !(o.w > 0)) return; o.brakeT = 40; K.noise(0.5, { filter: 'bandpass', freq: 2600, vol: 0.07 }); K.tone(900, 0.4, { type: 'sawtooth', vol: 0.03, slide: 160 }); if (o.w > 0) { o.w = 0; K.pop(b.x - 22, b.y - 26, 'SCREEEE!', 40, '#ffd27a'); } o.braked = true; });
      if (o.brakeT > 0) o.brakeT--;
      LIGHT(o, K, sec, on, L); if (sec === 4 || o.boss.on) ROOM.tick(o, K, sec);
    },
    cam: function (o, K, want) {
      var P = K.P, feet = P.y + P.h, H = K.H, y;
      if (o.look > 0) return -Math.min(900, 900 * Math.sin(Math.min(1, (260 - o.look) / 200) * 3.1416) * 1.02);
      if (!o.in || o.sec === 0 && feet > 100 && K.cx() < 22 * T) { if (feet < -400) return feet - H * 0.62; return null; }
      if (o.sec === 4) { y = FY[4] - H * 0.88; if (feet < FY[4] - 100) y -= Math.min(40, (FY[4] - 100 - feet) * 0.6); o.camT = y; return y; }
      var t = feet - H * 0.66; if (o.camT == null || P.onGround && Math.abs(t - o.camT) > 6) o.camT = t; else if (feet - o.camT < 62) o.camT = feet - 62; else if (feet - o.camT > H * 0.84) o.camT = feet - H * 0.84; o.camT = Math.min(o.camT, FY[o.sec] - H * 0.66 + 4); return o.camT; void want;
    },
    back: function (o, K) { VISTA(o, K); if (K.camY < 400) INSIDE(o, K); },
    mid: function (o, K) { CELLAR(o, K); WALLS(o, K); PROPS(o, K); if (o.boss.on || o.sec >= 3) ROOM.mid(o, K); BEAMS(o, K, 1); if (o.boss.on || o.sec >= 3) ROOM.front(o, K, 1); },   /* (the light falls behind him; only a breath of it lies over him) */
    front: function (o, K) { SHADE(o, K); BEAMS(o, K, 0.22); GLINTS(o, K); GLASS(o, K); if (o.boss.on || o.sec >= 3) ROOM.front(o, K, 0.2); FACADE(o, K); },
    over: function (o, K) { if (o.boss.on) { ROOM.over(o, K); CALL(o, K); } },
    again: function (o, K) { o.w = 0; o.camT = null; ROOM.again(o, K); },
    lights: function () {},
    state: function (o) { return { w: +o.w.toFixed(3), sec: o.sec, turn: o.turn.map(Math.round), A: o.mirror.A, B: o.mirror.B, wound: o.wound || 0, braked: !!o.braked, lit: o.steps.filter(function (s) { return s.lit > 0; }).map(function (s) { return s.i; }), steps: o.steps.length, at: o.steps.map(function (s) { return [Math.round(s.x), Math.round(s.y)]; }), on: o.on ? o.on.i : -1, round: o.boss.round, crab: o.boss.st, cx: Math.round(o.boss.x), item: o.boss.item ? [o.boss.item.k, o.boss.item.st, Math.round(o.boss.item.x)] : null, won: o.won > 0, wonT: o.won, open: !!o.boss.open }; }
  });

  /* ---- WHAT IS SAID ON THE WAY UP (by height, so not in `talk`) --------------------------------------------------------------------------------------- */
  /* one at a time: while somebody talks the next line waits, and when its moment is over it is not said at all. Nobody hears an old line on a new floor.
     SAY: this line now, or in `wait` seconds at the latest. MOMENTS: the first one whose moment it is, when all is quiet (the ones that help come first) */
  function SAY(o, secs, wait, f) { o.words.push({ n: secs, until: o.t + wait * 60, f: f }); }
  function WORDS(o, K, q) {
    if (o.mute > 0) { o.mute--; return; } var go = function (n, f) { f(K); o.mute = Math.round(n * 60) + 12; };
    while (o.words.length) { var w = o.words.shift(); if (w.until >= o.t) { go(w.n, w.f); return; } }
    for (var i = 0; i < MOMENTS.length; i++) if (!K.S.said['m' + MOMENTS[i][0]] && MOMENTS[i][1](o, q)) { K.once('m' + MOMENTS[i][0]); go(MOMENTS[i][2], MOMENTS[i][3]); return; }
  }
  var MOMENTS = [
    ['in', function (o, q) { return q.in && q.sec === 0 && q.cx > 24 * T && !(o.wound > 2); }, 6.2, function (K) { K.say('MR. SAM', 'I wind her by hand. Every two hours, all night. Tonight, by foot. Kick the crank!', 3.6); }],
    ['steps', function (o, q) { return q.in && q.sec === 0 && o.w > 0.7; }, 6.2, function (K) { K.say('MR. SAM', 'Steps of glass. The light finds them, and then they are there. Stay with the light.', 3.4); }],
    ['down', function (o, q) { return q.in && q.sec === 0 && o.wound && o.w <= 0; }, 5.6, function (K) { K.say('MR. SAM', 'She has run down. No clock, no light. No light, no steps. Wind her again.', 3); }],
    ['mirrors', function (o, q) { return q.in && q.sec === 1 && !o.mirror.A; }, 6, function (K) { K.say('MR. SAM', 'This lamp shines straight ahead. The mirrors turn if you ask them. With a shoe.', 3.2); }],
    ['wheels', function (o, q) { return q.in && q.sec === 3 && q.feet > FY[3] - 90; }, 5.8, function (K) { K.say('MR. SAM', 'Two wheels, two lamps. Change from one to the other where they shake hands.', 3.2); }],
    ['moon', function (o, q) { return q.in && q.sec === 2 && o.braked && o.w <= 0; }, 3.8, function (K) { K.say('KINAN', 'It is dark. And... oh! The moon has steps too!', 2.6); }],
    ['dad', function (o, q) { return q.in && q.sec === 2; }, 6.8, function (K) { K.say('DAD', 'I took the stairs. Do not tell Sam. One shoe is red now. And I am a little... light-headed.', 3.6); }],
    ['work', function (o, q) { return q.in && q.sec === 2 && q.feet < -440; }, 5.8, function (K) { K.say('MR. SAM', 'I often stop the clock and do nothing. Nobody believes me that it is work.', 3.2); }],
    /* the story and the jokes: in the first quiet moment */
    ['rent', function (o, q) { return q.cx > 15 * T && q.sec < 2; }, 6.4, function (K) { K.say('MR. SAM', 'He is quick. Somebody moved into my lamp last night. Somebody big. He pays no rent.'); }],
    ['chair', function (o, q) { return q.in && q.sec < 2 && o.w > 0.2; }, 5.2, function (K) { K.say('MOM', 'My chair! I only wanted to sit down. Now it is going up without me!', 3); }],
    ['stairs', function (o, q) { return q.cx > 18 * T && q.sec === 0; }, 5.4, function (K) { K.say('MR. SAM', 'NOT the stairs! I painted them this morning. We go up the clock side.'); }]
  ];
  function TALK(o, K, sec, inside, cx, feet) {
    if (o.look > 0) o.look--;
    if (cx > 2.6 * T && K.once('fort-hi')) o.mute = 220;   /* (his good morning is in the level's own talk) */
    if (cx > 11 * T && K.once('fort-look')) { o.look = 260; if (!inside) SAY(o, 7.6, 5, function () { K.say('MR. SAM', 'Good evening. Look up. Red, white, red, white. What is missing?'); K.say('KINAN', 'The... light?'); }); }
    if (inside && sec === 0 && cx > 25 * T && K.once('fort-in')) K.toast(K.key('<b>KICK</b> the crank to wind the clock', '<b>X</b>: kick the crank to wind the clock'), 3800);
    WORDS(o, K, { sec: sec, in: inside, cx: cx, feet: feet });
  }

  /* ---- THE CLOCK HANDS: a lamp on a wheel that turns. Kind: it waits a little for whoever stands behind it ------------------------------------------------ */
  function HANDS(o, K, sec, on, L) {
    if (!on) { o.fresh = true; return; } var sp = [0.44, 0.56, 0.72][L], s = o.on, slow = 1, floor = K.P.onGround && K.P.y + K.P.h > FY[sec] - 3, g = sec === 0 ? 0 : 1, R = RING[g];
    if (s && s.k === 'hand') { var ahead = near180(o.turn[s.g] - s.a) * RING[s.g].dir; if (ahead > 6 && ahead < 80) slow = [0.25, 0.5, 0.85][L]; }
    /* newly wound, it begins at the lowest step; and as long as he stands on the floor it waits for him there */
    if (sec === 0 || sec === 3) { if (o.fresh) o.turn[g] = R.from; if (floor) { var d = near180(R.from - o.turn[g]); if (Math.abs(d) < 5) slow = 0; else slow = 9; } o.turn[g] = (o.turn[g] + sp * slow) % 360; if (sec === 3) o.turn[2] = (270 - o.turn[1] + 720) % 360; }
    if (sec === 4) o.turn[3] = (o.turn[3] + sp * 1.6) % 360; o.fresh = false;
  }
  /* ---- THE MIRRORS on floor 1: every kick turns one by a notch. A: floor, stair, up. B: wall, stair to the hatch, up -------------------------------------------- */
  var AIM = { A: [[620, -66], [408, -192], [696, -286]], B: [[386, -150], [654, -262], [408, -286]] };
  function MIRRORS(o, K, sec) {
    var M = o.mirror; M.a += (M.A - M.a) * 0.2; M.b += (M.B - M.b) * 0.2; if (sec !== 1) return;
    [['A', o.mA], ['B', o.mB]].forEach(function (q) { if (!K.kicked(q[1], 32, 38)) return; M[q[0]]++; M[q[0] + 't'] = o.t; K.tone(880, 0.1, { type: 'sine', vol: 0.07, slide: 1320 }); K.tone(1760, 0.3, { type: 'sine', vol: 0.03, at: 0.05 }); K.sparks(q[1].x, q[1].y, 8, ['#ffffff', '#bff0ff']); if (o.w <= 0 && K.once('fort-mdark')) K.toast('First some light: wind the clock', 1800); });
  }
  function ways(o) { var on = o.w > 0, a = o.mirror.A % 3, b = o.mirror.B % 3; return { AB: on && a === 1, AU: on && a === 2, BH: on && a === 1 && b === 1, BU: on && a === 1 && b === 2 }; }
  /* ---- WHERE THE LIGHT FALLS, THERE ARE STEPS ----------------------------------------------------------------------------------------------------------------- */
  function LIGHT(o, K, sec, on, L) {
    var W = ways(o), stay = [100, 66, 44][L], half = [36, 30, 25][L]; o.on = null;
    o.steps.forEach(function (s) {
      var y = false; if (Math.abs(s.sec - sec) > 1) { s.lit = 0; s.f = 0; return; }
      if (s.k === 'hand') y = on && s.sec === sec && Math.abs(near180(o.turn[s.g] - s.a)) < half; else if (s.k === 'beam') y = W[s.way] && o.t - (o.mirror[s.way[0] + 't'] || 0) > 6 + s.n * 7; else if (s.k === 'lamp') y = on && sec === 2; else if (s.k === 'moon') y = !on && sec === 2 && o.moon > 0.5; else if (s.k === 'both') y = sec === 2; else if (s.k === 'room') y = ROOM.lit(o, s, on);
      var had = s.lit > 0; if (y) s.lit = s.k === 'hand' ? stay : s.k === 'moon' ? 40 : [80, 50, 34][L]; else if (s.lit > 0) s.lit--;
      if (!had && s.lit > 0) { s.ring = 1; if (sec === s.sec) K.tone(NOTE[(s.n == null ? Math.round(s.a / 45) + 1 : s.n * 2) % 9] * (s.k === 'moon' ? 0.5 : 1), 0.22, { type: 'sine', vol: 0.028 }); } if (s.ring > 0) s.ring = Math.max(0, s.ring - 0.05); s.f += ((s.lit > 0 ? 1 : 0) - s.f) * 0.2; s.dip = (s.dip || 0) * 0.8;
      if (K.on(s.m)) { o.on = s; if (o.lastOn !== s) { o.lastOn = s; s.ring = 1; s.dip = 2.4; K.tone(NOTE[(o.chain = (o.chain || 0) + 1) % 9], 0.3, { type: 'triangle', vol: 0.05 }); } }
    });
    if (K.P.onGround && !o.on) { o.lastOn = null; o.chain = 0; }
  }

  /* ==== PAINTING ================================================================================================================================================ */
  var big = {}, bake = function (K, id, w, h, f) { var k = id + (K.paper ? 'p' : 'o'); return big[k] || (big[k] = SEA.canvas(w, h, function (P) { f(P, w, h, K.paper); })); };
  /* the round wall seen from inside: bricks get narrower towards both sides */
  function roundWall(P, w, h, y0, paper) {
    var R = w / 2 + 3, c = w / 2, r = P.rnd(41), rowH = 10, base = paper ? '#f2e2cc' : '#e6d8c2', low = paper ? '#8a6a8a' : '#6c5a78', n = 26; P.R(P.mix(base, low, 0.75), 0, 0, w, h);
    for (var y = 0, k = 0; y < h; y += rowH, k++) for (var i = -1; i <= n; i++) {
      var a0 = -1.5708 + (i + (k % 2) * 0.5) / n * 3.1416, a1 = a0 + 3.1416 / n; if (a1 < -1.57 || a0 > 1.57) continue; a0 = Math.max(-1.57, a0); a1 = Math.min(1.57, a1); var x0 = c + R * Math.sin(a0), x1 = c + R * Math.sin(a1), m = Math.cos((a0 + a1) / 2), f = Math.pow(1 - m, 1.5) * 0.92, q = r(), col = P.mix(base, low, Math.min(0.86, f + (q < 0.16 ? 0.07 : 0)));
      P.R(col, x0, y, Math.max(1, x1 - x0 - 1), rowH - 1); P.R(P.lit(col, 0.24 * m), x0, y, Math.max(1, x1 - x0 - 1), 1); if (q > 0.93 && m > 0.5) P.R(P.lit(col, -0.12), x0 + 3, y + 4, (x1 - x0) * 0.5, 2);
    } void y0;
  }
  /* the stairs, just painted: red, white, red, white. They wind up behind everything; every second half turn runs along the back wall */
  function stairs(P, w, y0, y1, rise, back) {
    var c = w / 2, R = w / 2 - 2, n = 22; for (var y = y0, k = 0; y > y1; y -= rise * 2, k++) for (var i = 0; i < n; i++) {
      var a = -1.45 + i / n * 2.9, b = a + 2.9 / n, x0 = c + R * Math.sin(a), x1 = c + R * Math.sin(b), Y = y - rise * i / n, m = Math.cos((a + b) / 2), red = i % 2, C = red ? RED : WHITE, W = Math.max(2, x1 - x0), sh = 0.55 * (1 - m); if (Y < y1) continue;
      P.R('rgba(40,20,50,.28)', x0, Y + 13, W + 1, 7); P.R(P.lit(C, -0.42 - sh * 0.4), x0, Y + 5, W + 1, 9); P.R(P.lit(C, -sh), x0, Y, W + 1, 6); P.R(P.lit(C, 0.35 - sh), x0, Y, W + 1, 1);
      if (i % 2 === 0) { P.R('#3a2c44', x0 + 1, Y - 19, 1, 19); } P.R('#3a2c44', x0, Y - 20 - rise / n * 0.3, W + 1, 2); P.R('#7a6a86', x0, Y - 20 - rise / n * 0.3, W + 1, 1); void back;
    }
  }
  var WINDOWS = [[-104, 88, 26, 40], [112, -28, 24, 38], [-60, -150, 26, 40], [92, -196, 26, 42], [-124, -492, 34, 48], [122, -350, 26, 40], [-40, -590, 24, 38], [60, -716, 26, 40]];
  function INSIDE(o, K) {
    var x0 = K.X(XL), w = XR - XL; if (!K.seen(XL, w)) return; var g = K.ctx, y0 = TOP, h = 176 - y0, wide = w + 40, sh = Math.round((K.camX + K.W / 2 - CX) * 0.1), im = bake(K, 'in', wide, h, function (P, W, H, paper) {
      roundWall(P, W, H, y0, paper); stairs(P, W, 176 - y0 - 10, 176 - y0 - 940, 112);
      /* the lamp room is of glass: tall panes between thin iron, the night behind */
      P.hole(0, 0, W, 208); for (var i = 0; i <= 12; i++) { var a = -1.5 + i / 12 * 3, x = W / 2 + (W / 2 - 4) * Math.sin(a), t = 2 + Math.round(3 * Math.cos(a)); P.R('#2a2038', x - t / 2 - 1, 0, t + 2, 208); P.R('#5a4a70', x - t / 2, 0, Math.max(1, t - 1), 208); } [38, 88, 138, 188].forEach(function (y) { P.R('#2a2038', 0, y, W, 5); P.R('#5a4a70', 0, y + 1, W, 2); }); P.R('#2a2038', 0, 0, W, 12); P.R('#8a2a2c', 0, 0, W, 9);
      WINDOWS.forEach(function (q) { var x = W / 2 + q[0], y = q[1] - y0, ww = q[2], hh = q[3]; P.oval('#6a5870', x, y - hh / 2 + 2, ww / 2 + 5, ww / 2 + 5); P.R('#6a5870', x - ww / 2 - 5, y - hh / 2, ww + 10, hh + 5); P.oval('#fff0da', x, y - hh / 2 + 2, ww / 2 + 3, ww / 2 + 3); P.R('#fff0da', x - ww / 2 - 3, y - hh / 2, ww + 6, hh + 2); for (var j = 0; j < ww / 2; j++) { var e = Math.sqrt(1 - Math.pow(j / (ww / 2), 2)) * ww / 2; P.hole(x - j - 1, y - hh / 2 + 2 - e, 1, e + 1); P.hole(x + j, y - hh / 2 + 2 - e, 1, e + 1); } P.hole(x - ww / 2, y - hh / 2 + 2, ww, hh - 2); P.R('#4a3a5a', x - 1, y - hh / 2 - ww / 2 + 2, 2, hh + ww / 2 - 2); P.R('#4a3a5a', x - ww / 2, y - 2, ww, 2); P.R('#8a6a5a', x - ww / 2 - 7, y + hh / 2 + 1, ww + 14, 5); P.R('#c89a78', x - ww / 2 - 7, y + hh / 2 + 1, ww + 14, 2); });
      DECOR(P, W, y0);
    });
    g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.drawImage(im, x0 - 20 + sh, y0); g.restore();
    WORKS(o, K, sh);
  }
  /* what hangs on the round wall: every floor has a life of its own */
  function DECOR(P, W, y0) {
    var c = W / 2, i, Y = function (y) { return y - y0; };
    /* floor 0: oars, a lifebelt, his coats */
    P.ln('#7a4c30', c - 160, Y(150), c - 146, Y(58), 3); P.R('#d8a878', c - 150, Y(44), 7, 20); P.ln('#7a4c30', c - 148, Y(150), c - 158, Y(62), 3); P.R('#d8a878', c - 162, Y(46), 7, 20); var bx = c + 158, by = Y(66); P.disc(INK, bx, by, 13); P.disc('#fff4e2', bx, by, 12); [0, 1, 2, 3].forEach(function (k) { var a = k * 1.5708 + 0.4; P.disc(RED, bx + Math.cos(a) * 9, by + Math.sin(a) * 9, 4); }); P.disc(INK, bx, by, 6); P.disc('#8a7a88', bx, by, 5);
    P.R(INK, c + 48, Y(98), 46, 3); [[52, '#e8b04a', 26], [66, '#3a5a8a', 30], [80, '#c83a30', 22]].forEach(function (q) { P.poly(INK, [c + q[0] - 1, Y(100), c + q[0] + 11, Y(100), c + q[0] + 13, Y(100 + q[2]), c + q[0] - 3, Y(100 + q[2])]); P.poly(q[1], [c + q[0], Y(101), c + q[0] + 10, Y(101), c + q[0] + 12, Y(99 + q[2]), c + q[0] - 2, Y(99 + q[2])]); P.R(P.lit(q[1], 0.3), c + q[0], Y(102), 2, q[2] - 5); });
    /* floor 1: the big sea chart, a ship in a glass case */
    P.R(INK, c - 25, Y(-216), 76, 48); P.R('#a86c3c', c - 24, Y(-215), 74, 46); P.R('#bfe4e0', c - 21, Y(-212), 68, 40); [[-12, -204, 16, 5], [6, -196, 22, 4], [20, -184, 12, 6], [-14, -182, 12, 5], [30, -206, 9, 4]].forEach(function (q) { P.oval('#6a9a78', c + q[0] + q[2] / 2, Y(q[1]), q[2] / 2, q[3]); P.R('#fff0c8', c + q[0] + 2, Y(q[1]) + q[3], q[2] - 4, 1); }); for (i = 0; i < 12; i++) P.R(RED, c - 16 + i * 5, Y(-190 - Math.sin(i / 2) * 6), 2, 1); P.star(RED, c + 42, Y(-186), 2); 
    P.R(INK, c - 146, Y(-118), 44, 28); P.R('#d8ecf0', c - 145, Y(-117), 42, 24); A.sloop(P, c - 136, Y(-95), 0.42, { hull: '#c83a30', stripe: '#ffffff' }); P.R('#a86c3c', c - 146, Y(-93), 44, 4); P.R('#ffffff', c - 143, Y(-115), 3, 12);
    /* floor 2: his hammock, a shelf with geraniums */
    P.hang('#5a4038', c - 118, Y(-372), c - 18, Y(-372), 24, 0); for (i = 0; i < 80; i++) { var hy = Y(-372) + Math.sin(Math.PI * (i + 10) / 100) * 24; P.R(['#3f8fb0', '#fff4e2', '#e8b04a', '#fff4e2'][(i / 5 | 0) % 4], c - 108 + i, hy - 3, 1, 9); } P.R(INK, c - 120, Y(-376), 4, 6); P.R(INK, c - 20, Y(-376), 4, 6); P.R('#fff4e2', c - 98, Y(-363), 16, 7); 
    P.R(INK, c + 34, Y(-478), 60, 4); P.R('#a86c3c', c + 34, Y(-478), 60, 2); [40, 58, 76].forEach(function (x, k) { P.R('#c86a4a', c + x, Y(-486), 10, 8); P.R('#e8906a', c + x, Y(-486), 10, 2); for (var j = 0; j < 6; j++) P.disc(j % 2 ? '#4a8a5a' : '#5fa86a', c + x + 1 + (j * 5) % 11, Y(-489 - (j * 3) % 7), 2); [2, 6, 9].forEach(function (z) { P.R(['#ff6a9a', '#ffb04a', '#ff6a6a'][k], c + x + z, Y(-494 - z % 3), 2, 2); }); });
    /* floor 3: signal flags on a line */
    var FL = [['#c83a30', '#ffffff'], ['#3f6fb0', '#ffe08a'], ['#ffe08a', '#1b1b3a'], ['#ffffff', '#3f6fb0'], ['#c83a30', '#ffe08a'], ['#3f8f6a', '#ffffff'], ['#ffffff', '#c83a30'], ['#3f6fb0', '#ffffff'], ['#ffe08a', '#c83a30']]; P.hang('#5a4038', c - 170, Y(-700), c + 170, Y(-690), 26, 38, function (x, y, k) { var q = FL[k % 9]; P.R(INK, x - 9, y, 19, 15); P.R(q[0], x - 8, y + 1, 17, 13); if (k % 3 === 0) P.R(q[1], x - 8, y + 5, 17, 5); else if (k % 3 === 1) P.R(q[1], x - 3, y + 4, 7, 7); else P.poly(q[1], [x - 8, y + 1, x + 9, y + 1, x - 8, y + 14]); });
    P.R(INK, c - 100, Y(-588), 34, 26); P.R('#e8b04a', c - 99, Y(-587), 32, 24); P.R('#3a4a7a', c - 96, Y(-584), 26, 18); P.disc('#fff4d0', c - 78, Y(-579), 3); P.poly(RED, [c - 90, Y(-567), c - 88, Y(-580), c - 84, Y(-580), c - 82, Y(-567)]); P.R('#ffffff', c - 89, Y(-575), 6, 3);
  }
  /* the clockwork: the long chain, the weight with Mom's chair on its hook, the wheels */
  function gear(K, r, n, ph, c) { var q = 6, s = Math.floor(((ph % 1) + 1) % 1 * q); return K.pic('fgear' + r + n + s + c + (K.paper ? 1 : 0), r * 2 + 10, r * 2 + 10, function (P) { var m = r + 5; for (var i = 0; i < n; i++) { var a = (i + s / q) / n * 6.2832, f = 6.2832 / n * 0.27, p = function (R, b) { return [m + Math.cos(b) * R, m + Math.sin(b) * R]; }, a1 = p(r - 3, a - f), a2 = p(r + 3, a - f * 0.7), a3 = p(r + 3, a + f * 0.7), a4 = p(r - 3, a + f); P.poly(P.lit(c, -0.45), [a1[0], a1[1], a2[0], a2[1], a3[0], a3[1], a4[0], a4[1]]); } P.disc(P.lit(c, -0.45), m, m, r - 1); P.disc(c, m, m, r - 3); P.disc(P.lit(c, 0.28), m - 1, m - 1, r - 5); P.disc(P.lit(c, -0.12), m, m, r - 6); if (r > 13) { for (i = 0; i < 5; i++) { a = (i + s / q * 5 / n) / 5 * 6.2832; P.disc(P.lit(c, -0.55), m + Math.cos(a) * r * 0.52, m + Math.sin(a) * r * 0.52, r * 0.17); } } P.disc(P.lit(c, -0.5), m, m, 4); P.disc(P.lit(c, 0.5), m, m, 2); }); }
  function putGear(K, x, y, r, n, ph, c) { var im = gear(K, r, n, ph, c); K.ctx.drawImage(im, Math.round(K.X(x) - im.width / 2), Math.round(y - im.height / 2)); }
  function chairPic(P, x, y) { P.ln('#8a5c34', x - 8, y - 1, x + 6, y - 11, 2); P.ln('#6e4626', x + 8, y - 1, x - 6, y - 11, 2); P.R('#ffffff', x - 9, y - 13, 19, 3); for (var i = 0; i < 5; i++) P.R('#ff7a6a', x - 9 + i * 4, y - 13, 2, 3); P.ln('#8a5c34', x + 8, y - 12, x + 13, y - 27, 2); P.ln('#ffffff', x + 7, y - 13, x + 11, y - 26, 2); P.ln('#ff7a6a', x + 8, y - 16, x + 11, y - 25, 1); }
  function WORKS(o, K, sh) {
    var P = K.pen, x = K.X(CX + (o.wx || 0)) + sh * 0.4, y = Math.round(o.wy), run = o.t / 60, v = K.camY - 40, z = K.camY + K.H + 40, on = o.w > 0 ? run : 0, mv = -o.wy / 90;
    if (on) o.ph = run; var ph = (o.ph || 0) * 0.4 + mv;
    for (var q = Math.max(TOP + 208, v - v % 6); q < Math.min(y - 14, z); q += 6) { P.R('#2a2038', x - 2, q, 4, 5); P.R('#a8986a', x - 1, q + 1, 2, 3); }
    [[-52, 105, 16, 14, '#b07a3a'], [0, 62, 26, 20, BRASS], [38, 31, 14, 12, '#c89048'], [30, -248, 15, 14, '#b07a3a'], [0, -268, 20, 16, BRASS], [-26, -500, 15, 14, '#b07a3a'], [0, -512, 18, 16, BRASS]].forEach(function (G, i) { if (G[1] < v - 40 || G[1] > z + 40) return; if (i === 1) return; putGear(K, CX + G[0] + sh * 0.4, G[1], G[2], G[3], ph * (i % 2 ? 1 : -1) * 20 / G[3], G[4]); });
    /* the weight, and the chair that hangs on it */
    if (y > v - 60 && y < z + 60) { P.R(INK, x - 10, y - 16, 20, 27); P.R('#6a6078', x - 9, y - 15, 18, 25); P.R('#9a90a8', x - 9, y - 15, 4, 25); P.R('#4a4058', x + 5, y - 15, 4, 25); P.R(BRASS, x - 9, y - 9, 18, 2); P.R(BRASS, x - 9, y + 4, 18, 2); P.R(INK, x - 3, y - 20, 6, 5); P.ln(INK, x, y + 10, x, y + 15, 2); if (!o.chairOff) { var s = Math.sin(o.t / 26) * (o.w > 0 ? 2.2 : 0.8) + (o.wv || 0) * 0.6; chairPic(P, x + s, y + 26 + 13); if (o.top > 0) hermit(P, x + s, y + 27, o.t, false, 'cup'); } }
  }
  /* a small hermit crab, and what he lives in */
  function hermit(P, x, y, t, walk, home, f) {
    f = f || 1; x = Math.round(x); y = Math.round(y); var O = '#5a2018', C = '#f0704a', st = walk ? Math.floor(t / 5) % 2 : 0, R = function (c, a, b, w, h) { P.R(c, f > 0 ? x + a : x - a - w, y + b, w, h); };
    if (home === 'cup') { R('#3a4a6a', -7, -10, 9, 9); R('#e8f4ff', -6, -9, 7, 7); R('#5a9ad8', -6, -6, 7, 2); R('#3a4a6a', -9, -8, 3, 5); } else if (home === 'thimble') { R('#4a4a5a', -6, -10, 8, 9); R('#c8ccd8', -5, -9, 6, 7); R('#8a90a0', -5, -7, 6, 1); R('#8a90a0', -5, -5, 6, 1); } else if (home === 'pot') { R('#5a2a1a', -8, -11, 11, 10); R('#d8804a', -7, -9, 9, 7); R('#f0a870', -8, -11, 11, 3); } else if (home === 'bucket') { R('#3a2a3a', -13, -20, 20, 19); R('#c83a30', -12, -19, 18, 17); R('#e86a58', -12, -19, 4, 17); R('#ffffff', -12, -13, 18, 4); } else if (home === 'lens') { P.oval('#2a4a5a', x - 3 * f, y - 16, 13, 16); P.oval('#8fd8d8', x - 3 * f, y - 16, 12, 15); for (var i = -3; i < 4; i++) P.R('#dffcf4', x - 3 * f - 9, y - 16 + i * 4, 18, 1); } else { P.disc('#6e4036', x - 3 * f, y - 6, 6); P.disc('#f4c89a', x - 3 * f, y - 6, 5); P.disc('#d8905a', x - 2 * f, y - 5, 2); }
    R(O, 1, -6, 7, 5); R(C, 2, -5, 5, 3); R(O, 3, -9, 1, 4); R(O, 6, -9, 1, 4); R('#ffffff', 3, -10, 1, 1); R('#ffffff', 6, -10, 1, 1); R(O, 2 + st, -2, 1, 2); R(O, 5 - st, -2, 1, 2); R(O, 7, -4, 3, 3); R(C, 8, -4, 1, 2);
  }
  /* the cut walls, the floors, the ledges: painted once */
  function WALLS(o, K) {
    var x0 = 21 * T, w = 42 * T, y0 = -66 * T, h = 10 * T - y0; if (!K.seen(x0, w)) return;
    var im = bake(K, 'cut', w, h, function (P, W, H, paper) {
      var X = function (c) { return (c - 21) * T; }, Y = function (r) { return r * T - y0; }, line = paper ? '#4a2a3a' : INK, i, y;
      var wall = function (c, r0, r1, right) {   /* two blocks thick: painted plaster outside, old brick inside */
        var x = X(c), out = right ? x + 20 : x; for (y = Y(r0); y < Y(r1 + 1); y++) { var band = Math.floor((y + 40) / 96) % 2, C = band ? RED : WHITE; P.R(C, out, y, 12, 1); if (y % 8 === 0) P.R(P.lit(C, -0.14), out, y, 12, 1); P.R(P.lit(C, 0.3), right ? out + 9 : out + 1, y, 1, 1); }
        P.R('#a8604a', right ? x : x + 12, Y(r0), 20, Y(r1 + 1) - Y(r0)); for (y = Y(r0); y < Y(r1 + 1); y += 8) { P.R('#7a4038', right ? x : x + 12, y, 20, 1); P.R('#7a4038', (right ? x : x + 12) + (y % 16 ? 6 : 14), y, 1, 8); P.R('#c87a5c', (right ? x : x + 12) + (y % 16 ? 7 : 1), y + 1, 5, 1); }
        P.R(line, right ? x : x + 31, Y(r0), 1, Y(r1 + 1) - Y(r0)); P.R('#fff0da', right ? x + 1 : x + 28, Y(r0), 3, Y(r1 + 1) - Y(r0)); P.R(line, right ? x + 31 : x, Y(r0), 1, Y(r1 + 1) - Y(r0));
      };
      wall(22, -48, 6, false); wall(46, -48, 9, true);
      /* the door */
      P.R(line, X(22), Y(7) - 5, 32, 5); P.R('#fff0da', X(22), Y(7) - 4, 32, 3); P.R('#3f8fb0', X(24) - 5, Y(7), 5, 48); P.R('#6fc0d8', X(24) - 5, Y(7), 1, 48); P.R(BRASS, X(24) - 4, Y(8) + 8, 2, 3);
      /* the niches: a hole in the brick, a little shelf, a lamp-black arch */
      [[46, 0, 2, 1], [46, -15, -13, 1], [23, -25, -23, 0]].forEach(function (q) { var x = X(q[0]); P.R('#3a2440', x, Y(q[1]), 16, (q[2] - q[1] + 1) * 16); P.R('#5a3a58', q[3] ? x : x + 6, Y(q[1]), 10, (q[2] - q[1] + 1) * 16); P.R('#fff0da', x, Y(q[1]) - 3, 16, 3); P.R('#fff0da', x, Y(q[2] + 1), 16, 3); P.R(line, x, Y(q[1]), 16, 1); });
      /* the floors: boards on iron beams, and in every floor a hatch with a grating he can jump up through */
      var floor = function (r, h0, h1) { var a = X(24), z = X(46), y = Y(r); P.R(line, a, y - 1, z - a, 18); for (i = 0; a + i * 18 < z; i++) { var c = ['#c8905c', '#b87e4e', '#d49c68'][(i * 7 + r + 99) % 3]; P.R(c, a + i * 18, y, 17, 8); P.R(P.lit(c, 0.35), a + i * 18, y, 17, 1); P.R(P.lit(c, -0.3), a + i * 18 + 3, y + 3, 1, 1); } P.R('#4a4058', a, y + 9, z - a, 7); P.R('#7a7090', a, y + 9, z - a, 2); for (i = a + 8; i < z; i += 24) P.R('#c0b8d0', i, y + 12, 2, 2);
        var x = X(h0), ww = X(h1 + 1) - x; P.hole(x, y - 1, ww, 18); P.R(line, x, y, ww, 6); P.R(BRASS, x, y, ww, 2); P.R('#fff0b8', x, y, ww, 1); for (i = 0; i < ww; i += 6) P.R('#a87a34', x + i, y + 2, 2, 4); P.R(line, x - 2, y - 2, 4, 14); P.R(line, x + ww - 2, y - 2, 4, 14); P.R(BRASS, x - 1, y - 1, 2, 12); P.R(BRASS, x + ww - 1, y - 1, 2, 12); };
      floor(-4, 30, 38); floor(-18, 34, 42); floor(-33, 27, 37); floor(-48, 38, 44);
      var ledge = function (c0, c1, r, right) { var x = X(c0), ww = (c1 - c0 + 1) * T, y = Y(r); P.R(line, x, y - 1, ww + (right ? 0 : 1), 11); P.R('#d49c68', x, y, ww, 7); P.R('#f0c890', x, y, ww, 1); P.R('#8a5c3c', x, y + 7, ww, 2); for (i = 6; i < ww; i += 14) P.R('#9a6a44', x + i, y + 1, 1, 6); var e = right ? x + ww : x, f = right ? -1 : 1; for (i = 0; i < 22; i++) P.R(line, e + f * i - (right ? 2 : 0), y + 9, 2, 22 - i > 0 ? Math.max(1, 3) : 1); P.ln('#4a4058', e + f * 2, y + 30, e + f * 26, y + 9, 3); P.ln('#8a80a0', e + f * 2, y + 29, e + f * 25, y + 9, 1); };
      ledge(24, 27, -11, false); ledge(43, 45, -25, true); ledge(24, 27, -28, false); ledge(44, 45, -38, true); ledge(24, 26, -54, false); ledge(43, 45, -57, true);
      /* the ground floor */
      /* the lamp room outside of its glass: iron, and the roof like a red hat */
      P.R(line, X(22), Y(-62), 6, 14 * 16); P.R('#6a5a80', X(22) + 1, Y(-62), 3, 14 * 16); P.R(line, X(48) - 6, Y(-62), 6, 14 * 16); P.R('#6a5a80', X(48) - 4, Y(-62), 3, 14 * 16); for (i = -61; i < -49; i += 3) { P.R(line, X(22), Y(i), 32, 4); P.R('#6a5a80', X(22), Y(i) + 1, 32, 2); P.R(line, X(46), Y(i), 32, 4); P.R('#6a5a80', X(46), Y(i) + 1, 32, 2); }
      P.R(line, X(24) - 4, Y(-61), 4, 13 * 16); P.R('#8a7aa0', X(24) - 3, Y(-61), 2, 13 * 16); P.R(line, X(46), Y(-61), 4, 9 * 16); P.R('#8a7aa0', X(46) + 1, Y(-61), 2, 9 * 16);
      P.poly(line, [X(21) - 2, Y(-61) + 2, X(28), 6, X(42), 6, X(49) + 2, Y(-61) + 2]); P.poly(RED, [X(21) + 2, Y(-61), X(28) + 2, 8, X(42) - 2, 8, X(49) - 2, Y(-61)]); P.poly(P.lit(RED, 0.2), [X(21) + 6, Y(-61), X(28) + 2, 8, X(30), 8, X(24), Y(-61)]); for (i = 0; i < 8; i++) P.ln(RED2, X(29) + i * 26, 8, X(21) + 10 + i * 62, Y(-61), 1); P.R(line, X(21) - 4, Y(-61) + 1, 28 * 16 + 8, 6); P.R(WHITE, X(21) - 3, Y(-61) + 2, 28 * 16 + 6, 3);
      /* the gallery: an iron walk on brackets, a rail */
      P.R(line, X(48) - 1, Y(-48) - 1, 14 * 16 + 2, 15); for (i = 0; i < 14; i++) { P.R(['#9a90ac', '#8a809c'][i % 2], X(48) + i * 16, Y(-48), 15, 6); P.R('#d0c8e0', X(48) + i * 16, Y(-48), 15, 1); P.R('#5a5070', X(48) + i * 16, Y(-48) + 7, 16, 6); } for (i = 0; i < 4; i++) { P.ln(line, X(48), Y(-48) + 60 - i * 6, X(50) + i * 44, Y(-48) + 12, 4); P.ln('#6a5a80', X(48), Y(-48) + 59 - i * 6, X(50) + i * 44, Y(-48) + 12, 2); }
      for (i = 0; i <= 13; i++) { P.R(line, X(48) + i * 16 + 6, Y(-48) - 27, 3, 27); P.R('#8a7aa0', X(48) + i * 16 + 7, Y(-48) - 27, 1, 27); } P.R(line, X(48), Y(-48) - 29, 14 * 16, 4); P.R('#c8b8d8', X(48), Y(-48) - 28, 14 * 16, 1); P.R(line, X(48), Y(-48) - 14, 14 * 16, 3); P.R('#8a7aa0', X(48), Y(-48) - 13, 14 * 16, 1);
      void H;
    });
    K.ctx.drawImage(im, K.X(x0), y0);
    /* the ground floor's stone, over the sand */
    var P = K.pen, a = K.X(XL), y = FY[0]; if (K.camY + K.H > y - 10) { for (var i = 0; i < 22; i++) { P.R(i % 2 ? RED : WHITE, a + i * 16, y, 16, 7); P.R(P.lit(i % 2 ? RED : WHITE, 0.3), a + i * 16, y, 16, 1); P.R(P.lit(i % 2 ? RED : WHITE, -0.25), a + i * 16, y + 6, 16, 1); } P.R(INK, a, y + 7, 22 * 16, 1); }
  }
  /* what stands and hangs about on every floor */
  function PROPS(o, K) {
    var P = K.pen, g = K.ctx, v = K.camY - 60, z = K.camY + K.H + 60, vis = function (y) { return y > v && y < z; }, X = K.X, t = o.t; if (!K.seen(XL, XR - XL)) return;
    if (vis(FY[0])) { PAINTPOTS(P, X(43 * T), FY[0]); SIGN(P, X(42 * T + 4), FY[0]); K.person('mom', 38 * T, FY[0], {}); LIZARD(P, X(31 * T) + (o.lz || 0), FY[0], t, o, K); }
    o.brakes.forEach(function (b) { if (vis(b.y)) LEVER(P, X(b.x), b.y + 12, o.brakeT, o.w > 0, t); });
    o.cranks.forEach(function (c) { if (vis(c.y)) CRANK(P, X(c.x), c.y, c.a, o, c, t, K); });
    /* floor 1: the lamp in the corner, two mirrors */
    if (vis(-150)) { LAMPBOX(P, X(394), -84, o.glow); MIRROR(P, X(o.mA.x), o.mA.y, FY[1], o.mirror.a % 3, 'A', o, K); MIRROR(P, X(o.mB.x), o.mB.y, -176, o.mirror.b % 3, 'B', o, K); BENCH(P, X(31 * T), FY[1]); hermit(P, X(35 * T) + Math.sin(t / 130) * 40, FY[1], t, true, 'pot', Math.cos(t / 130) > 0 ? 1 : -1); TUBE(P, X(37 * T), FY[1], K); }
    if (vis(-400)) { K.person('dad', 33 * T, FY[2], {}); PRINTS(P, X(31 * T), FY[2]); HANGLAMP(P, X(CX), -404, o.glow, t);  hermit(P, X(42 * T) + Math.sin(t / 170) * 22, FY[2], t, true, 'thimble', Math.cos(t / 170) > 0 ? 1 : -1); TUBE(P, X(38 * T), FY[2], K); }
    if (vis(-600)) { TUBE(P, X(30 * T), FY[3], K); hermit(P, X(38 * T) + Math.sin(t / 150) * 26, FY[3], t, true, 'shell', Math.cos(t / 150) > 0 ? 1 : -1); BOOKS(P, X(35 * T), FY[3]); }
    /* the wheels with the lamps on them */
    [[0, 26, 20], [1, 24, 18], [2, 24, 18]].forEach(function (q) { var R = RING[q[0]]; if (!vis(R.y)) return; putGear(K, R.x, R.y, q[1], q[2], o.turn[q[0]] / 360 * q[2], BRASS); var a = o.turn[q[0]] * RAD, dx = Math.sin(a) * R.rx, dy = -Math.cos(a) * R.ry, n = Math.hypot(dx, dy); LAMP(P, X(R.x) + dx / n * 12, R.y + dy / n * 12, o.glow); }); void g;
  }
  function CRANK(P, x, y, a, o, c, t, K) {
    P.R(INK, x - 8, y - 2, 16, 16); P.R('#5a5070', x - 7, y - 1, 14, 14); P.R('#8a80a0', x - 7, y - 1, 3, 14); P.R(INK, x - 10, y + 11, 20, 3); P.disc(INK, x, y, 9); P.disc(BRASS, x, y, 8); P.disc('#8a5a24', x, y, 5); for (var i = 0; i < 4; i++) { var b = a + i * 1.5708; P.ln(BRASS, x, y, x + Math.cos(b) * 7, y + Math.sin(b) * 7, 2); } P.disc('#fff0b8', x - 1, y - 1, 2);
    var hx = x + Math.cos(a - 0.8) * 14, hy = y + Math.sin(a - 0.8) * 14; P.ln(INK, x, y, hx, hy, 5); P.ln('#c8c0d8', x, y, hx, hy, 3); P.disc(INK, hx, hy, 4); P.disc(RED, hx, hy, 3); P.R('#ffb0a0', hx - 1, hy - 2, 1, 1); void o; void c; void t; void K;
  }
  function LAMP(P, x, y, f) { P.disc(INK, x, y, 7); P.disc(P.mix('#5a4a6a', '#ffe9a8', f), x, y, 6); P.disc(P.mix('#7a6a8a', '#fffbe8', f), x, y, 3); }
  function LAMPBOX(P, x, y, f) { P.R(INK, x - 10, y - 10, 20, 30); P.R('#c83a30', x - 9, y - 9, 18, 28); P.R('#e8705c', x - 9, y - 9, 18, 2); P.R('#8a201c', x - 9, y + 12, 18, 7); P.R(INK, x + 6, y - 7, 6, 14); P.R(P.mix('#6a5a7a', '#fff2b8', f), x + 7, y - 6, 5, 12); P.R(INK, x - 6, y - 14, 12, 4); P.R(BRASS, x - 5, y - 13, 10, 2); }
  function HANGLAMP(P, x, y, f, t) { var s = Math.sin(t / 44) * 2; P.ln('#4a3a5a', x, y - 100, x + s, y - 14, 2); x += s; P.poly(INK, [x - 14, y - 2, x - 6, y - 14, x + 6, y - 14, x + 14, y - 2]); P.poly('#3f8fb0', [x - 12, y - 3, x - 5, y - 13, x + 5, y - 13, x + 12, y - 3]); P.R('#8fd8e8', x - 5, y - 12, 3, 8); P.oval(P.mix('#6a5a7a', '#fff2b8', f), x, y, 7, 5); }
  function MIRROR(P, x, y, foot, n, id, o, K) {
    P.R(INK, x - 3, y, 6, foot - y); P.R('#7a7090', x - 2, y, 3, foot - y); P.R(INK, x - 9, foot - 4, 18, 4); P.R('#9a90b0', x - 8, foot - 3, 16, 2);
    var src = id === 'A' ? [408, -84] : [696, -84], k = Math.round(n) % 3, k1 = AIM[id][k], me = id === 'A' ? o.mA : o.mB, a1 = Math.atan2(src[1] - me.y, src[0] - me.x), a2 = Math.atan2(k1[1] - me.y, k1[0] - me.x), m = Math.atan2(Math.sin(a1) + Math.sin(a2), Math.cos(a1) + Math.cos(a2)) + (n - k) * 0.9, dx = -Math.sin(m), dy = Math.cos(m), nx = Math.cos(m), ny = Math.sin(m), l = 14;
    P.ln(INK, x - dx * l - nx * 2, y - dy * l - ny * 2, x + dx * l - nx * 2, y + dy * l - ny * 2, 8); P.ln(BRASS, x - dx * (l - 1) - nx * 2, y - dy * (l - 1) - ny * 2, x + dx * (l - 1) - nx * 2, y + dy * (l - 1) - ny * 2, 6); P.ln('#a8dcea', x - dx * (l - 2) + nx, y - dy * (l - 2) + ny, x + dx * (l - 2) + nx, y + dy * (l - 2) + ny, 4); P.ln('#ffffff', x - dx * 8 + nx * 2, y - dy * 8 + ny * 2, x + dx * 2 + nx * 2, y + dy * 2 + ny * 2, 2); void K;
  }
  function LEVER(P, x, y, b, run, t) { var a = b > 0 || !run ? 0.9 : -0.7; P.R(INK, x - 10, y - 9, 20, 9); P.R('#5a5070', x - 9, y - 8, 18, 7); P.text('STOP', x - 8, y - 7, '#ffe0a0', 1); var hx = x + Math.sin(a) * 18, hy = y - 8 - Math.cos(a) * 18; P.ln(INK, x, y - 8, hx, hy, 5); P.ln('#c8c0d8', x, y - 8, hx, hy, 3); P.disc(INK, hx, hy, 5); P.disc(RED, hx, hy, 4); P.R('#ffb0a0', hx - 2, hy - 2, 2, 1); void t; }
  function PAINTPOTS(P, x, y) { [[0, RED], [16, WHITE], [30, RED]].forEach(function (q, i) { var X = x + q[0], h = 12 - i; P.R(INK, X - 6, y - h - 1, 13, h + 1); P.R('#b8b0c8', X - 5, y - h, 11, h); P.R('#e8e0f0', X - 5, y - h, 2, h); P.R(q[1], X - 5, y - h, 11, 3); P.R(q[1], X + 1, y - h + 3, 2, 4 - i); }); P.ln('#c89a5c', x - 2, y - 12, x + 5, y - 25, 2); P.R('#7a5230', x + 3, y - 28, 5, 4); }
  function SIGN(P, x, y) { P.R(INK, x - 25, y - 47, 50, 21); P.R('#ffe9b0', x - 24, y - 46, 48, 19); P.text('WET PAINT', x - 18, y - 43, '#b0241f', 1); P.text('DRY SUNDAY', x - 20, y - 35, INK, 1); P.R(INK, x - 1, y - 26, 3, 26); P.R('#a87a4a', x, y - 26, 1, 26); }
  function TUBE(P, x, y, K) { P.R(INK, x - 3, y - 44, 6, 44); P.R(BRASS, x - 2, y - 44, 4, 44); P.R('#fff0b8', x - 2, y - 44, 1, 44); P.poly(INK, [x - 9, y - 53, x + 9, y - 53, x + 3, y - 41, x - 3, y - 41]); P.poly(BRASS, [x - 7, y - 52, x + 7, y - 52, x + 2, y - 42, x - 2, y - 42]); P.oval('#6a4218', x, y - 52, 7, 2); void K; }
  function BENCH(P, x, y) { P.R(INK, x - 22, y - 13, 44, 4); P.R('#a8744a', x - 21, y - 12, 42, 2); P.R(INK, x - 19, y - 9, 4, 9); P.R(INK, x + 15, y - 9, 4, 9); P.R('#3f8fb0', x - 14, y - 20, 9, 7); P.R('#8fd8e8', x - 14, y - 20, 9, 1); P.R('#ffd27a', x + 1, y - 18, 12, 5); P.R('#ffffff', x + 1, y - 18, 12, 1); P.R('#8a5c34', x + 5, y - 21, 4, 3); }
  function BOOKS(P, x, y) { ['#c83a30', '#3f8fb0', '#e8b04a', '#5a9a68'].forEach(function (c, i) { P.R(INK, x - 13 + i % 2, y - 5 - i * 5, 26 - i * 2, 6); P.R(c, x - 12 + i % 2, y - 4 - i * 5, 24 - i * 2, 4); P.R('#fff4e2', x + 8 - i, y - 3 - i * 5, 3, 2); }); }
  function PRINTS(P, x, y) { for (var i = 0; i < 6; i++) { var c = i % 2 ? RED : '#ffffff'; P.R(c, x - 70 + i * 13, y, 6, 2); P.R(c, x - 63 + i * 13, y, 2, 1); } }
  /* a curly-tailed lizard with one red foot */
  function LIZARD(P, x, y, t, o, K) { var d = K.cx() - K.camX - x, run = o.lr > 0; if (Math.abs(d) < 30 && !o.lr) o.lr = 40; if (o.lr > 0) { o.lr--; o.lz = (o.lz || 0) + 1.6; } if (o.lz > 150) return; var b = Math.floor(t / 5) % 2 && run ? 1 : 0, O = '#4a3a2a', C = '#b89a6a'; P.R(O, x - 6, y - 6, 13, 4); P.R(C, x - 5, y - 5, 11, 2); P.R(O, x + 5, y - 9, 7, 5); P.R(C, x + 6, y - 8, 5, 3); P.R('#1b1220', x + 9, y - 8, 1, 1); P.R(O, x - 4 + b, y - 2, 2, 2); P.R(RED, x + 4 - b, y - 2, 2, 2); [[-7, -7], [-9, -9], [-11, -11], [-11, -13], [-9, -15], [-7, -14], [-7, -12], [-9, -12]].forEach(function (q) { P.R(O, x + q[0], y + q[1] + 1, 2, 2); }); }

  /* ---- light and dark over Kinan --------------------------------------------------------------------------------------------------------------------------------- */
  function SHADE(o, K) {
    if (!K.seen(XL, XR - XL) || o.won) return; var g = K.ctx, d = 1 - o.glow, x0 = Math.max(0, K.X(XL)), x1 = Math.min(K.W, K.X(XR)), y0 = Math.max(K.camY - 700, TOP), h = K.camY + K.H + 20 - y0, a = 0.12 + d * (o.sec === 4 ? 0.3 : 0.42), px = K.X(K.cx()), py = K.cy(), q = g.createRadialGradient(px, py, 26, px, py, 170); q.addColorStop(0, 'rgba(18,14,62,' + a * 0.12 + ')'); q.addColorStop(1, 'rgba(18,14,62,' + a + ')'); g.fillStyle = q; g.fillRect(x0, y0, x1 - x0, h);
  }
  function wedge(g, x, y, tx, ty, w0, w1, col, a) { var dx = tx - x, dy = ty - y, n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n, q = g.createLinearGradient(x, y, tx, ty); q.addColorStop(0, SEA.kit.fade(col, a)); q.addColorStop(0.55, SEA.kit.fade(col, a * 0.6)); q.addColorStop(1, SEA.kit.fade(col, a * 0.16)); g.fillStyle = q; g.beginPath(); g.moveTo(x + nx * w0, y + ny * w0); g.lineTo(tx + nx * w1, ty + ny * w1); g.lineTo(tx - nx * w1, ty - ny * w1); g.lineTo(x - nx * w0, y - ny * w0); g.closePath(); g.fill(); }
  function BEAMS(o, K, over) {
    if (!K.seen(XL, XR - XL)) return; var g = K.ctx, f = o.glow * over, X = K.X, P = K.pen; if (o.sec === 4 || o.won) return; g.save(); g.beginPath(); g.rect(X(XL), FY[Math.min(4, o.sec + 1)] + 6, XR - XL, FY[o.sec] - FY[Math.min(4, o.sec + 1)] - 6); g.clip(); g.globalCompositeOperation = 'lighter';
    if (f > 0.02) {
      RING.forEach(function (R, i) { if (R.sec !== o.sec) return; var a = o.turn[i] * RAD, dx = Math.sin(a) * R.rx, dy = -Math.cos(a) * R.ry, n = Math.hypot(dx, dy), l = 1.7, sx = X(R.x) + dx / n * 12, sy = R.y + dy / n * 12; wedge(g, sx, sy, X(R.x) + dx * l, R.y + dy * l, 5, 92, LAMPC, 0.42 * f); wedge(g, sx, sy, X(R.x) + dx * l, R.y + dy * l, 3, 40, LAMPC, 0.3 * f); if (!K.lite) P.glow(WARM, sx, sy, 34, 0.7 * f); });
      if (o.sec === 1) { var W = ways(o), a = o.mirror.A % 3, b = o.mirror.B % 3, seg = function (p, q, w) { wedge(g, X(p[0]), p[1], X(q[0]), q[1], 5, w || 9, LAMPC, 0.5 * f); wedge(g, X(p[0]), p[1], X(q[0]), q[1], 2, 4, '#ffe0a0', 0.5 * f); if (!K.lite) P.glow(WARM, X(q[0]), q[1], 26, 0.55 * f); }; seg([406, -84], [690, -84]); seg([o.mA.x, o.mA.y], AIM.A[a], a ? 12 : 16); if (W.AB) seg([o.mB.x, o.mB.y], AIM.B[b], b ? 12 : 16); }
      if (o.sec === 2) { P.glow(WARM, X(CX), -404, 190, 0.42 * f); if (!K.lite) P.glow(WARM, X(CX), -404, 50, 0.5 * f); }
    }
    if (o.sec === 2 && o.moon > 0.05) { var m = o.moon * (over < 1 ? 0.7 : 0.6); wedge(g, X(XL), -474, X(XR), -390, 16, 26, MOON, 0.42 * m); wedge(g, X(XL), -474, X(XR), -390, 7, 12, '#e8f4ff', 0.24 * m); wedge(g, X(520), -290, X(XL - 6), -362, 14, 20, MOON, 0.32 * m); }
    g.restore();
  }
  function GLINTS(o, K) {
    if (!K.seen(XL, XR - XL) || o.won) return; var f = o.glow, X = K.X, P = K.pen;
    /* moths about the lamp */
    if (f > 0.5 && o.sec < 4 && !K.lite) { var c = o.sec === 0 ? [CX, 62] : o.sec === 1 ? [410, -84] : o.sec === 2 ? [CX, -404] : [505, -600]; for (var i = 0; i < 4; i++) { var u = o.t / (23 + i * 5) + i * 2; P.R('#fff0d8', X(c[0]) + Math.cos(u) * (22 + i * 7), c[1] + Math.sin(u * 1.7) * (15 + i * 5), Math.floor(o.t / 4 + i) % 2 ? 3 : 1, 1); } }
    /* what he can kick shines a little in the dark */
    o.cranks.forEach(function (q) { if (q.sec !== o.sec || o.w > 0.02) return; if (q.y < -440 && q.sec === 2 && o.t % 2 > 5) return; P.glow('#ffe9a8', X(q.x), q.y, 26 + Math.sin(o.t / 12) * 4, 0.5); if (o.t % 70 < 16) P.star('#ffffff', X(q.x) + 7, q.y - 8, o.t % 70 < 8 ? 2 : 1); });
  }
  /* the STOP lever calls when something new lies on the floor of the lamp room and it is still light */
  function CALL(o, K) { var b = o.boss, P = K.pen; if (o.sec !== 4 || !(o.w > 0) || b.st !== 'home' || b.item.st !== 'floor') return; var q = o.brakes[b.item.x < CX ? 1 : 2], x = K.X(q.x), y = q.y - 40 + Math.round(Math.sin(o.t / 8) * 3); P.glow('#ff9a7a', x + 8, q.y - 8, 30 + Math.sin(o.t / 9) * 5, 0.6); P.poly(INK, [x - 8, y - 8, x + 8, y - 8, x, y + 3]); P.poly('#ffd27a', [x - 6, y - 7, x + 6, y - 7, x, y + 1]); }
  /* the glass itself: only a dotted edge while nothing shines on it; gold in the lamplight, blue in the moonlight */
  function GLASS(o, K) {
    var P = K.pen, g = K.ctx; if (o.won) return; o.steps.forEach(function (s) {
      if (s.sec !== o.sec || !K.seen(s.x, 30) || s.k === 'room' && !ROOM.shown(o, s)) return; var x = Math.round(K.X(s.x) - s.w / 2), y = Math.round(s.y + (s.dip || 0)), w = s.w, f = s.f, moon = s.k === 'moon' || s.k === 'both' && o.w <= 0, C = moon ? MOON : WARM, dying = s.lit > 0 && s.lit < 26 && s.k !== 'moon' && Math.floor(o.t / 4) % 2;
      if (f < 0.9) { g.globalAlpha = (1 - f) * (moon ? 0.34 : 0.55); for (var i = 0; i < w; i += 6) { P.R(moon ? '#8fb8f0' : '#ffe6b0', x + i, y, 3, 1); P.R(moon ? '#8fb8f0' : '#ffe6b0', x + i, y + 6, 3, 1); } P.R('#ffe6b0', x, y + 2, 1, 3); P.R('#ffe6b0', x + w - 1, y + 2, 1, 3); g.globalAlpha = 1; }
      if (f > 0.05) {
        g.globalAlpha = f * (dying ? 0.55 : 1); if (!K.lite) { P.glow(C, x + w / 2, y + 12, w * 0.6, 0.12 + s.ring * 0.5, 10); g.globalAlpha = f * (dying ? 0.55 : 1); } P.R(moon ? '#2a4a8a' : '#8a4a1a', x - 1, y - 1, w + 2, 9); P.R(moon ? '#6f9fe8' : '#f0a83c', x, y, w, 7); P.R(moon ? '#a8d0ff' : '#ffd878', x, y, w, 4); P.R('#ffffff', x, y, w, 1); P.R(moon ? '#e8f4ff' : '#fff2c0', x + 3, y + 2, w * 0.3, 1); P.R(moon ? '#e8f4ff' : '#fff2c0', x + w * 0.6, y + 2, 5, 1); for (i = 1; i < 3; i++) P.R(moon ? '#4a78c8' : '#c87a24', x + Math.round(w * i / 3), y + 1, 1, 6);
        g.globalAlpha = 1; if (s.ring > 0.1) { g.globalAlpha = s.ring; P.R('#ffffff', x - 2, y - 2, w + 4, 1); g.globalAlpha = 1; }
      }
    });
  }
  /* ---- FROM OUTSIDE: red, white, red, white. It fades away when he walks in --------------------------------------------------------------------------------------- */
  function FACADE(o, K) {
    var g = K.ctx; if (o.face <= 0 || !K.seen(21 * T, 30 * T)) return; var x0 = 21 * T, y0 = -70 * T, w = 29 * T, h = 10 * T - y0 + 4, im = bake(K, 'face', w, h, function (P, W, H) {
      var X = function (c) { return (c - 21) * T; }, Y = function (r) { return r * T - y0; }, a = X(22), z = X(48), c = (a + z) / 2, R = (z - a) / 2, r = P.rnd(9), y, i; 
      for (y = Y(-48); y < Y(10); y += 8) { var band = Math.floor((y - Y(-48) + 1) / 104) % 2, C = band ? WHITE : RED, k = (y / 8 | 0) % 2; for (i = 0; i < 22; i++) { var u0 = -1.5708 + (i + k * 0.5) / 22 * 3.1416, u1 = Math.min(1.57, u0 + 3.1416 / 22), xa = c + R * Math.sin(u0), xb = c + R * Math.sin(u1), m = Math.sin(u0), f = 0.13 - 0.42 * Math.pow(m + 0.35, 2), col = P.lit(C, f + (r() < 0.12 ? -0.05 : 0)); P.R(col, xa, y, xb - xa + 1, 8); P.R(P.lit(col, 0.12), xa, y, xb - xa, 1); P.R(P.lit(col, -0.12), xb, y, 1, 8); } }
      P.R(INK, a - 1, Y(-48), 2, Y(10) - Y(-48)); P.R(INK, z - 1, Y(-48), 2, Y(10) - Y(-48));
      [[-34, 1], [40, -9], [-30, -20], [36, -30], [-20, -40]].forEach(function (q) { var x = c + q[0], yy = Y(q[1]); P.oval(INK, x, yy, 11, 12); P.R(INK, x - 11, yy, 22, 24); P.oval('#fff0da', x, yy, 9, 10); P.R('#fff0da', x - 9, yy, 18, 22); P.oval('#3a3a7a', x, yy + 1, 7, 8); P.R('#3a3a7a', x - 7, yy, 14, 20); P.R('#6a6ab0', x - 6, yy, 4, 9); P.R('#fff0da', x - 1, yy - 8, 2, 28); P.R(INK, x - 13, yy + 23, 26, 4); P.R('#e8d8c0', x - 12, yy + 23, 24, 2); });
      /* the foot, the door */
      P.R(INK, a - 5, Y(9) + 4, z - a + 10, 12); P.R('#d8c8b0', a - 4, Y(9) + 5, z - a + 8, 11); P.R('#fff4e0', a - 4, Y(9) + 5, z - a + 8, 2);
      P.R(INK, X(22) - 2, Y(6) + 10, 34, 54); P.oval(INK, X(23), Y(6) + 12, 17, 13); P.R('#1c1230', X(22), Y(6) + 14, 30, 50); P.oval('#1c1230', X(23), Y(6) + 13, 15, 11); P.glow(WARM, X(23) + 4, Y(9), 26, 0.7); 
      /* gallery, lamp room (dark), roof, ball */
      P.R(INK, a - 14, Y(-48) - 4, z - a + 28, 12); P.R('#8a7aa0', a - 13, Y(-48) - 3, z - a + 26, 9); P.R('#d0c0e0', a - 13, Y(-48) - 3, z - a + 26, 2); for (i = 0; i <= 26; i++) P.R(INK, a - 12 + i * (z - a + 22) / 26, Y(-48) - 26, 2, 24); P.R(INK, a - 14, Y(-48) - 28, z - a + 28, 3); P.R('#d0c0e0', a - 13, Y(-48) - 27, z - a + 26, 1);
      P.R(INK, a + 14, Y(-61), z - a - 28, 13 * T - 28); P.R('#2a2a5a', a + 17, Y(-61), z - a - 34, 13 * T - 28); for (i = 0; i < 9; i++) { P.R(INK, a + 14 + i * (z - a - 32) / 8, Y(-61), 4, 13 * T - 28); P.R('#4a4a8a', a + 22 + i * (z - a - 32) / 8, Y(-60), 6, 60); } P.R(INK, a + 14, Y(-55), z - a - 28, 4);
      P.poly(INK, [a - 4, Y(-61) + 4, c - 60, Y(-68), c + 60, Y(-68), z + 4, Y(-61) + 4]); P.poly(RED, [a, Y(-61) + 2, c - 58, Y(-68) + 2, c + 58, Y(-68) + 2, z, Y(-61) + 2]); P.poly(P.lit(RED, 0.25), [a + 8, Y(-61) + 2, c - 54, Y(-68) + 2, c - 20, Y(-68) + 2, c - 110, Y(-61) + 2]); P.disc(INK, c, Y(-69), 11); P.disc(BRASS, c, Y(-69), 9); void H;
    });
    g.globalAlpha = K.ease ? o.face * o.face : o.face; g.drawImage(im, K.X(x0), y0); g.globalAlpha = 1;
  }
  /* ---- THE EVENING OUTSIDE, seen from higher and higher: the sky gets dark, the stars come, the town and the boats lie far below --------------------------------- */
  var BLINK = function (i) { return 118 + i * 52; };   /* (when each boat answers) */
  var BOATS = [[0.16, 34, 523], [0.38, 58, 659], [0.66, 26, 784], [0.88, 70, 1047]];
  function VISTA(o, K) {
    var up = Math.max(0, -K.camY), a = Math.min(1, Math.max(0, (up - 16) / 150)); if (a <= 0) return; var g = K.ctx, W = K.W, H = K.H, y0 = K.camY, b = Math.min(1, up / 860), p = K.paper, P = K.pen, t = o.t; g.save(); g.globalAlpha = a;
    var hz = Math.round(H * (0.4 + b * 0.08)), q = g.createLinearGradient(0, y0 - 460, 0, y0 + hz), c = function (x, y) { return K.mix(x, y, b); };
    q.addColorStop(0, c('#1c1c58', '#060a28')); q.addColorStop(0.6, c('#3a3488', '#101a4a')); q.addColorStop(0.84, c('#a8568e', '#28306e')); q.addColorStop(0.95, c('#ff9a6a', '#6a4a8a')); q.addColorStop(1, c('#ffd08a', '#d87a7a')); g.fillStyle = q; g.fillRect(0, y0 - 700, W, 700 + hz + 1);
    var st = bake(K, 'stars', 512, 512, function (P) { var r = P.rnd(12); for (var i = 0; i < 170; i++) { var x = r(512), y = r(512), v = r(); P.R(v < 0.2 ? '#ffffff' : v < 0.5 ? '#c8d4ff' : '#8a98d8', x, y, 1, 1); if (v < 0.05) P.star('#ffffff', x, y, 1); } }); g.globalAlpha = a * b; var sx = -Math.round(K.camX * 0.05) % 512; for (var i = -1; i < W / 512 + 1; i++) for (var j = 0; j < 2; j++) g.drawImage(st, sx + i * 512, y0 + hz - 40 - 512 * (j + 1) + 0, 512, 512); g.globalAlpha = a;
    /* the moon */
    var mx = Math.round(W * 0.8 - K.camX * 0.06), my = y0 + 40; if (b > 0.2) { g.globalAlpha = a * Math.min(1, (b - 0.2) * 3); P.glow('#c8dcff', mx, my, 70, 0.5); P.disc('#f4f8ff', mx, my, 13); P.disc('#d8e4f8', mx + 4, my - 3, 3); P.disc('#d8e4f8', mx - 4, my + 5, 2); g.globalAlpha = a; }
    /* the sea */
    q = g.createLinearGradient(0, y0 + hz, 0, y0 + H + 60); q.addColorStop(0, c('#ffb08a', '#8a6a9a')); q.addColorStop(0.12, c('#8a6aa8', '#34407e')); q.addColorStop(0.5, c('#3a4a8a', '#182456')); q.addColorStop(1, c('#243470', '#0c1436')); g.fillStyle = q; g.fillRect(0, y0 + hz, W, H - hz + 700);
    var cw = 900, x0 = -((Math.round(K.camX * 0.12) % cw) + cw) % cw, im = bake(K, 'sea', cw, 330, function (P, w) {   /* islands, the town round its harbour, seen from above */
      var r = P.rnd(6), i; for (i = 0; i < 90; i++) { var y = 2 + r() * r() * 300, l = 6 + y * 0.2; P.R(P.fade('#ffd8c0', 0.16 + r(0.14)), r(w), y, l, 1); }
      [[40, 60], [230, 90], [520, 70], [760, 80]].forEach(function (q) { P.oval('#2a2458', q[0] + q[1] / 2, 1, q[1] / 2, 4); P.R('#e8b8a0', q[0] + 6, 3, q[1] - 12, 1); for (i = 0; i < 4; i++) A.palm(P, q[0] + 14 + i * q[1] / 5, 0, 8 + i % 2 * 3, 2, { leaf: '#241e4c', trunk: '#241e4c' }); });
      P.oval('#c8a890', 330, 118, 236, 30); P.oval('#3a5a62', 330, 113, 230, 27); P.oval('#4a6e6a', 320, 109, 210, 21); P.oval('#c8a890', 352, 128, 96, 15); P.oval('#2c4a86', 354, 131, 90, 13); 
      for (i = 0; i < 46; i++) { var hx = 128 + (i * 37) % 410, hy = 96 + (i * 13) % 22; if (Math.abs(hx - 354) < 92 && hy > 110) hy -= 14; var C = ['#ffc0b0', '#ffe2a8', '#b8e0d8', '#e0c8f0', '#fff0dc'][i % 5]; P.R('#241c40', hx - 1, hy - 1, 10, 8); P.R(P.lit(C, -0.3), hx, hy + 2, 8, 5); P.poly(P.mix('#8a5a6a', '#d8d0e0', i % 3 / 2), [hx - 1, hy + 2, hx + 2, hy - 2, hx + 6, hy - 2, hx + 9, hy + 2]); }
      for (i = 0; i < 22; i++) A.palm(P, 110 + (i * 61) % 440, 100 + (i * 17) % 26, 10, i % 3 - 1, { leaf: '#2c5a56', trunk: '#5a4a5a' }); [300, 336, 392].forEach(function (x) { P.R('#a87a5a', x, 128, 2, 12); P.R('#a87a5a', x - 5, 134, 12, 2); });
    }); for (i = 0; x0 + i * cw < W; i++) g.drawImage(im, x0 + i * cw, y0 + hz - 12 + Math.round(b * 16), cw, 330);
    /* the windows of the town light up; when the big light goes round again, all of them */
    var lights = o.won ? Math.min(46, 8 + o.won / 9) : Math.floor(b * 12); for (i = 0; i < lights; i++) { var hx = 128 + (i * 37) % 410, hy = 96 + (i * 13) % 22; if (Math.abs(hx - 354) < 92 && hy > 110) hy -= 14; var X = x0 + hx, Y = y0 + hz - 12 + Math.round(b * 16) + hy + 4; if (X < -10) X += cw; P.R('#ffe08a', X + 2, Y, 2, 2); P.R('#ffe08a', X + 5, Y, 1, 2); if (!K.lite && o.won) P.glow('#ffd27a', X + 3, Y, 9, 0.5); }
    BOATS.forEach(function (q, i) { var bx = Math.round(W * q[0] - (K.camX - 340) * 0.1), by = y0 + hz + 14 + q[1], lit = o.won > BLINK(i), s = 0.42 + q[1] / 150; A.sloop(P, bx, by, s, { hull: '#4a4468', sail: lit ? '#ffe9c0' : '#5a5684', stripe: '#8a5a7a' }); if (o.won > BLINK(i)) { var k = o.won - BLINK(i), f = k < 90 ? (Math.floor(k / 15) % 2 ? 0.2 : 1) : 0.7; P.glow('#ffe9a8', bx + 14 * s, by - 12 * s, 26 + (k < 90 ? 16 : 0), f); P.disc('#ffffff', bx + 14 * s, by - 12 * s, 2); P.R(P.fade('#ffe9a8', 0.5 * f), bx + 8 * s, by + 4, 10, 1); P.R(P.fade('#ffe9a8', 0.4 * f), bx + 5 * s, by + 8, 16, 1); } });
    /* and the big light itself, over all of it */
    if (o.won > 60) { var an = o.won / 95, sx1 = K.X(CX), sy1 = -850, cs = Math.cos(an), f2 = Math.min(1, (o.won - 60) / 50); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 2; i++) { var e = i ? -cs : cs; wedge(g, sx1, sy1, sx1 + e * 900, sy1 + 70 + Math.abs(e) * 40, 10, 60 + (1 - Math.abs(e)) * 260, '#ffcf80', 0.7 * f2 * (0.35 + 0.65 * Math.abs(e))); } g.globalCompositeOperation = 'source-over'; }
    g.restore(); g.globalAlpha = 1; void p; void t;
  }

  /* ==== THE LAMP ROOM =============================================================================================================================================
     He is not a monster: the lamp glass is the only thing on this island he fits into, and it pinches. In the light he stays inside and is grumpy (his claw taps the
     floor beside the lamp's foot: a warning first). In the dark, when something new lies on the floor, he comes out, bare, holding a towel, and has a look. Roll it to
     him. The bucket is a hat. The bell is a bell. The conch is a home */
  var ROOM = LAMPROOM();
  function LAMPROOM() {
    var FL = FY[4], HX = CX, SIDE = [-1, 1, 1], OUTX = 92;
    function fresh() { return { on: false, open: false, round: 0, st: 'home', x: HX, y: FL - 16, t: 0, f: -1, hurry: 0, claw: 0, clawT: 0, cside: 1, hat: 0, sweep: -1, look: 0, bongs: 0, tries: 0, items: [{ k: 'bucket', x: 398, y: -864, st: 'shelf', vx: 0, vy: 0, a: 0, g: 3.3, b: 9 }, { k: 'bell', x: 654, y: -846, st: 'hang', vx: 0, vy: 0, a: 0, g: 2.7, b: 14, sw: 0, v: 0, n: 0 }, { k: 'conch', x: 712, y: -912, st: 'shelf', vx: 0, vy: 0, a: 0, g: 2.5, b: 17 }] }; }
    var BONG = function (K, f) { K.snd.bell(f || 196); K.tone((f || 196) / 2, 1.4, { type: 'sine', vol: 0.09 }); };
    function pop(o, K, s, c) { K.pop(o.boss.x - s.length * 3, FL - 96, s, 62, c || '#ffe0a0'); }
    function go(b, st) { b.st = st; b.t = 0; }
    var M = {
      build: function () { var b = fresh(); b.item = b.items[0]; return b; },
      again: function (o) { var b = o.boss; if (o.won) return; if (b.on) { b.st = 'home'; b.x = HX; b.t = 0; b.clawT = 0; b.claw = 0; b.hurry = 0; var q = b.item; if (q.st === 'fall') { q.st = 'floor'; q.y = FL; } if (q.st === 'worn' && b.round < 2) { if (!b.round) b.hat = 1; else { q.st = 'rest'; q.y = FL; } b.shell = null; NEXT(o, b); } } },
      wound: function (o, K) { var b = o.boss; if (b.st === 'out' || b.st === 'look') { go(b, 'back'); pop(o, K, 'TOO BRIGHT!'); K.tone(500, 0.2, { type: 'triangle', vol: 0.08, slide: 240 }); } b.hurry = 0; },
      shown: function (o, s) { var b = o.boss; return s.r.indexOf(b.round) >= 0 && b.st !== 'try' && b.item.st !== 'floor' && b.item.st !== 'fall' && !o.won; },
      lit: function (o, s, on) {
        var b = o.boss; if (!on || !b.on || !M.shown(o, s)) return false; if (s.sway) { var p = (o.t % 330) / 330; return s.sway === 1 ? p < 0.62 : p > 0.3 && p < 0.96; } if (s.run != null) return Math.abs(b.sweep - s.run) < 1.05; return true;
      },
      tick: function (o, K, sec) {
        var b = o.boss, P = K.P, cx = K.cx(), feet = P.y + P.h, L = lev(K), on = o.w > 0, q = b.item, i; b.t++;
        if (!b.on) { if (sec === 4 && P.onGround) { b.on = true; b.t = 0; o.w = Math.min(o.w, 0.12); o.words = []; SAY(o, 10, 7, function () { K.say('KINAN', 'Good evening, sir! You are... sitting in the lamp.', 2.6); K.say('MR. SAM', 'His house is too small, so he took mine. Find him a bigger one. Quietly. He is shy.', 3.4); }); } return; }
        if (o.won) { WON(o, K, b); return; }
        /* the beam that runs over the top, left to right: it waits for him, and it comes back at once for whoever stands on the shelf */
        if (b.round === 2) { var s = o.on, sp = 0.0125 * [0.8, 1, 1.3][L]; if (s && s.run != null && b.sweep > s.run + 0.25) sp *= [0.15, 0.35, 0.7][L]; if (!s && P.onGround && cx < 460 && feet < FL - 70) { sp = 0; if (b.sweep > 0.3 || b.sweep < 0) { b.sweep = 0; o.steps.forEach(function (z) { if (z.run > 1) z.lit = Math.min(z.lit, 10); }); } } if (on) b.sweep += sp; if (b.sweep > 4.6) b.sweep = -1.2; }
        ITEM(o, K, b, q, feet); if (!on) b.hurry = 0;
        for (i = 0; i < b.round; i++) { var z = b.items[i]; if (z.st === 'rest') { z.x += z.vx; z.vx *= 0.9; } }
        /* him */
        if (b.st === 'home') {
          b.x = HX; b.y = FL - 16; b.f = cx < HX ? -1 : 1; var close = sec === 4 && on && Math.abs(cx - HX) < 84 && feet > FL - 30 && !P.dead;
          if (b.clawT > 0) { b.clawT++; var warn = Math.round([64, 46, 38][L]); if (b.clawT === warn) { K.noise(0.1, { filter: 'lowpass', freq: 700, vol: 0.16 }); K.tone(140, 0.12, { type: 'square', vol: 0.07, slide: 70 }); if (Math.abs(cx - (HX + b.cside * 58)) < 27 && feet > FL - 14) { if (K.tough.soft) { P.vx = b.cside * 3.4; P.vy = -3; K.snd.boing(); } else K.hurt({ x: HX, y: FL - 20 }); } for (i = 0; i < 6; i++) K.part(HX + b.cside * 58 + (i - 3) * 5, FL - 2, { vx: (i - 3) * 0.3, vy: -1, g: 0.1, life: 16, size: 1, color: '#fff0d0' }); } if (b.clawT > warn + 70) b.clawT = 0; }
          else if (close) { b.clawT = 1; b.cside = cx < HX ? -1 : 1; K.pop(HX + b.cside * 30 - 4, FL - 52, '!', 40, '#ff7a6a'); K.tone(420, 0.1, { type: 'square', vol: 0.05, slide: 620 }); }
          if (on) b.t = 0; else if (q.st === 'floor' && b.t > 34) { go(b, 'out'); b.clawT = 0; if (b.round === 0 && K.once('fort-bare')) SAY(o, 3.2, 1.5, function () { K.say('KINAN', 'Oh! Sorry, sir. I did not see anything.', 2.4); }); K.tone(330, 0.12, { type: 'sine', vol: 0.06, slide: 440 }); } else if (q.st !== 'floor' && b.t % 260 === 120) { pop(o, K, '...', '#cfe0ff'); if (b.t > 380 && K.once('fort-peek' + b.round)) SAY(o, 6.4, 2, function () { K.say('MR. SAM', 'In the dark he comes out, if there is something new to look at. Wind her and look up.', 3); }); }
        } else if (b.st === 'out') {
          var sd = SIDE[b.round], tx = HX + sd * OUTX; b.f = sd; b.x += sd * [1.3, 1.6, 1.8][L]; b.y += ((Math.abs(b.x - HX) > 40 ? FL : FL - 16) - b.y) * 0.25; if (b.t % 14 === 0) K.tone(180 + (b.t % 28) * 3, 0.03, { type: 'square', vol: 0.02 }); if ((tx - b.x) * sd <= 0) { b.x = tx; go(b, 'look'); }
        } else if (b.st === 'look') {
          b.f = Math.floor(b.t / 90) % 2 ? -SIDE[b.round] : SIDE[b.round]; if (b.t % 150 === 30) K.pop(b.x - 2, FL - 66, '?', 44, '#cfe0ff'); if (b.t === 1 && K.once('fort-roll')) SAY(o, 3.8, 8, function () { K.say('MR. SAM', 'He sees no further than his nose. Roll it to him!', 2.6); }); if (b.t > [900, 640, 460][L]) { go(b, 'back'); b.tries++; pop(o, K, 'BRRR...', '#cfe0ff'); }
        } else if (b.st === 'back') { var d = HX - b.x; b.f = d < 0 ? -1 : 1; b.x += Math.sign(d) * Math.min(2.3, Math.abs(d)); b.y += ((Math.abs(b.x - HX) > 40 ? FL : FL - 16) - b.y) * 0.3; if (Math.abs(d) < 1) { go(b, 'home'); } }
        else if (b.st === 'try') TRY(o, K, b, q);
        if ((b.st === 'out' || b.st === 'look')) {
          if (q.st === 'floor' && Math.abs(q.x - b.x) < q.b + 24 && b.y > FL - 6) { go(b, 'try'); q.vx = 0; P.vx *= 0.3; }
          else if (Math.abs(cx - b.x) < 22 && feet > b.y - 40 && b.st !== 'try' && !(P.inv > 0)) { go(b, 'back'); P.vx = (cx < b.x ? -1 : 1) * 2.6; P.vy = -2.6; pop(o, K, 'EEP!', '#ffb0a0'); K.tone(900, 0.16, { type: 'sine', vol: 0.09, slide: 1500 }); }
        }
      }
    };
    /* what lies on the shelf, falls, rolls */
    function ITEM(o, K, b, q, feet) {
      var room = q.x < HX ? 1 : -1, c = { x: q.x, y: q.y - q.b, kLock: q.kLock, kN: q.kN }, hit = false; if (q.st === 'shelf' || q.st === 'hang' || q.st === 'floor') { hit = K.kicked(c, q.b * 2 + 12, q.b * 2 + 14); q.kLock = c.kLock; q.kN = c.kN; }
      if (q.st === 'shelf' && hit && Math.abs(feet - q.y) < 30) { q.st = 'fall'; q.vx = room * 1.5; q.vy = -2.4; K.noise(0.08, { filter: 'bandpass', freq: 900, vol: 0.1 }); K.pop(q.x - 10, q.y - 40, 'HUP!', 34, '#fff2c0'); }
      if (q.st === 'hang') { q.v += -q.sw * 0.02; q.v *= 0.985; q.sw += q.v; if (hit) { q.n++; q.v += (K.P.face < 0 ? -1 : 1) * 0.07; BONG(K, q.n > 1 ? 247 : 196); b.shake = 26; pop(o, K, q.n > 1 ? 'GRMPF!' : '...?!', '#ffb0a0'); if (q.n >= 2) { q.st = 'fall'; q.vx = 1.2; q.vy = -1.2; } } }
      if (q.st === 'fall') { q.vy = Math.min(7, q.vy + 0.28); q.x += q.vx; q.y += q.vy; q.a += q.vx * 0.09; if (q.x < XL + 20 || q.x > XR - 20) q.vx = -q.vx * 0.5; if (Math.abs(q.x - HX) < 50 && q.y > FL - 30) q.vx = -room * 1.4; if (q.y >= FL) { q.y = FL; if (q.vy > 2.4) { q.vy *= -0.36; q.k === 'bell' ? BONG(K, 165) : K.noise(0.16, { filter: 'bandpass', freq: q.k === 'conch' ? 500 : 1700, vol: 0.13 }); if (q.k === 'bucket') K.tone(620, 0.16, { type: 'square', vol: 0.05, slide: 300 }); K.haptic(14); } else { q.st = 'floor'; q.vy = 0; q.vx = q.k === 'bucket' ? -1.2 : 2.6; b.lie = 0; if (K.once('fort-item' + b.round)) { var r = b.round; SAY(o, r ? 2.6 : 3.8, 1.5, function () { if (r === 0) K.say('KINAN', 'Good evening, bucket. And now: lights out!', 2.4); else if (r === 1) K.say('KINAN', 'That was not quiet.', 2.2); else K.say('KINAN', 'Now THAT is a house.', 2.2); }); if (!r) K.toast(K.key('He comes out in the dark: <b>KICK</b> the <b>STOP</b> lever', 'He comes out in the dark. <b>X</b>: kick the <b>STOP</b> lever'), 3200); } } } }
      if (q.st === 'floor') { if (o.w > 0 && b.st === 'home' && ++b.lie > 420) b.hurry = 14;   /* (who does not find the STOP lever: the clock soon runs down by itself) */
        q.x += q.vx; q.a += q.vx / (q.b + 2); q.vx *= 0.955; if (Math.abs(q.vx) < 0.06) q.vx = 0; var lo = q.x < HX ? XL + q.b + 2 : HX + 34 + q.b, hi = q.x < HX ? HX - 34 - q.b : XR - q.b - 2; if (q.x < lo) { q.x = lo; q.vx = Math.abs(q.vx) * 0.4; } if (q.x > hi) { q.x = hi; q.vx = -Math.abs(q.vx) * 0.4; } if (q.x < HX && q.x < XL + 48 && q.vx < 0.7 && q.vx > -0.5) q.vx = 0.8; if (q.x > HX && q.x > XR - 48 && q.vx > -0.7 && q.vx < 0.5) q.vx = -0.8;   /* (it rolls back from the wall: there is always room behind it) */ if (hit) { q.vx = (K.P.face < 0 ? -1 : 1) * q.g; K.noise(0.1, { filter: 'bandpass', freq: 700, vol: 0.1 }); if (q.k === 'bell') BONG(K, 220); K.haptic(10); } }
    }
    function TRY(o, K, b, q) {
      var t = b.t, r = b.round, i; if (t === 1) { K.tone(392, 0.12, { type: 'sine', vol: 0.07 }); K.tone(523, 0.16, { type: 'sine', vol: 0.07, at: 0.12 }); pop(o, K, 'OH!', '#fff2c0'); }
      if (r === 0) {
        if (t === 60) { q.st = 'worn'; b.hat = 1; K.tone(300, 0.2, { type: 'square', vol: 0.05, slide: 180 }); } if (t === 96) pop(o, K, 'TOO SMALL', '#ffd27a'); if (t === 110) SAY(o, 3, 2, function () { K.say('MR. SAM', 'That is not a house. That is a hat.', 2.4); }); if (t === 140) { pop(o, K, 'NICE HAT', '#8ff06a'); } if (t > 190) { NEXT(o, b); }
      } else if (r === 1) {
        if (t === 50) { q.st = 'worn'; b.shell = 'bell'; b.bx = q.x; b.x = q.x; b.dir = -1; } if (t >= 70 && t < 240) { b.x += b.dir * 2; if (b.x < HX + 62) b.dir = 1; if (b.x > XR - 26) b.dir = -1; if (t % 24 === 0) { BONG(K, [196, 220, 247][(t / 24) % 3 | 0]); K.pop(b.x - 14, FL - 62, 'BONG', 26, '#ffe08a'); } if (Math.abs(K.cx() - b.x) < 20 && K.P.y + K.P.h > FL - 34 && !(b.bump > 0)) { b.bump = 40; K.P.vx = (K.cx() < b.x ? -1 : 1) * 3; K.P.vy = -4; K.snd.boing(); } if (b.bump > 0) b.bump--; }
        if (t === 120) SAY(o, 2.6, 1.5, function () { K.say('KINAN', 'Too big! And too loud!', 2); }); if (t === 240) { b.shell = null; q.st = 'rest'; q.x = b.x; q.vx = 2; BONG(K, 131); pop(o, K, 'TOO BIG', '#ffd27a'); } if (t === 252) SAY(o, 6, 4, function () { K.say('MR. SAM', 'I hear nothing now. That is all right. I am seventy-four, I have heard most of it.', 3); }); if (t > 270) NEXT(o, b);
      } else {
        if (t === 50) { b.x = q.x; q.st = 'worn'; b.shell = 'conch'; for (i = 0; i < 3; i++) K.tone(260 + i * 60, 0.1, { type: 'sine', vol: 0.06, at: i * 0.14 }); } if (t === 110) { [523, 659, 784, 1047, 1319].forEach(function (f, j) { K.tone(f, 0.4, { type: 'sine', vol: 0.07, at: j * 0.09 }); }); K.sparks(b.x, FL - 40, 30, ['#ffb0d0', '#fff2c0', '#ffffff']); pop(o, K, 'JUST RIGHT!', '#ffb0d0'); K.candles(10, b.x, FL - 60); } if (t > 140) { o.won = 1; o.w = 1; b.st = 'happy'; b.t = 0; K.haptic(30); }
      }
    }
    function NEXT(o, b) { b.round++; b.item = b.items[b.round]; b.st = 'back'; b.t = 0; b.hurry = 0; b.sweep = -1; }
    /* the light goes out over the sea, and four boats blink back */
    function WON(o, K, b) {
      var w = ++o.won; if (w === 1) o.words = []; if (w === 40) SAY(o, 2.6, 2, function () { K.say('MR. SAM', 'And... there she goes.', 2); }); if (w === 62) { [131, 196, 262, 392].forEach(function (f, i) { K.tone(f, 1.6, { type: 'triangle', vol: 0.06, at: i * 0.05 }); }); K.noise(0.8, { filter: 'lowpass', freq: 500, vol: 0.08 }); }
      BOATS.forEach(function (q, i) { if (w === BLINK(i) + 1) { [0, 0.25, 0.5].forEach(function (a) { K.tone(q[2], 0.2, { type: 'sine', vol: 0.08, at: a }); }); K.tone(q[2] / 2, 0.7, { type: 'sine', vol: 0.04 }); } });
      /* the door opens before the last boat has answered: from the gallery they are nicer still */
      if (w === 220) { for (var c = 46; c <= 47; c++) K.wall(c, -51, -49, false); b.open = true; K.tone(330, 0.3, { type: 'triangle', vol: 0.06, slide: 660 }); K.pop(45 * T - 20, FL - 62, 'THE DOOR!', 70, '#ffe08a'); }
      if (w === 130) SAY(o, 6, 5, function () { K.say('KINAN', 'A boat! It blinked! It blinked back!', 2.2); K.say('MR. SAM', 'They do that. It means good evening.', 2.4); });
      if (K.cx() > 48 * T && K.once('fort-mom')) SAY(o, 7.6, 9, function () { K.say('MOM', 'I climbed all this way to sit down. And he got there first. He has TEN legs. What does he need a chair for?', 4); });
      if (K.cx() > 52 * T && K.once('fort-end')) SAY(o, 2.4, 10, function () { K.say('KINAN', 'Good evening, sea.', 2); });
    }

    /* ---- him, painted ---- */
    function claw(P, x, y, f, big, open) { var O = '#5a1c16', C = '#f0683e', s = big ? 1.5 : 1, u = function (a) { return x + a * s * f; }; P.poly(O, [u(-4), y + 4 * s, u(-5), y - 5 * s, u(2), y - 11 * s, u(9), y - 10 * s, u(12), y - 3 * s - open * 2, u(5), y - 2 * s, u(12), y + 1 * s + open, u(6), y + 6 * s]); P.poly(C, [u(-3), y + 3 * s, u(-3), y - 4 * s, u(2), y - 9 * s, u(8), y - 8 * s, u(10), y - 4 * s - open * 2, u(3), y - 2 * s, u(10), y + 1 * s + open, u(5), y + 4 * s]); P.R('#ffb08a', u(f > 0 ? 0 : 3), y - 7 * s, 3 * s, 2); P.R('#fff0e0', u(f > 0 ? 8 : 10), y - 6 * s, 2, 2); }
    function legs(P, x, y, t, walk, w) { for (var i = 0; i < 3; i++) for (var f = -1; f <= 1; f += 2) { var a = walk ? Math.sin(t / 4 + i * 2 + f) * 3 : 0, bx = x + f * (6 + i * 5), kx = bx + f * (7 + i * 2) + a, ky = y - 13 + i; P.ln('#5a1c16', bx, y - 10, kx, ky, 4); P.ln('#5a1c16', kx, ky, kx + f * 3, y, 4); P.ln('#f0683e', bx, y - 10, kx, ky, 2); P.ln('#d84a2c', kx, ky, kx + f * 3, y - 1, 2); } void w; }
    function face(P, x, y, f, t, mood) {   /* two eyes on stalks, a small mouth. mood: 0 calm 1 shy 2 grumpy 3 happy */
      var O = '#5a1c16', bl = t % 170 < 7, s = Math.sin(t / 31) * 1.4; [[-8, 0], [7, 1.3]].forEach(function (q, i) { var ex = x + q[0] + s * 0.5, ey = y - 21 + (mood === 1 ? 5 : 0) + Math.sin(t / 27 + q[1]) * 1.2; P.ln(O, x + q[0] * 0.7, y - 5, ex, ey + 3, 5); P.ln('#f0683e', x + q[0] * 0.7, y - 5, ex, ey + 3, 3); P.disc(O, ex, ey, 6); P.disc('#ffffff', ex, ey, 5); if (bl) { P.disc('#f0683e', ex, ey, 5); P.R(O, ex - 4, ey, 8, 1); } else { P.disc('#1b1220', ex + f * 2, ey + (mood === 1 ? 1 : 0), 2.4); P.R('#ffffff', ex + f * 2 - 1, ey - 2, 1, 1); if (mood === 2) { P.R('#f0683e', ex - 5, ey - 5, 10, 3); P.ln(O, ex - 5, ey - 2 - (i ? 0 : 1) + (i ? 1 : -1), ex + 5, ey - 2 + (i ? -1 : 1), 2); } if (mood === 3) { P.R('#f0683e', ex - 5, ey + 2, 10, 4); P.R(O, ex - 4, ey + 1, 8, 1); } } });
      if (mood === 3) { P.R(O, x - 4, y - 1, 9, 1); P.R(O, x - 5, y - 2, 1, 1); P.R(O, x + 5, y - 2, 1, 1); } else if (mood === 2) { P.R(O, x - 3, y - 1, 7, 1); P.R(O, x - 4, y, 1, 1); P.R(O, x + 4, y, 1, 1); } else P.R(O, x - 1, y - 1, 3, 2); P.ln('#ff9a7a', x - 4, y - 4, x - 13, y - 12 + s, 1); P.ln('#ff9a7a', x + 4, y - 4, x + 13, y - 12 - s, 1);
    }
    function trunk(P, x, y) { var O = '#5a1c16'; P.oval(O, x, y - 12, 17, 11); P.oval('#f0683e', x, y - 12, 16, 10); P.oval('#ff9468', x - 2, y - 15, 11, 5); P.R('#ffc0a0', x - 7, y - 18, 7, 2); P.R('#d84a2c', x - 11, y - 6, 22, 2); }
    function towel(P, x, y, t) { var s = Math.sin(t / 9); for (var i = 0; i < 6; i++) P.R(i % 2 ? '#ffffff' : '#4a9ac8', x - 11, y - 14 + i * 3, 21 + (i === 5 ? s : 0), 3); P.R('#23304a', x - 12, y - 15, 23, 1); }
    function bare(P, x, y, f, t, walk, hat, mood) {   /* without a house: a soft pink tail, and a towel */
      P.oval('#8a4a58', x - f * 19, y - 12, 12, 9); P.oval('#ffb8b0', x - f * 19, y - 12, 11, 8); P.oval('#ffd8d0', x - f * 21, y - 15, 5, 3); P.oval('#8a4a58', x - f * 29, y - 19, 6, 6); P.oval('#ffb8b0', x - f * 29, y - 19, 5, 5); legs(P, x, y, t, walk); towel(P, x - f * 18, y - 3, t); trunk(P, x, y); claw(P, x - f * 15, y - 9, -f, false, 0); claw(P, x + f * 20, y - 11 + Math.sin(t / 14) * 1.5, f, true, 1); face(P, x + f * 2, y - 15, f, t, mood == null ? 1 : mood); if (hat) bucketHat(P, x + f * 2, y - 51, t);
    }
    function bucketPic(P, x, y, a) { var c = Math.cos(a), s = Math.sin(a), q = function (u, v) { return [x + u * c - v * s, y - 9 + u * s + v * c]; }, L = function (l) { var r = []; l.forEach(function (p) { var z = q(p[0], p[1]); r.push(z[0], z[1]); }); return r; }; P.poly('#3a1a22', L([[-11, -11], [11, -11], [8, 10], [-8, 10]])); P.poly('#c83a30', L([[-10, -10], [10, -10], [7, 9], [-7, 9]])); P.poly('#ffffff', L([[-9, -4], [9, -4], [8, 2], [-8, 2]])); P.poly('#e8705c', L([[-10, -10], [-6, -10], [-4, 9], [-7, 9]])); P.poly('#6a2420', L([[-10, -10], [10, -10], [10, -8], [-10, -8]])); }
    function bucketHat(P, x, y, t) { P.poly('#3a1a22', [x - 13, y + 8, x + 13, y + 8, x + 9, y - 12, x - 9, y - 12]); P.poly('#c83a30', [x - 12, y + 7, x + 12, y + 7, x + 8, y - 11, x - 8, y - 11]); P.poly('#ffffff', [x - 11, y + 3, x + 11, y + 3, x + 10, y - 3, x - 10, y - 3]); P.poly('#e8705c', [x - 12, y + 7, x - 8, y + 7, x - 5, y - 11, x - 8, y - 11]); P.R('#3a1a22', x - 14, y + 7, 28, 2); void t; }
    function bellPic(P, x, y, a, s) { s = s || 1; var c = Math.cos(a), n = Math.sin(a), H = 30 * s, L = function (l, k) { var r = []; l.forEach(function (p) { var u = p[0] * s * k, v = (p[1] * k) * s + H / 2; v = v - H; r.push(x + u * c - v * n, y - H / 2 + H / 2 + u * n + v * c); }); return r; }, B = [[-4, -15], [4, -15], [8, -9], [10, 4], [16, 12], [16, 15], [-16, 15], [-16, 12], [-10, 4], [-8, -9]]; P.poly('#4a2f10', L(B, 1.09)); P.poly('#d89a34', L(B, 1)); P.poly('#ffe08a', L([[-6, -8], [-2, -9], [-4, 8], [-9, 9]], 1)); P.poly('#a86c1c', L([[-15, 11], [15, 11], [15, 14], [-15, 14]], 1)); }
    function conchPic(P, x, y, f, k) {   /* the great pink conch: its spire behind, the pink lip in front. x: the middle, y: the floor */
      k = k || 1; var O = '#7a3a48', q = function (l) { var r = []; l.forEach(function (p) { r.push(x + p[0] * f * k, y + p[1] * k); }); return r; };
      P.poly(O, q([[-46, -22], [-40, -30], [-34, -28], [-32, -40], [-25, -38], [-21, -52], [-12, -47], [-4, -60], [4, -50], [18, -50], [32, -38], [36, -22], [30, -8], [16, 1], [-12, 1], [-28, -8], [-40, -14]]));
      P.poly('#f4d0a8', q([[-44, -22], [-40, -28], [-33, -26], [-31, -38], [-25, -36], [-20, -50], [-12, -45], [-4, -57], [3, -48], [17, -48], [30, -37], [34, -22], [28, -9], [15, -1], [-12, -1], [-27, -9], [-39, -15]])); P.poly('#ffe8c8', q([[-30, -36], [-25, -34], [-20, -47], [-12, -43], [-4, -54], [2, -46], [14, -46], [6, -34], [-12, -30], [-30, -26]])); P.poly('#d8a07c', q([[-39, -15], [-27, -9], [-12, -1], [15, -1], [22, -5], [0, -10], [-20, -16]]));
      [[-34, -27, -30, -10], [-24, -36, -18, -6], [-11, -45, -4, -4]].forEach(function (l) { var a = q([[l[0], l[1]], [l[2], l[3]]]); P.ln('#c88a68', a[0], a[1], a[2], a[3], 2); }); P.poly('#c8486a', q([[6, -46], [18, -48], [30, -37], [34, -22], [28, -9], [15, -1], [6, -8], [2, -26]])); P.poly('#ff8fae', q([[8, -43], [18, -45], [28, -35], [31, -22], [26, -11], [15, -4], [8, -10], [5, -26]])); P.poly('#ffc4d2', q([[16, -43], [26, -34], [29, -22], [25, -12], [20, -10], [24, -24], [20, -36]])); P.poly('#a83a5a', q([[8, -36], [14, -34], [16, -20], [12, -8], [8, -12], [6, -26]]));
    }
    /* the lamp glass: a beehive of glass rings in brass. f: how bright */
    function lens(P, x, y, f, inside, t) {
      var h = 84, i, r; for (i = 0; i < h; i++) { r = 31 * Math.pow(Math.sin(0.55 + i / h * 2.05), 0.8); P.R('#1c3a4a', x - r - 2, y - i - 1, r * 2 + 4, 1); } for (i = 1; i < h - 1; i++) { r = 31 * Math.pow(Math.sin(0.55 + i / h * 2.05), 0.8); var k = i % 6, c = P.mix(k < 2 ? '#c8f4ee' : k < 4 ? '#7ac8cc' : '#4a98a8', k < 2 ? '#fffbe0' : '#ffdc8a', f * 0.86); P.R(c, x - r, y - i - 1, r * 2, 1); P.R(P.mix('#ffffff', '#ffffff', 0), x - r + 4, y - i - 1, k < 3 ? 4 : 2, 1); P.R(P.mix('#2f7088', '#e8a850', f), x + r - 5, y - i - 1, 4, 1); }
      if (inside) { P.g.globalAlpha = 0.22 + f * 0.5; P.oval('#5a2a3a', x, y - 24, 18, 16); P.R('#5a2a3a', x - 9, y - 56, 4, 24); P.R('#5a2a3a', x + 5, y - 56, 4, 24); P.disc('#5a2a3a', x - 7, y - 57, 5); P.disc('#5a2a3a', x + 7, y - 57, 5); P.g.globalAlpha = 1; } [18, 48, 72].forEach(function (q) { r = 31 * Math.pow(Math.sin(0.55 + q / h * 2.05), 0.8); P.R('#5a3a18', x - r - 2, y - q - 2, r * 2 + 4, 5); P.R('#e8b04a', x - r - 1, y - q - 1, r * 2 + 2, 3); P.R('#fff0b8', x - r - 1, y - q - 1, r * 2 + 2, 1); }); P.R('#5a3a18', x - 13, y - h - 5, 26, 7); P.R('#e8b04a', x - 12, y - h - 4, 24, 4); P.disc('#5a3a18', x, y - h - 8, 5); P.disc('#e8b04a', x, y - h - 8, 4); void t;
    }
    M.mid = function (o, K) {
      var P = K.pen, b = o.boss, X = K.X, t = o.t, f = o.glow, i; if (!K.seen(XL, XR - XL) || K.camY > FL + 20) return;
      /* the lamp's foot */
      var px = X(33 * T); P.R(INK, px - 3, FL - 17, 70, 18); P.R('#6a5a80', px - 2, FL - 16, 68, 16); P.R('#9a8ab4', px - 2, FL - 16, 68, 3); for (i = 0; i < 4; i++) P.R('#4a3a5e', px + 4 + i * 17, FL - 11, 10, 8); P.R(BRASS, px - 2, FL - 12, 68, 1);
      /* the door to the gallery */
      if (!b.open) { var dx = X(46 * T); P.R(INK, dx, -816, 32, 48); P.R('#4a6a7a', dx + 2, -814, 28, 46); P.R('#6f93a4', dx + 2, -814, 28, 2); P.R('#6f93a4', dx + 2, -814, 2, 46); for (i = 0; i < 4; i++) { P.R(INK, dx + 5, -810 + i * 12, 2, 2); P.R(INK, dx + 25, -810 + i * 12, 2, 2); } P.disc(INK, dx + 16, -798, 8); P.disc('#2a3a7a', dx + 16, -798, 6); P.R('#8fb8e8', dx + 12, -801, 3, 2); P.R(BRASS, dx + 6, -786, 3, 8); }
      /* the rope of the bell */
      var q = b.items[1]; if (q.st === 'hang') { P.ln(INK, X(q.x), -976, X(q.x) - Math.sin(q.sw) * 60, q.y - 28, 3); P.ln('#d8b078', X(q.x), -976, X(q.x) - Math.sin(q.sw) * 60, q.y - 28, 1); bellPic(P, X(q.x) - Math.sin(q.sw) * 70, q.y, q.sw); if (b.round === 1 && t % 60 < 30) P.star('#ffffff', X(q.x) + 9, q.y - 26, 1); }
      b.items.forEach(function (q, n) { if (q.st === 'worn' || q.st === 'hang') return; var x = X(q.x), y = q.y; if (q.k === 'bucket') bucketPic(P, x, y, q.st === 'shelf' ? 0 : q.a); else if (q.k === 'bell') bellPic(P, x, y, q.st === 'rest' ? 0.5 : Math.sin(q.a) * 0.9); else conchPic(P, x, y, -1, 0.72); if (n === b.round && q.st === 'shelf' && t % 80 < 14) P.star('#ffffff', x + 8, y - 24, 2); });
      var home = b.st === 'home'; lens(P, X(HX), FL - 16, o.won ? 1 : f * (home ? 1 : 0.6), home && !o.won, t);
      if (home) { var y = FL - 16, sh = b.shake > 0 ? Math.sin(b.shake) * 2 : 0; if (b.shake > 0) b.shake--; var peek = f < 0.3; legs(P, X(HX) + sh, y + 1, t, false); trunk(P, X(HX) + sh, y + 2); face(P, X(HX) + sh, y - 3, b.f, t, peek ? 0 : 2); var ct = b.clawT, wn = [64, 46, 38][lev(K)], cs = b.cside; claw(P, X(HX) - cs * 24 + sh, y - 3, -cs, false, 0); if (ct > 0) { var up = ct < wn ? Math.min(1, ct / 14) : Math.max(0, 1 - (ct - wn) / 3), ax = X(HX) + cs * (24 + 32 * (ct < wn ? 0.75 : ct > wn + 30 ? Math.max(0, 1 - (ct - wn - 30) / 30) : 1)), ay = y - 4 - up * 34 + (ct < wn && ct > 20 ? Math.sin(ct) * 1.4 : 0) + (ct >= wn ? 14 : 0); P.ln('#5a1c16', X(HX) + cs * 14, y - 9, ax - cs * 6, ay, 7); P.ln('#f0683e', X(HX) + cs * 14, y - 9, ax - cs * 6, ay, 4); claw(P, ax, ay, cs, true, 2); } else claw(P, X(HX) + cs * 26 + sh, y - 4, cs, true, Math.sin(t / 20) > 0.7 ? 2 : 0); if (b.hat) bucketHat(P, X(HX), FL - 108, t); }
      else {
        var x = X(b.x), walk = b.st === 'out' || b.st === 'back', y2 = Math.round(b.y); if (b.st === 'happy' || b.shell === 'conch') { var h = b.st === 'happy' ? Math.abs(Math.sin(t / 16)) * 3 : 0; conchPic(P, x + 12, y2 - h, -1, 1.12); legs(P, x - 14, y2, t, false); trunk(P, x - 14, y2 + 1 - h); claw(P, x + 2, y2 - 8 - h, 1, false, 0); claw(P, x - 38, y2 - 14 - h - Math.max(0, Math.sin(t / 16)) * 10, -1, true, 2); face(P, x - 16, y2 - 14 - h, -1, t, 3); if (b.hat) bucketHat(P, x - 16, y2 - 53 - h, t); }
        else if (b.shell === 'bell') { legs(P, x, y2, t, true); bellPic(P, x, y2 - 6 - (t % 8 < 4 ? 1 : 0), Math.sin(t / 5) * 0.12, 1.55); }
        else { bare(P, x, y2, b.f, t, walk, b.hat, b.st === 'try' ? 0 : 1); }
      }
      if (o.won) { /* everybody moves up one */ var w = o.won; [['bucket', 150], ['pot', 230], ['thimble', 300], ['cup', 360]].forEach(function (q, i) { if (q[0] === 'cup') return; var hx = Math.min(470 - i * 26, 390 + (w - q[1]) * 0.7); if (w < q[1]) return; hermit(P, X(hx), FL, t, hx < 470 - i * 26, q[0], 1); }); }
      if (b.open || K.cx() > 47 * T) { var gx = 53 * T; P.g.globalAlpha = 1; chairPic(P, X(gx), FL); hermit(P, X(gx) - 1, FL - 13, t, false, 'cup', -1); K.person('mom', gx + 30, FL, {}); o.chairOff = true; K.person('sam', 49 * T + 4, FL, { wave: true }); }
    };
    M.front = function (o, K, over) {
      var P = K.pen, b = o.boss, X = K.X, g = K.ctx, f = o.glow * over; if (!K.seen(XL, XR - XL) || o.sec < 4) return;
      if (o.won) { if (over < 1 || o.won < 50) return; f = Math.min(1, (o.won - 50) / 40); g.save(); g.globalCompositeOperation = 'lighter'; P.glow(WARM, X(HX), FL - 60, 190, 0.6 * f); if (!K.lite) P.glow('#fff2c8', X(HX), FL - 60, 70, 0.7 * f); g.restore(); return; } g.save(); g.beginPath(); g.rect(X(XL), -976, XR - XL, FL + 976); g.clip(); g.globalCompositeOperation = 'lighter';
      if (f > 0.02) { P.glow(WARM, X(HX), FL - 60, 150, 0.36 * f); if (!K.lite) P.glow('#fff2c8', X(HX), FL - 74, 50, 0.4 * f); var tg = []; if (b.round === 2) { var u = b.sweep; tg.push([480 + u * 54, -896]); } else if (b.round === 1) tg.push([(o.t % 330) / 330 < 0.46 ? 622 : 694, -826]); else tg.push([478, -822]); if (M.shown(o, { r: [b.round] })) tg.forEach(function (q) { b.tx = b.tx == null ? q[0] : b.tx + (q[0] - b.tx) * 0.12; b.ty = b.ty == null ? q[1] : b.ty + (q[1] - b.ty) * 0.12; var dx = b.tx - HX, dy = b.ty - (FL - 60); wedge(g, X(HX), FL - 60, X(HX + dx * 1.5), FL - 60 + dy * 1.5, 8, 56, WARM, 0.5 * f); wedge(g, X(HX), FL - 60, X(HX + dx * 1.5), FL - 60 + dy * 1.5, 4, 24, '#fff2c8', 0.34 * f); }); }
      if (o.moon > 0.05) { wedge(g, X(XR), -980, X(XL + 40), FL, 40, 120, MOON, (over < 1 ? 0.07 : 0.2) * o.moon); } g.restore();
      if (over < 1 && b.clawT > 0 && b.clawT < [64, 46, 38][lev(K)] && Math.floor(b.clawT / 5) % 2) P.R('#ff7a6a', X(HX + b.cside * 58) - 26, FL - 1, 52, 2);
    };
    M.over = function (o, K) {
      var b = o.boss, P = K.pen; if (o.sec !== 4 || o.won || !b.on) return; var q = b.item, x = K.X(b.x), y = (b.st === 'home' ? FL - 128 : FL - 82) + Math.round(Math.sin(o.t / 24) * 1.5); if (b.st === 'try' || b.hat && b.st === 'home') y -= b.hat && b.st === 'home' ? 6 : 0; if (b.st === 'try') return;
      /* what he dreams of: a house, and how big */
      P.R(INK, x - 13, y - 16, 27, 19); P.R('#fffaf0', x - 12, y - 15, 25, 17); P.R(INK, x - 2, y + 3, 5, 2); P.R('#fffaf0', x - 1, y + 2, 3, 2); for (var i = 0; i < 3; i++) { var done = i < b.round, cx = x - 7 + i * 7; P.poly(done ? '#c8b8c8' : '#e8506a', [cx - 3, y - 6, cx, y - 11, cx + 3, y - 6]); P.R(done ? '#c8b8c8' : '#e8506a', cx - 2, y - 6, 5, 5); if (done) P.ln('#7a6a7a', cx - 3, y - 1, cx + 3, y - 11, 1); } void q;
    };
    return M;
  }

  /* ---- the outside, on the ground ------------------------------------------------------------------------------------------------------------------------------- */
  function OUTSIDE() {
    var A = typeof self === 'undefined' || !self.KV_SEA ? null : self.KV_SEA.art, INK = '#2a1a2c', dock = function (x0, w) { return { at: [x0, 10], w: w * 16, h: 16, m: [4, 4, 4, 66], in: 'mid', paint: function (P, W) { var i; for (i = 0; i <= w; i += Math.max(2, w - 1)) A.post(P, Math.min(W - 4, 4 + i * 16), 6, 76, 16, '#8a6250'); P.R(INK, -2, -1, W + 4, 15); for (i = 0; i * 8 < W; i++) { P.R(['#c08a62', '#b27c56', '#cc966c'][i % 3], i * 8, 0, 7, 7); P.R('#f0bc8c', i * 8, 0, 7, 1); P.R('#7a4c36', i * 8 + 3, 3, 1, 1); } P.R('#6a4030', 0, 8, W, 5); P.R('#8a5a44', 0, 8, W, 1); } }; };
    return [
      /* Mr. Sam's house: pink, with a lamp in the window, and his washing: striped, what else */
      { at: [14, 4], w: 112, h: 96, m: [10, 40, 10, 0], in: 'back', paint: function (P) { A.palm(P, 104, 96, 104, -16, { leaf: '#2a6a58' }); A.palm(P, -2, 96, 74, 14, { leaf: '#2a6a58' }); A.house(P, 14, 96, 74, 46, { wall: '#ff9f98', roof: '#e8e0ee', door: '#3f8fb0', shut: '#fff4e2', glass: '#ffd27a', porch: true, rh: 24 }); P.glow('#ffd27a', 38, 72, 30, 0.6); P.R(INK, 70, 14, 9, 14); P.R('#c86a5a', 71, 15, 7, 13); [[6, '#ff6a9a'], [90, '#ff6a9a'], [96, '#ffb04a'], [2, '#ffb04a']].forEach(function (q) { for (var i = 0; i < 9; i++) P.disc(i % 3 ? '#2f7a56' : '#3f9a68', q[0] + (i * 7) % 13 - 5, 94 - (i * 5) % 11, 3); for (i = 0; i < 6; i++) P.R(q[1], q[0] + (i * 5) % 14 - 6, 84 + (i * 7) % 10, 2, 2); }); }, live: function (P, t) { var s = Math.sin(t / 40); for (var i = 0; i < 3; i++) P.R('rgba(255,240,230,' + (0.3 - i * 0.09) + ')', 72 + s * i * 2 + i * 2, 6 - i * 8 - (t / 6) % 8, 5 + i * 2, 4 + i); } },
      dock(0, 5), dock(9, 5),
      { at: [5, 10], w: 64, h: 16, m: [2, 60, 2, 20], in: 'mid', float: true, paint: function (P) { A.dinghy(P, 12, 17, 40, '#e8506a', '#fff4e2'); P.R('#8a5c34', 28, 9, 12, 2); P.ln('#8a5c34', 20, 10, 48, 2, 2); P.R('#c89a5c', 46, 0, 6, 4); } },
      /* a lantern on the dock's end, lobster traps, a rope */
      { at: [0, 6], w: 60, h: 64, m: [2, 10, 20, 0], in: 'mid', paint: function (P) { P.R(INK, 63, 14, 5, 50); P.R('#8a6250', 64, 15, 3, 49); P.R(INK, 60, 2, 11, 14); P.R('#ffd27a', 61, 4, 9, 10); P.R('#fff6d8', 63, 6, 5, 6); P.R(INK, 62, 0, 7, 3); P.glow('#ffd27a', 65, 9, 34, 0.7); for (var k = 0; k < 2; k++) { var y = 50 - k * 13, x = 6 + k * 3; P.R(INK, x - 1, y - 1, 26, 15); P.R('#b07a4a', x, y, 24, 13); for (var i = 0; i < 6; i++) P.R('#6a4430', x + 3 + i * 4, y + 2, 2, 9); P.R('#e0a870', x, y, 24, 1); } P.oval(INK, 40, 60, 9, 4); P.oval('#d8b078', 40, 59, 8, 3); P.oval('#8a6a4a', 40, 59, 4, 1); } },
      { at: [9, 7], w: 90, h: 48, m: [2, 6, 2, 0], in: 'mid', paint: function (P) { P.R(INK, 60, 2, 30, 17); P.R('#fff4e2', 61, 3, 28, 15); P.R('#d8382c', 61, 3, 28, 3); P.text('LIGHT', 65, 9, INK, 1); P.R(INK, 74, 19, 3, 29); P.R('#8a6250', 75, 19, 1, 29); P.R(INK, 8, 34, 12, 14); P.R('#5a7a9a', 9, 35, 10, 12); P.R('#8fb0c8', 9, 35, 3, 12); P.R(INK, 7, 32, 14, 3); } }
    ];
  }
  /* under the tower: old rock, and Mr. Sam's cellar with the oil, where the small hermit crabs live */
  /* deeper still (tall screens): sand and old reef on the sea's side, rock under the tower, all of it going to sleep */
  function UNDER(K) {
    if (K.camY + K.H < 240) return; var W0 = 88 * T, H0 = 240, im = bake(K, 'under', W0, H0, function (P, W, H, paper) {
      var r = P.rnd(9), i, x, y, edge = function (y) { return 14 * T + 1 + Math.sin(y / 17) * 1.5 + Math.sin(y / 41 + 1) * 1.5; };
      P.fadeV(0, 0, W, H, paper ? ['#cfdccf', '#a8b8bc', '#7f86a0', '#54507a'] : ['#c4d8d0', '#94aab8', '#66709a', '#443f6c']);
      for (i = 0; i < 9; i++) for (x = 0; x < 20 * T; x += 2) { y = 14 + i * 24 + Math.sin(x / 31 + i * 1.7) * 5; P.R(P.fade(i % 2 ? '#ffffff' : '#3a4a7a', 0.16), x, y, 2, i % 2 ? 2 : 5); }
      for (i = 0; i < 30; i++) { x = r(13 * T); y = 6 + r(H - 30); P.oval(P.fade('#fff6e4', 0.4), x, y, 3 + r(4), 2); P.R(P.fade('#5a6a8a', 0.4), x - 2, y + 2, 5, 1); }
      for (y = 0; y < H; y += 2) { x = Math.round(edge(y) / 2) * 2; var g = y / H; P.R(P.mix(paper ? '#7a5a7a' : '#6a5070', paper ? '#443a62' : '#3a305a', g), x, y, W - x, 2); P.R(P.fade('#2a1c3c', 0.5), x - 2, y, 3, 2); P.R(P.fade('#c8a8b0', 0.5 * (1 - g)), x + 1, y, 2, 2); }
      for (i = 0; i < 130; i++) { y = r(H); x = edge(y) + 8 + r(W - 15 * T); P.R(P.fade(r() < 0.45 ? '#c8a8b0' : '#1c1234', 0.2 * (1 - y / H * 0.6)), x, y, 10 + r(34), 2 + r(2)); }
      for (i = 0; i < 20; i++) { y = 8 + r(150); x = 16 * T + r(W - 18 * T); P.disc(P.fade('#d8b8b8', 0.6), x, y, 4); P.disc('#5a4468', x, y, 3); P.disc(P.fade('#d8b8b8', 0.6), x, y, 1); }
      /* a burrow with somebody asleep in it, and the root of the tower */
      P.oval('#2a1c3c', 18 * T, 34, 17, 10); P.oval('#1c1230', 18 * T, 36, 14, 7); P.poly(P.fade('#1c1234', 0.35), [24 * T, 0, 45 * T, 0, 43 * T, 40, 26 * T, 40]); for (i = 0; i < 9; i++) { P.R(P.fade('#1c1234', 0.4), 26 * T + i * 32, 4 + i % 2 * 14, 28, 12); P.R(P.fade('#c8a8b0', 0.25), 26 * T + i * 32, 4 + i % 2 * 14, 28, 1); }
    });
    K.ctx.drawImage(im, K.X(0), 240); if (K.camY + K.H > 480) K.pen.R(K.paper ? '#443a62' : '#3a305a', 0, 480, K.W, K.camY + K.H - 480); if (K.seen(17 * T, 40)) hermit(K.pen, K.X(16 * T + 6), 283, 0, false, 'shell', 1);
  }
  function CELLAR(o, K) {
    UNDER(K); var x0 = 14 * T, w = 60 * T; if (!K.seen(x0, w) || K.camY + K.H < 160) return; var im = bake(K, 'cellar', w, 80, function (P, W, H, paper) {
      var r = P.rnd(5), i, X = function (c) { return (c - 14) * T; }; P.fadeV(0, 0, W, H, paper ? ['#9a7a8a', '#7a5a7a', '#5a4468'] : ['#8a6e80', '#6a5070', '#4a3a5c']); for (i = 0; i < 150; i++) { var x = r(W), y = 10 + r(68), l = 8 + r(26); P.R(P.fade(r() < 0.5 ? '#c8a8b0' : '#2a1c3c', 0.22), x, y, l, 2); } for (i = 0; i < 26; i++) { x = r(W); y = 18 + r(52); P.disc('#c8a8a8', x, y, 3); P.disc('#7a5a72', x, y, 2); P.R('#e8d0c8', x - 1, y - 2, 2, 1); }
      for (i = 0; i < X(22) + 4; i += 16) { P.R(INK, i, 0, 16, 9); P.R(['#e8c8a8', '#dcb898', '#f0d4b4'][(i / 16 | 0) % 3], i + 1, 0, 15, 7); P.R('#fff0d8', i + 1, 0, 15, 1); } for (i = X(48); i < W; i += 16) { P.R(INK, i, 0, 16, 7); P.R('#4a7a6a', i, 0, 16, 5); P.R('#7ab08a', i, 0, 16, 1); }
      /* the cellar */
      P.R(INK, X(25), 14, 20 * 16, 56); P.R('#3a2a44', X(25) + 2, 16, 20 * 16 - 4, 52); for (y = 18; y < 66; y += 8) for (i = 0; i < 20; i++) P.R('#4a3856', X(25) + 4 + i * 16 + (y % 16 ? 6 : 0), y, 13, 6); P.R('#8a6a4a', X(25) + 2, 62, 20 * 16 - 4, 6); P.R('#c89a68', X(25) + 2, 62, 20 * 16 - 4, 1);
      for (i = 0; i < 5; i++) { x = X(27) + i * 19; P.R(INK, x - 1, 39, 18, 23); P.R(['#c83a30', '#3f8fb0', '#c83a30', '#e8b04a', '#3f8fb0'][i], x, 40, 16, 21); P.R('#ffffff', x, 48, 16, 4); P.R(P.lit('#c83a30', 0.3), x, 40, 3, 1); P.R(INK, x, 45, 16, 1); P.R(INK, x, 56, 16, 1); } P.R(INK, X(38), 34, 40, 3); P.R('#a8744a', X(38), 34, 40, 1); [0, 11, 22, 31].forEach(function (q, i) { P.R(INK, X(38) + q, 24, 8, 10); P.R(['#ffd27a', '#8fd8e8', '#ff9f98', '#a8e0a0'][i], X(38) + q + 1, 25, 6, 9); }); P.R(INK, X(35) + 6, 14, 2, 10); P.R('#ffe9a8', X(35) + 3, 24, 8, 8); P.glow(WARM, X(35) + 7, 28, 56, 0.55);
      void H;
    });
    K.ctx.drawImage(im, K.X(x0), 160); var P = K.pen, t = o.t; ['cup', 'pot', 'shell', 'thimble', 'shell'].forEach(function (h, i) { var a = t / 150 + i * 1.3; hermit(P, K.X(34 * T + i * 15) + Math.sin(a) * 9, 222, t + i * 7, Math.abs(Math.cos(a)) > 0.3, h, Math.cos(a) > 0 ? 1 : -1); });
  }
  SEA.place(304, null, function (scene, A) {
    scene.floor = { dry: '#4a3a5c', wet: '#e6dccc' };
    /* the evening clouds: none touches the picture's top row (held upright the original look draws that row on up to the top of the screen) */
    scene.layers.forEach(function (q) { if (q.drift) q.paint = function (P, w) { var r = P.rnd(3); for (var i = 0; i < 6; i++) { var x = i * w / 6 + r(40), y = r(-90, 26); A.cloud(P, x, y < -14 ? y : 32 + (y + 14) * 0.3, 46 + r(56), '#ffd0c0'); } }; });
    return scene;
  });
})();
