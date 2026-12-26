/* WORLD 12, THE BAHAMAS. 12-secret THE LOBSTER PARADE (Bimini, at night, under the moon). Every autumn the spiny lobsters walk over the sand in single file.
   He goes in front, with Captain Ruth's biggest soup pot on his head: it has a window, it is full of air, and it is heavy, so he WALKS down here and his jumps are long and slow.
   THE LINE goes exactly where he went, step for step and hop for hop. One button more: KICK knocks on the pot. BONG means HOLD TIGHT (nobody can be pulled out of the
   line then), and it means COME HERE (so a broken line is always mended). The three turns of it:
     1  the triggerfish: it waits for whoever does not hold tight;   2  the front must meet the end (a ring round a stone), and later it must not (a knot);
     3  the ray who sleeps over the way: there nobody may knock, and her wing is a door for a long line.
   At the edge of the deep every lobster taps the pot as it goes by, one note each. A line of forty-two plays the whole song. */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  /* ---- THE GROUND, in rows: [columns, from, to] ---- */
  const RUNS = [[14, -8], [10, -7, 2], [10, 2.5, 7], [30, 7], [4, 7.5, 9], [30, 9], [4, 8.5, 7], [26, 7], [2, 7.5, 8], [32, 8],         /* 0 the beach, 34 the first ones, 68 the terrace, 102 the sea grass, 130 the ring */
    [3, 9, 11], [11, 11], [3, 10, 8], [8, 8], [2, 7.5, 7], [12, 7], [4, 7.5, 9], [14, 9], [4, 8.5, 7], [10, 7], [4, 7.5, 9], [2, 9.5, 10], [40, 10],   /* 162 the ray, 179 the open sand, 239 the knot */
    [4, 9.5, 8], [20, 8], [15, 8], [19, 8], [12, 7.5, 2], [10, 1, -8], [22, -8]];                                              /* 279 grandmother, 303 the great plain, 337 the beach */
  const ground = []; let last0 = 0; for (const [n, a, b] of RUNS) { for (let i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / Math.max(1, n - 1))) * 2) * 8); last0 = n; } void last0;
  const COLS = ground.length;
  /* the stones: [c0, r0, c1, r1] */
  const ROCK = [
    [46, 6, 46, 6], [50, 5, 51, 6], [56, 6, 56, 6],                                                       /* three stones to hop over */
    [70, 8, 73, 8], [74, 6, 86, 6], [74, 7, 74, 8], [81, 5, 84, 5],                                        /* the terrace, and the hollow under it */
    [110, 4, 112, 4], [115, 2, 118, 2], [121, 0, 124, 0],                                                  /* the shelves over the sea grass (they stand on legs that are painted behind) */
    [143, 4, 145, 5], [153, 5, 157, 7], [155, 3, 157, 4],                                                  /* the stone for the ring; the gallery */
    [196, 6, 197, 6], [214, 8, 215, 8], [226, 6, 228, 6],
    [243, -3, 244, 3], [245, -3, 248, -1], [245, 2, 248, 3], [243, 4, 248, 6], [249, -4, 256, -2], [257, -3, 276, -1], [252, 4, 254, 6], [257, 4, 268, 6], [271, 0, 276, 6],   /* the knot: a passage below, a passage above, a shaft at the front (249), a short chimney (255) and a long way to the other one (269) */
    [286, 3, 300, 3], [298, 4, 300, 5], [288, 2, 299, 2]                                                     /* grandmother's roof */
  ];
  const WATER_Y = -6 * 16 + 4, T = 16;

  KinanLevels.register({
    id: '12-secret', world: 12, slot: 10, name: 'THE LOBSTER PARADE', theme: 310, up: 16, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: COLS, heights: ground, solid: ROCK,
    spawn: { col: 2, row: -9 }, goal: { col: 376, row: -9 }, s2checkpoints: [[2, -8], [132, 8], [240, 10]],
    candles: [
      [45, 4], [47, 3], [49, 3], [51, 3], [53, 4], [56, 3], [64, 5], [71, 6], [74, 4], [78, 4], [82, 2], [84, 3], [88, 5], [84, 8], [80, 8],
      [111, 2], [115, 0], [117, 0], [121, -2], [124, -2], [116, 5], [120, 5], [138, 6], [142, 2], [144, 1], [146, 2], [144, 7], [154, 2], [156, 0], [159, 4],
      [166, 9], [169, 9], [172, 9], [175, 9], [184, 6], [190, 4], [197, 3], [203, 6], [208, 7], [214, 5], [221, 5], [227, 3], [232, 5],
      [247, 8], [253, 8], [250, 3], [250, 0], [256, 4], [256, 1], [262, 8], [262, 2], [266, 2], [270, 4], [270, 1], [274, 8], [284, 6], [290, 6], [304, 6], [308, 6]
    ],
    goldenCandle: { col: 76, row: 8 },
    secrets: [{ kind: 'hidden', col: 76, row: 8, prize: 'GOLDEN CANDLE' }, { kind: 'visible', col: 123, row: -2, prize: 'heart+candles' }, { kind: 'skill', col: 246, row: 1, prize: 'heart+candles' }],
    talk: [
      [3, 'KINAN', 'Good morning, Dr. Nia!'],
      [4, 'DR. NIA', 'It is midnight, Kinan. But good morning. Tonight the lobsters walk, one behind the other. Nobody knows who starts.'],
      [8, 'MOM', 'I put my chair by the water. Now there is only water.'],
      [10, 'CAPTAIN RUTH', 'You have to walk down there, so you need my biggest pot. It has a window. It had soup in it until ten.'],
      [12, 'DAD', 'If they will not share the road, they are just being SHELLfish.'],
      [30, 'KINAN', 'It is very quiet in here. It smells of soup.'],
      [97, 'KINAN', 'Somebody is following us. Somebody with a very small mouth.'],
      [160, 'KINAN', 'She is asleep. Shh. Nobody touches the pot. Nobody HOPS.'],
      [240, 'KINAN', 'Up there are five more! But if I cross my own line, we get a knot.'],
      [306, 'KINAN', 'Oh. We are not the only ones.'],
      [363, 'CAPTAIN RUTH', 'My pot! And how was the soup?'],
      [366, 'KINAN', 'The soup was good. The walk was better.']
    ],
    sea: {
      water: [[14, -6, 358, 14]], quiet: true, breath: 9, hide: [[0, -16, COLS + 40, 14]],
      grass: [[112, 126, 7, 26], [36, 39, 7, 14], [92, 96, 9, 16], [205, 210, 9, 14], [221, 225, 7, 12], [324, 334, 8, 16]],
      fish: [[60, 1, 'blue', 7, 40], [92, 2, 'silver', 12, 50], [150, 0, 'striped', 5, 20], [204, 1, 'silver', 14, 60], [230, 2, 'blue', 8, 40], [284, 0, 'silver', 9, 40], [322, 2, 'silver', 14, 50]],
      folk: [[5, -9, 'nia', { wave: true }], [8, -9, 'mom'], [11, -9, 'ruth'], [13, -9, 'dad'], [364, -9, 'ruth', { wave: true }], [371, -9, 'nia', { wave: true }], [373, -9, 'dad']],
      toys: [['bimini-parade', { at: [0, COLS - 1] }]]
    }
  });
  if (!SEA) return;

  /* ---- NUMBERS AND HELPERS ------------------------------------------------------------------------------------------------------------------ */
  const TAU = 6.2832, CH = 128, A = SEA.art, HAZE = '#1b3f8e', clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (a, n) => ((a % n) + n) % n, ease = (f) => f * f * (3 - 2 * f), lerp = (a, b, f) => a + (b - a) * f;
  const hash = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = (n ^ (n >>> 13)) * 1274126177; return (n ^ (n >>> 16)) >>> 0; };
  const rgb = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  function noise(n, seed) { const w = 256 / n, p = new Float32Array(w * w), o = new Float32Array(65536); for (let i = 0; i < w * w; i++) p[i] = (hash(i, seed) % 1000) / 1000; for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const a = x / n, b = y / n, i = Math.floor(a), j = Math.floor(b), u = ease(a - i), v = ease(b - j), I = (i + 1) % w, J = (j + 1) % w; o[y * 256 + x] = lerp(lerp(p[j * w + i], p[j * w + I], u), lerp(p[J * w + i], p[J * w + I], u), v); } return o; }
  let NS = null; const ns = () => NS || (NS = [noise(32, 11), noise(8, 12), noise(4, 13), noise(64, 14)]), nz = (t, x, y) => t[((y & 255) << 8) | (x & 255)];
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  /* the line of the sand, in px (as the game cuts it from the heights); stone or not, by the block; how deep in the stone */
  const surf = (x) => { const c = clamp(Math.floor(x / T), 0, COLS - 1), a = ground[c > 0 ? c - 1 : c], b = ground[c]; return a + (b - a) * clamp(x / T - c, 0, 1); };
  const R0 = -8, R1 = 14, STONE = new Uint8Array(COLS * (R1 - R0)); for (const [c0, r0, c1, r1] of ROCK) for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) STONE[(r - R0) * COLS + c] = 1;
  const stone = (c, r) => (c >= 0 && c < COLS && r >= R0 && r < R1 && STONE[(r - R0) * COLS + c] ? 1 : 0);
  const INNER = (() => { const D = new Uint8Array(STONE.length).fill(9); for (let k = 0; k < 6; k++) for (let r = R0; r < R1; r++) for (let c = 0; c < COLS; c++) { const i = (r - R0) * COLS + c; if (!STONE[i]) { D[i] = 0; continue; } let m = 9; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) m = Math.min(m, stone(c + a, r + b) ? D[(r + b - R0) * COLS + c + a] : b > 0 && (r + b) * T >= surf((c + a) * T + 8) ? 9 : 0); D[i] = Math.min(D[i], m + 1); } return D; })();
  const inner = (c, r) => (stone(c, r) ? INNER[(r - R0) * COLS + c] : 0);
  /* the ground under a point (sand, or the top of a stone): where somebody with many feet stands */
  function floorY(x, y) { const c = Math.floor(x / T), s = surf(x); for (let r = Math.floor((y + 3) / T); r * T < s; r++) if (stone(c, r) && !stone(c, r - 1)) return r * T; return s; }

  /* moonlight: [outline, shade, body, light, top], for the sand and for the stone; and the sand goes on down into the dark */
  const SAND = ['#26306c', '#5468ac', '#8299d4', '#b4c8f0', '#f2f8ff'].map(rgb), DUNE = ['#4c5490', '#8a90be', '#b9bcd8', '#d9d8e8', '#f8f4f4'].map(rgb), ROCKC = ['#10163e', '#28336e', '#435899', '#6d8ecb', '#b4def6'].map(rgb), CAVE = ['#10163e', '#2b2c66', '#473f86', '#7a64b0', '#cfb2f2'].map(rgb), DEEP = rgb('#0c1238');

  let CHUNKS = new Map(), madeFor = null; const JOBS = new Map(), ROWS = 34;
  function* bake(cx, cy, paper) {   /* one piece of ground, 128 x 128, row by row, so that the next pieces are ready before he is there */
    const c = document.createElement('canvas'), glow = document.createElement('canvas'), n = CH + 2, X0 = cx * CH, Y0 = cy * CH, q = ns(); c.width = c.height = glow.width = glow.height = CH; const F = new Float32Array(n * n), S = new Float32Array(n * n), D = new Float32Array(n * n); let any = false;
    for (let y = 0; y < n; y++) {
      yield; const Y = Y0 + y - 1, fy = Y / T - 0.5, r = Math.floor(fy), v = fy - r; for (let x = 0; x < n; x++) {
        const X = X0 + x - 1, fx = X / T - 0.5, u = Math.floor(fx), w = fx - u, i = y * n + x; S[i] = Y - surf(X) + 0.5; let s = -1; if (Y < 260) { s = (stone(u, r) * (1 - w) + stone(u + 1, r) * w) * (1 - v) + (stone(u, r + 1) * (1 - w) + stone(u + 1, r + 1) * w) * v; if (s > 0) { s += (nz(q[1], X, Y) - 0.5) * 0.2 + (nz(q[0], X * 2, Y * 2) - 0.5) * 0.14; D[i] = (inner(u, r) * (1 - w) + inner(u + 1, r) * w) * (1 - v) + (inner(u, r + 1) * (1 - w) + inner(u + 1, r + 1) * w) * v; } s -= 0.5; } F[i] = s; if (s > 0 || S[i] > 0) any = true;
      }
    }
    const out = { c: c, glow: glow, used: 0, any: any }, g = c.getContext('2d'); if (any) {
      const im = g.createImageData(CH, CH), p = im.data, gl = glow.getContext('2d').createImageData(CH, CH), z = gl.data;
      for (let y = 0; y < CH; y++) {
        yield; const Y = Y0 + y; for (let x = 0; x < CH; x++) {
          const i = (y + 1) * n + x + 1, s = F[i], sd = S[i]; if (s <= 0 && sd <= 0) continue; const X = X0 + x, o = (y * CH + x) * 4, n1 = nz(q[0], X, Y), n2 = nz(q[1], X + 60, Y), n3 = nz(q[2], X, Y); let t, pal, dark = 0;
          if (s > 0 && sd < 5 + n1 * 5) {   /* stone */
            const gx = F[i + 1] - F[i - 1], gy = F[i + n] - F[i - n], len = Math.hypot(gx, gy) || 1e-3, up = gy / len, d = Math.min(9, s / Math.max(0.03, len / 2)), din = D[i]; pal = X > 243 * T && X < 277 * T ? CAVE : ROCKC;
            t = 2.2 + (n1 - 0.5) * 1.3 + (n2 - 0.5) * 0.5 - Math.max(0, din - 1.15) * 0.45 + gx / len * -0.35 * (d < 7 ? 1 : 0); const bed = Math.sin((Y + n1 * 26 + nz(q[3], X, Y) * 30) / 6.5); if (bed > 0.82) t -= 0.5; else if (bed < -0.86) t += 0.35;
            if (n2 > 0.74 && n3 > 0.45) t -= 1.1; else if (nz(q[1], X + 60, Y - 2) > 0.74 && n3 > 0.4) t += 0.5;
            if (up > 0.45 && d < 6) t = d < 2.2 ? 4 : d < 4 + n3 * 2 ? 3.3 : t + 0.5; else if (up < -0.4 && d < 6) t -= 1.1 * (1 - d / 6) + 0.3; if (d < 1.15 && !(up > 0.45)) t = paper ? 0.25 : 0; if (sd > -7 && sd < 0) t -= 0.4 * (1 + sd / 7);
            if (paper) { if (d >= 1.15 && d < 2.4 && up <= 0.45 && up > -0.3) t += 0.9; t += (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.62; }
            if (d < 2.6 && up < 0.45) { const h = hash(X >> 1, Y >> 1) % 100; if (h < (nz(q[0], X + 90, Y * 2) > 0.5 ? 18 : 3)) { const c2 = [[120, 255, 230], [140, 210, 255], [255, 190, 240]][h % 3]; z[o] = c2[0]; z[o + 1] = c2[1]; z[o + 2] = c2[2]; z[o + 3] = 200; } }
          } else {   /* sand: bright where the moon lies on it, with ripples, then shells, then the dark */
            const d = sd, wet = Y - WATER_Y - 12 + (n1 - 0.5) * 22 + (nz(q[3], X, 40) - 0.5) * 22, dry = wet < 0 || wet < 14 && BAYER[(y & 3) * 4 + (x & 3)] / 16 > wet / 14 && (X < 14 * T || X > 357 * T || d > 6); pal = dry ? DUNE : SAND; const rip = Math.sin((X + n1 * 34) / 7.5 + d * 0.35); t = d < 1.6 ? 4 : d < 4 + n3 * 3 ? 3.2 + rip * 0.3 : 2.75 - (d - 4) / 46 + rip * 0.22 * clamp(1 - d / 50, 0, 1) + (n1 - 0.5) * 0.7;
            const bed = Math.sin((d + n1 * 22 + nz(q[3], X, Y) * 34) / 8.5); if (bed > 0.8) t -= 0.3; if (n2 > 0.79 && n3 > 0.5) t += 0.6; if (paper) t += (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.6; dark = clamp((d - 18) / 120, 0, 1) * 0.92; if (!paper) dark = Math.round(dark * 9) / 9;
          }
          t = clamp(t, 0, 4); const steps = paper ? 1 : 2, tt = Math.round(t * steps) / steps, j = Math.min(3, Math.floor(tt)), h = tt - j; let r0 = lerp(pal[j][0], pal[j + 1][0], h), r1 = lerp(pal[j][1], pal[j + 1][1], h), r2 = lerp(pal[j][2], pal[j + 1][2], h); if (dark) { r0 = lerp(r0, DEEP[0], dark); r1 = lerp(r1, DEEP[1], dark); r2 = lerp(r2, DEEP[2], dark); } p[o] = r0; p[o + 1] = r1; p[o + 2] = r2; p[o + 3] = 255;
        }
      }
      g.putImageData(im, 0, 0); glow.getContext('2d').putImageData(gl, 0, 0);
    }
    for (const o of growing()) if (o.x > X0 - 80 && o.x < X0 + CH + 80 && o.y > Y0 - 90 && o.y < Y0 + CH + 90) { yield; const P = SEA.brush(g, 1e9); out.any = true; g.save(); g.translate(-X0, -Y0); o.f(P, o.x, o.y); g.restore(); } return out;
  }
  function chunk(o, cx, cy, soon) {
    const key = cx + '|' + cy; let c = CHUNKS.get(key); if (c) { c.used = o.t; return c; } if (soon && o.made >= ROWS) return null;
    let j = JOBS.get(key); if (!j) { if (JOBS.size > 40) JOBS.clear(); JOBS.set(key, j = bake(cx, cy, o.paper)); } for (;;) { if (soon && o.made >= ROWS) return null; o.made++; const r = j.next(); if (r.done) { c = r.value; break; } }
    JOBS.delete(key); if (CHUNKS.size > 110) { let old = null; for (const [i, q] of CHUNKS) if (!old || q.used < old[1].used) old = [i, q]; CHUNKS.delete(old[0]); } c.used = o.t; CHUNKS.set(key, c); return c;
  }

  /* ---- WHAT GROWS HERE, and what lies in the sand: once and for all, by chance and by the place ---- */
  let GROW = null; const BUSY = [[38, 60], [100, 112], [136, 152], [158, 184], [284, 302], [306, 318], [360, 381]];   /* (room for the ones who act) */
  function fan(P, x, y, h, c, s) { const a = P.lit(c, -0.35), b = P.lit(c, 0.3); P.R(a, x - 1, y - h * 0.35, 2, h * 0.35); const go = (X, Y, g, l, n) => { const X2 = X + Math.sin(g) * l, Y2 = Y - Math.cos(g) * l; P.ln(n > 2 ? a : n > 1 ? c : b, X, Y, X2, Y2, n > 3 ? 2 : 1); if (!n) return; const q = 0.36 + ((s >>> n) % 5) * 0.05; go(X2, Y2, g - q, l * 0.8, n - 1); go(X2, Y2, g + q, l * 0.8, n - 1); if (n === 2) go(X2, Y2, g, l * 0.9, 0); }; go(x, y - h * 0.3, 0, h * 0.2, 5); }
  const brainy = (P, x, y, r, c) => P.clip(x - r - 3, y - r * 2 - 4, r * 2 + 6, r * 2 + 3, () => A.brain(P, x, y - r * 0.35, r, c));
  const feather = (P, x, y, h, s) => { const c = ['#7ab8ff', '#c890ff', '#ff9ad8', '#7af0d8'][s % 4]; for (let i = 0; i < h; i++) { const X = x + Math.sin(i / 9 + s) * 2, l = Math.round(Math.sin(clamp((i - h * 0.25) / (h * 0.75), 0, 1) * 3.1) * 6); P.R(P.lit(c, -0.4), X, y - i, 1, 1); if (i % 2 && l > 0) { P.R(P.lit(c, -0.2), X - l, y - i - l * 0.4, l, 1); P.R(P.lit(c, -0.2), X + 1, y - i - l * 0.4, l, 1); P.R(P.lit(c, 0.5), X - l, y - i - l * 0.4, 1, 1); P.R(P.lit(c, 0.5), X + l, y - i - l * 0.4, 1, 1); } } };
  function shell(P, x, y, h) {   /* old things in the sand */
    const a = 'rgba(214,226,255,.42)', d = 'rgba(20,26,76,.6)', k = h % 5, s = 4 + (h >>> 8) % 5; if (k === 0) for (let i = 0; i < 40; i++) { const g = i / 5.2, r = s * 1.4 * i / 40; P.R(d, x + Math.cos(g) * r + 1, y + Math.sin(g) * r + 1, 2, 2); P.R(a, x + Math.cos(g) * r, y + Math.sin(g) * r, 2, 1); }
    else if (k === 1) { P.R(a, x - 11, y, 22, 1); for (let i = 0; i < 7; i++) { const l = Math.round(Math.sin((i + 1) / 8 * 3.1) * 5); P.R(a, x - 8 + i * 3, y - l, 1, l * 2 + 1); } P.oval(a, x + 12, y, 4, 3); P.R(d, x + 13, y - 1, 1, 1); P.ln(a, x - 11, y, x - 16, y - 4); P.ln(a, x - 11, y, x - 16, y + 4); }
    else if (k === 2) { for (let i = -3; i <= 3; i++) P.ln(a, x, y + s * 0.7, x + i * s * 0.36, y - s * (1 - Math.abs(i) * 0.12)); P.R(d, x - s, y + s * 0.7 + 1, s * 2, 1); } else if (k === 3) { P.disc(d, x + 1, y + 1, s); P.disc(a, x, y, s); for (let i = 0; i < 5; i++) { const g = i * 1.2566 - 1.57; P.ln(d, x, y, x + Math.cos(g) * s * 0.8, y + Math.sin(g) * s * 0.8); } } else { P.oval(d, x, y + 1, s, 3); P.oval(a, x, y, s, 2); }
  }
  function growing() {
    if (GROW) return GROW; const out = GROW = [], CO = ['#e87ab8', '#f0a868', '#a878e8', '#e8787a', '#7ac890', '#e0c060', '#6aa8f0', '#e89ab0'], put = (x, y, f) => out.push({ x: x, y: y, f: f });
    for (let c = 18; c < 352; c++) {
      const h = hash(c, 5), x = c * T + 8, y = surf(x) + 2, z = (h >>> 6) % 100, k = CO[h % 8], busy = BUSY.some((q) => c >= q[0] && c <= q[1]); if (ground[c] !== ground[Math.min(COLS - 1, c + 1)] || stone(c, Math.floor(y / T) - 1)) continue; const roof = floorY(x, -200) < y - 20;
      if (z < 6) put(x, y, (P, a, b) => A.star(P, a, b - 3, k)); else if (z < 9) put(x, y, (P, a, b) => A.conch(P, a, b - 1)); else if (busy) continue; else if (roof) { if (z < 50) put(x, y, (P, a, b) => feather(P, a, b, 10 + h % 9, h)); }
      else if (z < 20) put(x, y, (P, a, b) => fan(P, a, b, 24 + h % 20, k, h)); else if (z < 26) put(x, y, (P, a, b) => brainy(P, a, b, 9 + h % 7, k)); else if (z < 32) put(x, y, (P, a, b) => A.tubes(P, a, b, 14 + h % 12, k, 3 + h % 2)); else if (z < 36) put(x, y, (P, a, b) => A.barrel(P, a, b, 15 + h % 6, 14 + h % 9, k)); else if (z < 44) put(x, y, (P, a, b) => feather(P, a, b, 16 + h % 14, h));
    }
    for (let r = R0; r < R1; r++) for (let c = 0; c < COLS; c++) {
      if (!stone(c, r)) continue; const h = hash(c * 5 + 1, r + 40), x = c * T + 8, z = (h >>> 6) % 100, k = CO[(h >>> 3) % 8];
      if (!stone(c, r - 1) && r * T < surf(x) - 8) { const y = r * T + 2, high = !stone(c, r - 2) && !stone(c, r - 3), path = c > 283 && c < 302 || stone(c, r - 4) || stone(c, r - 3); if (path) { if (z < 22) put(x, y, (P, a, b) => feather(P, a, b, 9 + h % 7, h)); } else if (z < 10 && high) put(x, y, (P, a, b) => fan(P, a, b, 20 + h % 18, k, h)); else if (z < 20) put(x, y, (P, a, b) => brainy(P, a, b, 8 + h % 6, k)); else if (z < 30) put(x, y, (P, a, b) => A.tubes(P, a, b, 10 + h % 10, k, 3)); else if (z < 36) put(x, y, (P, a, b) => A.table(P, a, b, 22 + h % 10, k)); }
      if (!stone(c, r + 1) && (r + 1) * T < surf(x) - 20 && z > 62) { const y = r * T + 13, l = 4 + h % 9; put(x, y, (P, a, b) => { for (let i = 0; i < l; i++) { const w = Math.max(1, Math.round((1 - i / l) * 5)); P.R('#10163e', a - w / 2 - 1, b + i, w + 2, 1); P.R('#4a5ea4', a - w / 2, b + i, w, 1); P.R('#86a4dc', a - w / 2, b + i, 1, 1); } }); }
    }
    for (let i = 0; i < 280; i++) { const h = hash(i, 77), x = (h % 6090), y = surf(x) + 26 + (h >>> 9) % (surf(x) < -60 ? 150 : 70); put(x, y, (P, a, b) => shell(P, a, b, h >>> 4)); } return out;
  }
  /* the legs of stones that seem to hang: they stand behind the way, darker. [column, top row, width] */
  const LEGS = [[111, 5, 14], [116.5, 3, 15], [122.5, 1, 16], [143.2, 6, 9], [145.8, 6, 8], [155.5, 8, 26], [196.8, 7, 16], [227, 7, 22], [287, 4, 14], [293, 4, 16], [299.4, 6, 14], [254, 7, 12], [262, 7, 20], [269.5, 7, 10], [274, 7, 30]];
  function legs(o, K, P) {
    for (const [c, r, w] of LEGS) { const x = c * T, X = x - K.camX, y0 = r * T - 3, y1 = surf(x) + 3; if (X < -40 || X > K.W + 40 || y1 <= y0) continue; for (let y = y0; y < y1; y += 2) { const f = (y - y0) / (y1 - y0), ww = w * (0.8 + 0.35 * Math.pow(Math.abs(f - 0.45) * 2, 2)) + (hash(y, r) % 3); P.R('#141c4e', X - ww / 2 - 1, y, ww + 2, 2); P.R('#22306c', X - ww / 2, y, ww, 2); P.R('#3a4e94', X - ww / 2, y, 3, 2); if (hash(y, c * 2) % 5 < 2) P.R('#18225a', X - ww / 2 + 4 + hash(y, 3) % Math.max(2, w - 7), y, 3, 2); } }
  }

  /* ---- THE PLACE (the original look; the new one is made from it): the water of the night. Everything else is painted by the toy, for both looks ---- */
  SEA.place(310, { water: 'night' }, function (scene) {
    scene.layers = []; scene.tile = () => true; scene.floor = { dry: '#b9bcd8', wet: '#0c1238' };
    scene.sea = Object.assign({}, scene.sea, { pal: ['#4a86d8', '#2f66bc', '#23509e', '#1b3f8e', '#142f70'], deep: 330, far: [], rays: 0.1, net: 0.2, veil: ['#3a6ad0', 0.04, 0.1, '#0c1a58'], line: '#e8f2ff', lid: '#8fb4f0' }); return scene;
  });
  const SKY = {}; const strip = (id, w, h, paint) => SKY[id] || (SKY[id] = SEA.canvas(w, h, paint, 0, true));
  const tileX = (g, c, p, y, K) => { const w = c.width, off = -Math.round(mod(K.camX * p, w)); for (let x = off; x < K.W; x += w) g.drawImage(c, x, Math.round(y)); };
  function moonX(K) { return K.W * 0.62 - (K.camX > 300 * T ? 60 : 0); }
  /* the night over the sea: stars, the moon and its road on the water */
  function sky(o, K, P) {
    const g = K.ctx, line = WATER_Y - 22, W = K.W; if (o.y0 > WATER_Y + 4) return; const top = line - 420; P.R('#0a1038', 0, Math.min(o.y0, top) - 4, W, Math.max(0, top - o.y0) + 8);
    tileX(g, strip('sky', 128, 420, (Q) => Q.fadeV(0, 0, 128, 420, [[0, '#0a1038'], [0.4, '#101a52'], [0.7, '#1c2f7c'], [0.9, '#3a55aa'], [1, '#6a86cc']])), 0, top, K);
    tileX(g, strip('stars', 640, 360, (Q, w) => { const r = Q.rnd(3); for (let i = 0; i < 230; i++) { const x = r(w), y = r(350), b = r() * r(); Q.R(Q.fade(['#ffffff', '#cfe0ff', '#ffe8c8'][i % 3], 0.35 + b * 0.65), x, y, 1, 1); if (b > 0.7) { Q.R('rgba(255,255,255,.3)', x - 1, y, 3, 1); Q.R('rgba(255,255,255,.3)', x, y - 1, 1, 3); } } for (let i = 0; i < 260; i++) { const f = r(), x = f * w, y = 60 + Math.sin(f * 6.28) * 40 + r(-34, 34); Q.R(Q.fade('#b8ccff', 0.1 + r() * 0.16), x, y, 2, 1); } }), 0.02, line - 370, K);
    for (let i = 0; i < 9; i++) if (Math.sin(o.t / 23 + i * 2.4) > 0.86) { const x = mod(hash(i, 8) % 640 - K.camX * 0.02, 640), y = line - 330 + hash(i, 9) % 250; P.R('#ffffff', x - 2, y, 5, 1); P.R('#ffffff', x, y - 2, 1, 5); }
    const mx = moonX(K), my = line - 92; P.glow('#a8c4ff', mx, my, 90, 0.5); P.glow('#eef4ff', mx, my, 34, 0.6); P.disc('#dfe9ff', mx, my, 16); P.disc('#f6f9ff', mx, my, 15); for (const [a, b, r] of [[-5, -4, 4], [4, 3, 3], [-3, 6, 2], [6, -6, 2], [1, -2, 1.5]]) P.disc('#d3dff8', mx + a, my + b, r);
    tileX(g, strip('cl', 720, 70, (Q, w) => { const r = Q.rnd(6); for (let i = 0; i < 7; i++) A.cloud(Q, i * w / 7 + r(40), 18 + r(36), 40 + r(50), '#4a62b0', '#2c3f8c'); }), 0.05, line - 74, K);
    tileX(g, strip('far', 900, 90, (Q, w) => { Q.fadeV(0, 26, w, 64, ['#6a8ad4', '#3f60b4', '#2c4c9e', '#24418e']); Q.R('#c4d6ff', 0, 26, w, 1); const r = Q.rnd(4); for (let i = 0; i < 120; i++) { const y = 28 + r() * r() * 58; Q.R(Q.fade('#dce8ff', 0.4), r(w), y, 3 + (y - 28) * 0.3, 1); } for (const [x, l] of [[70, 150], [420, 110], [640, 190]]) { for (let i = 0; i < l; i++) { const h = 3 + Math.sin(i / l * 3.14) * 8 + Math.sin(i / 7) * 1.4; Q.R('#18265e', x + i, 26 - h, 1, h + 1); Q.R('#2c4488', x + i, 26 - h, 1, 1); } for (let i = 0; i < l / 20; i++) A.palm(Q, x + 8 + i * 20 + r(8), 20, 13 + r(6), r(-3, 3), { leaf: '#18265e' }); Q.R('#8fa8e0', x - 6, 26, l + 12, 1); } }), 0.14, line - 26, K);
    for (let i = 0; i < 26; i++) { const f = (i * 7 % 26) / 26, y = line + 1 + f * 21, w = 3 + (hash(i, 2) % 7) * (0.5 + f); if (Math.sin(o.t / 11 + i * 1.7) > -0.2) P.R('#f2f7ff', mx - w / 2 + Math.sin(o.t / 17 + i) * (3 + f * 12), y, w, 1); }
  }
  /* THE PLAIN behind him: sand as far as one can see, bright with haze far away, darker near by. Lines of others walk there, first one, later many. And in it stand
     the things one remembers a night by: [the column where it is right in the middle, how fast it passes, what] */
  const HZ = 30, BANDS = 7, FAR = [[34, 2, 'heads', 1], [52, 4, 'spires', 1], [70, 3, 'fans', 1], [88, 5, 'heads', 2], [106, 3, 'spires', 2], [124, 4, 'arch', 1], [146, 5, 'fans', 2], [150, 2, 'heads', 3], [170, 3, 'arch', 2], [190, 4, 'spires', 3], [209, 4, 'boat', 1], [226, 5, 'heads', 4], [234, 2, 'spires', 1], [252, 3, 'heads', 1], [268, 4, 'fans', 1], [288, 3, 'arch', 1], [300, 5, 'fans', 3], [318, 2, 'heads', 2], [330, 3, 'spires', 2], [342, 4, 'heads', 3]];
  function farPic(o, kind, s, b) {
    const f = b / BANDS, z = 0.5 + f * 0.85, W2 = Math.round(230 * z), H2 = Math.round(150 * z), key = kind + s + b + (o.paper ? 'p' : ''); if (SKY[key]) return SKY[key];
    const B = ['#3f74cc', '#24489c'], c = mixc(B[0], B[1], f);
    return (SKY[key] = SEA.canvas(W2, H2, (P, w, h) => {
      const r = P.rnd(s * 97 + b * 7 + kind.length), d = P.lit(c, -0.2), l = P.lit(c, 0.26), ll = P.lit(c, 0.5), y0 = h - 6 * z, dome = (x, rx, ry) => { P.oval(d, x, y0, rx, ry); P.oval(c, x - rx * 0.12, y0 - ry * 0.12, rx * 0.86, ry * 0.86); P.oval(l, x - rx * 0.24, y0 - ry * 0.5, rx * 0.5, ry * 0.32); for (let i = 0; i < rx * 0.9; i++) { const a = r() * 3.14, q = 0.3 + r() * 0.6; P.R(i % 3 ? d : l, x + Math.cos(a) * rx * q, y0 - Math.sin(a) * ry * q, 2 * z, 1); } for (let i = -rx * 0.7; i < rx * 0.5; i += 2) P.R(ll, x + i, y0 - ry * Math.sqrt(Math.max(0, 1 - i * i / rx / rx)), 2, 1); };
      const fern = (x, y, q) => { for (let i = -3; i <= 3; i++) { const X = x + i * q * 0.17, Y = y - q * (1 - Math.abs(i) * 0.13); P.ln(i < 0 ? l : d, x, y, X, Y); P.ln(c, x + (X - x) * 0.5, y + (Y - y) * 0.5, X + 3 * z, Y + 4 * z); P.ln(c, x + (X - x) * 0.7, y + (Y - y) * 0.7, X - 3 * z, Y + 2 * z); } };
      const spire = (x, ww, hh) => { for (let y = 0; y < hh; y++) { const q = ww * (0.55 + 0.45 * Math.sin(y / hh * 2.4 + 0.5)) + Math.sin(y / 4 + x) * z, X = x - q / 2; P.R(d, X, y0 - y, q, 1); P.R(c, X, y0 - y, q * 0.7, 1); P.R(l, X, y0 - y, Math.max(1, q * 0.2), 1); } P.oval(l, x - ww * 0.08, y0 - hh, ww * 0.26, 2 * z); };
      if (kind === 'heads') { dome(w * 0.3, 40 * z, 46 * z); dome(w * 0.62, 52 * z, 34 * z); dome(w * 0.85, 22 * z, 22 * z); fern(w * 0.28, y0 - 42 * z, 26 * z); fern(w * 0.7, y0 - 28 * z, 30 * z); fern(w * 0.12, y0, 24 * z); }
      else if (kind === 'spires') { for (let i = 0; i < 9; i++) spire(w * (0.14 + 0.72 * i / 8) + r(-6, 6), (15 + r(8)) * z, (30 + Math.sin(i / 8 * 3.14) * 62 + r(26)) * z); dome(w * 0.5, 70 * z, 14 * z); fern(w * 0.9, y0, 28 * z); }
      else if (kind === 'arch') { for (let x = 0; x < w; x++) { const f2 = x / w, top = y0 - (Math.sin(Math.min(1, f2 * 1.1) * 3.14) * 40 + 62 + Math.sin(x / 9) * 3 + Math.sin(x / 23 + s) * 7) * z * Math.pow(Math.min(1, Math.min(f2, 1 - f2) * 4.5), 0.45), in2 = (f2 - 0.52) / 0.29, ho = in2 * in2 < 1 ? y0 - Math.sqrt(1 - in2 * in2) * (58 + Math.sin(x / 5) * 2) * z : y0; P.R(c, x, top, 1, Math.max(0, ho - top)); P.R(l, x, top, 1, 3 * z); P.R(ll, x, top, 1, 1); P.R(d, x, ho - 5 * z, 1, 5 * z); { const q = nz(ns()[0], x, s * 50), v = Math.max(0, ho - top); P.R(d, x, top + v * (0.35 + q * 0.4), 1, v * 0.7); if (nz(ns()[1], x, s * 30) > 0.62) P.R(l, x, top + v * 0.2 + q * 9, 2, 1); if (hash(x, s) % 6 === 0) P.R(d, x, top + 6 * z + hash(x, 2) % Math.max(4, Math.round(20 * z)), 5 * z, 2 * z); } if (ho < y0 && hash(x, 9) % 9 === 0) P.R(d, x, ho, 1, (3 + hash(x, 5) % 7) * z); } fern(w * 0.2, y0 - 66 * z, 24 * z); fern(w * 0.72, y0 - 84 * z, 28 * z); }
      else if (kind === 'fans') for (let i = 0; i < 7; i++) { const x = w * (0.1 + i * 0.13), q = (36 + r(40)) * z; const go = (X, Y, g, L, n) => { const X2 = X + Math.sin(g) * L, Y2 = Y - Math.cos(g) * L; P.ln(n > 2 ? d : n > 1 ? c : l, X, Y, X2, Y2, n > 2 && z > 0.8 ? 2 : 1); if (n) { go(X2, Y2, g - 0.36 - r() * 0.2, L * 0.78, n - 1); go(X2, Y2, g + 0.36 + r() * 0.2, L * 0.78, n - 1); } }; go(x, y0, r(-1, 1) * 0.12, q * 0.32, 5); }
      else if (kind === 'boat') { const x = w * 0.2, y = y0; P.poly(d, [x - 4 * z, y - 30 * z, x + 118 * z, y - 18 * z, x + 104 * z, y + 4 * z, x + 14 * z, y + 4 * z]); P.poly(c, [x, y - 28 * z, x + 114 * z, y - 17 * z, x + 100 * z, y + 2 * z, x + 16 * z, y + 2 * z]); for (let i = 0; i < 4; i++) P.ln(d, x + (4 + i * 4) * z, y - (22 - i * 6) * z, x + (112 - i * 3) * z, y - (12 - i * 4) * z); P.ln(ll, x, y - 29 * z, x + 114 * z, y - 18 * z); P.ln(d, x + 46 * z, y - 24 * z, x + 74 * z, y - 122 * z, 3 * z); P.ln(l, x + 45 * z, y - 24 * z, x + 73 * z, y - 122 * z); P.ln(d, x + 50 * z, y - 34 * z, x + 112 * z, y - 40 * z, 2 * z); for (let i = 0; i < 7; i++) { const X = x + (54 + i * 8) * z; P.ln(i % 2 ? d : c, x + (72 - i) * z, y - (112 - i * 8) * z, X, y - (36 + i % 3) * z); } P.oval(d, x + 66 * z, y - 8 * z, 8 * z, 6 * z); fern(x + 92 * z, y - 18 * z, 26 * z); fern(x + 10 * z, y - 28 * z, 18 * z); }
    }));
  }
  const mixc = (a, b, f) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * f).toString(16).padStart(2, '0')).join(''); };
  function plain(o, K, P) {
    const g = K.ctx, W = K.W, base = o.sky, mid = K.camX + W / 2; P.glow('#7fb4ff', moonX(K), base + 6, Math.max(180, W * 0.42), 0.5, 60);
    for (let b = 0; b < BANDS; b++) {
      const f = b / BANDS, y = base + Math.pow(f, 1.5) * 118, h = 34 + b * 12, p = 0.12 + f * 0.62, c = strip('pl' + b + (o.paper ? 'p' : ''), 768, h + 26, (Q, w) => {
        const cc = mixc('#4c86dc', '#1f3f92', Math.pow(f, 0.8)), r = Q.rnd(b + 20), hill = (x) => 12 + Math.sin(x / w * TAU * 2 + b * 1.7) * (2 + b * 0.9) + Math.sin(x / w * TAU * 5 + b) * (1 + b * 0.3), q = ns();
        for (let x = 0; x < w; x++) { const y0 = hill(x), n = nz(q[0], x, b * 40), m = nz(q[3], x, b * 60 + 9); Q.R(cc, x, y0, 1, h + 26 - y0); if (n > 0.36) Q.R(Q.lit(cc, 0.3 - f * 0.08), x, y0, 1, 1 + (n > 0.6 ? 1 : 0)); Q.R(Q.lit(cc, 0.1), x, y0 + 2, 1, 2 + b * 0.6 + m * 5); if (b > 2 && nz(q[1], x, b) > 0.62) Q.R(Q.lit(cc, 0.16), x, y0 + 7 + m * b * 4, 1, 1); if (b > 2) Q.R(Q.lit(cc, -0.1), x, y0 + 12 + m * 10 + b * 2, 1, h); }
        for (let i = 0; i < 6 + b; i++) { const x = r(w), y1 = hill(x) + 3 + r(4 + b * 3), z = 0.3 + f * 0.8, cl = Q.lit(cc, i % 2 ? -0.2 : -0.13); if (i % 3 === 0) { Q.oval(cl, x, y1, 9 * z, 6 * z); Q.oval(Q.lit(cl, 0.2), x - 2 * z, y1 - 3 * z, 4 * z, 2 * z); } else if (i % 3 === 1) for (let k = 0; k < 5; k++) Q.ln(cl, x + k * 2 * z, y1 + 1, x + (k * 4 - 8) * z, y1 - (7 + r(6)) * z); else for (let k = 0; k < 4; k++) { const hh = (5 + r(7)) * z; Q.R(cl, x + k * 4 * z, y1 - hh, Math.max(1, 3 * z), hh + 2); Q.R(Q.lit(cl, 0.3), x + k * 4 * z, y1 - hh, Math.max(1, 3 * z), 1); } }
      });
      for (const [col, band, kind, s] of FAR) { if (band !== b) continue; const im = farPic(o, kind, s, b), X = Math.round((col * T - mid) * p + W / 2 - im.width / 2); if (X < W && X + im.width > 0) g.drawImage(im, X, Math.round(y + 8 + 6 * (0.5 + f) - im.height)); }
      tileX(g, c, p, y - 12, K); files(o, K, P, b, p, y, f); if (b === 1 || b === 4) flyers(o, K, P, b, p, y);
    }
  }
  /* spotted eagle rays: three of them, sometimes, high over the plain */
  function flyers(o, K, P, b, p, y) {
    const mid = K.camX + K.W / 2, z = b > 2 ? 1 : 0.6; for (const col of b > 2 ? [104, 222, 326] : [62, 196, 276]) for (let i = 0; i < 3; i++) { const X = (col * T - mid) * p + K.W / 2 + mod(o.t * 0.35 + i * 34 * z, 900) - 450, Y = y - 92 - i * 13 * z - (i === 1 ? 12 : 0) + Math.sin(o.t / 60 + i) * 6, w = Math.sin(o.t / 22 - i * 0.6) * 8 * z; if (X < -40 || X > K.W + 40) continue; const c = b > 2 ? '#1c3478' : '#3a68be', l = b > 2 ? '#6a94dc' : '#6a9ae4'; P.poly(c, [X + 14 * z, Y, X + 3 * z, Y - 3 * z, X - 6 * z, Y - 13 * z - w, X - 7 * z, Y - 1, X - 5 * z, Y + 9 * z + w, X + 3 * z, Y + 3 * z]); P.ln(l, X + 3 * z, Y - 3 * z, X - 6 * z, Y - 13 * z - w); P.ln(c, X - 7 * z, Y, X - 28 * z, Y + 2 + w * 0.2); P.R(l, X - 2 * z, Y - 3, 1, 1); P.R(l, X - 4 * z, Y + 2, 1, 1); P.R(l, X + 1, Y + 1, 1, 1); } }
  /* close to the glass: dark sea fans and grass at the lower edge. They pass faster than he does, and never stand over the way */
  function near(o, K, P) {
    if (K.lite) return; const g = K.ctx, mid = K.camX + K.W / 2; for (let i = 0; i < 15; i++) { const col = 26 + i * 23 + hash(i, 6) % 9, X = (col * T - mid) * 1.45 + K.W / 2; if (X < -90 || X > K.W + 90) continue; const h = 46 + hash(i, 4) % 26, k = i % 3 === 1 ? 1 : 0, im = strip('nr' + i, 130, 90, (Q) => { const c = '#0c1444', l = '#1f3278', r = Q.rnd(i + 5); if (k === 0) { const go = (x, y, a, L, n) => { const x2 = x + Math.sin(a) * L, y2 = y - Math.cos(a) * L; Q.ln(n < 2 ? l : c, x, y, x2, y2, Math.max(1, n - 1)); if (n) { go(x2, y2, a - 0.3 - r() * 0.1, L * 0.8, n - 1); go(x2, y2, a + 0.34 + r() * 0.1, L * 0.8, n - 1); } }; go(65, 92, 0, h * 0.27, 5); } else for (let j = 0; j < 16; j++) { const x = 24 + j * 5.4 + r(4), hh = h * (0.35 + Math.sin(j / 15 * 3.14) * 0.6), v = r(-10, 10), cc = j % 3 ? c : l; for (let y = 0; y < hh; y++) { const f = y / hh; Q.R(cc, x + v * f * f, 90 - y, Math.max(1, Math.round(4 * (1 - f))), 1); } } }); g.drawImage(im, Math.round(X - 65), Math.round(Math.max(Math.min(o.y1, 286) - 76, surf(K.camX + X) - 78 + h))); }
  }
  /* the others: a line is a string of little lights on legs. They know nothing of the song yet */
  function files(o, K, P, b, p, y, f) {
    const X = K.camX, n = X < 60 * T ? (b === 3 ? 1 : 0) : X < 130 * T ? (b % 3 === 0 ? 1 : 0) : X < 240 * T ? (b % 2 ? 1 : 0) : o.many > 0.02 ? 1 + (o.many > 0.5 ? 1 : 0) : 1; if (!n) return; const g = K.ctx, z = 0.3 + f * 0.75, step = 11 * z, cnt = K.lite ? 26 : 60, L = Math.max(2, Math.round(5 * z)), im = [0, 1].map((up) => strip('fl' + b + up, L * 2 + 14, 14, (Q) => { Q.R(f > 0.4 ? '#a8486a' : '#7a4a88', 0, 8, L * 2 - 1, Math.max(1, Math.round(2.4 * z))); Q.R('#ff9a68', 1, 8 - up * (f > 0.5 ? 1 : 0), L + 1, 1); if (f > 0.35) { Q.R('#ffd9b0', L * 2 - 1, 7, 1, 1); Q.ln('#c8705a', L * 2 - 1, 8, L * 2 + step * 0.6, 8 - 3 * z); } }));
    for (let k = 0; k < n; k++) { const head = mod(hash(b, k) % 1100 + o.t * (0.22 + f * 0.3) * (o.many ? 1.2 : 1) - X * p, 1400) - 150; for (let i = 0; i < cnt; i++) { const x = head - i * step; if (x < -4 || x > K.W + 4) continue; const wx = x + X * p, yy = y + 4 + k * 5 * z + b * 0.8 + Math.sin(wx / 70 + b) * 3 * z + Math.sin(wx / 768 * TAU * 2 + b * 1.7) * (2 + b * 0.7), up = Math.sin(o.t / 6 + i) > 0.4 ? 1 : 0; g.drawImage(im[up], Math.round(x - L), Math.round(yy) - 8); if (o.many > 0 && (o.t + i * 5) % 40 < 5) P.R('#fff2c8', x, yy - 2, 2, 2); } }
  }
  /* the moon comes down through the water */
  function beams(o, K) {
    const g = K.ctx, y = WATER_Y + 2; if (o.y1 < y) return; const mx = moonX(K); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < (K.lite ? 3 : 7); i++) { const x = mod(i * 97 - K.camX * 0.2 + Math.sin(o.t / 190 + i) * 16, K.W + 160) - 80, w = 12 + (i * 37) % 24, s = (mx - x) * -0.12 - 30, b = (0.1 + 0.055 * Math.sin(o.t / (57 + i * 8) + i * 2)) * (1 + o.many * 0.8), L = 300, q = g.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, 'rgba(190,220,255,0)'); q.addColorStop(0.12, 'rgba(190,220,255,' + b + ')'); q.addColorStop(0.6, 'rgba(130,170,255,' + b * 0.5 + ')'); q.addColorStop(1, 'rgba(90,120,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w * 2.2 + s, y + L); g.lineTo(x - w * 0.8 + s, y + L); g.fill(); } g.restore();
  }
  function groundDraw(o, K, y0, y1) {
    const g = K.ctx, X = K.camX, cx0 = Math.floor(X / CH), cx1 = Math.floor((X + K.W) / CH), cy0 = Math.floor(y0 / CH), cy1 = Math.min(3, Math.floor(y1 / CH));
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) { const c = chunk(o, cx, cy); if (c && c.any) g.drawImage(c.c, cx * CH - X, cy * CH); }
    if (y1 > 512) { g.fillStyle = '#0c1238'; g.fillRect(0, 512, K.W, y1 - 512); }
    if (y0 < 240) { const v = K.P.vx < -0.5 ? -1 : 1, full = () => o.made >= ROWS; for (let n = 1; n < 3 && !full(); n++) for (let cy = cy0; cy <= cy1 && !full(); cy++) chunk(o, v > 0 ? cx1 + n : cx0 - n, cy, true); for (let cx = cx0; cx <= cx1 && !full(); cx++) { chunk(o, cx, cy0 - 1, true); if (cy1 < 3) chunk(o, cx, cy1 + 1, true); } }
  }

  /* ---- THE LINE ------------------------------------------------------------------------------------------------------------------------------
     Kinan leaves a trail (a point every step, with its length s from the start). Lobster number i wants to be (i + 1) x SP behind him ON that trail, so everybody
     walks and hops exactly where he did. Nobody stops in the middle of a hop: who is in the air goes on until there is ground again. */
  const SP = 13, SONG = [0, 0, 7, 7, 9, 9, 7, 5, 5, 4, 4, 2, 2, 0, 7, 7, 5, 5, 4, 4, 2, 7, 7, 5, 5, 4, 4, 2, 0, 0, 7, 7, 9, 9, 7, 5, 5, 4, 4, 2, 2, 0], ALL = SONG.length;   /* (an old song about a little star: forty-two notes) */
  /* who waits where: [column, the row to look down from, what makes them come: see (he is near), bong, grass (either), ring, grand] */
  const POOL = [[40, 5, 'see'], [41.4, 5, 'see'], [59, 5, 'see'], [60.2, 5, 'see'], [61.4, 5, 'see'],
    [77.5, 7.4, 'bong'], [79.5, 7.4, 'bong'], [81.5, 7.4, 'bong'], [84, 7.4, 'bong'], [92.5, 7, 'grass'], [94, 7, 'grass'], [95.5, 7, 'grass'],
    [113, 5.5, 'grass'], [114.3, 5.5, 'grass'], [115.6, 5.5, 'grass'], [117, 5.5, 'grass'], [118.4, 5.5, 'grass'], [119.6, 5.5, 'grass'], [121, 5.5, 'grass'], [122.4, 5.5, 'grass'], [123.8, 5.5, 'grass'], [125.2, 5.5, 'grass'],
    [153.7, 3, 'ring'], [154.6, 3, 'ring'], [155.5, 1, 'ring'], [156.4, 1, 'ring'], [157.4, 1, 'ring'], [151.4, 5, 'ring'],
    [167.5, 9, 'see'], [169.5, 9, 'see'], [171.5, 9, 'see'], [173.5, 9, 'see'], [196.8, 4, 'see'], [206.5, 7, 'grass'], [208.5, 7, 'grass'], [227.2, 4, 'see'],
    [260, 2, 'see'], [261.5, 2, 'see'], [263, 2, 'see'], [264.5, 2, 'see'], [266, 2, 'see'], [293, 6, 'grand']];
  const RING = [138, 152, 144.5, 5.5], KNOT = [246, 257, 253.5, 4.5];   /* where his way may close: [from, to, and the middle of the stone he goes round] */
  let Z = null; const easy = (K) => !!K.tough.soft, hard = (K) => !!K.tough.more, line = () => Z.line;
  const note = (n, b) => (b || 262) * Math.pow(2, n / 12), WALK = [0, 2, 4, 7, 9];

  function reset(o, x, y) { o.trail = [{ x: x, y: y, g: 1, s: 0 }]; o.S = 0; }
  function at(s) { const L = Z.trail; if (s <= L[0].s) return L[0]; let a = 0, b = L.length - 1; if (s >= L[b].s) return L[b]; while (b - a > 1) { const m = (a + b) >> 1; if (L[m].s <= s) a = m; else b = m; } const p = L[a], q = L[b], f = (s - p.s) / Math.max(1e-6, q.s - p.s); return { x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f, g: p.g && q.g, s: s }; }
  function track(K) {
    const L = Z.trail, x = K.cx(), y = K.P.y + K.P.h, q = L[L.length - 1], d = Math.hypot(x - q.x, y - q.y);
    if (d > 60) { reset(Z, x, y); for (const l of Z.line) { l.st = 'come'; l.t = 0; } return; }
    if (d >= 1.2) { Z.S = q.s + d; L.push({ x: x, y: y, g: K.P.onGround ? 1 : 0, s: Z.S }); } else if (K.P.onGround) q.g = 1;
    if (L.length > 1400) L.splice(0, 300);
  }
  function join(K, l) {
    if (l.st === 'come' || l.st === 'in') return; l.st = 'come'; l.t = 0; l.x0 = l.x; l.y0 = l.y; Z.line.push(l); const n = Z.line.length; if (!l.met) { l.met = true; Z.met++; } if (Z.quiet > 0) return;
    K.tone(note(WALK[n % 5] + 12 * (Math.floor(n / 5) % 3)), 0.14, { type: 'triangle', vol: 0.06 }); if (n === 10 || n === 20 || n === 30 || n === ALL) { K.pop(K.cx() - 14, K.P.y - 34, ['TEN!', 'TWENTY!', 'THIRTY!', 'ALL FORTY-TWO!'][n === ALL ? 3 : n / 10 - 1], 80, '#ffd9a0'); K.sparks(K.cx(), K.P.y - 8, 12, '#ffb070'); }
  }
  function lose(l, k) { l.st = 'lost'; l.t = 0; l.vy = -1.4 - (hash(l.id, 3) % 10) / 9; l.vx = ((hash(l.id, k) % 20) / 10 - 1) * 1.1; }
  function cut(K, i, wide) { const out = Z.line.splice(Math.max(0, i)); out.forEach((l, k) => { lose(l, k); if (wide) { l.vx *= 2.4; l.vy *= 1.5; } }); return out.length; }

  function lineTick(K) {
    const o = Z, duck = o.duck > 0, R = o.ray; let prev = null;
    for (let i = 0; i < o.line.length; i++) {
      const l = o.line[i], back = l.grand ? SP + 14 : SP, want = clamp(o.S - (i + 1) * SP - (l.grand ? 16 : 4), o.trail[0].s, o.S); l.t++;
      if (l.st === 'come') {
        const p = at(want), dx = p.x - l.x, dy = p.y - l.y, d = Math.hypot(dx, dy), v = 2.2 + Math.min(3, l.t / 24) + d / 160; l.f = dx < 0 ? -1 : 1; l.hop = Math.min(1, d / 20); l.a = 0; if (d < v + 2) { l.st = 'in'; l.s = Math.max(o.trail[0].s, want); l.x = p.x; l.y = p.y; } else { l.x += dx / d * v; l.y += dy / d * v; }
        prev = l; continue;
      }
      let v = clamp(want - l.s, 0, 2.5); const p0 = at(l.s); if (!p0.g && l.s < o.S - 6) v = Math.max(v, 1.7); let s = l.s + v; if (prev && prev.st === 'in') s = Math.min(s, Math.max(l.s, prev.s - (p0.g ? back - 6 : 2)));
      if (R.st === 'asleep' && s > l.s) { const x1 = at(s).x; for (const [w, open] of [[RAYL, R.wl], [RAYR, R.wr]]) if (open < 0.5 && (p0.x < w) !== (x1 < w)) { s = l.s; l.held = 8; } }
      if (l.held > 0) l.held--; const moved = s - l.s; l.s = s; const p = at(s), a = at(s - 5), b = at(s + 5); l.x = p.x; l.y = p.y; l.g = p.g; l.v = moved; if (Math.abs(b.x - a.x) > 0.6) l.f = b.x < a.x ? -1 : 1; const t = p.g ? Math.atan2(b.y - a.y, Math.abs(b.x - a.x) + 0.01) : Math.atan2(b.y - a.y, Math.abs(b.x - a.x) + 5) * 0.8; l.a += (clamp(t, -1.4, 1.4) - l.a) * 0.3; l.walk += moved; l.hop = p.g ? 0 : 1; l.duck = duck; prev = l;
      if (want - l.s > 900) { cut(K, i); break; }
    }
    /* the ones who are not in the line */
    const x = K.cx(), y = K.P.y + K.P.h; for (const l of o.pool) {
      if (l.st === 'in' || l.st === 'come' || l.st === 'ring' || l.st === 'song' || l.st === 'gone') continue; l.t++; if (Math.abs(l.x - x) > 700) continue;
      if (l.st === 'lost') { l.vy += 0.09; l.x += l.vx; l.y += l.vy; l.vx *= 0.96; const f = floorY(l.x, l.y - 14); if (l.vy > 0 && l.y >= f) { l.y = f; l.vy = 0; l.vx = 0; } l.a *= 0.9; l.hop = l.y < f - 2 ? 1 : 0; if (Math.abs(l.x - x) < 26 && Math.abs(l.y - y) < 40 && l.t > 50 || !hard(K) && l.t > (easy(K) ? 240 : 560) && Math.abs(l.x - x) < 230) join(K, l); continue; }   /* (he fetches them himself, or they take heart) */
      l.f = x < l.x ? -1 : 1; const d = Math.hypot(l.x - x, l.y - y); const near = Math.abs(l.x - x) < 34 && y - l.y < 40 && y - l.y > -64; if (o.pot && (l.how === 'see' && near && (l.id > 1 || o.polite > 1) || l.how === 'grass' && d < 20)) join(K, l); if (l.how === 'grand' && d < 46) grand(K, l);
    }
  }
  function grand(K, l) { if (l.said) return; l.said = 1; const n = Z.line.length; K.say('GRANDMOTHER LOBSTER', n > 27 ? 'Now THAT is a line. Wait. I am bringing my seat.' : 'Small. But polite. I am coming. I am bringing my seat.', 3); K.say('KINAN', 'Good morning! That is my mom\'s seat.', 2.2); K.say('GRANDMOTHER LOBSTER', 'It is very good for the back. All ten legs agree.', 3); join(K, l); }

  /* KICK: he knocks on the pot */
  function bong(K) {
    const o = Z, x = K.cx(), y = K.P.y + 4; o.cd = o.cd0 = easy(K) ? 130 : 120; o.duck = o.duck0 = easy(K) ? 130 : hard(K) ? 62 : 92; o.rings.push({ x: x, y: y, t: 0 }); o.knocks++; o.shake = 14;
    for (const [f, v, d] of [[196, 0.16, 0.9], [294, 0.08, 0.7], [523, 0.05, 0.5], [784, 0.03, 0.3]]) K.tone(f, d, { type: 'sine', vol: v }); K.noise(0.05, { filter: 'bandpass', freq: 1900, vol: 0.1 }); K.haptic(15); K.pop(x - 9, y - 24, 'BONG', 40, '#ffe0b0');
    if (o.ray.st === 'asleep' && x > 157 * T && x < 183 * T) return wake(K); if (o.ring && o.ring.why === 'knot') ringEnd(K);
    let n = 0; for (const l of o.pool) { const d = Math.hypot(l.x - x, l.y - y); if (l.st === 'lost' && d < 520 || l.st === 'wait' && (l.how === 'bong' || l.how === 'grass' || l.how === 'see' && l.id > 1 && Math.abs(l.y - y - 14) < 60) && d < 210) { join(K, l); l.t = -Math.floor(d / 9); n++; } } o.called += n;
  }

  /* ---- THE FRONT MEETS THE END: round and round they go. At the ring stone that is a dance, in the knot it is a knot ---- */
  function closes(K) {
    const o = Z, x = K.cx(), y = K.P.y + K.P.h, c = x / T, r = y / T, z = c > RING[0] && c < RING[1] && r > 2 ? RING : c > KNOT[0] && c < KNOT[1] && r > 5 ? KNOT : null; if (!z || o.ring || o.line.length < 9 || o.danced && z === RING) return;
    const n = o.line.length, mx = z[2] * T, my = z[3] * T; let hit = -1; for (let i = 8; i < n; i++) { const l = o.line[i]; if (l.st !== 'in' || o.S - l.s < 150) continue; const d = Math.hypot(l.x - x, l.y - y), last = i === n - 1; if (d < 15 || z === RING && last && d < 78) { hit = i; break; } } if (hit < 0) return;
    let w = 0, a = null; const s0 = o.line[hit].s; for (const p of o.trail) { if (p.s < s0) continue; const b = Math.atan2(p.y - 8 - my, p.x - mx); if (a != null) { let d = b - a; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; w += d; } a = b; } if (Math.abs(w) < (z === RING ? 4.2 : 4.6)) return;
    const path = o.trail.filter((p) => p.s >= s0), end = path[path.length - 1], a0 = path[0], gap = Math.hypot(end.x - a0.x, end.y - a0.y), len = end.s - s0 + gap; const ring = o.line.splice(0, hit + 1); cut(K, 0);
    ring.forEach((l) => { l.u = l.s - s0; l.st = 'ring'; }); o.ring = { why: z === RING ? 'ring' : 'knot', path: path, s0: s0, len: len, list: ring, t: 0, v: 1.2, x: mx, y: my, dir: w > 0 ? 1 : -1 }; reset(o, x, y);
    if (o.ring.why === 'ring') { o.danced = true; K.pop(mx - 44, my - 70, 'THE FRONT MEETS THE END!', 120, '#ffe0b0'); K.say('KINAN', 'They are dancing! Look! Even the shy ones!', 2.6); K.candles(5, mx, my - 40); for (let i = 0; i < 6; i++) K.tone(note(WALK[i % 5] + (i > 4 ? 12 : 0), 392), 0.3, { type: 'triangle', vol: 0.07, at: i * 0.08 }); }
    else { o.knots++; K.pop(mx - 20, my - 60, 'A KNOT!', 90, '#ffd0a0'); K.snd.boing(); if (o.knots === 1) { K.say('KINAN', 'The first one is following the last one. They will do this until breakfast.', 3.2); K.toast(K.key('KICK', 'X') + ' <b>= BONG.</b> It wakes them out of any circle.', 3600); } }
  }
  function ringAt(R, u) { u = mod(u, R.len); const L = R.path, s = R.s0 + u, e = L[L.length - 1]; if (s >= e.s) { const f = (s - e.s) / Math.max(1, R.len - (e.s - R.s0)); return { x: lerp(e.x, L[0].x, f), y: lerp(e.y, L[0].y, f), g: 1 }; } let a = 0, b = L.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (L[m].s <= s) a = m; else b = m; } return L[a]; }
  function ringTick(K) {
    const R = Z.ring; if (!R) return; R.t++; R.v += ((R.why === 'ring' ? 2.7 : 1.9) - R.v) * 0.01; for (const l of R.list) { l.u += R.v; const p = ringAt(R, l.u), a = ringAt(R, l.u - 5), b = ringAt(R, l.u + 5); l.x = p.x; l.y = p.y; if (Math.abs(b.x - a.x) > 0.6) l.f = b.x < a.x ? -1 : 1; l.a += (clamp(Math.atan2(b.y - a.y, Math.abs(b.x - a.x) + 2), -1.4, 1.4) - l.a) * 0.3; l.walk += R.v; l.hop = p.g ? 0 : 1; l.duck = false; }
    if (R.why === 'ring') { const beat = R.t % 16; if (beat === 0) { const i = R.t / 16; K.tone(note([0, 4, 7, 4, 5, 9, 7, 4][i % 8], 262), 0.16, { type: 'triangle', vol: 0.07 }); if (i % 2 === 0) K.tone(note([0, 0, 5, 7][(i >> 1) % 4], 98), 0.2, { type: 'sine', vol: 0.12 }); K.noise(0.03, { filter: 'highpass', freq: 5000, vol: 0.03 }); } if (R.t === 90) for (const l of Z.pool) if (l.how === 'ring' && l.st === 'wait') join(K, l); if (R.t > 330) ringEnd(K); }
    else { if (R.t % 60 === 30) K.pop(R.list[0].x - 12, R.list[0].y - 16, ['AFTER YOU.', 'AGAIN?', 'NICE STONE.', 'SAME STONE.'][Math.floor(R.t / 60) % 4], 44, '#ffd9b0'); if (R.t > (easy(K) ? 300 : 900)) ringEnd(K); }
  }
  function ringEnd(K) { const R = Z.ring; Z.ring = null; if (!R) return; const rest = Z.line.splice(0); for (const l of R.list.concat(rest)) { l.st = 'free'; join(K, l); } for (const l of Z.pool) if (l.st === 'lost' && Math.abs(l.x - R.x) < 400) join(K, l); }

  /* ---- THE TRIGGERFISH: it hangs over the line and looks for somebody who does not hold tight. It never eats anybody. It pulls ---- */
  const ZONES = [[99 * T, 128 * T, 1, 3], [184 * T, 235 * T, 2, 5]];   /* from, to, how many of them, how often one has to hold tight until they give up */
  const inGrass = (x) => (x > 112 * T && x < 127 * T) || (x > 205 * T && x < 211 * T) || (x > 221 * T && x < 226 * T);
  function fishTick(K) {
    const o = Z, x = K.cx(), y = K.P.y + K.P.h, zi = ZONES.findIndex((z) => x > z[0] && x < z[1]); o.fish.forEach((f, k) => {
      f.t++; const on = zi >= 0 && k < ZONES[zi][2] && !o.gaveup[zi] && !o.ring; if (f.st === 'away') { if (on && o.line.length > 2 && f.t > 60 + k * 170) { f.st = 'watch'; f.n = 120 + k * 60; f.x = K.camX + K.W + 40; f.y = y - 100; f.t = 0; if (K.once('trig-hi')) { K.say('TRIGGERFISH', 'Do not mind me. I am only looking.', 2.6); } } return; }
      if (!on && f.st !== 'dart') { if (f.st === 'aim') f.st = 'watch'; f.vx += (2.4 - f.vx) * 0.05; f.x += f.vx; f.y -= 0.5; f.f = 1; if (f.x > K.camX + K.W + 60 || f.x < K.camX - 60) { f.st = 'away'; f.t = 0; } return; }
      const go = (tx, ty, a) => { f.vx += ((tx - f.x) * a - f.vx) * 0.12; f.vy += ((ty - f.y) * a - f.vy) * 0.12; f.x += clamp(f.vx, -3, 3); f.y += clamp(f.vy, -2.4, 2.4); };
      if (f.st === 'watch') { go(x - 50 + Math.sin(o.t / 70 + k * 3) * 90 + k * 60, y - 86 + Math.sin(o.t / 31 + k) * 10 - k * 14, 0.05); f.f = f.vx < 0 ? -1 : 1; if (--f.n <= 0) { let best = null, bw = -1; o.line.forEach((l, i) => { const X = l.x - K.camX; if (i < 1 || l.st !== 'in' || l.hop || inGrass(l.x) || X < 70 || X > K.W - 70) return; const gap = o.line[i - 1].st === 'in' ? o.line[i - 1].s - l.s : 40, w = Math.min(60, gap) + hash(i, o.t) % 30 + (o.cuts < 1 && k === 0 ? i : 0); if (w > bw) { bw = w; best = l; } }); if (!best || o.duck > 20 || o.fish.some((q) => q.st === 'aim')) f.n = 24; else { f.st = 'aim'; f.tg = best; f.n = f.n0 = easy(K) ? 100 : hard(K) ? 48 : 68; K.tone(740, 0.12, { type: 'square', vol: 0.035 }); K.tone(988, 0.14, { type: 'square', vol: 0.035, at: 0.1 }); if (o.cuts + o.held === 0) { K.toast('It wants to pull one out! ' + K.key('KICK', 'X') + ' <b>= BONG = HOLD TIGHT!</b>', 2600); } } } }
      else if (f.st === 'aim') { const g = f.tg; if (g.st !== 'in') { f.st = 'watch'; f.n = 60; return; } go(g.x + 34 * (f.x < g.x ? -1 : 1), g.y - 46, 0.16); f.f = f.x < g.x ? 1 : -1; if (--f.n <= 0) { f.st = 'dart'; f.n = 0; f.x0 = f.x; f.y0 = f.y; K.noise(0.14, { filter: 'lowpass', freq: 1400, vol: 0.08 }); } }
      else if (f.st === 'dart') { const g = f.tg, a = ease(Math.min(1, ++f.n / 11)); f.x = lerp(f.x0, g.x, a); f.y = lerp(f.y0, g.y - 9, a); if (f.n >= 11) { f.vx = -f.f * 3; f.vy = -2.2; const i = o.line.indexOf(g); if (i < 0 || g.st !== 'in') { f.st = 'watch'; f.n = 90; } else if (o.duck > 0) { f.st = 'bump'; f.n = 46; o.held++; o.hz[Math.max(0, zi)]++; const just = o.duck > o.duck0 - 26; K.snd.bonk(); K.sparks(g.x, g.y - 8, just ? 18 : 10, '#fff2c0'); K.pop(g.x - 18, g.y - 26, just ? 'JUST IN TIME!' : ['HOLDING!', 'NOPE!', 'NOT TODAY!'][o.held % 3], 56, just ? '#ffd23f' : '#fff2c0'); K.candles(just ? 3 : 1, g.x, g.y - 12); if (o.hz[Math.max(0, zi)] >= (ZONES[zi] || ZONES[0])[3]) { o.gaveup[Math.max(0, zi)] = 1; K.say('TRIGGERFISH', zi > 0 ? 'Forty of them and one pot. I am going to bed.' : 'Fine. FINE. I was only looking.', 2.6); } else if (o.held === 1) K.say('KINAN', 'Good! Everybody holds everybody!', 2); }
          else { f.st = 'bump'; f.n = 70; const m = cut(K, i); o.cuts++; K.tone(520, 0.12, { type: 'square', vol: 0.06, slide: 180 }); K.pop(g.x - 8, g.y - 22, 'POP!', 50, '#ffb0a0'); K.sparks(g.x, g.y - 6, 8, '#ffc090'); if (o.cuts === 1) { K.say('KINAN', m > 1 ? 'The line is open! Some of them are just standing there, looking at me.' : 'One is lost! It is just standing there, looking at me.', 2.8); K.toast(K.key('KICK', 'X') + ' <b>= BONG = COME HERE!</b> They come back.', 3600); } } } }
      else if (f.st === 'bump') { f.vx *= 0.94; f.vy *= 0.94; f.x += f.vx; f.y += f.vy; f.spin = f.n; if (--f.n <= 0) { f.st = 'watch'; f.n = 150 + hash(o.t, k) % 70; } }
    });
  }

  /* ---- THE RAY: she sleeps over the way. Her wings go up and down with her breath, and they are the doors of the room under her ---- */
  const RAYL = 163.6 * T, RAYR = 177.4 * T, BACK = 7;
  function lid(K, on) { for (let c = 165; c <= 176; c++) K.set(c, BACK, on ? 1 : 0); }
  function wake(K) {
    const R = Z.ray; if (R.st !== 'asleep') return; R.st = 'up'; R.t = 0; R.woken++; lid(K, false); cut(K, 0, true); for (let i = 0; i < (K.lite ? 24 : 60); i++) K.part(162 * T + hash(i, 1) % 260, 9 * T + hash(i, 2) % 30, { vx: (hash(i, 3) % 40 - 20) / 12, vy: -0.4 - (hash(i, 4) % 20) / 14, g: 0.012, life: 60 + hash(i, 5) % 60, size: 2, color: ['#b4c8f0', '#8299d4', '#e8f0ff'][i % 3] });
    K.noise(0.9, { filter: 'lowpass', freq: 500, vol: 0.16 }); K.tone(120, 0.8, { type: 'sine', vol: 0.12, slide: 80 }); K.say('RAY', ['Is it morning?', 'I was having the loveliest dream. There was soup in it.', 'You again. With the pot.'][Math.min(2, R.woken - 1)], 2.4); K.say('KINAN', 'No! Good night! Sorry! Good night!', 2);
  }
  function rayTick(K) {
    const R = Z.ray, x = K.cx(), P = K.P; R.t++; if (R.st === 'asleep') {
      const per = easy(K) ? 520 : 420, op = easy(K) ? 350 : 250, a = R.t % per < op, b = (R.t + per / 2) % per < op; R.wl += ((a ? 1 : 0) - R.wl) * 0.05; R.wr += ((b ? 1 : 0) - R.wr) * 0.05; R.lift *= 0.96;
      if (x > 162 * T && x < 179 * T && P.y < 8 * T + 3 && P.y > 7 * T && P.vy >= 0 && R.pv < -0.6) { R.giggle++; K.pop(x - 12, 6 * T, ['HEE!', 'HEE HEE!', 'HEE HEE HEE!'][Math.min(2, R.giggle - 1)], 50, '#ffe0f0'); K.tone(500 + R.giggle * 90, 0.2, { type: 'triangle', vol: 0.06, slide: 700 }); if (R.giggle === 1) K.say('KINAN', 'My pot tickles her. No hopping!', 2); if (R.giggle > 2) { R.giggle = 0; wake(K); } }
      if (P.onGround && x > 163 * T && x < 178 * T && P.y + P.h < 7 * T + 4) wake(K); R.pv = P.vy;
    } else { R.wl += (1 - R.wl) * 0.1; R.wr += (1 - R.wr) * 0.1; R.lift += (1 - R.lift) * 0.03; if (R.t > 240 && (x < 154 * T || x > 188 * T) && !Z.pool.some((l) => (l.st === 'in' || l.st === 'lost' || l.st === 'come') && l.x > 160 * T && l.x < 181 * T)) { R.st = 'asleep'; R.t = 0; lid(K, true); } }
  }

  /* ---- HE WALKS: the game's own running and jumping, only slower, and longer in the air ---- */
  function walk(K, hold) {
    const o = Z, P = K.P, q = K.q, b = K.S.bodies[0], cx = K.cx(), cy = K.cy(), under = cy > WATER_Y + 5; P.s2swim = false; q.lean = 0; q.leap = q.tip = false; q.dash = 0; q.breath = 1; q.under = 0;
    if (under !== o.under) { o.under = under; K.splash(cx, Math.max(3, Math.abs(P.vy) * 1.4), false); if (under) K.snd.in(3); else K.snd.out && K.snd.out(); } if (!under) { q.in = null; if (o.cd <= 0 && K.input.fireBuf > 0) { K.input.fireBuf = 0; bong(K); } P.kickCd = Math.max(P.kickCd || 0, 2); return true; }
    q.in = b; q.surf = b.y0; q.d = cy - b.y0; P.slamCd = Math.max(P.slamCd || 0, 3); P.kickCd = Math.max(P.kickCd || 0, 2); P.fireCd = Math.max(P.fireCd || 0, 2); if (P.airJumps) P.airJumps = 0; if (K.input.fireBuf > 0) { K.input.fireBuf = 0; if (o.cd <= 0 && !o.song) bong(K); }
    P.vx = clamp(P.vx, -1.5, 1.5); const v0 = o.v0 || 0; if (v0 < -4.6 || P.vy < -5.5) { P.vy = -4.5; for (let i = 0; i < 5; i++) K.bubble(cx + (hash(i, o.t) % 9 - 4), P.y + P.h, 1, 0, -0.3); } else if (!P.onGround) P.vy = Math.min(2.3, v0 + (v0 < 0 ? (hold ? 0.13 : 0.3) : 0.15)); if (P.vy > 0 && P.onGround) P.vy = Math.max(P.vy, 0.6);
    let L = null; for (const q of LIFTS) if (cx > q[0] * T - 2 && cx < (q[1] + 1) * T + 2) L = q; if (!L || P.onGround && P.y < 60) o.rise = null; else if (P.y > 7 * T - 4 && !P.onGround && !o.tired) o.rise = L; if (P.onGround) o.tired = o.top = 0; if (o.rise && P.y < 48 && ++o.top > 80) { o.tired = 1; o.rise = null; }   /* (who hops in from below is carried up; who steps in from above, or only hangs at the top, sinks down again) */
    if (o.rise && !P.onGround && P.y > -10) { const to = K.q.hy > 0 ? 1.2 : P.y > 44 ? -2.3 : (38 - P.y) * 0.08; P.vy += (to - P.vy) * 0.25; o.lifted = 6; if (K.q.hy > 0) o.rise = P.y > 7 * T - 4 ? o.rise : null; }
    const R = o.ray; if (R.st === 'asleep') for (const [w, open] of [[RAYL, R.wl], [RAYR, R.wr]]) if (open < 0.45) { const s = cx < w ? 1 : -1; if ((cx + P.vx + s * 7 - w) * s > 0 && Math.abs(cx - w) < 9) { P.vx = 0; } }
    if (o.song) song(K); return true;
  }
  const LIFTS = [[255, 256], [269, 270]];

  /* ---- THE SONG ---- */
  /* the band stops and listens, as long as there are notes */
  function hush(secs) { try { const M = AudioSys.music, t = AudioSys.ctx && AudioSys.ctx.currentTime; if (!M || !AudioSys.ctx || Music.ducked || VO.now && VO.busy(VO.now)) return; const g = M.gain, v = musicPref(); g.cancelScheduledValues(t); g.setValueAtTime(Math.min(g.value, 0.26 * v), t); g.linearRampToValueAtTime(0.02 * v, t + 0.12); g.setValueAtTime(0.02 * v, t + secs); g.linearRampToValueAtTime(0.26 * v, t + secs + 1.8); } catch (e) { /* (no sound here) */ } }
  function songStart(K) {
    const o = Z; o.duck = 0; o.song = { t: 0, i: 0, k: 0, wait: 50, list: o.line.filter((l) => l.st === 'in' || l.st === 'come'), n: 0, skip: 0 }; o.fish.forEach((f) => { f.st = 'away'; }); for (const l of o.pool) if (l.st === 'lost' && Math.abs(l.x - K.cx()) < 900) { l.st = 'free'; join(K, l); o.song.list.push(l); }
    const g = o.song.list.findIndex((l) => l.grand); if (g >= 0) o.song.list.push(o.song.list.splice(g, 1)[0]); o.line = o.song.list.slice(); o.n = o.song.list.length;
  }
  function song(K) {
    const o = Z, G = o.song, P = K.P, x = SX - P.w / 2; P.vx = clamp((x - P.x) * 0.1, -1.4, 1.4); P.face = G.t < 40 ? 1 : -1; K.input.jumpBuf = 0; G.t++; o.many += (1 - o.many) * 0.006; if (K.q.hx > 0) { if (++G.skip > 80) G.fast = true; } else G.skip = 0;
    if (--G.wait > 0) return; const l = G.list[G.i];
    if (!l || G.i >= ALL) { if (!G.end) { G.end = G.t; o.sung = true; const n = o.n; K.S.said.sung = true; if (n >= ALL) { K.toast('<b>THE WHOLE SONG!</b> Forty-two lobsters, forty-two notes.', 4200); K.prize('heart', K.cx() + 44, P.y + 14); K.say('GRANDMOTHER LOBSTER', 'In my day we were four thousand. But nobody had a pot.', 3.4); } else { K.toast('<b>' + n + ' LOBSTERS, ' + n + ' NOTES.</b> The song has forty-two.', 4200); K.say('KINAN', 'It stops in the middle! Somebody is still sitting somewhere.', 3); } K.say('KINAN', 'Good night, everybody.', 2.4); } if (G.t - G.end > 110) { o.song = null; const g = o.pool.find((q) => q.grand); reset(o, K.cx(), P.y + P.h); o.line = []; if (g && g.st !== 'wait') { g.st = 'free'; join(K, g); } } return; }
    hush(1.4); const k = G.i, long = k % 7 === 6, m = SONG[k], last = k === ALL - 1; K.tone(note(m, 523), long ? 0.9 : 0.5, { type: 'triangle', vol: 0.1 }); K.tone(note(m, 1046), 0.3, { type: 'sine', vol: 0.05 }); if (k % 2 === 0 || long) K.tone(note([0, 0, 5, 0, 5, 0, 7, 0, 5, 0, 7, 0, 7, 0][k % 14], 131), 0.6, { type: 'sine', vol: 0.09 });
    o.shake = 8; K.sparks(K.cx() - 6, P.y + 2, last ? 16 : 5, '#ffe6b0'); K.candles(1, K.cx() - 4, P.y - 10); if (!l.grand) { l.st = 'gone'; l.t = 0; l.gx = l.x; l.gy = l.y; } G.i++; const next = G.list[G.i]; G.wait = G.fast ? 5 : long ? 36 : 18; if (next && next.grand && !G.fast) G.wait = 80;
  }
  const SX = 312 * T;
  function songTick(K) {   /* they come forward one by one, tap the pot, and go into the picture */
    const o = Z, G = o.song; if (G) G.list.forEach((l, i) => { if (i < G.i) return; const front = 15 + (i - G.i) * (SP + 1) + (l.grand ? 14 : 0), tx = K.cx() - front, d = tx - l.x; l.st = 'song'; const v = clamp(Math.abs(d) * 0.14, 0, 3.4); l.x += Math.sign(d) * v; l.f = d < -2 ? -1 : 1; l.y = floorY(l.x, 6 * T); l.a *= 0.8; l.hop = 0; l.walk += v; l.duck = false; });
    for (const l of o.pool) if (l.st === 'gone') { l.t++; const f = Math.min(1, l.t / 420), e = Math.pow(f, 0.8); l.x = l.gx + 22 + l.t * 0.62 + e * 60; l.y = l.gy - e * 62 - Math.min(6, l.t * 0.3); l.z = 1 - e * 0.74; l.f = 1; l.walk += 1.2; l.a = -0.25 * (1 - e); }
  }

  /* ---- WHO LIVES HERE, DRAWN ----------------------------------------------------------------------------------------------------------------- */
  const LOBS = new Map(), LW = 40, LX = 20, LY = 26;
  /* a spiny lobster from the side, looking right, its feet at (LX, LY). k: 0 1 the steps, 2 it holds tight (eyes shut), 3 a hop */
  const LMAP = ['.............ooo......', '............owwwo.....', '............owwkko....', '............owwkko....', '....oooo..ooowwwwo....', '..oollllooolllooooo...', '.ollbbsbbsblyllllbbo..', 'olbbbsbbsbbbbybbbbbbo.', 'obsbbsbbsbbybbbbybbso.', 'obo.ssssssssssssssso..', 'oo..oooooooooooooo....'], SHUT = ['......................', '......................', '......................', '............oooo......', '....oooo..ooosssso....', '..oollllooolloooooo...'];
  const LEGS2 = [[[4, 0], [7, 1], [9, 0], [12, 1], [14, 0], [17, 1]], [[5, 1], [7, 0], [10, 1], [12, 0], [15, 1], [17, 0]]];
  function lobPaint(P, k, big) {
    const C = big ? { o: '#3c1038', b: '#d0506a', l: '#ffa898', s: '#8e2c56', w: '#ffffff', k: '#1b1026', y: '#ffe6d8' } : { o: '#4a1436', b: '#f0703e', l: '#ffb878', s: '#bc4048', w: '#ffffff', k: '#1b1026', y: '#ffeec0' }, x0 = LX - 11, y0 = LY - (k === 2 ? 11 : k === 3 ? 14 : 13);
    for (const [x, d] of LEGS2[k === 1 ? 1 : 0]) { if (k === 3) P.ln(C.s, x0 + x, y0 + 10, x0 + x - 2 - d, y0 + 13); else if (k !== 2) { P.R(C.s, x0 + x, y0 + 10, 1, 2); P.R(C.o, x0 + x + (d ? 1 : -1), y0 + 12, 1, 1); P.R(C.s, x0 + x + (d ? 1 : 0), y0 + 11, 1, 1); } else P.R(C.s, x0 + x - 1, y0 + 10, 3, 1); }
    LMAP.forEach((r, y) => { if (k === 2 && SHUT[y]) r = SHUT[y]; for (let x = 0; x < r.length; x++) if (C[r[x]]) P.R(C[r[x]], x0 + x, y0 + y, 1, 1); });
    if (big) { P.R('#d8dcf0', x0 + 9, y0 + 4, 3, 2); P.R('#d8dcf0', x0 + 5, y0 + 5, 2, 2); P.R('#7a84b8', x0 + 10, y0 + 5, 1, 1); }   /* (barnacles: she is very old) */
  }
  function lobPic(k, a, f, paper, big) {
    const n = Math.round(clamp(a, -1.5, 1.5) / 0.26), id = k + '|' + n + '|' + f + (paper ? 'p' : '') + (big ? 'b' : ''); let c = LOBS.get(id); if (c) return c; const src = SEA.canvas(LW, LW, (P) => lobPaint(P, k, big), 0); c = document.createElement('canvas'); c.width = c.height = LW; const g = c.getContext('2d'), s = src.getContext('2d').getImageData(0, 0, LW, LW), im = g.createImageData(LW, LW), sd = new Uint32Array(s.data.buffer), d = new Uint32Array(im.data.buffer), an = n * 0.26, ca = Math.cos(an), sa = Math.sin(an);
    for (let y = 0; y < LW; y++) for (let x = 0; x < LW; x++) { const X = (f < 0 ? LW - 1 - x : x) - LX + 0.5, Y = y - LY + 0.5, u = Math.floor(X * ca + Y * sa + LX), v = Math.floor(-X * sa + Y * ca + LY); if (u >= 0 && v >= 0 && u < LW && v < LW) d[y * LW + x] = sd[v * LW + u]; }
    if (paper) { const e = d.slice(), w = 0xfff6eefc; for (let y = 1; y < LW - 1; y++) for (let x = 1; x < LW - 1; x++) { const i = y * LW + x; if (!e[i] && (e[i - 1] || e[i + 1] || e[i - LW] || e[i + LW])) d[i] = w; } } g.putImageData(im, 0, 0); LOBS.set(id, c); return c;
  }
  function chairPic(P, x, y) { P.ln('#8a5c34', x - 9, y - 1, x + 6, y - 9, 2); P.ln('#8a5c34', x + 8, y - 1, x - 6, y - 9, 2); for (let i = 0; i < 9; i++) { P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x - 9 + i * 1.7, y - 10, 2, 3); P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x + 5 + i * 0.8, y - 10 - i * 1.6, 3, 2); } P.ln('#6e4626', x + 7, y - 8, x + 14, y - 24, 1); }
  function drawLob(o, K, P, l, prev) {
    const X = l.x - K.camX, g = K.ctx; if (X < -40 || X > K.W + 40 || l.y < o.y0 - 30 || l.y > o.y1 + 40) return; const z = l.z || 1, big = !!l.grand, k = l.duck ? 2 : l.hop > 0.3 ? 3 : (Math.floor(l.walk / 5) & 1), bob = l.st === 'wait' && !l.duck ? (Math.sin(o.t / 24 + l.id * 1.9) > 0.6 ? -1 : 0) : k === 1 ? -1 : 0, y = Math.round(l.y + bob + (l.g || l.hop < 0.1 ? 1 : 0)), f = l.f || 1;
    const hx = X + f * Math.cos(l.a) * 7 * z * (big ? 1.7 : 1), hy = y - 8 * z * (big ? 1.7 : 1) + Math.sin(l.a) * 8 * z, c = big ? '#f8e0d8' : '#ff9a70';
    /* the long feelers: the one behind keeps in touch with the one in front */
    for (let i = 0; i < (K.lite || z < 0.6 ? 1 : 2); i++) { let tx, ty; if (prev && Math.abs(prev.x - l.x) < 46 && Math.abs(prev.y - l.y) < 40 && l.st !== 'come') { tx = prev.x - K.camX - f * (3 - i * 5); ty = prev.y - 8 - i; } else { const w = Math.sin(o.t / 13 + l.id * 2.1 + i * 1.6); tx = hx + f * (15 + i * 3 + (l.duck ? -20 : 0)) * z; ty = hy + (-9 + w * 4 - i * 4 + (l.duck ? 8 : 0)) * z; } const mx = (hx + tx) / 2, my = Math.min(hy, ty) - 4 * z; P.ln(c, hx, hy, mx, my); P.ln(c, mx, my, tx, ty); }
    if (big) { const im = lobPic(k, l.a, f, o.paper, true), s = 1.75; g.drawImage(im, Math.round(X - (f < 0 ? LW - LX : LX) * s), Math.round(y - LY * s), LW * s, LW * s); } else if (z !== 1) { const im = lobPic(k, l.a, f, o.paper), w = Math.round(LW * z); g.drawImage(im, Math.round(X - LX * z), Math.round(y - LY * z), w, w); } else g.drawImage(lobPic(k, l.a, f, o.paper), Math.round(X) - (f < 0 ? LW - LX : LX), y - LY);
    if (l.st === 'lost' && l.t > 30) { const b = Math.round(Math.sin(o.t / 9) * 1.5); P.text('?', X - 1, y - 24 + b, '#2a1030', 2); P.text('?', X - 2, y - 25 + b, '#ffe08a', 2); }
  }
  /* those who are in the line, the last first */
  function drawLine(o, K, P) {
    if (!K.lite) { const L = o.trail; for (let i = L.length - 1, last = 1e9; i >= 0 && L[i].s > o.S - 620; i--) { const p = L[i]; if (last - p.s < 9) continue; last = p.s; const h = hash(Math.round(p.s), 7), a = clamp(1 - (o.S - p.s) / 620, 0, 1); if ((o.t + h) % 50 < 34) P.R(h % 3 ? 'rgba(120,220,255,' + a * 0.8 + ')' : 'rgba(220,250,255,' + a + ')', p.x - K.camX + h % 5 - 2, p.y - h % 3 + (p.g ? 1 : 0), 1, 1); } }
    for (const l of o.pool) if (l.st === 'gone' && l.y < surf(l.x) + 3) drawLob(o, K, P, l, null); for (const l of o.pool) if (l.st === 'wait' || l.st === 'lost') drawLob(o, K, P, l, null);
    if (o.ring) o.ring.list.forEach((l, i, a) => drawLob(o, K, P, l, a[(i + a.length - 1) % a.length])); const song = o.song ? o.song.list.filter((l) => l.st === 'song') : o.line; for (let i = 0; i < song.length; i++) drawLob(o, K, P, song[i], i ? song[i - 1] : null);
    if (o.duck > 20) for (let i = 0; i < o.line.length; i += 2) { const l = o.line[i], X = l.x - K.camX; if (l.st === 'in' && X > -10 && X < K.W + 10 && (o.t + i * 3) % 24 < 9) { P.R('#fff2c8', X - 8, l.y - 11, 2, 1); P.R('#fff2c8', X - 9, l.y - 12, 1, 1); } }
  }
  function chairs(o, K, P) {   /* Mom's chair: her throne, then her hat, then Mom's again */
    const G = o.pool.find((l) => l.grand), X = G.x - K.camX; if (o.end && o.end.sit) return; if (X < -60 || X > K.W + 60) return; if (G.st === 'wait') { chairPic(P, X, G.y + 11); P.glow('#ffd0a0', X, G.y - 8, 40, 0.18 + 0.05 * Math.sin(o.t / 20)); } else chairPic(P, X - (G.f || 1) * 3, G.y - 11);
  }

  /* the triggerfish: round, blue and yellow, with a small mouth and a large opinion */
  function trigPic(f, open, paper) { const id = 'trig' + f + open + paper; if (LOBS.has(id)) return LOBS.get(id); const c = SEA.canvas(60, 46, (P) => { const x = 30, y = 23, O = '#101840', B = '#3f8ee0', Y = '#ffd84a', s = (v) => x + (v - 30) * f, pl = (col, a) => P.poly(col, a.map((v, i) => (i % 2 ? v : s(v)))); if (paper) { P.oval('#fcf4ea', x, y, 23, 15); pl('#fcf4ea', [12, 23, 0, 7, 6, 23, 0, 39]); }
    pl(O, [14, 23, 2, 9, 7, 23, 2, 37]); pl('#2f6ac0', [14, 23, 5, 13, 9, 23, 5, 33]); pl(O, [22, 12, 34, 9, 14, 2, 11, 6]); pl(O, [22, 34, 34, 37, 14, 45, 11, 40]); pl('#5aaef0', [22, 13, 33, 10, 15, 4]); pl('#5aaef0', [22, 33, 33, 36, 15, 43]);
    P.oval(O, x, y, 21, 13); P.oval(B, x, y, 20, 12); P.oval('#6ac0f4', x, y - 3, 16, 7); pl(Y, [51, 26, 48, 30, 40, 35, 32, 34, 40, 28]); P.oval('#8ad8c0', s(26), y + 1, 9, 5); pl(O, [47, 20, 53, 22, 53, 28, 47, 30]); pl('#ffe9a0', [47, 21, 52, 23, 52, 27, 47, 29]); P.R(O, s(51) - 1, open ? 23 : 25, 2, open ? 4 : 1);
    P.ln('#2050a0', s(48), 22, s(36), 28); P.ln('#2050a0', s(46), 19, s(38), 20); P.disc(O, s(39), 17, 5); P.disc('#ffffff', s(39), 17, 4); P.R(O, s(40) - 1, 16, 3, 3); P.ln(O, s(33), 11, s(44), 14, 2); pl('#2f6ac0', [28, 20, 20, 18, 20, 28, 28, 26]); }, 0); LOBS.set(id, c); return c; }
  function drawFish(o, K, P) {
    const g = K.ctx; for (const f of o.fish) { if (f.st === 'away') continue; const X = Math.round(f.x - K.camX), Y = Math.round(f.y + Math.sin(o.t / 14) * 1.5), im = trigPic(f.f < 0 ? -1 : 1, f.st === 'aim' || f.st === 'dart' ? 1 : 0, !!o.paper); if (f.st === 'bump') { g.save(); g.translate(X, Y); g.rotate(Math.sin(f.n / 4) * f.n / 90); g.drawImage(im, -30, -23); g.restore(); for (let i = 0; i < 3; i++) { const a = o.t / 7 + i * 2.1; P.star('#ffe08a', X + Math.cos(a) * 17, Y - 18 + Math.sin(a) * 4, 1); } } else g.drawImage(im, X - 30, Y - 23);
      if (f.st === 'aim' && f.tg) { const p = f.n / f.n0, tx = f.tg.x - K.camX, ty = f.tg.y - 6, r = 11 + p * 34, c = p < 0.35 ? '#ff6a5a' : '#ffe08a'; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU + o.t / 30; if (i % 5 < 3) { P.R('#1b1026', tx + Math.cos(a) * r - 1, ty + Math.sin(a) * r, 4, 4); P.R(c, tx + Math.cos(a) * r - 1, ty + Math.sin(a) * r - 1, 3, 3); } } if (o.t % 16 < 10) { P.text('!', X - 2, Y - 32, '#1b1026', 3); P.text('!', X - 3, Y - 33, c, 3); } } }
  }

  /* the ray: twelve steps wide. Her wings breathe */
  function drawRay(o, K, P) {
    const R = o.ray, cx = 170.5 * T - K.camX; if (cx < -170 || cx > K.W + 170) return; const up = R.lift * 74, w = Math.sin(o.t / 38) * 1.2, fl = R.st === 'up' ? Math.sin(o.t / 20) * 16 * R.lift : 0, y = 7 * T - up + (R.st === 'up' ? Math.sin(o.t / 40) * 5 : 0), LX0 = RAYL - 3 - K.camX, RX0 = RAYR + 3 - K.camX, dl = (1 - R.wl) * 46 + fl, dr = (1 - R.wr) * 46 + fl;
    P.ln('#1a1a48', cx + 90, y + 6, cx + 130, y - 2 + w * 3, 3); P.ln('#4a4a8c', cx + 130, y - 2 + w * 3, cx + 172, y - 12 + w * 6, 2);
    const top = (f) => y + 4 - Math.pow(Math.sin(f * 3.14), 1.4) * (17 + w) - Math.exp(-Math.pow((f - 0.45) / 0.11, 2)) * 9, x0 = LX0 - 4, x1 = RX0 + 4, n = Math.round(x1 - x0);
    for (let i = 0; i < n; i++) { const f = i / n, X = x0 + i, e = f < 0.16 ? 1 - f / 0.16 : f > 0.84 ? (f - 0.84) / 0.16 : 0, bend = Math.pow(e, 1.5) * (f < 0.5 ? dl : dr), a = top(f) + bend, th = (e ? 4 + (1 - e) * 5 : 9) + Math.pow(Math.sin(f * 3.14), 1.4) * 17 + Math.exp(-Math.pow((f - 0.45) / 0.11, 2)) * 8, spot = hash(i >> 2, 3) % 7 === 0; P.R('#141540', X, a - 1, 1, th + 2); P.R('#5a5aa8', X, a, 1, th); P.R('#8a90d8', X, a, 1, 3); P.R('#c4d4ff', X, a, 1, 1); if (spot) P.R('#3c3c88', X, a + 5 + hash(i >> 2, 5) % 6, 1, 2); P.R('#e4dcf4', X, a + th - 5, 1, 5); P.R('#b8acd8', X, a + th - 1, 1, 1); }
    const ey = top(0.45) - 1, ex = x0 + n * 0.45; for (const d of [-13, 9]) { P.disc('#141540', ex + d, ey + 1, 5); P.disc('#7a80cc', ex + d, ey + 1, 4); if (R.st === 'asleep') { P.R('#141540', ex + d - 3, ey + 1, 6, 1); if (R.giggle && R.t % 9 < 5) P.R('#c4d4ff', ex + d - 3, ey - 1, 6, 1); } else { P.disc('#ffffff', ex + d, ey, 3); P.R('#141540', ex + d - 1, ey - 1, 3, 3); } }
    const by = y + 13; P.ln('#8a7ab8', ex - 9, by - 1, ex - 3, by + 1); P.ln('#8a7ab8', ex - 3, by + 1, ex + 5, by - 1);
    if (R.st === 'asleep') for (let i = 0; i < 3; i++) { const p = ((R.t + i * 50) % 150) / 150, s = 1 + Math.round(p * 2); P.text('Z', ex + 14 + p * 24 + Math.sin(p * 9) * 4, ey - 8 - p * 46, 'rgba(230,240,255,' + (1 - p) * 0.95 + ')', s); }
    if (R.st === 'asleep') for (const [xx, op, dir] of [[RAYL, R.wl, 1], [RAYR, R.wr, 1]]) if (op > 0.75 && Math.abs(xx - K.cx()) < 170) { const X = xx - K.camX, a = 0.4 + 0.3 * Math.sin(o.t / 9); for (let i = 0; i < 3; i++) P.poly('rgba(160,240,255,' + a + ')', [X - 10 + i * 8, 9 * T - 1, X - 5 + i * 8 * dir, 9 * T + 4, X - 10 + i * 8, 9 * T + 9]); }
  }

  /* Captain Ruth's biggest pot: upside down on his head, a window in it, his face behind the glass */
  function potPic(P, x, y, f, face) {
    P.oval('#1a1638', x, y - 8, 11, 9); P.R('#1a1638', x - 11, y - 8, 22, 11); P.oval('#c86a3a', x, y - 8, 10, 8); P.R('#c86a3a', x - 10, y - 8, 20, 9); P.R('#f0a060', x - 8, y - 13, 6, 2); P.R('#ffd8a0', x - 7, y - 14, 4, 1); P.R('#f0a060', x - 10, y - 8, 2, 8); P.R('#8a3c34', x + 7, y - 9, 3, 10); P.R('#1a1638', x - 12, y + 1, 24, 3); P.R('#e8b070', x - 11, y + 1, 22, 1); P.R('#a85a3a', x - 11, y + 2, 22, 1);
    P.R('#1a1638', x - 15, y - 6, 4, 6); P.R('#e8b070', x - 14, y - 5, 2, 4); P.R('#1a1638', x + 11, y - 6, 4, 6); P.R('#a85a3a', x + 12, y - 5, 2, 4); const wx = x - 5 + f * 3; P.R('#1a1638', wx - 1, y - 9, 13, 9); P.R('#ffe6b0', wx, y - 8, 11, 7); if (face) { P.R('#c98a5c', wx, y - 7, 11, 6); P.R('#4a2a1e', wx, y - 8, 11, 2); const ex = wx + (f > 0 ? 4 : 1); P.R('#ffffff', ex, y - 5, 2, 2); P.R('#ffffff', ex + 4, y - 5, 2, 2); P.R('#1b1026', ex + (f > 0 ? 1 : 0), y - 5, 1, 2); P.R('#1b1026', ex + 4 + (f > 0 ? 1 : 0), y - 5, 1, 2); P.R('#8a4a3a', ex + 2, y - 2, 2, 1); } else P.R('#8ac0e8', wx, y - 8, 11, 7); P.R('rgba(255,255,255,.75)', wx + 1, y - 8, 3, 1); P.R('rgba(255,255,255,.5)', wx + 1, y - 7, 1, 2);
  }

  /* a ring of small lights round the stone: here one can go round */
  function hintRing(o, K, P) { if (o.danced || o.ring || o.line.length < 9) return; const x = RING[2] * T - K.camX, y = RING[3] * T; if (x < -90 || x > K.W + 90) return; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + o.t / 60, h = i % 8 < 5; if (!h) continue; const X = x + Math.cos(a) * 52, Y = y + Math.sin(a) * 40; P.R('rgba(20,30,90,.5)', X, Y + 1, 3, 3); P.R(i % 8 === 4 ? '#ffffff' : 'rgba(150,240,255,' + (0.35 + (i % 8) * 0.13) + ')', X, Y, i % 8 === 4 ? 4 : 3, i % 8 === 4 ? 4 : 3); } }
  function lifts(o, K, P) { for (const [c0, c1] of LIFTS) { const x0 = c0 * T - K.camX, w = (c1 - c0 + 1) * T; if (x0 > K.W + 20 || x0 + w < -20) continue; for (let i = 0; i < (K.lite ? 9 : 18); i++) { const h = hash(i, c0), y = 160 - ((o.t * (1.3 + (h % 5) * 0.2) + h % 170) % 170), r = 1 + h % 3, X = x0 + 3 + (h >>> 5) % (w - 6) + Math.sin(o.t / 9 + i) * 1.5; P.disc('rgba(190,240,255,.35)', X, y, r + 1); P.R('#eaffff', X - r / 2, y - r / 2, 1, 1); if (r > 1) P.oval('rgba(240,255,255,.5)', X, y, r, r); } } }
  function motes(o, K, P) { const n = K.lite ? 10 : 34; for (let i = 0; i < n; i++) { const h = hash(i, 91), p = 0.55 + (h % 50) / 100, x = mod((h % 1400) - K.camX * p + Math.sin(o.t / 80 + i) * 10, K.W + 20) - 10, y = o.y0 + mod((h >>> 8) % 700 - K.camY * p + o.t * 0.06 * p + 700, Math.max(10, o.y1 - o.y0)), b = Math.sin(o.t / 30 + i * 1.3); if (y > WATER_Y + 8 && y < surf(x + K.camX) - 3 && b > -0.3) P.R(i % 4 ? 'rgba(190,225,255,' + (0.25 + b * 0.3) + ')' : 'rgba(140,255,230,' + (0.35 + b * 0.4) + ')', x, y, 1 + (h % 7 === 0), 1); } }
  function light(o, K, P) {   /* the moon under the water, and the small lamp on the pot */
    const X = K.cx() - K.camX, y = K.P.y + 6; if (o.pot && o.under) { P.glow('#ffd9a0', X, y - 4, 56, 0.2); } if (X > -900) { const c0 = 240 * T - K.camX, c1 = 278 * T - K.camX; if (c1 > 0 && c0 < K.W) for (const [c, r, h] of [[250, 7, '#6ad8ff'], [262, 2, '#ff9ae0'], [266, 9, '#8affd8'], [275, 8, '#6ad8ff'], [246, 0, '#ffd080']]) P.glow(h, c * T - K.camX, r * T, 54, 0.16 + 0.05 * Math.sin(o.t / 25 + c)); }
  }

  const word = (o) => (o.line.filter((l) => l.st === 'in' || l.st === 'come').length + (o.ring ? o.ring.list.length : 0));
  function hud(o, K, P) {
    if (!o.pot || o.sung || !o.met) return; const up = o.y1 - o.y0 > K.W, n = o.song ? Math.min(o.song.i, ALL) : word(o), s = n + '/' + ALL, w = s.length * 8 + 36, x1 = up ? clamp(K.cx() - K.camX + 60, w + 8, K.W - 40) : K.W - 9, y = up ? K.P.y - 78 : K.camY + (K.touch ? 35 : 31), pop = o.nb > 0 ? 1 : 0; if (n !== o.nl) { if (n > o.nl) o.nb = 10; o.nl = n; } if (o.nb > 0) o.nb--; P.box('rgba(8,16,48,.76)', x1 - w, y - 4 - pop, w, 19 + pop, n >= ALL ? '#ffd23f' : '#5a8ac8'); K.ctx.drawImage(lobPic(Math.floor(o.t / 10) & 1, 0, 1, false), x1 - w - 3, y - 13 - pop); P.text(s, x1 - w + 31, y + 1 - pop, n >= ALL ? '#ffe08a' : '#ffffff', 2);
    /* the pot, ready to ring or not yet */
    const bx = up ? x1 - w - 22 : x1 - 19, by = up ? y : y + 21, f = 1 - clamp(o.cd / o.cd0, 0, 1), rdy = o.cd <= 0; P.box('rgba(8,16,48,.76)', bx, by - 4, 19, 19, rdy ? '#ffd9a0' : '#3a5a90'); P.oval(rdy ? '#e8905a' : '#6a4a5a', bx + 9, by + 4, 6, 5); P.R(rdy ? '#e8905a' : '#6a4a5a', bx + 3, by + 4, 13, 5); P.R(rdy ? '#ffe0b0' : '#8a6a6a', bx + 2, by + 9, 15, 1); if (!rdy) { P.R('#1b2a5a', bx + 2, by + 11, 15, 2); P.R('#ffd9a0', bx + 2, by + 11, 15 * f, 2); } else if (o.t % 60 < 8) P.R('#ffffff', bx + 6, by + 1, 3, 1);
  }

  /* somebody stands behind him, out of the picture, and does not know where to go */
  function lostSign(o, K, P) {
    if (o.t % 40 < 8) return; let a = 0, b = 0; for (const l of o.pool) if (l.st === 'lost' && l.t > 30) { const X = l.x - K.camX; if (X < -6) a++; else if (X > K.W + 6) b++; } for (const [n, s] of [[a, -1], [b, 1]]) { if (!n) continue; const x = s < 0 ? 8 : K.W - 40, y = K.P.y - 26; P.box('rgba(8,16,48,.8)', x, y, 33, 13, '#ffd9a0'); P.poly('#ffd23f', s < 0 ? [x + 3, y + 6, x + 9, y + 2, x + 9, y + 11] : [x + 30, y + 6, x + 24, y + 2, x + 24, y + 11]); P.text(n + '?', x + (s < 0 ? 12 : 3), y + 2, '#ffffff', 2); }
  }
  /* a small scene now and then */
  function scenes(o, K) {
    const x = K.cx(), c = x / T, P = K.P; if (!o.pot && !o.back && c > 11.2 && c < 300) { o.pot = true; K.sparks(x, P.y, 8, '#ffd9a0'); K.tone(330, 0.5, { type: 'sine', vol: 0.12 }); K.pop(x - 12, P.y - 22, 'CLONK', 50, '#ffe0b0'); }
    if (o.pot && c > 363.5) { o.pot = false; o.back = true; K.pop(x - 8, P.y - 20, 'PLOP', 50, '#ffe0b0'); K.tone(420, 0.2, { type: 'sine', vol: 0.1, slide: 800 }); }
    if (!o.polite && c > 34 && c < 60) { o.polite = 1; o.pt = 0; K.say('LOBSTER', 'After you.', 1.2); K.say('OTHER LOBSTER', 'No, no. After YOU.', 1.5); K.say('LOBSTER', 'I could not possibly.', 1.4); K.say('KINAN', 'Good morning. I can go first.', 1.8); K.say('BOTH LOBSTERS', 'OH, THANK GOODNESS.', 2.2); }
    if (o.polite === 1 && (++o.pt > 330 || c > 42.6)) { o.polite = 2; for (const l of o.pool) if (l.id < 2) join(K, l); }
    if (c > 47 && c < 60 && K.once('walk-hi')) K.say('KINAN', 'They do everything I do. That is a lot of trust.', 2.4);
    if (c > 72 && c < 86 && word(o) < 9 && K.once('bong-hi')) K.toast('The ones in the holes are shy. ' + K.key('KICK', 'X') + ' <b>= BONG = COME HERE!</b>', 4200);
    if (o.called > 0 && K.once('bong-ok')) K.say('KINAN', 'It is a pot AND a doorbell.', 2);
    if (c > 88 && c < 100 && word(o) > 8 && K.once('chant')) { o.chant = 200; }
    if (o.chant > 0 && --o.chant % 20 === 0) { const i = 9 - o.chant / 20; K.pop(x - 60 - (i % 5) * 14, P.y - 14 - (i % 2) * 8, i % 2 ? 'RIGHT' : 'LEFT', 30, i % 2 ? '#a8e8ff' : '#ffd9a0'); if (o.chant === 0) K.say('LOBSTER', 'Ten legs. It takes a while.', 2); }
    if (c > 134 && c < 150 && K.once('ring-hi')) K.say('SHY LOBSTERS', 'We do not walk. We only dance. In a RING.', 3);
    if (c > 137 && c < 150 && !o.danced && word(o) > 8 && K.once('ring-how')) K.toast('Over it, down, back under it: <b>the front meets the end!</b>', 4200);
    if (c > 251 && c < 258 && P.y > 7 * T && P.onGround && K.once('hop-in')) K.pop(254.4 * T, 7.6 * T, 'HOP IN!', 110, '#c8f4ff');
    { const n = o.pool.filter((l) => l.st === 'lost' && Math.abs(l.x - x) < 500).length; o.nag = n > 3 ? o.nag + 1 : 0; if (o.nag > 420 && o.nags < 3 && o.pot && !o.song) { o.nag = 0; o.nags++; K.toast(n + ' of them wait behind you. ' + K.key('KICK', 'X') + ' <b>= BONG = COME HERE!</b>', 3200); } }
    if (c > 306 && !o.sung && !o.song && c > 311.6 && P.onGround) { if (word(o) > 0) songStart(K); else { o.sung = true; K.say('KINAN', 'I am the front. I am also the end.', 2.6); } }
    if (o.sung && c > 319 && c < 340 && K.once('bridge')) K.say('KINAN', 'They walk all night. And in the morning nobody believes me.', 2.6);
    if (c > 366 && !o.end) { const G = o.pool.find((l) => l.grand); o.end = { t: 0, x: 368.5 * T, sit: false, has: G.st === 'in' || G.st === 'come' }; if (o.end.has) K.say('MOM', 'My chair is walking out of the sea. By itself. I am not even surprised.', 3); else K.say('MOM', 'My chair is still down there. An old lady is sitting on it. I can wait.', 3); }
    const E = o.end; if (E) { E.t++; if (E.has && !E.sit) { const G = o.pool.find((l) => l.grand); if (o.line.includes(G)) o.line.splice(o.line.indexOf(G), 1); G.st = 'end'; const d = E.x - G.x; G.x += clamp(d, -2, 2); G.f = 1; G.walk += Math.min(2, Math.abs(d)); G.a *= 0.9; G.hop = 0; G.y = surf(G.x); if (Math.abs(d) < 3 && E.t > 70) { E.sit = true; E.t = 0; E.x = G.x; K.say('MOM', 'I am sitting. ... Why is the beach moving?', 3.4); K.snd.boing(); } } else if (E.sit) { const G = o.pool.find((l) => l.grand); if (E.t > 60 && G.x < 379 * T) { G.x += 0.55; G.walk += 0.6; } G.y = surf(G.x); G.a = 0; } }
  }
  function crabs(o, K) { for (const [c, w] of [[7, 30], [362, 40]]) { const x = c * T + Math.sin(o.t / 70) * w; if (K.seen(x, 20)) K.crab(x, surf(x), Math.floor(o.t / 5) & 1, '#e8583c'); } }   /* (a small one goes to and fro and wants nothing) */
  function endDraw(o, K, P) { crabs(o, K);  const E = o.end, x = 368.5 * T, X = x - K.camX; if (X < -60 || X > K.W + 260) return; const G = o.pool.find((l) => l.grand); if (E && E.has && (G.st === 'end')) drawLob(o, K, P, G, null); if (E && E.sit) { chairPic(P, G.x - K.camX - 3, G.y - 11); K.person('mom', G.x - 2, G.y - 17, { f: -1, hop: 0 }); } else K.person('mom', x, surf(x), { f: -1, talk: E && E.t < 160 }); }

  function continueAt(o, K) {   /* he goes on from a flag on another day: those from before it have waited there */
    const x = K.cx(), y = K.P.y + K.P.h, before = o.pool.filter((l) => l.x < x - 8 && l.how !== 'grand'); reset(o, x, y); if (!before.length || x < 60 * T) return; o.pot = true; o.polite = 2; if (x > 153 * T) o.danced = true; if (x > 235 * T) o.gaveup = [1, 1]; const n = before.length, L = []; for (let i = (n + 2) * SP + 20; i >= 0; i -= 4) { const px = x - i; L.push({ x: px, y: floorY(px, y - 30), g: 1, s: 0 }); } for (let i = 1; i < L.length; i++) L[i].s = L[i - 1].s + Math.hypot(L[i].x - L[i - 1].x, L[i].y - L[i - 1].y); o.trail = L; o.S = L[L.length - 1].s; o.quiet = 1; before.forEach((l, i) => { l.st = 'in'; l.met = true; l.s = o.S - (i + 1) * SP - 4; const p = at(l.s); l.x = p.x; l.y = p.y; l.f = 1; o.line.push(l); }); o.met = n; o.quiet = 0; for (const k of ['walk-hi', 'bong-hi', 'bong-ok', 'chant']) K.S.said[k] = true;
  }

  /* ---- ALL OF IT TOGETHER -------------------------------------------------------------------------------------------------------------------- */
  SEA.toy('bimini-parade', {
    build(d, base, K) {
      Z = { t: 0, S: 0, trail: [{ x: 40, y: -128, g: 1, s: 0 }], line: [], met: 0, quiet: 0, duck: 0, cd: 0, cd0: 120, shake: 0, rings: [], knocks: 0, called: 0, polite: 0, pt: 0, pot: false, back: false, under: false, lifted: 0, rise: null, top: 0, tired: 0, nag: 0, nags: 0, ring: null, danced: false, knots: 0, cuts: 0, held: 0, hz: [0, 0], duck0: 92, gaveup: [0, 0], song: null, sung: false, many: 0, n: 0, nl: 0, nb: 0, chant: 0, end: null, tick: 0, made: 0, paper: false, y0: 0, y1: 240, sky: HZ, camT: null,
        fish: [0, 1].map(() => ({ st: 'away', t: 0, x: 0, y: 0, vx: 0, vy: 0, n: 0, f: 1, tg: null })), ray: { st: 'asleep', t: 0, wl: 1, wr: 0, lift: 0, giggle: 0, woken: 0, pv: 0 },
        pool: POOL.map((p, i) => { const x = p[0] * T, y = floorY(x, p[1] * T); return { id: i, x: x, y: y - (p[2] === 'grand' ? 9 : 0), how: p[2], grand: p[2] === 'grand', st: 'wait', t: hash(i, 4) % 90, s: 0, a: 0, f: -1, walk: 0, hop: 0, g: 1, v: 0, vx: 0, vy: 0, held: 0, met: false, duck: false }; }) };
      if (madeFor !== K.L) { CHUNKS = new Map(); JOBS.clear(); GROW = null; } lid(K, true); return Z;
    },
    pre(o, K) { o.v0 = K.P.vy; const c = K.cx() / T; if (c > 60 && c < 130 || c > 225 && c < 290) K.P.vaderCd = Math.max(K.P.vaderCd | 0, 30); },   /* (the cat's pull goes through stone) */
    move(o, K, left, right, hold) { if (o.cd > 0) o.cd--; return o.pot || o.under || K.cy() > WATER_Y + 5 ? walk(K, hold) : false; },
    tick(o, K) {
      const P = K.P; o.t++; if (o.t === 1) continueAt(o, K); if (P.dead) return; if (o.duck > 0) o.duck--; if (o.shake > 0) o.shake--; if (o.lifted > 0) o.lifted--; for (const r of o.rings) r.t++;  if (o.rings.length && o.rings[0].t > 60) o.rings.shift();
      scenes(o, K); if (!o.song) track(K); closes(K); lineTick(K); ringTick(K); fishTick(K); rayTick(K); songTick(K); if (o.sung) o.many += (1 - o.many) * 0.004;
      const n = word(o); if (o.under && !o.song && n && Math.abs(P.vx) > 0.4 && P.onGround) { o.tick += Math.abs(P.vx); if (o.tick > 13) { o.tick = 0; K.noise(0.018, { filter: 'bandpass', freq: 2100 + (o.t % 3) * 500, vol: 0.012 + Math.min(0.03, n * 0.0009) }); } }
      if (o.under && o.t % 46 === 0) K.bubble(K.cx() + (P.face || 1) * 6, P.y, 1 + (o.t % 92 ? 1 : 0), 0, -0.4);
    },
    cam(o, K) { const P = K.P, feet = P.y + P.h, low = o.under ? 150 : 134; if (o.camT == null || P.onGround) o.camT = feet - low; if (feet - o.camT < 62) o.camT = feet - 62; else if (feet - o.camT > 196) o.camT = feet - 196; const cc = K.cx() / T; if (cc > 243 && cc < 278) o.camT = clamp(o.camT, -50, -20); o.camT = clamp(o.camT, -256, 0); K.S.camT = o.camT; return o.camT; },
    back(o, K) {
      const g = K.ctx, t = g.getTransform(), P = K.pen; o.paper = K.paper; o.made = 0; if (madeFor !== K.L) { CHUNKS.clear(); JOBS.clear(); madeFor = K.L; } o.y0 = -t.f / t.d; o.y1 = (g.canvas.height - t.f) / t.d; o.sky = HZ + K.camY * 0.25;
      if (o.y0 < WATER_Y + 4) { g.save(); g.beginPath(); g.rect(0, o.y0 - 2, K.W, WATER_Y + 2 - o.y0 + 2); g.clip(); sky(o, K, P); g.restore(); } g.save(); g.beginPath(); g.rect(0, WATER_Y + 3, K.W, 900); g.clip(); beams(o, K); plain(o, K, P); g.restore(); legs(o, K, P); groundDraw(o, K, o.y0, o.y1);
    },
    mid(o, K) {
      const P = K.pen, g = K.ctx; if (o.y1 > 240) { g.save(); g.beginPath(); g.rect(0, 240, K.W, o.y1 - 240); g.clip(); groundDraw(o, K, 240, o.y1); g.restore(); } lifts(o, K, P); hintRing(o, K, P); chairs(o, K, P); drawLine(o, K, P); drawRay(o, K, P); endDraw(o, K, P); if (!o.pot && !o.back) { const X = 11.9 * T - K.camX; potPic(P, X, -8 * T - 16, -1, false); } else if (o.back) potPic(P, 365 * T - K.camX, surf(365 * T) - 3, 1, false);
      for (const r of o.rings) for (let k = 0; k < 2; k++) { const R = r.t * 4 - k * 14; if (R < 4) continue; const n = Math.min(60, 14 + R / 4), a = clamp(1 - r.t / 50, 0, 1); for (let i = 0; i < n; i++) { const g = i / n * TAU; P.R('rgba(255,226,170,' + a * (k ? 0.45 : 0.9) + ')', r.x - K.camX + Math.cos(g) * R, r.y + Math.sin(g) * R, 2, 2); } }
    },
    front(o, K) { const P = K.pen, H = K.P; drawFish(o, K, P); if (o.pot && !H.dead) { const s = o.shake ? Math.round(Math.sin(o.shake * 2.1) * o.shake / 6) : 0; potPic(P, Math.round(K.cx() - K.camX) + s, Math.round(H.y) + 6, H.face || 1, true); } },
    over(o, K) { const P = K.pen; near(o, K, P); motes(o, K, P); light(o, K, P); },
    hud(o, K) { hud(o, K, K.pen); if (o.pot && !o.sung) lostSign(o, K, K.pen); },
    again(o, K) { o.ring = null; o.song = null; o.camT = null; reset(o, K.cx(), K.P.y + K.P.h); const all = o.line.splice(0); for (const l of o.pool) if (l.met && !l.grand && !['wait', 'gone', 'end'].includes(l.st) || all.includes(l)) { l.st = 'free'; join(K, l); } },
    state(o) { return { n: word(o), met: o.met, lost: o.pool.filter((l) => l.st === 'lost').length, ring: o.ring && o.ring.why, danced: o.danced, knots: o.knots, cuts: o.cuts, held: o.held, duck: o.duck, cd: o.cd, fish: o.fish.map((f) => f.st), aim: o.fish.reduce((a, f) => (f.st === 'aim' ? Math.min(a, f.n) : a), 999), ray: o.ray.st, wl: o.ray.wl, wr: o.ray.wr, rt: o.ray.t, woken: o.ray.woken, song: o.song && o.song.i, sung: o.sung, sangN: o.n, end: !!o.end, pot: o.pot, made: CHUNKS.size }; }
  });
})();
