/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-8 THE TIDE RACE (the Exuma sandbars, four in the afternoon). The bars are only there at low
   tide, and the tide is coming in: THE CHASE of this world. A bright rolling line of water comes from behind, with Mom's chair riding on it and a crab in the
   chair. Four stretches, a high bar with a flag between them: run the sand; slam a sluice open and ride away on its water; dive a channel, against the stream
   above, with the stream below; leap from eagle ray to eagle ray. At the end Captain Ruth's sloop lies dry on the sand and WAITS for the tide.
   Caught: he floats, a ray takes him on her back to the last bar, no heart lost, and the tide comes a little slower.
   How it is built: one toy, `race`. The risen tide is one body of water from the level's left edge to its front F; the channels ahead of it lie low until it is
   there. The front keeps near him (never far, hardly ever quite here). The ground is written with flat() and to(), and every place in it has a name: at.pond. */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  var ground = [], cur = -2, at = {},
    flat = function (n, name) { if (name) at[name] = ground.length; for (var i = 0; i < n; i++) ground.push(cur * 16); },
    to = function (r, half) { var d = (r > cur ? 1 : -1) * (half ? 0.5 : 1); while (cur !== r) { cur += d; ground.push(cur * 16); } };
  /* the start: a high bar, and the first run over the sand */
  flat(6); to(-1, 1); flat(5); to(-2, 1); flat(8, 'edge0'); to(3); flat(9, 'a1');
  to(5); flat(3, 'pool1'); to(3); flat(7, 'log'); to(2, 1); flat(6, 'rocks'); to(3, 1); flat(5); to(5); flat(4, 'pool2'); to(3);
  flat(6, 'buoy'); to(4, 1); flat(8, 'boat'); to(3, 1); flat(7, 'arch'); to(1, 1); flat(4, 'dune'); to(6); flat(19, 'posts'); to(3); flat(6, 'dry'); to(5); flat(7, 'pool3'); to(2); flat(5, 'steps'); to(-2); flat(12, 'bar1');
  /* the pond, its gate and the way the water goes */
  to(2); flat(5, 'foot'); flat(3, 'wall1'); flat(3, 'wall2'); flat(2, 'wall3'); to(-3); flat(11, 'pond'); to(-4); flat(4, 'gate');
  to(-2, 1); flat(6, 'g1'); to(1); flat(8, 'g2'); to(0, 1); flat(3, 'ramp1'); to(3); flat(7, 'g3'); to(2, 1); flat(6, 'g4'); to(5); flat(7, 'g5');
  to(4, 1); flat(6, 'g6'); to(3, 1); flat(4, 'ramp3'); to(9); flat(8, 'hole'); to(5); flat(8, 'g7'); to(8); flat(7, 'g8'); to(6, 1); flat(6, 'g9'); to(3); flat(3, 'ramp2');
  to(-2); flat(12, 'bar2');
  /* the channel */
  to(13); flat(86, 'deep'); to(-2); flat(12, 'bar3');
  /* the open water, and the rays */
  to(14); flat(84, 'open'); to(3); flat(20, 'sloop'); to(5); flat(24, 'sail'); to(-2); flat(20, 'end');
  var COLS = ground.length;
  var A1 = at.a1, LOW = 4, r = function (n, c, row, dc, f) { var L = []; for (var i = 0; i < n; i++) L.push([Math.floor(c + i * (dc || 2)), Math.round(row - (f || 0) * Math.sin(i / Math.max(1, n - 1) * Math.PI))]); return L; };
  var ROCKS = [
    [at.rocks, 1, at.rocks + 1, 1], [at.rocks + 2, -1, at.rocks + 4, 1], [at.arch + 1, -2, at.arch + 6, -1],
    [at.wall1, 0, at.wall1 + 2, 1], [at.wall2, -3, at.wall2 + 2, 1], [at.wall3, -6, at.wall3 + 1, 1],
    [at.deep + 5, 1, at.deep + 9, 7], [at.deep + 19, 9, at.deep + 21, 12], [at.deep + 26, 1, at.deep + 30, 8], [at.deep + 33, 9, at.deep + 39, 9], [at.deep + 39, 10, at.deep + 39, 12], [at.deep + 42, -1, at.deep + 46, 5], [at.deep + 42, 10, at.deep + 46, 12],
    [at.deep + 55, 1, at.deep + 57, 8], [at.deep + 63, 7, at.deep + 65, 12], [at.deep + 71, 1, at.deep + 77, 7]
  ];
  var CAVE = [at.deep + 33, 10, at.deep + 38, 12];   /* a den with a door of sea grass */
  var POSTS = [[2, 3, 3], [6, 2, 7], [10, 3, 11], [14, 1, 15]].map(function (q) { return [at.posts + q[0], q[1], at.posts + q[2], 5]; });   /* what the sea has left of an old dock */
  var DOCK = [[at.gate - 6, -6, at.gate - 1, -6]], LOG = [[at.log + 3, 2, at.log + 4, 2]], BOAT = [[at.boat + 2, 2, at.boat + 5, 3]], GATE = { c0: at.gate, c1: at.gate, r0: -11, r1: -5 };
  var candles = [].concat(
    [[12, -4], [14, -4]], r(3, A1 + 4, 1), r(4, at.pool1 - 2, 1, 2, 2), r(3, at.log + 2, 1, 1.5, 1), r(3, at.rocks + 2, -3, 1), r(5, at.pool2 - 2, 2, 2, 3), r(3, at.boat + 2, 0, 1.5), r(4, at.arch, -4, 2), r(3, at.arch + 1, 2, 2), [[at.posts + 2, 1], [at.posts + 6, 0], [at.posts + 10, 1], [at.posts + 14, -1]], r(4, at.posts + 1, 5, 5), r(5, at.pool3 - 1, 2, 2, 3), [[at.bar1 + 3, -4], [at.bar1 + 5, -4]],
    [[at.wall1 + 1, -2], [at.wall2 + 1, -5]], r(3, at.pond + 1, -4, 2), r(4, at.g1 + 1, -4, 1.5, 1), r(4, at.g2 + 1, -1, 1.5, 0), r(4, at.g3 - 2, -1, 2, 2), r(4, at.g4 + 1, 0, 1.5, 0), r(4, at.g5 - 2, 2, 2, 1), r(4, at.g6, 1, 1.5, 0), r(5, at.hole - 5, 0, 2.5, 2), r(4, at.g7 + 1, 2, 1.5, 1), r(4, at.g8, 5, 1.5, 1), r(3, at.ramp2 + 3, -2, 2, 1),
    r(4, at.deep - 9, 6, 2, -2), r(4, at.deep + 5, 10, 2), r(4, at.deep + 20, 7, 2, 1), r(4, at.deep + 33, 7, 2), r(4, at.deep + 44, 8, 2), r(3, at.deep + 55, 11, 2), r(4, at.deep + 61, 5, 2, 1), r(4, at.deep + 71, 10, 2), r(4, at.deep + 85, 7, 2, 2), [[at.bar3 + 3, -4], [at.bar3 + 5, -4]],
    r(9, at.bar3 + 20, -4, 8), r(4, at.bar3 + 88, -5, 5), r(5, at.sail + 1, -3, 5, 1)
  );
  KinanLevels.register({
    id: '12-8', world: 12, slot: 9, name: 'THE TIDE RACE', theme: 308, up: 12, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: COLS, heights: ground,
    spawn: { col: 3, row: -3 }, goal: { col: at.end + 9, row: -3 }, s2checkpoints: [[3, -2], [at.bar1 + 4, -2], [at.bar2 + 3, -2], [at.bar3 + 4, -2]],
    solid: ROCKS.concat(POSTS, LOG, BOAT, DOCK, [[GATE.c0, GATE.r0, GATE.c1, GATE.r1]]), tiles: { shelf: r(3, at.buoy + 3, -6, 1) }, foes: [], candles: candles,
    goldenCandle: { col: CAVE[2] - 1, row: 12 },
    secrets: [{ kind: 'visible', col: at.buoy + 4, row: -7, prize: 'heart+candles' }, { kind: 'hidden', col: CAVE[2] - 1, row: 12, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: at.g3 + 1, row: -5, prize: 'heart+candles' }],
    talk: [
      [5, 'KINAN', 'Good morning, Captain Ruth! What a big beach!'],
      [6, 'CAPTAIN RUTH', 'It is four in the afternoon. My boat is at the other end. You have until the tide comes.'],
      [7, 'KINAN', 'When does it come?'],
      [8, 'CAPTAIN RUTH', 'You are standing in it.'],
      [20, 'MOM', 'No people. No pigs. No doors. One chair.'],
      [at.bar1 + 3, 'MOM', 'Did my chair come past here?'],
      [at.bar1 + 4, 'KINAN', 'It is right behind me. It is winning.'],
      [at.foot + 1, 'KINAN', 'A pond on a hill? And a gate that says SLAM.'],
      [at.bar2 + 5, 'DAD', 'I asked the sea how it was. It just waved.'],
      [at.bar2 + 7, 'KINAN', 'Dad. RUN.'],
      [at.bar2 + 11, 'KINAN', 'The top is running the wrong way! Down at the bottom it goes MY way.'],
      [at.bar3 + 4, 'DR. NIA', 'The eagle rays are going out to deep water. I asked them to go slowly. They did not write it down.'],
      [at.bar3 + 5, 'KINAN', 'Good afternoon, rays! Are you going my way?'],
      [at.end + 4, 'MOM', 'My chair! You came BACK!']
    ],
    sea: {
      water: [[0, 0, COLS - 1, 14, 'tide'], [at.pool1 - 2, LOW, at.pool1 + 4, 14], [at.pool2 - 2, LOW, at.pool2 + 5, 14], [at.posts - 2, LOW, at.posts + 20, 14], [at.pool3 - 2, LOW, at.pool3 + 8, 14], [at.hole - 5, LOW, at.hole + 11, 14], [at.pond - 5, -5, at.gate - 1, -4], [at.bar2 + 12, LOW, at.bar3 - 1, 14], [at.bar3 + 12, LOW, at.sloop, 14], [at.sail - 2, LOW, at.end, 14]],
      folk: [[9, -2, 'ruth', { wave: true }], [at.bar2 + 6, -3, 'dad'], [at.bar3 + 6, -3, 'nia', { wave: true }]],
      grass: [[CAVE[0] - 3, CAVE[0] + 1, 13, 34], [at.deep + 1, at.deep + 4, 13, 12], [at.deep + 47, at.deep + 54, 13, 12], [at.deep + 66, at.deep + 72, 13, 16], [at.open + 6, at.open + 16, 14, 18], [at.open + 30, at.open + 44, 14, 16], [at.open + 62, at.open + 72, 14, 20]],
      fish: [[at.deep + 2, 9, 'silver', 9, 40], [at.deep + 15, 11, 'yellow', 7, 40], [at.deep + 23, 6, 'blue', 6, 30], [at.deep + 37, 7, 'striped', 6, 40], [at.deep + 51, 9, 'silver', 9, 40], [at.deep + 60, 6, 'yellow', 7, 40], [at.deep + 80, 9, 'blue', 8, 40], [at.open + 10, 10, 'blue', 8, 60], [at.open + 36, 9, 'yellow', 8, 60], [at.open + 58, 11, 'silver', 10, 60], [at.open + 74, 9, 'striped', 7, 60]],
      bubbles: [[at.deep + 13, 12, 170, 100], [at.deep + 31, 12, 170, 40], [at.deep + 49, 12, 190, 90], [at.deep + 68, 12, 170, 60], [at.deep + 81, 12, 190, 130]],
      currents: [[at.deep - 6, LOW, at.deep + 87, 6, -1.15, 0], [at.deep, 9, at.deep + 30, 12, 1.35, 0], [at.deep + 40, 9, at.deep + 85, 12, 1.35, 0]],
      hide: LOG.concat(POSTS, BOAT, DOCK, [[GATE.c0, GATE.r0, GATE.c1, GATE.r1]]),
      get things() { return SEA ? THINGS() : []; },
      toys: [['race', { at: [0, COLS - 1] }]]
    }
  });
  if (!SEA) return;

  /* ---- NUMBERS ------------------------------------------------------------------------------------------------------------------------------------ */
  var T = 16, TY = 4, LOWY = LOW * T + 4, min = Math.min, max = Math.max, abs = Math.abs, round = Math.round, floor = Math.floor, sin = Math.sin, clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  /* the four stretches. bar: where the ray puts him down again; from: here the tide waits; go: he passes this and it comes; to: the next high bar */
  var ACTS = [
    { bar: [18, -2], from: 24.5 * T, go: (A1 + 5) * T, to: at.bar1 * T, k: 1, mid: { at: (at.dune + 1) * T, bar: [at.arch + 3, -2], from: (at.arch + 1) * T, go: (at.arch + 9) * T } },
    { bar: [at.bar1 + 6, -2], from: (at.bar1 + 12) * T, go: (at.foot + 1) * T, to: at.bar2 * T, k: 1 },
    { bar: [at.bar2 + 6, -2], from: (at.bar2 + 12) * T, go: (at.bar2 + 19) * T, to: at.bar3 * T, k: 0.92, mid: { at: (at.deep + 49) * T, bar: [at.deep + 43, -1], from: (at.deep + 42) * T, go: (at.deep + 49) * T } },
    { bar: [at.bar3 + 8, -2], from: (at.bar3 + 12) * T, go: (at.bar3 + 16) * T, to: at.sloop * T, k: 0.84 }
  ];
  /* a long stretch has a dry rock half way: who has been past it is brought back to there, not to the start */
  function leg(o) { var A = ACTS[o.act]; return A && A.mid && o.half ? { bar: A.mid.bar, from: A.mid.from, go: A.mid.go, to: A.to, k: A.k } : A; }
  var SPEED = { easy: [1.2, 0.5, 250, 44], medium: [1.85, 0.8, 215, 26], hard: [2.35, 1.35, 170, 14] };   /* the front: its pace, its pace when it is close, how far it stays behind him, how long he may be in it */
  var DECK = { x: (at.sloop + 5) * T, y: 12, w: 118 }, SAIL = (at.end - 4) * T - 118;
  var level = function () { return self.KV_SEA && KIT && KIT.tough ? KIT.tough.soft ? 'easy' : KIT.tough.more ? 'hard' : 'medium' : 'medium'; }, KIT = SEA.kit;
  /* how high the ground is at x (px): the slopes too, the walls not */
  function groundY(x) { var c = clamp(floor(x / T), 0, COLS - 1), h = ground[c], q = c ? ground[c - 1] : h, d = h - q; return d ? q + d * clamp((x - c * T) / T, 0, 1) : h; }

  /* ---- THE TIDE ----------------------------------------------------------------------------------------------------------------------------------- */
  function build(d, base, K) {
    var S = K.S, o = { t: 0, act: 0, st: 'calm', F: -60, v: 0, L: TY, lick: 0, wetT: 0, caught: 0, mercy: 1, c: null, chair: 0, gate: 0, pond: 0, ride: null, rays: [], fin: 0, said: {}, joy: [], joyN: 0, wait: [] };
    o.b = S.bodies[0]; o.low = S.bodies.slice(1).map(function (b) { return { b: b, x0: b.x0, x1: b.x1, y0: b.y0 }; }); var n = Math.ceil((o.b.x1 - o.b.x0) / 4) + 1; o.b.h = new Float32Array(n); o.b.v = new Float32Array(n); o.b.x1 = o.b.x0; o.pondB = o.low.filter(function (q) { return q.y0 < 0; })[0];
    o.deck = K.pad(DECK.w, { x: DECK.x, y: DECK.y, look: 'none', own: true, f: function (m) { m.x = o.boat ? o.boat.x : DECK.x; m.y = o.boat ? o.boat.y : DECK.y; } }); o.boat = { x: DECK.x, y: DECK.y, tilt: 1, v: 0, st: 0, t: 0 };
    raysBuild(o, K); return o;
  }
  function start(o, K) {
    var A = leg(o); o.st = 'run'; o.t0 = 0; o.F = max(o.F, A.from); o.v = 0.5; o.wetT = 0; K.haptic(20); rumble(K, 1);
    if (o.act === 0 && !o.chair) { o.chair = 1; }
    if (!o.said['a' + o.act]) { o.said['a' + o.act] = 1; K.toast(['<b>THE TIDE!</b> ' + K.key('▶', '▶') + ' Run!', '<b>HERE IT COMES!</b> Up, over the wall', '<b>DIVE!</b> Down at the bottom the water goes your way', '<b>JUMP</b> onto the rays! From one back to the next'][o.act], 2600); }
  }
  function rumble(K, v) { K.noise(0.7, { filter: 'lowpass', freq: 420, vol: 0.1 * v }); K.noise(0.5, { filter: 'bandpass', freq: 1500, vol: 0.05 * v }); }
  function tide(o, K) {
    var P = K.P, cx = K.cx(), A = leg(o), b = o.b, sp = SPEED[level()], want, gap = cx - o.F, i; o.t++; if (o.act < 3 && !P.dead && o.st !== 'back' && !o.ride && cx > ACTS[o.act].to + 13 * T) { o.act++; o.half = 0; o.st = 'calm'; o.F = ACTS[o.act].from - 10; o.v = 0; o.L = TY; A = ACTS[o.act]; gap = cx - o.F; }
    if (o.st === 'calm' && A && cx > A.go && !P.dead) start(o, K);
    if (o.st === 'run') {
      if (ACTS[o.act].mid && !o.half && cx > ACTS[o.act].mid.at) { o.half = 1; A = leg(o); K.pop(P.x - 14, P.y - 24, 'HALF WAY!', 50, '#eafffb'); }
      o.t0++; var base = sp[0] * A.k * o.mercy, dry = !K.q.in && !o.ride && !o.on, far = sp[2] * (o.ride ? 0.72 : 1);
      want = gap > far ? base + (gap - far) * 0.022 : gap < 64 ? sp[1] * o.mercy : base; if (o.t0 < 50) want = min(want, 1.2); if (held(o, K)) want = 0.1;
      o.v += (clamp(want, 0, 6.4) - o.v) * 0.06; if (dry && gap < -26) o.v = min(o.v, 0);   /* he stands on something high: it stays round him and waits */
      o.F += o.v; if (gap > 620) o.F = cx - 620;
      if (o.t % 34 === 0) rumble(K, clamp(1.15 - gap / 330, 0.12, 1));
      if (cx > A.to + 14 && (o.act === 3 || P.y < 8 && P.onGround) && !o.ride) { o.st = 'calm'; o.act++; o.half = 0; o.mercy = 1; o.v = max(o.v, 2); if (o.act < 4) { K.toast('<b>HIGH AND DRY.</b> ' + ['One stretch done', 'Two stretches done', 'Three stretches done'][o.act - 1], 1800); K.snd.bell(392 + o.act * 60); } }
      else if (!P.dead) {   /* does it have him? */
        if (o.ride ? gap < -8 : o.on ? false : K.q.in && gap < 4) { o.wetT += gap < -70 ? 4 : 1; if (o.wetT > sp[3] || o.ride) caught(o, K); } else if (o.wetT > 0) o.wetT--;
      }
    } else if (o.st === 'calm') {   /* it runs on to the bar and once round it, and there it waits */
      var goal = A ? A.from - 10 : 0; if (!A) o.F = min((COLS + 40) * T, o.F + o.v); else if (o.F < goal) { o.v = o.act === 0 ? 0 : clamp(o.v + 0.02, 2.2, 5); o.F = min(goal, o.F + o.v); } else o.v = 0;
    }
    /* how high it stands: at the pond it climbs after him, until he has opened the gate */
    if (o.act === 1 && !o.gate && o.st === 'run') o.F = min(o.F, at.wall3 * T + 8);
    var up = o.act === 1 && o.st === 'run' && !o.gate && cx > at.wall1 * T ? -4 * T : TY; if (o.act === 1 && o.gate) o.L += clamp(min(TY, groundY(o.F) - 26) - o.L, -1.5, 1.5); else o.L += clamp(up - o.L, up < o.L ? -0.1 * (level() === 'easy' ? 0.6 : level() === 'hard' ? 1.4 : 1) * o.mercy : -9, 0.24);
    b.x1 = clamp(o.F, b.x0 + 1, (COLS + 40) * T); b.y0 = o.L;
    for (i = 0; i < o.low.length; i++) { var q = o.low[i]; if (q === o.pondB) { q.b.y0 = q.y0 + o.pond; q.b.x1 = q.x1; if (o.pond > 26) q.b.x1 = q.b.x0; continue; } q.b.x0 = max(q.x0, min(o.F, q.x1)); }
  }
  /* the cave at the bottom of the channel, and the channel marker: the tide has the good manners to wait */
  function held(o, K) { var x = K.cx() / T, y = K.cy() / T; return o.act === 2 && x > CAVE[0] - 1.5 && x < CAVE[2] + 1.5 && y > 10; }
  /* ---- CAUGHT: he floats, a ray comes up under him and takes him back ---------------------------------------------------------------------------- */
  var CATCH = [['RAY? ...HELLO?', 'The ray says nothing. She has done this before'], ['HELLO AGAIN!', 'Back to the bar. It comes a little slower now'], ['TAXI!', 'The rays are very patient']];
  function caught(o, K) {
    var P = K.P, q = K.q, A = leg(o), d = abs(P.x - A.bar[0] * T), n = o.caught++; o.st = 'back'; o.ride = null; o.on = null; o.c = { t: 0, n: round(clamp(d / 9.5, 84, 150)), x: P.x, y: P.y, x1: A.bar[0] * T + 3, y1: A.bar[1] * T - P.h, F: o.F, L: o.L }; o.mercy = max(0.55, o.mercy * 0.88); q.dash = 0; P.slam = null;
    K.snd.ride(); K.splash(P.x, 5, true); K.pop(P.x - 26, P.y - 24, CATCH[n % 3][0], 70, '#eafffb'); K.toast(CATCH[n % 3][1], 2400);
  }
  function carry(o, K) {
    var C = o.c, P = K.P, q = K.q, f = min(1, ++C.t / C.n), e = f * f * (3 - 2 * f), sea = C.L - 12 + sin(C.t / 7) * 3, rise = clamp(C.t / 16, 0, 1), last = clamp((f - 0.86) / 0.14, 0, 1);
    P.x = C.x + (C.x1 - C.x) * e; P.y = (C.y + (sea - P.h - C.y) * rise) * (1 - last) + (C.y1 - sin(last * Math.PI) * 26) * last; P.vx = P.vy = q.vx = q.vy = q.ox = q.oy = 0; q.in = null; q.breath = 1; q.under = 0; P.s2swim = false; P.onGround = false; P.face = f > 0.9 ? 1 : -1; P.inv = max(P.inv, 12); K.input.jumpBuf = K.input.fireBuf = 0; P.kickCd = 2;
    C.rx = P.x + P.w / 2 - last * 40; C.ry = sea * (1 - last) + (C.L + 16) * last; if (C.t % 3 === 0 && !last) { K.dent(C.rx, 1, 7); K.part(C.rx + 18, C.L, { vx: 1.6, vy: -1.4, g: 0.14, life: 20, size: 1, color: '#eafffb' }); }
    o.L += (TY - o.L) * 0.07; o.F += (leg(o).from - 10 - o.F) * (0.02 + f * 0.09); if (f >= 1) { P.y = C.y1; P.onGround = true; o.c = null; o.st = 'calm'; o.F = leg(o).from - 10; o.v = 0; undo(o, K); }
    return true;
  }
  /* what he had done in this stretch starts afresh */
  function undo(o, K) { if (o.act === 1) { o.gate = 0; o.pond = 0; for (var c = GATE.r0; c <= GATE.r1; c++) K.set(GATE.c0, c, 5); } o.ride = null; o.on = null; o.wetT = 0; }

  /* ---- THE SLUICE: he slams it open, and rides away on the pond ------------------------------------------------------------------------------------- */
  var PLATE = { x: (at.gate - 3) * T + 8, y: -6 * T }, STUMPS = [[at.g1 + 2, 0], [at.g2 + 1.5, 0], [at.g2 + 6.5, 0], [at.g3 + 4, 1], [at.g4 + 3.5, 0], [at.g5 + 1, 0], [at.g5 + 5.5, 1], [at.g6 + 3, 0], [at.g7 + 2, 0], [at.g7 + 6, 0], [at.g8 + 3, 1], [at.g9 + 2.5, 0]];   /* what lies in the way of the water: 0 a rock (JUMP), 1 a fence of driftwood (KICK or JUMP) */
  function gate(o, K) {
    var P = K.P, on = P.onGround && abs(K.cx() - PLATE.x) < 50 && abs(P.y + P.h - PLATE.y) < 5; if (o.gate) { o.gate++; o.pond += o.pond < 27 ? 0.1 : 0; return; }
    o.idle = on ? (o.idle || 0) + 1 : 0; if (o.idle === 100 || o.idle > 0 && o.idle % 420 === 0) K.toast('<b>' + K.key('JUMP', 'SPACE') + '</b>, and in the air ' + K.key('▼', '▼') + ': <b>SLAM!</b>', 2600);
    if (on && (o.slam && !P.slam && P.slamLand > 0 || K.kicked(PLATE, 40, 30))) {
      o.gate = 1; for (var c = GATE.r0; c <= GATE.r1; c++) K.set(GATE.c0, c, 0); K.snd.bell(196); K.tone(120, 0.4, { type: 'triangle', vol: 0.2, slide: 60 }); K.noise(1.2, { filter: 'lowpass', freq: 900, vol: 0.2 }); K.haptic(30); K.pop(PLATE.x - 22, PLATE.y - 34, 'WHOOOSH!', 60, '#eafffb');
      o.ride = { x: K.cx(), y: P.y + P.h, vy: -3.4, v: 0.6, t: 0, air: 9, hit: {}, bumps: 0, tilt: 0, z: 0 }; if (!o.said.ride) { o.said.ride = 1; K.toast('A DOOR IS A BOAT TOO! <b>JUMP</b> over the rocks', 2600); }
    }
    o.slam = P.slam;
  }
  function chute(x) { if (x <= (at.gate + 1) * T - 4) return -5 * T - 1; var y = groundY(x) - 7; return x > (at.hole - 6) * T && x < (at.hole + 12) * T ? min(y, LOWY - 4 + sin(x / 23) * 1.5) : y; }   /* on the ground, and over the lagoon on the water */
  function ride(o, K) {
    var R = o.ride, P = K.P, q = K.q, I = K.input, vT = { easy: 3.1, medium: 3.9, hard: 4.6 }[level()], f0, i; R.t++; R.v += (vT - R.v) * (R.v < 1.5 ? 0.02 : 0.035); if (R.hurt > 0) R.hurt--; R.x += R.v; R.vy += 0.3; R.y += R.vy; f0 = chute(R.x);
    if (R.y >= f0) { if (R.air > 10) { K.noise(0.25, { filter: 'bandpass', freq: 1300, vol: 0.1 }); R.land = 8; for (i = 0; i < 12; i++) K.part(R.x + (i - 6) * 3, f0 + 3, { vx: (i - 6) * 0.3, vy: -1.5 - i % 3, g: 0.16, life: 22, size: 2, color: i % 2 ? '#ffffff' : '#9ff0ea' }); } R.vy = min(R.vy, max(-5.2, (chute(R.x + 3) - f0) / 3 * R.v)); if (R.vy > 0) R.vy = min(R.vy, 0.6); R.y = f0; R.air = 0; } else R.air++;
    if (R.land > 0) R.land--; if (I.jumpBuf > 0 && R.air < 7) { I.jumpBuf = 0; R.vy = -5.5; R.air = 7; R.y -= 1; K.tone(300, 0.12, { type: 'square', vol: 0.05, slide: 620 }); } if (R.vy < -2.4 && !(I.jump || I.up) && R.air > 7 && R.t > 20) R.vy += 0.35;
    if (I.fireBuf > 0 && !(R.kick > 0)) { I.fireBuf = 0; R.kick = 16; K.noise(0.12, { filter: 'highpass', freq: 1200, vol: 0.1 }); } if (R.kick > 0) R.kick--;
    STUMPS.forEach(function (s, n) {
      var x = s[0] * T, y = groundY(x), h = s[1] ? 22 : 13; if (R.hit[n] || abs(R.x - x) > (s[1] && R.kick > 0 ? 24 : 13)) return;
      if (s[1] && R.kick > 0 && R.y > y - 46) { R.hit[n] = 2; K.pop(x - 12, y - 38, 'KRACK!', 44, '#ffe9b0'); K.noise(0.2, { filter: 'lowpass', freq: 1500, vol: 0.16 }); for (var j = 0; j < 14; j++) K.part(x, y - 12, { vx: 1 + j % 5, vy: -1 - j % 4, g: 0.18, life: 34, size: 2, color: j % 2 ? '#c99a62' : '#8a5f3a' }); return; }
      if (R.y > y - h && abs(R.x - x) < 11) { R.hit[n] = 1; R.bumps++; R.v = min(R.v, vT * 0.42); R.vy = -3.2; R.air = 7; R.y -= 1; R.hurt = 26; K.snd.bonk(); K.haptic(14); K.pop(R.x - 10, R.y - 40, s[1] ? 'CRUNCH' : 'BONK', 36, '#ffd9a0'); }
    });
    P.x = R.x - P.w / 2; P.y = R.y - P.h; P.vx = P.vy = 0; P.face = 1; P.onGround = R.air < 7; P.s2swim = false; q.in = null; q.lean = 0; q.leap = q.tip = false; P.slam = null; P.kickT = R.kick || 0; P.inv = max(P.inv, 2);
    if (o.t % 2 === 0) K.part(R.x - 14, R.y + 4, { vx: -0.6, vy: -0.8 - (o.t % 5) * 0.3, g: 0.12, life: 18, size: 2, color: o.t % 4 ? '#ffffff' : '#9ff0ea' });
    if (R.x > (at.bar2 - 1) * T) { o.ride = null; o.board = { x: R.x, y: R.y, vx: R.v, vy: -2, t: 0 }; P.vx = 3.1; P.vy = -5.4; P.onGround = false; P.kickT = 0; K.pop(R.x - 14, R.y - 40, R.bumps ? 'WHEEE!' : 'NOT ONE BUMP!', 60, '#ffe08a'); if (!R.bumps && K.once('clean')) K.candles(5, R.x, R.y - 30); return true; }
    return true;
  }

  /* ---- THE EAGLE RAYS: each has her own place in the sea and flies out of it when he comes; whoever swims there is lifted -------------------------- */
  var RAY0 = (at.bar3 + 17.5) * T, STEP = 118, RAYN = 14, FLY = { easy: 124, medium: 102, hard: 86 };
  function raysBuild(o, K) {
    for (var i = 0; i < RAYN; i++) (function (i) { var a = { i: i, x0: RAY0 + i * STEP, t: -1, cd: 0, x: 0, y: 999, tilt: 0 }; a.pad = K.pad(56, { x: a.x0, y: 400, look: 'none', own: true, f: function (m) { m.x = a.x - 26; m.y = a.y - 4; m.gone = a.t < 0 || a.y > LOWY - 2; } }); o.rays.push(a); })(i);
  }
  function rayAt(a, t, N) { var f = t / N; a.x = a.x0 + f * 92; a.y = LOWY + 6 - Math.pow(sin(min(1, max(0, f)) * Math.PI), 0.72) * (94 + (a.i % 3) * 6); a.tilt = f < 0.5 ? 1 - f * 2 : -(f - 0.5) * 2; }
  function rays(o, K) {
    var P = K.P, N = FLY[level()], cx = K.cx(), q = K.q, i, on = null; if (cx < (at.bar3 - 4) * T) return; var wetHere = q.in && o.act === 3;
    for (i = 0; i < o.rays.length; i++) {
      var a = o.rays[i], prev = o.rays[i - 1], sees = cx > a.x0 - (i ? 150 : 96) && cx < a.x0 + 60; if (a.cd > 0) a.cd--;
      if (a.t < 0) {
        var go = false; if (o.st !== 'back' && !a.cd && o.act >= 3) { if (prev && prev.ride) go = prev.t > N * 0.3; else if (sees) go = wetHere ? cx > a.x0 - 34 : P.onGround || i > 0 || cx > a.x0 - 70; }
        a.y = LOWY + 24 + sin(o.t / 30 + i * 2) * 4; a.x = a.x0 - 6 + sin(o.t / 44 + i) * 12; if (go) { a.t = 0; a.scoop = wetHere && abs(cx - a.x0) < 46; K.splash(a.x0, 5, true); K.noise(0.3, { filter: 'bandpass', freq: 1900, vol: 0.1 }); }
      } else {
        a.t++; rayAt(a, a.t, N); if (a.scoop && a.t < 40 && !P.dead) { q.in = null; P.s2swim = false; q.dash = 0; P.x += (a.x - P.w / 2 - P.x) * 0.3; P.y = a.y - 4 - P.h; P.vx = P.vy = q.vx = q.vy = 0; q.lean = 0; q.leap = q.tip = false; if (a.t > 7) { a.scoop = false; P.onGround = true; P.rideM = a.pad; if (!o.said.up) { o.said.up = 1; K.pop(P.x - 20, P.y - 22, 'UP YOU GO!', 60, '#eafffb'); } } }
        if (a.t >= N) { a.t = -1; a.cd = 46; a.ride = false; K.splash(a.x, 5, true); }
      }
      if (P.rideM === a.pad && P.onGround) { on = a; if (!a.ride) { a.ride = true; o.hops = (o.hops || 0) + 1; o.row = (o.row || 0) + 1; if (i === RAYN - 1 && o.row >= 10 && K.once('row')) { K.pop(P.x - 40, P.y - 34, 'RAY AFTER RAY AFTER RAY!', 90, '#ffe08a'); K.candles(6, a.x, a.y - 30); } K.tone(392 * Math.pow(1.0595, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31][min(13, i)]), 0.22, { type: 'triangle', vol: 0.12 }); K.sparks(a.x, a.y - 4, 6, ['#ffffff', '#9ff0ea']); } } else if (a.t < 0) a.ride = false;
    }
    o.on = on; if (q.in) o.row = 0;
  }
  /* rays that leap for joy: one beside his board on the lagoon, a whole family at the last bar, and round the boat on the way home */
  function leap(o, x, h, N, back) { o.joy.push({ x: x, t: 0, h: h, N: N, d: 100, back: back, n: o.joyN++ }); }
  function joy(o, K) {
    var cx = K.cx(), i, b = o.boat; if (o.ride && !o.said.joy && cx > (at.hole - 3) * T) { o.said.joy = 1; leap(o, (at.hole + 1) * T, 84, 92, 1); }
    if (!o.said.many && cx > (at.sloop - 9) * T) { o.said.many = 1; for (i = 0; i < 6; i++) o.wait.push([i * 13, (at.sloop - 17) * T + i * 30, 70 + (i * 37) % 50, i % 2]); }
    if (b.st === 2 && b.v > 1.2 && o.t % 34 === 0 && b.x < SAIL - 120) leap(o, b.x + (o.joyN % 2 ? 150 : 10) + (o.joyN * 31) % 40, 66 + (o.joyN * 17) % 40, 84, o.joyN % 3 !== 0);
    o.wait = o.wait.filter(function (w) { if (w[0]-- > 0) return true; leap(o, w[1], w[2], 92, w[3]); return false; });
    o.joy = o.joy.filter(function (a) { if (a.t === 0) { a.y0 = (o.F > a.x ? o.L : LOWY) + 8; if (K.seen(a.x, 60)) K.splash(a.x, 4, true); } a.t++; var f = a.t / a.N; a.px = a.x + a.d * f; a.py = a.y0 - Math.pow(sin(f * Math.PI), 0.8) * a.h; a.tilt = 1 - 2 * f; if (f >= 1) { if (K.seen(a.px, 60)) K.splash(a.px, 4, true); return false; } return true; });
  }
  function anyScoop(o) { return o.rays.some(function (a) { return a.scoop && a.t >= 0; }); }

  /* ---- THE END: a boat that waits for the tide -------------------------------------------------------------------------------------------------------- */
  function boat(o, K) {
    var b = o.boat, P = K.P, on = P.rideM === o.deck && P.onGround, cx = K.cx(); b.t++;
    if (b.st === 0 && o.act >= 4) { b.st = 1; b.t = 0; o.fin = 1; o.v = 1.2; }
    if (b.st === 1) {   /* the tide comes, and there is nowhere left to run */
      if (!b.t0 && (on || b.t > 900)) { b.t0 = b.t; if (on) { K.say('KINAN', 'Captain! RUN! The tide!', 1.9); K.say('CAPTAIN RUTH', 'Run? My boat is stuck in the sand. I have been WAITING for the tide.', 3.2); } }
      o.v = b.t0 ? 2.6 : 1.4; o.F = min(o.F, DECK.x - 70 + (b.t0 ? max(0, b.t - b.t0 - 200) * 2.6 : 0)); if (o.F > DECK.x + 70) { b.st = 2; b.t = 0; K.snd.breach(); rumble(K, 1.2); K.haptic(30); K.say('KINAN', 'How did you get here before me?', 2.2); K.say('CAPTAIN RUTH', 'I left on time.', 2.4); }
    }
    if (b.st >= 2) { b.tilt += (0 - b.tilt) * 0.05; var y = o.L - 17 + sin(o.t / 21) * 2; b.y += (y - b.y) * 0.08; if (b.st === 2 && b.t > 110) { b.v += ((on || cx > b.x + DECK.w + 70 || b.v > 0.2 && b.x > DECK.x + 30 ? 3.4 : 0) - b.v) * 0.02; if (b.x >= SAIL - 90) b.v *= 0.955; b.x += b.v; if (b.x >= SAIL || b.x > SAIL - 60 && b.v < 0.06) { b.st = 3; } } }
  }
  /* ---- MOM'S CHAIR: it rides on the wave, with a crab in it ------------------------------------------------------------------------------------------- */
  function chairPos(o) { var x0 = (A1 + 2.5) * T; if (!o.got) { if (o.chair && o.F > x0 + 12) o.got = 1; else return [x0, 3 * T, 0]; } if (o.fin && o.F > (at.end + 2) * T) { var u = max(0, (o.last || 0) - 78); return [(at.end + 6) * T + u * 2.3, -2 * T - (u ? 5 + abs(sin(u / 4)) * 4 : 0), 0]; } var h = groundY(o.F + 6) - o.L; if (h < 5) return [o.F - 10, groundY(o.F - 10) - abs(sin(o.t / 6)) * 3, sin(o.t / 6) * 0.2]; var s = h < 22 ? 0.6 : h < 46 ? 0.85 : 1.1; return [o.F - 16 * s, o.L - 18 * s + sin(o.t / 11) * 2, sin(o.t / 13) * 0.2 + 0.12]; }
  function faceY(x) { return max(-60, min(400, groundY(x))); }

  function pre(o, K) { tide(o, K); if (o.act === 3 || o.act === 4) rays(o, K); boat(o, K); joy(o, K); }
  function move(o, K) { if (o.st === 'back') return carry(o, K); if (o.ride) return ride(o, K); if (anyScoop(o)) return true; return false; }
  function tick(o, K) {
    var P = K.P; if (o.boing > 0) o.boing--; if (!P.dead && P.vy > 0.5 && !K.q.in && abs(K.cx() - BUOY.x) < 20 && P.y + P.h > buoyY(o) - 14 && P.y + P.h < buoyY(o) + 8) { P.vy = -10.2; P.onGround = false; P.cuttable = false; P.slam = null; P.stretch = 8; o.boing = 8; K.snd.boing(); K.pop(BUOY.x - 12, buoyY(o) - 26, 'BOING!', 34, '#ffd1c8'); }
    momTick(o); runners(o, K); gate(o, K); var b = o.board; if (b) { b.t++; b.x += b.vx; b.vx *= 0.96; b.vy += 0.25; b.y += b.vy; var g = groundY(b.x) - 5; if (b.y > g) { b.y = g; b.vy = 0; } }
    if (o.chair === 1) { o.chair = 2; }
    if (o.chair && !o.said.chair && o.F > (A1 + 1.5) * T) { o.said.chair = 1; K.say('MOM', 'MY CHAIR!', 1.8); K.say('KINAN', 'Mom! There is a crab in it!', 1.9); K.say('MOM', 'And he is SITTING!', 2); }
  }

  /* ---- THE PLACE (both looks): sand that the sea has laid down in beds, stone that is wet twice a day, and the Exuma water with its swirls ------------- */
  var CV = {}, cv = function (id, w, h, paint, wrap) { return CV[id] || (CV[id] = SEA.canvas(w, h, paint, 0, wrap)); }, hash = KIT.hash, mix = KIT.mix, lit = KIT.lit, fade = KIT.fade;
  var SAND = ['#f7e2b8', '#f2d9aa', '#eccf9c', '#f5debf'], EDGE = ['#fffdf2', '#fff1cf', '#f0d3a0'], DEEP = '#cf9488';
  /* one grain of the beach at (X, Y) of the level: which bed it lies in, and how deep under the open air */
  function bed(X, Y) { var v = (Y + sin(X / 78) * 11 + sin(X / 27 + 1.3) * 3.4) / 13, b = floor(v), f = v - b, h = hash(b, 11); return f < 0.15 ? 4 : h % 3 === 0 && floor((X * 0.55 + Y) / 5) % 2 ? 3 : h % 3; }
  function sandAt(X, Y) { var b = bed(X, Y), d = clamp((Y - groundY(X) - 14) / 210, 0, 1), k = Math.round(d * 7) / 7, c = b === 4 ? '#e2c090' : SAND[b]; return k ? mix(c, DEEP, k * 0.62) : c; }
  function sand(P, tx, ty, y0) {   /* y0(x): where the sand begins in this block */
    for (var x = 0; x < 16; x += 2) { var top = max(0, y0(x)), last = null, ys = top; for (var y = top; y < 16; y += 2) { var c = sandAt(tx * 16 + x, ty * 16 + y); if (c !== last) { if (last) P.R(last, x, ys, 2, min(16, y) - ys); ys = y; last = c; } } if (last) P.R(last, x, ys, 2, 16 - ys); }
    var h = hash(tx, ty + 60); if (y0(8) > 1) return; if (h % 9 === 2) { P.R('#fffaf0', 4 + h % 7, 7, 3, 2); P.R('#c08a78', 4 + h % 7, 9, 3, 1); } if (h % 13 === 5) { P.R('#f7a8a0', 3 + h % 8, 11, 2, 1); } if (h % 17 === 3) { P.disc('#fff6e4', 8, 8, 3); P.R('#d8b090', 8, 6, 1, 4); P.R('#d8b090', 6, 8, 4, 1); }
  }
  /* the stone: pale on top, and from the tide line down dark, with weed and little white barnacles */
  var isRock = function (tx, ty) { return ROCKS.some(function (q) { return tx >= q[0] && tx <= q[2] && ty >= q[1] && ty <= q[3]; }); };
  function stone(P, tx, ty, i) {
    var X0 = tx * 16, Y0 = ty * 16, x, y, low = ty >= 5; for (y = 0; y < 16; y += 2) for (x = 0; x < 16; x += 2) {
      var X = X0 + x, Y = Y0 + y, a = floor((X + sin(Y / 13) * 5) / 21), b = floor((Y + sin(X / 17) * 4 + (a % 2) * 7) / 15), h = hash(a, b), fx = (X + sin(Y / 13) * 5) / 21 - a, fy = (Y + sin(X / 17) * 4 + (a % 2) * 7) / 15 - b, wetness = clamp((Y - 6 + sin(X / 11) * 5) / 34, 0, 1), c = ['#e6dcc0', '#dacdaf', '#efe6cd'][h % 3];
      if (fx < 0.1 || fy < 0.13) c = '#a99a80'; else if (fy < 0.3 && fx > 0.16) c = lit(c, 0.35); else if (fy > 0.84) c = lit(c, -0.12); if (wetness > 0) c = mix(c, low ? '#8fb0a4' : '#8a9682', round(wetness * 3) / 3 * (low ? 0.5 : 0.62)); P.R(c, x, y, 2, 2);
    }
    var h2 = hash(tx, ty); if (!low && ty >= -1) for (x = h2 % 4; x < 16; x += 5) { P.R('#f7f4e6', x, 4 + (h2 >> x) % 9, 2, 2); P.R('#5f6a58', x, 5 + (h2 >> x) % 9, 1, 1); }
    if (i.l) { P.R(low ? '#d6ece2' : '#fff8e6', 0, 0, 2, 16); } if (i.r) { P.R('#8c7f72', 14, 0, 2, 16); }
    if (i.d) { P.R('#7a7270', 0, 13, 16, 3); if (ty > -3) for (x = 1; x < 16; x += 3) { var l = 3 + hash(tx * 16 + x, 3) % 9; P.R(x % 2 ? '#4f8a5e' : '#6aa86c', x, 15, 2, l); } }
    if (i.u) { P.R('#c2b592', 0, 4, 16, 2); P.R('#f6efd8', 0, 0, 16, 5); P.R('#ffffff', 0, 0, 16, 2); if (ty >= 0) for (x = h2 % 3; x < 16; x += 4) { P.R(x % 2 ? '#5f9a62' : '#7fb86e', x, 2, 3, 3 + (h2 >> x) % 4); } } return true;
  }
  function tile(P, t, tx, ty, i) {
    if (t === 7) { P.R('#5e3c22', 0, 0, 16, 8); P.R('#d8ab72', 0, 0, 16, 6); P.R('#f6d29a', 0, 0, 16, 2); P.R('#8a5f3a', 7, 1, 1, 5); P.R('#8a5f3a', 15, 1, 1, 5); return true; } if (t === 2) return false;
    if (i.slope) { sand(P, tx, ty, function (x) { return 16 - i.slope(x); }); for (var x = 0; x < 16; x++) { var q = i.slope(x); if (q <= 0) continue; var y = 16 - q; P.R(EDGE[2], x, y, 1, min(q, 8)); P.R(EDGE[1], x, y, 1, min(q, 6)); P.R(EDGE[0], x, y, 1, min(q, 3)); } return true; }
    if (isRock(tx, ty)) return stone(P, tx, ty, i);
    sand(P, tx, ty, function () { return 0; }); if (i.u) { var h = hash(tx, 7); P.R(EDGE[2], 0, 0, 16, 7); P.R(EDGE[1], 0, 0, 16, 5); P.R(EDGE[0], 0, 0, 16, 2); for (x = 0; x < 16; x += 4) P.R(EDGE[2], x + (h >> x) % 3, 2, 2, 1); if (h % 5 === 1) { P.R('#ffffff', 5, 0, 4, 2); P.R('#f2a89a', 6, 1, 2, 1); } }
    return true;
  }

  /* the water between the bars, seen from a hill: bands of deep blue and turquoise that wind round pale sand. W wide, it repeats */
  function swirls(P, W, y0, y1, seed, near) {
    var C = near ? ['#7fe6dc', '#9ff0e2', '#c2f5e4', '#e6f6dc', '#fbeccb', '#fff7e2'] : ['#3fb4d4', '#58cad6', '#7fdfd8', '#aeeedd', '#e2f3d4', '#fdf0d2'], k = 6.2832 / W;
    for (var y = y0; y < y1; y += (y - y0 < 40 ? 1 : 2)) { var z = Math.log(y - y0 + 7) * 3.1 + seed, last = -1, xs = 0; for (var x = 0; x <= W; x += 2) { var q = -2; if (x < W) { var v = sin(x * k * 3 + z * 2.2 + sin(x * k * 2 + z) * 1.7) + 0.6 * sin(x * k * 7 - z * 1.9 + seed) + 0.32 * sin(x * k * 13 + z * 4.1); q = v < -0.55 ? 0 : v < 0.05 ? 1 : v < 0.5 ? 2 : v < 0.86 ? 3 : v < 1.06 ? 4 : 5; if (near && q < 1) q = -1; } if (q !== last) { if (last >= 0) P.R(C[last], xs, y, x - xs, y - y0 < 40 ? 1 : 2); xs = x; last = q; } } }
  }
  function gull(P, x, y, s, c) { P.ln(c, x - 4 * s, y - 2 * s, x, y); P.ln(c, x, y, x + 4 * s, y - 2 * s); }
  function plover(P, x, y, f, leg) { P.R('#6a5648', x - 1, y - 3, 1, 3); P.R('#6a5648', x + 1 + (leg || 0), y - 3, 1, 3); P.oval('#8a745e', x, y - 5, 4, 2); P.oval('#fff8ec', x, y - 4, 3, 1); P.disc('#8a745e', x + 3 * f, y - 8, 2); P.R('#2a2420', x + 3 * f, y - 8, 1, 1); P.R('#2a2420', f > 0 ? x + 5 : x - 8, y - 8, 3, 1); }
  SEA.place(308, { water: 'bright' }, function (scene, A) {
    var W = 1296; scene.tile = tile; scene.floor = { dry: '#cf9f88', wet: '#e8f2d8' };
    scene.layers = [
      { p: 0.03, w: 1000, y: -200, h: 262, paint: function (P, w) { var q = P.g.createLinearGradient(0, -130, 0, 54); q.addColorStop(0, 'rgba(255,226,176,0)'); q.addColorStop(0.5, 'rgba(255,224,170,.3)'); q.addColorStop(0.8, 'rgba(255,226,172,.72)'); q.addColorStop(1, 'rgba(255,236,200,.96)'); P.g.fillStyle = q; P.g.fillRect(0, -130, w, 184); A.sun(P, 440, 30, 15, '#ffe7a0'); for (var i = 0; i < 26; i++) { var x = (i * 173) % w, y = -150 + (i * 47) % 130; P.R('rgba(255,255,255,.28)', x, y, 30 + (i * 13) % 50, 1); P.R('rgba(255,255,255,.18)', x + 14, y + 3, 26 + (i * 7) % 40, 1); } } },
      { p: 0.055, w: 1180, y: -170, h: 230, drift: 0.02, paint: function (P, w) { var r = P.rnd(12); for (var i = 0; i < 9; i++) { var x = i * w / 9 + r(50), y = 12 + r(26), s = 60 + r(70); A.cloud(P, x, y, s, '#fff4e2', '#f0bfa6'); A.cloud(P, x + s * 0.24, y - s * 0.14, s * 0.62, '#ffffff', '#fbdcc2'); } for (i = 0; i < 7; i++) A.cloud(P, r(w), r(-120, -26), 44 + r(60), '#ffffff', '#cfe4f2'); } },
      { p: 0.1, w: W, y: 20, h: 190, paint: function (P, w) {
        for (var i = 0; i < 6; i++) { var x = i * w / 6 + (i * 37) % 60, iw = 70 + (i * 53) % 80; A.isle(P, x, 52, iw, ['#5fae7c', '#7cbc84', '#579f80'][i % 3], '#fff4d8'); for (var k = 0; k < 4; k++) A.palm(P, x + iw * (0.24 + k * 0.17), 48 - (k % 2) * 2, 12 + (k * 5 + i) % 8, (k * 3) % 7 - 3, { leaf: '#3a8a62' }); if (i % 3 === 1) { P.R('#ffb8a4', x + iw * 0.62, 40, 11, 9); P.poly('#fff4e4', [x + iw * 0.62 - 2, 41, x + iw * 0.62 + 5, 35, x + iw * 0.62 + 13, 41]); P.R('#4a7a94', x + iw * 0.62 + 4, 44, 3, 5); } }
        P.fadeV(0, 52, w, 158, ['#2b93c6', '#35abd0', '#48c2d6', '#5fd3d8', '#74dfda']); P.R('rgba(255,250,226,.7)', 0, 52, w, 1); for (i = 0; i < 60; i++) P.R('rgba(236,255,250,.4)', (i * 211) % w, 54 + (i * i) % 60, 6 + i % 14, 1); A.sloop(P, 150, 60, 0.42, {}); A.sloop(P, 620, 62, 0.5, { stripe: '#2f9a9a' }); A.sloop(P, 1010, 59, 0.36, { hull: '#ffe08a' });
      } },
      { p: 0.17, w: W, y: 58, h: 170, paint: function (P, w) { swirls(P, w, 60, 228, 2.4, false); } },
      { p: 0.03, w: 1000, y: 50, h: 150, paint: function (P) { for (var i = 0; i < 120; i++) { var y = 53 + i * 0.95, s = 5 + (y - 53) * 0.42, x = 440 + sin(i * 2.7) * s + sin(i * 0.9) * s * 0.5; P.R(i % 3 ? 'rgba(255,248,214,.55)' : 'rgba(255,255,255,.8)', x - 4 - s * 0.2, y, 6 + (i * 7) % 11 + s * 0.2, 1); } } },
      { p: 0.4, w: W, y: 84, h: 160, paint: function (P, w) {   /* the next bars, with birds, a boat that waits as well, and what the sea has brought */
        for (var i = 0; i < 6; i++) {
          var x = 90 + i * w / 6 + (i * 71) % 40, y = 126 + (i * 29) % 34, a = 74 + (i * 31) % 44, j; P.oval('rgba(190,246,232,.75)', x, y + 3, a + 14, 17); P.oval('rgba(255,250,228,.95)', x, y + 1, a + 4, 12); P.oval('#f6dfb4', x, y + 1, a, 10); P.oval('#fdeecb', x - a * 0.08, y - 2, a * 0.84, 6); for (j = -3; j < 4; j++) { P.R('#e6c795', x + j * a * 0.24 - 8, y + (j * j) % 5 - 2, 18, 1); P.R('#fffbec', x + j * a * 0.24 - 4, y + 3 + (j * 3) % 4, 14, 1); }
          if (i % 3 === 0) { A.dinghy(P, x - 14, y - 3, 34, '#ff8a6a', '#fff4e0'); P.ln('#7a5232', x + 20, y - 9, x + 40, y - 1); } else if (i % 3 === 1) { for (j = 0; j < 7; j++) { P.ln(j % 2 ? '#6fae6a' : '#4f9460', x - 20 + j * 3, y - 3, x - 26 + j * 5, y - 18 - (j * 5) % 8); P.R('#f2dc9a', x - 27 + j * 5, y - 20 - (j * 5) % 8, 2, 4); } } else { P.ln('#a08468', x - 26, y - 2, x + 18, y - 9, 3); P.ln('#a08468', x + 2, y - 7, x + 10, y - 20, 2); P.ln('#c9b094', x - 26, y - 3, x + 18, y - 10); }
          for (j = 0; j < 4; j++) plover(P, x + a * 0.3 + j * 11, y - 1 - (j * 3) % 4, j % 2 ? 1 : -1);
        }
      } },
      { p: 0.03, w: 1000, y: 0, h: 1, live: function (P, x, t, y, lite) { for (var i = 0; i < (lite ? 6 : 26); i++) { var h = hash(i, 4), f = sin(t / (9 + h % 9) + h); if (f < 0.4) continue; var yy = 76 + (h >> 4) % 100, s = 5 + (yy - 73) * 0.4; P.R('#ffffff', x + 440 + sin(h) * s, yy, f > 0.8 ? 5 : 3, 1); if (f > 0.93) P.R('#ffffff', x + 442 + sin(h) * s, yy - 2, 1, 5); } } },
      { p: 0.24, w: 900, y: 0, h: 1, live: function (P, x, t) { for (var i = 0; i < 7; i++) { var X = x + ((i * 137 + t * (0.25 + (i % 3) * 0.1)) % 900), Y = 26 + (i * 23) % 62 + sin(t / 50 + i * 2) * 7, w = sin(t / (7 + i % 3) + i) * (sin(t / 90 + i) > 0 ? 3 : 0.6), s = 4 + i % 3 * 1.6; P.ln('#ffffff', X - s, Y - 2 - w, X, Y); P.ln('#dfe8ee', X, Y, X + s, Y - 2 - w); } } }
    ];
    scene.sea = Object.assign({}, scene.sea, { pal: ['#d2fbea', '#8bf0de', '#45cfd8', '#249fca', '#1672ae'], deep: 250, veil: ['#4fe0da', 0.2, 0.42, '#1a78b4'], ray: '#fff4c8', rays: 0.2, net: 0.4,
      far: [{ p: 0.25, w: 900, y: 26, h: 330, paint: function (P, w) { A.reef(P, w, 150, 60, fade('#2fa6cc', 0.5), 6, fade('#8bf0de', 0.35)); A.fishes(P, w, 26, 92, 20, fade('#1a78b4', 0.5), 3); } }, { p: 0.5, w: 1100, y: 70, h: 360, paint: function (P, w) { A.reef(P, w, 170, 70, fade('#1f86ba', 0.6), 12, fade('#6fe0dc', 0.4)); for (var i = 0; i < 9; i++) { var x = i * w / 9 + (i * 41) % 50; A.fan(P, x, 176, 26 + (i * 7) % 16, fade(['#5a78c8', '#3f8fc0', '#7a6ac8'][i % 3], 0.55)); A.stag(P, x + 48, 180, 20 + (i * 5) % 10, fade('#5fb0cc', 0.6)); } } }] });
  });

  /* ---- held upright, and on a tablet: the beach goes on under the level's last row, and (in the original look) the sky above the picture ------------- */
  var BR = null, join = SEA.join; SEA.join = function (b) { BR = b; return join.call(SEA, b); };
  function under(o, K) {
    var g = K.ctx, y0 = 15 * T; if (K.camY + K.H <= y0) return; for (var n = floor((K.camX - 8) / 256), z = floor((K.camX + K.W + 8) / 256); n <= z; n++) (function (n) {
      g.drawImage(cv('under' + n, 256, 400, function (P) { for (var y = 0; y < 400; y += 4) { var last = null, xs = 0; for (var x = 0; x <= 256; x += 4) { var c = x < 256 ? mix(sandAt(clamp(n * 256 + x, 0, COLS * T - 1), y0 + y), '#7d4f5c', Math.round(clamp(y / 400, 0, 1) * 8) / 8 * 0.5) : ''; if (c !== last) { if (last) P.R(last, xs, y, x - xs, 4); xs = x; last = c; } } }
        for (var i = 0; i < 9; i++) { var h = hash(n * 13 + i, 77), X = 20 + h % 216, Y = 30 + i * 42 + (h >> 6) % 16; if (i % 3 === 0) { P.g.save(); P.g.translate(X, Y); buried(['coil', 'fish', 'clams', 'conch'][(h >> 9) % 4])(P); P.g.restore(); } else { P.R('rgba(255,250,240,.55)', X, Y, 3, 2); P.R('rgba(90,50,50,.3)', X, Y + 2, 3, 1); } } }), K.X(n * 256), y0);
    })(n);
  }
  function above(K) {   /* (index.html draws the picture's top line on upwards there: a cloud in it would be a curtain; and on Low effects the picture stands still and ends) */
    var V = BR && BR.VT, S = K.S, g = K.ctx, a, i; off = K.camY - round(K.camY * 0.4), low = K.lite, end = low ? off : K.camY; if (S.paper || !V && !low || end <= K.camY - (V || 0)) return; var top = K.camY - (V || 0), q = g.createLinearGradient(0, off - 340, 0, off + 1); g.save(); g.beginPath(); g.rect(0, top - 4, K.W, end - top + 4); g.clip();
    q.addColorStop(0, '#2f7fc4'); q.addColorStop(0.6, '#58aee6'); q.addColorStop(1, '#64b8ec'); g.fillStyle = q; g.fillRect(0, top - 4, K.W, end - top + 5);
    [[0.03, 1000, -200, 0], [0.055, 1180, -170, 0.02]].forEach(function (L, n) { var c = S.pics['b308_' + n]; if (!c || low && n) return; a = -(((K.camX * L[0] + L[3] * S.t) % L[1]) + L[1]) % L[1]; for (i = round(a); i < K.W; i += L[1]) g.drawImage(c, i, off + L[2]); }); g.restore();
  }

  /* ---- THINGS: what stands and lies there. (0, 0) of a picture is the foot of the thing: on the sand ------------------------------------------------- */
  function chairArt(P, x, y) { P.ln('#8a5c34', x - 10, y - 1, x + 5, y - 8, 2); P.ln('#8a5c34', x + 9, y - 1, x - 5, y - 8, 2); for (var i = 0; i < 9; i++) { P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x - 9 + i * 1.6, y - 9 + i * 0.1, 2, 3); P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x + 5 + i * 0.9, y - 9 - i * 1.5, 3, 2); } P.R('#8a5c34', x - 10, y - 7, 17, 1); P.ln('#8a5c34', x + 6, y - 7, x + 15, y - 23, 1); }
  function boardArt(P, x, y, w, lines, k) { var h = lines.length * 6 * k + 6, i; P.R('#5e3c22', x - 2, y - h - 14, 4, h + 14); P.R('#5e3c22', x - w / 2 - 2, y - h - 20, w + 4, h + 3); P.R('#c99a62', x - w / 2, y - h - 18, w, h - 1); P.R('#ecc48c', x - w / 2, y - h - 18, w, 2); for (i = 0; i < lines.length; i++) P.text(lines[i], x - (lines[i].length * 4 - 1) * k / 2, y - h - 14 + i * 6 * k, '#4a2c18', k); }
  var oats = function (P, x, y, n) { for (var j = 0; j < n; j++) { var l = 13 + (j * 7) % 13, e = (j * 5) % 11 - 5; P.ln(j % 2 ? '#7fb06a' : '#4f8f5a', x + j * 3, y, x + j * 3 + e, y - l); if (j % 3 !== 1) P.R('#f0d58c', x + j * 3 + e - 1, y - l - 4, 2, 5); } };
  var g0 = function (c) { return groundY(c * T + 8) / T; }, P0 = function (c, m, layer, paint, live) { return { at: [c, g0(c)], w: 16, h: 1, m: m, in: layer, paint: paint, live: live }; };
  function buried(kind) {   /* what lies in the sand, seen in the cut of the bank */
    return function (P) {
      if (kind === 'den') { P.ln('#a8776a', 8, -26, 2, -10, 7); P.oval('#8f6058', 10, -4, 17, 9); P.oval('#6e4644', 10, -3, 15, 7); P.oval('#7f5450', 10, -1, 12, 4); }
      else if (kind === 'bucket') { P.poly('#8a3440', [-9, -14, 11, -16, 8, 5, -5, 6]); P.poly('#ff6a7a', [-8, -13, 10, -15, 7, 4, -4, 5]); P.R('#ffd2d2', -6, -11, 3, 13); P.R('#fff4e0', -7, -4, 15, 3); P.ln('#f6c445', 18, -13, 22, 3, 2); P.oval('#f6c445', 23, 6, 4, 5); }
      else if (kind === 'bottle') { P.poly('#3f8a78', [-13, 1, 7, -9, 13, -8, 19, -11, 21, -7, 16, -4, 12, 3, -9, 11]); P.poly('#8fe0c4', [-11, 2, 7, -7, 12, -6, 18, -9, 19, -8, 14, -4, 10, 2, -8, 9]); P.poly('#fff6dc', [-7, 2, 6, -5, 8, -1, -5, 6]); P.R('#c9a878', 19, -11, 4, 4); P.R('#ffffff', -6, 0, 6, 1); }
      else if (kind === 'flop') { P.oval('#2f6f8a', 0, 0, 13, 6); P.oval('#5fc8dc', 0, -1, 12, 5); P.ln('#ffd24a', -2, -1, 7, -5, 2); P.ln('#ffd24a', -2, -1, 7, 3, 2); }
      else if (kind === 'conch') { P.g.save(); P.g.scale(1.5, 1.5); SEA.art.conch(P, 0, 4); P.g.restore(); }
      else if (kind === 'coil') { for (var q = 0; q < 70; q++) { var an = q * 0.3, rr = 17 * (1 - q / 76); P.disc(q % 6 ? '#e2b0a0' : '#fff0dc', Math.cos(an) * rr, sin(an) * rr * 0.86, 2.4 - q / 50); } }
      else if (kind === 'clams') { for (var i = 0; i < 4; i++) { var x = i * 15 - 20, y = (i * 5) % 9; P.ln('#c08f7c', x, y - 6, x + 1, y - 22, 1); P.oval('#8a665c', x, y, 6, 5); P.oval(['#fff0dc', '#f0c8b8', '#e8dcc8', '#ffe4c0'][i], x, y - 1, 5, 4); P.R('#c89a88', x - 4, y - 1, 9, 1); P.R('#ffffff', x - 2, y - 4, 3, 1); } }
      else { P.oval('#a87468', 0, 2, 30, 11); P.poly('#fff0dc', [-26, 0, -14, -7, 8, -8, 26, -2, 14, 4, -12, 6]); for (i = 0; i < 7; i++) P.R('#e0b8a4', -14 + i * 5, -6 + (i % 2), 2, 10); P.disc('#8a5a52', 17, -3, 2); P.poly('#fff0dc', [-26, 0, -36, -7, -34, 0, -36, 7]); }   /* a very old fish */
    };
  }
  function THINGS() {
    var A = SEA.art, L = [], B = function (c, d, k, live) { L.push({ at: [c, g0(c) + d], w: 1, h: 1, m: [42, 34, 42, 24], in: 'mid', paint: buried(k), live: live }); }, i;
    L.push({ at: [0, -50], w: COLS * T, h: 66 * T, in: 'back', live: function (P, t, K, o) { var g = K.ctx; g.save(); g.translate(-(o.x - round(K.camX)), -o.y); above(K); g.restore(); } });
    /* a crab in her den: two eyes that go up and down, and shut when he runs overhead */
    var den = function (P, t, K, o) { var near = abs(K.cx() - o.x) < 46, x = 10 + sin(t / 60) * 3, y = near ? 1 : -1; P.R('#c8503c', x - 6, y - 2, 12, 5); P.R('#ff8a6a', x - 6, y - 2, 12, 2); if (!near && t % 170 > 8) { P.R('#ffffff', x - 4, y - 7, 2, 4); P.R('#ffffff', x + 2, y - 7, 2, 4); P.R('#1b1220', x - 4 + (t % 200 < 100 ? 1 : 0), y - 6, 1, 2); P.R('#1b1220', x + 2 + (t % 200 < 100 ? 1 : 0), y - 6, 1, 2); } else { P.R('#7a2a20', x - 4, y - 3, 2, 1); P.R('#7a2a20', x + 2, y - 3, 2, 1); } };
    [[at.edge0 + 1, 2, 'den', 1], [at.edge0 + 6, 5, 'bucket'], [at.edge0 - 9, 4, 'fish'], [at.a1 + 5, 3, 'clams'], [at.rocks - 6, 4, 'coil'], [at.rocks + 9, 3, 'flop'], [at.boat - 6, 3, 'bottle'], [at.boat + 7, 4, 'fish'], [at.arch + 5, 3, 'den', 1], [at.dune + 2, 6, 'conch'], [at.dry + 3, 4, 'coil'], [at.bar1 - 4, 5, 'clams'], [at.bar1 + 3, 5, 'den', 1], [at.bar1 + 9, 8, 'fish'], [at.bar1 + 11, 3, 'flop'], [at.pond + 2, 3, 'coil'], [at.pond + 8, 5, 'bucket'], [at.gate + 3, 4, 'fish'],
      [at.g1 + 5, 6, 'clams'], [at.g2 + 4, 4, 'fish'], [at.ramp1 + 1, 6, 'conch'], [at.g3 + 4, 4, 'coil'], [at.g4 + 3, 6, 'den', 1], [at.g5 + 3, 4, 'clams'], [at.g6 + 3, 5, 'bottle'], [at.ramp3 + 2, 8, 'fish'], [at.g7 + 4, 4, 'bucket'], [at.g9 + 2, 5, 'coil'], [at.ramp2, 7, 'clams'], [at.bar2 + 3, 4, 'den', 1], [at.bar2 + 8, 8, 'coil'], [at.bar2 + 11, 4, 'conch'], [at.bar3 + 3, 5, 'fish'], [at.bar3 + 8, 8, 'den', 1], [at.bar3 + 10, 3, 'bucket'], [at.sloop + 6, 5, 'fish'], [at.sloop + 14, 4, 'den', 1], [at.end + 3, 6, 'bottle'], [at.end + 8, 4, 'den', 1], [at.end + 14, 8, 'fish']
    ].forEach(function (q) { B(q[0], q[1], q[2], q[3] ? den : null); });
    /* the high cays: a palm on each, so everybody sees from far away where it is dry */
    [[1, 74, -14], [at.bar1 + 1, 84, 18], [at.bar1 + 8, 62, -12], [at.bar2 + 1, 70, 12], [at.bar2 + 9, 88, -20], [at.bar3 + 2, 80, 16], [at.bar3 + 9, 60, 12], [at.end + 2, 86, -18], [at.end + 5, 64, 16], [at.end + 15, 92, 20]].forEach(function (q, n) { L.push(P0(q[0], [70, 120, 70, 6], 'back', function (P) { A.palm(P, 8, 3, q[1], q[2]); oats(P, -14, 2, 5); if (n % 2) oats(P, 16, 2, 4); })); });
    [11, at.edge0 + 6, at.bar1 + 10, at.gate + 4, at.bar2 + 11, at.bar3 + 11, at.sloop + 1, at.sloop + 17, at.end + 12, at.end + 19].forEach(function (c) { L.push(P0(c, [24, 34, 24, 4], 'back', function (P) { oats(P, -4, 2, 7); })); });
    L.push(P0(12, [40, 60, 40, 2], 'mid', function (P) { boardArt(P, 8, 1, 62, ['BEACH', '10 TO 4'], 2); }));
    L.push(P0(at.bar1 + 11, [40, 60, 40, 2], 'mid', function (P) { boardArt(P, 4, 1, 62, ['POND', 'UP HERE'], 2); }));
    /* every rock that hangs over his way is an arch: it stands on legs, behind him, in the shade */
    ROCKS.forEach(function (q) {
      var g = floor(min(ground[q[0]], ground[q[2]]) / T), n = q[2] - q[0] + 1, h = g - q[3] - 1; if (h < 2) return; var legs = n <= 3 ? [(n - 1) / 2] : [0.1, n - 1.1];
      L.push({ at: [q[0], q[3] + 1], w: n * T, h: h * T, m: [8, 6, 8, 6], in: 'back', paint: function (P) { legs.forEach(function (l, k) { for (var y = 0; y < h; y++) { P.g.save(); P.g.translate(l * T, y * T); stone(P, q[0] + k * 3, q[3] + 1 + y, { l: true, r: true }); P.g.restore(); } var x = l * T, H = h * T; P.poly('#7f9a94', [x - 7, H + 3, x, H - 12, x + 16, H - 12, x + 23, H + 3]); P.R(q[3] < 0 ? 'rgba(110,84,74,.4)' : 'rgba(44,140,172,.62)', x, -4, 16, H - 8); P.poly(q[3] < 0 ? 'rgba(110,84,74,.4)' : 'rgba(44,140,172,.62)', [x - 7, H + 3, x, H - 12, x + 16, H - 12, x + 23, H + 3]); P.poly('rgba(20,50,70,.3)', [x - 6, -4, x + 22, -4, x + 16, 10, x, 10]); }); } });
    });
    [[at.arch + 1, -2, 46, -10], [at.deep + 45, -1, 58, 14]].forEach(function (q) { L.push({ at: [q[0], q[1]], w: 16, h: 1, m: [60, 90, 60, 4], in: 'back', paint: function (P) { A.palm(P, 8, 3, q[2], q[3]); oats(P, -6, 2, 4); } }); });   /* half way, and dry */
    /* somebody has built a castle; the tide will have it in a moment */
    [[at.a1 + 7, 1], [at.dry + 3, 0.8]].forEach(function (q) { L.push(P0(q[0], [40, 50, 40, 4], 'mid', null, function (P, t, K, o) {
      var R = SEA.race.o(), d = R ? o.x - R.F : 99, s = clamp((d + 40) / 60, 0.12, 1), k = q[1], b = function (x, w, h) { h = h * s * k; w *= k; P.R('#b98a64', x * k - w / 2 - 1, -h, w + 2, h); P.R('#efc994', x * k - w / 2, -h, w, h); P.R('#fff0cc', x * k - w / 2, -h, 3, h); if (s > 0.6) for (var j = 0; j < w; j += 6) P.R('#efc994', x * k - w / 2 + j, -h - 4, 3, 4); };
      b(-14, 13, 24); b(16, 13, 22); b(1, 20, 34); b(1, 44, 13); if (s > 0.6) { P.R('#7a5036', -2 * k, -9 * k, 6 * k, 9 * k); P.R('#6a4a34', 1, -52 * k, 1, 16 * k); P.poly('#ff6a6a', [2, -52 * k, 13, -49 * k + sin(t / 9), 2, -45 * k]); P.R('#5a7a9a', -15 * k, -17 * k, 3, 4); P.R('#5a7a9a', 15 * k, -16 * k, 3, 4); }
    })); });
    /* an old rowing boat that has lain here for longer than anybody knows, and a log */
    L.push({ at: [at.boat + 2, 2], w: 64, h: 32, m: [22, 26, 24, 4], in: 'mid', paint: function (P) { P.poly('#5a3a26', [-18, -6, -8, 0, 72, 0, 86, -12, 78, 14, 62, 33, 4, 33, -10, 16]); P.poly('#3f9ab0', [-15, -3, -7, 2, 72, 2, 82, -8, 75, 13, 60, 31, 5, 31, -8, 15]); P.poly('#2f7a90', [-9, 14, 76, 12, 60, 31, 5, 31]); for (var q = 0; q < 3; q++) P.ln('#7fc8d4', -10 + q * 3, 6 + q * 8, 76 - q * 5, 5 + q * 8, 1); P.R('#ffffff', 0, 0, 64, 2); P.poly('#3a2620', [30, 16, 44, 13, 47, 24, 33, 27]); P.poly('#c98a62', [32, 17, 36, 16, 38, 26, 34, 26]); P.text('LATER', 1, 9, '#fff4dc', 1); P.ln('#7a5232', 8, 2, -14, -22, 3); P.oval('#b98a5a', -15, -23, 6, 3); } });
    L.push({ at: [at.log + 3, 2], w: 32, h: 16, m: [12, 14, 14, 3], in: 'mid', paint: function (P) { P.R('#5f4a3a', -8, 1, 48, 15); P.R('#a58a6e', -7, 2, 46, 12); P.R('#d4bd9c', -7, 2, 46, 3); for (var q = 0; q < 6; q++) P.R('#7f6750', -3 + q * 7, 8 + (q * 3) % 5, 6, 1); P.oval('#5f4a3a', 39, 8, 6, 8); P.oval('#e4cfac', 39, 8, 5, 7); P.oval('#b89a78', 39, 8, 3, 4); P.ln('#5f4a3a', 8, 2, 2, -12, 4); P.ln('#a58a6e', 8, 2, 2, -12, 2); } });
    /* the old dock: only its posts are left, each with a bit of its deck */
    POSTS.forEach(function (q, n) { L.push({ at: [q[0], q[1]], w: 32, h: 1, m: [10, 24, 10, 80], in: 'mid', paint: function (P) { var h = (6 - q[1]) * T + 6; A.post(P, 6, 4, h, (4 - q[1]) * T + 4); A.post(P, 26, 4, h, (4 - q[1]) * T + 4); P.ln('#6e4e34', 6, 14, 26, h - 14, 2); P.R('#4a2f1c', -4, -1, 40, 9); P.R('#c99a62', -3, 0, 38, 6); P.R('#f0c890', -3, 0, 38, 2); P.R('#7a5230', 9, 1, 1, 5); P.R('#7a5230', 22, 1, 1, 5); if (n === 1) { P.ln('#8a6a4a', 32, 0, 36, 12, 1); } } }); });
    if (1) L.push({ at: [at.posts + 6, 2], w: 1, h: 1, m: [10, 40, 30, 4], in: 'mid', live: function (P, t, K, o) { var R = SEA.race.o(), d = K.cx() - o.x; if (o.fly == null && d > -70 && R && R.st === 'run') o.fly = 0; if (o.fly != null) { o.fly++; if (o.fly > 170) return; } var x = 16 + (o.fly || 0) * 2.6, y = -2 - (o.fly || 0) * 0.9; bird(P, x, y, t, o.fly != null); } });
    /* the channel marker the buoy throws him up to */
    L.push({ at: [at.buoy + 3, -6], w: 48, h: 1, m: [8, 46, 8, 150], in: 'mid', paint: function (P) { A.post(P, 6, 6, 146, 60); A.post(P, 42, 6, 146, 60); P.ln('#6e4e34', 6, 20, 42, 62, 2); P.ln('#6e4e34', 42, 20, 6, 62, 2); P.R('#5e3c22', 40, -40, 3, 42); P.poly('#7a1f1c', [27, -28, 41, -46, 55, -28]); P.poly('#ff5a4a', [30, -30, 41, -43, 52, -30]); P.R('#ffffff', 38, -36, 6, 4); } });
    /* the dock over the pond */
    L.push({ at: [at.gate - 6, -6], w: 96, h: 16, m: [6, 10, 6, 60], in: 'mid', paint: function (P) { for (var q = 0; q < 4; q++) A.post(P, 8 + q * 26, 2, 52, 18); P.R('#4a2f1c', -3, -1, 101, 9); for (q = 0; q < 12; q++) { P.R(['#c99a62', '#d8ab72', '#bf8d55'][q % 3], -2 + q * 8.3, 0, 7.4, 6); P.R('#f4d09a', -2 + q * 8.3, 0, 7.4, 2); } } });
    /* the den behind the grass: dark, and something in it shines */
    L.push({ at: [CAVE[0], CAVE[1]], w: 96, h: 48, m: [16, 0, 0, 0], in: 'back', paint: function (P) { for (var x = -16; x < 96; x += 2) { var a = clamp((x + 16) / 60, 0, 1); P.R('rgba(20,48,66,' + (a * 0.86).toFixed(2) + ')', x, 0, 2, 48); } for (var q = 0; q < 16; q++) P.R('rgba(120,190,196,.2)', (q * 37) % 90, 4 + (q * 13) % 40, 5, 1); }, live: function (P, t) { var f = (sin(t / 17) + 1) / 2; P.R('#ffe08a', 60 + (t % 90) / 9, 20 + sin(t / 9) * 6, 2, 2); if (f > 0.5) { P.R('#fff6c8', -4, 24, 1, 5); P.R('#fff6c8', -6, 26, 5, 1); } } });
    /* corals, sponges and fans at the bottom, always beside his way and behind him */
    [[at.deep + 2, 'fan', 30, '#b070e0'], [at.deep + 12, 'brain', 13, '#ffb85a'], [at.deep + 15, 'tubes', 24, '#ff7ab0'], [at.deep + 24, 'stag', 24, '#ffb35a'], [at.deep + 18, 'barrel', 22, '#c8684a'], [at.deep + 41, 'brain', 13, '#9fd05a'], [at.deep + 50, 'tubes', 28, '#8a92f8'], [at.deep + 53, 'fan', 30, '#f0a03a'], [at.deep + 59, 'table', 34, '#e8a262'], [at.deep + 68, 'stag', 26, '#ff9a8a'], [at.deep + 75, 'fan', 38, '#c070d8'], [at.deep + 79, 'brain', 16, '#ffb85a'], [at.deep + 83, 'tubes', 22, '#ffb04a'],
      [at.open + 4, 'fan', 40, '#c070d8'], [at.open + 14, 'brain', 18, '#ffb85a'], [at.open + 20, 'stag', 32, '#ffb35a'], [at.open + 27, 'tubes', 32, '#ff7ab0'], [at.open + 40, 'fan', 44, '#ff7a9a'], [at.open + 48, 'table', 40, '#e8a262'], [at.open + 56, 'brain', 20, '#9fd05a'], [at.open + 64, 'barrel', 24, '#c8684a'], [at.open + 74, 'fan', 42, '#f0a03a'], [at.open + 78, 'tubes', 30, '#8a92f8'], [at.open + 82, 'stag', 28, '#ff9a8a']].forEach(function (q) {
      L.push({ at: [q[0], g0(q[0])], w: 1, h: 1, m: [34, 60, 34, 4], in: 'back', paint: function (P) { if (q[1] === 'barrel') A.barrel(P, 0, 2, q[2], 28, q[3]); else A[q[1]](P, 0, 2, q[2], q[3]); } }); });
    return L;
  }
  function bird(P, x, y, t, fly) {   /* a tern: she sits, and she goes when the sea comes */
    if (!fly) { P.R('#d86a3a', x - 1, y - 3, 1, 3); P.R('#d86a3a', x + 2, y - 3, 1, 3); P.oval('#8f9aa8', x, y - 7, 7, 4); P.oval('#ffffff', x + 1, y - 6, 6, 3); P.poly('#7f8a98', [x - 3, y - 9, x - 12, y - 6, x - 3, y - 5]); P.disc('#ffffff', x + 6, y - 11, 3); P.R('#22262e', x + 4, y - 14, 5, 2); P.poly('#f08a3a', [x + 9, y - 12, x + 14, y - 10, x + 9, y - 10]); P.R('#22262e', x + 7, y - 12, 1, 1); return; }
    var f = sin(t / 3.4); P.oval('#ffffff', x, y - 7, 8, 3); P.poly('#aeb8c4', [x - 2, y - 8, x - 9, y - 8 - f * 13, x + 4, y - 8]); P.poly('#ffffff', [x, y - 8, x - 4, y - 8 - f * 13, x + 6, y - 8]); P.poly('#8f9aa8', [x - 7, y - 8, x - 15, y - 9, x - 7, y - 6]); P.R('#22262e', x + 6, y - 10, 4, 2); P.poly('#f08a3a', [x + 10, y - 9, x + 15, y - 7, x + 10, y - 7]);
  }

  /* ---- DRAWING THE TOY ---------------------------------------------------------------------------------------------------------------------------------- */
  function shear(g, c, x, y, f, tilt) { var w = c.width, h = c.height, i; for (i = 0; i < w; i += 2) g.drawImage(c, i, 0, 2, h, round(f > 0 ? x - w / 2 + i : x + w / 2 - i - 2), round(y - h / 2 + (f > 0 ? i - w / 2 : w / 2 - i) * -tilt * 0.42 * f), 2, h); }
  function rayPic(n) {   /* an eagle ray, flying to the right: dark blue with white dots, a white belly, wings that flap, and a very long tail */
    return cv('ray' + n, 96, 52, function (P) {
      var f = sin(n / 8 * 6.2832), cx = 56, cy = 27, O = '#10283c', D = '#1f4a66', M = '#2f6c8e', Lt = '#4f98b4', i; P.ln(O, cx - 14, cy, 4, cy - 3 - f * 2, 1); P.ln(M, cx - 14, cy + 1, 14, cy - 2 - f * 2, 1);
      P.poly(O, [cx - 12, cy - 2, cx - 9, cy - 15 - f * 9, cx - 3, cy - 14 - f * 9, cx + 12, cy - 2]); P.poly(D, [cx - 10, cy - 2, cx - 8, cy - 13 - f * 9, cx - 4, cy - 13 - f * 9, cx + 10, cy - 2]);
      P.oval(O, cx, cy, 17, 7); P.oval(O, cx + 17, cy - 1, 7, 5); P.oval('#eef7f4', cx + 1, cy + 2, 15, 4); P.oval(M, cx, cy - 1, 16, 5); P.oval(M, cx + 16, cy - 1, 6, 4); P.R('#eef7f4', cx + 17, cy + 2, 6, 1); P.R(Lt, cx - 8, cy - 5, 18, 1);
      P.poly(O, [cx - 14, cy, cx - 10, cy + 15 + f * 9, cx - 2, cy + 16 + f * 9, cx + 13, cy + 1]); P.poly(M, [cx - 12, cy, cx - 9, cy + 13 + f * 9, cx - 3, cy + 14 + f * 9, cx + 11, cy + 1]); P.poly(D, [cx - 12, cy, cx - 9, cy + 13 + f * 9, cx - 6, cy + 13 + f * 9, cx - 5, cy + 1]);
      for (i = 0; i < 13; i++) { var a = (i * 7) % 20 - 9, b = (i * 5) % 7 - 4; P.R('#f2fbff', cx + a, cy + b, i % 3 ? 1 : 2, 1); } for (i = 0; i < 5; i++) P.R('#f2fbff', cx - 8 + i * 3, cy + 4 + (4 - i) * (1.4 + f), 1, 1);
      P.R('#0b1826', cx + 18, cy - 3, 2, 2); P.R('#ffffff', cx + 18, cy - 3, 1, 1); P.R('#0b1826', cx + 21, cy + 1, 2, 1);
    });
  }
  function rayDraw(o, K, x, y, tilt, f, n) { shear(K.ctx, rayPic(floor(o.t / 5 + (n || 0) * 3) % 8), K.X(x), y, f || 1, tilt || 0); }
  function chairPic(tilt) { return cv('chair' + tilt, 44, 44, function (P) { var g = P.g; g.translate(22, 34); g.rotate(tilt * 0.09); chairArt(P, 0, 0); }); }
  function chair(o, K) {
    var q = chairPos(o), x = K.X(q[0]), y = round(q[1]), n; if (x < -40 || x > K.W + 40) return; n = round(q[2] * 11); K.ctx.drawImage(chairPic(n), x - 22, y - 34); if (o.got) K.crab(q[0] - 2, y - 9 - (o.t % 40 < 20 ? 0 : 1), o.st === 'run', '#ff6a4a', 0.6);
  }
  /* the front: it rolls, a lip of white falls over a green hollow with the sun in it, foam at its foot, and a thin sheet of water licks ahead of it */
  var TOP = [-78, 0, -56, -3, -38, -9, -22, -17, -8, -22, 4, -22, 13, -17, 18, -9, 19, 0], IN = [14, -5, 9, -12, 2, -13, -4, -8, -7, 0, -8, 14];
  function curl(n, s) {   /* one picture of the crest. n: 0..7, s: how big */
    return cv('curl' + n + '_' + s, 118, 66, function (P) {
      var ox = 84, oy = 34, a = n / 8 * 6.2832, X = function (i, L) { return ox + L[i] * s; }, Y = function (i, L) { return oy + L[i + 1] * s; }, i, p = [], j, w = sin(a) * 1.3;
      for (i = 0; i < TOP.length; i += 2) p.push(X(i, TOP), Y(i, TOP) + w * (i > 6 && i < 14 ? 1 : 0)); for (i = 0; i < IN.length; i += 2) p.push(X(i, IN), Y(i, IN)); p.push(ox - 8 * s, oy + 12, ox - 78 * s, oy + 30); P.poly('#43c6d0', p);
      P.poly('#7fe8dc', [ox - 46 * s, oy - 5 * s, ox - 22 * s, oy - 15 * s, ox - 7 * s, oy - 20 * s, ox + 4 * s, oy - 19 * s, ox + 10 * s, oy - 14 * s, ox + 2 * s, oy - 14 * s, ox - 6 * s, oy - 9 * s, ox - 10 * s, oy, ox - 24 * s, oy + 2]); P.poly('#c6fff0', [ox - 14 * s, oy - 16 * s, ox - 5 * s, oy - 19 * s, ox + 4 * s, oy - 18 * s, ox - 3 * s, oy - 14 * s, ox - 10 * s, oy - 8 * s]);
      for (i = 0; i < 7; i++) { var f = (i + n / 8) / 7; P.ln('#d8fff6', ox - (12 + i * 1.5) * s, oy + (12 - f * 24) * s, ox + (-6 + f * 9) * s, oy - (4 + f * 14) * s, 1); }
      P.poly('#1f8fae', [ox + 9 * s, oy - 10 * s, ox + 2 * s, oy - 11 * s, ox - 4 * s, oy - 6 * s, ox - 6 * s, oy + 3, ox + 2 * s, oy - 3 * s]); P.poly('#2fa9bf', [ox + 6 * s, oy - 9 * s, ox + 1 * s, oy - 9 * s, ox - 3 * s, oy - 4 * s, ox - 4 * s, oy + 4, ox + 1 * s, oy - 2 * s]);
      for (i = 0; i < TOP.length - 2; i += 2) for (j = 0; j < 4; j++) { var u = j / 4, x = ox + (TOP[i] + (TOP[i + 2] - TOP[i]) * u) * s, y = oy + (TOP[i + 1] + (TOP[i + 3] - TOP[i + 1]) * u) * s, k = hash(i * 4 + j, n) % 5, r = i < 6 ? 1 : i < 10 ? 2 + k * 0.4 : 2.6 + k * 0.6; P.disc(k ? '#ffffff' : '#d8f6f2', x + (k - 2) * 0.5, y - (i > 8 ? 1 : 0) + (k % 2), r * (0.6 + s * 0.4)); }
      for (i = 0; i < 12; i++) { k = hash(i, n * 7); P.R('#ffffff', ox + (6 + k % 22) * s, oy - (26 - (k >> 4) % 32) * s, 1 + k % 2, 1 + (k >> 2) % 2); } for (i = 0; i < 5; i++) P.R('rgba(255,255,255,.8)', ox - (62 - ((i * 13 + n * 2) % 50)) * s, oy + 3 + (i * 7) % 16, 7, 1);
      var g = P.g, q; g.globalCompositeOperation = 'destination-out'; q = g.createLinearGradient(0, oy + 6, 0, oy + 30); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = q; g.fillRect(0, oy + 6, ox - 24 * s, 30); q = g.createLinearGradient(ox - 78 * s, 0, ox - 30 * s, 0); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, oy - 8, ox - 30 * s, 60); g.globalCompositeOperation = 'source-over';
    });
  }
  function front(o, K) {
    var P = K.pen, F = o.F, X = K.X(F), t = o.t, i, L = round(o.L), x, y; if (X < -40 || X > K.W + 120) return; var low = o.low.filter(function (q) { return q !== o.pondB && F + 6 > q.x0 && F + 6 < q.x1; })[0], G = groundY(F + 6), base = round(low && low.y0 < G ? low.y0 : G), h = base - L; if (h < 5) return;
    var s = h < 22 ? 0.6 : h < 46 ? 0.85 : 1.1, n = floor(t / 5) % 8, y0 = L - round(2 * s);
    if (base > y0 + 6) {
      K.ctx.drawImage(cv('face', 54, 64, function (P) { var g = P.g, q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, '#43c6d0'); q.addColorStop(0.5, '#3dbbca'); q.addColorStop(1, '#36b0c4'); g.fillStyle = q; g.fillRect(0, 0, 54, 64); g.globalCompositeOperation = 'destination-out'; q = g.createLinearGradient(0, 0, 40, 0); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 40, 64); g.globalCompositeOperation = 'source-over'; }), X - 54 - round(7 * s), y0 + 6, 54, base - y0 - 6);
      for (y = y0 + 6; y < base; y += 2) { var f = (y - y0) / max(1, base - y0), b = 10 * f * f, x0 = X - round(7 * s) - 1; P.R(f < 0.4 ? '#4fd0d2' : f < 0.7 ? '#3fbecb' : '#2fa6bd', x0, y, b, 2); P.R('#a8f6ea', x0 + b, y, 2, 2); if (hash(y >> 1, t >> 2) % 4 === 0) P.R('#d8fff6', x0 + b - 7 - y % 11, y, 5, 1); }
    }
    K.ctx.drawImage(curl(n, s), X - 84, y0 - 34);
    for (i = 0; i < 11; i++) { var a = i * 1.7 + floor(t / 4) * 0.9; P.disc(i % 3 ? '#ffffff' : '#d2f4f0', X - 8 + (i % 6) * 5 + sin(a * 1.3) * 3, base - 2 - abs(sin(a)) * (4 + s * 5), 2.5 + (i * 2) % 4); }
    if (low) { var fl = G, g = K.ctx; g.globalAlpha = 0.3; for (i = 0; i < 30; i++) P.disc(i % 3 ? '#f6ecc8' : '#e8fff6', X - 12 + sin(i * 2.4 + t / 15) * (15 + i % 4 * 3), base + 2 + (i / 30) * (fl - base) + sin(t / 11 + i * 1.7) * 5, 6 + (i * 5) % 7); g.globalAlpha = 0.9; for (i = 0; i < 14; i++) { x = X - 6 + sin(i * 3.3 + t / 9) * 22; y = base + ((i * 37 - t * 1.4) % (fl - base) + (fl - base)) % (fl - base); P.R('#ffffff', x, y, 2 + i % 2, 2 + i % 2); } g.globalAlpha = 1; }
    else { var run = 30 + sin(t / 17) * 16; for (x = 6; x < run; x += 2) { y = groundY(F + x); P.R('rgba(170,240,234,.8)', X + x, y - 2, 2, 3); if ((x + t) % 9 < 2) P.R('#ffffff', X + x, y - 2, 3, 1); } for (i = -2; i < 3; i++) { y = groundY(F + run + i * 2); P.R('#ffffff', X + run + i * 2, y - 2 - (i + t >> 3) % 2, 2, 2); } }
    if (t % 3 === 0 && !K.lite) K.part(F + 10 * s, y0 - 20 * s, { vx: 0.8 + (t % 7) / 5, vy: -1.2 - (t % 5) / 4, g: 0.12, life: 22, size: t % 2 + 1, color: '#ffffff' });
  }
  /* the front is out of the picture: a small round window at the edge shows Mom's chair on it, bigger and wilder the nearer it is */
  function hud(o, K) {
    var X = K.X(o.F), P = K.pen, g = K.ctx; if (o.st !== 'run' || X > -14 || K.P.dead) return; var q = clamp(1 + X / 330, 0, 1), r = 15 + q * 5, x = 8 + r, y = K.camY + (K.H > 262 ? 92 : 88) + sin(o.t / (9 - q * 4)) * (1 + q * 2); P.disc('#ffffff', x, y, r + 2); P.disc('#2fa9c4', x, y, r); g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.3); g.clip(); P.R('#8fe4ee', x - r, y - r, r * 2, r); for (var i = -r; i < r; i += 2) P.R(i % 4 ? '#ffffff' : '#c8fff4', x + i, y + 4 + sin((i + o.t) / 5) * 2, 2, 3); g.drawImage(chairPic(round(sin(o.t / 11) * 2)), round(x - 20), round(y - 26 + sin(o.t / 7))); g.restore(); P.poly('#ffffff', [x - r - 6, y, x - r + 1, y - 5, x - r + 1, y + 5]);
  }
  /* the small runners: sandpipers that go ahead of him, and crabs that slip into the sand before the water is there */
  var FLOCKS = [[at.a1 + 9, 5], [at.boat + 1, 4], [at.dry, 5], [at.sloop + 14, 4]], CRABS = [at.a1 + 2, at.log + 1, at.rocks + 8, at.buoy + 3, at.arch + 3, at.dune + 1, at.dry + 2, at.steps + 2, at.g1 + 5, at.g4 + 1, at.g7 + 4, at.sloop + 11];
  function runners(o, K) {
    if (!o.fl) { o.fl = FLOCKS.map(function (q) { return { x: q[0] * T, n: q[1], v: 0, up: 0 }; }); o.cr = CRABS.map(function (c) { return { x: c * T, d: 0 }; }); } var cx = K.cx();
    o.fl.forEach(function (f) { if (f.up > 160) return; var d = f.x - cx; if (f.up) { f.up++; f.x += 3.4; return; } if (o.chair && f.x - o.F < 46) f.up = 1; var on = d < 120 && d > -60 && o.st === 'run'; f.v += ((on ? 3.5 : 0) - f.v) * 0.09; f.x += f.v; f.run = (f.run || 0) + f.v; if (f.run > 330 || d < -58) f.up = 1; });
    o.cr.forEach(function (c) { var near = abs(c.x - cx) < 54 || c.x - o.F < 50 && o.chair; c.d = clamp(c.d + (near ? 0.12 : -0.03), 0, 1); if (!near) c.x += sin(o.t / 40 + c.x % 7) * 0.4; });
  }
  function drawRunners(o, K) {
    if (!o.fl) return; var P = K.pen, t = o.t; o.fl.forEach(function (f) { if (f.up > 160) return; for (var i = 0; i < f.n; i++) { var x = f.x + i * 12 + sin(i * 9) * 4, y = groundY(x); if (!K.seen(x, 20)) continue; if (f.up) { var yy = y - 6 - f.up * (0.8 + i * 0.12), w = sin(t / 2.6 + i) * 6, X = K.X(x); P.oval('#fff8ec', X, yy, 4, 2); P.poly('#8a745e', [X - 2, yy, X - 5, yy - w, X + 3, yy]); P.R('#2a2420', X + 4, yy - 1, 3, 1); } else plover(P, K.X(x), round(y) - (f.v > 0.5 ? (t + i * 3 >> 2) % 2 : 0), f.v > 0.3 || i % 3 ? 1 : -1, f.v > 0.5 ? (t + i >> 2) % 3 - 1 : 0); } });
    o.cr.forEach(function (c) { if (c.d >= 1 || !K.seen(c.x, 14)) return; var y = groundY(c.x), g = K.ctx; g.save(); g.beginPath(); g.rect(K.X(c.x) - 14, y - 16, 28, 16); g.clip(); K.crab(c.x, y + c.d * 13, true, '#ff8a5a', 0.7); g.restore(); if (c.d > 0.1) P.R('#e2c090', K.X(c.x) - 6, y - 2, 12, 2); });
  }
  function flow(o, K) {   /* the pond runs down over the sand, behind the board and a little ahead of it */
    if (!o.gate) return; var P = K.pen, x1 = o.ride ? o.ride.x + 40 : o.gate * 4.4 + at.gate * T, x; for (x = max(at.gate * T, floor((K.camX - 8) / 4) * 4); x < min(K.camX + K.W + 8, x1, (at.bar2 - 1) * T); x += 4) { var y = groundY(x), n = hash(x >> 2, 5); P.R('#49c9d2', K.X(x), y - 5, 4, 8); P.R('#9ff4ea', K.X(x), y - 6 + sin(x / 9 - o.t / 3), 4, 2); if ((n + o.t * 3 - (x >> 1)) % 9 < 3) P.R('#ffffff', K.X(x), y - 4 + n % 4, 5, 1); }
  }
  function back(o, K) {
    var P = K.pen, X = K.X; o.joy.forEach(function (a) { if (a.back && a.py < a.y0 - 4) rayDraw(o, K, a.px, a.py, a.tilt, 1, a.n); });
    o.rays.forEach(function (a) { if (a.t < 0 && K.seen(a.x, 60) && !K.lite) { K.ctx.globalAlpha = 0.5; shear(K.ctx, rayPic(floor(o.t / 7 + a.i) % 8), X(a.x), a.y + 10, 1, 0); K.ctx.globalAlpha = 1; } });
  }
  function board(o, K, x, y, tilt) { var P = K.pen, X = K.X(x), i; for (i = -22; i < 22; i += 2) { var q = y + i * tilt; P.R('#5e3c22', X + i, q - 1, 2, 6); P.R(i % 8 === 0 ? '#a8794a' : '#d09c62', X + i, q, 2, 3); P.R('#f0c88c', X + i, q, 2, 1); } P.R('#7a5230', X + 12, y + 12 * tilt - 2, 3, 2); }
  function mid(o, K) {
    var P = K.pen, X = K.X, g = K.ctx, i;
    under(o, K); drawRunners(o, K); flow(o, K); STUMPS.forEach(function (s, n) { var x = s[0] * T, y = groundY(x), R = o.ride; if (!K.seen(x, 30) || R && R.hit[n] === 2) return; if (s[1]) { for (i = 0; i < 4; i++) { P.R('#6e4a2c', X(x) - 9 + i * 5, y - 22 + (i * 5) % 6, 4, 22); P.R('#b98a58', X(x) - 8 + i * 5, y - 21 + (i * 5) % 6, 2, 20); } P.R('#6e4a2c', X(x) - 11, y - 14, 24, 3); P.R('#d0a068', X(x) - 11, y - 14, 24, 1); } else { P.oval('#6f7a72', X(x), y - 4, 11, 9); P.oval('#a9b4a4', X(x) - 1, y - 5, 9, 7); P.oval('#d2dac8', X(x) - 3, y - 8, 4, 2); P.R('#5f9a6a', X(x) - 9, y - 3, 18, 2); } });
    if (K.seen(at.gate * T, 16)) { var gx = X(at.gate * T), lift = min(56, o.gate * 2.4), k; P.R('#5e3c22', gx - 4, -13 * T, 4, 10 * T); P.R('#5e3c22', gx + 16, -13 * T, 4, 10 * T); P.R('#8a5f3a', gx - 8, -13 * T, 32, 8); P.R('#c99a62', gx - 8, -13 * T, 32, 2); for (k = 0; k < 7; k++) { P.R(k % 2 ? '#b8875a' : '#a87848', gx, -11 * T + k * 16 - lift, 16, 16); P.R('#dcb080', gx, -11 * T + k * 16 - lift, 16, 1); P.R('#6e4a2c', gx, -11 * T + k * 16 + 15 - lift, 16, 1); } }
    if (K.seen(PLATE.x - 20, 40)) { var dn = o.gate ? 5 : 0, px = X(PLATE.x); P.R('#7a2f2a', px - 15, PLATE.y - 7 + dn, 30, 8); P.R('#e8506a', px - 14, PLATE.y - 7 + dn, 28, 4); P.R('#ffb0b8', px - 14, PLATE.y - 7 + dn, 28, 1); if (!o.gate) { boardArt(P, px - 34, PLATE.y + 1, 42, ['SLAM'], 2); var ay = PLATE.y - 24 + abs(sin(o.t / 12)) * 7; P.poly('#7a2f2a', [px - 9, ay - 1, px + 9, ay - 1, px, ay + 11]); P.poly('#ffffff', [px - 7, ay, px + 7, ay, px, ay + 9]); P.R('#7a2f2a', px - 4, ay - 9, 8, 9); P.R('#ffffff', px - 3, ay - 8, 6, 9); } }
    /* the buoy that bounces, Mom, her chair */
    var bx = BUOY.x, by = buoyY(o) - (o.boing || 0); if (K.seen(bx, 24)) { var q = (o.boing || 0) * 0.4; P.ln('#8a7a6a', X(bx), by + 8, X(bx) - 16, 47, 1); P.R('#5a4a44', X(bx) - 2, by - 15 + q, 5, 5); P.oval('#7a2320', X(bx), by, 12 + q, 11 - q); P.oval('#ff7a3a', X(bx), by, 11 + q, 10 - q); P.R('#fff4e0', X(bx) - 11 - q, by - 2, 22 + q * 2, 5); P.R('#ffd0a8', X(bx) - 6, by - 7 + q, 5, 2); P.R('#c84a1a', X(bx) - 7, by + 6 - q, 14, 2); }
    var m = o.mom; if (m && K.seen(m.x, 30)) K.person('mom', m.x, groundY(m.x) - (m.run ? abs(sin(o.t / 4)) * 4 : 0), { f: m.f, hop: !m.run && o.chair && !o.fin && o.act === 0 ? o.t % 24 / 24 : 0, wave: o.last > 84 }); if (!o.got || o.fin) chair(o, K);
    var b = o.boat; if (K.seen(b.x - 40, DECK.w + 90)) sloop(o, K);
    if (o.board && K.seen(o.board.x, 40)) board(o, K, o.board.x, o.board.y + 2, -0.1);
    if (o.ride) board(o, K, o.ride.x, o.ride.y + 1, clamp(o.ride.vy * 0.05, -0.3, 0.3));
    o.rays.forEach(function (a) { if (a.t >= 0 && K.seen(a.x - 40, 90)) rayDraw(o, K, a.x, a.y + 4, a.tilt, 1, a.i); }); if (o.c) { rayDraw(o, K, o.c.rx, o.c.ry + 6, 0, -1, 0); }
    o.joy.forEach(function (a) { if (!a.back && a.py < a.y0 - 4) rayDraw(o, K, a.px, a.py, a.tilt, 1, a.n); });
  }
  var BUOY = { x: (at.buoy + 1) * T + 8, y: 3 * T - 10 };
  function buoyY(o) { return o.F > BUOY.x + 20 ? min(BUOY.y, o.L + 1 + sin(o.t / 19) * 2) : BUOY.y; }
  /* Mom: she sits down nearly, then the tide takes the chair and she runs up to where it is dry; and she is always there before it */
  function momTick(o) {
    var m = o.mom || (o.mom = { x: (A1 - 0.6) * T, f: 1, run: 0 }), to = !o.chair ? (A1 - 0.6) * T : o.act === 0 ? (at.edge0 + 5.5) * T : o.fin ? (at.end + 4) * T : (at.bar1 + 2) * T, d = to - m.x; if (abs(d) > 420) m.x = to; else if (abs(d) > 3) { m.x += d > 0 ? 3 : -3; m.f = d > 0 ? 1 : -1; m.run = 1; } else { m.run = 0; m.f = o.fin && !(o.last > 84) || o.act === 1 ? -1 : 1; }
    if (o.fin && K0.cx() > (at.end - 4) * T) { var K = K0; o.last = (o.last || 0) + 1; if (o.last === 84) K.say('MOM', 'He is LEAVING! With my CHAIR!', 2.4); }
  }
  var K0 = KIT;
  function sloop(o, K) {
    var P = K.pen, b = o.boat, x = K.X(b.x), y = round(b.y), t = b.tilt * 0.12, i, D = function (c, a, q, w, h) { P.R(c, x + a, y + q + (a + w / 2 - 59) * t, w, h); };
    for (i = -14; i < DECK.w + 10; i += 2) { var f = (i + 14) / (DECK.w + 24), dep = 24 * Math.pow(sin(min(1, f * 1.08 + 0.06) * Math.PI), 0.5); D('#3a2a20', i, 3, 2, dep + 2); D('#ffffff', i, 4, 2, max(1, dep * 0.55)); D('#e8506a', i, 4 + dep * 0.55, 2, 2); D('#2f7f9a', i, 6 + dep * 0.55, 2, max(1, dep * 0.45 - 2)); } D('#7a5230', -14, 0, DECK.w + 24, 4); D('#d8ab72', -14, 0, DECK.w + 24, 2);
    D('#7a5230', 62, -118, 4, 118); for (i = 0; i < 100; i += 2) { var w = 74 * (1 - i / 112) * (b.st >= 2 ? 1 : 0.24); D(i % 20 < 2 ? '#e8d8b4' : '#fff8e6', 66, -14 - i, w, 2); } D('#7a5230', 64, -13, b.st >= 2 ? 80 : 60, 3); K.person('ruth', b.x + 98, y + 39 * t, { wave: b.st < 2 });
  }
  function over(o, K) {
    front(o, K); if (o.got && !(o.fin && o.F > (at.end + 2) * T)) chair(o, K);
  }
  SEA.toy('race', {
    build: build, pre: pre, move: move, tick: tick, back: back, mid: mid, over: over, hud: hud,
    cam: function (o, K, want) { var cx = K.cx(), y = -150 - max(0, min(K.H, 300) - 264) * 0.36; if (cx > (at.bar3 + 3) * T && cx < (at.sloop + 24) * T && o.act >= 3 && !(K.q.in && K.P.y > LOWY + 24) && o.st !== 'back') return cx > at.sloop * T ? min(want, y + 26) : y; return null; },
    again: function (o, K) { o.c = null; o.ride = null; o.on = null; o.wetT = 0; if (o.st !== 'calm' && ACTS[o.act]) { o.st = 'calm'; o.F = leg(o).from - 10; o.v = 0; o.L = TY; undo(o, K); } },
    state: function (o) { return { act: o.act, half: o.half || 0, st: o.st, F: round(o.F), v: +o.v.toFixed(2), L: round(o.L), gap: round(KIT.cx() - o.F), caught: o.caught, mercy: +o.mercy.toFixed(2), gate: o.gate, pond: +o.pond.toFixed(1), ride: o.ride ? [round(o.ride.x), round(o.ride.y), +o.ride.v.toFixed(2), o.ride.air, o.ride.bumps] : null, stumps: STUMPS.map(function (s) { return [round(s[0] * T), s[1]]; }), rays: o.rays.map(function (a) { return a.t; }), on: o.on ? o.on.i : -1, ray: o.on ? [round(o.on.x), round(o.on.y), o.on.t] : null, next: o.on && o.rays[o.on.i + 1] && o.rays[o.on.i + 1].t >= 0 ? [round(o.rays[o.on.i + 1].x), round(o.rays[o.on.i + 1].y), o.rays[o.on.i + 1].t] : null, hops: o.hops || 0, boat: [round(o.boat.x), round(o.boat.y), o.boat.st], fin: o.fin }; }
  });
  SEA.race = { o: function () { var S = KIT.S, t = S && S.toys.filter(function (q) { return q.name === 'race'; })[0]; return t && t.o; } };
})();
