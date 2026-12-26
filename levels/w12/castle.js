/* WORLD 12, THE BAHAMAS. 12-castle THE BLUE HOLE (Dean's Blue Hole, Long Island: 202 metres). The way is DOWN: one block is one metre, from the beach to 202.
   The light goes with him: glow jellies are his lamp, and what sleeps down there opens when he brings light, so he says good morning all the way to the bottom.
   Zoe counts on her radio as far as her line goes (60). Then he is alone, and something down there breathes. It is an old octopus in Glitchy's wires: five arms,
   five knots, no hitting. Then she carries them up.
   HOW IT IS BUILT. A level has 85 rows, this hole has 202. So it stands here in three pieces side by side (SHAFT) and the way up in a fourth; where two pieces
   meet they are the same, and he and the picture change over between two frames (hop). Everything of this level is written in the hole's own numbers: u (column of
   the hole, 0..75) and m (metres = rows under the surface). The rock is painted by this file from the same map the ground is cut from (paint), in both looks. */
(function () {
  /* ---- THE MAP OF THE HOLE: 1 rock, 0 open. It is cut out like a cave: R a block, E a round hall */
  const N = 76, M0 = -12, M1 = 216, PW = 84, DM = [58, 126, 196, 58];   /* PW: columns from one piece to the next; DM: row = m - DM */
  const at = (u, m) => (m - M0) * N + u;
  function cutter() {
    const g = new Uint8Array(N * (M1 - M0)).fill(1), put = (u, m, v) => { if (u >= 0 && u < N && m >= M0 && m < M1) g[at(u, m)] = v; };
    return { g: g, put: put, R(v, u0, m0, u1, m1) { for (let m = m0; m <= m1; m++) for (let u = u0; u <= u1; u++) put(u, m, v); }, E(v, uc, mc, ru, rm) { for (let m = Math.floor(mc - rm); m <= mc + rm; m++) for (let u = Math.floor(uc - ru); u <= uc + ru; u++) if (Math.pow((u - uc) / ru, 2) + Math.pow((m - mc) / rm, 2) <= 1) put(u, m, v); } };
  }
  function top(q) {   /* the beach, the cliff, the neck: the first twenty metres */
    q.R(0, 0, M0, 75, -2); q.R(0, 19, -1, 52, 0); q.R(1, 53, -7, 75, 0); q.R(1, 59, -8, 75, -8); q.R(1, 52, -3, 52, 0);
    q.R(0, 26, 1, 50, 20); q.R(1, 26, 7, 28, 9); q.R(1, 26, 8, 30, 8); q.R(1, 48, 13, 50, 16); q.R(1, 46, 14, 50, 14); q.R(1, 26, 16, 27, 18); q.R(0, 51, 2, 51, 4);
    q.R(0, 51, 5, 54, 6); q.R(0, 54, 7, 56, 9); q.R(0, 53, 9, 59, 11);   /* the little cave one sees from the line: its door is above */
  }
  const MAP = (() => {
    const q = cutter(), R = q.R, E = q.E; top(q);
    E(0, 38, 42, 30, 23.5); R(0, 27, 18, 49, 22);                                               /* the great hall under the neck */
    R(1, 6, 30, 19, 30); R(1, 6, 31, 21, 31); R(1, 6, 32, 15, 33); R(1, 58, 35, 70, 35); R(1, 56, 36, 70, 36); R(1, 62, 37, 70, 37); R(1, 55, 23, 57, 27); R(1, 56, 28, 56, 29); R(1, 18, 23, 19, 26);
    for (let i = 0; i < 28; i++) { R(1, 6 + i, Math.round(56 + i * 0.28), 6 + i, 72); R(1, 70 - i, Math.round(55 + i * 0.32), 70 - i, 72); }
    R(1, 0, 42, 11, 56); R(1, 12, 44, 12, 51); R(0, 3, 47, 9, 50); R(0, 4, 46, 8, 46); R(0, 5, 51, 9, 54); R(0, 10, 52, 15, 54);   /* the cave of the first jelly: air under its roof, a dry ledge, the door is under water */
    R(0, 34, 58, 42, 76);                                                                        /* the way down */
    E(0, 38, 80, 21, 8); R(0, 56, 76, 62, 80); R(1, 18, 87, 60, 90); R(0, 21, 84, 25, 96);       /* the black hall */
    E(0, 22, 98, 15, 5); R(0, 34, 96, 50, 100); E(0, 58, 100, 11, 8); R(0, 64, 90, 70, 94); R(1, 46, 107, 72, 110); R(0, 56, 104, 60, 114);
    E(0, 52, 118, 14, 5.2); R(0, 64, 116, 70, 118); R(1, 66, 119, 71, 121); R(2, 66, 116, 66, 118); R(0, 33, 117, 40, 120);                 /* send the light: one */
    E(0, 28, 121, 7, 8); R(1, 20, 112, 36, 113); R(0, 27, 108, 29, 114); R(0, 26, 106, 30, 108); R(2, 27, 112, 29, 112); R(0, 26, 127, 30, 134);                    /* two */
    E(0, 32, 138, 15, 4.6); R(0, 12, 137, 19, 139); R(2, 17, 137, 17, 139); R(1, 10, 140, 18, 142); R(0, 45, 137, 52, 139); R(2, 47, 137, 47, 139); R(1, 46, 140, 54, 142); R(0, 29, 140, 33, 151);   /* three */
    R(0, 29, 149, 42, 151); R(0, 36, 145, 45, 148); R(0, 37, 144, 44, 144); R(1, 42, 148, 46, 148); R(0, 43, 149, 48, 151);    /* the dry cave: air, a ledge, the second flag */
    R(0, 44, 151, 49, 162); R(0, 40, 154, 43, 156); R(0, 50, 157, 53, 159); R(0, 25, 159, 49, 162); R(0, 31, 156, 34, 158); R(0, 37, 163, 39, 165);    /* where the water breathes: a shaft, a tunnel, a shaft, and holes to wait in */
    R(0, 24, 160, 30, 184); R(0, 31, 167, 35, 170); R(0, 33, 164, 38, 166); R(1, 36, 167, 38, 170); R(0, 20, 172, 23, 174); R(0, 31, 177, 34, 179); R(0, 25, 152, 27, 158);
    E(0, 38, 193, 29, 12.5); R(0, 14, 190, 62, 202); R(1, 0, 203, 75, 215); R(0, 41, 170, 53, 184); R(0, 43, 164, 51, 170); R(0, 62, 187, 71, 189); R(1, 72, 184, 75, 192); R(1, 66, 190, 71, 192); R(2, 66, 187, 66, 189);   /* her cave, and the chimney over it */
    return q.g;
  })();
  /* the way up: her cave and its chimney as they are, then the wide open middle of the hole, and at the top the beach on the other side */
  const UPMAP = (() => {
    const q = cutter(), w = (m) => 12 + Math.sin(m / 8.5) * 3 + Math.sin(m / 3.7 + 1) * 1.6, c = (m) => (m > 150 ? 47 : m > 128 ? 47 - (150 - m) * 9 / 22 : 38); q.E(0, 38, 42, 30, 23.5);
    for (let m = 20; m < 172; m++) for (let u = 0; u < N; u++) if (Math.abs(u - c(m)) < Math.min(w(m), m > 156 ? 4 + Math.max(0, 164 - m) : 99)) q.put(u, m, 0);
    const t = cutter(); top(t); for (let m = M0; m < 21; m++) for (let u = 0; u < N; u++) q.g[at(u, m)] = t.g[at(N - 1 - u, m)];
    for (let m = 164; m < M1; m++) for (let u = 0; u < N; u++) q.g[at(u, m)] = MAP[at(u, m)]; return q.g;
  })();
  /* the ground of the level: a flat line at one metre (and the two beaches), then what is missing and what is too much, as blocks */
  const heights = [], solid = [], open = [], COLS = PW * 4;
  for (let c = 0; c < COLS; c++) { const s = Math.floor(c / PW), u = c % PW; let m = 1; if (s === 0) m = u < 19 ? -1 : u < 23 ? -1 + (u - 18) / 2 : 1; if (s === 3) m = u < 53 ? 1 : u < 57 ? 1 - (u - 52) / 2 : -1; heights.push((m - 58) * 16); }
  for (let s = 0; s < 4; s++) for (const [want, list] of [[1, solid], [0, open]]) {
    let old = []; for (let r = -70; r < 15; r++) {
      const m = r + DM[s], G = s === 3 ? UPMAP : MAP, now = []; let from = -1;
      for (let u = 0; u <= PW; u++) { const ground = u < PW && r >= Math.round(heights[s * PW + u] / 16), rock = u < PW && (u < N ? G[at(u, m)] : m > -2 ? 1 : 0), slope = m < 1 && (s === 0 && u > 18 && u < 23 || s === 3 && u > 52 && u < 57), hit = u < PW && !slope && (want ? rock && !ground : !rock && ground); if (hit && from < 0) from = u; if (!hit && from >= 0) { now.push([s * PW + from, r, s * PW + u - 1, r]); from = -1; } }
      old = now.map((q) => { const o = old.find((p) => p[0] === q[0] && p[2] === q[2]); if (o) { o[3] = r; return o; } list.push(q); return q; });
    }
  }
  /* the candles: [u, m, piece] */
  const CANDLES = [].concat(
    [[12, -3], [14, -3], [16, -3], [36, 4], [36, 8], [36, 12], [36, 16], [36, 20], [52, 5], [55, 8], [30, 27], [26, 30], [22, 34], [20, 38], [19, 42], [17, 46], [15, 50], [12, 53], [46, 26], [51, 30], [55, 33], [60, 33], [64, 33], [61, 39], [54, 42], [47, 45]].map((q) => [q[0], q[1], 0]),
    [[38, 76], [38, 79], [46, 78], [53, 77], [59, 78], [23, 89], [23, 92], [23, 95], [18, 97], [12, 96], [17, 101], [36, 98], [39, 98], [54, 97], [58, 96], [66, 95], [58, 109], [58, 112], [58, 115], [48, 116]].map((q) => [q[0], q[1], 1]),
    [[40, 150], [45, 150], [46, 153], [46, 156], [51, 158], [42, 155], [42, 161], [37, 161], [32, 158], [27, 165], [27, 168], [34, 169], [21, 173], [27, 176], [27, 179], [33, 178], [15, 191], [60, 193]].map((q) => [q[0], q[1], 2])
  );
  const SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  const C = (s, u) => s * PW + u, RW = (s, m) => m - DM[s], cell = (s, u, m) => [C(s, u), RW(s, m)];

  KinanLevels.register({
    id: '12-castle', world: 12, slot: 11, name: 'THE BLUE HOLE', theme: 309, up: 70, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: COLS, heights: heights, solid: solid, open: open,
    spawn: { col: 3, row: RW(0, -2) }, goal: { col: C(3, 72), row: RW(3, -2) }, s2checkpoints: [[3, RW(0, -1)], cell(0, 4, 51), cell(2, 43, 148), cell(2, 37, 167)],
    candles: CANDLES.map((q) => cell(q[2], q[0], q[1])), goldenCandle: { col: C(1, 67), row: RW(1, 92) },
    secrets: [{ kind: 'visible', col: C(0, 57), row: RW(0, 10), prize: 'heart+candles' }, { kind: 'hidden', col: C(1, 67), row: RW(1, 92), prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: C(2, 26), row: RW(2, 152), prize: 'heart+candles' }],
    talk: [
      [4, 'DAD', 'A day at the hole! It is a HOLE-iday.'],
      [5, 'KINAN', 'Good morning, Dr. Nia! It is still nearly night.'],
      [9, 'DR. NIA', 'Good morning, Kinan. You came to see the hole. It is best before breakfast. So is everything.'],
      [12, 'ANNIE', 'My scanner says Glitchy is right at the bottom. It also says: bring a snack.'],
      [15, 'DR. NIA', 'Somebody very old lives down there. In nineteen years I have seen one arm. It waved.'],
      [16, 'DR. NIA', 'Take my little lamp. And if you meet somebody asleep: light first, then good morning.'],
      [C(3, 60), 'DAD', 'So that is the HOLE story.'],
      [C(3, 64), 'MOM', 'My chair! It has been to the bottom of the sea, and it looks more rested than I do.'],
      [C(3, 68), 'DR. NIA', 'Nineteen years. One arm. You were gone for ten minutes and she BROUGHT you home.']
    ],
    sea: {
      water: [[0, RW(0, 0), C(0, 83), 14], [C(1, 0), -70, C(1, 83), 14], [C(2, 0), -70, C(2, 83), 14], [C(3, 0), RW(3, 0), C(3, 83), 14]],
      air: [[3, RW(0, 45), 9, RW(0, 50)], [57, RW(0, 37), 66, RW(0, 38)], [C(2, 36), RW(2, 144), C(2, 45), RW(2, 147)], [C(2, 33), RW(2, 164), C(2, 38), RW(2, 166)]],
      hide: [[0, -70, COLS + 60, 14]], goggles: true, breath: 1.35,
      folk: [[6, RW(0, -2), 'dad'], [11, RW(0, -2), 'mom'], [14, RW(0, -2), 'annie'], [17, RW(0, -2), 'nia', { wave: true }], [C(3, 57), RW(3, -2), 'zoe', { wave: true }], [C(3, 63), RW(3, -2), 'mom'], [C(3, 67), RW(3, -2), 'dad'], [C(3, 69), RW(3, -2), 'nia', { wave: true }], [C(3, 74), RW(3, -2), 'annie']],
      fish: [[44, RW(0, 12), 'yellow', 6, 20], [30, RW(0, 36), 'silver', 14, 60], [50, RW(0, 40), 'blue', 9, 50], [24, RW(0, 25), 'striped', 5, 20], [C(3, 34), RW(3, 30), 'silver', 14, 40], [C(3, 44), RW(3, 18), 'yellow', 8, 24], [C(3, 32), RW(3, 9), 'blue', 7, 20]],
      bubbles: [[45, RW(0, 57), 300, 60], [27, RW(0, 57), 340, 200]],
      toys: [['hole-world', { at: [0, COLS - 1] }]]
    }
  });
  if (!SEA) return;

  /* ---- NUMBERS EVERY PAINTER HERE NEEDS --------------------------------------------------------------------------------------------- */
  const T = 16, HW = N * T, DEEP = 202 * T, TAU = 6.2832, A = SEA.art, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (a, n) => ((a % n) + n) % n, ease = (f) => f * f * (3 - 2 * f), lerp = (a, b, f) => a + (b - a) * f;
  const hash = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = (n ^ (n >>> 13)) * 1274126177; return (n ^ (n >>> 16)) >>> 0; };
  const rgb = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)], css = (q, a) => 'rgba(' + q.map(Math.round).join() + ',' + (a == null ? 1 : a) + ')';
  /* the colour of the water, one word every 20 metres */
  const WATER = ['#a5f3e0', '#3ccbd0', '#1a96c4', '#1469a8', '#0f4a8c', '#0c3772', '#0a2a60', '#0a2252', '#0b1c48', '#0c183f', '#0c1436'], WQ = WATER.map(rgb);
  const ramp = (list, d) => { const f = clamp(d / 200, 0, 1) * (list.length - 1), i = Math.min(list.length - 2, Math.floor(f)), k = f - i; return [0, 1, 2].map((n) => list[i][n] + (list[i + 1][n] - list[i][n]) * k); };
  /* the rock: [outline, shade, body, light, top] at some depths */
  const ROCK = [[0, '#7a6a52', '#c4b08a', '#e6d6b0', '#fff2d2', '#fffbe8'], [14, '#4a6468', '#86a09a', '#b8ccbe', '#dcecd8', '#f6fff0'], [34, '#27465c', '#4f7c8c', '#7fa9ae', '#a8d0c8', '#e4ffe8'], [60, '#16305a', '#305c84', '#4f86a4', '#7ab4c4', '#c4f4ee'], [96, '#0f1e48', '#2a3f78', '#46629e', '#7492c8', '#b4d8fa'], [140, '#160f3c', '#352f6c', '#544c94', '#8278c4', '#c8c0ff'], [202, '#1c0c38', '#40265e', '#653f84', '#9a66b0', '#e8b4e8']].map((q) => [q[0]].concat(q.slice(1).map(rgb)));
  const rock = (m) => { let i = 0; while (i < ROCK.length - 2 && m > ROCK[i + 1][0]) i++; const a = ROCK[i], b = ROCK[i + 1], f = clamp((m - a[0]) / (b[0] - a[0]), 0, 1); return [1, 2, 3, 4, 5].map((k) => [0, 1, 2].map((n) => a[k][n] + (b[k][n] - a[k][n]) * f)); };

  /* soft noise that joins up with itself, 256 x 256: a cell of n pixels */
  function noise(n, seed) { const w = 256 / n, p = new Float32Array(w * w), o = new Float32Array(65536); for (let i = 0; i < w * w; i++) p[i] = (hash(i, seed) % 1000) / 1000; for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const a = x / n, b = y / n, i = Math.floor(a), j = Math.floor(b), u = ease(a - i), v = ease(b - j), I = (i + 1) % w, J = (j + 1) % w; o[y * 256 + x] = lerp(lerp(p[j * w + i], p[j * w + I], u), lerp(p[J * w + i], p[J * w + I], u), v); } return o; }
  let NS = null; const ns = () => NS || (NS = [noise(32, 1), noise(8, 2), noise(4, 3), noise(64, 4)]), nz = (t, x, y) => t[((y & 255) << 8) | (x & 255)];
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  /* how deep in the rock (in blocks) every cell lies: 0 open, 1 at the edge, up to 6 */
  const inner = (g) => { const h = M1 - M0, o = new Uint8Array(g.length), get = (u, m) => (m < 0 ? 0 : m >= h ? 6 : o[m * N + clamp(u, 0, N - 1)]); for (let i = 0; i < g.length; i++) o[i] = g[i] === 1 ? 6 : 0; for (let k = 0; k < 6; k++) for (let m = 0; m < h; m++) for (let u = 0; u < N; u++) { const i = m * N + u; if (o[i]) o[i] = Math.min(o[i], 1 + Math.min(get(u - 1, m), get(u + 1, m), get(u, m - 1), get(u, m + 1), get(u - 1, m - 1) + 0.4 | 0, 6)); } return o; };
  const GRID = [{ g: MAP }, { g: UPMAP }], CH = 128; let CHUNKS = new Map(), madeFor = null;
  const cellAt = (G, u, m) => (m < M0 ? 0 : m >= M1 ? 1 : u < 0 ? (m < -1 ? 0 : 1) : u >= N ? (m < (G === GRID[1] ? -1 : -7) ? 0 : 1) : G.g[at(u, m)] === 1 ? 1 : 0);
  const beach = (k, x) => { if (k) x = HW - x; return x < 304 ? -16 : x < 368 ? -16 + (x - 304) / 2 : 16; };   /* the sand's line, in px */

  /* ---- ONE PIECE OF ROCK, 128 x 128, pixel by pixel from the map: rounded, grained, lit from above, darker inside; then what grows on it ---- */
  function* bake(k, cx, cy, paper) {   /* (row by row: what is not on the screen yet is painted a few rows in every picture) */
    const G = GRID[k], c = document.createElement('canvas'), glow = document.createElement('canvas'), n = CH + 2, X0 = cx * CH, Y0 = cy * CH, q = ns(); c.width = c.height = glow.width = glow.height = CH; if (!G.d) G.d = inner(G.g);
    const F = new Float32Array(n * n), D = new Float32Array(n * n); let any = false, u0 = -999, m0 = -999, a = 0, b = 0, e = 0, f = 0, da = 0, db = 0, de = 0, df = 0; const deepAt = (u, m) => (m < M0 ? 0 : m >= M1 ? 6 : u < 0 || u >= N ? (cellAt(G, u, m) ? Math.max(1, G.d[at(clamp(u, 0, N - 1), m)]) : 0) : G.d[at(u, m)]);
    for (let y = 0; y < n; y++) {
      yield; const Y = Y0 + y - 1, fy = Y / T - 0.5, m = Math.floor(fy), v = fy - m; for (let x = 0; x < n; x++) {
        const X = X0 + x - 1, fx = X / T - 0.5, u = Math.floor(fx), w = fx - u; if (u !== u0 || m !== m0) { u0 = u; m0 = m; a = cellAt(G, u, m); b = cellAt(G, u + 1, m); e = cellAt(G, u, m + 1); f = cellAt(G, u + 1, m + 1); da = deepAt(u, m); db = deepAt(u + 1, m); de = deepAt(u, m + 1); df = deepAt(u + 1, m + 1); }
        let s = (a + (b - a) * w) * (1 - v) + (e + (f - e) * w) * v; const X2 = k ? HW - X : X; if (Y < 40 && X2 < 420) s = X2 < 404 ? clamp(0.5 + (Y - beach(k, X)) / T, 0, 1) : s; else s += (nz(q[1], X, Y) - 0.5) * 0.2 * (Y < 0 ? 0.6 : 1) + (nz(q[0], X * 2, Y * 2) - 0.5) * 0.16; F[y * n + x] = s - 0.5; D[y * n + x] = (da + (db - da) * w) * (1 - v) + (de + (df - de) * w) * v; if (s > 0.5) any = true;
      }
    }
    const out = { c: c, glow: glow, used: 0, any: any }, g = c.getContext('2d'); if (any) {
      const im = g.createImageData(CH, CH), p = im.data, gl = glow.getContext('2d').createImageData(CH, CH), z = gl.data;
      for (let y = 0; y < CH; y++) {
        yield; const Y = Y0 + y, m = Y / T, R = rock(m), sand = m < 3 ? 1 : 0, lum = clamp((m - 52) / 40, 0, 1); for (let x = 0; x < CH; x++) {
          const i = (y + 1) * n + x + 1, s = F[i]; if (s <= 0) continue; const X = X0 + x, o = (y * CH + x) * 4, gx = F[i + 1] - F[i - 1], gy = F[i + n] - F[i - n], len = Math.hypot(gx, gy) || 1e-3, up = gy / len, d = Math.min(9, s / Math.max(0.03, len / 2)), din = D[i], n1 = nz(q[0], X, Y), n2 = nz(q[1], X + 60, Y), n3 = nz(q[2], X, Y);
          /* 0 outline, 1 shade, 2 body, 3 light, 4 top */
          let t = 2.15 + (n1 - 0.5) * 1.3 + (n2 - 0.5) * 0.5 - Math.max(0, din - 1.15) * 0.56 + gx / len * -0.35 * (d < 7 ? 1 : 0); const bed = Math.sin((Y + n1 * 26 + nz(q[3], X, Y) * 30) / 6.5); if (bed > 0.82) t -= 0.55; else if (bed < -0.86) t += 0.35;
          const hole = n2 > 0.74 && n3 > 0.45; if (hole) t -= 1.1; else if (nz(q[1], X + 60, Y - 2) > 0.74 && n3 > 0.4) t += 0.5;
          if (up > 0.45 && d < 6) t = d < 2.2 ? 4 : d < 4 + n3 * 2 ? 3.3 : t + 0.5; else if (up < -0.4 && d < 6) t -= 1.1 * (1 - d / 6) + 0.3; if (d < 1.15 && !(up > 0.45)) t = paper ? 0.25 : 0;
          if (sand && Y < 46 && din < 3.2) t = Math.max(t, 2.2 + (n3 - 0.5) * 0.5 + (up > 0.4 && d < 5 ? 2 : 0)); if (paper) { if (d >= 1.15 && d < 2.4 && up <= 0.45 && up > -0.3) t += 0.9; t += (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.62; }
          t = clamp(t, -0.42 + (n1 - 0.5) * 0.7, 4); let r0, r1, r2; if (t < 0) { const w2 = ramp(WQ, m), h = 1 + t * 0.5; r0 = lerp(w2[0] * 0.32, R[0][0], h); r1 = lerp(w2[1] * 0.32, R[0][1], h); r2 = lerp(w2[2] * 0.42, R[0][2], h); } else { const steps = paper ? 1 : 2, tt = Math.round(t * steps) / steps, j = Math.min(3, Math.floor(tt)), h = tt - j; r0 = lerp(R[j][0], R[j + 1][0], h); r1 = lerp(R[j][1], R[j + 1][1], h); r2 = lerp(R[j][2], R[j + 1][2], h); }
          p[o] = r0; p[o + 1] = r1; p[o + 2] = r2; p[o + 3] = 255;
          if (lum > 0 && d < 2.6) { const h = hash(X >> 1, Y >> 1) % 100, on = nz(q[0], X + 90, Y * 2) > 0.46 ? 26 : 7; if (d < 1.4) { z[o] = 70; z[o + 1] = 190; z[o + 2] = 210; z[o + 3] = 95 * lum; } if (h < on) { const c2 = [[120, 255, 230], [140, 210, 255], [255, 190, 240]][(X >> 6) + (Y >> 6) & 1 ? 0 : h % 9 ? 1 : 2]; z[o] = c2[0]; z[o + 1] = c2[1]; z[o + 2] = c2[2]; z[o + 3] = 235 * lum; } }
        }
      }
      g.putImageData(im, 0, 0); glow.getContext('2d').putImageData(gl, 0, 0);
    }
    for (const o of growing(k)) if (o.x > X0 - 70 && o.x < X0 + CH + 70 && o.y > Y0 - 80 && o.y < Y0 + CH + 80) { yield; const P = SEA.brush(g, 1e9); out.any = true; g.save(); g.translate(-X0, -Y0); o.f(P, o.x, o.y); g.restore(); } return out;
  }
  /* what grows on the rock, once and for all: by the map, by chance, by the depth */
  const GROW = [null, null];
  function growing(k) {
    if (GROW[k]) return GROW[k]; const G = GRID[k], out = [], CO = ['#ff7ab0', '#ffb35a', '#b060e0', '#ff6a5a', '#8fc85a', '#f0c03a', '#5ab4f0', '#ff9a7a'], put = (x, y, f) => out.push({ x: x, y: y, f: f }), get = (u, m) => cellAt(G, u, m);
    for (let m = 1; m < 204; m++) for (let u = 0; u < N; u++) {
      const h = hash(u * 7 + k, m), x = u * T + 8, c = CO[h % 8], z = (h >>> 6) % 100; if (get(u, m) !== 1 || k && m > 20 && m < 164 && z > 60) continue;
      if (!get(u, m - 1)) {   /* a floor */
        const y = m * T + 2; if (m < 4) continue; if (m < 64) { const room = !get(u, m - 2) && !get(u, m - 3); if (z < 11 && room) put(x, y, (P, a, b) => fan(P, a, b, 22 + h % 24, c, h)); else if (z < 20) put(x, y, (P, a, b) => A.brain(P, a, b, 8 + h % 9, c)); else if (z < 31) put(x, y, (P, a, b) => A.tubes(P, a, b, 14 + h % 14, c, 3 + h % 3)); else if (z < 38 && room) put(x, y, (P, a, b) => A.stag(P, a, b, 18 + h % 12, '#ffc070')); else if (z < 43 && room) put(x, y, (P, a, b) => A.barrel(P, a, b, 16 + h % 8, 14 + h % 10, c)); else if (z < 48) put(x, y, (P, a, b) => A.table(P, a, b, 26 + h % 14, '#e8a868')); else if (z < 51) put(x, y, (P, a, b) => A.star(P, a, b - 4, '#ff8a4a')); else if (z < 53) put(x, y, (P, a, b) => A.conch(P, a, b - 1)); }
        else if (z < 16) put(x, y, (P, a, b) => pen(P, a, b, 16 + h % 16, h)); else if (z < 24) put(x, y, (P, a, b) => A.tubes(P, a, b, 9 + h % 9, m > 130 ? '#8a5ac0' : '#4a78c0', 3)); else if (z < 28) put(x, y, (P, a, b) => A.star(P, a, b - 4, '#c08af0'));
      } else if (!get(u, m + 1) && m > 6) {   /* a roof */
        const y = m * T + T - 3; if (z < 30) put(x, y, (P, a, b) => tite(P, a, b, 8 + h % (get(u, m + 3) ? 9 : 26), 3 + h % 4, m)); else if (z < 38 && m < 80) put(x, y, (P, a, b) => { for (let i = 0; i < 5; i++) for (let j = 0; j < 9 + (h >>> i) % 12; j++) P.R(P.lit(c, j % 3 ? -0.1 : 0.2), a - 6 + i * 3 + Math.sin(j / 3 + i) * 1.4, b + j, 1, 1); });
      } else if (m > 4 && m < 70 && (!get(u - 1, m) || !get(u + 1, m)) && z < 22) { const s = get(u - 1, m) ? 1 : -1, X = s > 0 ? u * T + T - 2 : u * T + 2; put(X, m * T + 8, (P, a, b) => { if (z < 13) { P.oval(P.lit(c, -0.45), a + s * 5, b + 1, 9, 4); P.oval(c, a + s * 5, b, 8, 3); P.R(P.lit(c, 0.35), a + s * 5 - 6, b - 2, 11, 1); for (let i = 0; i < 4; i++) P.R(P.lit(c, -0.25), a + s * 3 - 4 + i * 4, b + 1, 1, 2); } else for (let i = 0; i < 6; i++) { const l = 8 + (h >>> i) % 12; P.ln(P.lit(c, i % 2 ? -0.2 : 0.1), a, b - 6 + i * 2, a + s * l, b - 10 + i * 4 - l * 0.3); P.R(P.lit(c, 0.5), a + s * l, b - 10 + i * 4 - l * 0.3, 1, 1); } }); }
    }
    /* what the rock has kept: shells and bones from when it was the bottom of a sea */
    if (!G.d) G.d = inner(G.g); for (let m = 5; m < 206; m += 4) for (let u = 1; u < N - 1; u += 5) { const h = hash(u + k * 5, m * 3), U2 = clamp(u + h % 5, 1, N - 2), M2 = m + (h >>> 4) % 4; if (h % 100 < 74 && M2 < M1 - 1 && G.d[at(U2, M2)] >= 3) out.push({ x: U2 * T + 8, y: M2 * T + 8, f: (P, a, b) => fossil(P, a, b, h, M2) }); }
    return (GROW[k] = out);
  }
  /* a sea fan: a flat tree of threads */
  function fan(P, x, y, h, c, s) {
    const a = P.lit(c, -0.35), b = P.lit(c, 0.3); P.R(a, x - 1, y - h * 0.35, 2, h * 0.35); const go = (X, Y, g, l, n) => { const X2 = X + Math.sin(g) * l, Y2 = Y - Math.cos(g) * l; P.ln(n > 2 ? a : n > 1 ? c : b, X, Y, X2, Y2, n > 3 ? 2 : 1); if (!n) return; const q = 0.36 + ((s >>> n) % 5) * 0.05; go(X2, Y2, g - q, l * 0.8, n - 1); go(X2, Y2, g + q, l * 0.8, n - 1); if (n === 2) go(X2, Y2, g, l * 0.9, 0); };
    go(x, y - h * 0.3, 0, h * 0.2, 5);
  }
  function fossil(P, x, y, h, m) {
    const R = rock(m), a = css(R[3], 0.55), d = css(R[0], 0.6), k = (h >>> 9) % 5, s = 4 + (h >>> 12) % 6; if (k === 0) { for (let i = 0; i < 44; i++) { const g = i / 5.2, r = s * 1.5 * i / 44; P.R(d, x + Math.cos(g) * r + 1, y + Math.sin(g) * r + 1, 2, 2); P.R(a, x + Math.cos(g) * r, y + Math.sin(g) * r, 2, 1); } }
    else if (k === 1) { const f = h & 1 ? 1 : -1; P.R(a, x - 12, y, 24, 1); for (let i = 0; i < 7; i++) { const l = Math.round(Math.sin((i + 1) / 8 * 3.1) * 5); P.R(a, x - 9 + i * 3, y - l, 1, l * 2 + 1); } P.oval(a, x + 13 * f, y, 4, 3); P.R(d, x + 14 * f, y - 1, 1, 1); P.ln(a, x - 12 * f, y, x - 17 * f, y - 4); P.ln(a, x - 12 * f, y, x - 17 * f, y + 4); }
    else if (k === 2) { for (let i = -3; i <= 3; i++) P.ln(a, x, y + s * 0.7, x + i * s * 0.36, y - s * (1 - Math.abs(i) * 0.12)); P.R(d, x - s, y + s * 0.7 + 1, s * 2, 1); } else if (k === 3) { P.disc(css(R[1], 0.7), x, y, s); for (let i = 0; i < 5; i++) { const g = i * 1.2566 - 1.57; P.ln(a, x, y, x + Math.cos(g) * s * 0.8, y + Math.sin(g) * s * 0.8); } }
    else for (let i = 0; i < 5; i++) { const g = -1.57 + (i - 2) * 0.42, l = s * (1.6 - Math.abs(i - 2) * 0.3), c = m > 90 ? ['#8a7af0', '#5ac0e8', '#c87ae0'][(h >>> 5) % 3] : '#d8f0e8'; P.ln(P.fade ? P.fade(c, 0.65) : c, x + (i - 2) * 2, y + 4, x + (i - 2) * 2 + Math.cos(g) * l, y + 4 + Math.sin(g) * l, 2); P.R('#ffffff', x + (i - 2) * 2 + Math.cos(g) * l, y + 4 + Math.sin(g) * l, 1, 1); }
  }
  /* a stone icicle; a sea pen: a feather of light that stands in the sand */
  const tite = (P, x, y, h, w, m) => { const R = rock(m + 1); for (let i = 0; i < h; i++) { const f = 1 - i / h, ww = Math.max(1, Math.round(w * 2 * f * (0.85 + 0.15 * Math.sin(i / 3)))); P.R(css(R[0]), x - ww / 2 - 1, y + i, ww + 2, 1); P.R(css(R[i % 7 === 5 ? 1 : 2]), x - ww / 2, y + i, ww, 1); P.R(css(R[3]), x - ww / 2, y + i, 1, 1); } };
  const pen = (P, x, y, h, s) => { const c = ['#7ab8ff', '#c890ff', '#ff9ad8', '#7af0d8'][s % 4]; for (let i = 0; i < h; i++) { const X = x + Math.sin(i / 9 + s) * 2, l = Math.round(Math.sin(clamp((i - h * 0.25) / (h * 0.75), 0, 1) * 3.1) * 6); P.R(P.lit(c, -0.4), X, y - i, 1, 1); if (i % 2 && l > 0) { P.R(P.lit(c, -0.2), X - l, y - i - l * 0.4, l, 1); P.R(P.lit(c, -0.2), X + 1, y - i - l * 0.4, l, 1); P.R(P.lit(c, 0.5), X - l, y - i - l * 0.4, 1, 1); P.R(P.lit(c, 0.5), X + l, y - i - l * 0.4, 1, 1); } } };
  const JOBS = new Map(), ROWS = 34;
  function chunk(H, cx, cy, soon) {
    const key = H.k + '|' + cx + '|' + cy; let c = CHUNKS.get(key); if (c) { c.used = H.t; return c; } if (soon && H.made >= ROWS) return null;
    let j = JOBS.get(key); if (!j) { if (JOBS.size > 40) JOBS.clear(); JOBS.set(key, j = bake(H.k, cx, cy, H.paper)); } for (;;) { if (soon && H.made >= ROWS) return null; H.made++; const r = j.next(); if (r.done) { c = r.value; break; } }
    JOBS.delete(key); if (CHUNKS.size > 110) { let old = null; for (const [i, q] of CHUNKS) if (!old || q.used < old[1].used) old = [i, q]; CHUNKS.delete(old[0]); } c.used = H.t; CHUNKS.set(key, c); return c;
  }

  /* ---- THE FAR WALLS: two sheets of the same cave, slower than he is. Painted once, 512 x 512, joined at every edge ---- */
  const FAR = {};
  function farSheet(n, paper) {
    const id = n + (paper ? 'p' : ''); if (FAR[id]) return FAR[id]; const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), im = g.createImageData(512, 512), p = im.data, a = noise(64, 21 + n), b = noise(16, 31 + n), f = (x, y) => nz(a, x >> 1, y >> 1) + (nz(b, x, y) - 0.5) * 0.24 + Math.abs(Math.sin(x / 512 * TAU * 1.5)) * -0.08; const lim = n ? 0.53 : 0.47;
    for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const v = f(x, y); if (v < lim) continue; const o = (y * 512 + x) * 4, e = v - lim, top2 = f(x, (y + 508) & 511) < lim; p[o] = top2 ? 190 : 4; p[o + 1] = top2 ? 240 : 22; p[o + 2] = top2 ? 250 : 58; p[o + 3] = top2 ? 34 : Math.round(clamp(40 + e * 340, 0, n ? 120 : 84) * (paper ? 0.8 + BAYER[(y & 3) * 4 + (x & 3)] / 40 : 1)); }
    g.putImageData(im, 0, 0); return (FAR[id] = c);
  }

  /* ---- THE SKY OVER THE HOLE: before sunrise when he goes down, sunrise when he comes up ---- */
  const SKY = {};
  function skyStrip(id, w, h, paint) { return SKY[id] || (SKY[id] = SEA.canvas(w, h, paint, 0, true)); }
  function sky(H, K, P) {
    const up = H.s === 3, y0 = H.y0, line = H.oy - 26, g = K.ctx, W = K.W, cx = K.camX - H.ox, pap = H.paper ? 'p' : '', strip = (id, w, y, h, p, paint) => { const c = skyStrip(id + pap, w, h, paint), off = -Math.round(mod(cx * p, w)); for (let x = off; x < W; x += w) g.drawImage(c, x, Math.round(y)); };
    if (y0 > H.oy + 20) return; const S = up ? ['#2c4c9c', '#6a6ab8', '#e8867e', '#ffb45e', '#ffe08a'] : ['#4a86d0', '#86bce8', '#c4def0', '#ffe4cc', '#fff0dc'];
    const top2 = Math.min(y0, line - 330); strip('sky' + up, 128, line - 420, 420, 0, (Q) => Q.fadeV(0, 0, 128, 420, [[0, S[0]], [0.42, S[0]], [0.62, S[1]], [0.8, S[2]], [0.92, S[3]], [1, S[4]]])); if (top2 < line - 420) P.R(S[0], 0, top2 - 400, W, line - 420 - top2 + 400);
    const sx = W * 0.5 - (cx - 200) * 0.03 + (up ? 40 : 60), sy = up ? line - 6 - H.sun * 10 : line + 10; P.glow(up ? '#ffd070' : '#fff0c0', sx, sy, up ? 150 : 90, up ? 0.75 : 0.5); if (up) { P.glow('#fff2b0', sx, sy, 60, 0.8); P.disc('#fffbe0', sx, sy, 15); P.disc('#fff2a8', sx, sy, 13); }
    strip('cloud' + up, 720, line - 128, 128, 0.05, (Q, w) => { const r = Q.rnd(up ? 5 : 8); for (let i = 0; i < 8; i++) A.cloud(Q, i * w / 8 + r(30), 24 + r(74), 44 + r(60), up ? '#ffd8b8' : '#ffffff', up ? '#e8848a' : '#d8c8dc'); for (let i = 0; i < 22; i++) { const l = 30 + r(70); Q.R(Q.fade(up ? '#ffe0a0' : '#ffffff', 0.35), r(w), 60 + r(64), l, 1); } });
    strip('far' + up, 900, line - 34, 80, 0.14, (Q, w) => { const y = 34; Q.fadeV(0, y, w, 46, up ? ['#ffce78', '#e8958a', '#7a7ab4', '#3f8fb0'] : ['#d8f0ec', '#8fdcdc', '#54c4d0', '#46c0c8']); Q.R(up ? '#fff0b0' : '#ffffff', 0, y, w, 1); const r = Q.rnd(4); for (let i = 0; i < 90; i++) { const yy = y + 3 + r() * r() * 42; Q.R(Q.fade(up ? '#fff0b0' : '#ffffff', 0.5), r(w), yy, 3 + (yy - y) * 0.4, 1); } const G = up ? ['#7a5a6a', '#94706a'] : ['#6fa890', '#94c8a4']; for (const [x, l] of [[60, 130], [330, 90], [560, 190], [800, 70]]) { for (let i = 0; i < l; i++) { const hh = 3 + Math.sin(i / l * 3.14) * 8 + Math.sin(i / 7) * 1.4; Q.R(G[0], x + i, y - hh, 1, hh + 1); Q.R(G[1], x + i, y - hh, 1, 2); } for (let i = 0; i < l / 20; i++) A.palm(Q, x + 8 + i * 20 + r(8), y - 6, 13 + r(6), r(-3, 3), { leaf: G[0] }); Q.R(up ? '#ffe0b0' : '#fff6e0', x - 6, y, l + 12, 2); } });
    /* the rock that stands round the hole on three sides */
    strip('bay' + up, 1100, line - 52, 90, 0.34, (Q, w) => { const y = 78, B = up ? ['#8a5a62', '#c88a72', '#5f5468'] : ['#b8b49a', '#e4dcbc', '#7fa880']; const r = Q.rnd(9); for (let x = 0; x < w; x += 2) { const f = Math.sin(x / w * TAU + 1.2), hh = f > -0.1 ? 14 + f * 26 + Math.sin(x / 23) * 4 + Math.sin(x / 9) * 2 : 0; if (hh <= 0) continue; Q.R(B[0], x, y - hh, 2, hh); Q.R(B[1], x, y - hh + 3, 2, hh * 0.35); if ((x * 7) % 22 < 6) Q.R(Q.lit(B[0], -0.16), x, y - hh * 0.6, 2, hh * 0.4); Q.R(B[2], x, y - hh - 2 - r(3), 2, 6); } for (let i = 0; i < 9; i++) { const x = w * (0.83 + i * 0.05) % w; A.palm(Q, x, y - 24, 22 + r(10), r(-5, 5), { leaf: B[2] }); } Q.fadeV(0, y, w, 12, up ? ['#c8a08a', '#5aa8b0'] : ['#8ee4dc', '#58ccd0']); });
  }

  /* ---- THE PLACE (the original look; the new one is made from it): the water's colours. Everything else is painted by the toy below, for both looks ---- */
  SEA.place(309, { water: 'deep' }, function (scene) {
    scene.layers = []; scene.tile = () => true; scene.floor = { dry: '#c4b08a', wet: '#1c0c38' };
    scene.sea = { pal: WATER, deep: DEEP, far: [], rays: 0.16, net: 0.3, veil: ['#37d2d6', 0.12, 0.14, '#0a1440'], cave: ['#2a2a44', '#4a4a66', '#7a94a0'] }; return scene;
  });

  /* ---- THE HOLE ITSELF -------------------------------------------------------------------------------------------------------------------- */
  let H = null;   /* the hole of this level while it is open (made anew by build) */
  function piece(K, s) {   /* he is in another piece of the hole now */
    H.s = s; H.k = s === 3 ? 1 : 0; H.ox = s * PW * T; H.oy = -DM[s] * T - (s === 3 ? H.off : 0); K.S.bodies = [H.bodies[s]]; H.bodies[s].y0 = H.oy + 4;
  }
  /* from piece to piece without a seam: the picture can only be moved by the game's own door, so for one frame he goes through one */
  function hop(K, to, after) {
    const P = K.P, dx = (to - H.s) * PW * T, y = P.y - H.oy, cam = K.camY - H.oy; H.hop = { ox: H.ox, oy: H.oy, to: to, x: P.x + dx, y: y, cam: cam, after: after };
    P.s2warp = { w: { kind: 'door', to: { col: (K.camX + dx + 432 * 0.42 - 3) / T, row: 400 } }, t: 24 };
  }
  function hopped(K) {
    const J = H.hop, P = K.P, q = K.q; H.hop = null; P.s2warp = null; piece(K, J.to); if (J.after) J.after(); H.oy = H.bodies[J.to].y0 - 4; P.x = J.x + q.ox; P.y = J.y + H.oy + q.oy; P.vx = q.ox; P.vy = q.oy; H.cam = J.cam + H.oy; K.S.camSnap = true;
    const l = q.last && { x: q.last.x - J.ox + H.ox, y: q.last.y - J.oy + H.oy }; q.last = l && l.y > -69 * T && l.y < 13 * T ? l : { x: P.x, y: P.y };   /* (where a bubble would take him: his last air, if this piece has it) */
    void 0; K.S.air = []; K.S.bubs = [];
  }
  const surfRow = (s) => -DM[s] * T;

  /* the far walls, the light that falls in, the rock */
  function scenery(o, K, P, y0, y1) {
    const g = K.ctx, W = K.W, X = K.camX - o.ox, ys = Math.max(y0, o.oy + 6);
    if (y1 > ys) for (let i = 0; i < 2; i++) { const f = i ? 0.55 : 0.3, sh = farSheet(i, o.paper), ox = -mod(Math.round(X * f), 512), fy = Math.round((K.camY - o.oy) * f) - (K.camY - o.oy) + 0, oy = o.oy - fy; g.save(); g.beginPath(); g.rect(0, ys, W, y1 - ys); g.clip(); for (let y = oy + Math.floor((ys - oy) / 512) * 512; y < y1; y += 512) for (let x = ox; x < W; x += 512) g.drawImage(sh, x, Math.round(y)); g.restore(); }
    rays(o, K, P, y0, y1); if (y0 < 240) farLife(o, K, P);
    const cx0 = Math.floor(X / CH), cx1 = Math.floor((X + W) / CH), cy0 = Math.floor((y0 - o.oy) / CH), cy1 = Math.floor((y1 - o.oy) / CH);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) { const c = chunk(o, cx, cy); if (c && c.any) g.drawImage(c.c, cx * CH - X, Math.round(cy * CH + o.oy)); }
    if (y0 < 240) { const v = K.P.vy < -0.5 || o.oct.ride ? -1 : 1, full = () => o.made >= ROWS; for (let n = 1; n < 3 && !full(); n++) for (let cx = cx0; cx <= cx1 && !full(); cx++) chunk(o, cx, v > 0 ? cy1 + n : cy0 - n, true); for (let cy = cy0; cy <= cy1 && !full(); cy++) { chunk(o, cx0 - 1, cy, true); chunk(o, cx1 + 1, cy, true); } for (let cx = cx0; cx <= cx1 && !full(); cx++) chunk(o, cx, v > 0 ? cy0 - 1 : cy1 + 1, true); }
  }
  /* far away in the blue: eagle rays that fly round and round, and clouds of tiny fish */
  function farLife(o, K, P) {
    const Y = o.oy, m = (K.camY + 118 - Y) / T, W = K.W; if (m < 4 || m > 74) return; const c = css(ramp(WQ, clamp(m + 34, 0, 200)), 0.62), c2 = css(ramp(WQ, clamp(m + 16, 0, 200)), 0.7), X = (K.camX - o.ox) * 0.45;
    for (const [bx, by, r, sp, z] of [[300, 26 * T, 210, 700, 1], [420, 41 * T, 260, 900, 0.7], [260, 51 * T, 170, 620, 0.8]]) { const a = o.t / sp * TAU, x = bx + Math.cos(a) * r - X + 60, y = by + Math.sin(a * 2) * 26 + Y, f = -Math.sin(a) > 0 ? 1 : -1, w = Math.sin(o.t / 17 + bx) * 13 * z, n = Math.abs(Math.sin(a)) * 0.6 + 0.4; if (x < -60 || x > W + 60 || y < o.y0 - 40 || y > o.y1 + 40) continue; P.poly(c2, [x + 15 * f * n, y, x + 2 * f, y - 3, x - 5 * f, y - 20 * z - w, x - 9 * f, y - 2, x - 9 * f, y + 2, x - 3 * f, y + 13 * z + w * 0.7, x + 3 * f, y + 3]); P.ln(c2, x - 8 * f, y, x - 38 * f * n, y + Math.sin(o.t / 22 + by) * 5); }
    for (let k = 0; k < 3; k++) { const a = o.t / (520 + k * 130) * TAU + k * 2, cx = 200 + k * 150 + Math.cos(a) * 130 - X + 40, cy = (20 + k * 15) * T + Math.sin(a) * 40 + Y; if (cx < -80 || cx > W + 80) continue; const n = K.lite ? 16 : 40; for (let i = 0; i < n; i++) { const q = i * 2.4 + o.t / 60, r = 7 + (i * 7) % 34, x = cx + Math.cos(q) * r * 1.6, y = cy + Math.sin(q) * r * 0.6; P.R(c, x, y, 3, 1); } }
  }
  /* the light that falls through the neck into the great hall */
  function rays(o, K, P, y0, y1) {
    if (o.s === 1 || o.s === 2 || y0 - o.oy > 68 * T) return; const g = K.ctx, X = o.ox - K.camX, y = o.oy + 11 * T, a = clamp(1 - (y0 - o.oy - 20 * T) / (46 * T), 0, 1); if (y1 < y) return; g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) { const u = X + (29 + i * 3.6) * T, w = 14 + (i * 37) % 26, s = (i - 2.5) * 26 + Math.sin(o.t / 210 + i) * 14, b = (0.2 + 0.1 * Math.sin(o.t / (60 + i * 9) + i * 2)) * a, L = 46 * T, q = g.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, 'rgba(190,255,235,0)'); q.addColorStop(0.14, 'rgba(190,255,235,' + b + ')'); q.addColorStop(0.5, 'rgba(120,220,240,' + b * 0.5 + ')'); q.addColorStop(1, 'rgba(60,140,220,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(u, y); g.lineTo(u + w, y); g.lineTo(u + w * 2.6 + s * 2, y + L); g.lineTo(u - w * 0.8 + s * 2, y + L); g.fill(); } g.restore();
  }
  /* the sea's own veil lies over the sand of the beach and over the cliff too: there the rock is painted once more, less and less the deeper it goes */
  function rockOver(o, K) {
    if (o.s === 1 || o.s === 2) return; const g = K.ctx, X = K.camX - o.ox, ya = o.oy - 16, yb = o.oy + 208; if (yb < o.y0 || ya > o.y1) return; const a = o.k ? [[-900, 25 * T + 2], [50 * T, HW + 900]] : [[-900, 26 * T - 2], [51 * T + 2, HW + 900]];
    for (let i = 0; i < 14; i++) { g.save(); g.globalAlpha = i < 4 ? 1 : 1 - (i - 3) / 11; const p = ya + i * T, q = p + T; g.beginPath(); for (const r of a) g.rect(r[0] - X, p, r[1] - r[0], q - p); g.clip(); const cy = Math.floor((p - o.oy) / CH), c2 = Math.floor((q - 1 - o.oy) / CH); for (let y = cy; y <= c2; y++) for (let cx = Math.floor(X / CH); cx <= Math.floor((X + K.W) / CH); cx++) { const c = chunk(o, cx, y); if (c && c.any) g.drawImage(c.c, cx * CH - X, Math.round(y * CH + o.oy)); } g.restore(); }
  }

  /* ---- WHO SLEEPS DOWN HERE ----------------------------------------------------------------------------------------------------------------
     FEATHER STARS: animals that look like flowers. Asleep they curl up; when his light comes near they open, look at him, and breathe out big bubbles of air.
     The big ones sleep across the way, like Dad on the sofa. [id, u, m, where it sits (f floor, r roof, l left wall, w right wall), size, what it needs] */
  const STARS = [
    ['cave', 8, 53, 'f', 1, { need: 1 }], ['throat', 36, 57, 'l', 1, { need: 1 }], ['throat2', 40, 59, 'w', 1, { need: 1 }],
    ['hallL', 24, 85, 'f', 1.1, { need: 1 }], ['hallM', 38, 85, 'f', 1.2, { need: 1 }], ['hallR', 52, 84, 'f', 1, { need: 2 }],
    ['west', 15, 101, 'f', 1.2, { need: 2 }], ['west2', 29, 100, 'f', 1, { need: 2 }], ['east', 64, 102, 'f', 1.1, { need: 3 }], ['east2', 52, 99, 'f', 1, { need: 3 }],
    ['one', 48, 120, 'f', 1.2, { need: 1 }], ['one2', 60, 119, 'f', 1, { need: 1 }], ['nook', 69, 117, 'w', 1, { sent: true, opens: 'D1' }],
    ['two', 33, 121, 'w', 1, { need: 1 }], ['top', 28, 107, 'r', 1, { sent: true, opens: 'D2' }],
    ['three', 24, 139, 'f', 1.1, { need: 1 }], ['three2', 40, 139, 'f', 1, { need: 1 }], ['left', 13, 138, 'l', 1, { sent: true, nap: true, opens: 'D3' }], ['right', 51, 138, 'w', 1, { sent: true, nap: true, opens: 'D3' }],
    ['b1', 41, 155, 'l', 0.9, { need: 1 }], ['b2', 52, 158, 'w', 0.9, { need: 1 }], ['b3', 33, 157, 'w', 0.9, { need: 1 }], ['b4', 21, 173, 'l', 0.9, { need: 1 }], ['b5', 33, 178, 'w', 0.9, { need: 1 }],
    ['deep1', 30, 200, 'f', 1.1, { need: 1 }], ['deep2', 49, 200, 'f', 1.1, { need: 1 }], ['deep3', 13, 193, 'l', 1.1, { need: 1 }], ['deep4', 63, 196, 'w', 1.1, { need: 1 }], ['crack', 70, 188, 'w', 1, { sent: true }]
  ];
  /* the big sleepers: the blocks they lie on, where the body sits, how long the arms are */
  const DOORS = [
    { id: 'G1', c: [34, 64, 42, 64], x: 34 * T + 2, y: 64 * T + 8, a: 0, len: 9 * T, need: 1 }, { id: 'G2', c: [56, 106, 60, 106], x: 56 * T + 2, y: 106 * T + 8, a: 0, len: 5 * T, need: 3 },
    { id: 'D1', c: [37, 117, 37, 120], x: 37 * T + 8, y: 117 * T + 2, a: 1.57, len: 4 * T, vine: [[70, 116], [66, 115.4], [62, 114], [52, 112.8], [42, 114.6], [37.5, 116.6]] },
    { id: 'D2', c: [26, 130, 30, 130], x: 26 * T + 2, y: 130 * T + 8, a: 0, len: 5 * T, vine: [[27, 107], [26.6, 113], [23.4, 115.6], [21.8, 121], [24.4, 127.4], [26, 129.6]] },
    { id: 'D3', c: [29, 143, 33, 143], x: 29 * T + 2, y: 143 * T + 8, a: 0, len: 5 * T, vine: [[13, 140], [18.6, 140.4], [22, 142], [28.6, 143]], vine2: [[51, 140], [45.6, 140.6], [40, 142], [34.2, 143]] }
  ];
  const BARS = [[66, 116, 66, 118], [27, 112, 29, 112], [17, 137, 17, 139], [47, 137, 47, 139], [66, 187, 66, 189]];   /* fingers of stone: light goes through, he does not */
  const JELS = [[6.4, 52.6, 0], [60, 78, 1], [11.5, 98.5, 2], [23.5, 119, 3], [31.5, 169, 4]];
  const HUE = [['#58f0d8', '#d8fff6', '#1f9a9a'], ['#ff9ad8', '#ffe4f6', '#b04a9a'], ['#ffd26a', '#fff6d8', '#b87a2a'], ['#a8a0ff', '#ece8ff', '#5a4ab8'], ['#9af07a', '#ecffdc', '#3f9a4a']];
  const YAWN = ['Oh! Morning.', 'Is it Tuesday?', 'I was awake.', 'Morning? Here?', 'Nice lamp.', 'Mmmorning.', 'Who? What? Oh.', 'Already?', 'You are up early.', 'Is there cake?', 'Good... yes. That.', 'Morning, dear.', 'Shh. Oh. Hello.'];
  /* from a cell to the rock beside it */
  function seat(d) { let u = d[1], m = d[2], n = 0; const D = { f: [0, 1], r: [0, -1], l: [-1, 0], w: [1, 0] }[d[3]]; while (n++ < 9 && MAP[at(u + D[0], m + D[1])] !== 1) { u += D[0]; m += D[1]; } return { x: u * T + 8 + D[0] * 7, y: m * T + 8 + D[1] * 7, a: Math.atan2(-D[1], -D[0]) }; }
  const easy = (K) => !!K.tough.soft;

  /* he and the light: in the numbers of the hole */
  function shut(K, D, on) { const [u0, m0, u1, m1] = D.c; for (let s = 0; s < 3; s++) for (let m = m0; m <= m1; m++) { const r = m - DM[s]; if (r >= -70 && r < 15) for (let u = u0; u <= u1; u++) K.set(s * PW + u, r, on ? 1 : 0); } D.shut = on; }
  const lights = () => H.jel.filter((j) => j.st === 'with').length;
  /* light that lies on a point: how many jellies are near it (his own little lamp is not enough to wake anybody: it is Dr. Nia's, it has manners) */
  function lit(x, y, r) { let n = 0; for (const j of H.jel) if ((j.st === 'with' || j.st === 'sent') && Math.hypot(j.x - x, j.y - y) < r) n++; return n; }

  function jellies(K) {
    const q = K.q, trail = H.trail, last = trail[0]; if (!last || Math.hypot(last[0] - H.x, last[1] - H.y) > 1.2) { trail.unshift([H.x, H.y]); if (trail.length > 140) trail.pop(); }
    const kick = q.dashN !== H.dashN && q.dash > 0; if (kick) H.dashN = q.dashN; let k = 0;
    for (const j of H.jel) {
      j.t++; if (j.st === 'asleep') {
        if (Math.hypot(j.x - H.x, j.y - H.y) < 30 && !K.P.dead) { j.st = 'with'; j.wake = 60; const n = H.jel.filter((i) => i.st !== 'asleep').length; H.found = n; chime(K, n); K.sparks(j.x + H.ox, j.y + H.oy, 14, HUE[j.hue][0]); talkTo(K, n); } continue;
      }
      if (j.wake > 0) j.wake--;
      if (j.st === 'sent') {
        const f = 6.2, nx = j.x + j.dx * f, ny = j.y + j.dy * f, hit = MAP[at(Math.floor(nx / T), Math.floor(ny / T))] === 1; if (j.n > 0 && !hit) { j.x = nx; j.y = ny; j.n--; j.way.push([nx, ny]); } else { j.n = 0; if (++j.hold > 34 + j.i * 4) { j.st = 'back'; } }
      } else if (j.st === 'back') { const w = j.way.length > 1 ? j.way[j.way.length - 1] : [H.x, H.y], d = Math.hypot(w[0] - j.x, w[1] - j.y) || 1, s = Math.min(d, 5); j.x += (w[0] - j.x) / d * s; j.y += (w[1] - j.y) / d * s; if (d < 8) { if (j.way.length > 1) j.way.pop(); else j.st = 'with'; } if (Math.hypot(j.x - H.x, j.y - H.y) < 40) j.st = 'with'; }
      if (j.st === 'with') {
        const up = H.oct.ride, w = up ? [H.x, H.y - 4] : trail[Math.min(trail.length - 1, 7 + k * 7)] || [H.x, H.y], a = H.t / 46 + k * TAU / Math.max(1, H.found), tx = w[0] + Math.cos(a) * (up ? 54 : 25), ty = w[1] - 6 + (up ? -Math.abs(Math.sin(a)) * 30 : Math.sin(a * 1.3) * 15); if (up) { j.x += (H.x - (j.hx || H.x)) ; j.y += H.y - (j.hy || H.y); } if (Math.hypot(tx - j.x, ty - j.y) > 400) { j.x = tx; j.y = ty; } j.x += (tx - j.x) * 0.11; j.y += (ty - j.y) * 0.11;
        if (kick && !H.oct.ride) { j.st = 'sent'; j.dx = q.dx; j.dy = q.dy; j.n = 27; j.hold = 0; j.i = k; j.way = [[j.x, j.y]]; const s = (k - (H.found - 1) / 2) * 5; j.x = H.x - q.dy * s; j.y = H.y + q.dx * s; }
      }
      j.hx = H.x; j.hy = H.y; k++;
    }
    if (H.gift > 0) H.gift--; if (H.found && q.in && !q.ride && !H.oct.ride && q.breath < 0.2 && !(H.gift > 0) && !K.tough.more) { H.gift = easy(K) ? 420 : 1500; const j = H.jel.find((i) => i.st === 'with'); if (j) { K.air(); q.last = { x: K.P.x, y: K.P.y }; K.sparks(j.x + H.ox, j.y + H.oy, 8, HUE[j.hue][0]); K.pop(H.x + H.ox - 24, H.y + H.oy - 30, 'A JELLY SHARES ITS BUBBLE', 90, HUE[j.hue][1]); chime(K, 2); } else H.gift = 30; }
    if (kick && H.found && H.depth > 60) K.tone(880, 0.18, { type: 'sine', vol: 0.04, slide: 1320 });
  }
  const SCALE = [0, 2, 4, 7, 9]; const note = (n, base) => (base || 220) * Math.pow(2, (Math.floor(n / 5) * 12 + SCALE[mod(n, 5)]) / 12);
  const chime = (K, n) => { for (let i = 0; i < 4; i++) K.tone(note(n + i * 2, 330), 0.5, { type: 'sine', vol: 0.06, at: i * 0.09 }); };
  function talkTo(K, n) {
    if (n === 1) { K.say('KINAN', 'Good morning! ...It opened its eyes. It is coming along!', 2.8); K.toast('<b>A GLOW JELLY!</b> It follows you. Bring light to whoever is asleep.', 4200); }
    else if (n === 2) K.say('KINAN', 'Good morning, number two. This is number one. You both glow. You will get on.', 3); else if (n === 3) K.say('KINAN', 'Good morning, number three. I am running out of names. Hello, Three.', 3); else if (n === 4) K.say('KINAN', 'Good morning, Four. Do you know the way? ...You are a jelly. Fair enough.', 3); else K.say('KINAN', 'Good morning, Five! I am a parade now.', 2.4);
  }

  function starsTick(K) {
    const e = easy(K); for (const s of H.stars) {
      if (Math.abs(s.y - H.y) > 420) continue; s.t++; const n = s.sent ? lit(s.x, s.y, 46) : lit(s.x + Math.cos(s.a) * 20, s.y + Math.sin(s.a) * 20, 74);
      if (!s.on && n >= (s.need || 1) || s.nap && n > 0 && s.on) { if (!s.on) { s.on = true; s.said = 80; H.woken++; K.tone(note(2 + H.woken % 8, 262), 0.5, { type: 'triangle', vol: 0.06 }); K.tone(note(4 + H.woken % 8, 262), 0.6, { type: 'sine', vol: 0.05, at: 0.1 }); K.sparks(s.x + H.ox + Math.cos(s.a) * 14, s.y + H.oy + Math.sin(s.a) * 14, 10, HUE[s.hue][0]); s.air = 90; if (s.opens && !s.nap) wakeDoor(K, s.opens); } s.left = s.nap ? (e ? 760 : 560) : 0; }
      if (s.nap && s.on && !doorOf(s.opens).open) { const two = H.stars.filter((i) => i.nap && i.on).length === 2; if (two) wakeDoor(K, s.opens); else if (--s.left <= 0) { s.on = false; s.said = 0; K.pop(clamp(s.x, 18 * T, 46 * T) + H.ox - 14, s.y + H.oy - 20, 'zzz', 50, '#b8c8ff'); } }
      s.open += ((s.on ? 1 : 0) - s.open) * 0.05; if (s.said > 0) s.said--;
      if (s.on && !s.nap && ++s.air > (K.q.breath < 0.45 ? 110 : 190)) { s.air = 0; if (K.q.breath < 0.94 && Math.abs(s.x - H.x) < 260 && Math.abs(s.y - H.y) < 170) K.bigBubble(s.x + H.ox + Math.cos(s.a) * 16, s.y + H.oy + Math.sin(s.a) * 16); }
      if (s.on && K.q.in && !K.q.ride && K.q.breath < 0.8 && Math.hypot(s.x + Math.cos(s.a) * 18 - H.x, s.y + Math.sin(s.a) * 18 - H.y) < 56) { K.air(); K.q.last = { x: K.P.x, y: K.P.y }; K.pop(s.x + H.ox - 7, s.y + H.oy - 26, 'AIR!', 40); s.air = 0; }
    }
    for (const D of H.doors) {
      if (Math.abs(D.y - H.y) > 420 && D.open) { if (D.f < 1) D.f = 1; continue; } D.t++; if (D.pulse > 0 && D.pulse < 1) { D.pulse = Math.min(1, D.pulse + 0.02); if (D.pulse >= 1) openDoor(K, D); }
      const mx = D.x + Math.cos(D.a) * D.len / 2, my = D.y + Math.sin(D.a) * D.len / 2; if (!D.open && D.need) { const n = lit(mx, my, 105); D.see = n; if (n >= D.need) { if (++D.w > 26) openDoor(K, D); } else { D.w = 0; if (Math.hypot(mx - H.x, my - H.y) < 72) hintDoor(K, D, n); } }
      if (D.open) D.f = Math.min(1, D.f + 0.018);
    }
  }
  const doorOf = (id) => H.doors.find((d) => d.id === id);
  function wakeDoor(K, id) { const D = doorOf(id); if (!D.open && !D.pulse) { D.pulse = 0.01; for (let i = 0; i < 6; i++) K.tone(note(i + 3, 330), 0.22, { type: 'sine', vol: 0.045, at: i * 0.13 }); } }
  function openDoor(K, D) { if (D.open) return; D.open = true; D.w = 0; shut(K, D, false); K.tone(150, 0.7, { type: 'sine', vol: 0.09, slide: 240 }); K.tone(note(4, 262), 0.7, { type: 'triangle', vol: 0.06, at: 0.2 }); K.pop(clamp(D.x + H.ox + 6, K.camX + 16, K.camX + K.W - 170), clamp(D.y + H.oy - 24, K.camY + 60, K.camY + 200), { G1: 'Mmm. Morning. Go through, dear.', G2: 'So bright. So nice. Go on down.', D1: 'Oh, was I in the way?', D2: 'Morning. I had a lovely dream. It was dark.', D3: 'TWO good mornings! What a day.' }[D.id], 150, '#eafffb'); K.haptic(12); }
  function hintDoor(K, D, n) {
    if (D.id === 'G1' && K.once('hole-g1')) { K.say('KINAN', 'Somebody is asleep. All over the way. Like Dad on the sofa.', 2.8); K.say('ZOE', 'It wants light. There is a little cave on the left at fifty metres. Something in there glows.', 3.6); H.point = 1; }
    else if (D.id === 'G2' && K.once('hole-g2' + H.found)) { const i = H.jel.findIndex((j) => j.st === 'asleep'); K.toast('<b>THREE LIGHTS</b> wake this one. You have ' + H.found + '. ' + (['One sleeps in the cave at 50 metres.', 'One sleeps in the black hall at 78, far right.', 'One sleeps at 98, in the round cave on the left.'][i] || ''), 4200); }
  }

  /* a word when he hangs about at a door and nothing happens: once, and again after a while */
  const HINTS = [
    [62, 117, 'D1', (K) => 'The jellies fit through the bars. <b>' + K.key('▶ + KICK', '▶ + X') + '</b> sends them ahead.'], [28, 117, 'D2', (K) => 'Up there! <b>' + K.key('▲ + KICK', '▲ + X') + '</b> sends the light up.'],
    [20, 138, 'D3', () => 'One on the left, one on the right. They fall asleep again: <b>BE QUICK</b>.'], [44, 138, 'D3', () => 'One on the left, one on the right. They fall asleep again: <b>BE QUICK</b>.']
  ];
  function hints(K) {
    H.near = H.near || [0, 0, 0, 0]; HINTS.forEach((h, i) => { if (doorOf(h[2]).open || !H.found || Math.hypot(h[0] * T - H.x, h[1] * T - H.y) > 88) return; H.near[i]++; if (H.near[i] === 40 || H.near[i] % 600 === 0) K.toast(h[3](K), 3600); });
    if (H.s === 2 && H.depth > 152 && H.depth < 163 && K.once('hole-breath')) K.toast('<b>IN:</b> go down with the water. <b>OUT:</b> hide in a hole in the wall.', 5200);
  }

  /* somebody big in the tunnel: a grouper, asleep, exactly as wide as the way */
  function grouper(K) {
    const g = H.grp; g.t++; if (g.st === 'asleep') { const near = lit(g.x - 30, g.y, 110); if (near >= 1) { g.w += 0.5 + near * 0.35; if (g.w > 30 && K.once('hole-gr1')) K.say('GROUPER', 'Five more minutes.', 2.2); if (g.w > 160) { g.st = 'up'; g.n = 0; K.say('GROUPER', 'Is it morning? It is never morning down here.', 2.6); K.say('KINAN', 'It is upstairs. Good morning!', 2.2); K.say('GROUPER', 'Good morning. Nobody ever says that to me. They say: LOOK AT THE SIZE OF THAT.', 4); K.tone(90, 0.8, { type: 'sine', vol: 0.1, slide: 70 }); } } }
    if (g.st === 'up') { g.n++; if (g.n === 60) for (let r = 0; r < 3; r++) shutCells(K, [[43, 96, 45, 100]], false); const P = [[45, 98], [52, 97], [61, 97], [66, 98]], f = clamp((g.n - 50) / 260, 0, 1) * 3, i = Math.min(2, Math.floor(f)), k = f - i; g.x = lerp(P[i][0], P[i + 1][0], k) * T; g.y = lerp(P[i][1], P[i + 1][1], k) * T + Math.sin(g.t / 40) * 3; g.f = 1; if (f >= 3) { g.st = 'there'; } }
    if (g.st === 'there') { g.y = 98 * T + Math.sin(g.t / 40) * 4; g.f = H.x < g.x ? -1 : 1; }
  }
  function shutCells(K, list, on) { for (const c of list) shut(K, { c: c }, on); }

  /* ---- SHE BREATHES: between 150 and 180 metres the whole hole is her windpipe. v > 0: in (down, with him), v < 0: out ---- */
  function breath(K) {
    const B = H.br; if (H.s !== 2 || H.oct.ride) { B.v = 0; return; } const n = H.oct.free, per = 430, t = (B.t = (B.t + 1) % per); let v = 0; if (!B.hold) { if (t > 70 && t < 220) v = Math.sin((t - 70) / 150 * 3.1416); else if (t > 260 && t < 410) v = -Math.sin((t - 260) / 150 * 3.1416); } B.v += (v - B.v) * 0.12;
    if (n >= 5) { B.v *= 0.4; } if (H.depth > 140 && !B.hold && n < 5) { const vol = 0.05 + clamp((H.depth - 150) / 50, 0, 1) * 0.05; if (t === 66) { K.noise(2.3, { filter: 'bandpass', freq: 260, vol: vol }); } if (t === 256) { K.noise(2.4, { filter: 'lowpass', freq: 420, vol: vol * 1.2 }); K.tone(62, 2.2, { type: 'sine', vol: vol, slide: 48 }); } }
    const f = flow(H.x / T, H.y / T, B.v, n); if (f && K.q.in && !K.q.ride) { const e = easy(K) ? 0.72 : 1; K.push(f[0] * e, f[1] * e); }
  }
  function flow(u, m, v, n) {
    if (m < 151 || m > 203) return null; const a = v > 0 ? v * 2.1 : v * 3.3; if (m < 163 && u >= 44 && u < 50) return m > 158.6 ? [-a * 0.8, a * 0.2] : [0, a]; if (m >= 159 && m < 163 && u >= 31 && u < 50) return [-a, 0];
    if (u >= 25 && u < 28 && m >= 152 && m < 159.5) return [(26.5 - u) * 0.5, v < -0.12 ? v * 4.4 : 1.7]; if (u >= 24 && u < 31 && m >= 159 && m < 182) return [m < 163 ? -a * 0.3 : 0, a];
    if (m >= 182) { const dx = u - 38.5, dy = m - 197, d = Math.hypot(dx, dy) || 1, k = (v > 0 ? -v * 0.8 : -v * 1.9) * (1 - (n || 0) * 0.16) * clamp(1.3 - d / 40, 0.3, 1); return [dx / d * k, dy / d * k * 0.7]; } return null;
  }

  /* ---- WHAT DRIFTS IN THE WATER: it shows the way the water goes ---- */
  function snowTick(K) {
    const n = K.lite ? 34 : 80, y0 = H.vy0, y1 = H.vy1, x0 = K.camX - H.ox, w = K.W, h = Math.max(60, y1 - y0); if (H.snow.length !== n) H.snow = Array.from({ length: n }, (_, i) => ({ x: x0 + hash(i, 1) % w, y: y0 + hash(i, 2) % Math.round(h), k: 0.3 + (hash(i, 3) % 100) / 100, vx: 0, vy: 0 }));
    H.snow.forEach((s, i) => { const f = H.br.v && flow(s.x / T, s.y / T, H.br.v, H.oct.free) || [0, 0]; s.vx += (f[0] * 1.5 - s.vx) * 0.1; s.vy += (f[1] * 1.5 - s.vy) * 0.1; s.x += s.vx + Math.sin(H.t / 50 + i) * 0.12; s.y += s.vy + 0.1 * s.k; if (s.x < x0 - 4) s.x += w + 8; if (s.x > x0 + w + 4) s.x -= w + 8; if (s.y < y0 - 4) s.y += h + 8; if (s.y > y1 + 4) s.y -= h + 8; });
  }

  /* ---- WHAT IS SAID, BY HOW DEEP HE IS ---- */
  const TOLD = [
    [3, 'ZOE', 'Breathe in slowly. A calm heart needs less air. I will count for you on the radio.', 3.2], [31, 'KINAN', 'It goes wide! It is like a whole church full of water.', 2.6], [44, 'ZOE', 'There is a cave on the left at fifty. It has air, and somebody who glows.', 3],
    [61, 'ZOE', 'Sixty. That is all the line I have. From here you count yourself.', 3.2], [70, 'KINAN', 'Seventy-one. Seventy-two. Zoe? ...Only krrr. All right. Only me and Dr. Nia\'s little lamp.', 3.6],
    [97, 'KINAN', 'Nearly a hundred metres. Good morning, everybody!', 2.4, 'eyes'], [115, 'GLITCHY', 'Good... morning?', 2.4], [115.1, 'KINAN', 'Glitchy? Is that you?', 1.8], [115.2, 'GLITCHY', 'I think so. It is very dark. I cannot see who I am.', 3],
    [131, 'GLITCHY', 'There is somebody down here with me. She is not angry. She is only very... MUCH.', 3.6], [152, 'KINAN', 'The water goes in. And out. And in. Something is breathing. Something BIG.', 3.4], [171, 'GLITCHY', 'She has been holding her... everything... for days. I only wanted to hang up some lights!', 3.6]
  ];
  function told(K) {
    if (H.oct.ride || H.s === 3) return; for (; H.told < TOLD.length && H.depth >= TOLD[H.told][0]; H.told++) { const t = TOLD[H.told]; K.say(t[1], t[2], t[3]); if (t[4] === 'eyes') H.eyes = 460; }
    const ten = Math.floor((H.depth + 0.5) / 10) * 10; if (ten > H.ten && ten <= 60) { H.ten = ten; H.count = 90; H.countText = { 10: 'TEN', 20: 'TWENTY', 30: 'THIRTY', 40: 'FORTY', 50: 'FIFTY', 60: 'SIXTY' }[ten] || ''; K.tone(1180, 0.06, { type: 'square', vol: 0.02 }); K.tone(note(9 - ten / 10, 262), 0.4, { type: 'sine', vol: 0.05, at: 0.05 }); }
    if (H.count > 0) H.count--; if (H.eyes > 0) H.eyes--;
  }

  /* ---- SHE: very old, very big, and very tangled. Five arms, five knots, each something he has learned in these islands ----
     0 the plug: three dolphin kicks      1 the cable reel: swim round it three times      2 her own grip: she is afraid; he dances for her and she lets go
     3 a crack too deep for him: the jellies go in      4 the stone: too heavy, but not when she breathes out: together                                        */
  const OX = 38 * T + 8, OY = 194 * T, KNOT = [[17.6 * T, 201.4 * T], [21.5 * T, 191 * T], [38.5 * T, 185.6 * T], [65.4 * T, 188.5 * T], [54 * T, 201.6 * T]];
  const TINT = [['#1a1834', '#454466', '#6c6b8c', '#9896b4', '#c4c2da'], ['#40102e', '#a8324e', '#e8624a', '#ff9a68', '#ffd8a0']].map((l) => l.map(rgb));
  const tint = (k) => TINT[0].map((c, i) => c.map((v, n) => Math.round(lerp(v, TINT[1][i][n], k)))); const SPR = new Map();
  const spr = (id, w, h, f) => { let c = SPR.get(id); if (!c) { if (SPR.size > 420) SPR.clear(); c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); SPR.set(id, c); } return c; };
  /* one bead of an arm */
  function bead(r, k, o) { return spr('b' + r + '|' + k + (o ? 'o' : ''), r * 2 + 3, r * 2 + 3, (g, w) => { const c = tint(k / 10), m = w / 2, im = g.createImageData(w, w), R = o ? r + 1 : r; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const a = (x + 0.5 - m) / R, b = (y + 0.5 - m) / R, d = a * a + b * b; if (d > 1) continue; const q = o ? c[0] : c[-b * 0.8 - a * 0.4 > 0.42 ? 3 : -b * 0.8 - a * 0.4 < -0.45 ? 1 : 2], i = (y * w + x) * 4; im.data[i] = q[0]; im.data[i + 1] = q[1]; im.data[i + 2] = q[2]; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }); }
  /* her head and her bag, 150 x 150, breathing in three sizes */
  function mantle(k, z, paper) {
    return spr('m' + k + '|' + z + (paper ? 'p' : ''), 164, 160, (g, w, h) => {
      const c = tint(k / 10), im = g.createImageData(w, h), q = ns(), cx = 82, rx = 66 + z * 3, ry = 58 + z * 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const a = (x - cx) / rx, b = (y - 66) / ry, d1 = Math.sqrt(a * a + b * b), a2 = (x - cx) / 54, b2 = (y - 112) / 34, d2 = Math.sqrt(a2 * a2 + b2 * b2), d = Math.min(d1, d2); if (d > 1) continue; const top2 = d1 < d2, nx = top2 ? a : a2, ny = top2 ? b : b2 * 0.8, e = (1 - d) * (top2 ? 60 : 34), n1 = nz(q[0], x * 2, y * 2), n2 = nz(q[1], x, y);
        let l = 2.05 - ny * 1.5 - nx * 0.7 + (n1 - 0.5) * 0.9 + (n2 - 0.5) * 0.7; if (n2 > 0.72 && ny < 0.3) l += 0.9; if (n1 < 0.3) l -= 0.5; if (!top2 && b2 < -0.35 && d1 > 0.86) l -= 0.7; if (paper) l += (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.8; if (paper && e < 3 && ny < 0.2) l += 1; const j = e < 1.6 ? 0 : clamp(Math.round(l), 1, 4), i = (y * w + x) * 4; im.data[i] = c[j][0]; im.data[i + 1] = c[j][1]; im.data[i + 2] = c[j][2]; im.data[i + 3] = 255;
      } g.putImageData(im, 0, 0);
    });
  }
  const bez = (p, f) => { const a = 1 - f, b = a * a * a, c = 3 * a * a * f, d = 3 * a * f * f, e = f * f * f; return [p[0] * b + p[2] * c + p[4] * d + p[6] * e, p[1] * b + p[3] * c + p[5] * d + p[7] * e]; };
  function armDraw(g, p, r0, r1, k, wig, t, lite, suck) {
    const n = lite ? 16 : 30, pt = []; for (let i = 0; i <= n; i++) { const f = i / n, q = bez(p, f), w = Math.sin(t / 26 + f * 5 + r0) * wig * f; pt.push([q[0] + w, q[1] + Math.cos(t / 31 + f * 4) * wig * f * 0.6, Math.max(2, Math.round(r0 + (r1 - r0) * Math.pow(f, 0.75)))]); }
    for (const q of pt) { const s = bead(q[2], k, true); g.drawImage(s, Math.round(q[0] - s.width / 2), Math.round(q[1] - s.width / 2)); } for (const q of pt) { const s = bead(q[2], k, false); g.drawImage(s, Math.round(q[0] - s.width / 2), Math.round(q[1] - s.width / 2)); }
    if (!lite) { g.fillStyle = css(tint(k / 10)[4]); for (let i = 2; i < n; i += 2) { const a = pt[i], b = pt[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s = suck || 1, nx = -(b[1] - a[1]) / l * s, ny = (b[0] - a[0]) / l * s, z = a[2] > 6 ? 2 : 1; g.fillRect(Math.round(a[0] + nx * a[2] * 0.55), Math.round(a[1] + ny * a[2] * 0.55), z, z); } } return pt;
  }
  const BULB = ['#ff5a7a', '#ffd23f', '#5affb0', '#5ac8ff', '#d88aff'];
  const bulbs = (P, x0, y0, x1, y1, sag, step, t, on) => P.hang('#2a2440', x0, y0, x1, y1, sag, step, (x, y, i) => { const c = BULB[mod(i, 5)], l = on === 2 ? 1 : on ? (Math.floor(t / 14 + i * 1.7) % 3 ? 0 : 1) : 0; P.R('#2a2440', x - 1, y, 3, 2); P.R(l ? c : P.lit(c, -0.6), x - 1, y + 2, 3, 4); if (l) P.R('#ffffff', x, y + 3, 1, 1); });
  function chairPic(P, x, y, up) { const q = up ? -1 : 1; P.ln('#8a5c34', x - 9, y - 1, x + 6, y - 9 * q, 2); P.ln('#8a5c34', x + 8, y - 1, x - 6, y - 9 * q, 2); for (let i = 0; i < 9; i++) { P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x - 9 + i * 1.7, y - 10, 2, 3); P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x + 5 + i * 0.8, y - 10 - i * 1.6, 3, 2); } P.ln('#6e4626', x + 7, y - 8, x + 14, y - 24, 1); }

  /* the five arms and their knots, in the numbers of the hole */
  function octDraw(K, P) {
    const o = H.oct, g = K.ctx, t = o.t, X = H.ox - K.camX, Y = H.oy, up = o.st === 'ride' || o.st === 'home', x = o.x + X, y = o.y + Y, k = Math.round(o.warm * 10), v = H.br.v, z = Math.round(clamp(up ? o.puff * 2 : v * 2, -2, 2)); if (y > H.y1 + 220 || y < H.y0 - 260 || H.s !== 2 && !up) return;
    const B = [[-40, 40], [-30, 46], [-16, 50], [30, 46], [40, 40], [-4, 52], [16, 50], [6, 52]], shake = o.st === 'bound' && !up ? (Math.sin(t * 0.9) > 0.6 ? 1 : 0) * (5 - o.free) / 5 : 0; const pts = []; const order = [5, 7, 6, 0, 4, 1, 3, 2];
    for (const i of order) {
      const bx = x + B[i][0], by = y + B[i][1]; let p, wig = 3, r0 = 13, r1 = 3; if (up) {   /* swimming: the arms are an umbrella that opens and shuts */
        const s = [-1, -0.72, -0.44, 0.72, 1, -0.16, 0.44, 0.16][i], w = o.st === 'home' ? 1.25 : 0.35 + o.puff * 1, L = o.st === 'home' ? 70 : 150 - o.puff * 46; p = [bx, by, bx + s * 60 * w, by + 24, bx + s * 105 * w, by + L * 0.55, bx + s * (74 + o.puff * 66) * w, by + L]; wig = 7; if (o.st === 'home' && (i === 0 || i === 4)) { const q = i ? 1 : -1; p = [bx, by, bx + q * 50, by + 6, bx + q * 84, by - 40, bx + q * (92 + Math.sin(t / 14) * 14), by - 96 + Math.cos(t / 14) * 6]; wig = 2; }
      } else if (i > 4) { const s = [-1, 1, 0.3][i - 5]; p = [bx, by, bx + s * 26, by + 40, bx + s * 60, 202.6 * T + Y, bx + s * 74 + Math.sin(t / 40 + i) * 5, 201 * T + Y]; wig = 2; r0 = 12; }
      else if (i >= o.free) {   /* tied: it pulls, and lets go, with every breath */
        const q = KNOT[i], tx = q[0] + X + (i === 4 ? o.roll - 12 : 0), ty = q[1] + Y - (i === 4 ? 6 : 0), s = Math.sign(tx - bx) || 1; p = i === 2 ? [bx - 14, by - 20, bx - 96, by - 70, bx - 70, by - 172, tx - 8, ty + 6] : i === 0 ? [bx, by, bx - 60, by + 34, tx + 90, ty + 14, tx + 14, ty] : i === 1 ? [bx - 12, by - 20, bx - 90, by - 50, tx + 80, ty + 50, tx + 14, ty + 6] : i === 3 ? [bx + 12, by - 20, bx + 100, by - 10, tx - 70, ty + 60, tx, ty] : [bx, by, bx + s * 50, by + 30, tx - 60, ty + 16, tx, ty]; wig = 2 + Math.abs(v) * 3; r1 = 4;
      } else {   /* free: the last one points to the next knot, the others rest */
        if (i === 1 && o.st === 'free' && o.n > 30) { const hx = H.x + X, hy = H.y + Y; p = [bx - 8, by - 14, bx - 50, by + 40, hx - 30, hy + 60, hx - 4, hy + 13]; pts[i] = armDraw(g, p, 13, 6, k, 2, t, K.lite, -1); continue; } const last = i === o.free - 1 && o.free < 5 && o.st === 'bound', q = KNOT[Math.min(4, o.free)], a = Math.atan2(q[1] - o.y, q[0] - o.x), s = i < 2 ? -1 : i === 2 ? -0.6 : 1; p = last ? [bx, by, bx + Math.cos(a) * 60, by - 50, x + Math.cos(a) * 130, y + Math.sin(a) * 90 - 20, x + Math.cos(a) * (150 + Math.sin(t / 9) * 7), y + Math.sin(a) * 118 + 4] : [bx, by, bx + s * 60, by + 6, bx + s * (96 + i * 4), by - 34, bx + s * (66 + i * 8) + Math.sin(t / 30 + i) * 6, by - 62 - i * 5]; wig = 4;
      }
      pts[i] = armDraw(g, p.map((n, j) => n + (j < 2 ? shake : 0)), r0, r1, k, wig, t + i * 50, K.lite, i === 0 || i === 1 || i === 2 ? -1 : 1);
      if (i < 5 && i >= o.free && !up) for (let j = 12; j < pts[i].length; j += 5) { const a = pts[i][j], r = a[2] + 2; P.ln('#2a2440', a[0] - r, a[1] + r * 0.6, a[0] + r, a[1] - r * 0.6, 2); P.R(Math.floor(t / 12 + j) % 3 ? P.lit(BULB[j % 5], -0.4) : BULB[j % 5], a[0] - 1, a[1] - r * 0.4 - 1, 3, 3); }
    }
    const m = mantle(k, z, K.paper); g.drawImage(m, Math.round(x - 82 + shake), Math.round(y - 66));
    /* the eyes: they say everything */
    const hx = clamp((K.cx() - H.ox - o.x) / 40, -1, 1) * 4, hy = clamp((K.cy() - H.oy - o.y - 40) / 40, -1, 1) * 3, joy = o.joy, fear = o.st === 'bound' ? 1 - o.free / 5 : 0, bl = t % 230 < 9 || o.shut > 0; if (o.shut > 0) o.shut--;
    for (const s of [-1, 1]) { const ex = Math.round(x + s * 27 + shake), ey = Math.round(y + 40); P.oval(css(tint(k / 10)[0]), ex, ey, 17, 14); P.oval(css(tint(k / 10)[3]), ex, ey, 16, 13); if (joy > 0.5 || bl) { P.oval(css(tint(k / 10)[2]), ex, ey, 14, 11); for (let i = -9; i <= 9; i++) P.R(css(tint(k / 10)[0]), ex + i, ey + (bl && joy < 0.5 ? 1 : -4 + i * i * 0.07), 1, 2); continue; } P.oval('#2a1a2a', ex, ey, 13, 11); P.oval('#ffe9a8', ex, ey, 12, 10); P.oval('#e8b04a', ex + hx * 0.6, ey + hy * 0.6, 9, 7); const w = 8 - fear * 3, h = 3 + fear * 1.2; P.oval('#140a18', ex + hx, ey + hy, w, h); P.R('#ffffff', ex + hx - 4, ey + hy - 3, 3, 2); if (fear > 0.1) P.ln(css(tint(k / 10)[0]), ex - s * 13, ey - 15 - fear * 5, ex + s * 14, ey - 11 + fear * 2, 3); else P.oval(css(tint(k / 10)[2]), ex, ey - 11, 14, 5); }
    if (o.warm > 0.4) for (let i = 0; i < 9; i++) { const a = i * 0.72 + 3.5, xx = x + Math.cos(a) * 50, yy = y - 4 + Math.sin(a) * 42, b = 0.5 + 0.5 * Math.sin(t / 20 + i); P.R(P.mix('#5ad8ff', '#ffffff', b * 0.6), xx, yy, 2, 2); } return pts;
  }
  /* what holds her, and what stands round her */
  function denBack(K, P) {
    if (H.s < 2 || H.y1 < 176 * T + H.oy) return; const t = H.t, X = H.ox - K.camX, Y = H.oy, o = H.oct, on = o.free >= 5 ? 2 : 1; bulbs(P, 21 * T + X, 184 * T + Y, 34 * T + X, 182 * T + Y + 4, 26, 15, t, on); bulbs(P, 34 * T + X, 182 * T + Y + 4, 52 * T + X, 182 * T + Y, 34, 15, t + 20, on); bulbs(P, 52 * T + X, 182 * T + Y, 63 * T + X, 188 * T + Y, 14, 15, t + 40, on); if (H.s !== 2) return;
    /* the reel hangs on two cables */
    const r = KNOT[1], rx = r[0] + X, ry = r[1] + Y; P.ln('#2a2440', rx - 5, ry, rx - 14, 184.6 * T + Y - 14, 2); P.ln('#2a2440', rx + 5, ry, rx + 18, 183.6 * T + Y - 14, 2); const left = o.free > 1 ? 0 : 3 - (o.free === 1 ? o.k : 0), a = o.spin; P.disc('#2a1a2e', rx, ry, 25); P.disc('#8a5c34', rx, ry, 24); P.disc('#b07a48', rx, ry, 22); for (let i = 0; i < left; i++) { P.disc('#2a2440', rx, ry, 20 - i * 4); P.disc(['#5a5a9a', '#7a6ab8', '#9a7ad0'][i], rx, ry, 18.6 - i * 4); } P.disc('#2a1a2e', rx, ry, 7); P.disc('#d8a060', rx, ry, 6); for (let i = 0; i < 6; i++) P.R('#3a2434', rx + Math.cos(a + i * 1.047) * 21 - 1, ry + Math.sin(a + i * 1.047) * 21 - 1, 3, 3);
    /* the plug, in the socket that Glitchy brought along */
    const p = KNOT[0], out = o.free > 0 ? 40 : o.k * 5, sx = 14.4 * T + X, sy = p[1] + Y; P.box('#2a1a2e', sx, sy - 15, 16, 30, '#1a1020'); P.R('#5a5a7a', sx + 2, sy - 13, 12, 26); P.R('#8a8aaa', sx + 2, sy - 13, 12, 2); P.R('#1a1020', sx + 9, sy - 6, 5, 3); P.R('#1a1020', sx + 9, sy + 3, 5, 3); P.R(o.free > 0 ? '#5a2a3a' : Math.floor(t / 20) % 2 ? '#ff4a5a' : '#ffb0a0', sx + 5, sy - 11, 4, 3); const px = sx + 14 + out, py = sy + (o.free > 0 ? 9 : 0); P.R('#d8d8e8', px, py - 6, 7, 3); P.R('#d8d8e8', px, py + 3, 7, 3); P.box('#ffd23f', px + 6, py - 11, 18, 22, '#2a1a2e'); P.R('#fff0a0', px + 7, py - 10, 16, 3); P.R('#c8902a', px + 7, py + 6, 16, 4);
    /* Glitchy sits in Mom's chair, in a bubble of air */
    if (o.st !== 'ride') { const gx = 46.4 * T, gy = 203 * T; chairPic(P, gx + X, gy + Y - 1); K.person('glitchy', gx + H.ox - 1, gy + Y - 9, { hop: o.free >= 5 ? (t % 40) / 40 : 0 }); K.drawBubble(gx + X + 2, gy + Y - 19, 24); }
  }
  function denFront(K, P) {
    if (H.s !== 2 || H.y1 < 176 * T + H.oy) return; const o = H.oct, X = H.ox - K.camX, Y = H.oy, t = H.t; const s = KNOT[4], a = o.roll / 17, sx = s[0] + 12 + o.roll + X, sy = 203 * T + Y - 17;   /* the stone */
    P.disc('#1a0c30', sx, sy, 18); P.disc('#5a3f78', sx, sy, 17); P.disc('#7a589a', sx - 2, sy - 3, 13); P.disc('#a884c4', sx - 5, sy - 7, 6); for (let i = 0; i < 4; i++) P.R('#3a2454', sx + Math.cos(a + i * 1.6) * 11 - 1, sy + Math.sin(a + i * 1.6) * 11, 4, 2);
    if (o.free <= 2) { const q = KNOT[2], bx = q[0] + X, by = q[1] + Y; P.disc('#2a2440', bx, by, 11); for (let i = 0; i < 9; i++) { const w = i * 0.7 + 0.3; P.ln(i % 2 ? '#4a4470' : '#5f5890', bx + Math.cos(w) * 11, by + Math.sin(w) * 9, bx - Math.cos(w + 0.6) * 10, by - Math.sin(w + 0.6) * 9, 1); if (i % 2) P.R(Math.floor(t / 11 + i) % 3 ? P.lit(BULB[i % 5], -0.3) : BULB[i % 5], bx + Math.cos(w * 3) * 7 - 1, by + Math.sin(w * 3) * 7 - 1, 3, 3); } }
    /* a ring over the knot that is next */
    if (o.st === 'bound' && o.free < 5 && !H.dance) { const q = KNOT[o.free], kx = q[0] + X + (o.free === 4 ? o.roll + 12 : 0), ky = q[1] + Y - (o.free === 4 ? 14 : 0), r = 30 + Math.sin(t / 10) * 3; for (let i = 0; i < 16; i++) { const w = i / 16 * TAU + t / 40; P.R(i % 4 ? '#ffe9a0' : '#ffffff', kx + Math.cos(w) * r - 1, ky + Math.sin(w) * r - 1, 2, 2); }
      const dx = kx - (H.x + X), dy = ky - (H.y + Y), d = Math.hypot(dx, dy); if (d > 150) { const w = Math.atan2(dy, dx), ax = H.x + X + Math.cos(w) * 44, ay = H.y + Y + Math.sin(w) * 44, b = Math.sin(t / 7) * 3; for (let i = 0; i < 3; i++) { const l = i * 5 - b, e = 5 - i * 1.6; P.disc('#5a3a10', ax + Math.cos(w) * l, ay + Math.sin(w) * l, e + 1); P.disc('#ffe08a', ax + Math.cos(w) * l, ay + Math.sin(w) * l, e); } } }
  }

  /* one arm more */
  const DONE = [
    [['GLITCHY', 'That was the main plug! I wondered where I had put it.', 3]], [['KINAN', 'Round, and round, and round. The arm is free. The sea is still turning.', 3]],
    [['GLITCHY', 'She let go by herself! I have been shouting LET GO since Tuesday.', 3], ['KINAN', 'You don\'t shout it. You dance it.', 2.4]], [['KINAN', 'Well done, all of you! That one was too deep for me.', 2.6]], [['KINAN', 'Together! That was the last one.', 2.2]]
  ];
  const NEXT = [null, () => ['The arm is wound round the reel. <b>SWIM ROUND IT</b>, three times.', 4600], null, (K) => ['Too deep for you, not for the jellies: hold ▶ and <b>' + K.key('KICK', 'X') + '</b> at the crack.', 4800], (K) => ['Too heavy alone. Hold ▶ and ' + K.key('KICK', 'X') + ' <b>WHILE SHE BREATHES OUT</b>.', 5200]];
  function freeArm(K) {
    const o = H.oct, n = o.free++, q = KNOT[n]; o.k = 0; o.shut = 30; K.sparks(q[0] + H.ox, q[1] + H.oy, 24, '#ffe08a'); for (let i = 0; i < 8; i++) K.tone(note(i + n * 2, 262), 0.5, { type: i % 2 ? 'sine' : 'triangle', vol: 0.06, at: i * 0.07 }); K.pop(q[0] + H.ox - 20, q[1] + H.oy - 26, ['ONE ARM FREE!', 'TWO ARMS!', 'THREE!', 'FOUR ARMS!', 'FIVE! SHE IS FREE!'][n], 90, '#fff2b0'); K.candles(3, q[0] + H.ox, q[1] + H.oy); K.haptic(20);
    for (const l of DONE[n]) K.say(l[0], l[1], l[2]); if (o.free < 5) { const f = NEXT[o.free]; if (f) { const m = f(K); H.later = { t: 170, m: m }; } } else { o.st = 'free'; o.n = 0; }
  }
  /* she takes him, very carefully, and holds him where she can see him */
  function liftMove(K) {
    const o = H.oct, q = K.q, P = K.P, k = Math.min(0.06, (o.n - 30) * 0.001); P.x += (OX - 92 + H.ox - P.w / 2 - P.x) * k; P.y += (OY + 6 + Math.sin(H.t / 30) * 3 + H.oy - P.h / 2 - P.y) * k; P.vx = P.vy = q.vx = q.vy = q.ox = q.oy = q.cx = q.cy = 0; P.s2swim = true; P.onGround = false; P.inv = Math.max(P.inv, 2); q.dash = 0; q.lean *= 0.85; q.d = 40; q.breath = 1; q.under = 0; P.face = 1; K.input.jumpBuf = 0; K.input.fireBuf = 0; return true;
  }
  function octTick(K) {
    const o = H.oct, q = K.q, P = K.P; o.t++; if (H.later && --H.later.t <= 0) { K.toast(H.later.m[0], H.later.m[1]); H.later = null; } o.warm += (o.free / 5 - o.warm) * 0.02; o.joy += ((o.st === 'free' || o.st === 'ride' || o.st === 'home' ? 1 : 0) - o.joy) * 0.03;
    if (o.st === 'away') { if (H.s === 2 && H.y > 183.5 * T) { o.st = 'bound'; K.say('GLITCHY', 'KINAN! Good morning! I hung up some lights for her. Then she turned round. Now she is... decorated.', 4.2); K.say('KINAN', 'She is scared. Nobody pulls. One arm at a time.', 2.8); K.toast('<b>FIVE ARMS, FIVE KNOTS.</b> Swim to the one that shines, then ' + K.key('KICK', 'X') + ' three times.', 5200); } return; }
    if (o.st === 'free') { o.n++; if (o.n === 150) { H.big = { t: 0, s: 'GOOD MORNING.' }; for (let i = 0; i < 5; i++) K.tone(note(i * 2, 65), 1.6, { type: 'sine', vol: 0.08, at: i * 0.3 }); } if (o.n === 330) { K.say('GLITCHY', 'She TALKS? ...Sorry about the lights, ma\'am. All of them. I will coil them up. Nicely.', 3.6); K.say('KINAN', 'She is looking up. I think she wants to see a real one. A real morning.', 3.2); } if (o.n === 640) K.toast('<b>HOLD ON.</b>', 2000); if (o.n >= 250 && o.n < 600) H.ahead = true; if (o.n > 700 && !q.ride && !P.dead) rideStart(K); return; }
    if (o.st !== 'bound' || H.s !== 2) return; const n = o.free, w = KNOT[n], hit = H.hit, d = Math.hypot(H.x - w[0], H.y - w[1]); hit.x = w[0] + H.ox; hit.y = w[1] + H.oy;
    if (n === 0) { if (K.kicked(hit, 58, 46)) { o.k++; K.tone(220 + o.k * 90, 0.16, { type: 'square', vol: 0.05 }); K.snd.bonk(); K.sparks(hit.x - 20, hit.y, 8, '#fff2a0'); K.pop(hit.x - 6, hit.y - 26, ['', 'ONE!', 'TWO!', 'POP!'][o.k], 40, '#fff2b0'); if (o.k >= 3) freeArm(K); } }
    else if (n === 1) {
      if (d < 96 && d > 14) { const a = Math.atan2(H.y - w[1], H.x - w[0]); if (o.a0 != null) { let da = a - o.a0; if (da > 3.1416) da -= TAU; if (da < -3.1416) da += TAU; o.turn += da; o.spin += da; } o.a0 = a; const k = Math.min(3, Math.floor(Math.abs(o.turn) / (TAU * 0.94))); if (k > o.k) { o.k = k; K.tone(note(4 + k * 2, 262), 0.3, { type: 'triangle', vol: 0.08 }); K.pop(hit.x - 8, hit.y - 36, ['', 'ONCE', 'TWICE', 'ROUND!'][k], 50, '#fff2b0'); if (k >= 3) freeArm(K); } } else o.a0 = null;
    } else if (n === 2) { if (!H.dance && d < 64 && !q.ride) danceStart(K); }
    else if (n === 3) { const s = H.stars.find((i) => i.id === 'crack'); if (s.on && s.open > 0.6) freeArm(K); }
    else { hit.x += o.roll + 6; hit.y -= 10; o.want += (o.roll2 - o.want) * 0.08; o.roll = o.want; if (K.kicked(hit, 52, 48) && q.dx > 0.3) { if (H.br.v < -0.22) { o.k++; o.roll2 = o.k * 30; K.tone(90, 0.5, { type: 'sine', vol: 0.12, slide: 60 }); K.noise(0.4, { filter: 'lowpass', freq: 300, vol: 0.08 }); K.pop(hit.x - 26, hit.y - 34, ['', 'TOGETHER!', 'AND AGAIN!', 'ROLL!'][o.k], 60, '#fff2b0'); if (o.k >= 3) freeArm(K); } else { K.snd.bonk(); K.pop(hit.x - 40, hit.y - 34, 'WAIT FOR HER BREATH OUT', 80, '#bff8ec'); } } }
  }

  /* ---- THE DANCE: she shows it with her free arms, he does it after her. Wrong is only wrong: she shows it again ---- */
  const DIRS = [[-1, 0, '◀'], [0, -1, '▲'], [1, 0, '▶'], [0, 1, '▼']];
  function danceStart(K) { H.dance = { r: 0, i: 0, t: 0, st: 'show', seq: [1, 3, 1], hx: 0, hy: 0, idle: 0, pose: null }; H.br.hold = true; K.air(); K.say('KINAN', 'She holds on so tightly. She is afraid. Look at me! Good morning. Do you dance?', 3.4); K.toast('<b>COPY HER:</b> watch, then ◀ ▲ ▶ ▼', 4200); }
  function danceMove(K) {   /* he floats in front of her: the keys are steps now */
    const D = H.dance, q = K.q, P = K.P, tx = OX + (D.pose ? D.pose[0] * 14 : 0), ty = 183.4 * T + Math.sin(H.t / 24) * 2 + (D.pose ? D.pose[1] * 12 : 0); P.x += (tx + H.ox - P.w / 2 - P.x) * 0.12; P.y += (ty + H.oy - P.h / 2 - P.y) * 0.12; P.vx = P.vy = q.vx = q.vy = q.ox = q.oy = q.cx = q.cy = 0; P.s2swim = true; P.onGround = false; P.inv = Math.max(P.inv, 2); q.dash = 0; q.lean *= 0.85; q.d = 40; K.input.jumpBuf = 0; K.input.fireBuf = 0; if (q.breath < 0.6) K.air(); q.under = 1; if (D.pose && D.pose[0]) P.face = D.pose[0];
    if (D.pose && --D.pose[3] <= 0) D.pose = null; const nx = q.hx, ny = nx ? 0 : q.hy, key = (nx || ny) && (nx !== D.hx || ny !== D.hy) ? [nx, ny] : null; D.hx = nx; D.hy = ny; D.t++;
    const each = easy(K) ? 46 : 36; if (D.st === 'show') { D.i = Math.floor((D.t - 50) / each); if (D.t > 50 && (D.t - 50) % each === 1 && D.i < D.seq.length) { K.tone(note(D.seq[D.i] * 2, 131), 0.4, { type: 'triangle', vol: 0.09 }); } if (D.i >= D.seq.length) { D.st = 'copy'; D.i = 0; D.t = 0; D.idle = 0; } return true; }
    if (D.st === 'copy') {
      if (++D.idle > 420) { D.st = 'show'; D.t = 0; return true; } if (!key) return true; D.idle = 0; const s = DIRS[D.seq[D.i]]; D.pose = [key[0], key[1], 0, 18]; if (key[0] === s[0] && key[1] === s[1]) { K.tone(note(D.seq[D.i] * 2, 262), 0.4, { type: 'triangle', vol: 0.09 }); D.i++; if (D.i >= D.seq.length) { D.st = 'yes'; D.t = 0; H.oct.shut = 40; for (let i = 0; i < 4; i++) K.tone(note(i * 2 + D.r * 2, 330), 0.4, { type: 'sine', vol: 0.06, at: 0.1 + i * 0.09 }); K.sparks(OX + H.ox, 183 * T + H.oy, 14, '#ffd0f0'); } }
      else { D.st = 'show'; D.t = -30; D.wrong = (D.wrong || 0) + 1; K.snd.boing(); K.pop(P.x - 20, P.y - 22, ['HEE HEE. AGAIN!', 'SHE GIGGLES.', 'NICE. BUT NO.'][D.wrong % 3], 60, '#ffd0f0'); } return true;
    }
    if (D.t > 46) { if (++D.r >= 2) { H.dance = null; H.br.hold = false; H.br.t = 0; freeArm(K); return true; } D.st = 'show'; D.t = 20; D.i = 0; D.seq = easy(K) || D.wrong > 1 ? [0, 2, 1] : [0, 2, 1, 3]; } return true;
  }
  function danceDraw(K, P) {
    const D = H.dance; if (!D) return; const n = D.seq.length, x0 = OX + H.ox - K.camX - n * 11, y = Math.max(183.4 * T + H.oy - 50, K.camY + 45); for (let i = 0; i < n; i++) { const now = D.st === 'show' ? i === D.i && D.t > 50 : false, done = D.st === 'copy' ? i < D.i : D.st === 'yes', seen = D.st === 'show' ? i <= D.i && D.t > 50 : true, x = x0 + i * 22, up = now ? 4 : 0; P.box(done ? '#5affb0' : now ? '#ffe08a' : seen ? '#4a4a8a' : '#2a2a54', x, y - up, 20, 18, '#0c0a24'); if (!seen) { P.R('#6a6ab0', x + 9, y + 8, 2, 2); continue; } arrow(P, D.seq[i], x + 10, y + 9 - up, done || now ? '#1a1030' : '#ffffff'); }
    if (D.st === 'copy' && Math.floor(H.t / 16) % 2) P.R('#ffffff', x0 + D.i * 22 + 4, y + 21, 12, 2);
  }
  const arrow = (P, d, x, y, c) => { for (let i = 0; i < 5; i++) { if (d === 0) P.R(c, x - 4 + i, y - i, 1, i * 2 + 1); else if (d === 2) P.R(c, x + 4 - i, y - i, 1, i * 2 + 1); else if (d === 1) P.R(c, x - i, y - 4 + i, i * 2 + 1, 1); else P.R(c, x - i, y + 4 - i, i * 2 + 1, 1); } if (d === 0) P.R(c, x + 1, y - 1, 4, 3); else if (d === 2) P.R(c, x - 4, y - 1, 4, 3); else if (d === 1) P.R(c, x - 1, y + 1, 3, 4); else P.R(c, x - 1, y - 4, 3, 4); };

  /* ---- THE WAY UP: 202 to 0. She swims, he holds on. The hole goes by behind them (its numbers run, he stays where he is in the level) ---- */
  const mid = (m) => (m > 150 ? 47 : m > 128 ? 47 - (150 - m) * 9 / 22 : 38) * T + 8, LAND = 59 * T, HOME = 47 * T;
  const MOTES = []; for (let i = 0; i < 40; i++) { const m = 160 - i * 3.9; MOTES.push([mid(m) + Math.sin(i * 0.62) * (m > 156 ? 20 : 58), m * T]); }
  function rideStart(K) { const o = H.oct; o.st = 'ride'; o.ride = { t: 0, st: 'lift', x0: H.x, y0: H.y, v: 0, p: 0, sx: 0, got: 0, next: 200, seen: 0, arc: 0 }; H.br.hold = true; H.motes = MOTES.map((q) => ({ x: q[0], y: q[1], got: false })); H.dance = null; K.S.air = []; for (const s of H.up) { s.on = false; s.open = 0; } }
  function rideMove(K) {
    const o = H.oct, R = o.ride, q = K.q, P = K.P; R.t++; let hx = H.x, hy = H.y; const at2 = (x, y) => { P.x = x + H.ox - P.w / 2; P.y = y + H.oy - P.h / 2; };
    P.vx = P.vy = q.vx = q.vy = q.ox = q.oy = q.cx = q.cy = 0; P.s2swim = true; P.onGround = false; P.inv = Math.max(P.inv, 2); q.dash = 0; q.lean *= 0.8; q.d = 40; q.breath = 1; q.under = 0; K.input.jumpBuf = 0; K.input.fireBuf = 0;
    if (R.st === 'lift') { const f = ease(Math.min(1, R.t / 90)); o.puff += (Math.sin(R.t / 20) * 0.5 + 0.5 - o.puff) * 0.1; o.x = lerp(OX, 47 * T + 8, ease(clamp((R.t - 30) / 90, 0, 1))); o.y = OY - ease(clamp((R.t - 20) / 100, 0, 1)) * 60; hx = lerp(R.x0, o.x, f); hy = lerp(R.y0, o.y - 74, f); at2(hx, hy); if (R.t >= 124) { const cam = K.camY - H.oy; H.off = cam + 330 - 58 * T; R.st = 'up'; R.t = 0; hop(K, 3); } return true; }
    if (R.st === 'up') {   /* open like an umbrella, shut like a fist: every beat is one push */
      const n = 62; R.p = (R.p + 1) % n; const p = R.p / n, V = 2.1 + 2.1 * clamp(R.t / 420, 0, 1); if (p < 0.4) { R.v += (V * 0.5 - R.v) * 0.09; o.puff += (1 - o.puff) * 0.12; } else { if (R.p === Math.ceil(n * 0.4)) { K.noise(0.5, { filter: 'lowpass', freq: 500, vol: 0.09 }); K.tone(96 + R.seen * 3, 0.4, { type: 'sine', vol: 0.09, slide: 150 + R.seen * 4 }); for (let i = 0; i < 14; i++) K.bubble(o.x + H.ox + (hash(i, R.t) % 90) - 45, o.y + H.oy + 80 + hash(i, 3) % 40, 1 + i % 2, 0, 1.5); } const w = (p - 0.4) / 0.6; R.v += (V * (1.75 - w * 1.1) - R.v) * 0.3; o.puff += (0 - o.puff) * 0.16; }
      const m = (o.y - 74) / T, lim = m > 158 ? 26 : 62; R.sx += (clamp(R.sx + q.hx * 26, -lim, lim) - R.sx) * 0.12; if (!q.hx) R.sx *= 0.985; const x = mid(m) + R.sx, y1 = o.y - R.v; o.x += (x - o.x) * 0.3; const dy = y1 - o.y; o.y = y1; hx = o.x; hy = o.y - 74 - (o.puff - 0.5) * 5; if (q.hx) P.face = q.hx;
      if (H.off > 0) { H.off = Math.max(0, H.off + dy); H.oy = -58 * T - H.off; H.bodies[3].y0 = H.oy + 4; for (const b of K.S.bubs) b.y -= dy; } at2(hx, hy);
      const ten = Math.floor(hy / T / 5); if (ten < R.next) { R.next = ten; R.seen++; K.tone(note(R.seen, 131), 0.9, { type: 'triangle', vol: 0.07 }); if (R.seen % 2) K.tone(note(R.seen + 2, 131), 0.9, { type: 'sine', vol: 0.05, at: 0.08 }); }
      for (const c of H.motes) if (!c.got && Math.abs(c.x - hx) < 20 && Math.abs(c.y - hy) < 20) { c.got = true; R.got++; K.candles(1, c.x + H.ox, c.y + H.oy); K.tone(note(R.seen + 5, 262), 0.35, { type: 'sine', vol: 0.06 }); }
      if (m < 146 && K.once('hole-up1')) K.say('GLITCHY', 'Good morning! Good morning! Good... MORNING!', 2.4); if (m < 64 && K.once('hole-up2')) K.say('ZOE', 'Sixty! Fifty! Kinan, how are you so FAST? ...What is THAT?', 3); if (m < 30 && K.once('hole-up3')) K.say('KINAN', 'Zoe! Move the raft!', 2);
      if (hy < 14) { R.st = 'arc'; R.t = 0; R.x0 = hx; R.y0 = hy; H.off = 0; H.oy = -58 * T; K.splash(o.x + H.ox, 9, true); K.splash(o.x + H.ox + 30, 7, true); K.snd.breach(); for (let i = 0; i < 9; i++) K.tone(note(i * 2, 262), 1.1, { type: i % 2 ? 'sine' : 'triangle', vol: 0.07, at: i * 0.06 }); K.haptic(40); H.flash = 1; for (let i = 0; i < 46; i++) K.part(o.x + H.ox + (hash(i, 5) % 120) - 60, -58 * T, { vx: ((hash(i, 6) % 100) - 50) / 18, vy: -3 - (hash(i, 7) % 100) / 18, g: 0.13, life: 70, size: 2, color: i % 3 ? '#fff0c0' : '#ffffff' }); } return true;
    }
    if (R.st === 'arc') { const n = 118, f = R.t / n, e = f < 0.5 ? f * (1.32 - 0.64 * f) : 1 - (1 - f) * (1.32 - 0.64 * (1 - f)); P.s2swim = false; q.in = null; hx = lerp(R.x0, LAND, e); hy = lerp(R.y0, -16 - P.h / 2, e) - 108 * 4 * e * (1 - e); at2(hx, hy); P.face = 1; o.x += (HOME - o.x) * 0.05; o.y += (-38 - o.y) * 0.07; o.puff += (0.6 - o.puff) * 0.1; if (R.t >= n) { o.st = 'home'; o.ride = null; H.br.hold = true; K.S.camT = null; P.vy = 0.5; q.lean = 0; K.SFX.land && K.SFX.land(); K.say('GLITCHY', 'Good... MORNING!', 2); K.say('ZOE', 'Yes. It IS morning. That is the first time you got it right.', 3.2); } return true; }
    return true;
  }
  function rideCam(K) { const R = H.oct.ride; if (!R) return null; const c = K.P.y + K.P.h / 2 - 102; if (R.st === 'lift') { H.camR = H.camR == null ? K.camY : H.camR; H.camR += (c - H.camR) * 0.06; return H.camR; } if (R.st === 'up') { const a = H.off > 0 || c > -1040 - 38 ? c : Math.max(c, -1078); H.camR += (a - H.camR) * 0.12; return Math.max(-1078, H.camR); } H.camR += (-1078 - H.camR) * 0.08; return H.camR; }

  /* ---- DRAWING WHO LIVES HERE -------------------------------------------------------------------------------------------------------------- */
  const vis = (y, r) => y + H.oy > H.y0 - r && y + H.oy < H.y1 + r;
  /* a feather star: curled up like young fern, or open like a hand. One picture for every state, kept */
  function starPic(K, s, step, sway) {
    const R = Math.round(46 * s.size), a = Math.round(s.a / 1.5708) * 1.5708; return K.pic('hstar' + s.hue + '|' + a.toFixed(1) + '|' + s.size + '|' + step + '|' + sway, R * 2, R * 2, (P) => {
      const f = step / 8, H3 = HUE[s.hue], n = 9; const tri = f > 0.3 ? H3 : [P.mix(H3[2], '#3a4478', 0.45), P.mix(H3[0], '#5a68a8', 0.5), P.mix(H3[2], '#141838', 0.6)]; for (const pass of [0, 1]) for (let i = 0; i < n; i++) {
        const k = i / (n - 1) - 0.5; let g = a + k * lerp(1.2, 2.9, f), x = R + Math.cos(a) * 2 + Math.cos(a + 1.57) * k * 9 * s.size, y = R + Math.sin(a) * 2 + Math.sin(a + 1.57) * k * 9 * s.size; const L = 9, seg = lerp(2.9, 4.3, f) * s.size * (1 - Math.abs(k) * 0.2), cu = (k < 0 ? -1 : 1) * lerp(-0.62, -0.05, f) + Math.sin(sway / 6 * TAU + i) * 0.045 * f;
        for (let j = 0; j < L; j++) { const X = x + Math.cos(g) * seg, Y = y + Math.sin(g) * seg, w = Math.max(1, 3 - j * 0.24); if (pass === 0) P.ln('#0c0a26', x, y, X, Y, w + 2); else { P.ln(j > 6 ? tri[1] : i % 2 ? tri[0] : P.mix(tri[0], tri[2], 0.35), x, y, X, Y, w); if (f > 0.45 && j > 1) { const l = 3.4 * f * s.size * (1 - j / 13); for (const q of [-1, 1]) P.ln(j % 2 ? tri[1] : tri[0], X, Y, X + Math.cos(g + q * 1.1) * l, Y + Math.sin(g + q * 1.1) * l); } if (j === L - 1 && f > 0.5) P.R('#ffffff', X - 1, Y - 1, 2, 2); } x = X; y = Y; g += cu * (0.55 + j * 0.13); }
      }
      const cx = R + Math.cos(a) * 3, cy = R + Math.sin(a) * 3, r = 6.4 * s.size; P.disc('#0c0a26', cx, cy, r + 1); P.disc(tri[2], cx, cy, r); P.disc(tri[0], cx - 0.5, cy - 0.8, r - 1.4); P.oval(tri[1], cx - 1.5, cy - r * 0.5, r * 0.45, 1);
      for (const q of [-1, 1]) { const ex = cx + q * 2.8 * s.size, ey = cy + 0.4; if (f < 0.4) P.R('#0c0a26', ex - 1.4, ey, 3, 1); else { P.R('#ffffff', ex - 1.5, ey - 2, 3, 4); P.R('#0c0a26', ex - 0.4, ey - 1, 2, 2); } } if (f >= 0.4) P.R('#0c0a26', cx - 1, cy + 3, 3, 1);
    });
  }
  function drawStars(K, P, list) { const g = K.ctx, X = H.ox - K.camX; for (const s of list) { if (!vis(s.y, 60) || s.x + X < -60 || s.x + X > K.W + 60) continue; const st = Math.round(s.open * 8), im = starPic(K, s, st, Math.floor((s.t + s.hue * 30) / 14) % 6); g.drawImage(im, Math.round(s.x + X - im.width / 2), Math.round(s.y + H.oy - im.height / 2)); if (st < 2 && H.t % 150 < 70 && !s.on) P.text('Z', s.x + X + Math.cos(s.a) * 22 + Math.sin(H.t / 20) * 2, s.y + H.oy + Math.sin(s.a) * 22 - 8 - (H.t % 150) * 0.12, '#c8d4ff'); } }
  /* the big sleepers */
  function drawDoors(K, P) {
    const X = H.ox - K.camX, Y = H.oy; for (const D of H.doors) {
      if (!vis(D.y, 120)) continue; for (const v of [D.vine, D.vine2]) if (v) { let l = 0, tot = 0; for (let i = 1; i < v.length; i++) tot += Math.hypot(v[i][0] - v[i - 1][0], v[i][1] - v[i - 1][1]); for (let i = 1; i < v.length; i++) { const a = v[i - 1], b = v[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * T / 5); for (let j = 0; j < n; j++) { const f = j / n, x = lerp(a[0], b[0], f) * T + X, y = lerp(a[1], b[1], f) * T + Y + Math.sin((i * 9 + j) / 2.3) * 1.6, on = (l + f * Math.hypot(b[0] - a[0], b[1] - a[1])) / tot < (D.open ? 1 : D.pulse || 0); P.R('#0c0a26', x - 1, y - 1, 4, 4); P.R(on ? '#fff2a0' : '#4a5a9a', x, y, 2, 2); } l += Math.hypot(b[0] - a[0], b[1] - a[1]); } }
      const f = ease(D.f), h = HUE[{ G1: 0, G2: 1, D1: 2, D2: 3, D3: 4 }[D.id]], n = 5, ex = D.x + X, ey = D.y + Y; for (const pass of [0, 1]) for (let i = 0; i < n; i++) {   /* arms right across the way; awake they fold up against the wall */
        const k = i / (n - 1) - 0.5, len = D.len + 4 - Math.abs(k) * 12, m = 14; let x = ex, y = ey + k * 14 * Math.cos(D.a), g0 = D.a + k * lerp(0.5, 0.9, f); x += k * 14 * Math.sin(D.a); for (let j = 0; j < m; j++) { const seg = len / m * lerp(1, 0.42, f), bend = lerp(-k * 0.09 + Math.sin(j * 1.1 + i * 2 + D.t / 40) * 0.14, (D.a ? 0.22 : -0.24) * (1 + k), f), xx = x + Math.cos(g0) * seg, yy = y + Math.sin(g0) * seg, w = 5 - j * 0.24; if (pass === 0) P.ln('#0c0a26', x, y, xx, yy, w + 2); else { P.ln(D.open || D.w > 0 ? (i % 2 ? h[0] : P.mix(h[0], h[2], 0.4)) : P.mix(i % 2 ? h[0] : h[2], '#34407a', 0.5), x, y, xx, yy, w); if (j % 2) { P.ln(P.mix(h[1], '#5a6ab0', D.open ? 0 : 0.5), xx, yy, xx + Math.cos(g0 + 1.2) * 6, yy + Math.sin(g0 + 1.2) * 6); P.ln(P.mix(h[1], '#5a6ab0', D.open ? 0 : 0.5), xx, yy, xx + Math.cos(g0 - 1.2) * 6, yy + Math.sin(g0 - 1.2) * 6); } } x = xx; y = yy; g0 += bend; }
      }
      const bx = ex + Math.cos(D.a) * 3, by = ey + Math.sin(D.a) * 3; P.disc('#0c0a26', bx, by, 13); P.disc(h[2], bx, by, 12); P.disc(P.mix(h[0], '#4a5a9a', D.open ? 0 : 0.4), bx - 1, by - 1, 10); for (const q of [-1, 1]) { const px = bx + 2 + q * 4.5, py = by - 1; if (D.f > 0.3) { P.R('#ffffff', px - 2, py - 3, 4, 6); P.R('#0c0a26', px - 0.5, py - 1, 2, 3); } else P.R('#0c0a26', px - 2, py + 1, 4, 1); } P.R('#0c0a26', bx, by + 5, D.f > 0.3 ? 4 : 3, 1); if (!D.open && H.t % 130 < 80) P.text('Z', bx + 12 + Math.sin(H.t / 18) * 2, by - 20 - (H.t % 130) * 0.14, '#dfe6ff', 2); if (!D.open && D.need && Math.abs(D.y - H.y) < 170) H.needs.push(D);
    }
    for (const b of BARS) { if (!vis(b[1] * T, 90)) continue; const R = rock(b[1]), x0 = b[0] * T + X, x1 = (b[2] + 1) * T + X, y0 = b[1] * T + Y - 5, y1 = (b[3] + 1) * T + Y + 5, n = Math.max(2, Math.round((x1 - x0) / 9)); for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n, w = 3; for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0), ww = w + Math.round(Math.abs(f - 0.5) * 4); P.R(css(R[0]), x - ww / 2 - 1, y, ww + 2, 1); P.R(css(R[2]), x - ww / 2, y, ww, 1); P.R(css(R[4]), x - ww / 2, y, 1, 1); } } }
  }
  /* how many lights a big sleeper wants: little jellies over it, and how many are there */
  function needs(K, P) { for (const D of H.needs) { const x0 = D.x + H.ox - K.camX + D.len / 2 - (D.need - 1) * 9, y = D.y + H.oy - 34 + Math.sin(H.t / 20) * 2; for (let i = 0; i < D.need; i++) { const on = i < (D.see || 0), x = x0 + i * 18; P.oval('#0c1a3a', x, y, 7, 6); P.oval(on ? '#fff2a0' : '#33447a', x, y, 6, 5); for (let k = -1; k < 2; k++) P.R(on ? '#fff2a0' : '#33447a', x + k * 3, y + 6, 1, 3); if (!on) P.oval('#141c40', x, y, 4, 3); } } H.needs = []; }
  const JC = (P, j, x, y, t) => {   /* a glow jelly: a bell, a face, a few threads */
    const c = HUE[j.hue], k = Math.sin(t / 9 + j.hue), w = 7 + k * 0.8, h = 7 - k * 0.7, asleep = j.st === 'asleep'; for (let i = -2; i <= 2; i++) for (let q = 0; q < 9 - Math.abs(i); q++) P.R(q % 3 ? c[0] : c[1], x + i * 2.4 + Math.sin(t / 10 + q / 2 + i) * (0.3 + q * 0.14), y + 2 + q, 1, 1); P.oval('#0c1a3a', x, y - 1, w + 1, h * 0.86); P.oval(c[0], x, y - 1, w, h * 0.72); P.oval(c[1], x, y - 3, w * 0.6, h * 0.3); P.R(c[2], x - w + 1, y + 2, w * 2 - 2, 1);
    for (const q of [-1, 1]) if (asleep) P.R('#0c1a3a', x + q * 3 - 1, y, 3, 1); else { P.R('#0c1a3a', x + q * 3 - 1, y - 1, 2, 3); P.R('#ffffff', x + q * 3 - 1, y - 1, 1, 1); } if (!asleep) P.R('#0c1a3a', x - 1, y + 2, 2, 1);
  };
  function drawGrouper(K, P) {
    const g = H.grp; if (!vis(g.y, 80) || Math.abs(g.x - H.x) > 480) return; const x = g.x + H.ox - K.camX, y = Math.round(g.y + H.oy), f = g.f, C = '#8a7a5a', aw = g.st !== 'asleep', yn = g.st === 'up' && g.n < 70 ? Math.sin(g.n / 70 * 3.1416) : 0, br = Math.sin(g.t / 34) * 1.5, tl = Math.sin(g.t / (aw ? 8 : 30)) * 4, O = '#1c1430', X = (a) => x + a * f;
    const im = K.pic('hgroup' + Math.round(br), 116, 84, (Q) => { const w = 58, h = 42 + Math.round(br) * 0; Q.oval(O, w, h, 47, 35 + Math.round(br)); Q.oval(C, w, h, 46, 34 + Math.round(br)); Q.oval('#a8966e', w + 4, h - 9, 38, 20); Q.oval('#d8c89a', w + 2, h + 20, 34, 12); const r = Q.rnd(5); for (let i = 0; i < 60; i++) { const a = r(TAU), d = Math.sqrt(r()) * 0.86, X2 = w + Math.cos(a) * d * 44, Y2 = h - 4 + Math.sin(a) * d * 28; Q.oval(i % 3 ? '#6a5a42' : '#c8b88a', X2, Y2, 2 + r(3), 1.5 + r(2)); } for (let i = 0; i < 9; i++) Q.poly(O, [w - 30 + i * 7, h - 27 - Math.sin(i / 8 * 3.1) * 6, w - 27 + i * 7, h - 38 - Math.sin(i / 8 * 3.1) * 5, w - 23 + i * 7, h - 27 - Math.sin(i / 8 * 3.1) * 6]); });
    P.poly(O, [X(-40), y, X(-64), y - 22 + tl, X(-60), y + tl, X(-64), y + 22 + tl]); P.poly('#6a5a42', [X(-40), y, X(-62), y - 18 + tl, X(-58), y + tl, X(-62), y + 18 + tl]); K.flip(im, x, y, f); const mx = X(43), my = y + 9; P.oval(O, mx, my, 7, 3 + yn * 9); if (yn > 0.1) P.oval('#c85a6a', mx, my, 5, 1 + yn * 8); P.R('#c8b88a', mx - 6, my - 5 - yn * 8, 12, 3); P.R('#b8a87a', mx - 5, my + 3 + yn * 8, 11, 3); P.disc(O, X(25), y - 8, 7); P.disc(aw ? '#fff2c0' : '#a8966e', X(25), y - 8, 6); if (aw) P.disc(O, X(26), y - 7, 3); else P.R(O, X(25) - 5, y - 7, 10, 2); P.poly('#6a5a42', [X(6), y + 8, X(-10), y + 16 + Math.sin(g.t / 12) * 3, X(-4), y + 4]);
    if (!aw && g.t % 160 < 90) P.text('Z', X(30) + Math.sin(g.t / 18) * 2, y - 40 - (g.t % 160) * 0.12, '#dfe6ff', 2);
  }
  /* the beach before breakfast: the raft with Zoe and her line, sixty metres of it with a tag at every ten */
  function drawLine(K, P) {
    if (H.s > 1) return; const X = H.ox - K.camX, Y = H.oy, x = 41.4 * T + X, y0 = Math.max(-8, H.y0 - Y), y1 = Math.min(60 * T, H.y1 - Y); if (y1 > y0) for (let y = Math.floor(y0); y < y1; y += 2) { const s = Math.sin(y / 90 + H.t / 90) * Math.min(4, y / 60); P.R(y % 8 < 4 ? '#fff2d8' : '#d8a060', x + s, y + Y, 2, 2); }
    for (let i = 1; i <= 6; i++) { const y = i * 10 * T; if (!vis(y, 20)) continue; const s = x + Math.sin(y / 90 + H.t / 90) * 4, w = Math.sin(H.t / 22 + i) * 2, c = ['#ffd23f', '#ff9a5a', '#ff7ab0', '#b88aff', '#6ac8ff', '#ff5a5a'][i - 1]; P.poly('#10204a', [s, y + Y - 8, s + 25, y + Y - 8 + w, s + 25, y + Y + 6 + w, s, y + Y + 6]); P.poly(c, [s + 1, y + Y - 7, s + 24, y + Y - 7 + w, s + 24, y + Y + 5 + w, s + 1, y + Y + 5]); P.text(String(i * 10), s + 8, y + Y - 4 + w * 0.5, '#10204a'); } if (vis(60 * T, 20)) { P.oval('#10204a', x + 1, 60 * T + Y + 12, 6, 8); P.oval('#8a96b8', x + 1, 60 * T + Y + 12, 5, 7); P.R('#d8e4ff', x - 2, 60 * T + Y + 8, 2, 6); }
  }
  function drawRaft(K, P) {
    if (H.s === 3) { const x = 44.5 * T + H.ox - K.camX + H.push, y = H.oy + 2 + Math.sin(H.t / 28) * 1.5; P.box('#c88a4a', x - 34, y - 6, 68, 8, '#4a2a1a'); for (let i = 0; i < 4; i++) P.R('#8a5a2e', x - 33 + i * 17, y - 5, 1, 6); P.R('#f0c080', x - 33, y - 5, 66, 1); for (const s of [-24, 0, 24]) P.oval('#e8e0d0', x + s, y + 4, 8, 4); return; }
    if (H.s || !H.raft) return; const m = H.raft, x = m.x - K.camX, y = m.y; P.box('#c88a4a', x, y - 1, 80, 8, '#4a2a1a'); for (let i = 0; i < 5; i++) P.R('#8a5a2e', x + 1 + i * 16, y, 1, 6); P.R('#f0c080', x + 1, y, 78, 1); for (const s of [10, 40, 70]) P.oval('#e8e0d0', x + s, y + 9, 9, 4); K.person('zoe', m.x + 30, y, { wave: K.P.x > 14 * T }); P.disc('#8a5a2e', x + 70, y - 5, 5); P.disc('#f0d8a0', x + 70, y - 5, 3);
  }
  /* MOM'S CHAIR: she puts it down for one second. It goes all the way */
  const RESTS = [[9.4 * T, -16], [29 * T, 8 * T], [59.6 * T, 35 * T], [31 * T, 87 * T]];
  function chairTick(K) {
    const c = H.chair; if (c.i >= 4) return; const r = RESTS[c.i]; if (c.st === 'rest') { c.x = r[0]; c.y = r[1]; if (c.i === 0 ? H.x > 7.5 * T : Math.hypot(H.x - c.x, H.y - c.y) < 78) { c.st = 'go'; c.n = 0; K.tone(330, 0.3, { type: 'sine', vol: 0.05, slide: 200 }); if (c.i === 0) K.say('MOM', 'I put it down for ONE second. Why is my chair leaving?', 2.8); else if (c.i === 1) K.say('KINAN', 'Mom\'s chair! Got you! ...No. I have not got you.', 2.6); else if (c.i === 3) K.say('KINAN', 'You again. Where are you GOING?', 2.2); } return; }
    c.n++; if (c.i === 0) { c.x += Math.min(2.2, c.n * 0.03); const g = beach(0, c.x); if (c.x < 26.4 * T) { c.y = g; c.a = Math.sin(c.n / 4) * 1.5; if (c.x > 21 * T && c.x < 21.2 * T) K.snd.splash && 0; } else c.y += 1.1; if (c.y > 6 * T) next(); } else { c.y += Math.min(2.3, c.n * 0.03); c.x += (c.i === 1 ? 0.55 : c.i === 2 ? -0.9 : -0.8) * Math.min(1, c.n / 40); if (c.n > 210) next(); }
    function next() { c.i++; c.st = 'rest'; c.n = 0; }
  }
  function drawChair(K, P) { const c = H.chair; if (c.i < 4 && H.s < 2 && vis(c.y, 40)) chairPic(P, c.x + H.ox - K.camX, c.y + H.oy + (c.a || 0)); const R = H.oct.ride, X = H.ox - K.camX, o = H.oct; if (H.s !== 3) { if (R) { chairPic(P, o.x + X + 62, o.y + H.oy - 34); K.person('glitchy', o.x + H.ox - 58, o.y + H.oy - 32, {}); K.drawBubble(o.x + X - 58, o.y + H.oy - 42, 15); } return; }
    const land = 65.5 * T; if (o.st === 'home') { chairPic(P, land + X, -16 + H.oy - 1); K.person('glitchy', 61.6 * T + H.ox, -16 + H.oy, { hop: (H.t % 50) / 50 }); return; } if (!R) return; if (R.st === 'arc') { const f = clamp((R.t - 10) / 100, 0, 1), y = (a, h) => lerp(-20, -16, a) - h * 4 * a * (1 - a), g = clamp((R.t - 4) / 96, 0, 1); chairPic(P, lerp(R.x0 + 40, land, f) + X, y(f, 130) + H.oy, Math.floor(R.t / 12) % 2 && f < 0.9); K.person('glitchy', lerp(R.x0 - 40, 61.6 * T, g) + H.ox, y(g, 84) + H.oy, {}); } else { chairPic(P, o.x + X + 62, o.y + H.oy - 34 - o.puff * 6); K.person('glitchy', o.x + H.ox - 60, o.y + H.oy - 32 - o.puff * 6, {}); K.drawBubble(o.x + X - 60, o.y + H.oy - 43 - o.puff * 6, 15); } }

  /* ---- THE DARK, and the light he has with him ---- */
  const darkAt = (m) => (m < 38 ? 0 : m < 62 ? (m - 38) / 24 * 0.3 : m < 90 ? 0.3 + (m - 62) / 28 * 0.24 : 0.54 + clamp((m - 90) / 34, 0, 1) * 0.04); let DARK = null; const HOLES = {};
  function hole(r, paper) { r = Math.max(8, Math.round(r / 4) * 4); const id = r + (paper ? 'p' : ''); if (HOLES[id]) return HOLES[id]; const c = document.createElement('canvas'), w = c.width = c.height = r * 2, g = c.getContext('2d'), im = g.createImageData(w, w); for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x + 0.5 - r, y + 0.5 - r) / r; if (d >= 1) continue; const v = 1 - ease(clamp((d - 0.3) / 0.7, 0, 1)), n = paper ? 7 : 11; im.data[(y * w + x) * 4 + 3] = Math.round(255 * Math.floor(v * n + BAYER[(y & 3) * 4 + (x & 3)] / 16 * 0.999) / n); } g.putImageData(im, 0, 0); return (HOLES[id] = c); }
  function dark(K, P) {
    const g = K.ctx, X = H.ox - K.camX, Y = H.oy, y0 = Math.floor(H.y0), h = Math.ceil(H.y1 - y0), a = darkAt((K.camY + 118 - Y) / T) * (H.s === 3 && H.oct.st === 'home' ? 0 : 1) * (1 - (H.oct.free >= 5 ? H.oct.warm * 0.25 : 0)); H.dk = a; if (a < 0.02) return; if (!DARK) DARK = document.createElement('canvas'); if (DARK.width !== K.W || DARK.height !== h) { DARK.width = K.W; DARK.height = h; }
    const d = DARK.getContext('2d'); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, K.W, h); d.fillStyle = 'rgba(3,6,26,' + a + ')'; d.fillRect(0, 0, K.W, h); d.globalCompositeOperation = 'destination-out'; const cut = (x, y, r, k) => { x += X; y += Y - y0; if (r < 4 || x < -r || x > K.W + r || y < -r || y > h + r) return; const c = hole(r, K.paper); d.globalAlpha = k == null ? 1 : k; d.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.width / 2)); };
    const n = lights(); cut(H.x, H.y, 62 + n * 9); for (const j of H.jel) cut(j.x, j.y, j.st === 'asleep' ? 40 : j.wake > 0 ? 58 + j.wake : 58); for (const s of (H.s === 3 ? H.up : H.stars)) cut(s.x + Math.cos(s.a) * 14, s.y + Math.sin(s.a) * 14, 22 + s.open * 44, 0.5 + s.open * 0.5); for (const D of H.doors) if (H.s < 3) { const L = D.len / 2; cut(D.x + Math.cos(D.a) * L, D.y + Math.sin(D.a) * L, 46 + D.f * 40, 0.55 + 0.45 * D.f); }
    const o = H.oct; if (H.s === 2 || H.s === 3) { cut(o.x, o.y + 10, 118 + o.warm * 60, 0.62 + o.warm * 0.38); if (o.st === 'bound') { const q = KNOT[Math.min(4, o.free)]; cut(q[0] + (o.free === 4 ? o.roll : 0), q[1], 56, 0.9); } if (H.s === 2) cut(46.4 * T, 201.6 * T, 50, 0.9); } if (H.s === 3 && H.motes) for (const c of H.motes) if (!c.got) cut(c.x, c.y, 16); for (const c of K.S && self.__none || []) void c; if (H.s === 1) { cut(H.grp.x, H.grp.y, 60, 0.6); cut(H.chair.x, H.chair.y - 8, 26, 0.6); }
    for (const c of CANDLES) if (H.s === c[2] && !(Math.abs(c[0] * T + 8 - H.x) < 12 && Math.abs(c[1] * T + 8 - H.y) < 16)) cut(c[0] * T + 8, c[1] * T + 6, 16, 0.75); d.globalAlpha = 1; g.drawImage(DARK, 0, y0);
    /* what glows by itself: the skin of the rock, the plankton, the eyes */
    if (a > 0.3) { const XX = K.camX - H.ox, cx0 = Math.floor(XX / CH), cx1 = Math.floor((XX + K.W) / CH), cy0 = Math.floor((H.y0 - Y) / CH), cy1 = Math.floor((H.y1 - Y) / CH); g.save(); g.globalAlpha = 0.86 + 0.14 * Math.sin(H.t / 50); for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) { const c = chunk(H, cx, cy); if (c && c.any) g.drawImage(c.glow, cx * CH - XX, Math.round(cy * CH + Y)); } g.restore(); eyes(K, P); }
  }
  /* there is always somebody watching. They are only curious */
  const EYES = (() => { const o = []; for (let i = 0; i < 90; i++) { const m = 74 + (i * 1.37) % 122, r = Math.floor(m); let u = hash(i, 77) % 64 + 6; for (let n = 0; n < 40 && !(MAP[at(u, r)] === 1 && (MAP[at(u + 1, r)] !== 1 || MAP[at(u - 1, r)] !== 1)); n++) u = u >= N - 3 ? 2 : u + 1; if (MAP[at(u, r)] !== 1) continue; const s = MAP[at(u + 1, r)] !== 1 ? 1 : -1; o.push({ x: u * T + 8 + s * 2, y: r * T + 8, i: i }); } return o; })();
  function eyes(K, P) { for (const e of EYES) { if (!vis(e.y, 10)) continue; const x = e.x + H.ox - K.camX, y = Math.round(e.y + H.oy), d = Math.hypot(e.x - H.x, e.y - H.y), t = H.t + e.i * 47; if (x < 0 || x > K.W || d < 52 || t % 420 > (H.eyes > 0 ? 400 : 250) || t % 130 < 6) continue; const c = ['#ffe9a0', '#a0ffe0', '#ffb8e0', '#c0d0ff'][e.i % 4], l = H.x > e.x ? 1 : 0, w = e.i % 3 ? 3 : 4; for (const q of [0, w + 3]) { P.R(c, x - 4 + q, y - 2, w, w); P.R('#0a0a20', x - 4 + q + l * (w - 2), y - 1, 2, 2); } if (H.eyes > 0 && H.eyes === 400 - (e.i % 9) * 34 && d < 260) K.pop(e.x + H.ox - 14, e.y + H.oy - 14, ['Morning.', 'Morning!', 'Good morning.', 'Shhh.', 'Oh, hello.', 'Morning, dear.'][e.i % 6], 80, c); } }
  /* the far dark is not empty: lantern fish, and now and then a long chain of lights that is one single animal */
  function farLights(K, P) {
    const a = clamp(((H.dk || 0) - 0.18) * 3, 0, 1); if (a <= 0) return; const g = K.ctx, W = K.W, Y = H.oy, X = Math.round((K.camX - H.ox) * 0.5), y0 = H.y0, h = H.y1 - H.y0, V = Math.round((K.camY - Y) * 0.5), n = K.lite ? 18 : 46; g.save();
    for (let i = 0; i < n; i++) { const w = W + 80, x = mod(hash(i, 21) % 997 - X + Math.sin(H.t / 160 + i) * 22, w) - 40, y = y0 + mod(hash(i, 22) % 991 - V + Math.cos(H.t / 130 + i * 2) * 9, h + 40) - 20, b = 0.5 + 0.5 * Math.sin(H.t / (30 + i % 9 * 6) + i); if (inRock(x + K.camX - H.ox, y - Y)) continue; g.globalAlpha = a * (0.25 + 0.55 * b); P.R(['#8af0ff', '#7ab0ff', '#ffc0f0', '#c0ffd8'][i % 4], x, y, i % 3 ? 2 : 1, 1); if (i % 5 === 0) { P.R('#e8ffff', x + 3, y + 1, 1, 1); P.R('#5a90c0', x - 4, y, 4, 1); } }
    if (!K.lite) for (const [u, m, c, l] of [[30, 82, '#7ae8ff', 30], [54, 101, '#ff9ae0', 26], [44, 119, '#9ab0ff', 30], [32, 137, '#8affd0', 26], [22, 192, '#ff9ae0', 30], [52, 190, '#7ae8ff', 34]]) { const y = m * T + Y; if (y < y0 - 60 || y > H.y1 + 60) continue; for (let i = 0; i < l; i++) { const f = i / l, q = H.t / 90 + u, x = u * T + H.ox - K.camX + Math.sin(q * 0.4) * 60 + Math.cos(f * 5 + q) * 34 * f + i * 4.4 - 60, yy = y + Math.sin(f * 7 + q) * 22; if (inRock(x + K.camX - H.ox, yy - Y)) continue; g.globalAlpha = a * (0.35 + 0.5 * Math.max(0, Math.sin(H.t / 10 - i * 0.7))); P.R(c, x, yy, 2, 2); if (i % 3 === 0) P.R(c, x + Math.sin(H.t / 20 + i) * 2, yy + 3, 1, 3); } }
    g.restore();
  }
  const inRock = (x, y) => cellAt(GRID[H.k], Math.floor(x / T), Math.floor(y / T)) === 1;
  function glows(K, P) {
    farLights(K, P); const X = H.ox - K.camX, Y = H.oy, a = clamp((H.dk || 0) * 1.4, 0.15, 1), lite = K.lite; if (!lite) { for (const j of H.jel) if (vis(j.y, 60)) P.glow(HUE[j.hue][0], j.x + X, j.y + Y, j.st === 'asleep' ? 20 : 34, 0.5 * a); for (const s of (H.s === 3 ? H.up : H.stars)) if (s.open > 0.1 && vis(s.y, 60)) P.glow(HUE[s.hue][0], s.x + X + Math.cos(s.a) * 18, s.y + Y + Math.sin(s.a) * 18, 44, 0.42 * s.open * a); if (H.oct.warm > 0.1 && (H.s >= 2)) P.glow('#ff9a5a', H.oct.x + X, H.oct.y + Y, 130, 0.3 * H.oct.warm * a); if (H.dk > 0.1) P.glow('#ffe9b0', H.x + X, H.y + Y, 34, 0.2 * a); }
    for (const j of H.jel) if (vis(j.y, 30)) JC(P, j, Math.round(j.x + X), Math.round(j.y + Y), j.t); const g = K.ctx; g.fillStyle = H.dk > 0.3 ? '#a8f0ff' : '#eafffb'; for (const s of H.snow) { const y = s.y + Y; if (y < Y + 8) continue; g.globalAlpha = 0.25 + 0.4 * (s.k % 1); const l = clamp(Math.hypot(s.vx, s.vy) * 3.4, 1, 12); if (l < 2) g.fillRect(Math.round(s.x + X), Math.round(y), s.k > 1 ? 2 : 1, 1); else { const ux = s.vx / (Math.abs(s.vx) + Math.abs(s.vy)), uy = s.vy / (Math.abs(s.vx) + Math.abs(s.vy)); for (let i = 0; i < l; i += 2) g.fillRect(Math.round(s.x + X - ux * i), Math.round(y - uy * i), Math.abs(ux) > 0.5 ? 2 : 1, Math.abs(uy) > 0.5 ? 2 : 1); } } g.globalAlpha = 1;
    if (H.motes && H.s === 3) for (const c of H.motes) if (!c.got && vis(c.y, 20)) { const x = c.x + X, y = c.y + Y + Math.sin(H.t / 12 + c.y) * 2; lite || P.glow('#ffd86a', x, y, 16, 0.6); P.disc('#fff6d0', x, y, 3); P.disc('#ffd23f', x, y, 2); P.R('#ffffff', x - 6 + (H.t >> 3) % 2, y, 13, 1); P.R('#ffffff', x, y - 6 + (H.t >> 3) % 2, 1, 13); }
    /* the morning over their heads on the way up, and the last flash of it */
    if (H.s === 3 && H.off + 58 * T < 90 * T && H.oct.st === 'ride') { const m = clamp(1 - (K.camY - Y) / (70 * T), 0, 1); if (m > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const q = g.createLinearGradient(0, H.y0, 0, H.y1); q.addColorStop(0, 'rgba(255,200,90,' + 0.62 * m * m + ')'); q.addColorStop(0.6, 'rgba(255,150,80,' + 0.24 * m * m + ')'); q.addColorStop(1, 'rgba(255,120,120,0)'); g.fillStyle = q; g.fillRect(0, H.y0, K.W, H.y1 - H.y0); g.restore(); } } if (H.flash > 0) { P.R('rgba(255,240,190,' + clamp(H.flash, 0, 1) * 0.7 + ')', 0, H.y0, K.W, H.y1 - H.y0); }
  }
  /* how deep: the number, the hole as a thin line, and Zoe's voice */
  function hud(K, P) {
    if (H.oct.st === 'home' || H.s === 3 && !H.oct.ride) return; const up = H.y1 - H.y0 > K.W, d = Math.max(0, Math.round(H.depth)); if (d < 1 && !H.count) return; const X = H.ox - K.camX, x1 = up ? clamp(H.x + X + 78, 90, K.W - 60) : K.W - 9, y = up ? H.y + H.oy - 116 : K.camY + 31, s = String(d), w = s.length * 12 + 10; P.box('rgba(8,16,48,.72)', x1 - w - 8, y - 4, w + 9, 18, '#5a8ac8'); P.text(s, x1 - w - 3, y, '#ffffff', 3 - 1); P.text('M', x1 - 7, y + 5, '#a8e8ff');
    const h = 64, bx = x1 - 3, by = y + 18; P.R('rgba(8,16,48,.72)', bx - 1, by - 1, 5, h + 2); for (let i = 0; i < h; i++) P.R(css(ramp(WQ, i / h * 200)), bx, by + i, 3, 1); P.R('#ffffff', bx - 3, by + clamp(d / 202, 0, 1) * (h - 1), 9, 1); P.R('#ffd23f', bx, by + 60 / 202 * h, 3, 1);
    if (H.count > 0 && H.countText) { const l = H.countText.length * 8 + 34, a = Math.min(1, H.count / 14), g = K.ctx, xx = x1 - w - 14 - l; g.save(); g.globalAlpha = a; P.box('#fff8ea', xx, y - 4, l, 18, '#1b1220'); P.text('ZOE', xx + 4, y + 3, '#c0603a'); P.text(H.countText, xx + 22, y, '#1b1220', 2); g.restore(); }
    if (H.oct.st === 'bound' && H.s === 2) for (let i = 0; i < 5; i++) { const xx = x1 - 6 - i * 13 - 10, yy = y + 24, on = 4 - i < H.oct.free; P.disc('#0c1030', xx, yy, 5); P.disc(on ? '#ff8a5a' : '#4a4a72', xx, yy, 4); if (on) P.R('#fff2d0', xx - 1, yy - 2, 2, 2); }
  }
  function bigWords(K, P) { const b = H.big; if (!b) return; const n = Math.min(b.s.length, Math.floor(b.t / 9)), k = 4, w = b.s.length * 4 * k, x = Math.round(K.W / 2 - w / 2), y = Math.round(K.camY + 74), g = K.ctx, a = clamp((230 - b.t) / 30, 0, 1); g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const yy = y + Math.round(Math.sin(H.t / 14 + i * 0.6) * 3); P.text(b.s[i], x + i * 4 * k + 2, yy + 2, '#3a1028', k); P.text(b.s[i], x + i * 4 * k, yy, '#ffe6b8', k); } g.restore(); }

  /* ---- ALL OF IT TOGETHER ------------------------------------------------------------------------------------------------------------------- */
  function rockNow(K) { K.S.camSnap = false; }
  SEA.toy('hole-world', {
    build(d, base, K) {
      const list = [], O = { x: OX, y: OY, t: 0, st: 'away', free: 0, k: 0, warm: 0, joy: 0, puff: 0.5, turn: 0, spin: 0, a0: null, roll: 0, roll2: 0, want: 0, shut: 0, ride: null };
      H = { t: 0, s: 0, k: 0, ox: 0, oy: surfRow(0), off: 0, bodies: K.S.bodies.slice(), made: 0, paper: false, hop: null, cam: null, sun: 0, depth: 0, x: 0, y: 0, y0: 0, y1: 240, vy0: 0, vy1: 240, trail: [], dashN: 0, found: 0, woken: 0, told: 0, ten: 0, count: 0, eyes: 0, snow: [], needs: [], hint: 0, br: { t: 0, v: 0, hold: false }, oct: O, hit: { x: 0, y: 0 }, dance: null, motes: null, push: 0, flash: 0, big: null, later: null, chair: { i: 0, st: 'rest', x: RESTS[0][0], y: -16, n: 0 }, grp: { x: 44.5 * T, y: 98 * T, t: 0, w: 0, n: 0, st: 'asleep', f: -1 } };
      if (madeFor !== K.L) { CHUNKS = new Map(); JOBS.clear(); } H.bodies.forEach((b, s) => { b.x0 = s * PW * T - 400; b.x1 = (s + 1) * PW * T + 400; b.y0 = surfRow(s) + 4; b.y1 = 1000; b.h = b.v = null; });
      H.jel = JELS.map((j, i) => ({ x: j[0] * T, y: j[1] * T, hue: j[2], st: 'asleep', t: i * 40, wake: 0, way: [] })); H.stars = STARS.map((d2, i) => Object.assign({ id: d2[0], size: d2[4], hue: i % 5, t: i * 37, open: 0, on: false, air: 0, said: 0, left: 0 }, seat(d2), d2[5])); H.doors = DOORS.map((D, i) => Object.assign({ t: i * 50, f: 0, open: false, pulse: 0, w: 0 }, D));
      H.up = []; for (let m = 24; m < 162; m += 4) for (const s of [-1, 1]) { const mm = m + (s > 0 ? 2 : 0); let u = Math.floor(mid(mm) / T); while (u > 1 && u < N - 2 && UPMAP[at(u + s, mm)] !== 1) u += s; list.push(u); H.up.push({ id: 'up', x: u * T + 8 + s * 7, y: mm * T + 8, a: s > 0 ? 3.1416 : 0, size: 1, hue: hash(m, s) % 5, t: m * 9, open: 0, on: false, said: 0 }); }
      K.S.bodies = [H.bodies[0]]; for (const D of H.doors) shut(K, D, true); shutCells(K, [[43, 96, 45, 100]], true); H.raft = K.pad(80, { x: 33 * T, y: surfRow(0) - 5, look: 'none', f: (m) => { m.y = Math.round(surfRow(0) - 4 + Math.sin(H.t / 30) * 1.4 + (m.dip || 0)); } }); return H;
    },
    pre(o, K) { K.P.vaderCd = Math.max(K.P.vaderCd | 0, 30); },   /* (the cat's pull asks only how far to the side a candle is, not how deep: from up here he would drag the whole hole's candles through the rock) */
    move(o, K) { if (o.oct.ride) return rideMove(K); if (o.dance) return danceMove(K); if (o.oct.st === 'free' && o.oct.n > 30 && !K.q.ride) return liftMove(K); return false; },
    tick(o, K) {
      o.t++; if (o.hop) { hopped(K); o.x = K.cx() - o.ox; o.y = K.cy() - o.oy; return; } const s = clamp(Math.floor(K.cx() / (PW * T)), 0, 3), P = K.P; if (s !== o.s || o.k !== (s === 3 ? 1 : 0)) piece(K, s); o.x = K.cx() - o.ox; o.y = K.cy() - o.oy; const m = o.y / T; o.depth = Math.max(0, (o.y - 4) / T); if (s === 3 && !o.oct.ride && o.oct.st !== 'home') { o.oct.st = 'home'; o.oct.x = HOME; o.oct.y = -38; o.oct.warm = 1; o.oct.free = 5; }
      if (!o.oct.ride && !K.q.ride && !P.dead) { if (s === 0 && m > 66) return hop(K, 1); if (s === 1 && m > 134) return hop(K, 2); if (s === 1 && m < 64.6) return hop(K, 0); if (s === 2 && m < 132.6) return hop(K, 1); }
      if (s && K.L.s2 && K.L.s2.cps) K.L.s2.cps.forEach((c) => { if (c.x < s * PW * T - 40) c.hit = true; });   /* (the flags of the pieces behind him are behind him) */
      if (o.flash > 0) o.flash -= 0.02; if (o.big && ++o.big.t > 230) o.big = null; if (P.dead) return; if (s === 2 && o.found < 3) { o.jel.forEach((j, i) => { if (i < 4) { j.st = 'with'; j.x = o.x; j.y = o.y; } }); o.found = 4; }   /* (he goes on from the flag at 148 on another day: his jellies have waited there) */
      jellies(K); starsTick(K); if (s === 1) grouper(K); breath(K); snowTick(K); told(K); hints(K); chairTick(K); octTick(K);
      if (o.oct.st === 'home') { o.oct.t++; o.oct.y = -38 + Math.sin(o.t / 34) * 3; o.oct.puff = 0.6; o.sun = Math.min(1, o.sun + 0.0016); if (m > 12) K.push(0, -Math.min(4, (m - 12) * 0.5)); }
      if (o.oct.ride && s === 3) { o.push += (o.y < 40 * T ? (-210 - o.push) * 0.03 : 0); for (const q of o.up) { if (!q.on && Math.abs(q.y - o.oct.y) < 130) { q.on = true; } q.t++; q.open += ((q.on ? 1 : 0) - q.open) * 0.07; } }
    },
    cam(o, K, want) { if (o.cam != null) { const y = o.cam; o.cam = null; K.S.camT = y; return y; } const r = rideCam(K); if (r != null) return r; if (o.dance) { const y = 183.4 * T + H.oy - 136; K.S.camT = y; return y; } void want; void rockNow; return null; },
    back(o, K) {
      const g = K.ctx, t = g.getTransform(); o.paper = K.paper; o.made = 0; if (madeFor !== K.L) { CHUNKS.clear(); JOBS.clear(); madeFor = K.L; } o.y0 = -t.f / t.d; o.y1 = (g.canvas.height - t.f) / t.d; o.vy0 = o.y0 - o.oy; o.vy1 = o.y1 - o.oy;
      const P = K.pen; if (o.s === 0 || o.s === 3) sky(o, K, P); scenery(o, K, P, o.y0, o.y1); if (o.ahead && o.made < ROWS) for (let cy = 24; cy > 19 && o.made < ROWS; cy--) for (let cx = 2; cx < 8 && o.made < ROWS; cx++) chunk({ k: 1, t: o.t, get made() { return o.made; }, set made(v) { o.made = v; }, paper: o.paper }, cx, cy, true);
    },
    mid(o, K) {
      const g = K.ctx, P = K.pen; if (o.y1 > 240) { g.save(); g.beginPath(); g.rect(0, 240, K.W, o.y1 - 240); g.clip(); for (let y = 240; y < o.y1; y += 4) P.R(css(ramp(WQ, (y - o.oy) / T)), 0, y, K.W, 4); scenery(o, K, P, 240, o.y1); g.restore(); }
      drawLine(K, P); drawChairIf(K, P); if (o.s < 3) { drawDoors(K, P); drawStars(K, P, o.stars); if (o.s === 1) drawGrouper(K, P); } else drawStars(K, P, o.up); denBack(K, P); if (!(o.oct.st === 'home' || o.oct.ride && o.oct.ride.st === 'arc')) octDraw(K, P); denFront(K, P); drawRaft(K, P);
    },
    front(o, K) { if (o.oct.st === 'home' || o.oct.ride && o.oct.ride.st === 'arc') void 0; },
    over(o, K) { const P = K.pen; rockOver(o, K); dark(K, P); glows(K, P); danceDraw(K, P); needs(K, P); },
    hud(o, K) { hud(K, K.pen); bigWords(K, K.pen); },
    again(o, K) { o.hop = null; o.dance = null; o.br.hold = false; o.trail = []; for (const j of o.jel) if (j.st !== 'asleep') { j.st = 'with'; j.x = K.cx() - o.ox; j.y = K.cy() - o.oy; } if (o.oct.st === 'bound') { o.oct.a0 = null; } },
    state(o) { return { s: o.s, depth: Math.round(o.depth), lights: lights(), found: o.found, woken: o.woken, doors: o.doors.filter((d) => d.open).map((d) => d.id), arms: o.oct.free, oct: o.oct.st, k: o.oct.k, v: Math.round(o.br.v * 100) / 100, bt: o.br.t, dance: o.dance && { st: o.dance.st, need: DIRS[o.dance.seq[clamp(o.dance.i, 0, o.dance.seq.length - 1)]][2] }, ride: o.oct.ride ? o.oct.ride.st : null, got: o.oct.ride ? o.oct.ride.got : null, grouper: o.grp.st, made: CHUNKS.size }; }
  });
  function drawChairIf(K, P) { if (H.oct.st === 'home' || H.oct.ride && H.oct.ride.st === 'arc') octDraw(K, P); drawChair(K, P); }
})();
