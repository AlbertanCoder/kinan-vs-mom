/* 12-6 THE TURNING WRECK. Half an old freighter, nine rooms, asleep in a round bowl of the reef. The swell rolls her a quarter turn: floor becomes wall, a door
   becomes a shaft, and the air always goes to the top. A bell and a groan come first; then she turns, really, and carries him with her.
   Everything loose slides to the lowest corner, and it is always on the door. So the way on is a question of which side is down:
     engine room  the crate is on the door; wait for the bell                 cabin    the piano is on the other side of the door
     salon        the wheel on the anchor chain: he turns her himself         galley   a trolley, and a hatch that looks somewhere else every time
     radio room   the big swell: she rolls by herself, and he goes when the door is free
     dining room  the other way round: the door is rusted shut, and now the heavy trunk is his: he rolls her to and fro until it has knocked the door open
     bridge       the red pin, and she is loose: THE SWING. The swell takes her to and fro, he pushes at the great wheel, the way the arrow points, and every push
                  sends her a quarter further: one, two, three, all the way round, and over the top. Then she lies straight at last
   Rooms by letter, as she lies when she is upright:   a b c / d e f / g h i   (g is shut). k: how many quarter turns to the right she lies (she begins with 1).
   The chain lets her go from 1 to 3; without it she comes to 4, which is upright. Everything is one toy, 'wreck-ship'. */
