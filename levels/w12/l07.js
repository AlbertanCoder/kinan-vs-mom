/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-7 THE GLASS WINDOW (Eleuthera): a strip of rock ten metres wide. On one side the calm turquoise
   bank, on the other the whole wild Atlantic. The puzzle level: ONE LEVEL, TWO SIDES. In a doorway the page turns and he stands at the same spot on the other side,
   and what he does on one side changes the other: a cork lets a pool run through the rock, a wave comes through a window and throws a boat up, a barrel that floats
   there opens a gate here. A window in every wall shows the other side, and for two seconds the page tears open where something has changed.
   How it is built: one grid, two sets of blocks (CALM is the level's own data, WILD below). At a turn the blocks, the water and who lives there are changed over;
   he and the picture stay where they are. All of it is one toy, `glass`; what stands where is in the tables at the top. */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };
  run(14, 0); run(4, 0.5, 2); run(4, 2); run(4, 1.5, 0); run(19, 0); run(11, 1, 11); run(125, 11); run(11, 10, 0); run(32, 0);
  var COLS = ground.length, UP = 28;
  var CALM = [
    [34, -9, 37, -1], [69, 0, 86, 10], [76, -6, 80, -6], [84, -11, 88, -11], [87, 6, 95, 10], [96, -9, 104, 10], [105, -7, 106, 10], [107, -5, 108, 10], [109, -3, 110, 10], [111, -1, 112, 10], [113, 0, 121, 10],
    [122, 2, 123, 10], [124, 4, 125, 10], [126, 6, 127, 10], [128, 9, 136, 10], [137, 0, 154, 10], [155, -13, 157, 10], [158, 3, 165, 10], [166, -10, 177, 10], [178, -26, 180, 10]
  ], CALM_OPEN = [[69, 9, 76, 10], [96, -8, 98, -6]];
  var WILD = {
    sea: [[0, 21], [105, 110], [169, 223]],   /* open Atlantic: the floor is row 12 there */
    solid: [
      [22, -6, 25, 13], [43, -14, 44, 10], [69, -14, 71, 10], [72, 0, 86, 10], [76, -2, 77, -1], [73, -4, 75, -1], [76, -6, 80, -6], [84, -2, 84, -1], [85, -4, 86, 10], [84, -11, 88, -11], [87, 6, 95, 10], [96, -5, 100, 10], [101, -16, 104, 13], [111, -9, 113, 13],
      [114, 0, 121, 10], [122, 2, 123, 10], [124, 4, 125, 10], [126, 6, 127, 10], [128, 9, 136, 10], [137, 0, 142, 10], [143, -14, 145, 10], [146, 0, 150, 10], [150, -2, 150, -1], [151, -4, 152, 10], [153, 6, 157, 10], [158, 3, 165, 10], [160, -5, 165, -4], [166, -10, 168, 13]
    ],
    open: [[69, 9, 76, 10], [33, 0, 38, 3]],
    candles: [[30, -3], [33, 1], [35, 2], [38, 1], [40, -3], [48, 5], [52, 9], [66, 6], [74, -5], [76, -3], [78, -8], [79, -8], [88, 3], [91, 4], [94, 3], [90, -2], [92, -2], [98, -7], [99, -7], [117, -3], [119, -3], [129, 5], [131, 3], [133, 5], [139, -3], [147, -3], [154, 3], [156, 3], [155, -2], [161, -7], [163, -7]]
  };
  var CALMC = [
    [7, -2], [8, -3], [9, -3], [10, -2], [18, 1], [20, 1], [22, 0], [30, -2], [31, -3], [40, -2], [42, -2],
    [50, 4], [53, 7], [58, 9], [61, 9], [64, 9], [57, 4], [60, 2], [63, 4], [71, -2], [73, -3], [77, -3], [79, -3], [88, -1], [90, -2], [92, -1],
    [97, -11], [99, -12], [101, -12], [103, -11], [106, -9], [108, -7], [110, -5], [116, -2], [118, -3], [125, 1], [130, 6], [132, 7], [134, 5], [128, 3], [139, -3], [147, -2], [150, -3], [152, -2],
    [160, 0], [163, 0], [160, -5], [163, -5], [161, -9], [163, -9], [168, -12], [170, -13], [198, -2], [200, -3], [202, -3], [204, -2]
  ];
  /* the wild side's candles are listed after the calm ones; the toy hangs them up on their own side (here they wait high over the level, where the sky is free) */
  var all = CALMC.concat(WILD.candles.map(function (c, i) { return [4 + i * 5, -27]; }));

  KinanLevels.register({
    id: '12-7', world: 12, slot: 9, name: 'THE GLASS WINDOW', theme: 307, up: UP, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: COLS, heights: ground,
    spawn: { col: 3, row: -1 }, goal: { col: 211, row: -1 }, s2checkpoints: [[3, 0], [41, 0], [115, 0], [146, 0], [168, -10]],
    solid: CALM, open: CALM_OPEN, foes: [], candles: all,
    goldenCandle: { col: 75, row: 10 },
    secrets: [{ kind: 'visible', col: 78, row: -7, prize: 'heart+candles' }, { kind: 'hidden', col: 75, row: 10, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 85, row: -12, prize: 'heart+candles' }],
    talk: [
      [5, 'MOM', 'Calm water. No crabs. No pigs. Today I sit down.'],
      [9, 'KINAN', 'Good morning! What are you writing?'],
      [10, 'DR. NIA', 'Good morning! Everything. This rock is ten metres wide. On this side it is calm. On the other side is the whole Atlantic.'],
      [11, 'KINAN', 'It looks fine to me.'],
      [12, 'DR. NIA', 'Wait for it.'],
      [28, 'DR. NIA', 'This doorway goes through the rock. Stand in it. It is like turning a page: same spot, other side.', null, 'now'],
      [48, 'MOM', 'A dry pool! Nobody can splash me in here. Please do not touch anything.'],
      [57, 'KINAN', 'I can see the other side in that window. All the water is over THERE.'],
      [59, 'DR. NIA', 'I put the glass in. The real Glass Window has none. People kept asking.'],
      [74, 'KINAN', 'A heart, up on the arch! Four blocks too high. On THIS side.'],
      [84, 'MOM', 'A boat cannot flood, Kinan. A boat is made for sitting.'],
      [117, 'DR. NIA', 'That gate hangs on a rope, and the rope goes through the rock. I love this rock.', null, 'now'],
      [141, 'KINAN', 'Good morning, gate. It is shut. The barrel over there has to go UP.', null, 'now'],
      [147, 'MOM', 'I found a room with no doors! Nobody can get in!'],
      [149, 'KINAN', 'Then how did YOU get in?'],
      [150, 'MOM', 'I am a mom. I find the quiet room.'],
      [167, 'MOM', 'Fine. That WAS a nice view.'],
      [169, 'KINAN', 'The last window. I can see both sides in it.'],
      [201, 'MOM', 'I put it exactly in the middle. The water cannot decide which way to take it.'],
      [206, 'DR. NIA', 'Four o\'clock. One mother, sitting. Oh. No. Never mind.']
    ],
    sea: {
      water: [[14, 1, 25, 2], [45, 1, 76, 10], [87, 1, 95, 5], [122, 1, 136, 8], [158, -9, 165, 2]],
      folk: [[12, -1, 'nia', { wave: true }], [27, -1, 'nia', { wave: true }], [71, -1, 'nia', { wave: true }], [118, -1, 'nia', { wave: true }], [151, -1, 'nia', { wave: true }], [208, -1, 'nia', { wave: true }]],
      crab: [[20, 1, 22], [44, -1, 14], [102, -10, 20], [116, -1, 20], [198, -1, 20]],
      fish: [[91, 3, 'yellow', 5, 24]],
      toys: [['glass', { at: [0, COLS - 1] }]]
    }
  });
  if (!SEA) return;

  /* ---- WHAT STANDS WHERE (columns and rows; px where it says so) -------------------------------------------------------------------- */
  var T = 16, H0 = -UP, H1 = 14;
  var DOORS = [   /* floor: the row he stands on. wall: a doorway in a pool's back wall (else a stone arch of its own) */
    { c: 29, f: 0 }, { c: 40, f: 0 }, { c: 61, f: 11, wall: 1 }, { c: 82, f: 0 }, { c: 97, f: -5, wall: 1 }, { c: 131, f: 9, wall: 1 }, { c: 140, f: 0 }, { c: 148, f: 0 }, { c: 164, f: 3, wall: 1 }
  ];
  var CORKS = [{ id: 'a', x: 66 * T, y: 10 * T - 4, basin: 'a' }, { id: 'b', x: 135 * T - 4, y: 8 * T - 4, basin: 'b' }, { id: 'c', x: 161 * T, y: T + 8, basin: 'c' }];
  var BASIN = { a: { x0: 45 * T, x1: 77 * T, wall1: 69 * T, top: 20, floor: 11 * T }, b: { x0: 122 * T, x1: 137 * T, top: 20, floor: 9 * T }, c: { x0: 158 * T, x1: 166 * T, top: -10 * T + 5, floor: 3 * T } };
  var WINDOWS = [[56, 3, 60, 6], [130, 2, 133, 5]];
  var SHUT = [{ c0: 89, c1: 92, r0: 2, r1: 4 }, { c0: 160, c1: 163, r0: -9, r1: -7 }], WHEEL = [{ x: 99 * T + 8, y: -5 * T - 13 }, { x: 163 * T + 8, y: -5 * T - 13 }];
  var GATE = { c0: 143, c1: 144, r0: -11, r1: -1 }, PER = 330;

  /* the game's own things the toy needs besides the kit (the candles in the air, his outfit from behind): the bridge the sea gets when it is joined */
  var B = null, join = SEA.join; SEA.join = function (b) { B = b; join(b); };
  /* ---- THE ROCK, on both sides: strata that run through all blocks, holes, shells ------------------------------------------------------ */
  var KIT = SEA.kit, hash = KIT.hash, clamp = KIT.clamp, ease = KIT.ease, lit = KIT.lit, mix = KIT.mix, fade = KIT.fade, sin = Math.sin, abs = Math.abs, max = Math.max, min = Math.min, round = Math.round;
  var SIDE = 0;   /* the side that is on show: 0 calm, 1 wild (the block painters ask it) */
  var ROCK = [
    { c: ['#efdcb0', '#e6d0a0', '#dcc38f', '#cbad78'], d: '#a98a5e', k: '#7e6242', l: '#fdf3d4', top: ['#fffbe8', '#f8e7b8', '#dcbf86'], w: ['#b89d72', '#ad9067', '#a2855d', '#8d7250'], wd: '#6e573c' },
    { c: ['#70828b', '#64757e', '#586871', '#4a5963'], d: '#3a4852', k: '#25313b', l: '#a2b6ba', top: ['#d2e6e2', '#93adb0', '#5e757c'], w: ['#394753', '#33404b', '#2d3943', '#25303a'], wd: '#1a232c' }
  ];
  function band(X, Y) { var v = (Y + sin(X / 46) * 6 + sin(X / 17 + Y / 60) * 2.4) / 9, b = Math.floor(v); return v - b < 0.16 ? 3 : hash(b, 3) % 3; }
  function strata(P, cols, x0, y0, w, h) { for (var y = 0; y < h; y += 2) { var last = -1, xs = 0; for (var x = 0; x <= w; x += 4) { var q = x >= w ? -2 : band(x0 + x, y0 + y); if (q !== last) { if (last >= 0) P.R(cols[last], xs, y, min(x, w) - xs, 2); xs = x; last = q; } } } }
  function rock(P, tx, ty, i, side) {
    var R = ROCK[side], x0 = tx * 16, h = hash(tx, ty + 40), k, q, x, y, w; strata(P, R.c, x0, ty * 16, 16, 16);
    if (h % 3 === 0) { x = 2 + h % 8; y = 6 + (h >> 4) % 5; w = 3 + (h >> 6) % 4; P.R(R.d, x, y, w, 3); P.R(R.k, x + 1, y, w - 1, 2); P.R(R.l, x, y + 3, w, 1); }
    if (h % 5 === 1) { P.R(R.d, 10 - h % 5, 3 + (h >> 3) % 9, 2, 2); P.R(R.l, 3 + h % 9, 12, 3, 1); }
    if (h % 31 === 7 && !i.u) { P.oval(R.l, 8, 8, 4, 3); P.R(R.d, 6, 7, 1, 3); P.R(R.d, 8, 6, 1, 4); P.R(R.d, 10, 7, 1, 3); }   /* a shell in the stone */
    if (h % 37 === 11 && !i.u) { P.poly(R.l, [8, 3, 9, 7, 13, 7, 10, 9, 11, 13, 8, 11, 5, 13, 6, 9, 3, 7, 7, 7]); }   /* a starfish print */
    if (i.l) { P.R(R.l, 0, 0, 2, 16); if (h % 2) P.R(R.c[1], 0, 4 + h % 6, 1, 3); } if (i.r) { P.R(R.d, 13, 0, 3, 16); P.R(R.k, 15, 0, 1, 16); }
    if (i.d) { P.R(R.d, 0, 12, 16, 4); P.R(R.k, 0, 15, 16, 1); for (k = 0; k < 3; k++) P.R(R.d, 2 + k * 5 + h % 3, 16, 2, 1 + (h >> k) % 3); }
    if (i.u) { P.R(R.top[2], 0, 0, 16, 7); P.R(R.top[1], 0, 0, 16, 5); P.R(R.top[0], 0, 0, 16, 2); for (k = 0; k < 16; k += 4) { q = (h >> k / 4) % 4; P.R(R.top[2], k + q % 3, 7, 2, q); } if (h % 7 === 2) P.R(R.top[2], 4, 3, 5, 1); }
    return true;
  }
  /* what lies in the stone: old shells, corals and hollows, each some blocks big, and it gets darker the deeper it is under the open air */
  function inside(P, tx, ty, side, D) {
    if (!D) return; var R = ROCK[side], g = P.g, u, v; if (D(tx, ty) > 1) for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
      var cx = Math.floor(tx / 7) + a, cy = Math.floor((ty + 40) / 5) + b, h = hash(cx * 3 + 1, cy * 7 + side); if (h % 6 === 0) continue; var px = cx * 112 + 20 + h % 70 - tx * 16, py = (cy * 5 - 40) * 16 + 16 + (h >> 7) % 46 - ty * 16, k = (h >> 4) % 6, r = 13 + (h >> 9) % 9; if (px < -r * 2.4 || px > 16 + r * 2.4 || py < -r * 2 || py > 16 + r * 2 || D(tx + Math.floor(px / 16), ty + Math.floor(py / 16)) < 1.6 + r / 16 * (k === 3 || k === 5 ? 1.5 : 1)) continue;
      g.save(); g.beginPath(); g.rect(0, 0, 16, 16); g.clip(); var c = lit(R.c[0], 0.34), d = R.d, q;
      if (k === 0) { P.disc(d, px, py + 1, r); P.disc(R.c[2], px, py, r); for (q = 0; q < 62; q++) { var an = q * 0.26, rr = r * (1 - q / 66); P.R(q % 5 ? c : R.l, px + Math.cos(an) * rr * 0.86 - 1, py + sin(an) * rr * 0.8 - 1, 2, 2); } }
      else if (k === 1) { P.oval(d, px, py + 1, r, r * 0.8); P.oval(R.c[0], px, py, r, r * 0.8); for (q = -r + 3; q < r - 2; q += 4) for (var y = -r * 0.7; y < r * 0.7; y += 2) if (Math.pow(q / r, 2) + Math.pow(y / (r * 0.76), 2) < 0.9) P.R(R.d, px + q + sin(y / 3 + q) * 1.6, py + y, 1, 2); }
      else if (k === 2) { for (q = -2; q <= 2; q++) { P.ln(d, px + 1, py + r, px + q * r * 0.42 + 1, py - r * 0.9 + abs(q) * 4, 3); P.ln(c, px, py + r, px + q * r * 0.42, py - r * 0.9 + abs(q) * 4, 2); P.R(R.l, px + q * r * 0.42 - 1, py - r * 0.9 + abs(q) * 4 - 1, 3, 2); } }
      else if (k === 3) { P.oval(R.l, px, py + 2, r * 1.5, r * 0.62); P.oval(R.k, px, py, r * 1.5, r * 0.6); P.oval(R.k, px, py - 1, r * 1.34, r * 0.46); P.oval('#1c1824', px, py - 2, r * 1.2, r * 0.36); if (h % 3 === 0) { P.R('#fff6c8', px - 5, py - 2, 3, 2); P.R('#fff6c8', px + 3, py - 2, 3, 2); P.R('#141a2a', px - 4, py - 2, 1, 1); P.R('#141a2a', px + 4, py - 2, 1, 1); } else { P.disc('#ff9a6a', px + 4, py + 2, 3); P.R('#ffd0a8', px + 3, py, 2, 1); P.R(R.c[0], px - 9, py + 3, 7, 2); } }
      else if (k === 4) { P.poly(d, [px, py - r, px + r * 0.34, py - r * 0.3, px + r, py - r * 0.2, px + r * 0.44, py + r * 0.24, px + r * 0.6, py + r * 0.9, px, py + r * 0.46, px - r * 0.6, py + r * 0.9, px - r * 0.44, py + r * 0.24, px - r, py - r * 0.2, px - r * 0.34, py - r * 0.3]); P.poly(c, [px - 1, py - r + 1, px + r * 0.3 - 1, py - r * 0.3, px + r - 2, py - r * 0.24, px + r * 0.4 - 1, py + r * 0.2, px + r * 0.54, py + r * 0.8, px - 1, py + r * 0.4, px - r * 0.6, py + r * 0.8, px - r * 0.44, py + r * 0.2, px - r, py - r * 0.24, px - r * 0.34, py - r * 0.3]); }
      else { P.oval(d, px, py + 1, r * 1.7, r * 0.5); P.oval(R.c[(h >> 3) % 3], px, py, r * 1.7, r * 0.48); P.R(R.l, px - r, py - r * 0.4, r * 1.6, 1); P.R(d, px - r * 0.6, py + 1, r * 1.1, 1); }
      g.restore();
    }
    for (u = 0; u < 2; u++) for (v = 0; v < 2; v++) { var X = tx + u * 0.5 - 0.25, Y = ty + v * 0.5 - 0.25, x0 = Math.floor(X), y0 = Math.floor(Y), fx = X - x0, fy = Y - y0, e = (D(x0, y0) * (1 - fx) + D(x0 + 1, y0) * fx) * (1 - fy) + (D(x0, y0 + 1) * (1 - fx) + D(x0 + 1, y0 + 1) * fx) * fy; e = min(0.5, (e - 1.4) * 0.062); if (e > 0.01) P.R(side ? 'rgba(8,16,30,' + e.toFixed(3) + ')' : 'rgba(74,34,44,' + e.toFixed(3) + ')', u * 8, v * 8, 8, 8); }
  }
  /* how far every block is from the open air (in blocks): the light falls into the stone from there */
  function field(G) {
    var D = [], c, r, n, get = function (x, y) { return x < 0 || x >= COLS || y > H1 ? 12 : y < H0 ? 0 : D[x][y - H0]; }; for (c = 0; c < COLS; c++) { D.push([]); for (r = H0; r <= H1; r++) D[c].push(G[c][r - H0] === 1 ? 12 : 0); }
    for (n = 0; n < 2; n++) { for (c = 0; c < COLS; c++) for (r = H0; r <= H1; r++) if (D[c][r - H0]) D[c][r - H0] = min(D[c][r - H0], get(c - 1, r) + 1, get(c, r - 1) + 1, get(c - 1, r - 1) + 1.4, get(c - 1, r + 1) + 1.4); for (c = COLS - 1; c >= 0; c--) for (r = H1; r >= H0; r--) if (D[c][r - H0]) D[c][r - H0] = min(D[c][r - H0], get(c + 1, r) + 1, get(c, r + 1) + 1, get(c + 1, r + 1) + 1.4, get(c + 1, r - 1) + 1.4); }
    return function (x, y) { x = max(0, min(COLS - 1, x)); return y > H1 ? min(12, get(x, H1) + (y - H1)) : get(x, y); };
  }
  function tile(P, t, tx, ty, i) {
    if (SIDE === 0 && tx >= GATE.c0 && tx <= GATE.c1 && ty >= GATE.r0 && ty <= GATE.r1) return true;   /* (the gate paints itself) */
    if (i.slope) { var R = ROCK[SIDE]; for (var x = 0; x < 16; x++) { var q = i.slope(x); if (q <= 0) continue; for (var y = 16 - q; y < 16; y += 2) P.R(R.c[band(tx * 16 + x, ty * 16 + y)], x, y, 1, 2); P.R(R.top[2], x, 16 - q, 1, min(7, q)); P.R(R.top[1], x, 16 - q, 1, min(5, q)); P.R(R.top[0], x, 16 - q, 1, min(2, q)); } return true; }
    rock(P, tx, ty, i, SIDE); inside(P, tx, ty, SIDE, GL ? GL.d[SIDE] : null); return true;
  }
  /* the wall behind a pool or a room: the same stone in the shade, a rim on top, darker the deeper */
  function wallPic(K, c0, r0, c1, r1, side, rim) {
    var w = (c1 - c0 + 1) * 16, h = (r1 - r0 + 1) * 16; return K.pic('gwall' + [c0, r0, c1, side], w, h + 8, function (P) {
      var R = ROCK[side], g = P.g, r = P.rnd(c0 * 7 + side), n, x, y; g.save(); g.translate(0, 8); strata(P, R.w, c0 * 16, r0 * 16 + 77, w, h);
      for (n = 0; n < w * h / 900; n++) { x = r(w); y = r(6, h - 6); var a = 3 + r(9); P.R(R.wd, x, y, a, 3); P.R(lit(R.w[0], 0.18), x, y + 3, a, 1); }
      for (n = 0; n < w / 60; n++) { x = r(w); y = r(h * 0.2, h * 0.8); P.ln(R.wd, x, y, x + r(-14, 14), y + r(14, 34)); }
      var q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(10,12,30,.0)'); q.addColorStop(0.25, 'rgba(10,12,30,.12)'); q.addColorStop(1, 'rgba(10,12,30,.42)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
      if (rim) for (x = 0; x < w; x += 4) { n = round(3 + sin((c0 * 16 + x) / 23) * 2 + sin((c0 * 16 + x) / 9)); P.R(R.top[2], x, -n, 4, n + 4); P.R(R.top[1], x, -n, 4, n + 1); P.R(R.top[0], x, -n, 4, 2); }
      g.restore();
    });
  }
  var WALLS = [[45, 0, 76, 10, 2, 1], [87, 0, 95, 5, 0, 1], [96, -8, 98, -6, 0, 0], [122, 0, 136, 8, 2, 1], [158, -11, 165, 2, 0, 1], [33, 0, 38, 3, 1, 1], [87, -4, 95, 5, 1, 1], [153, -4, 157, 5, 1, 1], [158, -11, 165, 5, 1, 1]];   /* [c0, r0, c1, r1, on which side (2: both), a rim] */

  /* ---- THE STATE ----------------------------------------------------------------------------------------------------------------------- */
  function body(x0, x1, y0, y1) { return { x0: x0, x1: x1, y0: y0, y1: y1, tide: false, h: null, v: null }; }
  function cellsOf(K, side) {   /* the blocks of the wild side, made from the same ground and its own table */
    var g = []; if (!side) { for (var c = 0; c < COLS; c++) { g.push([]); for (var r = H0; r <= H1; r++) g[c].push(K.tile(c, r)); } return g; }
    var H = ground.slice(); WILD.sea.forEach(function (s) { for (var c = s[0]; c <= s[1]; c++) H[c] = 192; });
    for (c = 0; c < COLS; c++) { var hL = c ? H[c - 1] : H[c], d = H[c] - hL, col = []; if (abs(d) > 16) d = 0; for (r = H0; r <= H1; r++) { var top = Math.floor(min(H[c], d ? hL : H[c]) / 16); col.push(r < top ? 0 : d && r === top ? (d === -8 ? 10 : d === 8 ? 11 : d === -16 ? 12 : 13) : 1); } g.push(col); }
    WILD.solid.forEach(function (q) { for (var x = q[0]; x <= q[2]; x++) for (var y = q[1]; y <= q[3]; y++) g[x][y - H0] = 1; }); WILD.open.forEach(function (q) { for (var x = q[0]; x <= q[2]; x++) for (var y = q[1]; y <= q[3]; y++) g[x][y - H0] = 0; });
    return g;
  }
  function put(o, K, side, c, r, t) { if (o.g[side][c][r - H0] === t) return; o.g[side][c][r - H0] = t; if (o.ch) for (var x = c - 1; x <= c + 1; x++) { var e = o.ch[side + '_' + floor(x / 16)]; if (e) (e.bad || (e.bad = {}))[x - 16 * floor(x / 16)] = 1; } if (o.side === side) K.set(c, r, t); }
  var LOW = [{ at: [0, -UP], w: COLS * T, h: (UP + 40) * T, live: function (P, t, K) { lowLand(P, t, K); } }];
  var SETS = ['things', 'folk', 'life', 'schools', 'grass', 'vents', 'streams', 'pockets', 'hide'];
  function build(d, base, K) {
    var S = K.S, o = { side: 0, t: 0, turn: null, run: null, stand: 0, lock: -1, dn: false, turns: 0, at: { a: 1, b: 0 }, f: { a: 0, b: 1 }, flow: {}, shut: [0, 0], open: [false, false], spin: [0, 0], corkc: false, ck: 0, lev: BASIN.c.floor, gate: 0, sw: 0, p: 0, jet: 0, pour: 0, waves: 0, mom: { st: 'start', x: 6 * T, y: 0, f: 1 }, peek: null, hint: { k: '', t: 0, n: 0 }, cover: 1, near: -1, skins: [], chair: 0, end: 0, said: {} };
    for (var r = GATE.r0; r <= GATE.r1; r++) { K.set(GATE.c0, r, 1); K.set(GATE.c1, r, 1); }
    o.g = [cellsOf(K, 0), cellsOf(K, 1)]; o.d = [field(o.g[0]), field(o.g[1])];
    var a = { }, w = { w: S.w, up: S.up, opt: {}, tw: null }; ['bodies', 'pockets', 'vents', 'streams', 'grass', 'schools', 'folk', 'life', 'decks', 'things', 'toys', 'hide'].forEach(function (k) { w[k] = []; });
    SEA.add(w, { things: LOW.concat(DECOR(1)), crab: [[118, -1, 18]] }, base); a.things = []; SEA.add(Object.assign({}, w, { things: a.things }), { things: LOW.concat(DECOR(0)) }, base);
    o.sets = [{}, {}]; SETS.forEach(function (k) { o.sets[0][k] = k === 'things' ? a.things : S[k]; o.sets[1][k] = w[k]; }); S.things = a.things;
    var b = o.b = { lag: body(15 * T + 8, 24 * T + 8, 20, 32), a0: body(BASIN.a.x0, BASIN.a.x1, 176, 176), p20: body(87 * T, 96 * T, 20, 96), b0: body(BASIN.b.x0, BASIN.b.x1, 20, 144), c0: body(BASIN.c.x0, BASIN.c.x1, 48, 48), sl: body(-40 * T, 22 * T, 30, 240), p1: body(33 * T, 39 * T, 24, 64), a1: body(BASIN.a.x0, BASIN.a.x1, 20, 176), p21: body(87 * T, 96 * T, 36, 96), gap: body(105 * T, 111 * T, 40, 240), b1: body(BASIN.b.x0, BASIN.b.x1, 144, 144), p3: body(153 * T, 166 * T, 36, 96), sr: body(169 * T, (COLS + 40) * T, 34, 240) };
    o.bs = [[b.lag, b.a0, b.p20, b.b0, b.c0], [b.sl, b.p1, b.a1, b.p21, b.gap, b.b1, b.p3, b.sr]]; S.bodies = o.bs[0];
    o.boat = K.pad(60, { x: 88 * T + 4, y: 15, look: 'none', own: true, f: function (m) { var e = o.jet; m.x = 88 * T + 4 + (92 * T + 2 - 88 * T - 4) * e * e; m.y = 15 + (-9 * T - 15) * e + (e > 0.97 ? sin(o.t / 7) * 1.6 : sin(o.t / 31) * 1.2); m.gone = o.side === 1; } });
    o.raft = K.pad(80, { x: 158 * T + 2, y: 42, look: 'none', own: true, f: function (m) { m.y = min(42, o.lev - 5 + (o.lev < 40 ? sin(o.t / 27) * 1.2 : 0)); m.x = 158 * T + 2 + 44 * ease(clamp((20 - m.y) / 150, 0, 1)); m.gone = o.side === 1; } });
    return o;
  }
  /* the page has turned: the other side's blocks, water, people and candles. He stays where he is */
  function swap(o, K, to) {
    var S = K.S, c, r; o.side = SIDE = to; for (c = 0; c < COLS; c++) for (r = H0; r <= H1; r++) K.set(c, r, o.g[to][c][r - H0]);
    SETS.forEach(function (k) { S[k] = o.sets[to][k]; }); S.bodies = o.bs[to].filter(full); var pc = K.L && K.L.pipeCells; if (pc) { if (to) pc.add(-1); else pc.delete(-1); }   /* (the kept pictures of the ground are painted afresh: their key has the size of this set in it) */
    if (K.P) { K.q.last = null; K.P.rideM = null; } hang(o); o.peek = null;
  }
  var full = function (b) { return b.y1 - b.y0 > 5; };
  /* the candles of the side he is not on hang out of the picture */
  function hang(o) { if (!B) return; var cs = B.candles; if (o.cs !== cs) { o.cs = cs; var wild = []; cs.forEach(function (c) { c.gw = 0; if (c.y < H0 * T + 40) { c.gw = 1; wild.push(c); } c.gy = c.y; }); wild.forEach(function (c, i) { var q = WILD.candles[round((c.x - 5) / T - 4) / 5]; c.x = q[0] * T + 5; c.gy = q[1] * T + 4; }); cs.forEach(function (c) { c.gx = c.x; }); } o.cs.forEach(function (c) { if (c.gw == null) return; c.vader = 0; c.x = c.gx; c.y = c.gw === o.side ? c.gy : c.gy + 9000; }); }   /* (the cat pulls candles over: not through the page) */

  function levels(o) {
    var b = o.b, s = o.sw, y = function (B0, f) { return B0.floor - (B0.floor - B0.top) * f; };
    b.a0.y0 = y(BASIN.a, o.f.a); b.a1.y0 = y(BASIN.a, 1 - o.f.a) - s * 5 * (1 - o.f.a); b.b0.y0 = y(BASIN.b, o.f.b); b.b1.y0 = y(BASIN.b, 1 - o.f.b) - s * 5 * (1 - o.f.b); b.c0.y0 = o.lev;
    b.sl.y0 = 30 - s * 40; b.sr.y0 = 34 - s * 44; b.gap.y0 = 40 - s * 60; b.p1.y0 = 24 - s * 21; b.p21.y0 = 36 - s * 96; b.p3.y0 = 36 - s * 88;
  }
  function pre(o, K) {
    var P = K.P, q = K.q, S = K.S, k, p; o.t++; if (o.cs !== (B && B.candles)) hang(o);
    /* the swell: calm, the sea draws back, the big one, and down again */
    p = o.p = (o.t + 90) % PER; o.sw = p < 110 ? 0 : p < 155 ? -0.16 * ease((p - 110) / 45) : p < 218 ? -0.16 + 1.16 * ease((p - 155) / 63) : p < 276 ? 1 : 1 - ease((p - 276) / 54);
    if (p === 120) K.tone(70, 0.9, { type: 'sine', vol: o.side ? 0.12 : 0.03, slide: 120 }); if (p === 206) { K.noise(0.9, { filter: 'lowpass', freq: o.side ? 1500 : 500, vol: o.side ? 0.16 : 0.03 }); K.tone(60, 0.5, { type: 'sine', vol: o.side ? 0.2 : 0.04, slide: 34 }); if (o.side) K.haptic(14); }
    var j = (p - 190 + PER) % PER; o.jet = !o.open[0] ? 0 : j < 56 ? ease(j / 56) : j < 150 ? 1 : j < 200 ? 1 - ease((j - 150) / 50) : 0;
    for (k in o.at) { var to = o.at[k] ? 0 : 1, v = o.f[k]; o.f[k] = v < to ? min(to, v + 1 / 150) : max(to, v - 1 / 150); if (o.flow[k]) { if (o.f[k] === to) { o.flow[k] = 0; K.tone(210, 0.12, { type: 'sine', vol: 0.12, slide: 520 }); } else if (o.t % 7 === 0) K.tone(130 + (o.t % 21) * 9, 0.09, { type: 'sine', vol: 0.05, slide: 90 }); } }
    for (k = 0; k < 2; k++) if (o.open[k] ? o.shut[k] < 1 : o.shut[k] > 0) { o.shut[k] = clamp(o.shut[k] + (o.open[k] ? 1 : -1) / 50, 0, 1); if (o.t % 8 === 0) K.noise(0.06, { filter: 'lowpass', freq: 600, vol: 0.06 }); }
    /* the closed room: every big wave pours in; without the cork it all runs out again */
    o.pour = o.open[1] && p > 184 && p < 274 ? min(1, (p - 184) / 12, (274 - p) / 12) : 0; if (o.pour > 0) { if (p === 200) { o.waves += o.corkc ? 1 : 0; K.noise(1.1, { filter: 'bandpass', freq: 900, vol: o.side ? 0.05 : 0.14 }); if (!o.side && o.corkc) momWave(o, K); } o.lev = max(BASIN.c.top, o.lev - o.pour * (o.corkc ? 0.86 : 0.7)); } if (!o.corkc && o.lev < BASIN.c.floor) o.lev = min(BASIN.c.floor, o.lev + (o.pour ? 0.4 : 1.9));
    /* the gate hangs on the barrel */
    var up = o.f.b < 0.12 ? 1 : 0; if (o.gate !== up) { o.gate = clamp(o.gate + (up ? 1 : -1) / 70, 0, 1); if (o.t % 9 === 0) K.noise(0.07, { filter: 'lowpass', freq: 420, vol: 0.06 }); var rows = GATE.r1 - GATE.r0 + 1, freeR = Math.floor(o.gate * (rows + 0.01)); for (var r = GATE.r0; r <= GATE.r1; r++) { var on = r <= GATE.r1 - freeR ? 1 : 0; put(o, K, 0, GATE.c0, r, on); put(o, K, 0, GATE.c1, r, on); } if (o.gate === 1) { K.sparks(GATE.c0 * T + 16, -30, 12, ['#fff', '#ffd860']); [392, 494, 587, 784].forEach(function (f, i) { K.tone(f, 0.3, { type: 'sine', vol: 0.06, at: i * 0.1 }); }); } }
    var was = q.in && q.in.y0; levels(o); S.bodies = o.bs[o.side].filter(full);
    if (q.in && !q.ride && q.d < 22 && S.bodies.indexOf(q.in) >= 0) { var dy = q.in.y0 - was, ny = P.y + dy; if (dy && !K.solid(Math.floor((P.x + 2) / T), Math.floor((ny + (dy < 0 ? 0 : P.h)) / T)) && !K.solid(Math.floor((P.x + P.w - 2) / T), Math.floor((ny + (dy < 0 ? 0 : P.h)) / T))) P.y = ny; }   /* (the water takes him along, up and down) */
    /* the fountain takes him along: whoever swims under the boat when it starts is on board a moment later */
    if (!o.side && j > 2 && j < 44 && o.open[0] && q.in === o.b.p20 && !q.ride && !o.scoop && !P.dead && abs(K.cx() - o.boat.x - 30) < 46) { o.scoop = { t: 0 }; q.in = null; P.s2swim = false; q.dash = 0; K.pop(P.x - 10, P.y - 14, 'WHOOSH!', 40, '#eafffb'); K.noise(0.5, { filter: 'bandpass', freq: 1500, vol: 0.12 }); }
    /* how the water looks on each side */
    if (S.skin && S.skin !== o.skins[0] && S.skin !== o.skins[1]) { S.skin.veil = [S.skin.veil[0], 0, 0, S.skin.veil[0]]; o.skins = [S.skin, Object.assign({}, S.skin, WILDSEA, { key: S.skin.key + 'w' })]; } if (o.skins.length) S.skin = o.skins[o.side];
  }
  var WILDSEA = { far: (function () { var f = []; f[10] = { p: 0.3, w: 700, y: 40, h: 330, paint: function (P, w) { SEA.art.reef(P, w, 120, 80, 'rgba(24,62,88,.6)', 8, 'rgba(90,150,166,.3)'); } }; f[11] = { p: 0.55, w: 700, y: 80, h: 360, paint: function (P, w) { SEA.art.reef(P, w, 150, 100, 'rgba(12,38,60,.7)', 15, 'rgba(60,116,138,.35)'); SEA.art.fishes(P, w, 20, 70, 9, 'rgba(190,220,224,.35)', 5); } }; return f; })(),
    pal: ['#8cc4c4', '#3f8698', '#20566f', '#143a55', '#0b2539'], veil: ['#2f7f94', 0, 0, '#2f7f94'], line: '#eef8f4', lid: '#a8d4d4', ray: '#cfe4ea', rays: 0.05, net: 0.14 };

  /* ---- THE DOORWAYS: stand still in one (or press ▼), and the page turns ----------------------------------------------------------------- */
  var TURN = 40, SWAP = 3;
  function doors(o, K) {
    var P = K.P, q = K.q, x = K.cx(), feet = P.y + P.h, at = -1, dn = q.hy > 0; if (o.turn || o.run || P.dead || q.ride) return;
    DOORS.forEach(function (d, i) { if (abs(x - (d.c * T + 8)) < 15 && abs(feet - d.f * T) < (q.in ? 26 : 4)) at = i; });
    if (at !== o.lock) o.lock = -1; o.near = at; var fresh = dn && !o.dn; o.dn = dn; if (at < 0) { o.stand = 0; return; }
    if (o.lock === at) { if (fresh && o.sinceTurn > 24) go(at); return; }
    if (fresh && P.onGround) { go(at); return; }
    if (q.hx === 0 && abs(P.vx) < 0.6 && (P.onGround || q.in)) { o.stand += dn ? 3 : 1; if (o.stand > (q.in ? 28 : 36)) go(at); } else o.stand = max(0, o.stand - 3);
    function go(i) { o.turn = { t: 0, to: 1 - o.side, d: i }; o.lock = i; o.stand = 0; o.sinceTurn = 0; o.turns++; P.vx = 0; page(K); }
  }
  function page(K) { K.noise(0.34, { filter: 'bandpass', freq: 2600, vol: 0.1 }); K.tone(520, 0.12, { type: 'triangle', vol: 0.05, slide: 260 }); K.tone(300, 0.1, { type: 'triangle', vol: 0.07, slide: 620, at: 0.3 }); K.noise(0.1, { filter: 'lowpass', freq: 700, vol: 0.08, at: 0.5 }); }
  function move(o, K) {
    var P = K.P, q = K.q; if (o.run) { runMove(o, K); }
    if (o.scoop) { var b = o.boat, tx = clamp(P.x, b.x + 6, b.x + 34 - P.w), ty = b.y - P.h; o.scoop.t++; P.x += (tx - P.x) * 0.18; P.y += (ty - P.y) * min(1, 0.16 + o.scoop.t * 0.03); P.vx = P.vy = q.vx = q.vy = q.ox = q.oy = 0; q.in = null; P.s2swim = false; if (abs(P.y - ty) < 2 && o.scoop.t > 8 || o.scoop.t > 60) { P.y = ty; P.onGround = true; P.rideM = b; o.scoop = null; } return true; }
    if (!o.turn && !o.run) return false;
    P.vx = 0; P.vy = q.in ? 0 : 0.5; q.vx = q.vy = q.ox = q.cx = q.cy = 0; q.oy = P.vy; q.dash = 0; K.input.jumpBuf = K.input.fireBuf = 0; P.inv = max(P.inv, 2); return true;
  }

  /* ---- WHAT CAN BE KICKED ---------------------------------------------------------------------------------------------------------------- */
  function kicks(o, K) {
    o.corks.forEach(function (c) {
      if (c.id === 'c' && o.side) return; if (abs(K.cx() - c.x) > 60 || !K.kicked(c, 30, 34)) return;
      if (c.id === 'c') { o.corkc = !o.corkc; o.waves = 0; K.tone(o.corkc ? 180 : 320, 0.14, { type: 'triangle', vol: 0.16, slide: o.corkc ? 90 : 620 }); K.pop(c.x - 12, c.y - 24, o.corkc ? 'THUNK!' : 'PLOP!', 40, '#ffe9b0'); K.sparks(c.x, c.y, 8, ['#e8b878', '#fff']); return; }
      if (o.at[c.id] !== o.side) { K.tone(140, 0.09, { type: 'triangle', vol: 0.14, slide: 110 }); K.pop(c.x - 10, c.y - 24, 'TOK', 34, '#ffd9a0'); K.toast(o.side ? 'It does not move. <b>All the water</b> on the calm side is holding it' : 'It does not move. <b>The whole Atlantic</b> is pushing on the other end', 2600); return; }
      o.at[c.id] = 1 - o.side; o.flow[c.id] = 1; K.tone(260, 0.16, { type: 'sine', vol: 0.22, slide: 900 }); K.noise(0.5, { filter: 'bandpass', freq: 800, vol: 0.12 }); K.pop(c.x - 12, c.y - 26, 'PLOP!', 44, '#ffe9b0'); for (var i = 0; i < 16; i++) K.bubble(c.x + sin(i) * 9, c.y + sin(i * 2.3) * 9, i % 3 ? 1 : 2, sin(i * 1.7) * 1.6, -0.6);
      peek(o, c.id === 'a' ? (o.side ? 58 * T : 60 * T) : 131 * T, c.id === 'a' ? 100 : 76, 190);
      if (c.id === 'a' && o.side && K.once('rise')) { K.say('MOM', 'Kinan? I am going up. Why am I going up?', 2.8); K.say('DR. NIA', 'Ten past nine. One mother, rising.', 2.6); }
    });
    WHEEL.forEach(function (w, i) {
      w = o['wh' + i] || (o['wh' + i] = { x: w.x, y: w.y }); if (!o.side || abs(K.cx() - w.x) > 60 || !K.kicked(w, 34, 36)) return; o.open[i] = !o.open[i]; o.first = o.open[i] ? i + 1 : 0; K.snd.bell(i ? 330 : 294); K.pop(w.x - 14, w.y - 26, o.open[i] ? 'CREAK!' : 'CLUNK', 44, '#ffe9b0'); K.candles(o.said['w' + i] ? 0 : 3, w.x, w.y - 8); o.said['w' + i] = 1;
      peek(o, i ? 162 * T : 90 * T, i ? -8 * T : 30, 110); K.toast(o.open[i] ? 'The shutter is open. <b>Now the waves can get through the rock</b>' : 'The shutter is shut again', 2600);
    });
  }
  function peek(o, x, y, n) { o.peek = { x: x, y: y, t: 0, n: n }; }

  /* ---- MOM AND HER CHAIR ------------------------------------------------------------------------------------------------------------------- */
  function momWave(o, K) { var n = o.waves; if (o.mom.st !== 'room' || o.said['m' + n]) return; o.said['m' + n] = 1; if (n === 1) K.say('MOM', 'What was that?', 1.8); if (n === 2) K.say('MOM', 'What was THAT?', 1.8); if (n === 3) K.say('MOM', 'Kinan! This room has no ROOF!', 2.2); }
  function mom(o, K) {
    var m = o.mom, x = K.cx(), y = K.P.y; m.t = (m.t || 0) + 1;
    if (m.st === 'start') { if (!o.chair && x > 12.3 * T && !o.side) { o.chair = 1; K.noise(0.8, { filter: 'bandpass', freq: 1300, vol: 0.2 }); K.tone(200, 0.5, { type: 'sine', vol: 0.12, slide: 900 }); K.say('MOM', 'MY CHAIR!', 1.6); for (var i = 0; i < 26; i++) K.part(7 * T + 8, -2, { vx: (hash(i, 3) % 100 - 50) / 40, vy: -3 - hash(i, 5) % 40 / 10, g: 0.13, life: 50, size: 2, color: i % 3 ? '#ffffff' : '#bff0ee' }); } if (o.chair) o.chair++; if (x > 32 * T) m.st = 'pool'; }
    if (m.st === 'pool') { m.x = 57 * T; m.y = min(176, o.b.a0.y0 + 9); if (o.side) o.poolT = 0; if (!o.side && o.f.a > 0.97 && x > 67 * T && y < 8) { m.st = 'run'; m.x = 66 * T; m.y = 0; K.say('MOM', 'New plan. The BOAT.', 2); } }
    if (m.st === 'run') { m.x += m.x < x - 60 ? 3.4 : 2.3; m.y = 0; m.f = 1; if (m.x > 86 * T || x > 93 * T) { m.st = 'boat'; } }
    if (m.st === 'boat') { m.x = o.boat.x + 17; m.y = o.boat.y; if (o.jet > 0.5 && !o.side && !o.said.fly) { o.said.fly = 1; K.say('MOM', 'I said SIT. I did not say FLY.', 2.4); K.say('DR. NIA', 'Ten to twelve. One mother, flying.', 2.6); } if (x > 121 * T) m.st = 'room'; }
    if (m.st === 'room') { m.x = o.raft.x + 60; m.y = o.raft.y; if (x > 190 * T) m.st = 'end'; }
    if (m.st === 'end') { m.x = 204 * T; m.y = 0; if (x > 207.6 * T && !o.end) { o.end = 1; K.noise(0.9, { filter: 'lowpass', freq: 1300, vol: 0.12 }); } if (o.end) { o.end++; if (o.end === 70) K.say('MOM', 'It decided.', 2.4); if (o.end < 90 && o.end % 4 === 0) K.part(205 * T + o.end * 2, -4, { vx: 1.4, vy: -1.4, g: 0.12, life: 26, size: 2, color: '#eafffb' }); } }
  }

  /* ---- WHEN HE DOES NOT KNOW WHAT TO DO: Dr. Nia says it, and an arrow shows it ---------------------------------------------------------- */
  function where(o, K) /* DR. NIA says */ {
    var c = K.cx() / T, y = K.P.y + K.P.h, s = o.side; if (o.turn || o.run) return null;
    if (c < 26) return null;
    if (c < 44 && !s) return c < 34 ? ['Stand still in the doorway, or press DOWN. The page turns by itself.', 29, 0] : null;
    if (c < 45 && s) return c < 38 ? ['Same spot, other side! There is no cliff here. Swim or jump across.', 40, 0] : ['The next doorway takes you back.', 40, 0];
    if (c > 45 && (c < 72 || c < 78 && y > 100)) {
      if (o.at.a) return s ? ['Kick the cork! The water runs through the rock to the other side.', 66, 9.5] : ['All the water is on the other side. There is a doorway at the bottom of the pool.', 61, 11];
      return s ? ['Now the calm side is full. Turn the page, and swim up.', 61, 11] : y > 8 ? ['Swim up, and out you go.', 66, 0] : null;
    }
    if (c < 104 && c > 71 && y > -140) {
      if (!o.open[0]) return s ? ['The big wave lifts everything. Get into the gap, wait for it, and jump onto the ledge. Then kick the wheel.', 99, -5] : ['Behind the boat is a shutter. It opens from the other side of the rock.', 82, 0];
      return s ? ['Open! Now go through the doorway on the ledge.', 97, -5] : ['Get into the boat, and wait for the wave.', 90, 1];
    }
    if (c < 143 && c > 112) {
      if (!o.at.b) return s ? ['This side is dry. The cork only moves with the water behind you. Back through the doorway.', 131, 9] : ['A barrel goes up when there is water under it. Dive down and kick the cork: the water runs over there.', 134.5, 7];
      return s ? (y > 4 ? ['Swim up on this side. Then turn the page at the top.', 140, 0] : ['Turn the page here. The gate is open.', 140, 0]) : y > 4 ? ['Now it is dry here, and full over there. The doorway is at the bottom.', 131, 9] : c < 137 ? ['The gate is open! But the way over there is through the pool, on the other side.', 131, 9] : null;
    }
    if (c < 158 && c > 146 && !s && y > -20) return ['The room is closed from here. On the other side you can walk around it.', 148, 0];
    if (c < 168 && c > 145) {
      if (s) return !o.open[1] ? ['There is a wheel up on that ledge. Wait for the big wave, it lifts you up.', 163, -5] : ['Good. Now the doorway under the ledge: it leads into the room.', 164, 3];
      if (y > -150) return !o.corkc ? ['The water runs out through that hole. Kick the cork in!', 160.5, 1] : !o.open[1] ? ['The cork is in. But no wave gets in here before somebody opens the shutter, on the other side.', 164, 3] : ['Get on the raft. Here comes the Atlantic!', 160, 2];
    }
    return null;
  }
  function hints(o, K) {
    var h = o.hint, w = where(o, K), k = w ? w[0] : ''; if (k !== h.k) { h.k = k; h.t = 0; h.n = 0; h.at = null; return; } if (!w) return; h.t++; var first = K.tough && K.tough.soft ? 660 : 1260;
    if (h.t === first || h.t > first && (h.t - first) % 1500 === 0) { K.say('DR. NIA', w[0], 4.4); h.n++; h.at = [w[1] * T + 8, w[2] * T]; }
  }

  function pull(o, K) { var q = K.q; CORKS.forEach(function (c) { if (c.id !== 'c' && o.flow[c.id] && o.at[c.id] !== o.side && q.in) { var dx = c.x - K.cx(), dy = c.y - K.cy(), d = Math.hypot(dx, dy); if (d < 120 && d > 14) K.push(dx / d * 0.5, dy / d * 0.5); } }); }   /* the water that runs through an open cork takes him along (in pre: K.push counts for the step that comes) */
  function tick(o, K) {
    var P = K.P, q = K.q; o.sinceTurn = (o.sinceTurn || 0) + 1;
    if (o.turn) { if (++o.turn.t === SWAP) { if (o.turn.run === 1) { runStart(o, K); } else if (o.turn.run === 2) { o.run = null; } else swap(o, K, o.turn.to); } if (o.turn.t >= TURN) { o.turn = null; if (o.turns === 1) K.toast('<b>THE OTHER SIDE!</b> The same spot, seen from the Atlantic', 2600); } }
    if (o.peek && ++o.peek.t > o.peek.n) o.peek = null;
    /* the first wave through a new opening is worth a look */
    if (o.first && o.side && o.p === (o.first === 1 ? 192 : 186)) { peek(o, o.first === 1 ? 91 * T : 162 * T, o.first === 1 ? -46 : -50, o.first === 1 ? 170 : 130); if (o.first === 1) { o.said.fly = 1; K.say('MOM', 'I said SIT. I did not say FLY.', 2.4); K.say('DR. NIA', 'Ten to twelve. One mother, flying.', 2.6); } o.first = 0; }
    if (o.first && !o.side) o.first = 0;
    if (!o.side && !o.turn && !q.in && !P.dead && P.vy >= 0 && K.cx() > o.raft.x && K.cx() < o.raft.x + 80 && abs(P.y + P.h - o.raft.y) < 9) { P.y = o.raft.y - P.h; P.vy = 0; P.onGround = true; P.rideM = o.raft; }   /* (he steps up on the raft by himself) */
    kicks(o, K); doors(o, K); mom(o, K); hints(o, K);
    var in1 = K.cx() > 68.4 * T && K.cx() < 77 * T && P.y > 130; o.cover = clamp(o.cover + (in1 ? -0.07 : 0.05), 0, 1);
    if (!o.side && !o.turn && !o.run && K.cx() > 172 * T && K.cx() < 176 * T && P.y < -120) { o.turn = { t: 0, run: 1 }; page(K); }
  }
  /* ---- THE TWO PLACES, far to near. Both are painted by one function, so a window, a doorway and the last run can show the other one ------------ */
  var CV = {}, cv = function (id, w, h, paint, wrap) { return CV[id] || (CV[id] = SEA.canvas(w, h, paint, 0, wrap)); };   /* pictures painted once */
  var A = function () { return SEA.art; }, vt = function () { return (B && B.VT) || 0; };
  function slide(g, K, c, p, y, drift, dx) { var w = c.width, off = -round(KIT.mod(K.camX * p + (drift || 0) * K.t + (dx || 0), w)); for (var x = off; x < K.W; x += w) g.drawImage(c, x, round(y)); }
  var SKY = [
    function () { return cv('sky0', 128, 700, function (P, w, h) { P.fadeV(0, 0, w, h, [[0, '#1c7fd6'], [0.5, '#2c97e6'], [0.78, '#6cc8f4'], [0.93, '#c8f0f6'], [1, '#fff1d2']], 40); }); },
    function () { return cv('sky1', 128, 700, function (P, w, h) { P.fadeV(0, 0, w, h, [[0, '#22405c'], [0.5, '#335a76'], [0.76, '#5d8798'], [0.92, '#a9c0b8'], [1, '#e6dcb8']], 40); }); }
  ];
  function sky(g, side, hy, W, top) { var c = SKY[side](), y = hy - 700; if (y > top) { g.fillStyle = side ? '#22405c' : '#1c7fd6'; g.fillRect(0, top, W, y - top); } for (var x = 0; x < W; x += 128) g.drawImage(c, x, y); }
  function clouds0() { return cv('cl0', 900, 230, function (P, w) { var a = A(), r = P.rnd(7); for (var i = 0; i < 7; i++) a.cloud(P, i * w / 7 + r(50), 40 + (i % 3) * 58 + r(20), 60 + r(90)); }, true); }
  function clouds1() { return cv('cl1', 1000, 260, function (P, w) { var r = P.rnd(12), i, k; for (i = 0; i < 9; i++) { var x = i * w / 9 + r(40), y = 60 + r(120), s = 60 + r(80); for (k = 0; k < 6; k++) P.oval('#4a6a7e', x + r(-s, s), y + r(-10, 14), s * r(0.3, 0.6), s * r(0.12, 0.2)); for (k = 0; k < 6; k++) P.oval('#6d8d9c', x + r(-s, s) * 0.8, y - 6 + r(-10, 10), s * r(0.24, 0.5), s * r(0.09, 0.17)); for (k = 0; k < 4; k++) P.oval('#a9bfc0', x + r(-s, s) * 0.7, y - 14 + r(-8, 6), s * r(0.12, 0.34), s * r(0.05, 0.1)); for (k = 0; k < 2; k++) P.oval('#e8ecdc', x + r(-s, s) * 0.5, y - 18 + r(-6, 4), s * r(0.1, 0.2), s * 0.04); } }, true); }
  function bank() {   /* the calm sea: turquoise, lighter over the sand, and the little islands */
    return cv('bank', 860, 520, function (P, w, h) {
      var a = A(), r = P.rnd(21), i, k, x, y, l; a.water(P, w, 40, h, ['#2f9fd4', '#3fbfdc', '#6fdfe0', '#a4f2e2', '#7fe2d8', '#5fd2d0'], 6);
      for (i = 0; i < 26; i++) { y = 50 + i * i * 0.42 + r(8); l = 50 + y * 0.7 * r(0.4, 1.2); x = r(w); P.oval(P.fade('#e8fff0', 0.34), x, y, l, 1.6 + y * 0.016); P.oval(P.fade('#fff6d8', 0.42), x + 6, y, l * 0.6, 0.8 + y * 0.012); }
      for (i = 0; i < 4; i++) { x = i * w / 4 + r(70); l = 70 + r(60); a.isle(P, x, 40, l, i % 2 ? '#4f9e78' : '#5fae80'); for (k = 0; k < 4; k++) a.palm(P, x + l * (0.24 + k * 0.16), 37, 10 + r(6), r(-3, 3), { leaf: '#3f8a66' }); if (i % 2) for (k = 0; k < 4; k++) { P.R(['#ffb8a8', '#fff0c0', '#b8e4f0', '#ffd8e4'][k], x + l * 0.3 + k * 9, 34, 6, 4); P.R(['#e87a6a', '#e8a050', '#4a90b8', '#c86a90'][k], x + l * 0.3 + k * 9 - 1, 32, 8, 2); } }
      P.R('#e8fbff', 0, 40, w, 1);
    }, true);
  }
  function cays() {   /* nearer: a sand cay with casuarinas, a jetty, a bank that is nearly dry */
    return cv('cays', 1100, 170, function (P, w) {
      var a = A(), r = P.rnd(5), i, k, x, l; for (i = 0; i < 3; i++) { x = 60 + i * w / 3 + r(60); l = 150 + r(90); P.oval(P.fade('#c8fbea', 0.7), x + l / 2, 132, l * 0.72, 9); P.oval('#fff0c4', x + l / 2, 128, l * 0.52, 6); P.oval('#fffbe6', x + l / 2 - 6, 126, l * 0.42, 3); P.oval('#5fae74', x + l * 0.5, 121, l * 0.34, 6); P.oval('#7cc886', x + l * 0.44, 118, l * 0.24, 4);
        for (k = 0; k < 5; k++) { var X = x + l * (0.24 + k * 0.12), h = 30 + r(26); if (k % 2) a.palm(P, X, 122, h, r(-9, 9)); else { P.R('#6e5a48', X, 122 - h, 2, h); for (var q = 0; q < h * 0.8; q += 3) { var ww = 4 + (1 - Math.abs(q / h - 0.3)) * 9; P.oval(q % 2 ? '#4a8a66' : '#5fa078', X + r(-2, 2), 122 - h + q, ww, 2.4); } } }
        if (i === 1) { a.house(P, x + l * 0.72, 126, 26, 16, { wall: '#ffc8b0', roof: '#f4f8f4', door: '#3f8fb0' }); P.R('#a88058', x + l * 0.96, 126, 44, 2); for (k = 0; k < 4; k++) P.R('#86603c', x + l * 0.98 + k * 12, 126, 2, 7); } }
    }, true);
  }
  function wave(n) {   /* one row of the Atlantic: a swell with foam on it. n: 0 far .. 4 near */
    return cv('wave' + n, 720, 190 + n * 40, function (P, w, h) {
      var C = [['#4d7f90', '#7fb0b4'], ['#36687e', '#6da3ac'], ['#265670', '#5794a2'], ['#1a4560', '#478798'], ['#123750', '#3a7c90']][n], k = 5 - n, amp = 3 + n * 4, r = P.rnd(60 + n), x, y, i;
      var f = function (q) { return 26 + n * 3 - amp * Math.pow(abs(sin(q / w * Math.PI * (k + 1))), 1.7) - amp * 0.4 * sin(q / w * 6.2832 * (k + 2) + n); };
      for (x = 0; x < w; x++) { y = f(x); P.R(C[0], x, y, 1, h); P.R(C[1], x, y, 1, 1 + n * 0.5); P.R(P.lit(C[0], 0.1), x, y + 2 + n * 0.6, 1, 3 + n * 1.5); }
      for (i = 0; i < 26 - n * 2; i++) { x = r(w); y = f(x) + 8 + r(20 + n * 16); P.R(P.fade(C[1], 0.5), x, y, 10 + r(16 + n * 14), 1); }
      for (x = 0; x < w; x += 2) if (f(x) < 26 + n * 3 - amp * 0.86) { P.R('#f2fbf6', x, f(x) - 1, 3, 2 + n * 0.5); if (hash(x, n) % 3 === 0) P.R('#d2ebe8', x - 1, f(x) + 2 + n * 0.5, 4, 1 + n * 0.4); if (hash(x, n + 9) % 5 === 0) P.R('#f2fbf6', x + 1, f(x) - 3 - n, 1, 2); }
      var q = P.g.createLinearGradient(0, 30, 0, h); q.addColorStop(0, 'rgba(6,24,40,0)'); q.addColorStop(1, 'rgba(6,24,40,.6)'); P.g.fillStyle = q; P.g.globalCompositeOperation = 'source-atop'; P.g.fillRect(0, 0, w, h); P.g.globalCompositeOperation = 'source-over';
    }, true);
  }
  function scenery(K, side, g, P) {
    g = g || K.ctx; P = P || K.pen; var m = g.getTransform(), W = K.W, t = K.t, V = vt(), hy = round(clamp(100 - (K.camY + 150) * 0.3, 52, 196)), n, x; g.save(); g.setTransform(m.a, 0, 0, m.a, 0, V * m.a); sky(g, side, hy, W, -V);
    if (!side) {
      x = round(W * 0.7 - K.camX * 0.012); if (!K.lite) P.glow('#fff3c0', x, hy - 78, 74, 0.6); P.disc('#fffbe6', x, hy - 78, 12);
      slide(g, K, clouds0(), 0.05, hy - 236, 0.04); slide(g, K, clouds0(), 0.03, hy - 470, 0.03, 380); slide(g, K, bank(), 0.12, hy - 40);
      for (n = 0; n < 5; n++) { x = round(KIT.mod(n * 211 + 40 - K.camX * 0.18 - t * (0.05 + n * 0.012), W + 160)) - 60; g.drawImage(sloopPic(n % 3), x, hy - 38 + n % 3 * 7 + round(sin(t / 50 + n) * 1.2)); }
      slide(g, K, cays(), 0.3, hy - 66); if (!K.lite) for (n = 0; n < 22; n++) { x = hash(n, 4); var a = sin(t / (14 + x % 11) + x); if (a > 0.6) P.R('#ffffff', KIT.mod(x % 997 - K.camX * 0.2, W), hy + 8 + (x >> 4) % 90, a > 0.9 ? 4 : 2, 1); }
    } else {
      var s = GL ? GL.sw : 0; slide(g, K, clouds1(), 0.05, hy - 270, 0.16); slide(g, K, clouds1(), 0.03, hy - 520, 0.1, 460);
      if (!K.lite) for (n = 0; n < 4; n++) { x = round(KIT.mod(n * 230 - K.camX * 0.04, W + 200)) - 60; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.1 + 0.05 * sin(t / 90 + n * 2); g.fillStyle = '#ffeec0'; g.beginPath(); g.moveTo(x + 40, hy - 170); g.lineTo(x + 62, hy - 170); g.lineTo(x + 20 + n * 6, hy + 4); g.lineTo(x - 40, hy + 4); g.fill(); g.restore(); }
      for (n = 0; n < 5; n++) slide(g, K, wave(n), 0.08 + n * 0.09, hy - 24 + [0, 9, 24, 48, 86][n] + sin(t / (46 - n * 4) + n * 1.9) * (1 + n * 1.3) - s * [1, 5, 14, 30, 48][n], (n % 2 ? 0.16 : 0.3) + n * 0.12, n * 190);
      for (n = 0; n < 4; n++) { x = KIT.mod(n * 260 + t * (0.5 + n * 0.07) - K.camX * 0.1, W + 80) - 40; var y = hy - 60 - n * 17 + sin(t / 47 + n * 2) * 9, f = floor(t / 9 + n) % 4; P.R('#2c4456', x - 5, y + (f === 0 ? -3 : f === 2 ? 2 : 0), 5, 1); P.R('#2c4456', x + 1, y + (f === 0 ? -3 : f === 2 ? 2 : 0), 5, 1); P.R('#f0f4ee', x - 1, y, 3, 2); }
    }
    g.restore();
  }
  var floor = Math.floor, GL = null, sloopPic = function (n) { return cv('sl' + n, 60, 46, function (P) { A().sloop(P, 6, 40, 0.5 + n * 0.12, { stripe: ['#e8506a', '#2f9a9a', '#f0a030'][n] }); P.R(P.fade('#ffffff', 0.5), 4, 41, 30 + n * 5, 1); }); };
  /* spray that flies over the rock when a big one hits. x, y: where, h: how high, f: 0..1 of its life */
  function plume(P, x, y, h, f, seed, C) { if (f <= 0 || f >= 1) return; var up = sin(min(1, f * 1.5) * 1.57), fall = max(0, f - 0.42) / 0.58, i, n = 15; for (i = 0; i < n; i++) { var q = hash(i, seed), e = (i + 0.5) / n, X = x + (q % 41 - 20) * (0.35 + e * 1.1) * (0.6 + f), Y = y - h * e * up * (0.75 + (q >> 5) % 10 / 22) + fall * fall * h * (0.5 + e * 0.6), s = (11 - e * 7) * (1 - fall * 0.8); if (s > 0.8 && Y < y + 20) { P.disc(C[1], X + 1, Y + 1, s); P.disc(C[0], X - 1, Y - 1, s * 0.8); } } for (i = 0; i < 12; i++) { q = hash(i, seed + 7); X = x + (q % 91 - 45) * (0.5 + f); Y = y - h * up * (0.4 + (q >> 6) % 80 / 90) + fall * fall * h; P.R(C[0], X, Y, 1 + q % 2, 2); } }
  var HITS = [[22, -6, 78], [44, -14, 60], [70, -14, 66], [78, -6, 84], [103, -16, 60], [112, -9, 76], [144, -14, 64], [154, -9, 50], [167, -10, 84]], CHITS = [[35, -9, 46], [98, -9, 40], [102, -9, 58], [156, -13, 40], [171, -10, 58], [179, -26, 50]];
  function spray(o, K, side) { var P = K.pen; (side ? HITS : CHITS).forEach(function (h, i) { if (!K.seen(h[0] * T, 60)) return; var f = (o.p - 184 - i % 3 * 7) / 92; plume(P, K.X(h[0] * T + 8), h[1] * T + 14, h[2] * (side ? 1.2 : 0.85), f, i + 3, side ? ['#f4fcf8', '#bcd8da'] : ['#ffffff', '#d2eef2']); }); }

  /* ---- THE BLOCKS OF THE OTHER SIDE, as pictures of 16 columns each: for the windows and the torn page ---------------------------------------- */
  function chunk(o, side, n, ahead) {
    var G = o.g[side], at = function (x, y) { return x < 0 || x >= COLS || y > H1 ? 1 : y < H0 ? 0 : G[x][y - H0]; }, col = function (P, i) {
      var g = P.g, x = n * 16 + i; if (x < COLS) for (var y = H0; y <= H1; y++) { var t = at(x, y); if (!t || !side && x >= GATE.c0 && x <= GATE.c1 && y >= GATE.r0 && y <= GATE.r1) continue; g.save(); g.translate(i * 16, (y - H0) * 16); if (t > 6) { var R = ROCK[side]; g.beginPath(); if (t === 11 || t === 13) { g.moveTo(0, t === 13 ? 0 : 8); g.lineTo(16, 16); g.lineTo(0, 16); } else { g.moveTo(16, t === 12 ? 0 : 8); g.lineTo(16, 16); g.lineTo(0, 16); } g.fillStyle = R.top[1]; g.fill(); } else rock(P, x, y, { u: !at(x, y - 1), d: y < H1 && !at(x, y + 1), l: !at(x - 1, y), r: !at(x + 1, y) }, side); if (t < 7) inside(P, x, y, side, o.d[side]); g.restore(); }
    }, e = SEA.part(o.ch, side + '_' + n, 256, (H1 - H0 + 1) * 16, 16, col, null, !ahead);
    if (e.bad) { for (var i in e.bad) if (+i < e.i) { e.P.g.clearRect(i * 16, 0, 16, e.c.height); col(e.P, +i); } e.bad = null; }   /* (a door has opened: only these columns again) */
    return e.c;
  }
  /* under the level's last row (an upright phone and a tablet see a lot of it) the rock goes on */
  function deepRock(o, K, side) {
    var y0 = (H1 + 1) * T, bot = K.camY + K.H, g = K.ctx; if (bot <= y0) return; for (var n = floor((K.camX - 16) / 256), z = floor((K.camX + K.W + 16) / 256); n <= z; n++) g.drawImage(deepCut(o, side, n), n * 256 - K.camX, y0);
  }
  function deepCut(o, side, n, ahead) { return SEA.part(o.ch, 'u' + side + '_' + n, 256, 26 * T, 16, function (P, x) { for (var q = P.g, y = 0; y < 26; y++) { q.save(); q.translate(x * T, y * T); rock(P, n * 16 + x, H1 + 1 + y, {}, side); inside(P, n * 16 + x, H1 + 1 + y, side, o.d[side]); q.restore(); } }, null, !ahead).c; }
  /* what comes next, on both sides: one strip a picture, so that no window, no torn page and no walk has to wait for a wall */
  function ahead(o, K) {
    var c = floor(K.camX / 256), s = o.side, w = K.W > 256 ? [1, 0, 2, -1] : [1, 0, -1], i, n, e, raw = function (k) { e = o.ch[k]; return !e || e.i < e.n; }; if (K.t % 5 === 2 && SEA.thingAhead(o.sets[1 - s].things, K.S.paper ? 1 : 0, K.W)) return;
    for (i = 0; i < w.length; i++) { n = c + w[i]; if (n < 0 || n * 16 >= COLS) continue; if (raw('u' + s + '_' + n)) return void deepCut(o, s, n, true); if (raw(1 - s + '_' + n)) return void chunk(o, 1 - s, n, true); if (raw('u' + (1 - s) + '_' + n)) return void deepCut(o, 1 - s, n, true); if (raw(s + '_' + n)) return void chunk(o, s, n, true); }
  }
  var WC = [function () { return cv('wc0', 1, 260, function (P, w, h) { P.fadeV(0, 0, 4, h, ['#8ff2e2', '#3cc4cf', '#1a86b8', '#0d4a80'], 30); }); }, function () { return cv('wc1', 1, 260, function (P, w, h) { P.fadeV(0, 0, 4, h, ['#a9dcd6', '#4796a8', '#225f7c', '#123a56'], 30); }); }];
  function poolBack(o, K, side, b, a) { var g = K.ctx, x0 = max(-2, K.X(b.x0)), x1 = min(K.W + 2, K.X(b.x1)), y = round(b.y0); if (x1 <= x0 || b.y1 - y < 3) return; g.globalAlpha = a; g.drawImage(WC[side](), 0, 0, 1, 260, x0, y, x1 - x0, 260 * max(1, (b.y1 - y) / 260)); g.globalAlpha = 1; }
  /* the blue over everything in the water: only where there is water, not over the stone beside it */
  function veil(o, K, side, b) {
    var g = K.ctx, G = o.g[side], y0 = b.y0, C = side ? [47, 127, 148, 0.24, 10, 42, 68, 0.62] : [55, 210, 214, 0.2, 14, 84, 140, 0.46], q = g.createLinearGradient(0, y0, 0, y0 + (side ? 260 : 330)); q.addColorStop(0, 'rgba(' + C.slice(0, 4) + ')'); q.addColorStop(1, 'rgba(' + C.slice(4) + ')'); g.fillStyle = q;
    for (var c = floor(max(b.x0, K.camX - 16) / T), z = floor((min(b.x1, K.camX + K.W + 16) - 1) / T); c <= z; c++) { var x = max(c * T, b.x0), w = min(c * T + 16, b.x1) - x, s = null, r1 = floor((b.y1 - 1) / T); for (var r = floor(y0 / T); r <= r1 + 1; r++) { var t = r > r1 ? 1 : c < 0 || c >= COLS ? (r > 11 ? 1 : 0) : r < H0 ? 0 : r > H1 ? 0 : G[c][r - H0], open = t === 0; if (open && s == null) s = max(y0, r * T); if (!open && s != null) { g.fillRect(K.X(x), s, w, min(b.y1, r * T) - s); s = null; } if (t > 6 && r <= r1) for (var p = 0; p < 16; p += 2) { var h = t === 10 ? (p + 1) / 2 : t === 11 ? 8 - (p + 1) / 2 : t === 12 ? p + 1 : 15 - p, Y = max(y0, r * T); if (r * T + 16 - h > Y) g.fillRect(K.X(c * T + p), Y, 2, r * T + 16 - h - Y); } } }
  }
  function face(K, side, b) { var P = K.pen, x0 = max(0, K.X(b.x0)), x1 = min(K.W, K.X(b.x1)); for (var x = x0; x < x1; x += 3) { var y = round(b.y0 + sin((x + K.camX) / 41 + K.t / 33) * 1.2); P.R(side ? '#a8d4d4' : '#bff8ec', x, y - 1, 3, 3); P.R('#ffffff', x, y - 1, 3, 1); } }
  function walls(K, side) { var g = K.ctx; WALLS.forEach(function (w) { if (w[4] !== 2 && w[4] !== side || !K.seen(w[0] * T, (w[2] - w[0] + 1) * T)) return; g.drawImage(wallPic(K, w[0], w[1], w[2], w[3], side, w[5]), K.X(w[0] * T), w[1] * T - 8); }); }
  /* the other side at the same place, as a small picture of its own (the caller cuts out its shape first) */
  function view(o, K, side, dim) {
    var g = K.ctx, n, c0 = floor(K.camX / 256), c1 = floor((K.camX + K.W) / 256); scenery(K, side); walls(K, side); decorView(o, K, side); o.bs[side].forEach(function (b) { if (full(b) && K.seen(b.x0, b.x1 - b.x0)) { poolBack(o, K, side, b, 0.62); } });
    backs(o, K, side, true); for (n = max(0, c0); n <= min(floor((COLS - 1) / 16), c1); n++) g.drawImage(chunk(o, side, n), n * 256 - K.camX, H0 * T); objs(o, K, side, true);
    o.bs[side].forEach(function (b) { if (full(b) && K.seen(b.x0, b.x1 - b.x0)) { veil(o, K, side, b); face(K, side, b); } }); if (dim) { g.fillStyle = 'rgba(8,16,40,' + dim + ')'; g.fillRect(0, K.camY - vt(), K.W, K.H + vt()); }
  }
  function decorView(o, K, side) { var g = K.ctx; o.sets[side].things.forEach(function (d) { if (!d.paint || (d.in && d.in !== 'back') || !K.seen(d.x - d.m[0], d.w + d.m[0] + d.m[2])) return; var k = K.S.paper ? 1 : 0, c = d.pics[k] || (d.pics[k] = SEA.canvas(d.w + d.m[0] + d.m[2], d.h + d.m[1] + d.m[3], function (P) { P.g.translate(d.m[0], d.m[1]); d.paint(P, d.w, d.h, !!k); })); g.drawImage(c, K.X(d.x) - d.m[0], d.y - d.m[1]); }); }

  /* ---- THE DOORWAY: an arch in the rock. The other side is seen in it, and while he stands there a corner of the page lifts ------------------------- */
  var hole = function (g, x, y, w, h) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.closePath(); };
  function archPic(K, side) { return cv('arch' + side, 60, 62, function (P) {
    var R = ROCK[side], r = P.rnd(5 + side), i, st = [[-24, -18, 12, 19], [-25, -34, 13, 17], [-22, -46, 13, 13], [12, -18, 12, 19], [12, -34, 13, 17], [9, -46, 13, 13], [-10, -54, 20, 12]]; P.g.translate(30, 60);
    st.forEach(function (q, n) { P.round(R.k, q[0] - 1, q[1] - 1, q[2] + 2, q[3] + 2); P.round(R.c[n % 3], q[0], q[1], q[2], q[3]); P.R(R.l, q[0] + 1, q[1], q[2] - 2, 2); P.R(R.d, q[0] + 1, q[1] + q[3] - 2, q[2] - 2, 1); P.R(R.d, q[0] + 3 + r(5), q[1] + 6 + r(4), 3, 2); }); P.oval(R.top[1], 0, -54, 9, 2); P.R(R.top[0], -6, -56, 11, 1);
    for (i = 0; i < 6; i++) P.R(side ? '#5f8f86' : '#7fae5a', -22 + i * 8, -45 - (i % 3) * 4, 3, 2); }); }
  function doorDraw(o, K, i, side, small) {
    var d = DOORS[i], x = K.X(d.c * T + 8), y = d.f * T, g = K.ctx, P = K.pen; if (!K.seen(d.c * T, 20)) return; var on = !small && o.near === i && o.lock !== i, n = on ? clamp(o.stand / 34, 0, 1) : 0;
    g.save(); hole(g, x, y, 25, 44); g.clip(); if (small) { g.fillStyle = side ? '#5fd0d8' : '#2a5a72'; g.fillRect(x - 14, y - 46, 28, 46); } else { scenery(K, 1 - side); P.R(ROCK[1 - side].top[1], x - 14, y - 3, 28, 3); P.R(ROCK[1 - side].top[0], x - 14, y - 4, 28, 1); } if (d.wall) { g.fillStyle = side ? 'rgba(60,200,210,.18)' : 'rgba(12,40,70,.22)'; g.fillRect(x - 14, y - 46, 28, 46); }
    if (n > 0) { var s = 6 + n * 38; P.poly('rgba(10,20,40,.35)', [x + 13, y - 44, x + 13, y - 44 + s + 5, x + 13 - s - 5, y - 44]); P.poly('#fffaf0', [x + 13 - s, y - 44, x + 13, y - 44 + s, x + 13 - s * 0.82, y - 44 + s * 0.82]); P.poly('#e6dcc4', [x + 13 - s, y - 44, x + 13 - s * 0.6, y - 44 + s * 0.4, x + 13 - s * 0.82, y - 44 + s * 0.82]); }
    g.restore(); g.drawImage(archPic(K, side), x - 30, y - 60);
    if (!small && !o.turn && Math.abs(K.cx() - d.c * T - 8) < 90 && o.lock !== i && n === 0) { var b = round(sin(o.t / 14) * 2); P.poly('#1b2a44', [x - 6, y - 72 + b, x + 6, y - 72 + b, x, y - 64 + b]); P.poly('#ffe07a', [x - 4, y - 71 + b, x + 4, y - 71 + b, x, y - 66 + b]); }
  }
  /* ---- WINDOWS with glass in them (Dr. Nia put it in): the other side, live ----------------------------------------------------------------------- */
  function windows(o, K, side, small) {
    var g = K.ctx, P = K.pen; WINDOWS.forEach(function (w) {
      var x0 = w[0] * T, y0 = w[1] * T, x1 = (w[2] + 1) * T, y1 = (w[3] + 1) * T; if (!K.seen(x0, x1 - x0)) return; var x = K.X((x0 + x1) / 2), y = (y0 + y1) / 2, r = (y1 - y0) / 2, wd = (x1 - x0) / 2, q = function (e) { g.beginPath(); g.moveTo(x - wd + r + e * 0, y - r - e); g.arc(x + wd - r, y, r + e, -Math.PI / 2, Math.PI / 2); g.arc(x - wd + r, y, r + e, Math.PI / 2, -Math.PI / 2); g.closePath(); };
      q(6); g.fillStyle = ROCK[side].k; g.fill(); q(5); g.fillStyle = '#a8742c'; g.fill(); q(4); g.fillStyle = '#f0c860'; g.fill(); q(2); g.fillStyle = '#c8923c'; g.fill(); q(0); g.fillStyle = '#1b2a44'; g.fill();
      g.save(); q(-1); g.clip(); if (small) { g.fillStyle = side ? '#3cc4cf' : '#225f7c'; g.fillRect(x - wd, y - r, wd * 2, r * 2); } else view(o, K, 1 - side, side ? 0 : 0.06);
      g.globalAlpha = 0.24; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x - 12, y - r); g.lineTo(x + 2, y - r); g.lineTo(x - 18, y + r); g.lineTo(x - 32, y + r); g.fill(); g.globalAlpha = 0.14; g.beginPath(); g.moveTo(x + 8, y - r); g.lineTo(x + 13, y - r); g.lineTo(x - 7, y + r); g.lineTo(x - 12, y + r); g.fill(); g.globalAlpha = 1; g.restore();
      for (var i = 0; i < 6; i++) { var a = i / 6 * 6.2832 + 0.5; P.R('#8a5a20', x + Math.cos(a) * (wd + 2) - 1, y + sin(a) * (r + 3) - 1, 2, 2); } P.R('#fff4c8', x - wd + r, y - r - 4, wd, 1);
    });
  }
  /* ---- WHAT IS IN THE WALLS: the corks in their holes, the shutters ------------------------------------------------------------------------------- */
  function cork(P, x, y, s) { P.disc('#4a2c14', x, y, 11 * s); P.disc('#b9834a', x, y, 10 * s); P.disc('#d8a468', x - 1, y - 1, 8 * s); P.disc('#e8bc84', x - 2, y - 2, 5 * s); for (var i = 0; i < 9; i++) P.R(i % 2 ? '#8f5f30' : '#a8733c', x - 7 * s + hash(i, 2) % 14 * s, y - 6 * s + hash(i, 5) % 13 * s, 2, 1); P.R('#fff0d0', x - 5 * s, y - 6 * s, 3, 1); }
  function socket(P, x, y) { P.disc('#1b2230', x, y, 14); P.disc('#8a6a3a', x, y, 13); P.disc('#e0b458', x, y - 1, 12); P.disc('#141c2c', x, y, 10.5); }
  function backs(o, K, side, small) {
    var P = K.pen, g = K.ctx, t = o.t; windows(o, K, side, small);
    CORKS.forEach(function (c, i) {
      if (c.id === 'c' && side) return; if (!K.seen(c.x, 0)) return; var x = K.X(c.x), y = c.y, fl = o.flow[c.id], f, n; socket(P, x, y);
      if (c.id === 'c') { if (o.corkc) cork(P, x, y, 1); else { cork(P, x - 22, 3 * T - 9, 0.85); if (o.lev < 46) for (n = 0; n < 6; n++) { f = (t / 22 + n / 6) % 1; P.R('rgba(234,255,251,.7)', x + Math.cos(n * 1.1 + t / 9) * 12 * (1 - f), y + sin(n * 1.1 + t / 9) * 12 * (1 - f), 2, 1); } } return; }
      if (fl) { for (n = 0; n < 12; n++) { f = (t / 26 + n / 12) % 1; var a = n * 0.9 + t / 8, r = (o.at[c.id] !== side ? 1 - f : f) * 22; P.R(n % 3 ? '#dffcf8' : '#ffffff', x + Math.cos(a) * r, y + sin(a) * r, 2, 2); } cork(P, x - 30 + sin(t / 9) * 3, y - 20 + sin(t / 13) * 4, 1); P.ln('#c8a060', x - 3, y + 8, x - 24, y - 14, 1); }
      else { cork(P, x, y, 1); var wetHere = o.at[c.id] === side; if (wetHere && !small && abs(K.cx() - c.x) < 200) { g.globalAlpha = 0.5 + 0.4 * sin(t / 11); g.strokeStyle = '#ffe9a0'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, 16 + sin(t / 11), 0, 6.3); g.stroke(); g.globalAlpha = 1; } if (!wetHere) for (n = 0; n < 3; n++) { f = (t / 40 + n / 3) % 1; P.R('#bfeef0', x - 6 + n * 6, y + 9 + f * f * 26, 1, 3); } }
    });
    SHUT.forEach(function (s, i) {
      var x0 = s.c0 * T, w = (s.c1 - s.c0 + 1) * T, y0 = s.r0 * T, h = (s.r1 - s.r0 + 1) * T; if (!K.seen(x0, w)) return; var x = K.X(x0), op = o.shut[i], n; P.R('#2a1c14', x - 5, y0 - 5, w + 10, h + 10); P.R('#8a5c34', x - 4, y0 - 4, w + 8, h + 8); P.R('#b98048', x - 4, y0 - 4, w + 8, 2); P.R(side ? '#3f8fa4' : '#1f4f68', x, y0, w, h);
      if (op > 0) { g.save(); g.beginPath(); g.rect(x, y0, w, h); g.clip(); if (!small) scenery(K, 1 - side); else P.R(side ? '#5fd0d8' : '#2a5a72', x, y0, w, h); g.fillStyle = side ? 'rgba(60,200,210,.3)' : 'rgba(20,60,90,.45)'; g.fillRect(x, y0, w, h); g.restore(); }
      var sh = round(h * (1 - op)); for (n = 0; n < 8; n++) { P.R(n % 2 ? '#a06a3c' : '#b47a48', x + n * w / 8, y0, w / 8 - 1, sh); P.R('#6a4224', x + (n + 1) * w / 8 - 1, y0, 1, sh); } if (sh > 8) { P.R('#5a6a74', x + 2, y0 + sh * 0.2, w - 4, 3); P.R('#8fa2ac', x + 2, y0 + sh * 0.2, w - 4, 1); P.R('#5a6a74', x + 2, y0 + sh * 0.75, w - 4, 3); P.R('#8fa2ac', x + 2, y0 + sh * 0.75, w - 4, 1); }
    });
    DOORS.forEach(function (d, i) { doorDraw(o, K, i, side, small); });
  }
  /* ---- WHO AND WHAT IS THERE ---------------------------------------------------------------------------------------------------------------------- */
  function chair(P, x, y) { P.ln('#8a5c34', x - 10, y - 1, x + 5, y - 8, 2); P.ln('#8a5c34', x + 9, y - 1, x - 5, y - 8, 2); for (var i = 0; i < 9; i++) { P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x - 9 + i * 1.6, y - 9 + i * 0.1, 2, 3); P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x + 5 + i * 0.9, y - 9 - i * 1.5, 3, 2); } P.R('#8a5c34', x - 10, y - 7, 17, 1); P.ln('#8a5c34', x + 6, y - 7, x + 15, y - 23, 1); }
  function sitting(K, x, y) { var g = K.ctx, P = K.pen, X = K.X(x); if (!K.seen(x)) return; P.ln('#8a5c34', X + 6, y - 7, X + 14, y - 24, 2); g.save(); g.beginPath(); g.rect(X - 24, y - 70, 48, 62); g.clip(); K.person('mom', x + 1, y - 4, { f: -1 }); g.restore(); chair(P, X, y); P.R('#2b2f45', X - 14, y - 11, 13, 4); P.R('#3a4060', X - 14, y - 11, 13, 1); P.R('#2b2f45', X - 15, y - 9, 3, 7); P.R('#f4f1e8', X - 17, y - 3, 5, 3); }
  function boatPic() { return cv('boat', 76, 26, function (P) { P.poly('#14384a', [3, 3, 73, 3, 64, 21, 12, 21]); P.poly('#2f9fb8', [5, 5, 71, 5, 63, 19, 13, 19]); P.poly('#fff6e2', [5, 5, 71, 5, 69, 9, 7, 9]); P.R('#ff7a6a', 8, 10, 60, 2); P.R('#7fd8e4', 13, 13, 50, 1); P.R('#1f7f98', 15, 17, 47, 2); P.R('#8a5c34', 2, 2, 72, 2); P.R('#c8925a', 3, 2, 70, 1); P.text('SIT', 40, 13, '#fff6e2'); }); }
  function raftPic() { return cv('raft', 96, 26, function (P) { for (var i = 0; i < 4; i++) { P.round('#22303e', 7 + i * 22, 8, 17, 14); P.round(i % 2 ? '#e88a3a' : '#3f8fb4', 8 + i * 22, 9, 15, 12); P.R('rgba(255,255,255,.4)', 9 + i * 22, 11, 13, 1); P.R('rgba(0,0,0,.25)', 9 + i * 22, 17, 13, 1); } for (i = 0; i < 80; i += 8) { P.R('#4a2f1c', 7 + i, 1, 9, 8); P.R(['#d8ab72', '#c99a62', '#bf8d55'][i / 8 % 3], 8 + i, 2, 7, 6); P.R('#f0cc98', 8 + i, 2, 7, 1); } }); }
  function wheel(P, x, y, a, on) { P.R('#4a2f1c', x - 3, y, 6, 14); P.R('#8a5c34', x - 2, y, 4, 14); P.disc('#4a2f1c', x, y, 13); P.disc('#c8925a', x, y, 12); P.disc(on ? '#e8c890' : '#a87444', x, y, 10); P.disc('#3a4a58', x, y, 8); for (var i = 0; i < 6; i++) { var q = a + i * 1.0472; P.ln('#4a2f1c', x, y, x + Math.cos(q) * 16, y + sin(q) * 16, 3); P.ln('#d8a468', x, y, x + Math.cos(q) * 15, y + sin(q) * 15, 1); } P.disc('#4a2f1c', x, y, 4); P.disc('#ffd860', x, y, 2.5); }
  function water(P, x, y0, y1, w, t, C) { for (var y = y0; y < y1; y += 3) { var q = sin(y / 9 - t / 3) * 2.5, ww = w + sin(y / 6 + t / 5) * 3; P.R(C[1], x - ww / 2 + q, y, ww, 3); P.R(C[0], x - ww / 2 + q + 3, y, ww * 0.34, 3); if (hash(y, floor(t / 3)) % 3 === 0) P.R('#ffffff', x - ww / 2 + q + hash(y, 7) % max(1, ww - 6), y, 5, 3); } }
  function gate(o, K) {
    var x0 = GATE.c0 * T, y0 = GATE.r0 * T, h = (GATE.r1 - GATE.r0 + 1) * T, P = K.pen, g = K.ctx, x, i, y; if (!K.seen(x0, 40)) return; x = K.X(x0); var lift = round(h * o.gate);
    P.R('#3a2618', x - 7, y0 - 20, 7, h + 20); P.R('#8f6b4a', x - 6, y0 - 20, 5, h + 20); P.R('#b98c62', x - 6, y0 - 20, 1, h + 20); P.R('#3a2618', x + 32, y0 - 20, 7, h + 20); P.R('#8f6b4a', x + 33, y0 - 20, 5, h + 20); P.R('#b98c62', x + 33, y0 - 20, 1, h + 20);
    g.save(); g.beginPath(); g.rect(x, y0 - 4, 32, h + 4); g.clip(); for (i = 0; i < 4; i++) { P.R('#5a3a22', x + i * 8, y0 - lift, 8, h); P.R(i % 2 ? '#b47a48' : '#a56c3e', x + i * 8, y0 - lift, 7, h); P.R('#cf9660', x + i * 8, y0 - lift, 1, h); } for (y = 14; y < h; y += 38) { P.R('#38444e', x, y0 - lift + y, 32, 6); P.R('#7d909a', x, y0 - lift + y, 32, 2); for (i = 0; i < 4; i++) P.R('#c8d8dc', x + 3 + i * 8, y0 - lift + y + 2, 2, 2); } P.R('#38444e', x, y0 - lift + h - 5, 32, 5); P.R('#9fb4bc', x, y0 - lift + h - 5, 32, 1);
    g.restore(); P.R('#3a2618', x - 11, y0 - 26, 54, 10); P.R('#a87c52', x - 10, y0 - 25, 52, 8); P.R('#d0a274', x - 10, y0 - 25, 52, 1); P.disc('#38444e', x + 16, y0 - 28, 8); P.disc('#8fa2ac', x + 16, y0 - 28, 6); P.disc('#38444e', x + 16, y0 - 28, 2); P.R('#8fa2ac', x + 15 + Math.cos(o.gate * 9) * 4, y0 - 29 + sin(o.gate * 9) * 4, 2, 2);
    P.ln('#e0c088', x + 22, y0 - 28, x + 22, y0 - 16, 2); P.ln('#e0c088', x + 10, y0 - 32, x - 26, y0 + 40, 2); P.ln('#e0c088', x - 26, y0 + 40, x - 26, -10, 2); P.disc('#1b2230', x - 26, -8, 6); P.disc('#8a6a3a', x - 26, -8, 5); P.disc('#141c2c', x - 26, -8, 3.4);   /* the rope goes into the rock */
    for (i = 0; i < 9; i++) { y = -14 - KIT.mod(i * 16 + o.gate * 60, 112); P.R('#a8864e', x - 27, y, 3, 1); } if (o.gate > 0 && o.gate < 1 && o.t % 3 === 0) K.part(x0 + hash(o.t, 1) % 32, -lift + 2, { vx: 0, vy: 0.4, g: 0.1, life: 16, size: 1, color: '#d8c090' });
  }
  function barrel(o, K) {   /* on the wild side of pool b: it floats up with the water and pulls the rope under a wheel at the bottom */
    var x0 = 126 * T, P = K.pen, x, y; if (!K.seen(x0, 60)) return; x = K.X(x0); y = min(9 * T - 12, o.b.b1.y0 + 3 + (o.f.b < 0.5 ? sin(o.t / 24) * 1.5 : 0)); P.ln('#e0c088', x, y + 10, x, 9 * T - 6, 2); P.ln('#e0c088', x, 9 * T - 4, x + 176, 9 * T - 4, 1); P.disc('#22303e', x, 9 * T - 5, 5); P.disc('#8fa2ac', x, 9 * T - 5, 3.5);
    P.round('#3a2010', x - 11, y - 12, 22, 25); P.round('#b46a34', x - 10, y - 11, 20, 23); P.R('#d88a4a', x - 7, y - 11, 4, 23); P.R('#8a4a20', x + 5, y - 11, 3, 23); P.R('#3f5260', x - 11, y - 7, 22, 3); P.R('#8fa2ac', x - 11, y - 7, 22, 1); P.R('#3f5260', x - 11, y + 5, 22, 3); P.R('#8fa2ac', x - 11, y + 5, 22, 1); P.text('B', x - 1, y - 2, '#ffe9b0');
  }
  function fishes(o, K, side) { ['a', 'b'].forEach(function (k, j) { var f = side ? 1 - o.f[k] : o.f[k], n, x0 = (j ? 129 : 58) * T, x, y; if (f < 0.4 || !K.seen(x0 - 60, 160)) return; for (n = 0; n < 8; n++) { x = x0 + sin(o.t / 90 + n * 0.14) * 66 + n % 3 * 11; y = 11 * T - (j ? 46 : 30) - (n * 17) % 70 * f + sin(o.t / 30 + n) * 3; SEA.kit.flip(SEA.kit.fishPic(j ? 'striped' : 'blue', floor(o.t / 6 + n) % 2), K.X(x), y, Math.cos(o.t / 90 + n * 0.14) > 0 ? 1 : -1); } }); }
  function objs(o, K, side, small) {
    var P = K.pen, g = K.ctx, t = o.t, m = o.mom, x, y, n; fishes(o, K, side);
    if (!side) {
      gate(o, K);
      if (o.jet > 0.02 && K.seen(88 * T, 80)) { x = o.boat.x + 30; y = o.boat.y + 16; water(P, K.X(x), y, 50, 40 * min(1, o.jet * 3), t, ['#eafffb', '#7fdfe8']); for (n = 0; n < 9; n++) P.disc(n % 2 ? '#ffffff' : '#d2f4f4', K.X(x) - 24 + n * 6, 20 + sin(t / 3 + n * 2) * 4, 6 + sin(t / 5 + n) * 2); for (n = 0; n < 6; n++) P.disc('#ffffff', K.X(x) - 24 + n * 10, y + 2 + sin(t / 3 + n) * 2, 5); }
      if (K.seen(o.boat.x, 60)) { x = K.X(o.boat.x); g.save(); g.translate(x + 30, round(o.boat.y)); g.rotate(sin(t / 40) * 0.012); g.drawImage(boatPic(), -38, -2); g.restore(); }
      if (o.pour > 0.02 && K.seen(158 * T, 130)) { x = K.X(162 * T); water(P, x, -7 * T, o.lev + 4, 62 * o.pour, t, ['#f4fffc', '#8fd8e4']); for (n = 0; n < 10; n++) P.disc('#ffffff', x - 36 + n * 8, o.lev + 1 + sin(t / 3 + n) * 3, 6 * o.pour + 1); }
      if (K.seen(o.raft.x, 80)) g.drawImage(raftPic(), K.X(o.raft.x) - 8, round(o.raft.y) - 2);
    } else {
      barrel(o, K); WHEEL.forEach(function (w, i) { if (K.seen(w.x, 0)) { wheel(P, K.X(w.x), w.y, o.shut[i] * 5, o.open[i]); if (!small && !o.open[i] && t % 40 < 26 && abs(K.cx() - w.x) < 120) P.text('KICK', K.X(w.x) - 7, w.y - 28, '#ffe9a0'); } });
    }
    if (side) return;
    if (m.st === 'start') { x = 7 * T + 8; y = 0; if (o.chair) { n = min(1, o.chair / 70); x += n * 11.5 * T; y = n < 1 ? -sin(n * Math.PI) * 74 : 26 + sin(t / 21) * 1.5; } if (K.seen(x)) chair(P, K.X(x), y + (n >= 1 ? 4 : 0)); K.person('mom', o.chair ? 9.4 * T : 5.2 * T, 0, { f: 1, hop: o.chair && o.chair < 40 ? o.chair / 40 : 0 }); }
    else if (m.st === 'run') K.person('mom', m.x, -abs(sin(t / 5)) * 4, { f: 1 }); else if (m.st === 'end') { x = m.x + (o.end ? min(1, o.end / 150) * 22 : 0); if (o.end > 60) { sitting(K, x, 0); } else { chair(P, K.X(x), 0); K.person('mom', m.x - 26, 0, { f: 1 }); } } else sitting(K, m.x, m.y + (m.st === 'pool' && o.f.a < 0.05 ? 0 : 1));
  }
  /* the last stretch: the line between the two. On the left the Atlantic behind it, on the right the bank */
  function halfSky(o, K, P) { var x = round(K.X(205 * T) + (102 * T - K.cx() / 2) * 0), g = P.g, m; if (x < -20) { scenery(K, 0, g, P); return; } m = g.getTransform(); g.save(); g.setTransform(m.a, 0, 0, m.a, 0, 0); g.beginPath(); g.rect(x, -2, 4000, 4000); g.clip(); g.setTransform(m); scenery(K, 0, g, P); g.restore(); g.save(); g.setTransform(m.a, 0, 0, m.a, 0, 0); g.beginPath(); g.rect(-2, -2, x + 2, 4000); g.clip(); g.setTransform(m); scenery(K, 1, g, P); g.restore(); g.save(); g.setTransform(m.a, 0, 0, m.a, 0, 0); for (var i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,246,220,' + (0.26 - i * 0.05) + ')'; g.fillRect(x - i * 3 - 1, 0, i * 6 + 2, 1400); } g.restore(); }

  function land(K, P) { var g = P.g; if (GL && GL.side) scenery(K, 1, g, P); else if (K.cx() > 186 * T) halfSky(GL, K, P); else scenery(K, 0, g, P); }
  /* on Low the original look paints a place once, and then it stands still. This one has two sides: so it is painted here again, first of all the things */
  function lowLand(g, t, K) { var o = GL; if (!o || !K.lite || K.S.paper) return; land(K, K.pen); K.S.bodies.forEach(function (b) { if (full(b) && b !== o.b.lag) poolBack(o, K, o.side, b, 1); }); }
  function back(o, K) {
    var side = o.side; spray(o, K, side); walls(K, side); o.bs[side].forEach(function (b) { if (b !== o.b.lag && b !== o.b.sl && b !== o.b.sr && b !== o.b.gap && full(b)) poolBack(o, K, side, b, 0.5); }); backs(o, K, side, false);
  }
  function mid(o, K) { deepRock(o, K, o.side); objs(o, K, o.side, false); ahead(o, K); }
  function front(o, K) {
    var P = K.pen, g = K.ctx, t = o.t, side = o.side, n, x;
    /* weeds hang over the hole at the bottom of the first pool */
    if (K.seen(68 * T, 90)) { x = K.X(69 * T); g.globalAlpha = o.cover; var c = o.g[side], R = ROCK[side]; if (o.cover > 0.02) { for (n = 0; n < 8; n++) for (var r = 9; r <= 10; r++) { g.save(); g.translate(x + n * 16, r * 16); rock(P, 69 + n, r, { l: n === 0 }, side); g.restore(); } for (n = 0; n < 9; n++) { var h = 22 + hash(n, 6) % 12, s = sin(t / 30 + n) * 2; for (var y = 0; y < h; y += 2) P.R(n % 2 ? '#4f9a5a' : '#3a7f52', x - 2 + n * 2.4 + s * y / h, 9 * T - 3 + y, 3, 2); } P.R(R.d, x + 1, 9 * T, 1, 2); } g.globalAlpha = 1; void c; }
    o.bs[side].forEach(function (b) { if (full(b) && K.seen(b.x0, b.x1 - b.x0)) veil(o, K, side, b); });
    if (side && o.p > 206 && o.p < 300 && !K.lite) for (n = 0; n < 26; n++) { var q = hash(n, floor(t / 60)), X = KIT.mod(q % 997 + t * 4.6, K.W + 40) - 20, Y = K.camY - vt() + KIT.mod((q >> 4) % 991 + t * 2.2, K.H + vt()); P.R('rgba(240,252,250,.7)', X, Y, 4, 1); }   /* the spray comes down */
  }
  /* ---- THE TORN PAGE: a look at the other side ---------------------------------------------------------------------------------------------------- */
  function torn(o, K) {
    var p = o.peek; if (!p || o.turn || o.run) return; var g = K.ctx, up = min(1, p.t / 16, (p.n - p.t) / 14), R = min(64, K.W * 0.17) * (1 - Math.pow(1 - up, 3)), sx = clamp(K.X(p.x), 72, K.W - 72), sy = clamp(p.y, K.camY + 74, K.camY + K.H - 74), N = 26, i, shape = function (e, s) { g.beginPath(); for (i = 0; i < N; i++) { var a = i / N * 6.2832, r = R * 1.2 + e + (hash(i, s) % 9 - 4) * R / 60; g.lineTo(sx + Math.cos(a) * r * 1.16, sy + sin(a) * r); } g.closePath(); }; if (R < 3) return;
    shape(8, 3); g.fillStyle = 'rgba(8,14,34,.3)'; g.save(); g.translate(2, 4); g.fill(); g.restore(); shape(6, 3); g.fillStyle = '#fffaf0'; g.fill(); shape(2.5, 8); g.fillStyle = '#d8ccb0'; g.fill(); g.save(); shape(0, 5); g.clip(); g.translate(sx - K.X(p.x), sy - p.y); view(o, K, 1 - o.side, 0); g.restore();
    for (i = 0; i < 5; i++) { a = i * 1.3 + 0.4; r = R * 1.2 + 2; var X = sx + Math.cos(a) * r * 1.16, Y = sy + sin(a) * r, a, r; g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(X - 7 * sin(a), Y + 7 * Math.cos(a)); g.lineTo(X + 7 * sin(a), Y - 7 * Math.cos(a)); g.lineTo(X + Math.cos(a) * 13 + 4, Y + sin(a) * 11 + 3); g.fill(); g.fillStyle = 'rgba(150,130,90,.35)'; g.beginPath(); g.moveTo(X + 7 * sin(a), Y - 7 * Math.cos(a)); g.lineTo(X + Math.cos(a) * 13 + 4, Y + sin(a) * 11 + 3); g.lineTo(X, Y); g.fill(); }
  }
  function arrow(o, K) { var h = o.hint; if (!h.at || o.turn || o.run || o.peek) return; var P = K.pen, x = K.X(h.at[0]), y = h.at[1] - 30 + round(sin(o.t / 9) * 4); if (x < 14 || x > K.W - 14) { var d = x < 14 ? -1 : 1; x = d < 0 ? 16 : K.W - 16; y = clamp(y, K.camY + 60, K.camY + K.H - 110); P.poly('#1b2a44', [x - 9 * d, y - 9, x + 11 * d, y, x - 9 * d, y + 9]); P.poly('#ffd860', [x - 7 * d, y - 6, x + 8 * d, y, x - 7 * d, y + 6]); return; } P.poly('#1b2a44', [x - 10, y - 18, x + 10, y - 18, x, y]); P.poly('#ffd860', [x - 7, y - 16, x + 7, y - 16, x, y - 3]); P.R('#fff4c8', x - 7, y - 16, 14, 1); }

  /* ---- THE PAGE TURNS ------------------------------------------------------------------------------------------------------------------------------ */
  var copy = function (c, id) { var x = CV['_' + id]; if (!x || x.width !== c.width || x.height !== c.height) { x = document.createElement('canvas'); x.width = c.width; x.height = c.height; CV['_' + id] = x; } var g = x.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.drawImage(c, 0, 0); return x; };
  function pageDraw(o, K) {
    var u = o.turn; if (!u) return; var g = K.ctx, c = g.canvas, a = g.getTransform().a || 1; if (u.t < SWAP) { u.a = copy(c, 'a'); u.sx = round(clamp(K.X(K.cx()), 60, K.W - 60) * a); return; } if (!u.a) return;
    var W = c.width, H = c.height, sp = u.sx, f = ease(clamp((u.t - SWAP) / (TURN - SWAP), 0, 1)), th = f * Math.PI, cs = Math.cos(th), sn = sin(th), step = 6, w, i, x, hh, src, n; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.imageSmoothingEnabled = false;
    if (cs > 0) {   /* the right page comes up: the new side lies under it */
      g.drawImage(u.a, 0, 0, sp, H, 0, 0, sp, H); w = W - sp; x = sp + w * cs; var q = g.createLinearGradient(x, 0, x + 70 * a, 0); q.addColorStop(0, 'rgba(10,16,34,' + 0.5 * sn + ')'); q.addColorStop(1, 'rgba(10,16,34,0)'); g.fillStyle = q; g.fillRect(x, 0, 70 * a, H); src = u.a; for (i = 0; i < w; i += step) { n = min(step, w - i); hh = H * (1 + 0.16 * sn * i / w); g.drawImage(src, sp + i, 0, n, H, sp + i * cs, (H - hh) / 2, max(1, n * cs + 0.7), hh); } g.fillStyle = 'rgba(16,20,44,' + 0.34 * sn + ')'; g.fillRect(sp, 0, w * cs, H); hh = H * (1 + 0.16 * sn); g.fillStyle = '#fffaf0'; g.fillRect(x - 1, (H - hh) / 2, max(2, 5 * sn), hh);
    } else { src = copy(c, 'b'); g.drawImage(u.a, 0, 0, sp, H, 0, 0, sp, H); w = sp; x = sp + w * cs; q = g.createLinearGradient(x, 0, x - 60 * a, 0); q.addColorStop(0, 'rgba(10,16,34,' + 0.45 * sn + ')'); q.addColorStop(1, 'rgba(10,16,34,0)'); g.fillStyle = q; g.fillRect(x - 60 * a, 0, 60 * a, H); for (i = 0; i < w; i += step) { n = min(step, w - i); hh = H * (1 + 0.16 * sn * i / w); g.drawImage(src, sp - i - n, 0, n, H, sp + (i + n) * cs, (H - hh) / 2, max(1, -n * cs + 0.7), hh); } g.fillStyle = 'rgba(255,248,230,' + 0.4 * sn + ')'; g.fillRect(x, 0, sp - x, H); hh = H * (1 + 0.16 * sn); g.fillStyle = '#fffaf0'; g.fillRect(x - 3 * sn, (H - hh) / 2, max(2, 5 * sn), hh); }
    q = g.createLinearGradient(sp - 14 * a, 0, sp + 14 * a, 0); q.addColorStop(0, 'rgba(10,16,34,0)'); q.addColorStop(0.5, 'rgba(10,16,34,' + 0.4 * sn + ')'); q.addColorStop(1, 'rgba(10,16,34,0)'); g.fillStyle = q; g.fillRect(sp - 14 * a, 0, 28 * a, H); g.restore();
  }

  /* ---- THE RUN: both seas at once. The page has stopped halfway, and he runs along the line between them ------------------------------------------------ */
  var GAPS = [[8, 1.3], [15, 1.5], [23, 1.4], [32, 1.6], [34.6, 1.2], [42, 1.6], [50, 1.7]], WASH = [[11.5, 0], [19, 1], [27.4, 0], [38, 1], [46, 0], [54, 1]], LEN = 60, CZ = 2.1, KD = 0.76;
  var DROPS = (function () { var a = [], i; for (i = 0; i < 4; i++) { a.push([3 + i * 0.8, -0.55, 0]); a.push([11 + i * 0.8, 0.6, 0]); a.push([18.4 + i * 0.8, -0.6, 0]); a.push([28.6 + i * 0.8, 0.55 - i * 0.36, 0]); a.push([37 + i * 0.8, -0.6 + i * 0.4, 0]); a.push([45 + i * 0.8, 0.6, 0]); a.push([53.5 + i * 0.8, sin(i * 1.6) * 0.5, 0]); } GAPS.forEach(function (g) { a.push([g[0] + g[1] / 2, 0, 34]); }); return a; })();
  var SHOAL = [[3, 2.6, 0.9, 1.1, 0], [8, 3.9, 1.3, 1.5, 0], [11, 2, 0.7, 0.6, 1], [15, 3.2, 1.6, 1.3, 0], [18, 2.2, 0.6, 0.5, 1], [22, 4.6, 1.2, 1.4, 0], [24, 2.5, 0.8, 0.8, 1]];   /* banks and weed on the calm side: [where, how far out, how long, how wide, weed] */
  function runStart(o, K) { var P = K.P; o.run = { t: 0, z: 0, x: 0, vx: 0, y: 0, vy: 0, got: {}, dips: 0, n: 0, wet: 0, px: [] }; P.x = 197 * T; P.y = -P.h; P.face = 1; K.S.camT = null; if (o.side) swap(o, K, 0); K.q.last = null; K.toast(K.key('<b>BOTH SEAS AT ONCE!</b> ◀ ▶ and JUMP', '<b>BOTH SEAS AT ONCE!</b> ← → and SPACE'), 2600); }
  function runMove(o, K) {
    var R = o.run, q = K.q, I = K.input, P = K.P; P.x = 197 * T; P.y = -P.h; P.onGround = true; if (o.turn) return; R.t++; var sp = 0.082 * min(1, R.t / 40); R.z += sp; R.vx += (q.hx * 0.036 - R.vx) * 0.16; R.x = clamp(R.x + R.vx, -0.86, 0.86); if (R.wet > 0) R.wet--;
    if (R.y <= 0 && I.jumpBuf > 0) { R.vy = 4.9; R.y = 0.1; K.tone(300, 0.12, { type: 'square', vol: 0.04, slide: 620 }); } if (R.y > 0 || R.vy > 0) { R.y += R.vy; R.vy -= 0.26; if (R.y <= 0) { R.y = 0; R.vy = 0; R.land = 6; } } if (R.land > 0) R.land--;
    var kz = R.z + CZ * (1 / KD - 1); R.kz = kz; if (R.y <= 0) { GAPS.forEach(function (g) { if (kz > g[0] + 0.12 && kz < g[0] + g[1] - 0.12) { R.vy = 4.7; R.y = 0.5; R.dips++; R.wet = 40; K.noise(0.3, { filter: 'bandpass', freq: 1700, vol: 0.12 }); K.tone(240, 0.2, { type: 'sine', vol: 0.12, slide: 700 }); for (var i = 0; i < 16; i++) R.px.push({ x: 0, y: 0, vx: (hash(i, R.t) % 100 - 50) / 22, vy: 2 + hash(i, 3) % 30 / 10, t: 0 }); if (R.dips === 1) K.toast('The sea throws you back up. <b>It likes you</b>', 1700); } }); WASH.forEach(function (w) { var f = (kz + 3 - w[0]) / 4.4; if (f > 0.35 && f < 0.95 && kz > w[0] - 0.5 && kz < w[0] + 1.2) { R.vx += 0.0075; if (R.t % 3 === 0) R.px.push({ x: -6, y: 0, vx: 1 + hash(R.t, 1) % 20 / 10, vy: 1 + hash(R.t, 2) % 16 / 10, t: 0 }); } }); }
    DROPS.forEach(function (d, i) { if (!R.got[i] && abs(kz - d[0]) < 0.3 && abs(R.x - d[1]) < 0.34 && abs(R.y - d[2]) < 30) { R.got[i] = 1; R.n++; K.candles(1, K.camX + R.sx, K.camY + (R.sy || 100)); } }); WASH.forEach(function (w, i) { if (!R['w' + i] && kz > w[0] - 2.6) { R['w' + i] = 1; K.noise(0.9, { filter: 'lowpass', freq: 1100, vol: 0.13 }); } });
    R.px = R.px.filter(function (p) { p.t++; p.x += p.vx; p.y += p.vy; p.vy -= 0.2; return p.t < 34; }); if (floor(R.t / 9) !== floor((R.t - 1) / 9) && R.y <= 0) K.noise(0.03, { filter: 'lowpass', freq: 800, vol: 0.04 });
    if (R.z >= LEN && !o.turn) { o.turn = { t: 0, run: 2 }; page(K); }
  }
  var BACK = ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhhhhhhhhhk..', '..khhhhhhhhhhk..', '.kShhhhhhhhhhSk.', '.kShhhhhhhhhhSk.', '..khhhhhhhhhhk..', '...khhhhhhhhk...', '..krrrrrrrrrrk..', '.krrrrrrrrrrrrk.', '.krrrrrrrrrrrrk.', 'ksrrrrrrrrrrrrsk', 'ksrrrrmmmmrrrrsk', '..kjjjjjjjjjjk..', '..kjjjj..jjjjk..'],
    LEGS = [['..kjjjk..kjjjk..', '...JRJ...kwwk...', '..kwwwk.........'], ['..kjjjk..kjjjk..', '...kwwk...JRJ...', '.........kwwwk..'], ['.kjjjk....kjjjk.', '.kwwk......kwwk.', '................']];
  function backKid(n) { var k = 'kid' + n + (B && B.kinanId ? B.kinanId() : ''); return CV[k] || (CV[k] = B.outlined(B.kinanBake(BACK.concat(LEGS[n])))); }
  function rayLeap(P, x, y, s, f) { var w = sin(f * 14) * 5; P.poly('#173a52', [x - 19 * s, y - w * s, x, y - 7 * s, x + 19 * s, y - w * s, x + 5 * s, y + 7 * s, x - 5 * s, y + 7 * s]); P.poly('#2f6a8a', [x - 17 * s, y - w * s, x, y - 6 * s, x + 17 * s, y - w * s, x + 4 * s, y + 5 * s, x - 4 * s, y + 5 * s]); for (var i = 0; i < 7; i++) P.R('#e8fbff', x + (i * 5 % 17 - 8) * s, y + (i * 3 % 7 - 3) * s, 2 * s, 1); P.ln('#173a52', x, y + 6 * s, x - 14 * s, y + 20 * s, 1); P.disc('#173a52', x, y - 7 * s, 3.4 * s); }
  function runDraw(o, K) {
    var R = o.run, g = K.ctx, P = K.pen, m = g.getTransform(), V = vt(), W = K.W, H = max(K.H, g.canvas.height / m.a - V), t = o.t, PH = min(H, 400), hor = round(PH * 0.34), D = PH - hor, HW = min(W, 560) * 0.21, y, d, z, i, x, n, lite = K.lite; g.save(); g.setTransform(m.a, 0, 0, m.a, 0, V * m.a);
    var bend = sin(R.z / 8) * 46, half = function (q) { return 4 + q * HW; }, cx = function (q) { return W / 2 - R.x * half(q) * 0.5 + bend * Math.pow(max(0, 1 - q), 2.2); }, dOf = function (wz) { return CZ / (wz - R.z + CZ); }, vx = round(cx(0)), gapAt = function (wz) { for (var k = 0; k < GAPS.length; k++) if (wz > GAPS[k][0] && wz < GAPS[k][0] + GAPS[k][1]) return true; return false; };
    /* two skies */
    g.save(); g.beginPath(); g.rect(0, -V, vx, V + hor + 2); g.clip(); sky(g, 1, hor, W, -V); g.drawImage(clouds1(), vx - 760 - t * 0.12 % 200, hor - 246); g.drawImage(clouds1(), vx - 900, hor - 500); g.restore(); g.save(); g.beginPath(); g.rect(vx, -V, W - vx, V + hor + 2); g.clip(); sky(g, 0, hor, W, -V); if (!lite) P.glow('#fff3c0', vx + W * 0.26, hor - 58, 70, 0.6); P.disc('#fffbe6', vx + W * 0.26, hor - 58, 11); g.drawImage(clouds0(), vx - 40 - t * 0.05 % 200, hor - 226); g.drawImage(clouds0(), vx - 200, hor - 470); for (i = 0; i < 3; i++) g.drawImage(sloopPic(i), vx + 40 + i * W * 0.15 - t * 0.02 % 60, hor - 37 + i); P.oval('#4f9e78', vx + W * 0.42, hor, 40, 5); g.restore();
    for (i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,248,224,' + (0.2 - i * 0.045) + ')'; g.fillRect(vx - 2 - i * 5, -V, 4 + i * 10, V + hor); }
    /* two seas, and the rock between them */
    for (y = hor; y < H; y += 2) {
      d = (y - hor + 1) / D; z = R.z + CZ * (1 / d - 1); x = cx(d); var hw = half(d), l = x - hw, r = x + hw, a = sin(z * 2.1 - t / 15) + sin(z * 0.8 + t / 27), b2 = sin(z * 1.5 + t / 40); P.R(a > 1.15 ? '#5f9dac' : a > 0.4 ? '#2c6078' : mix('#3f7488', '#12374f', min(1, d * 1.5)), 0, y, l, 2); P.R(mix('#a2f0ea', '#25b0c6', min(1, Math.round((0.1 + d * 1.1) * 14) / 14)), r, y, W - r, 2); for (i = 0; i < SHOAL.length; i++) { var S0 = SHOAL[i], sz = (z - R.z + KIT.mod(R.z - S0[0] + 6, 26) - 6) , ez = sz / S0[2]; if (abs(ez) < 1) { var sw = S0[3] * Math.sqrt(1 - ez * ez) * hw, sx0 = x + S0[1] * hw - sw; P.R(S0[4] ? 'rgba(20,110,130,.34)' : 'rgba(255,248,214,.4)', max(r, sx0), y, min(W, sx0 + sw * 2) - max(r, sx0), 2); if (!S0[4] && abs(ez) < 0.6) P.R('rgba(255,252,232,.45)', max(r, sx0 + sw * 0.4), y, max(0, sw * 1.1), 2); } }
      if (!lite) for (i = 0; i < 4; i++) { var hs = hash(floor(z * 7), i); if (hs % 3 === 0) P.R(b2 > 0 ? '#d8fff6' : '#8ff0e8', r + (hs % 211) / 40 * hw + sin(t / 20 + hs) * 6 * d, y, (10 + hs % 20) * d, 1); }
      if (gapAt(z)) { P.R('#1f5a74', l, y, hw, 2); P.R('#3fb8c4', x, y, hw, 2); n = sin(z * 14 + t / 4); P.R('#f4fffc', x - hw + (n + 1) * hw * 0.5, y, hw * 0.8, 1); P.R('#e2f8f4', x - hw * 0.2 + sin(z * 9 - t / 5) * hw * 0.6, y, hw * 0.4, 1); continue; }
      var bd = floor(z * 1.6), C = ['#dcc28e', '#e6d0a0', '#d2b680'][KIT.mod(bd, 3)]; P.R(C, l, y, hw * 2, 2); P.R('#8fa0a0', l, y, hw * 0.2, 2); P.R('#5f7880', l, y, hw * 0.08, 2); P.R('#fff3cc', r - hw * 0.16, y, hw * 0.16, 2); P.R('#fffbe8', x - hw * 0.05, y, hw * 0.1, 1); if (hash(floor(z * 5), 3) % 4 === 0) P.R('#b89a68', x + (hash(floor(z * 5), 7) % 100 / 60 - 0.8) * hw, y, 10 * d, 2); if (gapAt(z - 0.5 * d) && d > 0.05) P.R('#8a6c44', l, y, hw * 2, 2);
      n = sin(z * 5 + t / 9) * 3 * d; P.R('#f2fbf6', l - 5 * d - n, y, 8 * d + n, 2); P.R('#dffcf6', r - 2 * d, y, 5 * d + sin(z * 4 - t / 14) * 2 * d, 1);
    }
    /* the swells of the Atlantic, far to near, up to the rock */
    var N = lite ? 5 : 10; for (i = N; i >= 0; i--) { z = (floor(R.z / 1.7) + i + 1) * 1.7; d = dOf(z); if (d > 1.7 || d < 0.05) continue; y = hor + D * d; l = cx(d) - half(d); var amp = 40 * d * (0.55 + 0.45 * sin(t / 30 + z)); for (x = -8; x < l; x += 5) { var u = (l - x) / (HW * d), w = max(0, sin(u * 1.5 + t / 19 + z * 2.6)), top = y - amp * w * min(1, u * 1.6 + 0.2); if (y - top < 1.5) continue; P.R(mix('#5f97a6', '#1c4c66', min(1, d)), x, top, 5, y - top); P.R(w > 0.8 ? '#f4fcf8' : '#7fb8bf', x, top, 5, w > 0.8 ? 1 + 3 * d : 1 + d); } if (sin(t / 19 + z * 2.6) > 0.5) for (n = 0; n < 6; n++) P.disc('#ffffff', l - 6 * d + n * 4 * d, y - (hash(n, floor(z)) % 20) * d, 5 * d); }
    /* what stands on the line, far to near */
    var list = []; DROPS.forEach(function (q, k) { if (!R.got[k]) list.push([q[0], 'c', q]); }); WASH.forEach(function (q) { list.push([q[0], 'w', q]); }); for (i = 0; i < 26; i++) list.push([2 + i * 2.4, 'r', i]); list.push([29, 'a']); list.push([57.5, 'a']); list.push([LEN + 1.9, 'm']); list.push([R.kz || R.z + 0.66, 'k']); list.sort(function (p, q) { return q[0] - p[0]; });
    list.forEach(function (q) {
      d = dOf(q[0]); if (q[0] - R.z < -CZ * 0.35 || d < 0.045 || d > 1.5) return; y = hor + D * d; x = cx(d); var hw = half(d), s = d, c;
      if (q[1] === 'c') { c = x + q[2][1] * hw; var yy = y - 14 * s - q[2][2] * 1.6 * s; P.oval('rgba(40,30,20,.25)', c, y, 6 * s, 2 * s); if (!lite) P.glow('#ffd070', c, yy, 22 * s, 0.5); P.R('#6e4a2c', c - 7 * s, yy - 7 * s, 14 * s, 16 * s); P.R('#fff4dc', c - 6 * s, yy - 6 * s, 12 * s, 14 * s); P.R('#d8a05a', c - 6 * s, yy + 1 * s, 12 * s, 7 * s); P.R('#8a5a2c', c - 4 * s, yy + 2 * s, 2 * s, 2 * s); P.R('#8a5a2c', c + 2 * s, yy + 4 * s, 2 * s, 2 * s); }
      else if (q[1] === 'r') { i = q[2]; c = x + (i % 2 ? 1.08 : -1.08) * hw; if (i % 2) { P.oval('#2f7a58', c, y - 6 * s, 15 * s, 9 * s); P.oval('#5fb07a', c - 3 * s, y - 8 * s, 10 * s, 6 * s); P.oval('#8fd09a', c - 4 * s, y - 10 * s, 5 * s, 3 * s); } else { P.poly('#3a4852', [c - 16 * s, y + 2 * s, c - 9 * s, y - 20 * s, c + 3 * s, y - 24 * s, c + 13 * s, y + 2 * s]); P.poly('#70828b', [c - 13 * s, y + 1 * s, c - 7 * s, y - 18 * s, c + 1 * s, y - 21 * s, c + 5 * s, y + 1 * s]); P.poly('#a2b6ba', [c - 8 * s, y - 14 * s, c - 6 * s, y - 18 * s, c + 1 * s, y - 21 * s, c, y - 14 * s]); } }
      else if (q[1] === 'a') { var h = 150 * s, p = 26 * s; P.R('#3a4852', x - hw * 1.05 - p, y - h, p, h); P.R('#64757e', x - hw * 1.05 - p, y - h, p * 0.8, h); P.R('#a98a5e', x + hw * 1.05, y - h, p, h); P.R('#e6d0a0', x + hw * 1.05, y - h, p * 0.8, h); P.poly('#4a5963', [x - hw * 1.05 - p, y - h + 2, x - hw, y - h - 26 * s, x, y - h - 34 * s, x, y - h + 4 * s, x - hw * 0.8, y - h + 14 * s]); P.poly('#cbad78', [x + hw * 1.05 + p, y - h + 2, x + hw, y - h - 26 * s, x, y - h - 34 * s, x, y - h + 4 * s, x + hw * 0.8, y - h + 14 * s]); P.poly('#d2e6e2', [x - hw, y - h - 26 * s, x, y - h - 34 * s, x, y - h - 30 * s, x - hw, y - h - 21 * s]); P.poly('#fffbe8', [x + hw, y - h - 26 * s, x, y - h - 34 * s, x, y - h - 30 * s, x + hw, y - h - 21 * s]); }
      else if (q[1] === 'w') { var f = clamp((R.z + CZ * (1 / KD - 1) + 3 - q[0]) / 4.4, 0, 1); if (f <= 0 || f >= 1) return; for (n = 0; n < 5; n++) { d = dOf(q[0] + n * 0.24); y = hor + D * d; hw = half(d); x = cx(d); var e = x - hw * 1.1 + hw * 2.2 * ease(min(1, f * 1.15)) - n * 5 * d, b0 = x - hw * 1.1 + max(0, f - 0.55) * 2 * hw * 2.2; if (e <= b0) continue; P.R('rgba(210,240,240,.75)', b0, y - 3 * d, e - b0, 9 * d); P.R('#ffffff', e - 16 * d, y - 6 * d, 16 * d, 9 * d); for (var k = 0; k < 4; k++) P.disc('#ffffff', e - k * 6 * d, y - 6 * d + sin(t / 4 + k * 2) * 2 * d, 5 * d); } }
      else if (q[1] === 'm') { c = B.outlined(B.sprite('mStand')); P.oval('rgba(40,30,20,.25)', x, y, 22 * s, 4 * s); g.save(); g.translate(x + 14 * s, y); g.scale(2 * s, 2 * s); chair(SEA.brush(g, 1e9), 0, 0); g.restore(); g.drawImage(c, x - 26 * s - c.width * s, y - c.height * 2 * s, c.width * 2 * s, c.height * 2 * s); }
      else { x = cx(KD) + R.x * half(KD); y = hor + D * KD; R.sx = x; R.sy = y - 40; var im = backKid(R.y > 0 ? 2 : floor(R.t / 7) % 2), z2 = 2.2, bob = R.y > 0 ? 0 : abs(sin(R.t / 7 * 1.57)) * 3, sq = R.land > 0 ? 0.92 : 1; P.oval('rgba(30,24,30,.3)', x, y + 1, 17 - R.y * 0.1, 4); g.save(); g.translate(round(x), round(y - R.y * 1.5 - bob)); g.rotate(R.vx * 3); g.drawImage(im, -im.width * z2 / 2, -im.height * z2 * sq, im.width * z2, im.height * z2 * sq); g.restore(); R.px.forEach(function (p) { P.disc(p.t % 2 ? '#ffffff' : '#c8f4f2', x + p.x * 1.6, y - p.y * 1.6, 2.6 - p.t / 18); }); }
    });
    /* on the calm side somebody jumps for joy */
    for (i = 0; i < 3; i++) { var jt = (R.t + i * 150 + 60) % 450; if (jt < 62) { var jx = W / 2 + bend * 0.2 + HW * (1.5 + i * 0.42), jy = hor + D * (0.42 + i * 0.1), js = 0.9 + i * 0.25, jf = jt / 62, jh = sin(jf * Math.PI) * 60 * js; if (jf < 0.12 || jf > 0.88) for (n = 0; n < 6; n++) P.disc('#ffffff', jx + (jf > 0.5 ? 44 * js : 0) + (n - 2.5) * 5 * js, jy - (n % 2) * 4, 4 * js); else rayLeap(P, jx + jf * 44 * js, jy - jh, js, jf); } }
    if (R.t < 50 && !o.turn) { g.globalAlpha = 1 - R.t / 50; g.fillStyle = '#fffaf0'; g.fillRect(vx - 2, -V, 4, H + V); g.globalAlpha = 1; } g.restore();
  }
  function over(o, K) { if (o.run) { runDraw(o, K); return; } torn(o, K); arrow(o, K); }
  /* ---- WHAT GROWS AND STANDS THERE (things that do not move), for each side ------------------------------------------------------------------------- */
  function grape(P, x, y, w, s) { var r = P.rnd(round(x * 3 + w + (s || 0))), i, n = w / 3.2, C = s ? ['#2f5f56', '#3f7a68', '#5a9a80'] : ['#2f7a4a', '#46a060', '#7cc87a']; P.oval(P.fade('#1a2a30', 0.25), x, y, w * 0.55, 3); for (i = 0; i < n * 2.2; i++) { var a = r(6.2832), d = Math.sqrt(r()), X = x + Math.cos(a) * d * w * 0.5, Y = y - w * 0.24 + sin(a) * d * w * 0.24, q = i / (n * 2.2); P.disc(P.lit(C[0], -0.25), X, Y + 1, 3.4); P.disc(C[q < 0.4 ? 0 : q < 0.75 ? 1 : 2], X, Y, 3); P.R(P.lit(C[2], 0.2), X - 1, Y - 1, 2, 1); } if (!s) for (i = 0; i < 3; i++) { X = x + r(-w * 0.35, w * 0.35); for (var k = 0; k < 4; k++) P.R(k % 2 ? '#c84a7a' : '#8a3a8a', X + k % 2 * 2, y - w * 0.2 + k * 2, 2, 2); } }
  function pine(P, x, y, h, lean, c) { var i, n = h * 0.86; c = c || ['#3f7f62', '#5a9e78', '#86c094']; for (i = 0; i < h; i++) P.R(i % 5 ? '#7a6350' : '#5e4a3a', x + lean * Math.pow(i / h, 1.8) - 1.5, y - i, 3 - i / h * 1.6, 1); for (i = 0; i < n; i += 2) { var f = i / n, X = x + lean * Math.pow((h - i) / h, 1.8), w = (4 + sin(f * 2.8) * 15) * (0.8 + hash(i, h) % 10 / 24); P.oval(c[hash(i, 3) % 3], X + lean * 0.1 + (hash(i, 1) % 7 - 3), y - h + i, w, 2.6); if (i % 4 === 0) P.R(c[0], X - w * 0.8, y - h + i + 2, 2, 4); if (i % 6 === 0) P.R(c[1], X + w * 0.7, y - h + i + 1, 1, 5); } }
  function oats(P, x, y, n, s) { for (var i = 0; i < n; i++) { var h = 10 + hash(i, x) % 14, d = (hash(i, 5) % 9 - 3) + (s ? 7 : 2); for (var j = 0; j < h; j++) P.R(s ? '#7f9a7a' : '#9ab86a', x + i * 3 + d * Math.pow(j / h, 2), y - j, 1, 1); P.R('#e8c880', x + i * 3 + d, y - h - 2, 2, 4); } }
  function boulder(P, x, y, w, h, side) { var R = ROCK[side]; P.oval(R.k, x, y - h * 0.4, w / 2 + 1, h * 0.62 + 1); P.R(R.k, x - w / 2 - 1, y - h * 0.4, w + 2, h * 0.4); P.oval(R.c[1], x, y - h * 0.4, w / 2, h * 0.6); P.R(R.c[1], x - w / 2, y - h * 0.4, w, h * 0.4); P.oval(R.c[0], x - w * 0.1, y - h * 0.55, w * 0.34, h * 0.36); P.oval(R.top[1], x - w * 0.12, y - h * 0.78, w * 0.26, h * 0.12); P.R(R.d, x + w * 0.1, y - h * 0.5, w * 0.16, 2); P.R(R.d, x - w * 0.3, y - h * 0.25, w * 0.2, 2); }
  function column(P, x0, x1, y0, y1, side, big) { for (var y = y0; y < y1; y += 2) { var f = (y - y0) / (y1 - y0), b = big * (0.5 + 0.5 * Math.cos(f * 6.2832)), a = x0 + sin(y / 9) * 2 - b + (x1 - x0) * 0.16, z = x1 + sin(y / 7 + 2) * 2 + b - (x1 - x0) * 0.16, C = ROCK[side].c.map(function (c, i) { return P.mix(c, ROCK[side].w[i], 0.42); }), D = P.mix(ROCK[side].d, ROCK[side].wd, 0.4); P.R(C[band(x0 + 9, y)], a, y, z - a, 2); P.R(P.lit(C[0], 0.3), a, y, 2, 2); P.R(D, z - 3, y, 3, 2); if (hash(floor(y / 6), 3) % 4 === 0) P.R(D, a + 5 + hash(y, 1) % 8, y, 5, 2); } }
  var DECOR = function (s) {
    var L = [], add = function (c, r, box, paint, where) { L.push({ at: [c, r], w: 16, h: 1, m: box, in: where || 'back', paint: paint }); };
    var plant = function (c, r, w) { add(c, r, [w, w, w, 5], function (P) { grape(P, 8, 1, w, s); }); }, rockAt = function (c, r, w, h) { add(c, r, [w, h + 4, w, 4], function (P) { boulder(P, 8, 1, w, h, s); }); }, grass = function (c, r, n) { add(c, r, [6, 36, n * 3 + 20, 3], function (P) { oats(P, 0, 1, n, s); }); };
    /* the real window: a natural arch, and the pillar beside it */
    add(76, -5, [10, 4, 90, 82], function (P) { column(P, -4, 18, 0, 81, s, 7); column(P, 60, 84, 0, 81, s, 7); P.poly(P.mix(ROCK[s].c[1], ROCK[s].w[1], 0.42), [12, 0, 68, 0, 62, 7, 48, 13, 32, 13, 18, 8]); P.poly(ROCK[s].wd, [18, 8, 32, 13, 48, 13, 62, 7, 60, 10, 48, 16, 32, 16, 20, 11]); });
    add(84, -10, [10, 4, 60, 162], function (P) { column(P, 4, 44, 0, s ? 96 : 160, s, 6); var q = P.mix(ROCK[s].c[1], ROCK[s].w[1], 0.42); P.poly(q, [36, 0, 78, 0, 70, 6, 52, 12, 38, 30]); P.poly(P.mix(ROCK[s].d, ROCK[s].wd, 0.4), [38, 30, 52, 12, 70, 6, 78, 0, 74, 6, 54, 15, 42, 32]); });
    if (!s) {
      add(0, 0, [30, 110, 80, 4], function (P) { A().palm(P, 14, 1, 82, 15); A().palm(P, 40, 1, 62, -10, { leaf: '#4aa060' }); grape(P, 22, 1, 30); });
      add(9, 0, [20, 70, 70, 4], function (P) {   /* Dr. Nia's outdoor office */
        P.R('#8a5c34', 30, -58, 2, 58); P.poly('#ff9a6a', [2, -46, 31, -62, 60, -46]); P.poly('#fff4dc', [14, -46, 31, -62, 24, -46]); P.poly('#fff4dc', [38, -46, 31, -62, 49, -46]); P.R('#d8744a', 2, -46, 58, 2); P.R('#6a4224', 6, -17, 42, 3); P.R('#a87444', 6, -18, 42, 2); P.ln('#6a4224', 10, -14, 6, 0, 2); P.ln('#6a4224', 44, -14, 48, 0, 2);
        P.R('#f8f4e4', 10, -21, 12, 3); P.R('#4a90b8', 10, -23, 11, 2); P.R('#e8607a', 11, -25, 10, 2); P.R('#38444e', 28, -30, 8, 12); P.R('#9ff0e0', 29, -29, 6, 5); P.R('#ffd860', 30, -22, 2, 2); P.R('#ff7a6a', 33, -22, 2, 2); P.R('#ffffff', 39, -23, 5, 5); P.R('#7a4a2a', 40, -23, 3, 1);
      });
      add(24, 0, [40, 100, 40, 4], function (P) { pine(P, 14, 1, 88, 8); pine(P, -6, 1, 60, -4); }); plant(31, 0, 30); plant(35, -9, 34); grass(41, 0, 6); grass(43, 0, 4); rockAt(47, 3, 20, 14);
      plant(71, 0, 34); add(73, 0, [30, 90, 40, 4], function (P) { A().palm(P, 4, 1, 70, -14); }); grass(83, 0, 5); plant(100, -9, 40); add(103, -9, [20, 80, 40, 4], function (P) { pine(P, 0, 1, 66, 9); }); plant(108, -5, 16); plant(112, -1, 18);
      add(119, 0, [20, 60, 60, 4], function (P) { P.R('#6a4224', 2, -36, 3, 36); P.R('#6a4224', 34, -36, 3, 36); P.box('#fff6e2', -4, -46, 48, 26, '#6a4224'); P.text('SIT 0', 2, -42, '#c84a5a', 2); P.text('RISE 1', 2, -29, '#3f63a8'); P.text('NIA', 30, -29, '#8a5a2c'); });   /* she keeps count */
      grass(138, 0, 5); plant(141, 0, 24); plant(147, 0, 26); add(152, 0, [30, 90, 40, 4], function (P) { A().palm(P, 14, 1, 74, 12); }); plant(156, -13, 26); plant(168, -10, 26); grass(172, -10, 5); plant(177, -10, 30); plant(179, -26, 30);
      add(193, 0, [30, 110, 60, 4], function (P) { A().palm(P, 10, 1, 84, 16); grape(P, 34, 1, 26); }); grass(197, 0, 4); rockAt(201, 0, 18, 9); add(214, 0, [40, 110, 70, 4], function (P) { A().palm(P, 14, 1, 78, 13); pine(P, 48, 1, 70, 7); grape(P, -14, 1, 34); });
    } else {
      add(27, 0, [40, 90, 60, 4], function (P) { pine(P, 0, 1, 62, 26, ['#2f5f58', '#3f786a', '#6a9c88']); }); rockAt(31, 0, 22, 13); grass(41, 0, 6); rockAt(24, -6, 30, 14); rockAt(44, -14, 24, 12); grass(70, -14, 8); rockAt(80, 0, 24, 12); grass(83, 0, 5); rockAt(98, -5, 22, 10); plant(103, -16, 30); rockAt(112, -9, 26, 12); plant(116, 0, 26); grass(119, 0, 6); rockAt(138, 0, 24, 13); grass(141, 0, 5); plant(144, -14, 28); rockAt(148, 0, 20, 10); grass(167, -10, 6); rockAt(161, -5, 14, 7);
      add(35, 0, [40, 90, 40, 4], function () { });
    }
    /* starfish, shells, what the water left in the pools */
    [[50, 6, 1], [57, 11, 0], [64, 11, 1], [90, 6, 0], [127, 8, 0], [129, 9, 1], [161, 3, 0]].forEach(function (q) { add(q[0], q[1], [14, 26, 24, 4], function (P) { if (q[2]) { A().tubes(P, 10, 1, 13, s ? '#b86a9a' : '#ff7ab0', 3); A().star(P, -4, -2, s ? '#c86a4a' : '#ff8a4a'); } else { A().brain(P, 6, -2, 8, s ? '#a8844a' : '#e0a24a'); A().conch(P, 22, 0); } }); });
    return L;
  };
  /* the last window: both of them in it */
  /* the foot of the last cliff stands in the Atlantic, right down to the rock */
  function foot(K) { if (!K.seen(181 * T, 10 * T)) return; var g = K.ctx, q = g.createLinearGradient(0, 96, 0, 128); q.addColorStop(0, 'rgba(13,42,64,0)'); q.addColorStop(0.5, 'rgba(12,38,58,1)'); g.fillStyle = q; g.fillRect(K.X(181 * T), 96, 10 * T, 84); }
  function lastWindow(o, K) { var x = K.X(174 * T + 8), y = -10 * T, g = K.ctx, P = K.pen, i, R; if (!K.seen(174 * T, 60)) return; g.save(); hole(g, x, y, 52, 76); g.clip(); g.save(); g.beginPath(); g.rect(x - 30, y - 80, 30, 84); g.clip(); scenery(K, 1); g.restore(); g.save(); g.beginPath(); g.rect(x, y - 80, 30, 84); g.clip(); scenery(K, 0); g.restore(); P.poly('#cbad78', [x - 7, y, x - 1, y - 32, x + 1, y - 32, x + 7, y]); P.poly('#fff3cc', [x, y, x, y - 32, x + 1, y - 32, x + 7, y]); if (!K.lite) P.glow('#fff3c0', x, y - 36, 34, 0.5 + 0.2 * sin(o.t / 20)); g.restore();
    for (i = 0; i < 13; i++) { var a = Math.PI + i / 12 * Math.PI, X = x + Math.cos(a) * 32, Y = y - 50 + sin(a) * 32; R = ROCK[i < 7 ? 1 : 0]; P.disc(R.k, X, Y, 7); P.disc(R.c[i % 3], X, Y, 6); P.disc(R.top[1], X - 1, Y - 2, 3); } for (i = 0; i < 5; i++) { [-1, 1].forEach(function (d) { R = ROCK[d < 0 ? 1 : 0]; P.round(R.k, x + d * 32 - 8, y - 11 - i * 10, 16, 11); P.round(R.c[i % 3], x + d * 32 - 7, y - 10 - i * 10, 14, 9); P.R(R.top[1], x + d * 32 - 6, y - 10 - i * 10, 12, 2); }); } }

  /* ---- THE TOY ------------------------------------------------------------------------------------------------------------------------------------- */
  SEA.toy('glass', {
    build: function (d, base, K) { SIDE = 0; var o = build(d, base, K); o.ch = {}; o.corks = CORKS.map(function (c) { return { id: c.id, x: c.x, y: c.y }; }); GL = o; return o; },
    pre: function (o, K) { GL = o; pre(o, K); pull(o, K); }, move: move, tick: tick,
    back: function (o, K) { back(o, K); if (!o.side) { foot(K); lastWindow(o, K); } }, mid: mid, front: front, over: over, hud: pageDraw,
    below: function (o, K) { return !!where(o, K) && K.cy() < 90 && (o.hint.at && o.hint.at[1] > K.cy() + 40); },
    again: function (o, K) { o.turn = null; o.scoop = null; o.run = null; o.peek = null; o.lock = -1; o.stand = 0; if (o.side) swap(o, K, 0); },
    state: function (o) { return { side: o.side, turns: o.turns, turn: !!o.turn, at: [o.at.a, o.at.b], f: [+o.f.a.toFixed(2), +o.f.b.toFixed(2)], open: o.open.slice(), cork: o.corkc, lev: Math.round(o.lev), gate: +o.gate.toFixed(2), jet: +o.jet.toFixed(2), sw: +o.sw.toFixed(2), p: o.p, boat: [Math.round(o.boat.x), Math.round(o.boat.y)], raft: Math.round(o.raft.y), mom: o.mom.st, run: o.run ? +o.run.z.toFixed(1) : null, dips: o.run ? o.run.dips : 0, near: o.near, lock: o.lock, hint: o.hint.k }; }
  });
  SEA.glass = { side: function () { return SIDE; }, o: function () { return GL; }, swap: function (to) { swap(GL, KIT, to); }, caps: function () { var R = ROCK[SIDE]; return [R.top[1], R.top[0], R.top[2], 5]; } };
  SEA.place(307, { water: 'turquoise' }, function (scene) {
    var L = { p: 0, w: 4000, y: 0, h: 1, live: function (P) { land(KIT, P); } };
    scene.layers = [L]; scene.tile = tile; scene.floor = { get dry() { return SIDE ? '#3f4b56' : '#9c7c5a'; }, get wet() { return SIDE ? '#3f4b56' : '#9c7c5a'; } }; return scene;
  });
})();