(function () {
  var T = 16, N = 34, C0 = 40, R0 = -25, SEAROW = -33, CX = (C0 + 17) * T, CY = (R0 + 17) * T, BOWL = 22.5;
  var ground = [], c, d, under = function (c) { return Math.sqrt(Math.max(0, BOWL * BOWL - Math.pow(c + 0.5 - C0 - 17, 2))); };
  for (c = 0; c < 116; c++) ground.push((c < 12 ? -35 : c < 25 ? -35 + (c - 11) : -21) * 16);
  /* the round bowl is cut out of the ground, the cliff on the right hangs over it */
  var hole = [], roof = [[80, -41, 115, -21]]; for (c = 34; c < 80; c++) { d = Math.min(13, Math.round(R0 + 17 + under(c)) - 1); hole.push([c, c < 73 ? -21 : Math.round(R0 + 17 - under(c)), c, d]); if (c >= 73) roof.push([c, -41, c, Math.min(-21, Math.round(R0 + 17 - under(c)) - 1)]); }
  KinanLevels.register({
    id: '12-6', world: 12, slot: 7, name: 'THE TURNING WRECK', theme: 306, up: 70, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 3, row: -36 }, goal: { col: 91, row: -42 }, s2checkpoints: [[29, -22], [58, -4]],
    solid: roof, open: hole, tiles: {}, foes: [],
    candles: [[8, -37], [9, -38], [10, -37], [15, -32], [17, -30], [19, -28], [21, -26], [23, -24], [27, -23], [31, -23], [33, -24], [36, -19], [37, -16], [37, -13], [38, -10],
      [75, -14], [76, -11], [76, -5], [75, -2], [50, 11], [53, 12], [60, 12], [63, 11],
      [66, -36], [66, -38], [66, -40], [66, -42], [76, -42], [79, -42], [83, -43], [84, -43], [85, -43]],
    goldenCandle: { col: 57, row: 12 },
    secrets: [{ kind: 'hidden', col: 57, row: 12, prize: 'GOLDEN CANDLE' }, { kind: 'visible', col: 77, row: -8, prize: 'heart+candles' }, { kind: 'skill', col: 61, row: -47, prize: 'heart+candles' }],
    talk: [[4, 'MOM', 'Good morning. My chair slid off the boat. It is down there now. It sank very calmly.']],   /* (the rest is said in its moment: MOMENTS) */
    sea: {
      water: [[12, SEAROW, 115, 14]],
      bubbles: [[30, -21, 260], [37, -1, 300], [76, -1, 280]], grass: [[13, 17, -33, 6], [25, 29, -21, 8], [88, 90, -41, 4]].slice(0, 2),
      fish: [[19, -27, 'yellow', 6, 60], [28, -26, 'striped', 5, 50], [37, -20, 'silver', 9, 70], [37, -5, 'blue', 4, 40], [76, -9, 'orange', 5, 30], [57, 12, 'silver', 6, 90]],
      crab: [[99, -42, 30]],
      folk: [[2, -36, 'mom', {}]],
      hide: [[C0, R0, C0 + N - 1, R0 + N - 1]],
      things: OUTSIDE(),
      toys: [['wreck-ship', { at: [12, 115] }]]
    }
  });
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA; if (!SEA) return;
  var A = SEA.art, H = N * T / 2, STEP = 11 * T, Q = Math.PI / 2, INK = '#1c1428', SURF = SEAROW * T + 4;
  var LET = 'abcdefghi', IX = function (l) { return LET.indexOf(l); }, mid = function (i) { return [(i % 3 - 1) * STEP, (Math.floor(i / 3) - 1) * STEP]; };

  /* ---- THE SHIP: her walls and doors, in her own cells (u to the right, v down, 0..33, as she lies upright) ------------------------------------------------ */
  var DOOR = { gash: [15, 33, 18, 33], hi: [22, 30, 22, 32], if: [23, 22, 25, 22], ef: [22, 12, 22, 14], de: [11, 12, 11, 14], hatch: [0, 15, 0, 18], ad: [5, 11, 7, 11], ab: [11, 1, 11, 3], bc: [22, 1, 22, 3], sky: [23, 0, 29, 0] };
  var LOOSE = { crate: 'h', piano: 'e', trolley: 'd', trunk: 'b' };                     /* one heavy thing in each of these rooms, three cells wide and high */
  var CORNER = { TL: [-1, -1], TR: [1, -1], BR: [1, 1], BL: [-1, 1] };                   /* where it lies: the corner between the two sides that were down last */
  /* where a heavy thing lies, from the middle of its room. The trolley of the galley runs on a rail with a buffer: it never gets as far as the door of the salon */
  var spot = function (o, n, corner) { var q = CORNER[n === 'trunk' && o.jam ? 'TR' : corner]; return n === 'trolley' ? [q[0] < 0 ? -56 : 8, q[1] * 56] : [q[0] * 56, q[1] * 56]; };
  var cut = function (u, v) { var x = Math.min(u, N - 1 - u), y = Math.min(v, N - 1 - v); return x + y; };   /* her four outer corners are cut off, so she can turn */
  function wallAt(u, v, open) {                                                           /* 0 water, 1 wall, -1 outside of her */
    if (cut(u, v) < 3) return -1; if (cut(u, v) < 5) return 1; if (u % 11 && v % 11) return 0;
    for (var n in DOOR) { var q = DOOR[n]; if (u >= q[0] && u <= q[2] && v >= q[1] && v <= q[3]) return open[n] === false ? 1 : 0; } return 1;
  }
  var turnCell = function (k, u, v) { k = k % 4; return k === 1 ? [N - 1 - v, u] : k === 2 ? [N - 1 - u, N - 1 - v] : k === 3 ? [v, N - 1 - u] : [u, v]; };
  function toWorld(o, x, y) { var c = Math.cos(o.ang), s = Math.sin(o.ang); return [CX + x * c - y * s, CY + x * s + y * c]; }
  function toShip(o, x, y) { var c = Math.cos(o.ang), s = Math.sin(o.ang); x -= CX; y -= CY; return [x * c + y * s, -x * s + y * c]; }
  /* the room at a point of the world: its number, or -1 (outside, or in a wall). loose: the nearest one, also from a doorway (but never g, where nobody gets out) */
  function roomAt(o, x, y, loose) { var p = toShip(o, x, y), i = Math.round(p[0] / STEP) + 1, j = Math.round(p[1] / STEP) + 1; if (i < 0 || j < 0 || i > 2 || j > 2 || Math.abs(p[0]) > H || Math.abs(p[1]) > H) return -1; if (i === 0 && j === 2) { if (!loose) return -1; if (p[0] + STEP > -(p[1] - STEP)) i = 1; else j = 1; } var m = mid(j * 3 + i); return loose || Math.abs(p[0] - m[0]) < 82 && Math.abs(p[1] - m[1]) < 82 ? j * 3 + i : -1; }
  /* THE AIR: it stands as deep as the room keeps it: down to the top edge of the highest opening. An opening in the ceiling: all of it goes up and away */
  function airOf(i, k, open) {
    var x0 = (i % 3) * 11 + 1, y0 = Math.floor(i / 3) * 11 + 1, best = 4; k = k % 4; if (LET[i] === 'g') return 0;
    for (var n in DOOR) { if (open[n] === false) continue; var q = DOOR[n], side = null, a = 0, b = 0; if (q[0] === q[2]) { if (q[3] < y0 || q[1] > y0 + 9) continue; side = q[0] === x0 - 1 ? 'L' : q[0] === x0 + 10 ? 'R' : null; a = q[1] - y0; b = q[3] - y0; } else { if (q[2] < x0 || q[0] > x0 + 9) continue; side = q[1] === y0 - 1 ? 'T' : q[1] === y0 + 10 ? 'B' : null; a = q[0] - x0; b = q[2] - x0; }
      if (!side) continue; if (side === 'TLBR'[k]) return 0; if (side === 'BRTL'[k]) continue; best = Math.min(best, k === 0 || k === 1 ? a : 9 - b); }
    return best;
  }
  /* which way she has to roll so that the way on is free (0: it is free). Only in the rooms without a wheel of their own: there the swell does it for him */
  function need(o, l) { var q = o.corner; return l === 'h' ? (q === 'BR' ? 1 : 0) : l === 'f' ? (q === 'TR' || q === 'BR' ? 1 : 0) : l === 'a' ? (q === 'TL' || q === 'BL' ? -1 : 0)  : 0; }
  var need2 = function (o) { return o.corner === 'TR' || o.corner === 'BR'; };   /* the trolley is on the door of the radio room */
  var lev = function (K) { return K.tough.soft ? 0 : K.tough.more ? 2 : 1; };
  var TURN = 118, WARN = 96;

  SEA.toy('wreck-ship', {
    build: function (d, base, K) {
      var o = { t: 0, k: 1, ang: Q, corner: 'BR', turn: null, warn: 0, warnDir: 1, wait: 0, idle: 0, open: { hatch: false, sky: false, bc: false }, cells: {}, face: 1, room: -1, inside: false, freed: 0, done: 0, hatchA: 0, tight: 0, spin: 0, spinV: 0, shake: 0, hud: 0, fishY: 0, chair: null, zoe: 19 * T, been: {}, rolls: 0, swing: 0, swingV: 0, wheels: [{ l: 'e' }, { l: 'd' }, { l: 'b' }], knock: 0, jam: false, words: [], mute: 0, last: '', helm: { a: 0, v: 0 }, sw: null, pin: {}, bolt: {}, candles: [], pk: [], geyser: 0, off: 0 };
      [['h', [[-50, -50], [-20, -50], [0, 10], [40, -10], [-50, 20]]], ['i', [[0, 0], [30, 30], [-30, 30], [30, -30]]], ['f', [[0, -20], [20, 0], [0, 20], [-20, 0], [55, 0]]], ['e', [[-60, 0], [60, 0], [0, -60], [44, 20], [-44, 20]]], ['d', [[-20, 60], [0, 60], [20, 60], [60, 0], [0, -56]]], ['a', [[-40, 0], [-20, 30], [20, 30], [40, 0], [0, -30]]], ['b', [[-40, 40], [-20, 50], [0, 54], [20, 50], [40, 40], [0, -20]]], ['c', [[-50, 0], [-30, 0], [-10, 0], [-30, 30]]]].forEach(function (q) { var m = mid(IX(q[0])); q[1].forEach(function (p) { o.candles.push({ x: m[0] + p[0], y: m[1] + p[1], got: 0 }); }); });
      this.settle(o, K); return o;
    },
    /* she lies still: the blocks, the air, and where the heavy things are */
    settle: function (o, K) {
      var S = K.S, u, v, w, p, n; o.ang = o.k * Q;
      for (u = 0; u < N; u++) for (v = 0; v < N; v++) { w = wallAt(u, v, o.open) === 1; p = turnCell(o.k, u, v); set(p[0], p[1], w ? 1 : 0); }
      for (n in LOOSE) { var m = mid(IX(LOOSE[n])), q = spot(o, n, o.corner), x = m[0] + q[0] + H, y = m[1] + q[1] + H, cu = Math.floor((x - 24) / T), cv = Math.floor((y - 24) / T); for (u = cu; u < cu + 3; u++) for (v = cv; v < cv + 3; v++) { p = turnCell(o.k, u, v); set(p[0], p[1], 1); } }
      function set(c, r, t) { var id = r * N + c; if (o.cells[id] === t) return; o.cells[id] = t; K.set(C0 + c, R0 + r, t); }
      S.pockets = S.pockets.filter(function (q) { return o.pk.indexOf(q) < 0; }); o.pk = [];
      for (n = 0; n < 9; n++) { var air = airOf(n, o.k, o.open); if (!(air > 0)) continue; var a = toWorld(o, mid(n)[0], mid(n)[1]), k = { x0: Math.round(a[0]) - 80, x1: Math.round(a[0]) + 80, y0: Math.round(a[1]) - 80, y1: Math.round(a[1]) - 80 + air * T - 4, ship: true }; o.pk.push(k); } AIRS(o, K);
    },
    pre: function (o, K) { o.py = K.cy(); },
    /* while she turns she carries him: round with her, and gently to the middle of the room, where nothing falls on anybody */
    move: function (o, K, left, right) {
      var P = K.P, q = K.q; if (o.geyser > 0 && RISE(o, K, left, right)) return true;
      if (!o.turn || !o.turn.who) return false; var t = o.turn, f = Math.min(1, (t.t - (t.w0 || 0)) / (t.n * 0.6)), e = f * f * (3 - 2 * f), w = toWorld(o, t.x0 + (t.x1 - t.x0) * e, t.y0 + (t.y1 - t.y0) * e);
      P.x = w[0] - P.w / 2; P.y = w[1] - P.h / 2; P.vx = P.vy = 0; q.vx = q.vy = q.cx = q.cy = 0; q.dash = 0; q.lean *= 0.9; P.onGround = false; K.air(true); return true;
    },
    tick: function (o, K) { TICK(o, K, this); },
    cam: function (o, K) {
      var y = K.cy(), m; if (o.geyser > 12 && y < (R0 + 10) * T && !K.P.onGround && (Math.abs(K.cx() - GX) < GW + 10 || o.off > 0)) return y - K.H * 0.46 + K.clamp(K.P.vy, -7, 3) * 8;   /* up on the bubbles: he sees where he goes */
      if (o.turn) return o.turn.who ? y + (y - (o.py || y)) * 8 - K.H * 0.5 - 6 : null; if (!o.inside) return null; if (o.room < 0) return y - K.H * 0.5 - 4;
      m = toWorld(o, mid(o.room)[0], mid(o.room)[1])[1]; return m - K.H * 0.5 - 6 + (o.sw ? K.clamp(o.helm.y - m, -34, 34) * 0.8 : K.clamp(y - m, -60, 60) * 0.22) - (o.done > 10 ? 52 : 0);   /* (the swing: the great wheel stays in the picture. The big hatch opens: look up) */
    },
    back: function (o, K) { VISTA(o, K); if (K.seen(CX - H - 60, 2 * H + 120)) INSIDE(o, K); },
    mid: function (o, K) { UNDER(o, K); FOSSILS(o, K); GARDEN(o, K); if (K.seen(CX - H - 60, 2 * H + 120)) WALLS(o, K); if (o.geyser > 0) GEYSER(o, K); BOAT(o, K); CHAIR(o, K); },
    front: function (o, K) { if (K.seen(CX - H - 60, 2 * H + 120)) { SLOSH(o, K); HULL(o, K); } },
    over: function (o, K) { OVER(o, K); ASK(o, K); },
    hud: function (o, K) { PLAN(o, K); },
    again: function (o, K) { if (o.turn) { o.k = (o.turn.to + 8) % 4; o.corner = o.turn.corner; o.turn = null; this.settle(o, K); } if (o.freed && !o.done) { o.freed = 0; o.sw = null; o.jam = false; if (o.k === 0) { o.k = 1; o.corner = 'BR'; } this.settle(o, K); } o.warn = 0; o.wait = 0; },
    state: function (o) {
      var W = function (x, y) { var p = toWorld({ ang: o.k * Q }, x, y); return [+(p[0] / T - 0.5).toFixed(1), +(p[1] / T - 0.5).toFixed(1)]; }, at = {}, n; for (n in DOOR) at[n] = W((DOOR[n][0] + DOOR[n][2] + 1) * 8 - H, (DOOR[n][1] + DOOR[n][3] + 1) * 8 - H); for (n = 0; n < 9; n++) at[LET[n]] = W(mid(n)[0], mid(n)[1]); at.pin = W(PIN[0], PIN[1]); at.bolt = W(BOLT[0], BOLT[1]); at.helm = W(HELM[0], HELM[1]);
      return { k: o.k, corner: o.corner, turning: !!o.turn, warn: o.warn, room: o.room >= 0 ? LET[o.room] : '', inside: o.inside, way: !o.inside && !o.rolls && !o.done && o.look > 420, need: o.room >= 0 ? need(o, LET[o.room]) : 0, rolls: o.rolls, freed: o.freed, done: o.done, push: o.sw ? { dir: o.sw.dir, n: o.sw.n, len: o.sw.len, ask: o.sw.ask } : null, knock: o.knock, bc: o.open.bc !== false, hatch: o.open.hatch !== false, sky: o.open.sky !== false, geyser: o.geyser, at: at, air: LET.split('').map(function (l, i) { return airOf(i, o.k, o.open); }).join('') };
    }
  });
  /* the lowest corner when she has turned out of quarter p into quarter q */
  var LOW = function (p, q) { p = (p + 16) % 4; q = (q + 16) % 4; var lo = Math.min(p, q); return lo === 0 && Math.max(p, q) === 3 ? 'BL' : ['BR', 'TR', 'TL'][lo]; };
  var PIN = [STEP - 14, -STEP - 46], BOLT = [-STEP - 62, 8], HELM = [STEP - 24, -STEP + 34];

  /* the air in her rooms counts (and is seen) only from inside */
  function AIRS(o, K) { var S = K.S, on = o.inside || o.face < 0.5; S.pockets = S.pockets.filter(function (q) { return !q.ship; }); if (on && !o.turn) S.pockets = S.pockets.concat(o.pk); o.airOn = on; }

  /* ---- WHAT HAPPENS ------------------------------------------------------------------------------------------------------------------------------------------- */
  function roll(o, K, dir, half, far) {
    if (o.turn) return false; var by = far || (half && o.k + dir * 2 >= 1 && o.k + dir * 2 <= 3 ? 2 : 1), to = o.k + dir * by; if (!o.freed && (to < 1 || to > 3)) { CLONK(o, K, dir); return false; }
    var P = K.P, a = o.k % 4, b = (to + 16) % 4, who = o.inside, p = toShip(o, K.cx(), K.cy()), r = o.sw ? 2 : roomAt(o, K.cx(), K.cy(), true), m = r >= 0 ? mid(r) : [0, 0];
    o.turn = { t: 0, u: 0, n: by > 4 ? by * 60 : [0, TURN, far ? 156 : r === 1 ? 160 : 186, 200, 250][by], room: r, by: by, each: by > 2 || by === 2 && !!far, s0: by > 1 ? 0.56 : 0.36, s1: by > 1 ? 0.82 : 0.72, dir: dir, from: o.k, to: to, was: o.corner, corner: LOW(to - dir, to), who: who, x0: p[0], y0: p[1], x1: m[0] + K.clamp(p[0] - m[0], -20, 20), y1: m[1] + K.clamp(p[1] - m[1], -20, 20), airs: LET.split('').map(function (l, i) { return [airOf(i, a, o.open), airOf(i, b, o.open)]; }) };
    o.rolls++; o.warn = 0; o.wait = 0; o.idle = 0; K.S.pockets = K.S.pockets.filter(function (q) { return o.pk.indexOf(q) < 0; }); o.pk = []; if (K.q.ride) K.q.ride = null;
    K.tone(74, 1.6, { type: 'sawtooth', vol: 0.05, slide: 42 }); K.tone(111, 1.5, { type: 'sawtooth', vol: 0.03, slide: 58, at: 0.15 }); K.noise(1.7, { filter: 'lowpass', freq: 380, vol: 0.12 }); K.haptic(24); if (who) K.snd.ride(); return true;
  }
  /* the trunk of the dining room has crossed the whole room and hits the rusted door of the bridge. The first time it is dented, the second time it is open */
  function KNOCK(o, K, toy) {
    var p = toWorld(o, 88, -232), i; if (o.open.bc !== false) return; o.knock++; o.shake = 22; K.haptic(40); [98, 147, 233].forEach(function (f, j) { K.tone(f, 1.1, { type: 'triangle', vol: 0.09, at: j * 0.02 }); }); K.noise(0.5, { filter: 'lowpass', freq: 700, vol: 0.2 }); for (i = 0; i < 16; i++) K.part(p[0] + (i % 7 - 3) * 6, p[1], { vx: (i % 5 - 2) * 0.7, vy: -0.6 - (i % 4) * 0.5, g: 0.05, life: 40, size: 2, color: i % 2 ? '#c8703a' : '#8a4a2a' });
    if (o.knock < 2) { K.pop(p[0] - 14, p[1] - 40, 'BOOM!', 60, '#ffb06a'); SAY(o, 'b', 3.2, 4, function () { K.say('ZOE', 'Somebody is at the door! Once more!', 2.2); }); return; }
    o.open.bc = true; o.crash = 1; K.pop(p[0] - 18, p[1] - 40, 'CRASH!', 70, '#ffe08a'); K.candles(5, p[0], p[1] - 50); SAY(o, 'b', 2.8, 4, function () { K.say('KINAN', 'I think it is open.', 2); });
  }
  /* never in a wall: if one of her blocks is where he is when she lies still, he is put into the middle of the room, or (outside) beside her */
  function SAFE(o, K) {
    var P = K.P, hit = [[0, 0], [P.w, 0], [0, P.h], [P.w, P.h], [P.w / 2, P.h / 2]].some(function (q) { var c = Math.floor((P.x + q[0]) / T) - C0, r = Math.floor((P.y + q[1]) / T) - R0; return c >= 0 && r >= 0 && c < N && r < N && o.cells[r * N + c] === 1; }); if (!hit) return;
    var p = toShip(o, K.cx(), K.cy()), w; if (Math.abs(p[0]) < H - 16 && Math.abs(p[1]) < H - 16) { w = mid(roomAt(o, K.cx(), K.cy(), true)); w = toWorld(o, w[0], w[1]); } else { w = Math.abs(p[0]) > Math.abs(p[1]) ? toWorld(o, (p[0] < 0 ? -1 : 1) * (H + 20), K.clamp(p[1], -100, 100)) : toWorld(o, K.clamp(p[0], -100, 100), (p[1] < 0 ? -1 : 1) * (H + 20)); } P.x = w[0] - P.w / 2; P.y = w[1] - P.h / 2; P.vx = P.vy = 0;
  }
  function CLONK(o, K, dir) { o.tight = 40; o.tightD = dir; o.shake = 10; K.tone(120, 0.18, { type: 'square', vol: 0.09, slide: 90 }); K.tone(620, 0.12, { type: 'triangle', vol: 0.06, slide: 420 }); K.haptic(16); var w = toWorld(o, mid(o.room < 0 ? 4 : o.room)[0], mid(o.room < 0 ? 4 : o.room)[1]); K.pop(w[0] - 14, w[1] - 30, 'CLONK', 44, '#ffd27a'); if (K.once('wreck-tight')) SAY(o, '', 4.6, 3, function () { K.now('ZOE', 'The chain is tight that way. She only turns the other way.', 2.4); }); }
  function ring(o, K, dir, half) { o.warn = WARN; o.warnDir = dir; o.warnHalf = !!half; if (half) K.snd.bell(294); K.snd.bell(392); K.tone(66, 1.2, { type: 'sawtooth', vol: 0.035, slide: 54 }); }
  /* ---- WHAT IS SAID: one at a time. A line of a room is only said in that room, and none is said later than it may wait (seconds) ------------------------------ */
  function SAY(o, room, secs, wait, f) { o.words.push({ room: room, n: secs, until: o.t + wait * 60, f: f }); }
  function WORDS(o, K, l) {
    if (l) o.last = l; if (o.mute > 0) { o.mute--; return; } while (o.words.length) { var w = o.words.shift(); if (w.until < o.t || w.room && w.room !== o.last) continue; w.f(); o.mute = Math.round(w.n * 60) + 12; return; }
    if (o.inside || o.rolls) return; var c = K.cx() / T, r = K.cy() / T; for (var i = 0; i < BEACH.length; i++) if (c > BEACH[i][0] && r > (BEACH[i][3] || -99) && !o.been['say' + i]) { o.been['say' + i] = 1; BEACH[i][2](K); o.mute = BEACH[i][1] * 60; return; }
  }
  /* on the way down: from which column on, how long, the words. The bell comes first: that one he has to know */
  var BEACH = [
    [33, 5.6, function (K) { K.say('KINAN', 'The lights are on!', 1.8); K.say('ZOE', 'I changed the batteries. I like to read down there.', 2.6); }, -15],
    [24, 6.2, function (K) { K.now('ZOE', 'A bell rings before she rolls. Then let go of everything. She takes you with her.'); }],
    [6, 10.4, function (K) { K.say('KINAN', 'Good morning, Zoe! What is down there?'); K.say('ZOE', 'Good morning. Half a ship. The good half. She is empty and clean, and she never lies still.'); }],
    [12, 7.8, function (K) { K.say('ZOE', 'The swell rolls her over, a quarter turn at a time. Then the floor is a wall, and the wall is the ceiling.'); }],
    [14, 8.6, function (K) { K.say('KINAN', 'And where is the air?'); K.say('ZOE', 'On top. Always on top. You can turn a ship round. You cannot turn air round.'); }]
  ];
  function enter(o, K, l) {
    if (l === 'h') { o.words = []; o.mute = 0; SAY(o, 'h', 5.3, 4, function () { K.now('ZOE', 'That crate is on the door. Wait. A bell rings, and she rolls over. She takes you with her.', 3.4); }); }
    if (l === 'i') { SAY(o, 'i', 6.4, 5, function () { K.say('KINAN', 'Everything in here is upside down.', 2); K.say('ZOE', 'No. YOU are the right way up. It happens.', 2.4); }); SAY(o, '', 6.8, 14, function () { K.say('ZOE', 'I drew you a plan. The red dot is you. The star is the bridge: that is where we want to go.', 3); }); }
    if (l === 'f') SAY(o, 'f', 8.2, 9, function () { K.say('KINAN', 'There is a piano on the other side. It is on the door.', 2.2); K.say('ZOE', 'It is a piano. It goes where it likes. Downstairs.', 2.6); });
    if (l === 'e') { SAY(o, 'e', 9, 9, function () { K.say('KINAN', 'Good morning, grouper.', 1.8); K.say('GROUPER', '...', 1.6); K.say('ZOE', 'He has not moved since I was six. The ship goes round him.', 2.6); }); SAY(o, 'e', 3, 14, function () { K.say('MOM', 'Is that fish sitting in my CHAIR?', 2.2); }); }
    if (l === 'd') SAY(o, 'd', 6.4, 8, function () { K.say('ZOE', 'The galley. That hatch is the best window on the ship. It looks somewhere else every time.', 3); });
    if (l === 'a') SAY(o, 'a', 6.8, 6, function () { K.now('ZOE', 'Uh-oh, two bells. That is the big swell: half round at once, to and fro. Go when the door is free!', 3.2); });
    if (l === 'b') SAY(o, 'b', 6.2, 8, function () { K.say('ZOE', 'The bridge door is rusted shut. I have knocked for years. Let the trunk knock.', 3); });
    if (l === 'c') SAY(o, 'c', 8.6, 8, function () { K.say('KINAN', 'The bridge! And a big red pin.', 2); K.say('ZOE', 'It holds the anchor chain. Without it she can turn all the way round. Kick it.', 3); });
  }
  function TICK(o, K, toy) {
    var P = K.P, cx = K.cx(), cy = K.cy(), L = lev(K), i, p; o.t++;
    /* turning. (If he swims in just while she turns, she takes him along from there) */
    if (o.turn && !o.turn.who) { p = toShip(o, cx, cy); if (Math.abs(p[0]) < H - 12 && Math.abs(p[1]) < H - 12 && cut(Math.floor((p[0] + H) / T), Math.floor((p[1] + H) / T)) > 4) { i = mid(roomAt(o, cx, cy, true)); o.turn.who = o.inside = true; o.turn.w0 = o.turn.t; o.turn.x0 = p[0]; o.turn.y0 = p[1]; o.turn.x1 = i[0]; o.turn.y1 = i[1]; } }
    if (o.turn) {
      var t = o.turn, f = Math.min(1, ++t.t / (t.n * 0.8)), e = f * f * (3 - 2 * f), g = K.clamp((t.t / t.n - 0.8) / 0.2, 0, 1); o.ang = (t.from + t.dir * (e * t.by + (g > 0 ? Math.sin(g * 6.283) * 0.022 * (1 - g) : 0))) * Q; o.shake = Math.max(o.shake, 2);
      if (t.each) SOMERSAULT(o, K, t, e * t.by);
      if (!t.each && t.t === Math.round(t.n * (t.s0 - 0.02)) && t.corner !== t.was) SLIDE(o, K); if (t.t === Math.round(t.n * t.s1)) { if (!t.each && t.corner !== t.was) THUD(o, K); K.noise(0.3, { filter: 'lowpass', freq: 240, vol: 0.18 }); K.tone(52, 0.4, { type: 'sine', vol: 0.12, slide: 38 }); K.haptic(30); o.shake = 14; o.swingV += t.dir * 0.05; if (t.room === 1 && t.who && t.was === 'TL' && t.corner === 'TR' && !o.freed) KNOCK(o, K, toy); }
      if (t.t % 3 === 0) { p = toWorld(o, (K.hash(o.t, 3) % 480) - 240, (K.hash(o.t, 7) % 480) - 240); if (K.seen(p[0], 10)) K.bubble(p[0], p[1], K.hash(o.t, 2) % 4 ? 1 : 2, 0, -0.8); }
      if (t.t >= t.n) { o.k = (t.to + 16) % 4; o.corner = t.corner; o.turn = null; toy.settle(o, K); SAFE(o, K); K.air(); K.q.last = { x: P.x, y: P.y }; after(o, K, t); }
    }
    if (o.done === 60) o.zoe = 40 * T; o.zoe += ((o.done >= 60 ? 56 * T : 18.5 * T) - o.zoe) * 0.02;   /* Zoe rows over to where he will come up */
    if (o.shake > 0) o.shake--; if (o.tight > 0) o.tight--;
    /* where he is */
    if (!o.turn) { o.room = roomAt(o, cx, cy); p = toShip(o, cx, cy); o.inside = Math.abs(p[0]) < H - 6 && Math.abs(p[1]) < H - 6 && (H - Math.abs(p[0])) + (H - Math.abs(p[1])) > 60; if (o.inside && K.t % 8 === 0 && o.room >= 0) K.q.last = { x: P.x, y: P.y }; }
    o.face += ((o.inside || o.turn && o.turn.who ? 0 : 1) - o.face) * 0.09; if (!o.turn && o.airOn !== (o.inside || o.face < 0.5)) AIRS(o, K); o.hud += ((o.inside && !o.done ? 1 : 0) - o.hud) * 0.08; var l = o.room >= 0 ? LET[o.room] : '';
    if (cx > 3.6 * T && K.once('wreck-hi')) o.mute = 400;   /* (Mom's good morning is in the level's own talk) */
    if (l === 'b' && !o.turn && !o.knock && o.t - o.been.b > 560 && K.once('wreck-knock')) SAY(o, 'b', 5.4, 4, function () { K.now('ZOE', 'Kick the wheel. What is loose goes along, and that trunk is heavy.', 2.8); });
    if (l && !o.been[l] && !o.turn) { o.been[l] = o.t; enter(o, K, l); }
    /* the swell: it rolls her when he has looked round and cannot go on. In the radio room it is the big swell: half round at once, to and fro,
       and he goes while the door is free (how long that is depends on how hard he wants it) */
    var n = l && !o.freed ? need(o, l) : 0, big = l === 'a' && !o.freed; if (!o.turn && !(o.warn > 0) && l && !K.q.ride && !P.dead) {
      if (n) { if (++o.wait > (l === 'h' ? (o.rolls ? 90 : 230) : l === 'f' && !o.fSaid ? 150 : big && o.t - (o.been[l] || 0) < 300 ? 130 : 70)) { if (l === 'f') o.fSaid = true; ring(o, K, n, big); } }
      else if (big && ++o.idle > [760, 340, 230][L]) { o.idle = 0; ring(o, K, o.k >= 3 ? -1 : 1, true); } }
    if (o.warn > 0) { if (--o.warn === 64 || o.warn === 32) K.snd.bell(392); if (o.warn % 12 === 0) o.shake = Math.max(o.shake, 2); o.swingV += Math.sin(o.warn / 5) * 0.006; if (o.warn === 0) roll(o, K, o.warnDir, o.warnHalf); }
    /* the lamps hang down, whatever she does */
    o.swingV += -o.swing * 0.012 + (o.turn ? o.turn.dir * 0.0022 : 0); o.swingV *= 0.975; o.swing += o.swingV;
    /* the wheels on the anchor chain */
    o.spinV *= 0.95; o.spin += o.spinV; if (!o.turn && o.inside) o.wheels.forEach(function (q) { var m = mid(IX(q.l)), w = toWorld(o, m[0], m[1]); q.x = w[0]; q.y = w[1]; if (l !== q.l || o.freed || o.warn > 0 || !K.kicked(q, 60, 70)) return; var dx = K.q.dash > 0 && Math.abs(K.q.dx) > 0.3 ? K.q.dx : (w[0] - cx) || P.face, dir = dx < 0 ? -1 : 1; o.spinV = dir * 0.3; o.kicks = (o.kicks || 0) + 1; for (var j = 0; j < 5; j++) K.tone(240 + j * 26, 0.04, { type: 'square', vol: 0.05, at: j * 0.05 }); K.sparks(w[0], w[1], 8, ['#ffe08a', '#ffffff']); roll(o, K, dir, l === 'b'); });
    if (l === 'e' && o.t - o.been.e > 420 && !o.kicks && K.once('wreck-wheel')) SAY(o, 'e', 7, 4, function () { K.now('ZOE', 'That wheel pulls the anchor chain. Kick it left, she rolls left. Kick it right, she rolls right.', 3.4); });
    if (l === 'e' && o.k === 2 && o.corner === 'TL' && o.kicks === 1 && !o.turn && K.once('wreck-more')) SAY(o, 'e', 3.8, 4, function () { K.say('ZOE', 'Once more! A piano has to think about it first.', 2.2); });
    if (l === 'd' && need2(o) && o.t - o.been.d > 460 && !o.turn && K.once('wreck-trolley')) SAY(o, 'd', 5, 4, function () { K.say('ZOE', 'The trolley is parked on your door. Same trick, other way round.', 2.8); });
    if (l === 'e' && !o.turn && !o.kicks && o.t - o.been.e === 60) K.toast(K.key('<b>KICK</b> the wheel: ◀ or ▶', '◀ or ▶ + <b>X</b>: kick the wheel'), 3600);
    /* the hatch in the galley: bolted from inside */
    p = toWorld(o, BOLT[0], BOLT[1]); o.bolt.x = p[0]; o.bolt.y = p[1]; if (o.open.hatch === false && l === 'd' && !o.turn && (K.kicked(o.bolt, 56, 56) || o.k === 1 && P.vy < -0.6 && Math.abs(p[0] - cx) < 26 && cy - p[1] < 32 && cy > p[1])) { o.open.hatch = true; toy.settle(o, K); K.snd.bonk(); K.noise(0.3, { filter: 'bandpass', freq: 900, vol: 0.12 }); K.pop(p[0] - 12, p[1] - 20, 'PLOP!', 50, '#eafffb'); for (i = 0; i < 14; i++) K.bubble(p[0] + (i % 5 - 2) * 4, p[1] + (i % 7 - 3) * 5, 1 + i % 2, 0, -0.5); if (o.k === 1) SAY(o, 'd', 4.4, 3, function () { K.say('ZOE', 'There goes the kitchen air. Never mind. It grows back.', 2.4); }); }
    if (o.open.hatch !== false && l === 'd' && !o.turn && o.k === 3 && K.once('wreck-under')) SAY(o, 'd', 4.8, 5, function () { K.say('KINAN', 'Now it looks under the ship. Nobody ever looks under the ship.', 2.6); });
    if (o.open.hatch !== false && l === 'd' && !o.turn && o.k === 2 && K.once('wreck-side')) SAY(o, 'd', 3, 3, function () { K.say('ZOE', 'See? A moment ago that was the sky.', 2.2); });
    /* the pin */
    p = toWorld(o, PIN[0], PIN[1]); o.pin.x = p[0]; o.pin.y = p[1]; if (l === 'c' && !o.freed && !o.turn && K.kicked(o.pin, 54, 54)) { o.freed = 1; o.warn = 0; o.words = []; o.mute = Math.min(o.mute, 30); K.sparks(p[0], p[1], 16, ['#ff7a6a', '#ffe08a', '#ffffff']); for (i = 0; i < 16; i++) K.tone(900 - i * 34, 0.05, { type: 'square', vol: 0.045, at: i * 0.055 }); K.pop(p[0] - 16, p[1] - 22, 'CLING!', 50, '#ffe08a'); SAY(o, '', 4.2, 1, function () { K.say('ZOE', 'Hold on to something! No. Do not hold on to anything.', 2.6); }); }
    if (o.freed && !o.done && !o.turn) SWING(o, K); HELMS(o, K, l);
    if (o.done) OPEN(o, K, toy); WORDS(o, K, l);
    /* candles that turn with the ship */
    if (!P.dead && (o.inside || o.turn)) o.candles.forEach(function (q) { if (q.got) { if (q.got < 20) q.got++; return; } var w = toWorld(o, q.x, q.y); if (Math.abs(w[0] - cx) < 12 && Math.abs(w[1] - cy) < 16) { q.got = 1; K.candles(1, w[0], w[1] + 8); } });
    /* a leaking pipe and a kettle: big bubbles, where a room has no air of its own */
    if (!o.turn && o.inside && o.t % 230 === 0) [['i', 40, 40], ['d', 46, 30], ['a', -10, 0]].forEach(function (q) { if (q[0] !== l || airOf(IX(q[0]), o.k, o.open) > 0) return; var m = mid(IX(q[0])), w = toWorld(o, m[0] + q[1], m[1] + q[2]); K.bigBubble(w[0], w[1]); K.snd.bub(); });
  }
  function after(o, K, t) {
    if (!o.inside && !t.who) return; for (var i = 0; i < 12; i++) K.bubble(K.cx() + (i % 6 - 3) * 6, K.cy() + (i % 5 - 2) * 6, 1, 0, -0.6);
    if (o.rolls === 1) { o.words = []; SAY(o, 'h', 3.2, 3, function () { K.say('KINAN', 'The floor was over THERE a moment ago.', 2.2); }); SAY(o, 'h', 5.8, 8, function () { K.say('ZOE', 'Now it is a wall. And the air is on top again. Always on top! Swim on, the crate is off the door.', 3.4); }); }
    if (o.rolls === 2 && o.room === 5) SAY(o, 'f', 4, 4, function () { K.say('KINAN', 'Even the piano plays when it falls. It plays badly.', 2.4); });
    if (o.room === 1 && o.k === 3 && K.once('wreck-dad')) SAY(o, 'b', 4.4, 5, function () { K.say('KINAN', 'That trunk goes to and fro like Dad in front of the fridge.', 2.6); });
    if (t.top) { o.done = 1; o.sw = null; }
  }
  /* ---- THE SWING. The pin is out and she is loose. The swell takes her a quarter over and rings before she comes back; who has kicked the great wheel the way she
     goes by then sends her a quarter further than the last time: 1, 2, 3, 4 (once right round), and with the last push over the top, until she lies straight.
     A push sends her off at once, nobody waits for the bell. No push: she comes back just as far. Twice no push: the swell is kind and helps */
  function SWING(o, K) {
    var w = o.sw, L = lev(K); o.freed++;
    if (!w) { if (o.freed < 90 && o.freed % 9 === 0) o.shake = 3; if (o.freed === 60) K.snd.bell(294); if (o.freed > 84) { o.sw = { dir: o.k > 2 ? -1 : 1, n: 0, len: 1, ask: 0, all: 0, miss: 0 }; if (o.corner === 'TL') { o.jam = true; } roll(o, K, o.sw.dir, false, 1); o.turn.jam = o.jam; o.jam = true; o.sw.dir *= -1; } return; }
    if (!w.ask) { w.ask = w.all = w.n ? [200, 140, 96][L] : [420, 330, 240][L]; w.hit = 0; o.warnDir = w.dir; K.snd.bell(392); if (!w.told) { w.told = 1; SAY(o, '', 5.8, 5, function () { K.now('ZOE', 'She swings! Kick the wheel the way the arrow points, and she swings further.', 3.2); }); K.toast(K.key('<b>KICK</b> the wheel the way the arrow points', '◀ or ▶ + <b>X</b>: kick the wheel the way the arrow points'), 2800); } return; }
    if (w.hit) { if (++w.hit > 12) GO(o, K, w); return; }
    if (--w.ask === 64 || w.ask === 32) K.snd.bell(392); if (w.ask % 12 === 0) o.shake = Math.max(o.shake, 2); if (w.ask < 1) { w.ask = 0; if (++w.miss > 1) PUSHED(o, K, w); GO(o, K, w); }
  }
  function PUSHED(o, K, w) { w.n++; w.miss = 0; w.len++; K.candles(3, o.helm.x, o.helm.y - 10); [0, 4, 7].forEach(function (q, i) { K.tone(262 * Math.pow(2, (w.n * 2 + q) / 12), 0.5, { type: 'triangle', vol: 0.07, at: i * 0.05 }); }); K.haptic(20); }
  function GO(o, K, w) {
    var by = Math.min(4, w.len), top = w.n > 3; if (top) { by = 5; while ((o.k + w.dir * by + 16) % 4) by++; }
    if (w.hit) K.pop(K.cx() - 26, K.cy() - 34, ['', 'FURTHER!', 'FURTHER!!', 'ALL THE WAY ROUND!', 'OVER THE TOP!'][Math.min(4, w.n)], 80, '#ffe08a'); w.ask = 0; w.hit = 0; roll(o, K, w.dir, false, by); o.turn.top = top; w.dir *= -1; if (w.n === 3 && K.once('wreck-round')) SAY(o, '', 3.3, 3, function () { K.say('MOM', 'Is it only me, or is the sea going round?', 2.4); });
  }
  /* the great wheel of the bridge. While the chain holds, it only creaks */
  function HELMS(o, K, l) {
    var h = o.helm, w = o.sw, p = toWorld(o, HELM[0], HELM[1]); h.x = p[0]; h.y = p[1]; h.v *= 0.96; h.a += h.v; if (h.no > 0) h.no--; if (l !== 'c' || o.turn || o.done || !K.kicked(h, 62, 68)) return;
    var dx = K.q.dash > 0 && Math.abs(K.q.dx) > 0.3 ? K.q.dx : (p[0] - K.cx()) || K.P.face, dir = dx < 0 ? -1 : 1; for (var j = 0; j < 5; j++) K.tone(200 + j * 24, 0.04, { type: 'square', vol: 0.045, at: j * 0.05 }); K.sparks(p[0], p[1], 8, ['#ffe08a', '#ffffff']);
    if (!w || !w.ask || w.hit) { h.v = dir * 0.05; return; } if (dir !== w.dir) { h.v = dir * 0.05; h.no = 40; K.tone(150, 0.2, { type: 'square', vol: 0.06, slide: 100 }); return; } h.v = dir * 0.42; w.hit = 1; PUSHED(o, K, w);
  }
  /* more than one quarter at a time: everything loose goes round with her, thud, thud, thud */
  function SOMERSAULT(o, K, t, u) {
    var i = Math.floor(u + 0.15), was = Math.floor(t.u + 0.15); t.u = Math.min(u, t.by - 0.001); if (i === was || i >= t.by) return; THUD(o, K); o.shake = 9; K.haptic(14); if (o.sw) [0, 7, 12].forEach(function (q, j) { K.tone(196 * Math.pow(2, ([0, 2, 4, 5, 7, 9, 11, 12, 14][Math.min(8, o.sw.n + i)] + q) / 12), 0.5, { type: 'triangle', vol: 0.05, at: j * 0.06 }); });
    if (t.top && i === 1) { K.pop(K.cx() - 22, K.cy() - 26, 'WHEEEE!', 90, '#ffffff'); K.snd.ride(); } if (t.top && i === 2) SAY(o, '', 3.4, 3, function () { K.say('ZOE', 'She has wanted to do that for forty years!', 2.6); });
  }
  function SLIDE(o, K) { if (o.room === 4 || o.room === 5) for (var i = 0; i < 16; i++) K.tone(262 * Math.pow(2, i * 2 / 12), 0.09, { type: 'triangle', vol: 0.055, at: i * 0.035 }); else for (i = 0; i < 8; i++) K.tone(200 + (i * 83) % 120, 0.05, { type: 'square', vol: 0.028, at: i * 0.07 }); }
  function THUD(o, K) { if (o.room === 4 || o.room === 5) [131, 139, 185, 196, 277].forEach(function (f) { K.tone(f, 0.9, { type: 'triangle', vol: 0.05 }); }); else K.tone(90, 0.2, { type: 'square', vol: 0.09, slide: 50 }); }
  /* she lies straight. The big hatch opens, and the whole blue sky falls in */
  function OPEN(o, K, toy) {
    var d = ++o.done, i; if (d === 10) SAY(o, '', 2.4, 5, function () { K.say('GROUPER', 'Again.', 1.6); }); if (d === 20) SAY(o, '', 5.8, 7, function () { K.say('ZOE', 'And now she lies straight. For the first time since my grandmother was eleven!', 3); }); if (d === 70) { K.tone(130, 0.5, { type: 'square', vol: 0.06, slide: 90 }); K.noise(0.6, { filter: 'lowpass', freq: 600, vol: 0.12 }); } if (d > 70 && d <= 130) o.hatchA = (d - 70) / 60;
    if (d === 131) { o.open.sky = true; toy.settle(o, K); [262, 330, 392, 523, 659, 784].forEach(function (f, j) { K.tone(f, 1.2, { type: 'sine', vol: 0.07, at: j * 0.07 }); }); K.haptic(30); } if (d === 150) SAY(o, '', 2.4, 5, function () { K.say('KINAN', 'Good morning... sky.', 2.2); });
    if (d > 131 && d < 340 && d % 2 === 0) { i = K.hash(d, 5); K.bubble((C0 + 23) * T + i % 112, (R0 + 9) * T - (i >> 7) % 120, 1 + i % 2, 0, -1.2); }
    if (d === 210) { o.geyser = 1; K.noise(1.4, { filter: 'bandpass', freq: 900, vol: 0.14 }); K.toast('Up! Into the bubbles!', 2200); }
    if (o.geyser > 0) { o.geyser++; if (o.geyser === 70) { o.chair = { x: GX, y: TOP, vx: 1.62, vy: -5.4, a: 0, st: 0, t: 0 }; K.snd.boing(); } }
    if (K.P.onGround && K.cx() > 74 * T && K.cy() < -41 * T && K.once('wreck-path')) SAY(o, '', 6, 9, function () { K.say('KINAN', 'Mom! How did you get up here?', 2); K.say('MOM', 'I took the path. There is a path, Kinan.', 2.6); });
    var c = o.chair; if (c) { c.t++; if (c.st === 0) { c.vy += 0.16; c.x += c.vx; c.y += c.vy; c.a += 0.16; if (c.vy > 0 && c.y >= -41 * T) { c.y = -41 * T; c.st = 1; c.t = 0; c.a = 0; K.snd.bonk(); if (K.cx() > 60 * T) SAY(o, '', 3, 3, function () { K.say('MOM', 'My chair! It came up all by itself!', 2.2); }); } } else if (c.st === 1 && c.t === 130) { c.st = 2; c.t = 0; K.tone(300, 0.12, { type: 'square', vol: 0.05, slide: 180 }); SAY(o, '', 3.6, 6, function () { K.say('MOM', '...It is wet. And there is a pelican in it.', 2.8); }); } }
  }
  var GX = (C0 + 26.5) * T, TOP = -45 * T, GW = 46;
  /* the bubble stream: from the bridge through the hatch, through the face of the sea, and up. He rides on top of it like a ball on a fountain */
  function RISE(o, K, left, right) {
    var P = K.P, q = K.q, x = K.cx(), y = K.cy(); if (q.hy > 0 && y > SURF + 20) return false; if (o.off > 0) { o.off--; if (right && P.vx > 0 && !P.onGround) P.vx = Math.max(P.vx, 3); return false; } if (P.dead || o.geyser < 12 || Math.abs(x - GX) > GW + (y < SURF ? 8 : 0) || y > (R0 + 9) * T || y < TOP - 40 && P.vy < 0) return false;
    var up = y > TOP + 14, dir = (right ? 1 : 0) - (left ? 1 : 0); if (y < SURF + 10) { if (q.in) K.splash(x, 6, true); q.in = null; P.s2swim = false; q.leap = false; q.lean *= 0.8; } else { q.lean += (1 - q.lean) * 0.2; q.rel += (-1.5 - q.rel) * 0.2; }
    P.vx += (dir * 2.7 + (dir ? 0 : (GX - x) * 0.02) - P.vx) * 0.12; P.vy += ((up ? -6.2 : (TOP + 2 - y) * 0.12 + Math.sin(o.t / 9) * 0.5) - P.vy) * (up ? 0.1 : 0.2); P.onGround = false; K.air(true); if (dir) P.face = dir; 
    /* at the rim: high up it throws him off in a fine arc (as far as the cliff); lower down it holds him, so he always comes to the top first */
    if (dir && y < SURF && (x - GX) * dir > GW - 8) { if (y < TOP + 34) { P.vy = -5.2; P.vx = dir * 3.1; o.off = 40; K.snd.boing(); } else P.vx = -dir * 0.4; return true; }
    if (!up && !o.top) { o.top = 1; K.pop(x - 18, y - 24, 'WHEEE!', 60, '#ffffff'); K.snd.breach && K.snd.breach(); K.haptic(20); }
    if (K.input.jumpBuf > 0 && y < SURF - 30) { K.input.jumpBuf = 0; P.vy = -5.6; P.vx = dir * 3; o.off = 46; K.snd.boing(); } return true;
  }

  /* ==== PAINTING ================================================================================================================================================ */
  var big = {}, bake = function (K, id, w, h, f) { var k = id + (K.paper ? 'p' : 'o'); return big[k] || (big[k] = SEA.canvas(w, h, function (P) { f(P, w, h, K.paper); })); };
  /* draw a picture of the ship turned as she lies now; (x, y): its middle in the ship */
  function turned(o, K, im, x, y, a) { var g = K.ctx, w = toWorld(o, x || 0, y || 0), s = o.shake > 0 ? (o.t % 4 < 2 ? 1 : -1) : 0; g.save(); g.imageSmoothingEnabled = false; g.translate(Math.round(w[0] - K.camX), Math.round(w[1]) + s); g.rotate(o.ang + (a || 0)); g.drawImage(im, -im.width / 2, -im.height / 2); g.restore(); }
  /* a brush that begins at (ox, oy) */
  function at(P, ox, oy) { var mv = function (l) { return l.map(function (v, i) { return v + (i % 2 ? oy : ox); }); }; return { R: function (c, x, y, w, h) { P.R(c, ox + x, oy + y, w, h); }, disc: function (c, x, y, r) { P.disc(c, ox + x, oy + y, r); }, oval: function (c, x, y, a, b) { P.oval(c, ox + x, oy + y, a, b); }, poly: function (c, l) { P.poly(c, mv(l)); }, ln: function (c, a, b, x, y, w) { P.ln(c, ox + a, oy + b, ox + x, oy + y, w); }, text: function (s, x, y, c, z) { P.text(s, ox + x, oy + y, c, z || 1); }, fadeV: function (x, y, w, h, l) { P.fadeV(ox + x, oy + y, w, h, l); }, glow: function (c, x, y, r, a) { P.glow(c, ox + x, oy + y, r, a); }, hang: function (c, a, b, x, y, s) { P.hang(c, ox + a, oy + b, ox + x, oy + y, s); }, lit: P.lit, mix: P.mix, fade: P.fade }; }
  var box = function (B, c, x, y, w, h) { B.R(INK, x - 1, y - 1, w + 2, h + 2); B.R(c, x, y, w, h); B.R(B.lit(c, 0.28), x, y, w, 1); B.R(B.lit(c, -0.2), x, y + h - 2, w, 2); };
  var port = function (B, x, y, r) { B.disc(INK, x, y, r + 3); B.disc('#d8a848', x, y, r + 2); B.disc('#8a6428', x, y, r); B.disc('#8fe4ee', x, y, r - 1); B.oval('#d8fbff', x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.25); for (var i = 0; i < 6; i++) B.R('#fff0b0', x + Math.cos(i * 1.05) * (r + 1) - 0.5, y + Math.sin(i * 1.05) * (r + 1) - 0.5, 1, 1); };
  var ROOMS = {
    /* the engine room: she was strong once */
    h: function (B) { var i; wall(B, ['#7a4a3a', '#64382e'], '#8f5a44', 20); B.R(INK, 14, 96, 104, 64); B.fadeV(16, 98, 100, 62, ['#c86a3a', '#9a4a2c', '#6a3226']); for (i = 0; i < 9; i++) { B.R('#ffb070', 20 + i * 11, 101, 3, 2); B.R('#ffb070', 20 + i * 11, 152, 3, 2); } B.disc(INK, 44, 128, 21); B.disc('#e8b04a', 44, 128, 19); B.disc('#8a5a24', 44, 128, 13); for (i = 0; i < 8; i++) B.disc('#e8b04a', 44 + Math.cos(i * 0.785) * 13, 128 + Math.sin(i * 0.785) * 13, 3); B.disc('#fff0b0', 44, 128, 4); B.disc(INK, 90, 118, 11); B.disc('#fff4e2', 90, 118, 9); B.ln('#d8382c', 90, 118, 95, 112, 2); B.R('#3a2a34', 88, 126, 4, 1); [22, 40, 58].forEach(function (x, k) { box(B, '#b8c0c8', x, 60 + k % 2 * 6, 12, 38); B.R('#e8f0f4', x + 2, 62 + k % 2 * 6, 2, 34); }); B.R(INK, 112, 20, 14, 140); B.R('#d88a4a', 113, 20, 12, 140); B.R('#ffc080', 115, 20, 2, 140); for (i = 0; i < 6; i++) B.R(INK, 111, 34 + i * 22, 16, 4); pipe(B, 0, 30, 112, '#6fa0a0'); pipe(B, 0, 42, 70, '#d8a848'); box(B, '#ffd24a', 18, 70 - 48, 40, 15); B.text('ENGINE', 22, 26, INK); hazard(B, 66, 90, 46); },
    /* the store: jars, tins, a coil of rope, a leaking pipe */
    i: function (B) { var i, k; wall(B, ['#4f7a5a', '#3c6250'], '#669a70', 16); for (k = 0; k < 3; k++) { var y = 56 + k * 34; B.R(INK, 14, y, 104, 5); B.R('#c08a5a', 14, y, 104, 3); B.R('#e8b88a', 14, y, 104, 1); for (i = 0; i < 8; i++) { var c = ['#ff9f6a', '#ffd86a', '#8fd8c8', '#e87a8a', '#f4ecd8', '#a8c86a'][(i * 5 + k * 3) % 6], h = 12 + (i * 7 + k * 5) % 9; box(B, c, 18 + i * 12, y - h - 1, 9, h); if (i % 2) B.R('#fff8e8', 19 + i * 12, y - h + 4, 7, 5); else B.R(B.lit(c, 0.4), 20 + i * 12, y - h + 2, 2, h - 5); } } B.disc(INK, 136, 138, 19); [18, 13, 8].forEach(function (r, j) { B.disc(j % 2 ? '#a87a4a' : '#d8a86a', 136, 138, r); }); B.disc(INK, 136, 138, 4); box(B, '#e8dcc0', 20, 134, 30, 26); B.text('RICE', 24, 142, '#7a5a3a'); box(B, '#e8dcc0', 54, 138, 28, 22); B.text('SALT', 58, 144, '#7a5a3a'); pipe(B, 122, 40, 38, '#6fa0a0'); B.R('#ffe08a', 124, 38, 3, 8); box(B, '#ffd24a', 60, 14, 38, 15); B.text('STORE', 64, 18, INK); },
    /* the cabin: two bunks, a sailor's little things */
    f: function (B) { var i; wall(B, ['#4a6aa8', '#3a5590'], '#6a8cc8', 12); port(B, 118, 62, 17); [56, 112].forEach(function (y, k) { B.R(INK, 12, y, 72, 8); B.R('#b0764a', 13, y + 1, 70, 6); B.R('#e8a878', 13, y + 1, 70, 1); B.R('#fff4e8', 14, y - 10, 68, 10); B.R(k ? '#e85a6a' : '#ffd24a', 30, y - 11, 52, 11); for (i = 0; i < 5; i++) B.R(k ? '#ffd8dc' : '#fff4c0', 34 + i * 10, y - 11, 3, 11); B.oval('#ffffff', 22, y - 11, 8, 4); }); B.R(INK, 11, 34, 4, 126); B.R('#d89868', 12, 34, 2, 126); B.R(INK, 82, 34, 4, 126); B.R('#d89868', 83, 34, 2, 126); for (i = 0; i < 6; i++) B.R('#d89868', 85, 66 + i * 14, 9, 2); box(B, '#f4ecd8', 98, 100, 22, 28); B.poly('#5aa67a', [100, 124, 108, 108, 118, 124]); B.R('#8fd8f0', 100, 102, 18, 8); box(B, '#b0764a', 96, 144, 54, 16); B.R('#ffe08a', 122, 150, 4, 3); box(B, '#e87a5a', 128, 134, 14, 10); box(B, '#ffd24a', 60, 12, 38, 15); B.text('CABIN', 64, 16, INK); },
    /* the salon: red and gold, a wheel in the middle */
    e: function (B) { var i; B.fadeV(0, 0, 160, 160, ['#a83a48', '#8a2c42']); for (i = 0; i < 20; i++) { B.R('#b84c56', i * 8, 0, 4, 112); if (i % 2) B.disc('#e8a05a', i * 8 + 2, 20 + (i * 29) % 80, 2); } B.R(INK, 0, 110, 160, 3); B.R('#e8b04a', 0, 110, 160, 2); B.fadeV(0, 113, 160, 47, ['#6a3a2c', '#4a2622']); for (i = 0; i < 5; i++) { B.R('#7c4a36', 6 + i * 32, 118, 22, 30); B.R('#8f5a40', 8 + i * 32, 120, 18, 26); } B.R('#e8b04a', 0, 152, 160, 2); B.R('#c83a4a', 0, 154, 160, 6); [[112, 36, 30, 24, '#ffd8a0', '#e87a5a']].forEach(function (q) { B.R(INK, q[0] - 3, q[1] - 3, q[2] + 6, q[3] + 6); B.R('#e8b04a', q[0] - 2, q[1] - 2, q[2] + 4, q[3] + 4); B.R(q[4], q[0], q[1], q[2], q[3]); B.poly(q[5], [q[0], q[1] + q[3], q[0] + q[2] * 0.5, q[1] + q[3] * 0.4, q[0] + q[2], q[1] + q[3]]); }); box(B, '#ffd24a', 60, 12, 38, 15); B.text('SALON', 64, 16, INK); },
    /* the galley: tiles, a stove, a kettle */
    d: function (B) { var i, j; B.R('#e8c860', 0, 0, 160, 160); for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) if ((i + j) % 2) B.R('#f4e0a0', i * 16, j * 16, 16, 16); else B.R('#dcb84e', i * 16, j * 16 + 15, 16, 1); B.R('#4a9a9a', 0, 118, 160, 42); for (i = 0; i < 5; i++) { B.R(INK, 4 + i * 31, 122, 28, 34); B.R('#6fc0b8', 5 + i * 31, 123, 26, 32); B.R('#ffe08a', 26 + i * 31, 136, 2, 5); } B.R(INK, 0, 112, 160, 7); B.R('#f4ecd8', 0, 113, 160, 5); B.R(INK, 30, 44, 100, 4); B.R('#b0764a', 30, 44, 100, 3); [[36, '#d8804a', 10], [56, '#8a98a8', 8], [74, '#d8804a', 7], [92, '#8a98a8', 10], [114, '#d8804a', 8]].forEach(function (q) { B.R(INK, q[0], 47, 2, 8); B.disc(INK, q[0] + 1, 60, q[2] + 1); B.disc(q[1], q[0] + 1, 60, q[2]); B.disc(B.lit(q[1], 0.3), q[0] - 1, 58, q[2] * 0.4); }); box(B, '#c83a30', 112, 92, 26, 20); B.R(INK, 118, 86, 14, 6); B.R('#ff9a6a', 118, 98, 14, 4); [44, 52, 60, 68].forEach(function (x, k) { B.oval(INK, x, 106, 4, 7); B.oval(['#ffffff', '#8fd0e8', '#ffffff', '#ff9f98'][k], x, 106, 3, 6); }); box(B, '#ffd24a', 108, 26, 44, 15); B.text('GALLEY', 112, 30, INK); B.R(INK, 0, 4, 116, 5); B.R('#c4d0dc', 0, 5, 115, 2); B.R(INK, 112, 0, 8, 16); B.R('#d8382c', 113, 1, 6, 14); B.R('#ff8a7a', 113, 1, 6, 3); },
    /* the radio room: dials, a map with one pin in it */
    a: function (B) { var i; wall(B, ['#3a7a86', '#2c606e'], '#5aa0aa', 12); box(B, '#2c3a4a', 18, 74, 92, 54); for (i = 0; i < 4; i++) { B.disc(INK, 32 + i * 21, 92, 8); B.disc('#fff0c8', 32 + i * 21, 92, 7); B.ln('#d8382c', 32 + i * 21, 92, 32 + i * 21 + Math.cos(i * 1.7 - 2) * 5, 92 + Math.sin(i * 1.7 - 2) * 5, 1); } for (i = 0; i < 12; i++) B.R(['#ff7a6a', '#8ff06a', '#ffe08a'][i % 3], 26 + i * 7, 106, 3, 3); for (i = 0; i < 6; i++) B.disc('#8a98a8', 28 + i * 14, 118, 3); B.R(INK, 12, 128, 128, 6); B.R('#c08a5a', 12, 128, 128, 4); B.R(INK, 20, 134, 4, 26); B.R(INK, 126, 134, 4, 26); box(B, '#bfe4e0', 62, 30, 72, 36); [[72, 40, 10], [92, 48, 13], [114, 42, 9]].forEach(function (q) { B.oval('#6aa87a', q[0], q[1], q[2], 5); }); B.disc('#d8382c', 98, 44, 2); B.disc(INK, 124, 112, 8); B.disc('#e8b04a', 124, 112, 6); B.disc(INK, 124, 112, 3); box(B, '#ffd24a', 14, 40, 38, 15); B.text('RADIO', 18, 44, INK); },
    /* the dining room: the table is laid */
    b: function (B) { var i; B.fadeV(0, 0, 160, 160, ['#6a4a98', '#4c3478']); for (i = 0; i < 10; i++) { B.R('#7c5cac', i * 16, 0, 7, 104); B.disc('#b89ae0', i * 16 + 3, 26 + (i % 3) * 26, 2); } B.R('#e8b04a', 0, 104, 160, 2); B.fadeV(0, 106, 160, 54, ['#5a3a54', '#3e2840']); port(B, 34, 58, 14); port(B, 126, 58, 14); B.R(INK, 20, 122, 120, 26); B.R('#fff4e8', 21, 120, 118, 22); for (i = 0; i < 10; i++) B.poly('#e0d0d8', [21 + i * 12, 142, 33 + i * 12, 142, 27 + i * 12, 148]); B.R('#8a5a3a', 30, 148, 5, 12); B.R('#8a5a3a', 124, 148, 5, 12); [38, 66, 94, 120].forEach(function (x, k) { B.oval('#c8b8d0', x, 121, 9, 2); B.oval('#ffffff', x, 120, 7, 1); B.R(['#ff7a6a', '#8fd8c8', '#ffd86a', '#ff9ac0'][k], x - 3, 115, 6, 4); }); box(B, '#ffd24a', 56, 14, 44, 15); B.text('DINNER', 60, 18, INK); },
    /* the bridge: windows, the telegraph, a wheel that steers nothing any more */
    c: function (B) { var i; wall(B, ['#e8eef2', '#c4d0dc'], '#ffffff', 10); B.R(INK, 14, 40, 116, 42); B.fadeV(16, 42, 112, 38, ['#d8fbff', '#8fe0ee', '#4fb4d8']); [44, 74, 102].forEach(function (x) { B.R(INK, x - 1, 40, 4, 42); B.R('#f4f8fa', x, 40, 2, 42); }); B.poly('#ffffff', [22, 78, 34, 42, 40, 42, 28, 78]); B.poly('#ffffff', [84, 78, 96, 42, 99, 42, 87, 78]); B.R('#2f5a8a', 0, 112, 160, 48); B.R('#4a7ab0', 0, 112, 160, 3); B.R('#d8382c', 0, 118, 160, 5); B.R(INK, 46, 112, 20, 48); B.R('#8a5432', 48, 114, 16, 46); B.R('#b0764a', 48, 114, 4, 46); B.R(INK, 100, 104, 5, 56); B.R('#e8b04a', 101, 104, 3, 56); B.disc(INK, 102, 98, 13); B.disc('#e8b04a', 102, 98, 11); B.disc('#fff8e8', 102, 98, 8); B.poly('#d8382c', [102, 98, 102, 90, 108, 94]); box(B, '#ffd24a', 14, 14, 44, 15); B.text('BRIDGE', 18, 18, INK); },
    /* shut: a tank with somebody in it who likes it */
    g: function (B) { var i; B.fadeV(0, 0, 160, 160, ['#2a6a8a', '#1c4468']); for (i = 0; i < 7; i++) A.tubes({ R: B.R, oval: B.oval, lit: B.lit }, 20 + i * 20, 160, 26 + (i * 13) % 30, ['#ff7ab0', '#ffb35a', '#8a7ae0'][i % 3], 3); }
  };
  function wall(B, c, line, n) { B.fadeV(0, 0, 160, 160, c); for (var i = 0; i <= 160; i += 160 / n * 2) { B.R(line, i, 0, 1, 160); B.R(B.lit(c[1], -0.25), i + 1, 0, 1, 160); } for (i = 0; i < 24; i++) B.R(B.lit(line, 0.2), (i * 37) % 156 + 2, (i * 53) % 150 + 4, 1, 1); B.R(B.lit(c[1], -0.3), 0, 156, 160, 4); }
  function pipe(B, x, y, w, c) { B.R(INK, x, y - 1, w, 8); B.R(c, x, y, w, 6); B.R(B.lit(c, 0.35), x, y + 1, w, 1); B.R(B.lit(c, -0.25), x, y + 5, w, 1); for (var i = 14; i < w; i += 34) { B.R(INK, x + i - 1, y - 2, 6, 10); B.R(B.lit(c, 0.15), x + i, y - 1, 4, 8); } }
  function hazard(B, x, y, w) { B.R('#ffd24a', x, y, w, 5); for (var i = 0; i < w; i += 8) B.poly(INK, [x + i, y + 5, x + i + 3, y, x + i + 7, y, x + i + 4, y + 5]); }
  /* the yellow arrows of the way out: painted on the walls, so they turn with her */
  var WAY = [['h', 58, 56, 0], ['i', -56, -52, -1], ['f', -54, -56, 2], ['e', -52, -38, 2], ['d', 8, -60, -1], ['a', 52, -56, 0], ['b', 52, -56, 0], ['c', -14, -12, -1]];
  function arrow(P, x, y, dir) { var a = dir * Q, c = Math.cos(a), s = Math.sin(a), p = function (l) { var r = []; for (var i = 0; i < l.length; i += 2) r.push(x + l[i] * c - l[i + 1] * s, y + l[i] * s + l[i + 1] * c); return r; }; P.poly(INK, p([-13, -5, 1, -5, 1, -11, 14, 0, 1, 11, 1, 5, -13, 5])); P.poly('#ffd24a', p([-11, -3, 3, -3, 3, -7, 11, 0, 3, 7, 3, 3, -11, 3])); }
  function innerPic(K) { var k = 'inner' + (K.paper ? 'p' : 'o'), had = big[k], im = bake(K, 'inner', N * T, N * T, function (P) { LET.split('').forEach(function (l, i) { var x = (i % 3) * 11 * T + T, y = Math.floor(i / 3) * 11 * T + T; ROOMS[l](at(P, x, y)); /* shade in the corners of every room */ for (var q = 0; q < 5; q++) { P.R(P.fade('#120a24', 0.1), x, y, 160, 14 - q * 3); P.R(P.fade('#120a24', 0.12), x, y + 146 + q * 3, 160, 14 - q * 3); P.R(P.fade('#120a24', 0.1), x, y, 14 - q * 3, 160); P.R(P.fade('#120a24', 0.1), x + 146 + q * 3, y, 14 - q * 3, 160); } }); WAY.forEach(function (q) { var m = mid(IX(q[0])); arrow(P, m[0] + H + q[1], m[1] + H + q[2], q[3]); }); }); if (!had) for (var u = 0; u < N; u++) for (var v = 0; v < N; v++) if (cut(u, v) < 3) im.getContext('2d').clearRect(u * T, v * T, T, T); return im; }
  /* her steel: outside walls rust red with a white line, the walls between the rooms grey-green, a bright frame round every door */
  function steelPic(K) { return bake(K, 'steel', N * T, N * T, function (P) {
    var open = {}, u, v, w = function (u, v) { return u < 0 || v < 0 || u >= N || v >= N ? -1 : wallAt(u, v, open); }, out = function (u, v) { return cut(u, v) < 5 || u === 0 || v === 0 || u === N - 1 || v === N - 1; };
    for (u = 0; u < N; u++) for (v = 0; v < N; v++) { if (w(u, v) !== 1) continue; var x = u * T, y = v * T, o = out(u, v), C = o ? '#a8483a' : '#7a9a98'; P.R(C, x, y, T, T); P.R(P.lit(C, 0.16), x + 1, y + 1, T - 2, 5); P.R(P.lit(C, -0.14), x, y + 11, T, 5); if ((u + v) % 2) { P.R(P.lit(C, 0.45), x + 7, y + 7, 2, 2); P.R(P.lit(C, -0.4), x + 7, y + 9, 2, 1); } if (P.rnd(u * 41 + v)() < 0.3) P.R(P.fade('#e8a05a', 0.6), x + 3, y + 9, 7, 2);
      if (w(u - 1, v) !== 1) { P.R(INK, x, y, 2, T); P.R(P.lit(C, 0.4), x + 2, y, 1, T); } if (w(u + 1, v) !== 1) { P.R(INK, x + T - 2, y, 2, T); P.R(P.lit(C, -0.3), x + T - 3, y, 1, T); } if (w(u, v - 1) !== 1) { P.R(INK, x, y, T, 2); P.R(P.lit(C, 0.5), x, y + 2, T, 1); } if (w(u, v + 1) !== 1) { P.R(INK, x, y + T - 2, T, 2); P.R(P.lit(C, -0.35), x, y + T - 3, T, 1); } }
    /* the frames */
    for (var n in DOOR) { if (n === 'gash' || n === 'sky' || n === 'hatch') continue; var q = DOOR[n], a = q[0] * T, b = q[1] * T, z = (q[2] + 1) * T, e = (q[3] + 1) * T; if (q[0] === q[2]) { P.R(INK, a - 2, b - 5, 20, 5); P.R('#ffd24a', a - 1, b - 4, 18, 3); P.R(INK, a - 2, e, 20, 5); P.R('#ffd24a', a - 1, e + 1, 18, 3); } else { P.R(INK, a - 5, b - 2, 5, 20); P.R('#ffd24a', a - 4, b - 1, 3, 18); P.R(INK, z, b - 2, 5, 20); P.R('#ffd24a', z + 1, b - 1, 3, 18); } }
    /* the tear in her side, through which he comes in: bent steel, sponges and small coral */
    var gx = 15 * T, gy = 33 * T; P.poly(INK, [gx - 8, gy + 16, gx - 3, gy - 6, gx + 3, gy + 6, gx + 7, gy - 3, gx + 5, gy + 16]); P.poly('#c8604a', [gx - 6, gy + 16, gx - 2, gy - 2, gx + 3, gy + 9, gx + 5, gy + 16]); P.poly(INK, [gx + 72, gy + 16, gx + 66, gy - 5, gx + 60, gy + 7, gx + 56, gy - 2, gx + 59, gy + 16]); P.poly('#c8604a', [gx + 70, gy + 16, gx + 65, gy - 1, gx + 60, gy + 10, gx + 60, gy + 16]); [[-14, '#ff7ab0'], [80, '#ffb35a'], [90, '#a25ad8']].forEach(function (q) { P.disc(P.lit(q[1], -0.3), gx + q[0], gy + 9, 6); P.disc(q[1], gx + q[0] - 1, gy + 8, 5); P.disc(P.lit(q[1], 0.4), gx + q[0] - 2, gy + 6, 2); });
    /* the bars of the room nobody gets into */
    for (n = 0; n < 9; n++) { P.R(INK, T + 8 + n * 17, 23 * T, 5, 160); P.R('#8aa8a8', T + 9 + n * 17, 23 * T, 3, 160); P.R('#c8dcd8', T + 9 + n * 17, 23 * T, 1, 160); } P.R(INK, T + 34, 23 * T + 62, 92, 32); P.R('#ffd24a', T + 36, 23 * T + 64, 88, 28); P.text('NOBODY', T + 60, 23 * T + 68, INK, 1); P.text('IN HERE', T + 58, 23 * T + 80, INK, 1);
  }); }
  /* the loose things, each 48 by 48 */
  var THING = {
    crate: function (P) { P.R(INK, 0, 0, 48, 48); P.R('#c08a52', 2, 2, 44, 44); for (var i = 0; i < 4; i++) { P.R('#d8a468', 4, 4 + i * 10, 40, 8); P.R('#8a5a34', 4, 12 + i * 10, 40, 2); } P.R('#8a5a34', 4, 4, 5, 40); P.R('#8a5a34', 39, 4, 5, 40); P.ln('#a8743e', 9, 42, 39, 6, 5); P.R(INK, 13, 17, 22, 13); P.R('#fff0d0', 14, 18, 20, 11); P.text('UP', 18, 20, '#c83a30', 1); },
    piano: function (P) { P.R(INK, 1, 2, 46, 46); P.R('#5a2c30', 3, 4, 42, 42); P.R('#7c4044', 5, 6, 38, 14); P.R('#9a5a54', 5, 6, 38, 1); P.R('#e8b04a', 10, 10, 2, 6); P.R('#e8b04a', 36, 10, 2, 6); P.R('#fff8e8', 17, 9, 14, 9); P.R('#8a7a88', 19, 11, 10, 1); P.R('#8a7a88', 19, 14, 8, 1); P.R(INK, 0, 22, 48, 11); for (var i = 0; i < 11; i++) { P.R('#fffaf0', 2 + i * 4, 23, 3, 8); if (i % 7 !== 2 && i % 7 !== 6) P.R(INK, 4 + i * 4, 23, 2, 5); } P.R('#7c4044', 6, 36, 36, 9); P.R(INK, 5, 45, 6, 3); P.R(INK, 37, 45, 6, 3); P.R('#e8b04a', 21, 42, 6, 2); },
    trolley: function (P) { P.R(INK, 2, 4, 3, 38); P.R(INK, 43, 4, 3, 38); P.R('#d8e4ec', 3, 4, 1, 38); P.R('#d8e4ec', 44, 4, 1, 38); [12, 27, 40].forEach(function (y) { P.R(INK, 1, y, 46, 4); P.R('#c4d0dc', 2, y + 1, 44, 2); P.R('#ffffff', 2, y + 1, 44, 1); }); P.disc(INK, 8, 45, 3); P.disc(INK, 40, 45, 3); P.oval('#e87a5a', 15, 7, 7, 5); P.R('#e87a5a', 21, 4, 4, 2); P.R('#ffd8c0', 11, 4, 3, 2); [30, 38].forEach(function (x) { P.R('#ffffff', x, 7, 6, 5); P.R('#8fd0e8', x, 9, 6, 1); }); P.oval('#f4dcc0', 14, 24, 9, 2); P.disc('#c86a4a', 11, 22, 3); P.disc('#e8a05a', 17, 22, 3); P.R('#ffffff', 28, 20, 13, 7); P.R('#ff9f98', 28, 20, 13, 2); P.R('#6fa0a0', 8, 32, 14, 8); P.R('#e8b04a', 27, 34, 12, 6); },
    trunk: function (P) { P.R(INK, 0, 3, 48, 45); P.R('#8a5a34', 2, 5, 44, 41); P.R('#a8703e', 2, 5, 44, 14); P.R('#c88a52', 2, 5, 44, 1); P.R(INK, 2, 19, 44, 2); [8, 34].forEach(function (x) { P.R('#4a3226', x, 4, 6, 43); P.R('#e8b04a', x + 1, 12, 4, 4); P.R('#e8b04a', x + 1, 34, 4, 4); }); P.R(INK, 19, 16, 10, 10); P.R('#ffd24a', 20, 17, 8, 8); P.R(INK, 23, 20, 2, 3); P.R('#8fd8c8', 17, 30, 9, 7); P.R('#ff9ac0', 24, 35, 8, 6); P.R('#ffffff', 19, 32, 5, 1); }
  };
  function INSIDE(o, K) {
    var P = K.pen, g = K.ctx; turned(o, K, innerPic(K)); if (o.face > 0.98) return;
    /* who lives behind the bars */
    var p = toWorld(o, -STEP + Math.sin(o.t / 90) * 44, STEP + Math.sin(o.t / 37) * 22), im = K.fishPic('parrot', Math.floor(o.t / 12) % 2); if (im && K.seen(p[0], 30)) K.flip(im, Math.round(p[0] - K.camX), Math.round(p[1]), Math.cos(o.t / 90) < 0 ? -1 : 1);
    /* light through the round windows and the bridge's glass */
    if (!K.lite) { g.save(); g.globalCompositeOperation = 'lighter'; [['f', 38, -18, '#8fe4ee', 60], ['b', -46, -22, '#8fe4ee', 46], ['b', 46, -22, '#8fe4ee', 46], ['c', -8, -20, '#d8fbff', 90]].forEach(function (q) { var m = mid(IX(q[0])), w = toWorld(o, m[0] + q[1], m[1] + q[2]); if (K.seen(w[0] - 60, 120)) P.glow(q[3], w[0] - K.camX, w[1], q[4], 0.3 + Math.sin(o.t / 50 + m[0]) * 0.05); }); g.restore(); }
  }
  /* where a heavy thing is while she turns: it lets go late, then it slides fast. When she goes further it slides once for every quarter */
  function lies(o, K, n) {
    var t = o.turn, a = spot(o, n, o.corner), b, f, i; if (!t) return a; if (n === 'trunk' && t.jam) { a = [-56, -56]; b = [56, -56]; f = K.clamp((t.t / t.n - 0.36) / 0.36, 0, 1); } else if (t.each) { i = Math.floor(t.u); var z = t.from + t.dir * i; if (i) a = spot(o, n, LOW(z - t.dir, z)); b = spot(o, n, LOW(z, z + t.dir)); f = K.clamp((t.u - i - 0.4) / 0.45, 0, 1); } else { b = spot(o, n, t.corner); f = K.clamp((t.t / t.n - t.s0) / (t.s1 - t.s0), 0, 1); }
    f *= f; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }
  /* the rooms he is not in are dim: so he sees at once which one is his, and where it goes on */
  function DIM(o, K) {
    var g = K.ctx, i, d = o.dim, in_ = o.inside || o.turn && o.turn.who, r = o.turn ? o.turn.room : o.room, C = [[-H + 56, -H], [H - 56, -H], [H, -H + 56], [H, H - 56], [H - 56, H], [-H + 56, H], [-H, H - 56], [-H, -H + 56]]; if (!d) d = o.dim = [0, 0, 0, 0, 0, 0, 0, 0, 0]; if (r >= 0) o.dimR = r; if (o.done || !in_) o.dimR = -1;
    if (o.dimT !== o.t) { o.dimT = o.t; for (i = 0; i < 9; i++) d[i] += ((in_ && !o.done && o.dimR >= 0 && i !== o.dimR ? 0.46 : 0) - d[i]) * 0.07; }
    g.save(); g.translate(Math.round(CX - K.camX), Math.round(CY)); g.rotate(o.ang); g.beginPath(); C.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.clip(); for (i = 0; i < 9; i++) if (d[i] > 0.02) { var m = mid(i); g.fillStyle = 'rgba(10,8,34,' + d[i].toFixed(3) + ')'; g.fillRect(m[0] - STEP / 2, m[1] - STEP / 2, STEP, STEP); } g.restore();
  }
  function WALLS(o, K) {
    var P = K.pen, g = K.ctx, i, n; if (o.face < 0.98) {
      LAMPS(o, K); GROUPER(o, K);
      /* the heavy things: they slide along the wall to the new lowest corner */
      for (n in LOOSE) { var m = mid(IX(LOOSE[n])), q = lies(o, K, n); turned(o, K, bake(K, 'thing-' + n, 48, 48, THING[n]), m[0] + q[0], m[1] + q[1]); }
      WHEELS(o, K); HELMPIC(o, K); PINS(o, K);
      o.candles.forEach(function (q) { if (q.got) return; var w = toWorld(o, q.x, q.y); if (!K.seen(w[0] - 8, 16)) return; var x = K.X(w[0]), y = Math.round(w[1] + Math.sin(o.t / 24 + q.x) * 1.5), fl = Math.floor(o.t / 9 + q.x) % 3; if (!K.lite) P.glow('#ffd27a', x, y - 5, 12, 0.35); P.R(INK, x - 3, y - 3, 7, 10); P.R('#fff4e2', x - 2, y - 2, 5, 8); P.R('#ff7a9a', x - 2, y, 5, 2); P.R('#ff7a9a', x - 2, y + 4, 5, 1); P.R('#ffb84a', x - 1, y - 7, 3, 4); P.R('#fff6c8', x, y - 6 - (fl === 1 ? 1 : 0), 1, 3); });
    }
    DIM(o, K); turned(o, K, steelPic(K)); HATCHES(o, K); void i; void g;
  }
  /* the two hatches: the round one of the galley, and the big one over the bridge */
  function HATCHES(o, K) {
    var a = bake(K, 'hatch', 20, 68, function (P) { P.R(INK, 1, 0, 18, 68); P.R('#d8a848', 3, 2, 14, 64); P.R('#ffe08a', 3, 2, 3, 64); for (var i = 0; i < 6; i++) P.R(INK, 13, 6 + i * 11, 2, 2); P.R(INK, 6, 26, 11, 16); P.R('#c83a30', 7, 27, 9, 14); P.R('#ff8a7a', 7, 27, 9, 2); });
    if (o.open.hatch === false) turned(o, K, a, -H + 8, 0); else { turned(o, K, a, -H - 26, -40, 1.5708); }
    /* the door of the bridge: rusted shut, dented, and then it hangs beside its hole */
    var n = Math.min(1, o.knock), c = bake(K, 'bcdoor' + n, 24, 54, function (P) { var i, d = n ? 5 : 0; P.poly(INK, [2, 0, 19, 0, 19 + d, 27, 19, 54, 2, 54, 2 + d, 27]); P.poly('#9a5230', [4, 2, 17, 2, 17 + d, 27, 17, 52, 4, 52, 4 + d, 27]); P.poly('#c87a48', [4, 2, 8, 2, 8 + d, 27, 8, 52, 4, 52, 4 + d, 27]); for (i = 0; i < 9; i++) P.R(i % 2 ? '#6e341e' : '#e09a5a', 7 + (i * 5) % 9, 4 + i * 5, 3, 2); P.disc(INK, 11 + d, 27, 6); P.disc('#e8b04a', 11 + d, 27, 5); P.disc('#7a4028', 11 + d, 27, 2); if (d) { P.ln('#fff2c0', 18, 4, 21, 14, 2); P.ln('#fff2c0', 18, 50, 21, 40, 2); } });
    if (o.crash > 0 && o.crash < 60) o.crash++; if (o.open.bc === false) turned(o, K, c, 88, -232); else { var z = Math.min(1, (o.crash || 60) / 30); turned(o, K, c, 88 + 22 * z, -232 + 44 * z, 1.35 * z); }
    var b = bake(K, 'sky', 58, 18, function (P) { P.R(INK, 0, 1, 58, 16); P.R('#c8604a', 2, 3, 54, 12); P.R('#e88a6a', 2, 3, 54, 3); for (var i = 0; i < 5; i++) P.R('#ffd24a', 5 + i * 11, 9, 5, 3); }), y = -H + 8, f = o.hatchA, w = 56; if (o.open.sky === false || f < 1 || o.done) { turned(o, K, b, (C0 + 23 - C0) * T - H + 28 - f * w * 0.95, y - f * 20, -f * 0.3); turned(o, K, b, 30 * T - H - 28 + f * w * 0.95, y - f * 20, f * 0.3); }
  }
  /* a ship's lantern in every room, hung in a brass ring so that it always stays upright: that is how he knows where down is */
  var LAMPAT = { c: [-50, -36], e: [0, 56], d: [-54, -8], b: [-50, 22] };
  function LAMPS(o, K) {
    var P = K.pen; LET.split('').forEach(function (l, i) {
      if (l === 'g') return; var m = mid(i), q = LAMPAT[l] || [0, -36], w = toWorld(o, m[0] + q[0], m[1] + q[1]), x = w[0] - K.camX, y = w[1], a = o.swing * (1 + (i % 3) * 0.12), dx = Math.sin(a) * 9, lit = o.warn > 0 && Math.floor(o.t / 5) % 2; if (!K.seen(w[0] - 90, 180)) return;
      if (!K.lite) P.glow('#ffc060', x, y + 2, 84, lit ? 0.62 : 0.44);
      P.disc(INK, x, y, 13); P.disc('#e8b04a', x, y, 12); P.disc('#8a5a24', x, y, 10); P.disc('#5a3a44', x, y, 9); P.R(INK, x - 1, y - 12, 3, 4); x += dx; y += 2; P.R(INK, x - 6, y - 8, 12, 16); P.R('#e8b04a', x - 5, y - 8, 10, 3); P.R('#ffe6a0', x - 4, y - 5, 8, 9); P.R('#ffffff', x - 2, y - 3 - (Math.floor(o.t / 8) % 2), 4, 6); P.R('#e8b04a', x - 5, y + 4, 10, 3); P.R(INK, x - 3, y - 11, 6, 3); });
  }
  /* the grouper: very calm. The ship goes round him */
  function GROUPER(o, K) {
    var P = K.pen, x = CX - K.camX, up = o.turn ? Math.sin(Math.min(1, o.turn.t / o.turn.n) * Math.PI) * 26 : 0, y = CY + 80 - up; if (!K.seen(CX - 40, 80)) return; if (!o.chair && o.geyser < 70) chair(P, x, y); var by = y - 24 + Math.sin(o.t / 40) * 1.5, f = K.cx() < CX ? -1 : 1, u = function (v) { return x + v * f; }, C = '#8a7a6a';
    P.poly(INK, [u(-22), by - 11, u(-13), by - 3, u(-13), by + 4, u(-23), by + 11]); P.poly('#6e6054', [u(-21), by - 9, u(-13), by - 2, u(-13), by + 3, u(-21), by + 8]); P.oval(INK, x + f, by, 19, 13); P.oval(C, x + f, by, 17, 11); P.oval('#b8a890', x + 2 * f, by + 4, 13, 6); [[-9, -5], [-2, -7], [-6, 1], [3, -3], [-12, -1], [0, 2]].forEach(function (q) { P.disc('#5e5248', u(q[0]), by + q[1], 2); }); P.poly(INK, [u(-8), by - 10, u(-2), by - 17, u(6), by - 11]); P.poly('#6e6054', [u(-6), by - 10, u(-2), by - 15, u(4), by - 11]);
    P.oval('#6e6054', u(-4), by + 3 + Math.sin(o.t / 16), 5, 3); P.disc(INK, u(10), by - 5, 4); P.disc('#fff0c0', u(10), by - 5, 3); if (o.t % 260 > 8) P.R(INK, u(10) - 1 + f, by - 6, 2, 3); else P.R(C, u(10) - 3, by - 7, 6, 4); P.R(INK, u(f > 0 ? 12 : 18), by + 3, 6, 2); P.R(INK, u(f > 0 ? 11 : 12), by + 5, 1, 1); if (o.t % 150 === 0) K.bubble(CX + 18 * f, by, 1, 0, -0.5);
  }
  function chair(P, x, y) { P.ln('#8a5432', x - 13, y, x + 11, y - 15, 3); P.ln('#8a5432', x + 13, y, x - 11, y - 15, 3); P.ln('#b0764a', x - 13, y, x + 11, y - 15, 1); for (var i = 0; i < 6; i++) P.R(i % 2 ? '#ffffff' : '#d8382c', x - 12 + i * 4, y - 17 + Math.round(i * 0.3), 4, 4); P.ln('#b0764a', x + 12, y - 15, x + 20, y - 34, 2); for (i = 0; i < 5; i++) P.R(i % 2 ? '#ffffff' : '#d8382c', x + 11 + i * 1.6, y - 19 - i * 3.4, 5, 3.6); }
  function CHAIR(o, K) {
    var c = o.chair, P = K.pen; if (!c || !K.seen(c.x - 30, 60)) return; var g = K.ctx, x = c.x - K.camX; if (c.st === 0) { g.save(); g.translate(Math.round(x), Math.round(c.y - 16)); g.rotate(c.a); chair(P, 0, 16); g.restore(); return; } chair(P, Math.round(x), c.y);
    if (c.st === 1 && c.t > 50 || c.st === 2) { var f = c.st === 2 ? 1 : (c.t - 50) / 80, px = x + (1 - f) * 90, py = c.y - 18 - (1 - f) * (1 - f) * 90, w = c.st === 2 ? 0 : Math.sin(o.t / 3) * 7; P.oval(INK, px, py - 8, 12, 9); P.oval('#d8ccc0', px, py - 8, 10, 7); P.oval('#8a7a74', px + 3, py - 9 - Math.abs(w) * 0.4, 8, 4 + Math.abs(w)); P.ln(INK, px - 7, py - 12, px - 9, py - 24, 5); P.ln('#fff4e2', px - 7, py - 12, px - 9, py - 24, 3); P.disc(INK, px - 9, py - 26, 5); P.disc('#fff4e2', px - 9, py - 26, 4); P.R(INK, px - 11, py - 27, 1, 2); P.poly(INK, [px - 12, py - 28, px - 29, py - 22, px - 14, py - 17]); P.poly('#ffb04a', [px - 12, py - 26, px - 26, py - 22, px - 14, py - 19]); if (c.st === 2) { P.R('#ff9a4a', px - 3, py, 2, 3); P.R('#ff9a4a', px + 2, py, 2, 3); } }
  }
  /* the wheel on the anchor chain: in the middle of the room, with two arrows that stay the right way up */
  function WHEELS(o, K) {
    var P = K.pen, im = bake(K, 'wheel', 40, 40, function (P) { for (var i = 0; i < 8; i++) { var a = i * 0.785; P.ln(INK, 20, 20, 20 + Math.cos(a) * 18, 20 + Math.sin(a) * 18, 5); } P.disc(INK, 20, 20, 15); P.disc('#c83a30', 20, 20, 13); P.disc('#8a5432', 20, 20, 9); P.disc('#c83a30', 20, 20, 6); for (i = 0; i < 8; i++) { a = i * 0.785; P.ln('#ff8a6a', 20 + Math.cos(a) * 7, 20 + Math.sin(a) * 7, 20 + Math.cos(a) * 17, 20 + Math.sin(a) * 17, 2); } P.disc('#ffd24a', 20, 20, 4); P.disc('#fff4c0', 19, 19, 1); });
    o.wheels.forEach(function (q) { var m = mid(IX(q.l)), w = toWorld(o, m[0], m[1]), x = w[0] - K.camX, y = w[1]; if (!K.seen(w[0] - 40, 80)) return; /* the chain runs from it into the wall */ for (var i = 0; i < 6; i++) { var c = toWorld(o, m[0] + 4 + (i * 13 + Math.abs(o.spin) * 20) % 78, m[1] + (i % 2 ? 1 : -1)); P.R(INK, c[0] - K.camX - 4, c[1] - 3, 8, 6); P.R('#a8b8c0', c[0] - K.camX - 3, c[1] - 2, 6, 4); P.R(INK, c[0] - K.camX - 1, c[1] - 1, 2, 2); } turned(o, K, im, m[0], m[1], o.spin * 2);
      if (LET[o.room] === q.l && !o.turn && !o.freed) [-1, 1].forEach(function (d) { var ok = o.k + d >= 1 && o.k + d <= 3, b = Math.sin(o.t / 12) * 2, X = x + d * (27 + (ok ? b : 0)), t = o.tight > 0 && o.tightD === d; P.poly(INK, [X - d * 5, y - 9, X + d * 9, y, X - d * 5, y + 9]); P.poly(t ? '#ff5a4a' : ok ? '#ffd24a' : '#6a7a88', [X - d * 3, y - 6, X + d * 6, y, X - d * 3, y + 6]); }); });
  }
  /* the great wheel: every push makes one more of its handles shine. */
  function HELMPIC(o, K) {
    var h = o.helm, w = o.sw, P = K.pen, p = toWorld(o, HELM[0], HELM[1]), x = p[0] - K.camX, y = p[1], n = w ? w.n : o.done ? 4 : 0; if (!K.seen(p[0] - 60, 120)) return; var ask = w && w.ask > 0 && !w.hit;
    if (!K.lite && (ask || n)) P.glow('#ffd27a', x, y, 46, ask ? 0.5 + Math.sin(o.t / 7) * 0.14 : 0.3);
    turned(o, K, bake(K, 'helm' + n, 72, 72, function (P) { var i, a; for (i = 0; i < 8; i++) { a = i * 0.785; P.ln(INK, 36, 36, 36 + Math.cos(a) * 31, 36 + Math.sin(a) * 31, 7); } P.disc(INK, 36, 36, 23); P.disc('#8a5432', 36, 36, 21); P.disc('#c08452', 36, 36, 20); P.disc('#8a5432', 36, 36, 15); P.disc(INK, 36, 36, 14); for (i = -11; i < 12; i++) { a = Math.round(Math.sqrt(144 - i * i)); P.hole(36 - a, 36 + i, a * 2, 1); } for (i = 0; i < 8; i++) { a = i * 0.785; var on = i % 2 === 0 && i / 2 < n; P.ln('#6e4022', 36, 36, 36 + Math.cos(a) * 20, 36 + Math.sin(a) * 20, 4); P.ln('#c08452', 36, 36, 36 + Math.cos(a) * 19, 36 + Math.sin(a) * 19, 2); P.ln(on ? '#ffe08a' : '#b0764a', 36 + Math.cos(a) * 22, 36 + Math.sin(a) * 22, 36 + Math.cos(a) * 30, 36 + Math.sin(a) * 30, 5); if (on) P.disc('#fffbe0', 36 + Math.cos(a) * 28, 36 + Math.sin(a) * 28, 2); } P.disc(INK, 36, 36, 8); P.disc('#e8b04a', 36, 36, 7); P.disc('#fff0b8', 35, 34, 2); }), HELM[0], HELM[1], h.a * 2);
  }
  /* the arrow beside it is the way she goes next, the ring around it is how long she waits (over everything, also over the walls) */
  function ASK(o, K) {
    var h = o.helm, w = o.sw, P = K.pen, x = h.x - K.camX, y = h.y; if (!w || !(w.ask > 0) || w.hit || o.turn) return; var f = w.ask / w.all, d = w.dir, i, r = 38; for (i = 0; i < 28; i++) { var a = -Q + d * i / 28 * 6.283; if (i / 28 > f) break; P.disc(INK, x + Math.cos(a) * r, y + Math.sin(a) * r, 2.6); } for (i = 0; i < 28; i++) { a = -Q + d * i / 28 * 6.283; if (i / 28 > f) break; P.disc(w.ask < 64 && Math.floor(o.t / 5) % 2 ? '#ff7a5a' : '#ffd24a', x + Math.cos(a) * r, y + Math.sin(a) * r, 1.6); }
    var X = x + d * (52 + Math.sin(o.t / 6) * 5), z = h.no > 0 ? 1.35 : 1, q = function (l) { return l.map(function (v, i) { return i % 2 ? y + v * z : X + v * d * z; }); }; P.poly(INK, q([-17, -8, 1, -8, 1, -17, 21, 0, 1, 17, 1, 8, -17, 8])); P.poly('#ffd24a', q([-15, -6, 3, -6, 3, -12, 17, 0, 3, 12, 3, 6, -15, 6])); P.poly('#fff2b0', q([-15, -6, 3, -6, 3, -12, 6, -9, 6, -3, -15, -3]));
  }
  function PINS(o, K) {
    var P = K.pen, w = toWorld(o, PIN[0], PIN[1]), x = w[0] - K.camX, y = w[1], i; if (!K.seen(w[0] - 60, 120)) return; for (i = 0; i < 12; i++) { var c = toWorld(o, PIN[0] + 14 + i * 7 - (o.freed ? -o.freed * 3 : 0), PIN[1] + (i % 2 ? 1 : -1)); if (o.freed > 20) break; P.R(INK, c[0] - K.camX - 5, c[1] - 4, 10, 8); P.R('#a8b8c0', c[0] - K.camX - 3, c[1] - 2, 6, 4); }
    if (o.freed) return; if (!K.lite) P.glow('#ff7a6a', x, y, 30, 0.4 + Math.sin(o.t / 10) * 0.15); P.disc(INK, x, y, 11); P.disc('#e8e0e8', x, y, 9); P.disc('#c83a30', x, y, 7); P.disc('#ff7a6a', x - 2, y - 2, 3); if (o.t % 60 < 14) P.star('#ffffff', x + 5, y - 6, 2);
  }
  /* while she turns, the air runs along the walls to the new top: in every room a level face of water */
  function SLOSH(o, K) {
    var t = o.turn; if (!t || o.face > 0.9) return; var g = K.ctx, P = K.pen, f = t.t / t.n; LET.split('').forEach(function (l, i) {
      var q = t.airs[i], h = (q[0] + (q[1] - q[0]) * K.ease(K.clamp(f * 1.1, 0, 1))) * T - 4; if (h < 3 || l === 'g') return; var m = mid(i), c = [[-80, -80], [80, -80], [80, 80], [-80, 80]].map(function (p) { var w = toWorld(o, m[0] + p[0], m[1] + p[1]); return [w[0] - K.camX, w[1]]; }), top = Math.min(c[0][1], c[1][1], c[2][1], c[3][1]), tilt = Math.abs(Math.sin(o.ang * 2)), y = top + h * (1 + tilt * 0.9), x0 = Math.min(c[0][0], c[1][0], c[2][0], c[3][0]), x1 = Math.max(c[0][0], c[1][0], c[2][0], c[3][0]); if (x1 < 0 || x0 > K.W) return;
      g.save(); g.beginPath(); c.forEach(function (p, j) { j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.clip(); g.fillStyle = 'rgba(214,246,255,.34)'; g.fillRect(x0, top, x1 - x0, y - top); for (var x = Math.max(0, x0); x < Math.min(K.W, x1); x += 2) { var s = Math.round(y + Math.sin((x + o.t * 5) / 11) * 2.4 + Math.sin((x - o.t * 3) / 19) * 2); P.R('#c8f4ff', x, s, 2, 2); P.R('#ffffff', x, s, 2, 1); } g.restore(); });
  }
  /* FROM OUTSIDE: rust red plates, round windows with light behind them, a garden growing on her. It fades when he is in her */
  function HULL(o, K) {
    if (o.face < 0.03) return; var im = bake(K, 'hull', N * T, N * T, function (P, W) {
      var r = P.rnd(4), i, x, y, u, v, inn = function (x, y) { return cut(Math.floor(x / T), Math.floor(y / T)) >= 3; }; for (v = 0; v < N; v++) for (u = 0; u < N; u++) { if (cut(u, v) < 3) continue; var C = v < 6 ? '#e8ded0' : v < 8 ? '#d8a848' : v < 25 ? '#b05040' : '#6a3a4a'; C = P.mix(C, '#8a4a3a', ((u * 7 + v * 13) % 5) * 0.05); P.R(C, u * T, v * T, T, T); if (v % 4 === 0) { P.R(P.lit(C, -0.3), u * T, v * T, T, 1); P.R(P.lit(C, 0.2), u * T, v * T + 1, T, 1); P.R(P.lit(C, 0.4), u * T + 6, v * T + 4, 2, 2); } if ((u + (v >> 2) * 3) % 7 === 0) P.R(P.lit(C, -0.24), u * T, v * T, 1, T); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { var a = u + d[0], b = v + d[1]; if (a < 0 || b < 0 || a >= N || b >= N || cut(a, b) < 3) { if (d[0]) P.R(INK, u * T + (d[0] > 0 ? 13 : 0), v * T, 3, T); else P.R(INK, u * T, v * T + (d[1] > 0 ? 13 : 0), T, 3); } }); }
      for (i = 0; i < 44; i++) { x = r(W); y = 130 + r(W - 200); if (!inn(x, y) || !inn(x, y + 40)) continue; P.R(P.fade('#e08a4a', 0.5), x, y, 3, 10 + r(30)); P.R(P.fade('#5a2c30', 0.4), x + 3, y, 1, 16); }
      for (v = 0; v < 3; v++) for (u = 0; u < 5; u++) { x = 60 + u * 106; y = 96 + v * 150; P.disc(INK, x, y, 17); P.disc('#d8a848', x, y, 15); P.disc('#7a4a24', x, y, 12); P.disc('#ffe0a0', x, y, 11); P.disc('#fff6d8', x - 3, y - 3, 4); P.R('#7a4a24', x - 1, y - 11, 2, 22); P.glow('#ffd27a', x, y, 34, 0.5); }
      /* small windows of the lower deck, a white stripe, marks for how deep she lies, patches of old paint, an anchor */
      for (u = 0; u < 11; u++) for (v = 0; v < 2; v++) { x = 62 + u * 42; y = 170 + v * 150; P.disc(INK, x, y, 7); P.disc('#d8a848', x, y, 6); P.disc(u % 4 === 2 ? '#3a4a6a' : '#ffe0a0', x, y, 4); P.R('#ffffff', x - 2, y - 2, 2, 1); }
      P.R('#fff4e2', 48, 400, W - 96, 6); P.R(P.lit('#fff4e2', -0.2), 48, 404, W - 96, 2); for (i = 0; i < 7; i++) { P.text(String(9 - i), 486, 210 + i * 26, '#fff4e2', 2); P.R('#fff4e2', 472, 216 + i * 26, 9, 2); }
      for (i = 0; i < 16; i++) { x = 60 + r(W - 130); y = 140 + r(330); P.R(P.fade(i % 2 ? '#c86a50' : '#8a4038', 0.5), x, y, 18 + r(30), 8 + r(12)); }
      P.R(INK, 446, 430, 8, 44); P.R('#5a6a7a', 448, 430, 4, 44); P.R(INK, 434, 438, 32, 7); P.R('#5a6a7a', 436, 440, 28, 3); P.poly(INK, [424, 456, 430, 474, 450, 482, 470, 474, 476, 456, 466, 468, 450, 473, 434, 468]); P.poly('#7a8a9a', [428, 462, 433, 472, 450, 479, 467, 472, 472, 462, 464, 470, 450, 475, 436, 470]);
      P.R(INK, 176, 32, 192, 30); P.R('#fff8ec', 178, 34, 188, 26); P.text('PATIENCE', 206, 40, '#2f5a8a', 2);
      /* her garden: along every side, so there is always some on top */
      var G = ['#ff7ab0', '#ffb35a', '#a25ad8', '#ff8a6a', '#6ad8b0', '#ffd86a']; for (i = 0; i < 26; i++) { x = 50 + r(W - 100); y = 130 + r(350); c = G[i % 6]; for (u = 0; u < 7; u++) { q = 3 + r(6); v = r(26) - 13; s = r(20) - 10; P.disc(P.lit(c, -0.4), x + v, y + s, q + 1); P.disc(c, x + v, y + s, q); P.R(P.lit(c, 0.4), x + v - 2, y + s - 2, 2, 1); } } for (i = 0; i < 90; i++) { var s = i % 4, p = 60 + r(W - 120), e = 6 + r(12); x = s === 0 ? p : s === 1 ? W - e : s === 2 ? p : e; y = s === 0 ? e : s === 1 ? p : s === 2 ? W - e : p; var c = G[i % 6], q = 4 + r(7); P.disc(P.lit(c, -0.4), x, y, q + 1); P.disc(c, x, y, q); P.disc(P.lit(c, 0.35), x - q * 0.3, y - q * 0.3, q * 0.4); if (i % 3 === 0) for (u = 0; u < 5; u++) P.R(P.lit(c, -0.25), x - q * 0.6 + u * q * 0.3, y - 1 + u % 2 * 2, 1, 2); }
      /* the tear he goes in by, and the light behind it */
      x = 15 * T; y = W - 30; P.poly(INK, [x - 12, W, x - 4, y - 6, x + 12, y + 4, x + 26, y - 14, x + 44, y, x + 60, y - 10, x + 76, W]); P.poly('#ffcf80', [x - 4, W, x + 1, y + 2, x + 14, y + 10, x + 27, y - 5, x + 44, y + 7, x + 57, y - 1, x + 67, W]); P.glow('#ffd27a', x + 32, W - 8, 60, 0.7);
    }), g = K.ctx; g.globalAlpha = Math.min(1, o.face * 1.15); turned(o, K, im); g.globalAlpha = 1; if (o.open.hatch !== false) { var w = toWorld(o, -H + 4, 0); K.pen.disc(INK, w[0] - K.camX, w[1], 0); }
    if (!o.inside && !o.done) { var z = toWorld(o, 0, H - 4); g.globalAlpha = 0.6 + Math.sin(o.t / 14) * 0.3; if (K.seen(z[0] - 60, 120)) K.pen.glow('#ffe08a', z[0] - K.camX - 20, z[1], 46, 0.5); g.globalAlpha = 1; }
  }
  /* before a roll: which way she will go, big and slow, and the bell itself */
  function WAYIN(o, K) {
    if (o.inside || o.rolls || o.done) return; var c = K.cx() / T; if (o.wayT !== o.t) { o.wayT = o.t; o.look = c > 25 && c < 80 ? (o.look || 0) + 1 : 0; } if (!(o.look > 420)) return;
    var P = K.pen, a = Math.min(1, (o.look - 420) / 30), x = 37 * T - K.camX + Math.sin(o.t / 7) * 5, y = -8.5 * T, far = y > K.camY + K.H - 34, q; if (far) { x = K.X(37 * T); y = K.camY + K.H * 0.6 + Math.sin(o.t / 7) * 5; }
    q = function (l) { return l.map(function (v, i) { return far ? (i % 2 ? y + l[i - 1] : x - l[i + 1]) : (i % 2 ? y + v : x + v); }); }; K.ctx.save(); K.ctx.globalAlpha = a; P.poly(INK, q([-17, -8, 1, -8, 1, -17, 21, 0, 1, 17, 1, 8, -17, 8])); P.poly('#ffd24a', q([-15, -6, 3, -6, 3, -12, 17, 0, 3, 12, 3, 6, -15, 6])); K.ctx.restore();
  }
  function OVER(o, K) {
    WAYIN(o, K);
    var P = K.pen, a = o.turn ? 1 - o.turn.t / 50 : o.warn > 0 ? Math.min(1, (WARN - o.warn) / 12) : 0, dir = o.turn ? o.turn.dir : o.warnDir; if (!(a > 0) || !o.inside && !(o.turn && o.turn.who)) return; var g = K.ctx, x = K.cx() - K.camX, y = K.cy(), R = 40, n = 14, b = o.t / 10 * dir; g.save(); g.globalAlpha = a; for (var s = 0; s < 2; s++) { for (var i = 0; i < n; i++) { var w = b % 0.35 + s * Math.PI + dir * i / n * 2.1 - 0.4; P.disc(s < 0 ? INK : 'rgba(28,20,40,.7)', x + Math.cos(w) * R, y + Math.sin(w) * R, 3); } for (i = 0; i < n; i++) { w = b % 0.35 + s * Math.PI + dir * i / n * 2.1 - 0.4; P.disc('#ffd24a', x + Math.cos(w) * R, y + Math.sin(w) * R, 2); } w += dir * 0.12; var hx = x + Math.cos(w) * R, hy = y + Math.sin(w) * R, tx = -Math.sin(w) * dir, ty = Math.cos(w) * dir; P.poly(INK, [hx + tx * 10, hy + ty * 10, hx - ty * 9 - tx * 3, hy + tx * 9 - ty * 3, hx + ty * 9 - tx * 3, hy - tx * 9 - ty * 3]); P.poly('#ffd24a', [hx + tx * 7, hy + ty * 7, hx - ty * 6 - tx * 2, hy + tx * 6 - ty * 2, hx + ty * 6 - tx * 2, hy - tx * 6 - ty * 2]); }
    g.restore(); if (o.turn && o.turn.who) K.drawBubble(x, y, 16 + Math.sin(o.t / 8)); else if (o.warn > 0) { var r = Math.sin(o.warn / 3) * 0.5; P.poly('#ffd24a', [x - 7 + r * 6, y - 26, x - 4, y - 36, x + 4, y - 36, x + 7 + r * 6, y - 26]); P.disc('#ffd24a', x, y - 36, 4); P.disc(INK, x - r * 8, y - 25, 2); }
  }
  /* a small plan of the ship in the corner: it turns with her. The dot is him, the star is the bridge */
  /* (held upright the picture is shown bigger than the screen and glides to and fro: the plan stays at the edge of what he sees) */
  function edge(o, K) { var c = K.ctx.canvas, t = c && c.style ? c.style.transform : '', m; if (t !== o.edgeT) { o.edgeT = t; m = /translate\((-?[\d.]+)px.*scale\(([\d.]+)\)/.exec(t); o.edge = m && c.clientWidth ? (1 - m[1] / c.clientWidth) / m[2] : 1; } return Math.min(1, o.edge || 1) * K.W; }
  function PLAN(o, K) {
    if (o.hud < 0.05) return; var P = K.pen, g = K.ctx, s = 11, x = edge(o, K) - 34, y = K.camY + (K.H > 260 ? 66 : 52), L = [['h', 'i'], ['i', 'f'], ['f', 'e'], ['e', 'd'], ['d', 'a'], ['a', 'b'], ['b', 'c']]; g.save(); g.globalAlpha = o.hud * 0.95; g.translate(x, y); P.disc('rgba(16,18,44,.72)', 0, 0, 27); P.disc('rgba(16,18,44,.5)', 0, 0, 25); g.rotate(o.ang); for (var i = 0; i < 9; i++) { var l = LET[i], X = (i % 3 - 1) * (s + 1), Y = (Math.floor(i / 3) - 1) * (s + 1); P.R(l === 'g' ? '#3a4668' : o.been[l] ? '#6fd0d8' : '#a8b8d0', X - 5, Y - 5, 10, 10); if (l === 'c') P.star('#ffd24a', X, Y, 3); }
    L.forEach(function (q) { var a = IX(q[0]), b = IX(q[1]), X = ((a % 3 - 1) + (b % 3 - 1)) / 2 * (s + 1), Y = ((Math.floor(a / 3) - 1) + (Math.floor(b / 3) - 1)) / 2 * (s + 1); P.R(o.been[q[0]] ? '#6fd0d8' : '#a8b8d0', X - 2, Y - 2, 4, 4); }); var p = toShip(o, K.cx(), K.cy()); P.disc(INK, p[0] / STEP * (s + 1), p[1] / STEP * (s + 1), 3); P.disc('#ff5a4a', p[0] / STEP * (s + 1), p[1] / STEP * (s + 1), 2); g.restore();
  }
  /* Zoe's boat on the water, and in the end her kite */
  function BOAT(o, K) {
    if (!K.seen(o.zoe - 70, 300)) return; var P = K.pen, x = o.zoe - K.camX, y = SURF + 1 + Math.sin(o.t / 38) * 1.6; K.person('zoe', o.zoe + 2, y - 1, { wave: o.t % 400 < 120, name: 'ZOE' }); A.dinghy(P, Math.round(x - 22), Math.round(y + 5), 46, '#ffb04a', '#fff4e2'); P.R('#8a5432', x + 12, y - 4, 20, 2);
    if (o.done > 200) { var kx = (61 * T + 8) - K.camX, ky = -47 * T - 11 + Math.sin(o.t / 30) * 2; P.ln('rgba(255,255,255,.7)', x + 6, y - 16, kx, ky + 8, 1); P.poly(INK, [kx, ky - 15, kx + 12, ky - 3, kx, ky + 13, kx - 12, ky - 3]); P.poly('#ff7ab0', [kx, ky - 13, kx + 10, ky - 3, kx, ky - 3]); P.poly('#ffd86a', [kx, ky - 13, kx - 10, ky - 3, kx, ky - 3]); P.poly('#6ad8e0', [kx - 10, ky - 3, kx, ky + 11, kx, ky - 3]); P.poly('#ff9a5a', [kx + 10, ky - 3, kx, ky + 11, kx, ky - 3]); }
  }
  /* the column of bubbles, and above the sea a fountain */
  function GEYSER(o, K) {
    if (!K.seen(GX - 80, 160)) return; var P = K.pen, g = K.ctx, x = GX - K.camX, f = Math.min(1, o.geyser / 60), y0 = SURF - (SURF - TOP) * f, i, t = o.t, y; g.save(); g.globalAlpha = 0.5; for (y = SURF + 4; y < (R0 + 10) * T; y += 4) { var w = GW * 0.8 + Math.sin(y / 14 + t / 5) * 5; P.R('rgba(220,250,255,.35)', x - w, y, w * 2, 4); } g.globalAlpha = 1; for (i = 0; i < (K.lite ? 14 : 34); i++) { var h = K.hash(i, 3), q = ((t * (2.4 + h % 3) + h % 400) % 400) / 400; y = (R0 + 10) * T - q * ((R0 + 10) * T - SURF); K.drawBubble(x + Math.sin(i * 2.4 + t / 22) * (12 + i % 5 * 7), y, 2 + h % 5); }
    if (f > 0) { for (y = SURF; y > y0; y -= 3) { var a = (SURF - y) / (SURF - TOP), w2 = 24 + a * 8 + Math.sin(y / 9 + t / 3) * 3; P.R('#8fdcec', x - w2 - 2, y, w2 * 2 + 4, 3); P.R('#d8f8ff', x - w2 + 3, y, w2 * 2 - 6, 3); P.R('#ffffff', x - w2 * 0.45 + Math.sin(y / 7 + t / 2) * 4, y, w2 * 0.8, 3); } for (i = 0; i < 22; i++) { var u = i / 22 * 6.28 + t / 30, k = 28 + Math.sin(t / 7 + i * 2) * 9; P.disc(i % 3 ? '#ffffff' : '#c8f4ff', x + Math.cos(u) * k, y0 + Math.sin(u) * 6 - Math.abs(Math.sin(t / 11 + i)) * 5, 5 + i % 4); } for (i = 0; i < 12; i++) { q = (t * 1.6 + i * 37) % 90 / 90; P.disc('#e8fcff', x + (i % 2 ? 1 : -1) * (24 + q * 30 + i % 4 * 4), y0 + q * q * 170, 2); } } g.restore();
  }
  /* the walls of the bowl are an old reef: shells and corals of long ago in the stone, and holes with somebody at home */
  var STONE = [['conch', 22, -14], ['brain', 27, -10], ['star', 30, -16], ['eyes', 31, -11], ['fish', 27, -3], ['brain', 31, -5], ['eyes', 31, 3], ['conch', 36, 4], ['star', 39, 9], ['fish', 44, 13], ['eyes', 20, -6], ['shell', 24, 0], ['shell', 33, 10], ['conch', 83, -27], ['eyes', 82, -16], ['brain', 87, -20], ['fish', 84, -8], ['star', 88, -10], ['shell', 81, -2], ['conch', 85, 2], ['eyes', 78, 6], ['brain', 82, 9], ['shell', 86, -34], ['brain', 78, -29], ['star', 81, -37], ['shell', 95, -36], ['fish', 92, -38], ['eyes', 90, -27], ['star', 94, -20]];
  function FOSSILS(o, K) {
    var P = K.pen; STONE.forEach(function (q, n) { var X = q[1] * T + 8, y = q[2] * T + 8; if (!K.seen(X - 24, 48) || y < K.camY - 30 || y > K.camY + K.H + 30) return; var x = K.X(X), D = 'rgba(38,52,74,.5)', L = 'rgba(255,255,255,.3)', i, a, r;
      if (q[0] === 'conch') { for (i = 0; i < 26; i++) { a = i * 0.42; r = 2 + i * 0.62; P.R(D, x + Math.cos(a) * r - 1, y + Math.sin(a) * r - 1, 3, 3); P.R(L, x + Math.cos(a) * r, y + Math.sin(a) * r + 2, 2, 1); } }
      if (q[0] === 'brain') { for (i = 0; i < 5; i++) for (a = -12; a < 13; a += 2) if (a * a + Math.pow(i * 5 - 10, 2) < 170) { P.R(D, x + a, y + i * 5 - 10 + Math.round(Math.sin(a / 2.4 + i) * 1.6), 2, 2); P.R(L, x + a, y + i * 5 - 8 + Math.round(Math.sin(a / 2.4 + i) * 1.6), 2, 1); } }
      if (q[0] === 'star') for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.57 + n; P.ln(D, x, y, x + Math.cos(a) * 11, y + Math.sin(a) * 11, 4); P.ln(L, x, y + 1, x + Math.cos(a) * 8, y + 1 + Math.sin(a) * 8, 1); }
      if (q[0] === 'shell') for (i = -4; i <= 4; i++) { a = -1.57 + i * 0.3; P.ln(D, x, y + 8, x + Math.cos(a) * 15, y + 8 + Math.sin(a) * 15, 2); if (i % 2) P.R(L, x + Math.cos(a) * 12, y + 8 + Math.sin(a) * 12, 2, 1); }
      if (q[0] === 'fish') { P.ln(D, x - 14, y, x + 12, y, 2); for (i = 0; i < 6; i++) { r = 7 - Math.abs(i - 2) * 1.4; P.ln(D, x - 7 + i * 3, y - r, x - 9 + i * 3, y + r, 1); } P.poly(D, [x - 14, y, x - 20, y - 6, x - 20, y + 6]); P.poly(D, [x + 11, y - 5, x + 18, y, x + 11, y + 5]); }
      if (q[0] === 'eyes') { P.oval('#22304a', x, y, 13, 9); P.oval('#141c34', x, y + 1, 10, 6); a = (K.cx() - X) > 0 ? 1 : -1; if ((o.t + n * 67) % 230 > 9) [-4, 4].forEach(function (d) { P.disc('#ffe89a', x + d, y, 3); P.R('#141c34', x + d - 1 + a, y - 1, 2, 3); }); } });
  }
  /* the top of the cliff: flowers hang over the edge. And there is a path */
  function GARDEN(o, K) {
    if (K.camY > -20 * T || !K.seen(73 * T, 43 * T)) return; var P = K.pen, i, j, y0 = -41 * T;
    for (i = 0; i < 30; i++) { var x = 73 * T + 3 + i * 23 + (i * 7) % 9, n = 3 + (i * 5) % 9; if (!K.seen(x - 10, 20)) continue; for (j = 0; j < n; j++) { var w = Math.sin(o.t / 60 + i + j * 0.3) * j * 0.25, X = K.X(x + w + Math.sin(j * 1.3 + i) * 2), Y = y0 + 3 + j * 6; P.R('#3f8a4a', X, Y, 2, 7); P.oval(j % 2 ? '#5aa85a' : '#4a9850', X + (j % 2 ? 3 : -2), Y + 3, 3, 2); if ((i + j) % 3 === 0 || j === n - 1) { P.disc(i % 3 ? '#e8468a' : '#ff9a5a', X + 1, Y + 5, 3); P.R(i % 3 ? '#ff9ac8' : '#ffd8a0', X, Y + 3, 2, 2); } } }
    var s = K.X(95 * T); P.R('#6a4430', s + 9, y0 - 26, 3, 27); P.R(INK, s - 5, y0 - 38, 34, 15); P.R('#fff4e2', s - 4, y0 - 37, 32, 13); P.text('PATH', s, y0 - 34, '#2f5a8a', 1); P.poly('#d8382c', [s + 18, y0 - 34, s + 26, y0 - 31, s + 18, y0 - 28]);
    if (o.done > 60) K.person('mom', 81 * T, y0, { wave: o.t % 300 < 90 });
  }
  /* ---- the world above: the sea far out, islands, clouds (the engine's own picture sinks too far down in so deep a level) ----------------------------------------- */
  function VISTA(o, K) {
    var top = K.camY, s = SURF - top; if (s < 6) return; var g = K.ctx, P = K.pen, hz = Math.round(SURF - 26 - Math.max(0, s - 90) * 0.12), im = bake(K, 'far', 720, 330, function (P, W, H2, paper) { var r = P.rnd(12), i; P.fadeV(0, 0, W, 292, paper ? ['#4fb0e0', '#8fd4ee', '#d4f2f4', '#fff2d8'] : ['#3f9fdc', '#7fcbee', '#c0ecf4', '#f4f8e4']); A.sun(P, 330, 120, 13); for (i = 0; i < 9; i++) A.cloud(P, i * 80 + r(30), 60 + r(170), 50 + r(60)); for (i = 0; i < 4; i++) { var x = i * 180 + r(60), w = 60 + r(60); A.isle(P, x, 292, w, '#58a884'); for (var k = 0; k < 3; k++) A.palm(P, x + w * (0.3 + k * 0.18), 288, 13 + r(6), r(-4, 4), { leaf: '#3f8a6a' }); } A.water(P, W, 292, 330, ['#5fd4e0', '#2ba6c6'], 4); A.sloop(P, 90, 300, 0.5, {}); A.sloop(P, 470, 303, 0.7, { stripe: '#2f9a9a' }); });
    /* (held upright the picture goes on above camY: the sky does too) */
    g.save(); g.beginPath(); g.rect(0, top - 400, K.W, s + 400); g.clip(); var x = -((K.camX * 0.12) % 720), sky = K.paper ? '#4fb0e0' : '#3f9fdc', Y = hz - 292; for (var i = 0; i < 12; i++) P.R(P.mix(sky, '#2f78b8', i / 11), 0, Y - (i + 1) * 40, K.W, 41); P.R('#2f78b8', 0, Y - 1200, K.W, 721); for (; x < K.W; x += 720) g.drawImage(im, Math.round(x), hz - 292); g.restore();
  }
  function OUTSIDE() {
    var A = typeof self === 'undefined' || !self.KV_SEA ? null : self.KV_SEA.art, INK = '#1c1428';
    var reef = function (c, r, w, f) { return { at: [c, r], w: w, h: 1, m: [30, 70, 30, 60], in: 'mid', paint: f }; };
    return [
      { at: [0, -35], w: 180, h: 1, m: [20, 130, 20, 4], in: 'mid', paint: function (P) { A.palm(P, 30, 1, 92, 20); A.palm(P, 8, 1, 66, -10); P.R(INK, 92, -22, 22, 23); P.R('#3f9fd0', 93, -21, 20, 21); P.R('#ffffff', 93, -21, 20, 6); P.R('#d8f0ff', 95, -13, 6, 1); P.R(INK, 90, -25, 26, 4); P.R('#ffffff', 91, -24, 24, 2); } },
      { at: [6, -35], w: 80, h: 1, m: [10, 90, 10, 4], in: 'mid', paint: function (P) { P.ln('#e8e0d0', 14, 0, 18, -40, 2); for (var i = 0; i < 8; i++) P.poly(i % 2 ? '#ffffff' : '#ff7a9a', [18, -46, -10 + i * 7, -34, -3 + i * 7, -34]); P.poly('#ffd86a', [40, 0, 78, 0, 74, -3, 44, -3]); for (i = 0; i < 6; i++) P.R(i % 2 ? '#ff9a5a' : '#fff0c0', 42 + i * 6, -3, 4, 3); } },
      reef(15, -31, 80, function (P) { A.brain(P, 6, 2, 12); A.fan(P, 34, 20, 40, '#a25ad8', 4); A.tubes(P, 58, 44, 30, '#ff7ab0', 4); }),
      reef(22, -24, 60, function (P) { A.stag(P, 8, 2, 30, '#ffb35a'); A.barrel(P, 36, 26, 20, 24, '#b8604a'); A.fan(P, 58, 44, 44, '#e85a8a', -4); }),
      reef(27, -21, 100, function (P) { A.table(P, 8, 0, 40, '#d8925a'); A.brain(P, 46, 0, 13, '#8ac85a'); A.tubes(P, 78, 0, 34, '#8a7ae0', 5); A.star(P, 60, -3); A.stag(P, 100, 0, 28, '#ff8a6a'); }),
      /* an arrow of white stones, and Zoe's sign */
      { at: [31, -21], w: 48, h: 1, m: [6, 40, 6, 2], in: 'mid', paint: function (P) { P.R(INK, 20, -34, 4, 35); P.R('#b0764a', 21, -34, 2, 34); P.R(INK, 0, -38, 44, 18); P.R('#fff4e2', 1, -37, 42, 16); P.text('SHIP', 5, -33, '#2f5a8a', 1); P.poly('#d8382c', [31, -31, 41, -31, 36, -23]); P.R('#d8382c', 34, -35, 4, 5); } },
      reef(36, 0, 60, function (P) { A.rock(P, 10, 4, 30, 18, '#5f8aa0'); A.fan(P, 24, 10, 38, '#ff7a9a', 5); }),
      reef(47, 11, 320, function (P) { A.brain(P, 20, 36, 15, '#e0a24a'); A.tubes(P, 54, 46, 26, '#ff7ab0', 5); A.fan(P, 100, 50, 34, '#a25ad8', 3); A.conch(P, 134, 50); A.stag(P, 214, 50, 26, '#ffb35a'); A.brain(P, 262, 42, 13, '#8ac85a'); A.tubes(P, 296, 34, 24, '#6ad8b0', 4); }),
      reef(74, 0, 80, function (P) { A.tubes(P, 14, 6, 34, '#ffb04a', 4); A.brain(P, 40, -28, 12, '#e87ab0'); }),
      /* on the cliff: grass, a picnic, flags */
      { at: [78, -41], w: 330, h: 1, m: [20, 120, 30, 4], in: 'mid', paint: function (P) { A.palm(P, 40, 1, 88, 18); A.palm(P, 300, 1, 104, -20); A.palm(P, 326, 1, 74, 12); P.R('#e85a6a', 84, -3, 70, 4); for (var i = 0; i < 9; i++) P.R('#ffffff', 86 + i * 8, -3, 4, 4); P.R(INK, 100, -16, 26, 14); P.R('#c08a52', 101, -15, 24, 12); P.R('#e8b88a', 101, -15, 24, 2); P.R(INK, 108, -20, 10, 5); P.R('#fff4e2', 134, -8, 8, 5); P.oval('#e87a5a', 138, -9, 5, 3); } }
    ];
  }
  /* the stone lies in layers, one flood after the other: thin wavy lines, darker and lighter bands */
  function LAYERS(P, x0, y0, c, wet) {
    for (var n = Math.floor((y0 - 40) / 38); n <= (y0 + 40) / 38; n++) for (var x = 0; x < 16; x += 2) { var y = Math.round(n * 38 + Math.sin((x0 + x) / 43 + n * 1.9) * 6 + Math.sin((x0 + x) / 15 + n) * 1.6 - y0), h = 5 + (((n * 5) % 7) + 7) % 7; for (var q = Math.max(0, y); q < Math.min(16, y + h); q++) if (y0 + q > -41 * T + 5) P.R(P.fade(n % 2 ? (wet ? '#2c4a6e' : '#a8845a') : '#ffffff', n % 2 ? 0.2 : 0.16), x, q, 2, 1); if (y + h >= 0 && y + h < 16) P.R(P.fade(wet ? '#1c3454' : '#7a5a3a', 0.32), x, y + h, 2, 1); }
  }
  /* what a tall picture shows under the bowl: more of the same rock, darker and darker, with cracks and small lights of things that live in the dark */
  function UNDER(o, K) {
    if (K.camY + K.H < 238) return; var P = K.pen, x, im = bake(K, 'under', 512, 260, function (P, W, H2, paper) { var i, k, c; for (k = 0; k < 17; k++) for (i = 0; i < 32; i++) { c = P.mix(paper ? '#5d8a9c' : '#567f96', '#1c2a50', Math.min(1, k / 13 + ((i * 7 + k * 13) % 5) * 0.012)); P.R(c, i * 16, k * 16, 16, 16); for (var h = 0; h < 4; h++) { var s = K.hash(i * 4 + h, k); if (s % 5 === 0) continue; P.R(P.lit(c, -0.34), i * 16 + (s % 12), k * 16 + (s >> 4) % 13, 3 + s % 2, 2); P.R(P.lit(c, 0.16), i * 16 + (s % 12), k * 16 + (s >> 4) % 13 + 2, 3 + s % 2, 1); } } for (k = 0; k < 7; k++) for (x = 0; x < W; x += 2) { var y = 10 + k * 36 + Math.sin(x / W * 12.566 + k * 1.9) * 7; P.R(P.fade(k % 2 ? '#ffffff' : '#101a3c', k % 2 ? 0.07 : 0.2), x, y, 2, 8); } });
    for (x = -((K.camX | 0) % 512); x < K.W; x += 512) K.ctx.drawImage(im, x, 238); if (K.camY + K.H > 496) P.R('#1c2a50', 0, 496, K.W, K.camY + K.H - 496);
  }
  SEA.place(306, { water: 'deep', sun: [280, 40] }, function (scene, A) {
    /* sand on top; under it, and all along the walls of the bowl, old coral rock. Where they meet the line runs on from block to block */
    var sand = scene.tile, line = function (x) { var c = x / T, y = c < 12 ? -35 : c < 25 ? -46 + c : -21; return y * T + 50 + Math.sin(x / 31) * 9 + Math.sin(x / 13 + 2) * 4 + Math.pow(Math.max(0, 24 - c), 2) * 3; };
    scene.tile = function (P, t, tx, ty, i) {
      if (t === 7 || i.slope || tx < 13) return sand(P, t, tx, ty, i); var x0 = tx * T, y0 = ty * T, l = tx < 41 ? line(x0 + 8) : -9999; if (y0 + 16 < l - 8) return sand(P, t, tx, ty, i);
      var q = (((tx * 7 + ty * 13) % 5) + 5) % 5, c = i.wet ? P.mix(['#9db8ae', '#97b2ab', '#a2bcaf', '#94afab', '#9ab4a9'][q], '#547590', Math.min(0.62, Math.max(0, (ty + 24) / 56))) : ['#e2d2ac', '#dccca8', '#dfcfa6', '#d9c8a2', '#e0d0ae'][q]; A.limestone(P, tx, ty, i, { c: c, top: i.wet ? '#6fb48a' : '#8cc06a' }); LAYERS(P, x0, y0, c, i.wet);
      if (y0 < l + 20 && tx < 41) for (var x = 0; x < 16; x += 2) { var h = Math.round((line(x0 + x) - y0) / 2) * 2; if (h > 0) { P.R('#f8ecd2', x, 0, 2, Math.min(16, h)); if (h < 16) { P.R('#d6c8a8', x, h - 2, 2, 2); P.R(P.lit(c, -0.3), x, h, 2, 2); } } } return true;
    };
    scene.floor = { dry: '#567f96', wet: '#567f96' }; return scene;
  });
})();
