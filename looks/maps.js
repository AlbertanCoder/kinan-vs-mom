/* THE WORLD MAPS IN THE NEW LOOK (2026-12-26): AN ATLAS CUT OUT OF COLOURED PAPER, like the New Year's map: the sea in six sheets of blue with a
   shadow under every edge, thick paper land coloured in with wax crayon, crisp cut-outs with black outlines and lit windows, a string of coloured
   bulbs along the trail that comes on stop by stop, cream name cards. And it moves: surf, cars, smoke, birds, clouds, windows that go on and off.
   Fetched only when the player has the NEW LOOK (index.html lookMaps); map/engine.js asks this file for each part (build0, "lk") and stays the
   original without it. looks/maps/*.js dress single worlds (KV_MAPS.def): other coasts, landmarks and movers, the same stops in the same order.
   HOW TO DRESS A WORLD: docs/MAP-ATLAS.md. */
(function () {
  'use strict';
  const K = window.KINAN; if (!K || !K.look) return;
  const { px, hash, txt, GROUND, WATER } = K, O = '#0b0d26', g = () => K.g(), TAU = Math.PI * 2, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  /* ================= COLOURS ================= */
  const RGB = {}, rgb = (c) => RGB[c] || (RGB[c] = c[0] === '#' ? [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)] : [0, 0, 0]);
  const hex = (v) => '#' + v.map((n) => Math.round(clamp(n, 0, 255)).toString(16).padStart(2, '0')).join('');
  const MIX = {}, mix = (a, b, t) => { const k = a + b + t; if (MIX[k]) return MIX[k]; const p = rgb(a), q = rgb(b); return (MIX[k] = hex([0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * t))); };
  const lit = (c, t) => mix(c, '#fff2c8', t), dim = (c, t) => mix(c, '#0d1036', t), pack = (c) => { const v = rgb(c); return (255 << 24 | v[2] << 16 | v[1] << 8 | v[0]) >>> 0; };
  function nz(x, y, s) {   /* smooth hills of numbers 0..1, "s" pixels wide */
    x /= s; y /= s; const a = Math.floor(x), b = Math.floor(y); let u = x - a, v = y - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    const p = hash(a, b), q = hash(a + 1, b), r = hash(a, b + 1), t = hash(a + 1, b + 1); return p + (q - p) * u + (r - p) * v + (p - q - r + t) * u * v;
  }
  function hills(W, H, f) {   /* the same for a whole map: worked out every fourth pixel, straight in between */
    const w = (W >> 2) + 2, h = (H >> 2) + 2, G = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) G[y * w + x] = f(x * 4, y * 4);
    return (X, Y) => { const i = (Y >> 2) * w + (X >> 2), u = (X & 3) / 4, v = (Y & 3) / 4, a = G[i], b = G[i + 1], c = G[i + w], d = G[i + w + 1]; return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  }
  /* ================= SCISSORS: whole pixels only ================= */
  const row = (c, x0, x1, y) => { const a = Math.round(x0), b = Math.round(x1); if (b > a) px(c, a, y, b - a, 1); };
  const seg = (c, x0, y0, x1, y1, w) => { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), h = (w || 1) >> 1; for (let i = 0; i <= n; i++) px(c, x0 + (x1 - x0) * i / n - h, y0 + (y1 - y0) * i / n - h, w || 1, w || 1); };
  const line = (c, pts, w, close) => { for (let i = 1; i < pts.length; i++) seg(c, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], w); if (close) seg(c, pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1], w); };
  /* c: a colour, or (x, y) => colour. ol: the outline's colour, 0: none */
  const cut = (c, pts, ol) => {
    let a = 1e9, b = -1e9; for (const p of pts) { a = Math.min(a, p[1]); b = Math.max(b, p[1]); } a = Math.round(a); b = Math.round(b);
    for (let y = a; y < b; y++) {
      const xs = [], Y = y + 0.5; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; if ((p[1] <= Y) !== (q[1] <= Y)) xs.push(p[0] + (Y - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); } xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) { if (typeof c === 'string') row(c, xs[i], xs[i + 1], y); else for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) px(c(x, y), x, y, 1, 1); }
    }
    if (ol !== 0) line(ol || O, pts, 1, 1);
  };
  const oval = (c, X, Y, a, b, ol) => {
    for (let y = -Math.ceil(b); y <= b; y++) { const u = 1 - (y / b) * (y / b); if (u <= 0) continue; const w = a * Math.sqrt(u); if (ol !== 0) row(ol || O, X - w - 1, X + w + 1, Math.round(Y + y)); }
    if (ol !== 0) { const e = Math.ceil(b) - 1; row(ol || O, X - a * 0.4, X + a * 0.4, Math.round(Y - e) - 1); row(ol || O, X - a * 0.4, X + a * 0.4, Math.round(Y + e) + 1); }   /* (one row past the last one, never two: no loose line) */
    for (let y = -Math.ceil(b); y <= b; y++) { const u = 1 - (y / b) * (y / b); if (u <= 0) continue; const w = a * Math.sqrt(u); if (typeof c === 'string') row(c, X - w, X + w, Math.round(Y + y)); else for (let x = Math.round(X - w); x < Math.round(X + w); x++) px(c(x, Math.round(Y + y)), x, Math.round(Y + y), 1, 1); }
  };
  /* a box of card: outline, light from the right, the left third in shade */
  const card = (c, X, Y, w, h) => { px(O, X - 1, Y - 1, w + 2, h + 2); px(c, X, Y, w, h); px(lit(c, 0.35), X + w - 1, Y, 1, h); px(lit(c, 0.22), X, Y, w, 1); px(dim(c, 0.28), X, Y, Math.max(1, Math.round(w * 0.3)), h); };
  const word = (s, X, Y, c, z) => txt(s, Math.round(X - K.textW(s, z || 8) / 2), Y, c || O, z || 8, 1);
  /* a window: two in three are lit, some of them go on and off (see windows and live) */
  const GLASSC = '#cfeeff', win = (X, Y, w, h) => px(GLASSC, X, Y, w || 2, h || 3);
  /* a house of many floors; o: {sx, sy, ww, wh, y0} */
  const tower = (X, Y, w, h, c, o) => {
    o = o || {}; card(c, X, Y - h, w, h); const sx = o.sx || 4, sy = o.sy || 6; for (let y = o.y0 || 4; y < h - 4; y += sy) for (let q = 2; q < w - 2; q += sx) if (hash(X + q, Y - h + y) > 0.22) win(X + q, Y - h + y, o.ww || 2, o.wh || 3); else px(dim(c, 0.4), X + q, Y - h + y, o.ww || 2, o.wh || 3);
    px(lit(c, 0.3), X - 1, Y - h - 2, w + 2, 2); px(O, X - 1, Y - h - 3, w + 2, 1);
  };
  /* a mountain of card with crayon strokes: pts, light, middle, dark; snow: how many pixels of it lie on top */
  const mount = (X, Y, w, h, C, snow, lean) => {
    const pk = X + (lean || 0), L = X - w / 2, R = X + w / 2, top = Y - h, side = (x, y) => x - pk - Math.sin(y / 7) * 3 - Math.sin(y / 3.1) * 1.2;
    cut((x, y) => { const s = side(x, y), n = hash(x >> 1, y >> 1), u = (x * (s > 0 ? -0.7 : 0.7) + y + 900) % 6, sn = snow && y < top + snow + Math.sin(x / 3.1) * 4 + Math.sin(x / 7.3) * 5; if (sn) return s > 0 ? (n > 0.9 ? '#dfe9ff' : '#f8fbff') : (u < 1.4 ? '#a9bbec' : '#c3d2f8'); return s > 0 ? (u < 1.4 || n > 0.88 ? C[0] : C[1]) : (u < 1.4 || n < 0.12 ? C[2] : mix(C[1], C[2], 0.6)); },
      [[L, Y], [L + w * 0.17, Y - h * 0.3], [L + w * 0.27, Y - h * 0.46], [pk - w * 0.1, Y - h * 0.86], [pk, top], [pk + w * 0.09, Y - h * 0.84], [R - w * 0.26, Y - h * 0.44], [R - w * 0.14, Y - h * 0.24], [R, Y]]);
  };
  const LAND = {   /* crayon: [middle, light, dark, the paper's edge] */
    grass: ['#37835f', '#4fa676', '#28694f', '#1b4a44'], forest: ['#266a55', '#368768', '#1c5347', '#163c3c'], boreal: ['#2b7058', '#3f8f6b', '#205a4b', '#173f3e'], fern: ['#24745a', '#369670', '#1b5b4b', '#143f3c'],
    wheat: ['#c29a55', '#e2bd70', '#99743f', '#6c4f34'], sand: ['#cba566', '#e8c987', '#a78350', '#74573a'], snow: ['#b4c4ee', '#d9e5ff', '#8c9fd4', '#6a7bb8'], rock: ['#77769e', '#9896bd', '#5b5a82', '#3e3d63'],
    dirt: ['#a8714a', '#c78f5e', '#865738', '#5a3a2e'], mud: ['#76513f', '#93684e', '#5c3e34', '#3f2b2a'], gravel: ['#8f8ba0', '#aeaabb', '#726e86', '#4d4a63'], paved: ['#8b84a8', '#a9a2c2', '#6e678c', '#4a4468'],
    badlands: ['#bf6a48', '#e0905c', '#95503c', '#62342f'], candy: ['#d98ab4', '#f6b4d2', '#b56a98', '#7a3e6a'], metal: ['#7c86a6', '#a0abc6', '#5f6888', '#3d4463'],
    pink: ['#a84d86', '#cf6da0', '#81386e', '#582654'], purple: ['#6f5ab4', '#917cd4', '#523f8e', '#392b68'], orange: ['#c36d42', '#e58d52', '#994e36', '#6a332e'], pinksand: ['#eaa79f', '#ffcfc6', '#cc837f', '#8a5058'], beach: ['#e6c78e', '#fff0c6', '#c9a26a', '#86643f'], blossom: ['#c97aa2', '#eba3c2', '#a45c88', '#6e3a62'], meadow: ['#5d9a4e', '#84bd5e', '#457c48', '#2b5540'],
    teal: ['#2f8a8a', '#48aca6', '#226c72', '#184a58'], brick: ['#a8574a', '#c97560', '#86433e', '#59302f'], night: ['#4b4a8c', '#6563ac', '#38376e', '#26254f'],
    /* the winter evening of the Christmas worlds */
    x_snow: ['#6f80d0', '#95a8ee', '#5768b2', '#3c4890'], x_town: ['#7f86d6', '#a9b0f4', '#636ab6', '#424892'], x_ice: ['#5a9fe0', '#8ccaf8', '#427fc0', '#2f5c98'], x_rock: ['#5f66a8', '#8088cc', '#4a4f8a', '#33376a']
  };
  const FLAT = { paved: 1, candy: 1, metal: 1, baseplate: 1, glitch: 1 };
  const SEA = {   /* six sheets of paper, from the beach to the deep */
    blue: ['#4f9cc0', '#357aa8', '#295c92', '#20447a', '#1a3264', '#161f52'], dusk: ['#7fa8cc', '#5880b6', '#45629f', '#374886', '#2c346c', '#232253'], teal: ['#6fd0c4', '#3fa9b0', '#2b8098', '#22607f', '#1c4566', '#17304f'],
    royal: ['#74a8dc', '#4f82c4', '#3c63a8', '#304a8c', '#28366f', '#202556'], lego: ['#4a86ea', '#356ed8', '#2a5bc4', '#214aa8', '#1b3b8c', '#162e70'], muskeg: ['#5a94a4', '#3f7488', '#325c74', '#294a62', '#223a52', '#1c2c44'],
    chasm: ['#8a4a30', '#6b3626', '#52291f', '#3e1f1b', '#2e1717', '#201014'], space: ['#5a3f9c', '#43307f', '#322565', '#251b4e', '#1a133a', '#120d2a'], night: ['#6fa4e6', '#4a7ecc', '#3963ae', '#2c4b90', '#223872', '#1a2858'], ice: ['#9fd0ec', '#74aedb', '#5488c2', '#4068a6', '#314d88', '#263870']
  };
  SEA.reef = ['#9af0e4', '#5fdcd4', '#3cbfc8', '#2c8fb4', '#23689c', '#1b4680'];   /* the Bahamas: bright banks, deep blue outside of them (w.deep) */
  SEA.dark = SEA.blue; SEA.void = SEA.space;
  const MOOD = {   /* world: [sea, what day-coloured landmarks are multiplied with, lamps] */
    1: ['blue', [0.86, 0.84, 1], '255,196,110'], 2: ['royal', [0.95, 0.86, 0.94], '255,200,120'], 3: ['muskeg', [0.82, 0.86, 1], '255,176,96'], 4: ['blue', [0.86, 0.84, 1], '255,200,120'], 5: ['royal', [0.98, 0.85, 0.88], '255,190,110'],
    6: ['teal', [1, 0.88, 0.86], '255,176,96'], 6.5: ['blue', [0.94, 0.87, 0.94], '255,190,110'], 7: ['teal', [0.82, 0.88, 1], '255,206,140'], 8: ['royal', [0.86, 0.84, 1], '255,200,120'], 9: ['blue', [0.98, 0.86, 0.9], '255,190,104'],
    9.5: ['royal', [0.88, 0.86, 1], '255,196,110'], 10: ['ice', [0.86, 0.88, 1], '255,206,140'], 11: ['space', [0.95, 0.9, 1], '150,230,255'], 13: ['dusk', [0.94, 0.86, 0.98], '255,170,130'], 14: ['teal', [1, 0.88, 0.9], '255,186,90'], 15: ['royal', [0.9, 0.88, 1], '255,212,130']
  };
  for (const n of [1, 2, 3, 4]) MOOD['x' + n] = ['night', [0.74, 0.76, 1], '255,184,100'];
  const mood = (w) => (w.mood ? [w.mood.sea || 'blue', w.mood.mul || [0.9, 0.86, 1], w.mood.lamp || '255,196,110'] : MOOD[w.key || w.n] || MOOD[1]);

  /* ================= THE OLD LANDMARKS, drawn in broad daylight, stand in this evening too: every colour they use goes through tone() ================= */
  let MUL = [0.9, 0.86, 1], TONE = {}, tinting = false;
  const GLASS = new Set(['#7ec8ff', '#cfeeff', '#d6eaf4', '#f6e7a6', '#cfe4ff', '#a8d8f0', '#9bd0ff'].map((c) => { const v = rgb(c); return v[0] << 16 | v[1] << 8 | v[2]; }));
  const tone = (c) => {
    if (typeof c !== 'string' || c[0] !== '#' || c.length !== 7) return c; if (TONE[c]) return TONE[c]; if (c === '#1b1220') return (TONE[c] = O); const v = rgb(c); if (GLASS.has(v[0] << 16 | v[1] << 8 | v[2])) return (TONE[c] = c);
    const l = v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11, q = v.map((n, i) => { const s = l + (n - l) * 1.16; return (s * 0.94 + 4) * MUL[i]; }); return (TONE[c] = hex(q));
  };
  function tinted(ctx) {   /* this canvas passes every fill and stroke through tone() while tinting is on */
    if (ctx.kvTint) return ctx; ctx.kvTint = true; const p = CanvasRenderingContext2D.prototype;
    for (const n of ['fillStyle', 'strokeStyle']) { const d = Object.getOwnPropertyDescriptor(p, n); if (d && d.set) Object.defineProperty(ctx, n, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, tinting ? tone(v) : v); } }); }
    return ctx;
  }
  const NEW = new Set(), tint = (name) => { tinting = name !== null && !NEW.has(name) && !/^m\d*_/.test(name); };

  /* ================= SEA AND LAND ================= */
  /* everything with a star stops now and then (yield), so that a map can be painted a few milliseconds at a time: map/engine.js, step() */
  function* far(m, W, H, to) {   /* how many pixels (x 3) to the nearest place where the mask is "to" */
    const d = new Uint16Array(W * H), big = 900; for (let i = 0; i < d.length; i++) d[i] = m[i] === to ? 0 : big;
    for (let y = 0; y < H; y++) { if (!(y & 3)) yield; for (let x = 0; x < W; x++) { const i = y * W + x; let v = d[i]; if (!v) continue; if (x) v = Math.min(v, d[i - 1] + 3); if (y) { v = Math.min(v, d[i - W] + 3); if (x) v = Math.min(v, d[i - W - 1] + 4); if (x < W - 1) v = Math.min(v, d[i - W + 1] + 4); } d[i] = v; } }
    for (let y = H - 1; y >= 0; y--) { if (!(y & 3)) yield; for (let x = W - 1; x >= 0; x--) { const i = y * W + x; let v = d[i]; if (!v) continue; if (x < W - 1) v = Math.min(v, d[i + 1] + 3); if (y < H - 1) { v = Math.min(v, d[i + W] + 3); if (x) v = Math.min(v, d[i + W - 1] + 4); if (x < W - 1) v = Math.min(v, d[i + W + 1] + 4); } d[i] = v; } }
    return d;
  }
  function* soft(out, W, H) {   /* the distance to the beach, rounded off: worked out on a quarter of the dots, drawn out again */
    const w = W >> 1, h = H >> 1, a = new Float32Array(w * h), t = new Float32Array(w * h), R = 6; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) a[y * w + x] = out[y * 2 * W + x * 2] / 3;
    for (let k = 0; k < 2; k++) {
      yield; for (let y = 0; y < h; y++) { let q = 0, n = 0; for (let x = -R; x < w; x++) { if (x + R < w) { q += a[y * w + x + R]; n++; } if (x - R - 1 >= 0) { q -= a[y * w + x - R - 1]; n--; } if (x >= 0) t[y * w + x] = q / n; } }
      yield; const q = new Float64Array(w); let n = 0; for (let y = -R; y < h; y++) { if (y + R < h) { n++; for (let x = 0, o = (y + R) * w; x < w; x++) q[x] += t[o + x]; } if (y - R - 1 >= 0) { n--; for (let x = 0, o = (y - R - 1) * w; x < w; x++) q[x] -= t[o + x]; } if (y >= 0) for (let x = 0, o = y * w; x < w; x++) a[o + x] = q[x] / n; }
    }
    return (x, y) => a[Math.min(h - 1, y >> 1) * w + Math.min(w - 1, x >> 1)];
  }
  const CL = 14;
  /* the crayon of one kind of land on one height of the paper: [middle, light, dark, rim, shade, edge] as packed colours. "own": a ground that a world draws itself */
  function crayons(z) {
    const q = LAND[z] || null; if (q) { const L = [-0.14, 0, 0.1, 0.2].map((k) => { const m = q.map((c) => (k < 0 ? mix(c, q[2], -k * 2.2) : mix(c, q[1], k * 1.6))); return [m[0], m[1], m[2], lit(m[1], 0.34), dim(m[2], 0.16), mix(q[3], O, 0.45), mix(m[0], m[2], 0.35)].map(pack); }); return { q, L, own: null, flat: !!FLAT[z] }; }
    const f = GROUND[z]; let s = [0, 0, 0], n = 0; for (let i = 0; i < 60; i++) { let v; try { v = rgb(tone(f(Math.floor(hash(i, 1) * 900), Math.floor(hash(i, 2) * 500)))); } catch (e) { continue; } s = s.map((a, k) => a + v[k]); n++; } const m = hex(s.map((a) => a / (n || 1))), p = [m, lit(m, 0.2), dim(m, 0.22), dim(m, 0.5)];
    return { q: p, own: f, flat: true, L: [[p[0], p[1], p[2], lit(p[1], 0.34), dim(p[2], 0.16), mix(p[3], O, 0.45), m].map(pack)] };
  }
  let OWN = {}; const own3 = (c) => OWN[c] || (OWN[c] = [pack(tone(c)), pack(lit(tone(c), 0.1)), pack(dim(tone(c), 0.1)), pack(dim(tone(c), 0.34))]);
  let surf = null, bulbs = null, WN = 0;
  /* the brushes of one painting job: engine.js puts a job's own in (and gets the others back) before it goes on with it, and takes them out again after */
  function swap(s) { const old = [MUL, TONE, tinting, OWN, surf, bulbs, WN, SMOKE, GROUNDS, sheet]; [MUL, TONE, tinting, OWN, surf, bulbs, WN, SMOKE, GROUNDS, sheet] = s || [MUL, {}, false, {}, null, null, 0, [], 'grass', null]; return old; }
  function* ground(w, D) {
    const [sea, mul] = mood(w); MUL = mul; TONE = {}; OWN = {}; w.tones = [MUL, TONE]; tinting = false; WN = w.key || w.n; w.smokes = []; w.sea = sea;
    const W = w.WW, H = w.WH, N = W * H, M = w.M, m = new Uint8Array(N), P32 = new Uint32Array(D.buffer); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) m[y * W + x] = M(x, y) ? 1 : 0; yield;
    const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? (w.coast ? 0 : m[clamp(y, 0, H - 1) * W + clamp(x, 0, W - 1)]) : m[y * W + x]), out = yield* far(m, W, H, 1), ins = yield* far(m, W, H, 0), so = yield* soft(out, W, H), space = sea === 'space';
    /* which paper lies where: the first zone in a world's list is the top sheet. No ruler-straight borders between fields and woods */
    const names = [w.ground], idx = { [w.ground]: 0 }; for (const z of (w.zones || []).slice().reverse()) if (idx[z.k] === undefined) { idx[z.k] = names.length; names.push(z.k); }
    const Z0 = new Uint8Array(N), Z = new Uint8Array(N); for (let y = 0, i = 0; y < H; y++) { if (!(y & 1)) yield; for (let x = 0; x < W; x++, i++) if (m[i]) { const z = w.zone(x, y); if (idx[z] === undefined) { idx[z] = names.length; names.push(z); } Z0[i] = idx[z]; } }
    const C = names.map(crayons), free = names.map((z) => !!LAND[z] && z !== 'paved'), JX = hills(W, H, (X, Y) => (nz(X, Y + 300, 19) - 0.5) * 26); yield; const JY = hills(W, H, (X, Y) => (nz(X + 700, Y, 19) - 0.5) * 26);
    for (let y = 0, i = 0; y < H; y++) { if (!(y & 1)) yield; for (let x = 0; x < W; x++, i++) { if (!m[i]) continue; let z = Z0[i]; if (free[z]) { const j = clamp(Math.round(y + JY(x, y)), 0, H - 1) * W + clamp(Math.round(x + JX(x, y)), 0, W - 1); if (m[j] && free[Z0[j]]) z = Z0[j]; } Z[i] = z; } }
    yield; const HN = hills(W, H, (X, Y) => nz(X, Y * 1.3, 104) * 0.86 + nz(X + 400, Y + 90, 38) * 0.14), lv = (x, y) => { const n = HN(x, y); return n < 0.3 ? 0 : n < 0.52 ? 1 : n < 0.72 ? 2 : 3; }, LV = new Uint8Array(N); for (let y = 0, i = 0; y < H; y++) { if (!(y & 1)) yield; for (let x = 0; x < W; x++, i++) if (m[i] && !C[Z[i]].flat) LV[i] = lv(x, y); } yield;
    /* how high the bank over this water is: a pond or a canal gets a low one, or there would be no water left to see */
    const CH = new Uint8Array(N); for (let x = 0; x < W; x++) for (let y = 0; y < H;) { if (m[y * W + x]) { y++; continue; } let e = y; while (e < H && !m[e * W + x]) e++; const c = y === 0 || e === H || (w.low && e - y > 40) ? w.low || CL : Math.min(w.low || CL, Math.max(2, Math.round((e - y) * 0.32))); for (let q = y; q < e; q++) CH[q * W + x] = c; y = e; } yield;
    const oo = pack(O), S = SEA[sea], sTop = S.map(pack), sSh = S.map((c) => pack(dim(c, 0.38))), sEd = S.map((c) => pack(mix(c, space ? '#e0b8ff' : '#bfe6ff', 0.34))), sWv = S.map((c) => pack(mix(c, space ? '#c09cf0' : '#86b8ea', 0.2))), sLt = S.map((c) => pack(mix(c, '#ffffff', 0.06))), sDk = S.map((c) => pack(dim(c, 0.2)));
    const B = new Uint8Array(N); for (let y = 0, i = 0; y < H; y++) { if (!(y & 1)) yield; for (let x = 0; x < W; x++, i++) if (!m[i]) { const d = so(x, y) + Math.sin(x / 19 + y / 27) * 3 + Math.sin(x / 7 - y / 11) * 1.4 - 3; B[i] = w.deep ? (d < 8 ? 0 : !w.deep(x, y) ? (d < 34 ? 1 : 2) : d < 34 ? 3 : d < 70 ? 4 : 5) : d < 8 ? 0 : d < 17 ? 1 : d < 31 ? 2 : d < 50 ? 3 : d < 76 ? 4 : 5; } }
    const cl = names.map((z, i) => { const q = C[i].q, L = [oo]; for (let k = 1; k <= CL; k++) L.push(pack(k <= 1 ? O : k <= 5 ? (k === 2 ? mix(q[2], '#ffffff', 0.12) : q[2]) : k === 6 ? O : k <= 10 ? (k === 7 ? mix(q[3], '#ffffff', 0.1) : q[3]) : k === 11 ? O : mix(q[3], '#0b0f34', 0.55))); return L; }), clSp = names.map((z, i) => pack(mix(C[i].q[2], C[i].q[0], 0.5)));
    const SX = new Float32Array(W), SY = new Float32Array(H); for (let x = 0; x < W; x++) SX[x] = Math.sin(x / 23) * 4; for (let y = 0; y < H; y++) SY[y] = Math.sin(y / 17) * 3;
    for (let y = 0, i = 0; y < H; y++) { yield; for (let x = 0; x < W; x++, i++) {
      const n = hash(x, y), n2 = hash(x >> 1, y);
      if (m[i]) {
        const z = Z[i], c = C[z], e = ins[i] / 3, l = LV[i], L = c.L[c.L.length > 1 ? l : 0];
        const up = y ? i - W : i, rt = x < W - 1 ? i + 1 : i, lf = x ? i - 1 : i, dn = y < H - 1 ? i + W : i;
        if (e < 1.5) { P32[i] = oo; continue; }
        if (e < 3.5) { const hi = !at(x, y - 2) || !at(x, y - 3) || !at(x + 2, y) || !at(x + 3, y); P32[i] = hi ? L[3] : L[1]; continue; }
        /* the edge of a sheet that lies on another one: a dark line, a bright rim to the light, a shadow on the sheet below */
        if ((m[up] && Z[up] < z) || (m[rt] && Z[rt] < z) || (m[lf] && Z[lf] < z) || (m[dn] && Z[dn] < z)) { P32[i] = L[5]; continue; }
        const u2 = y > 1 ? i - 2 * W : i, r2 = x < W - 2 ? i + 2 : i; if ((m[u2] && Z[u2] < z) || (m[r2] && Z[r2] < z)) { P32[i] = L[3]; continue; }
        let sh = 0; for (let k = 1; k <= 4; k++) { const j = i + k - k * W; if (y >= k && x + k < W && m[j] && Z[j] > z) { sh = 1; break; } }
        const k = (names[z].length % 3) * 0.5 + 0.4, u = (((x * k + y * (1.8 - k) + SX[x] + SY[y]) % 6) + 6) % 6;
        if (c.own) { const q = own3(c.own(x, y)); P32[i] = sh ? q[3] : u < 1.5 ? q[1] : u > 4.7 ? q[2] : q[0]; continue; }
        if (!sh && !c.flat) {   /* gentle hills: the same paper a little higher */
          if ((m[up] && LV[up] < l) || (m[rt] && LV[rt] < l)) { P32[i] = L[1]; continue; }
          for (let q = 1; q <= 2; q++) { const j = i + q - q * W; if (y >= q && x + q < W && m[j] && Z[j] === z && LV[j] > l) { sh = 2; break; } }
        }
        if (sh) { P32[i] = L[sh === 1 ? 4 : 2]; continue; }
        if (names[z] === 'paved') { const r = Math.floor(y / 8), a = x + (r & 1) * 6; if (a % 12 === 0 || y % 8 === 0) { P32[i] = L[6]; continue; } }
        let t = u < 1.5 ? 1 : 0; if (n2 > 0.92) t = 1; if (n2 < 0.08) t = 2; if (u > 3.4 && n2 < 0.3) t = 6; P32[i] = L[t]; continue;
      }
      let d = 0; for (let k = 1; k <= CH[i]; k++) if (at(x, y - k)) { d = k; break; }
      if (d) { const z = y >= d ? Z[i - d * W] : 0, q = CH[i] === CL ? d : Math.min(CL, Math.max(1, Math.round(d * CL / CH[i]))); P32[i] = q > 1 && q < 6 && n > 0.8 ? clSp[z] : cl[z][q]; continue; }
      const b = B[i], a1 = y > 1 ? B[i - W * 2] : b, a2 = x > 1 ? B[i - 2] : b;
      if ((a1 < b && !m[i - W * 2]) || (a2 < b && !m[i - 2])) P32[i] = sSh[b]; else if ((y < H - 1 && !m[i + W] && B[i + W] > b) || (x < W - 1 && !m[i + 1] && B[i + 1] > b)) P32[i] = sEd[b];
      else if (space) { const s = hash(x >> 1, y >> 1); P32[i] = s > 0.9985 ? 0xffffffff : n > 0.9975 ? 0xffff8c9a : n > 0.93 ? sLt[b] : sTop[b]; }
      else { const u = (y + Math.sin(x / 29 + b) * 4 + Math.sin(x / 9) * 1.3 + 600) % 11; P32[i] = u < 1.2 && n2 > 0.36 ? sWv[b] : n > 0.93 ? sLt[b] : n < 0.06 ? sDk[b] : sTop[b]; }
    } }
    /* the surf: three pictures of a broken white line round every beach */
    if (!space) {
      yield; const q = [0, 1, 2].map(() => canvas(W, H)), J = q.map((e) => e.createImageData(W, H)), J32 = J.map((e) => new Uint32Array(e.data.buffer)), solid = (x, y) => { for (let k = 0, h = CH[y * W + x]; k <= h; k++) if (at(x, y - k)) return true; return false; }, c1 = (190 << 24 | 255 << 16 | 240 << 8 | 214) >>> 0, c2 = (110 << 24 | 255 << 16 | 240 << 8 | 214) >>> 0;
      const Q = new Uint8Array(N); for (let y = 0, i = 0; y < H; y++) { if (!(y & 1)) yield; for (let x = 0; x < W; x++, i++) Q[i] = m[i] ? 1 : out[i] < 60 && solid(x, y) ? 1 : 0; }
      for (let y = 3; y < H - 3; y++) { if (!(y & 1)) yield; for (let x = 3; x < W - 3; x++) { const i = y * W + x; if (Q[i] || out[i] > 60) continue; const r = Q[i - W] || Q[i - 1] || Q[i + 1] || Q[i + W] ? 1 : Q[i - 2 * W] || Q[i - 2] || Q[i + 2] || Q[i + 2 * W] ? 2 : Q[i - 3 * W] || Q[i - 3] || Q[i + 3] || Q[i + 3 * W] ? 3 : 0; if (!r || r === 2) continue; const s = x * 0.8 + y * 1.3 + Math.sin(x / 9) * 3; for (let k = 0; k < 3; k++) { const u = (s + k * 6 + 18) % 18; if (r === 1 ? u < 11 : u > 8 && u < 13) J32[k][i] = r === 1 ? c1 : c2; } } }
      for (let k = 0; k < 3; k++) { yield; q[k].putImageData(J[k], 0, 0); } surf = q.map((e) => e.canvas);
    } else surf = null;
    w.paper = { m, ins, Z, names, W, H };
  }
  /* tufts, pebbles and flowers on the bare paper */
  function litter(w, keep) {
    const { m, ins, Z, names, W, H } = w.paper, n = Math.round(W * H / 900);
    for (let i = 0; i < n; i++) {
      const x = Math.round(hash(i, 301) * W), y = Math.round(hash(i, 302) * H), j = y * W + x; if (x < 4 || y < 4 || x > W - 5 || y > H - 5 || !m[j] || ins[j] < 27) continue; const z = names[Z[j]], q = LAND[z]; if (!q || FLAT[z] || keep.some(([a, b, r]) => (a - x) * (a - x) + (b - y) * (b - y) < Math.min(r, 20) * Math.min(r, 20) * 0.5)) continue;
      const c = [lit(q[1], 0.25), q[2]], k = hash(i, 303);
      if (k < 0.55) { if (/^x_|^(snow|sand|badlands|rock)$/.test(z)) { px(c[1], x - 3, y, 7, 1); px(c[0], x - 2, y - 1, 5, 1); } else { px(c[1], x - 2, y, 5, 1); px(c[0], x - 2, y - 2, 1, 2); px(c[0], x, y - 3, 1, 3); px(c[0], x + 2, y - 2, 1, 2); } }
      else if (k < 0.72) { px(c[1], x - 2, y, 5, 2); px(/^x_|snow/.test(z) ? '#eef4ff' : '#a8a4c0', x - 1, y - 1, 3, 2); px('#d8d4ec', x, y - 1, 1, 1); }
      else if (!/^x_|^(snow|badlands)$/.test(z)) { px(c[1], x - 1, y + 1, 3, 1); px(['#ffd24a', '#ff9ab8', '#a8d8ff', '#fff4e0'][i & 3], x - 1, y - 1, 3, 1); px(['#ffd24a', '#ff9ab8', '#a8d8ff', '#fff4e0'][i & 3], x, y - 2, 1, 3); px('#fff6c4', x, y - 1, 1, 1); }
    }
  }

  /* ================= ROADS AND THE TRAIL ================= */
  const brush = (pts, c, r, M) => { const G = g(), hw = []; for (let v = -r; v <= r; v++) hw.push(Math.floor(Math.sqrt(r * r + r - v * v))); G.fillStyle = c; let lx = 1e9, ly = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [d, e] = pts[i], n = Math.max(1, Math.ceil(Math.hypot(d - a, e - b))); for (let k = 0; k <= n; k++) { const X = Math.round(a + (d - a) * k / n), Y = Math.round(b + (e - b) * k / n); if (X === lx && Y === ly) continue; lx = X; ly = Y; if (M && !M(X, Y)) continue; for (let v = -r; v <= r; v++) { const h = hw[v + r]; G.fillRect(X - h, Y + v, h * 2 + 1, 1); } } } };
  function* roads(w, G, dense) {
    litter(w, []);   /* first of all: whatever is painted next lies over it (no tuft of grass in a river, a pond or on a road) */
    for (const p of (w.under || [])) { yield; tint(p[0]); const r = K.P[p[0]](...p.slice(1)); if (r && r.next) yield* r; } tint(null); yield; const M = w.M; const R = (w.roads || []);
    for (const [c, r, dy] of [['rgba(8,8,36,.05)', 7, 3], [O, 6, 0], ['#a29fc4', 5, 0], ['#4b4b74', 4, 0]]) for (const q of R) { yield; brush(c[0] === 'r' ? q.map(([a, b]) => [a - 1, b + dy]) : q, c, r, M); }
    for (const q of R) dense(q, 1).forEach(([X, Y], i) => { if (!M(X, Y)) return; if (i % 13 < 6) px('#ffdf94', X, Y, 1, 1); if (hash(i, 31) > 0.94) px('#5e5e8a', X - 3 + Math.floor(hash(i, 5) * 6), Y - 3 + Math.floor(hash(i, 6) * 6), 2, 1); });
  }
  const TRAIL = { tan: ['#a8763e', '#f0c878', '#ffe9b8'], gravel: ['#7c7088', '#cfc6d2', '#f2ecf0'], sand: ['#a8763e', '#f4d69c', '#fff0cc'], snow: ['#7a8cc4', '#e4ecff', '#ffffff'], brick: ['#b8862a', '#f6c445', '#ffe58a'], metal: ['#5c6488', '#c4cce0', '#f0f4ff'], candy: ['#b04a6a', '#ffd6de', '#ffffff'] };
  function trail(stroke, r, style) { const c = TRAIL[style] || TRAIL.tan; brush(r.map(([a, b]) => [a - 1, b + 3]), 'rgba(8,8,36,.07)', 5); brush(r, O, 5); brush(r, c[0], 4); brush(r.map(([a, b]) => [a, b - 1]), c[1], 3); r.forEach(([a, b], i) => { if (i % 4 === 1) px(c[2], a - 1 + (i % 8 > 4 ? 1 : -1), b - 2, 2, 1); }); }
  /* the string of lights along the way: the wire and the sleeping bulbs are in the picture, live() switches them on as the stops open */
  const BULB = ['#ff6a5c', '#ffd24a', '#62e08a', '#5cc4ff', '#ff8ad0'];
  function wires(w) {
    if (/neon|glass|rainbow/.test(w.path || '')) { bulbs = []; return; }
    bulbs = w.E.filter((e) => !e.style || e.style === 'sea').map((e) => { const pts = []; let s = 0; for (let i = 1; i < e.geo.length; i++) { s += Math.hypot(e.geo[i][0] - e.geo[i - 1][0], e.geo[i][1] - e.geo[i - 1][1]); if (s > 10) { s = 0; pts.push([Math.round(e.geo[i][0]), Math.round(e.geo[i][1])]); } } return { e, pts: pts.slice(1, -1), hide: [e.a, e.b].some((k) => typeof k === 'number' && w.stops[k].hide) }; });
    for (const q of bulbs) { if (q.hide) continue; for (const [a, b] of q.e.geo) if (!w.M(a, b)) px('rgba(5,8,30,.4)', a, b + 3, 3, 2); for (const [a, b] of q.e.geo) px(O, a - 1, b - 1, 3, 3); for (const [a, b] of q.e.geo) px('#3f7a58', a, b, 1, 1); q.pts.forEach(([a, b], i) => { px(O, a - 2, b - 1, 5, 4); px(O, a - 1, b - 2, 3, 6); px(dim(BULB[i % 5], 0.45), a - 1, b - 1, 3, 3); px(dim(BULB[i % 5], 0.1), a, b - 1, 1, 1); }); }
  }

  /* ================= TREES, HOUSES: painted once and stamped ================= */
  const PIC = {}, kept = (key, W, H, ox, oy, f) => PIC[key] || (PIC[key] = (() => { const c = canvas(W, H); c.translate(ox, oy); K.on(c, f); return { c: c.canvas, ox, oy }; })()), put = (p, X, Y) => g().drawImage(p.c, Math.round(X) - p.ox, Math.round(Y) - p.oy);
  const LEAF = { green: ['#2f8a5e', '#48b074', '#8fe0a0'], dark: ['#256e54', '#378f68', '#6cc48c'], gold: ['#b8742e', '#e2a03e', '#ffd88a'], red: ['#a83c40', '#d25e4a', '#ffa678'], pink: ['#b85a90', '#e487b2', '#ffd0e2'], lime: ['#5a9a44', '#84c258', '#c8ec90'], blue: ['#2f7a86', '#4aa2a4', '#96dcd4'] };
  const kindAt = (X, Y) => { const h = hash(X * 7, Y * 3); return WN === 9 ? (h < 0.4 ? 'gold' : h < 0.72 ? 'red' : 'green') : WN === 13 ? (h < 0.42 ? 'pink' : h < 0.75 ? 'green' : 'dark') : h < 0.3 ? 'dark' : h > 0.88 ? 'lime' : 'green'; };
  const leaf = (kind, v) => kept('leaf' + kind + v, 26, 34, 13, 31, () => {
    const C = LEAF[kind]; px(O, -2, -9, 4, 9); px('#7a4e3a', -1, -9, 2, 9); px('#a8744e', 0, -9, 1, 8);
    if (v === 0) { oval(C[0], 0, -16, 9, 9); oval(C[1], 2, -18, 6, 5.5, 0); oval(C[2], 4.5, -20.5, 2, 1.6, 0); } else if (v === 1) { oval(C[0], -4, -13, 6, 6); oval(C[0], 5, -14, 6, 6); oval(C[0], 0, -20, 7, 7); oval(C[0], 0, -15, 7, 5, 0); oval(C[1], 2, -21, 4.5, 4, 0); oval(C[1], 6, -15, 3.5, 3, 0); oval(C[2], 4, -23, 1.6, 1.4, 0); } else { oval(C[0], 0, -17, 7, 11); oval(C[1], 1.5, -19, 4.6, 7.5, 0); oval(C[2], 3.5, -23, 1.4, 2, 0); }
    for (let i = 0; i < 6; i++) px(i % 2 ? C[1] : dim(C[0], 0.22), -6 + hash(i, v + 3) * 11, -22 + hash(i, v + 8) * 13, 2, 1);
  });
  const fir = (v, snow) => kept('fir' + v + (snow ? 's' : ''), 26, 38, 13, 35, () => { const s = v ? 0.86 : 1; px(O, -2, -5, 4, 5); px('#7a4e3a', -1, -5, 2, 5); for (let i = 0; i < 3; i++) { const w = (11 - i * 3) * s, y = -(4 + i * 7) * s; cut(i % 2 ? '#2c7a5c' : v ? '#1f5c50' : '#256a54', [[-w, y], [0, y - 12 * s], [w, y]]); if (snow) { row('#dfeaff', -w * 0.35, w * 0.35, Math.round(y - 8 * s)); row('#dfeaff', -w * 0.2, w * 0.2, Math.round(y - 9 * s)); row('#ffffff', w * 0.1, w * 0.75, Math.round(y - 3 * s)); row('#b8c9f0', -w * 0.6, w * 0.1, Math.round(y - 3 * s)); } else { row('#4fa87a', w * 0.15, w * 0.6, Math.round(y - 3 * s)); row('#4fa87a', w * 0.05, w * 0.35, Math.round(y - 7 * s)); } } });
  const palm = (X, Y, s) => { s = s || 1; for (let i = 0; i < 22 * s; i++) { const x = X + Math.sin(i / 22 / s * 1.4) * 4; px(O, x - 2, Y - i, 5, 1); px(i % 4 ? '#9a6a44' : '#7a4e3a', x - 1, Y - i, 3, 1); } const a = X + 4, b = Y - 22 * s; for (const [p, q] of [[-14, 4], [-11, -7], [0, -11], [11, -8], [15, 3]]) { line(O, [[a, b], [a + p * 0.55 * s, b + q * 0.9 * s - 3], [a + p * s, b + q * s]], 4); line('#2f9a68', [[a, b], [a + p * 0.55 * s, b + q * 0.9 * s - 3], [a + p * s, b + q * s]], 2); seg('#7fe0a0', a + p * 0.3 * s, b + q * 0.5 * s - 2, a + p * 0.55 * s, b + q * 0.9 * s - 4, 1); } px('#9a6a44', a - 2, b, 2, 2); px('#9a6a44', a + 1, b + 1, 2, 2); };
  const WALLS = ['#c2566a', '#c8944e', '#4f8aa8', '#7a6ab8', '#5f9a72', '#c87a5a', '#b0688e'], ROOFS = { '#e8364b': '#b8434e', '#2a5bd7': '#3f5fae', '#44c55a': '#3f8a5c', '#8a5426': '#8a4a52' };
  function home(X, Y, roof, wall) {
    const v = Math.floor(hash(X * 3, Y) * 4), C = wall || WALLS[Math.floor(hash(Y, X * 5) * WALLS.length)], R = ROOFS[roof] || roof || '#a83a4a', snow = GROUNDS === 'snow', top = snow ? '#dfeaff' : R; if (hash(X, Y) > 0.5) SMOKE.push([X + (v === 1 ? 4 : 17), Y - (v === 2 ? 34 : 28)]);
    if (v === 1) { card('#7a4a4a', X + 2, Y - 27, 4, 10); card(C, X + 1, Y - 13, 19, 13); cut(top, [[X - 3, Y - 12], [X + 10.5, Y - 26], [X + 24, Y - 12]]); row(lit(top, 0.4), X + 10, X + 13, Y - 23); seg(lit(top, 0.3), X + 12, Y - 23, X + 21, Y - 14, 1); win(X + 9, Y - 17, 3, 4); win(X + 4, Y - 9, 4, 4); }
    else { const t = v === 2 ? 6 : 0; card('#7a4a4a', X + 15, Y - 26 - t, 4, 9); card(C, X, Y - 13 - t, 21, 13 + t); cut(top, [[X - 4, Y - 12 - t], [X + 1, Y - 22 - t], [X + 20, Y - 22 - t], [X + 25, Y - 12 - t]]); row(lit(top, 0.35), X + 2, X + 20, Y - 21 - t); for (let i = 0; i < 4; i++) row(dim(top, 0.16), X - 1 + (i & 1) * 3, X + 22, Y - 19 - t + i * 2); win(X + 2, Y - 9, 4, 4); win(X + 15, Y - 9, 4, 4); if (t) { win(X + 2, Y - 16, 4, 4); win(X + 9, Y - 16, 4, 4); win(X + 15, Y - 16, 4, 4); } }
    px(O, X + 8, Y - 9, 6, 9); px('#5a3438', X + 9, Y - 8, 4, 8); px('#ffd06a', X + 12, Y - 4, 1, 1); if (hash(X, Y * 3) > 0.5) { oval('#2f8a5e', X - 3, Y - 2, 3.4, 2.6); px('#8fe0a0', X - 3, Y - 4, 2, 1); }
  }
  let SMOKE = [], GROUNDS = 'grass';
  const props = {
    tree(X, Y) { put(leaf(kindAt(X, Y), Math.floor(hash(X, Y) * 3)), X, Y); }, pine(X, Y) { put(fir(hash(X, Y) > 0.5 ? 1 : 0, 0), X, Y); }, snowpine(X, Y) { put(fir(hash(X, Y) > 0.6 ? 1 : 0, 1), X, Y); },
    bush(X, Y) { put(kept('bush', 20, 14, 10, 11, () => { oval('#2f8a5e', -3, -3, 5, 4); oval('#2f8a5e', 4, -4, 5, 5); oval('#48b074', 5, -6, 3, 2.4, 0); oval('#48b074', -2, -4, 2.6, 2, 0); px('#ff9ab8', -4, -4, 2, 1); px('#ff9ab8', 2, -3, 2, 1); px('#8fe0a0', 5, -8, 2, 1); }), X, Y); },
    rockpile(X, Y) { put(kept('rocks', 22, 16, 11, 13, () => { cut('#77769e', [[-9, 0], [-7, -7], [-2, -9], [3, -4], [4, 0]]); cut('#8f8db4', [[-1, 0], [1, -5], [6, -7], [10, -2], [10, 0]]); seg('#b8b6d6', -5, -7, -2, -8, 1); seg('#c4c2e0', 4, -6, 7, -5, 1); }), X, Y); },
    home, tower(X, Y, w, h, c) { tower(X, Y, w, h, dim(c, 0.12), { sx: 5, sy: 6 }); if (hash(X, h) > 0.5) { px(O, X + w / 2 - 1, Y - h - 14, 3, 12); px('#c8d4ff', X + w / 2, Y - h - 13, 1, 11); px('#ff6a5c', X + w / 2, Y - h - 14, 1, 2); } else card(dim(c, 0.2), X + 3, Y - h - 7, Math.max(4, w - 9), 4); },
    m_flowers(X, Y) { for (let k = 0; k < 6; k++) { const a = X - 7 + Math.floor(hash(X + k, Y) * 15), b = Y - 1 + Math.floor(hash(X, Y + k) * 6), c = ['#ff8ab0', '#ffd24a', '#a8d8ff', '#fff4e0'][(k + X) & 3]; px('#1f5a48', a, b - 4, 1, 5); px(c, a - 1, b - 6, 3, 1); px(c, a, b - 7, 1, 3); px('#ffe58a', a, b - 6, 1, 1); } },
    m_palm: palm, m_label(X, Y, s) { K.P.label(X, Y, s); }
  };
  props.kv_flowers = props.m_flowers; for (const k in props) NEW.add(k); NEW.add('label');

  /* ---- more to see where a map is bare; never on a path, a stop, a road or a landmark ---- */
  const NAT = { grass: 1, forest: 1, boreal: 1, fern: 1, wheat: 1, sand: 1, snow: 1, rock: 1, badlands: 1, dirt: 1, mud: 1, gravel: 1, paved: 1, meadow: 1, blossom: 1, pink: 1, purple: 1, orange: 1, teal: 1 };
  /* nothing tall may stand on or in front of the trail, a stop, a road, a railway, a landmark or a name */
  const TALL = /tree|pine|palm|maple|hoodoo|cactus|cycad|sakura|spruce|bale|fern|cherry|choc|home/;
  const walk = (r, st, f) => { for (let i = 1; i < r.length; i++) { const [a, b] = r[i - 1], [c, d] = r[i], n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / st)); for (let k = 0; k <= n; k++) f(a + (c - a) * k / n, b + (d - b) * k / n); } };
  function clear(w) {
    const ways = [], put = (rr) => (a, b) => ways.push([a, b, rr]); w.E.forEach((e) => walk(e.geo, 4, put(5))); (w.roads || []).forEach((r) => walk(r, 5, put(7))); (w.rails || []).forEach((r) => walk(r, 5, put(5))); w.stops.forEach((s) => ways.push([s.at[0], s.at[1], 9]));
    const marks = (w.props || []).concat(w.overProps || []).filter((p) => typeof p[1] === 'number' && !TALL.test(p[0]) && !/flower|litter|bush/.test(p[0])).map((p) => p[0] === 'label' ? [p[1], p[2], String(p[3]).length * 3 + 8] : NEW.has(p[0]) ? [p[1], p[2], 18] : [p[1] + 14, p[2], 18]);
    return (k, X, Y) => { const h = k === 'home', x0 = h ? X - 6 : X - 10, x1 = h ? X + 26 : X + 10; return ways.every(([a, b, r]) => a < x0 - r || a > x1 + r || b < Y - 24 - r || b > Y + r) && marks.every(([a, b, r]) => a + r < x0 || a - r > x1 || b < Y - 26 || b > Y + 4); };
  }
  function* more(w, items, keep) {
    const ok = clear(w); for (let i = items.length - 1; i >= 0; i--) { if (!(i & 15)) yield; if (TALL.test(items[i][0]) && !ok(...items[i])) items.splice(i, 1); }
    SMOKE = w.smokes; GROUNDS = w.ground; wires(w); yield; const list = w.extra || [['kv_flowers', 14], ['bush', 10]], R = Object.keys(ROOFS);
    for (const [si, [k, n, only]] of list.entries()) {
      let done = 0; for (let i = 0; i < n * 14 && done < n; i++) {
        if (!(i & 15)) yield;
        const X = Math.round(hash(i, si * 41 + w.n * 11 + 5) * (w.WW - 40)) + 20, Y = Math.round(hash(i + 555, si * 23 + w.n * 3) * (w.WH - 50)) + 34, z = w.zone(X, Y), wide = k === 'home' ? 25 : 8;
        if (only ? z !== only : !NAT[z] || z === 'snow' || (k !== 'home' && z === 'paved') || ((z === 'sand' || z === 'badlands') && k !== 'rockpile')) continue; if (!w.M(X, Y) || !w.M(X - 8, Y) || !w.M(X + wide, Y) || !w.M(X, Y - 22) || !w.M(X, Y + 5)) continue;
        if (keep.some(([a, b, r]) => (a - X) * (a - X) + (b - Y) * (b - Y) < (r + 4) * (r + 4) || (k === 'home' && (a - X - 20) * (a - X - 20) + (b - Y) * (b - Y) < r * r))) continue;
        if (items.some(([, a, b]) => (a - X) * (a - X) + (b - Y) * (b - Y) * 1.6 < (k === 'home' ? 1300 : 170))) continue;
        if (TALL.test(k) && !ok(k, X, Y)) continue;
        items.push(k === 'home' ? [k, X, Y, R[(X + Y) & 3]] : [k, X, Y]); done++;
      }
    }
  }

  /* ================= THE CUT-OUTS wait on their own sheet, so that their windows can be lit and their shadows laid ================= */
  let sheet = null;
  function canvas(W, H, read) { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d', read ? { willReadFrequently: true } : undefined); }
  function open(w) { sheet = tinted(canvas(w.WW, w.WH, true)); sheet.imageSmoothingEnabled = false; return sheet; }
  function* windows(D, W, H, each) {   /* small patches of glass: two in three are lit */
    const seen = new Uint8Array(W * H), at = (i) => (D[i * 4 + 3] > 200 && GLASS.has(D[i * 4] << 16 | D[i * 4 + 1] << 8 | D[i * 4 + 2]));
    for (let i0 = 0; i0 < W * H; i0++) {
      if (!(i0 & 16383)) yield;
      if (seen[i0] || !D[i0 * 4 + 3] || !at(i0)) continue; const q = [i0], mine = []; seen[i0] = 1; let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
      while (q.length) { const i = q.pop(), x = i % W, y = (i - x) / W; mine.push(i); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < W * H && !seen[j] && at(j)) { seen[j] = 1; q.push(j); } }
      if (mine.length > 130 || mine.length < 2 || x1 - x0 > 30 || y1 - y0 > 14) { for (const i of mine) { D[i * 4] *= 0.62; D[i * 4 + 1] *= 0.7; D[i * 4 + 2] *= 0.92; } continue; }
      const h = hash(x0 + 3, y0 * 3), on = h < 0.7, C = on ? ['#ffe08a', '#ffd06a', '#fff0b8', '#ffc05a'][Math.floor(h * 17) & 3] : '#1c2250'; const v = rgb(C); for (const i of mine) { D[i * 4] = v[0]; D[i * 4 + 1] = v[1]; D[i * 4 + 2] = v[2]; } if (on) each(x0, y0, x1 - x0 + 1, y1 - y0 + 1, mine, C);
    }
  }
  const DISC = {}, disc = (c) => { if (DISC[c]) return DISC[c]; const q = canvas(64, 64), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(' + c + ',1)'); r.addColorStop(0.3, 'rgba(' + c + ',.42)'); r.addColorStop(0.65, 'rgba(' + c + ',.12)'); r.addColorStop(1, 'rgba(' + c + ',0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return (DISC[c] = q.canvas); };
  function* close(w, G) {
    tinting = false; const W = w.WW, H = w.WH, lamp = mood(w)[2], L = canvas(W, H), glow = (c, X, Y, r, a) => { L.globalAlpha = a; L.drawImage(disc(c), X - r, Y - r, r * 2, r * 2); }; L.globalCompositeOperation = 'lighter';
    const I = sheet.getImageData(0, 0, W, H), D = I.data, free = (X, Y) => { for (let y = Y - 19; y <= Y + 2; y += 2) for (let x = X - 4; x <= X + 4; x += 2) if (x < 0 || y < 0 || x >= W || y >= H || D[(y * W + x) * 4 + 3]) return false; return true; }, lamps = [];
    const onRoad = (X, Y) => (w.roads || []).some((r) => K.polyDist(r, X, Y) < 7), stops = w.stops.map((s) => s.at);
    for (const r of (w.nolamps ? [] : w.roads || [])) { let d = 0, side = 1, last = 30; for (let i = 1; i < r.length; i++) { const [a, b] = r[i - 1], [c, e] = r[i], len = Math.hypot(c - a, e - b) || 1; for (let q = 0; q < len; q += 4) { d += 4; if (d - last < 58) continue; const X = Math.round(a + (c - a) * q / len - (e - b) / len * 9 * side), Y = Math.round(b + (e - b) * q / len + (c - a) / len * 9 * side); if (!w.M(X, Y) || !w.M(X, Y + 4) || onRoad(X, Y) || !free(X, Y) || lamps.some((p) => Math.hypot(p[0] - X, p[1] - Y) < 44) || w.E.some((k) => k.geo.some((p, n) => n % 3 === 0 && Math.abs(p[0] - X) < 9 && p[1] > Y - 22 && p[1] < Y + 9)) || stops.some((p) => Math.hypot(p[0] - X, p[1] - Y) < 20)) continue; lamps.push([X, Y]); last = d; side = -side; } } }
    yield; const blink = []; yield* windows(D, W, H, (x, y, a, b, mine, C) => { if (a * b === mine.length && a < 9 && b < 9 && hash(x, y + 7) > 0.55) blink.push([x, y, a, b]); glow(lamp, x + a / 2, y + b / 2, 5 + Math.sqrt(a * b) * 1.4, 0.16); });
    sheet.putImageData(I, 0, 0); w.wins = blink; yield;
    { const p = (c, a, b, u, v) => { sheet.fillStyle = c; sheet.fillRect(a, b, u, v); }; for (const [X, Y] of lamps) { p(O, X - 1, Y - 14, 3, 15); p('#6a72a4', X, Y - 13, 1, 13); p(O, X - 2, Y - 18, 5, 5); p('#fff0b8', X - 1, Y - 17, 3, 3); glow(lamp, X + 0.5, Y - 15, 20, 0.5); glow(lamp, X + 0.5, Y + 1, 24, 0.24); } }
    for (const s of w.stops) { if (s.hide) continue; const b = /CASTLE|FORT/.test(s.name); glow(lamp, s.at[0], s.at[1] - 6, b ? 84 : 56, b ? 0.3 : 0.2); }
    for (const [X, Y, r, a, c] of (w.shine || [])) glow(c || lamp, X, Y, r, a || 0.3);
    /* the moon is up on the right: every cut-out throws a shadow to the left, and has a dark edge all round */
    yield; const dark = canvas(W, H); dark.drawImage(sheet.canvas, 0, 0); dark.globalCompositeOperation = 'source-in'; dark.fillStyle = '#08082a'; dark.fillRect(0, 0, W, H);
    G.save(); G.globalAlpha = 0.075; for (let k = 2; k <= 9; k++) G.drawImage(dark.canvas, -k, Math.round(k * 0.45)); G.restore(); yield; G.save(); G.globalAlpha = 0.6; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) G.drawImage(dark.canvas, a, b); G.restore();
    G.drawImage(sheet.canvas, 0, 0); G.save(); G.globalCompositeOperation = 'lighter'; G.globalAlpha = 0.8; G.drawImage(L.canvas, 0, 0); G.restore(); yield;
    if (window.KV_MAPCHECK) check(w, D, W, H);
    /* bulbs that stand behind something stay dark */
    const hid = ([a, b]) => { const i = (b * W + a) * 4 + 3; return a < 0 || b < 0 || a >= W || b >= H || D[i] > 0; }; for (const q of bulbs || []) q.pts = q.hide ? q.pts : q.pts.map((p) => (hid(p) ? null : p));
    /* the surf runs under whatever stands there: bridges, piers, boats */
    for (const c of surf || []) { yield; const g = c.getContext('2d'); g.globalCompositeOperation = 'destination-out'; g.drawImage(sheet.canvas, 0, 0); g.globalCompositeOperation = 'source-over'; for (const [a, b, c1, d] of w.bridgeBoxes || []) g.clearRect(a, b, c1 - a + 1, d - b + 1); }
    w.kv = { surf, bulbs, W, H }; surf = bulbs = null; sheet = null; w.paper = null; traffic(w);
  }
  function* over(w, c, name) { const old = !NEW.has(name) && !/^m\d*_/.test(name), W = c.width, H = c.height, G = c.getContext('2d'), I = G.getImageData(0, 0, W, H), D = I.data; const t = {}; if (old) for (let i = 0; i < D.length; i += 4) { if (D[i + 3] < 200) continue; const k = D[i] << 16 | D[i + 1] << 8 | D[i + 2], q = t[k] || (t[k] = rgb(tone('#' + k.toString(16).padStart(6, '0')))); D[i] = q[0]; D[i + 1] = q[1]; D[i + 2] = q[2]; } yield* windows(D, W, H, () => {}); G.putImageData(I, 0, 0); }

  /* tools/map-check.cjs: what stands on the trail, on a stop, on a road, on a railway or in the water, and which names run off the map */
  function check(w, D, W, H) {
    const out = [], over = (x, y) => { x = Math.round(x); y = Math.round(y); return x >= 0 && y >= 0 && x < W && y < H && D[(y * W + x) * 4 + 3] > 0; }, box = (x, y) => (w.bridgeBoxes || []).some(([a, b, c, d]) => x >= a - 2 && x <= c + 2 && y >= b - 2 && y <= d + 2);
    const all = (w.props || []).concat(w.overProps || []), who = (x, y) => all.filter((p) => typeof p[1] === 'number' && Math.abs(p[1] + (NEW.has(p[0]) ? 0 : 12) - x) < 60 && p[2] > y - 6 && p[2] - y < 90).sort((a, b) => Math.hypot(a[1] - x, a[2] - y) - Math.hypot(b[1] - x, b[2] - y)).slice(0, 2).map((p) => p[0] === 'label' ? 'label ' + p[3] : p[0] + ' ' + p[1] + ',' + p[2]).join(' | ');
    const run = (kind, r, least) => { let q = []; const end = () => { if (q.length >= least) { const m = q[q.length >> 1]; out.push([kind + ' hidden', Math.round(m[0]), Math.round(m[1]), q.length + ' px', who(m[0], m[1])]); } q = []; }; walk(r, 1, (x, y) => { if (over(x, y) && !box(x, y)) q.push([x, y]); else end(); }); end(); };
    w.E.forEach((e) => { if (![e.a, e.b].some((k) => typeof k === 'number' && w.stops[k].hide)) run('trail', e.geo, 7); }); (w.roads || []).forEach((r) => run('road', r, 9)); (w.rails || []).forEach((r) => run('railway', r, 12));
    w.stops.forEach((s, i) => { let n = 0; for (let y = -4; y <= 4; y++) for (let x = -5; x <= 5; x++) if (over(s.at[0] + x, s.at[1] + y)) n++; if (n > 25 && !s.hide) out.push(['stop hidden', s.at[0], s.at[1], 'stop ' + (i + 1), who(s.at[0], s.at[1])]); if (!w.M(s.at[0], s.at[1]) && !box(s.at[0], s.at[1])) out.push(['stop in the water', s.at[0], s.at[1], 'stop ' + (i + 1), '']); });
    for (const p of all) { if (typeof p[1] !== 'number') continue; const n = p[0], X = p[1], Y = p[2]; if (n === 'label' || n === 'm_label') { const h = K.textW(String(p[3]), 8) / 2 + 7; if (X - h < 0 || X + h > W || Y + 6 < 0 || Y + 22 > H) out.push(['name cut off', X, Y, String(p[3]), '']); continue; } if (/boat|sail|ship|ferry|bridge|span|pond|lake|pier|dock|whale|wave|buoy|water|fall|swim|quay|port|canal|torii|crane/i.test(n)) continue; const c = NEW.has(n) ? 0 : 10; if (!w.M(X + c, Y - 2) && !box(X + c, Y - 2) && w.sea !== 'space') out.push(['in the water', X, Y, n, '']); }
    (window.KV_MAPCHECK[w.key || w.n] = out);
  }

  /* ================= WHAT MOVES ================= */
  const CARS = ['#e8564a', '#ffd24a', '#5cb0f0', '#f4f0ff', '#62c88a', '#f08ac0'];
  function traffic(w) {   /* the cars of the map: each has its road, its lane and its pace */
    const out = []; if (w.nocars) { w.cars = out; return; }
    (w.roads || []).forEach((r, k) => { let L = 0; const s = [0]; for (let i = 1; i < r.length; i++) { L += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); s.push(L); } if (L < 90) return; const n = Math.max(1, Math.min(7, Math.round(L / 190))); for (let i = 0; i < n; i++) out.push({ r, s, L, d0: hash(i, k + 5) * L + i * L / n, v: 0.016 + hash(i, k + 9) * 0.012, dir: (i + k) & 1 ? 1 : -1, c: CARS[(i * 2 + k) % 6], big: hash(i, k) > 0.8 }); }); w.cars = out;
  }
  const spot = (o, d) => { let i = 1; while (i < o.s.length - 1 && o.s[i] < d) i++; const u = (d - o.s[i - 1]) / ((o.s[i] - o.s[i - 1]) || 1), a = o.r[i - 1], b = o.r[i]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, b[0] - a[0], b[1] - a[1]]; };
  function car(X, Y, dx, dy, c, big, G) {
    X = Math.round(X); Y = Math.round(Y); if (Math.abs(dx) >= Math.abs(dy) * 0.8) { const f = dx > 0 ? 1 : -1, l = big ? 13 : 9, x0 = X - (l >> 1); G.fillStyle = 'rgba(255,226,150,.3)'; G.fillRect(f > 0 ? x0 + l : x0 - 7, Y - 3, 7, 3); px(O, x0 - 1, Y - 6, l + 2, 6); px(c, x0, Y - 5, l, 4); px(lit(c, 0.35), x0, Y - 5, l, 1); if (big) { px(O, x0, Y - 9, l, 4); px(lit(c, 0.2), x0 + 1, Y - 8, l - 2, 3); for (let i = 1; i < 4; i++) px('#ffe9a8', x0 + i * 3 - 1, Y - 7, 2, 2); } else { px(O, x0 + 2, Y - 8, 5, 3); px('#a8d8ff', x0 + 3, Y - 7, 3, 2); } px('#1b1a3a', x0 + 1, Y - 1, 2, 2); px('#1b1a3a', x0 + l - 3, Y - 1, 2, 2); px('#fff4c0', f > 0 ? x0 + l - 1 : x0, Y - 4, 1, 1); px('#ff5a4a', f > 0 ? x0 : x0 + l - 1, Y - 4, 1, 1); }
    else { px(O, X - 4, Y - 9, 8, 10); px(c, X - 3, Y - 8, 6, 8); px('#a8d8ff', X - 2, dy > 0 ? Y - 4 : Y - 7, 4, 2); px(lit(c, 0.35), X - 3, Y - 8, 6, 1); px(dy > 0 ? '#fff4c0' : '#ff5a4a', X - 3, Y - 1, 1, 1); px(dy > 0 ? '#fff4c0' : '#ff5a4a', X + 2, Y - 1, 1, 1); }
  }
  const puff = (r, a) => kept('puff' + r + '_' + a, r * 2 + 4, r * 2 + 4, r + 2, r + 2, () => { g().globalAlpha = a / 10; oval('#e6e9ff', 0, 0, r, r, 0); });
  const bulbPic = (n, hot) => kept('bulb' + n + hot, 9, 9, 4, 4, () => { const G = g(), c = BULB[n]; G.globalAlpha = hot ? 0.5 : 0.24; px(c, -3, -2, 7, 5); px(c, -2, -3, 5, 7); G.globalAlpha = 1; px(hot ? lit(c, 0.5) : c, -1, -1, 3, 3); px('#ffffff', 0, -1, 1, 1); });
  const cloud = (v) => kept('cloud' + v, 60, 34, 30, 24, () => { const L = [[[-14, -4, 9, 7], [0, -9, 12, 10], [14, -4, 9, 7]], [[-10, -3, 8, 6], [3, -7, 10, 8], [15, -2, 6, 5]]][v]; for (const [a, b, c, d] of L) oval('#b8c4ec', a, b, c, d); px(O, -22, 1, 44, 3); for (const [a, b, c, d] of L) oval('#b8c4ec', a, b, c, d, 0); px('#b8c4ec', -20, -3, 40, 5); for (const [a, b, c, d] of L) oval('#e6ecff', a + 1, b - 1.5, c - 2, d - 2, 0); px('#8c9cd0', -19, 1, 38, 1); });
  /* called by the engine after the ground and before the stops and Kinan; the canvas is moved so that map pixels are map pixels */
  function live(G, w, t, cx, cy, VW, VH, busy) {
    const k = w.kv; if (!k) return; if (w.tones) [MUL, TONE] = w.tones; const vis = (X, Y, r) => X > cx - r && X < cx + VW + r && Y > cy - r && Y < cy + VH + r; tinting = false;
    if (k.surf) { const f = [0, 1, 2, 1][Math.floor(t / 420) & 3], a = Math.max(0, cx), b = Math.max(0, cy), c = Math.min(k.W, cx + VW) - a, d = Math.min(k.H, cy + VH) - b; if (c > 0 && d > 0) G.drawImage(k.surf[f], a, b, c, d, a, b, c, d); }
    for (const [i, q] of (k.bulbs || []).entries()) { const on = [q.e.a, q.e.b].every((s) => typeof s !== 'number' || w.stops[s].state !== 'locked'); if (!on || q.hide) continue; q.pts.forEach((p, n) => { if (p && vis(p[0], p[1], 5)) put(bulbPic(n % 5, ((t / 140 - n) % 16 + 16) % 16 < 3 ? 1 : 0), p[0], p[1]); }); }
    for (const [x, y, a, b] of w.wins || []) if (vis(x, y, 9)) { const u = (t / 9000 + hash(x, y) * 7) % 1; if (u < 0.22) px('#1c2250', x, y, a, b); }
    for (const o of w.cars || []) { const d = (((o.d0 + o.dir * o.v * t) % o.L) + o.L) % o.L, p = spot(o, d); if (!vis(p[0], p[1], 16) || d < 6 || d > o.L - 6 || !w.M(p[0], p[1]) && !(w.bridgeBoxes || []).some(([a, b, c, e]) => p[0] >= a && p[0] <= c && p[1] >= b && p[1] <= e)) continue; const n = Math.hypot(p[2], p[3]) || 1; car(p[0] - p[3] / n * 2 * o.dir, p[1] + 2 + p[2] / n * 2 * o.dir, p[2] * o.dir, p[3] * o.dir, o.c, o.big, G); }
    for (const [i, [x, y]] of (w.smokes || []).entries()) if (vis(x, y, 30)) for (let q = 0; q < 3; q++) { const a = ((t / 3400) + q / 3 + hash(i, 2)) % 1; put(puff(1 + Math.round(a * 3), Math.max(1, Math.round((1 - a) * 6))), x + Math.sin(a * 5 + i) * 3 - a * 7, y - a * 20); }
  }
  /* clouds with their shadows, birds: over the land, under the names */
  function sky(G, w, t, cx, cy, VW, VH) {
    if (w.nosky || w.sea === 'space') return; tinting = false; const n = w.clouds === undefined ? Math.max(2, Math.round(w.WW / 420)) : w.clouds;
    for (let i = 0; i < n; i++) { const X = ((hash(i, 61) * (w.WW + 160) + t * (0.0035 + hash(i, 62) * 0.003)) % (w.WW + 160)) - 80, Y = 30 + hash(i, 63) * (w.WH - 70); if (X < cx - 60 || X > cx + VW + 60 || Y < cy - 40 || Y > cy + VH + 60) continue; G.fillStyle = 'rgba(8,8,42,.16)'; G.beginPath(); G.ellipse(X - 12, Y + 34, 22, 7, 0, 0, TAU); G.fill(); G.globalAlpha = 0.93; put(cloud(i & 1), X, Y + Math.sin(t / 2100 + i) * 1.5); G.globalAlpha = 1; }
    for (let i = 0; i < 2; i++) { const s = 46000 + i * 17000, u = ((t + i * 23000) % s) / 17000; if (u > 1) continue; const X = -40 + u * (w.WW + 80), Y = w.WH * (0.25 + hash(i, Math.floor((t + i * 23000) / s)) * 0.5) + Math.sin(u * 9) * 14; for (let q = 0; q < 5; q++) { const a = X - Math.abs(q - 2) * 9, b = Y + (q - 2) * 6; if (a < cx - 8 || a > cx + VW + 8) continue; const f = Math.floor(t / 170 + q) & 1; px(O, a - 3, b - (f ? 2 : 0), 3, 2); px(O, a + 1, b - (f ? 2 : 0), 3, 2); px('#eef2ff', a - 2, b - (f ? 1 : -1), 2, 1); px('#eef2ff', a + 1, b - (f ? 1 : -1), 2, 1); px('#eef2ff', a - 1, b, 3, 1); } }
  }
  /* fireflies over the grass, petals: a few slow points of light in front of everything */
  function air(x, w, t, cx, cy, VW, VH) {
    const k = w.air !== undefined ? w.air : w.n === 13 ? 'petal' : w.n === 6 || w.n === 11 || w.n === 7 ? 0 : 'fly'; if (!k) return;
    for (let i = 0; i < 22; i++) {
      if (k === 'petal' || k === 'leaf') { const X = ((hash(i, 3) * w.WW - t * 0.012 * (1 + hash(i, 4)) - cx) % VW + VW) % VW, Y = ((hash(i, 8) * w.WH + t * 0.014 * (1 + hash(i, 9)) - cy) % VH + VH) % VH; x.fillStyle = k === 'leaf' ? ['#ff8a4a', '#ffc85a', '#e85a4a'][i % 3] : i % 3 ? '#ffc6da' : '#ffe6ee'; x.fillRect(X + Math.sin(t / 700 + i) * 5, Y, 2, 1 + (Math.floor(t / 300 + i) & 1)); continue; }
      const X = ((hash(i, 3) * w.WW + Math.sin(t / 2300 + i * 2) * 22 - cx) % VW + VW) % VW, Y = ((hash(i, 8) * w.WH + Math.cos(t / 1900 + i) * 14 - cy) % VH + VH) % VH, a = Math.max(0, Math.sin(t / 900 + i * 2.4)); if (a < 0.05) continue;
      x.fillStyle = 'rgba(255,240,150,' + (a * 0.9).toFixed(2) + ')'; x.fillRect(X, Y, 1, 1); x.fillStyle = 'rgba(255,226,120,' + (a * 0.22).toFixed(2) + ')'; x.fillRect(X - 1, Y - 1, 3, 3);
    }
  }
  /* a name on a cream card */
  function label(X, Y, s) { Y += 7; const w = K.textW(s, 8) + 12, x = Math.round(X - w / 2); px('rgba(5,8,30,.45)', x - 2, Y + 3, w, 13); px(O, x - 1, Y - 1, w + 2, 15); px('#f6ecd2', x, Y, w, 13); px('#ffffff', x, Y, w, 1); px('#cdbd98', x, Y + 12, w, 1); txt(s, x + 6, Y + 3, '#2a2450', 8, 1); }

  /* ---- a pond cut out of the paper (no deep bank: small lakes looked dry): layers of blue, a reed or two ---- */
  function pond(X, Y, a, b, sea) { const S = SEA[sea || 'blue'], wob = (x, y) => Math.sin(x / 5 + y / 3) * 0.05, d = (x, y) => Math.sqrt(((x - X) / a) ** 2 + ((y - Y) / b) ** 2) + wob(x, y); for (let y = Math.floor(Y - b - 5); y <= Y + b + 5; y++) for (let x = Math.floor(X - a - 5); x <= X + a + 5; x++) { const e = d(x, y), up = d(x, y - 5), out = 1 + 1.6 / Math.min(a, b); if (e < 1) px(up >= 1 ? (d(x, y - 1) >= 1 ? O : d(x, y - 3) >= 1 ? '#6c5a4a' : '#4a3c40') : e > 0.86 ? S[0] : e > 0.6 ? S[1] : e > 0.32 ? S[2] : S[3], x, y, 1, 1); else if (e < out) px(O, x, y, 1, 1); else if (e < out + 1.6 / Math.min(a, b)) px('#d8e8c0', x, y, 1, 1); } for (let i = 0; i < a * b / 60; i++) { const x = X - a * 0.7 + hash(i, X) * a * 1.4, y = Y - b * 0.3 + hash(i, Y) * b; if (d(x, y) < 0.8 && d(x + 5, y) < 0.8) px(mix(S[1], '#dff4ff', 0.4), x, y, 5, 1); } }
  /* ---- a railway: gravel, sleepers, two rails ---- */
  const rails = function* (pts) { brush(pts, 'rgba(8,8,36,.07)', 6); yield; brush(pts, O, 5); yield; brush(pts, '#8b84a8', 4); yield; const o = path(pts); for (let d = 2, k = 0; d < o.L; d += 5) { if (!(++k & 63)) yield; const [x, y, a, b] = spot(o, d), n = Math.hypot(a, b) || 1; seg('#5a3f3a', x - b / n * 4, y + a / n * 4, x + b / n * 4, y - a / n * 4, 2); } for (const q of [-2, 2]) { yield; const l = []; for (let d = 0; d <= o.L; d += 4) { const [x, y, a, b] = spot(o, d), n = Math.hypot(a, b) || 1; l.push([x - b / n * q, y + a / n * q]); } line('#2a2b52', l.map(([a, b]) => [a, b + 1]), 1); line('#d8dcf4', l, 1); } }, rail = (pts) => { for (const _ of rails(pts)); };   /* rails: the same in steps, for a long one (map/engine.js, step) */
  const path = (r) => { let L = 0; const s = [0]; for (let i = 1; i < r.length; i++) { L += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); s.push(L); } return { r, s, L }; }, PATHS = new Map(), pathOf = (r) => { let o = PATHS.get(r); if (!o) PATHS.set(r, (o = path(r))); return o; };
  /* the movers every map may use: anim: [['m_boat', ...]] */
  const wave = (t, i) => Math.round(Math.sin(t / 520 + i * 1.9)), MOVE = {
    /* up and down a line of points: there, a rest, and back. f(X, Y, direction, moving) draws it */
    along(t, pts, ms, i, f) { const o = pathOf(pts), T = ms * 2 + 5000, u = (t + (i || 0) * T * 0.37) % T, go = u < ms ? u / ms : u < ms + 2500 ? 1 : u < ms * 2 + 2500 ? 1 - (u - ms - 2500) / ms : 0, e = go * go * (3 - 2 * go), p = spot(o, clamp(e * o.L, 0.01, o.L - 0.01)), back = u > ms && u < ms * 2 + 2500, d = (p[2] < 0) !== back ? -1 : 1; f(p[0], p[1], d, go > 0 && go < 1, e * o.L); },
    m_boat(t, X, Y, i, c) { const y = Y + wave(t, i || 0); px('rgba(214,240,255,.5)', X - 11, y + 2, 22, 1); cut(c || '#d2434e', [[X - 10, y - 4], [X + 11, y - 4], [X + 8, y + 2], [X - 7, y + 2]]); px('#fff4e0', X - 8, y - 4, 17, 1); card('#f4ecd8', X - 5, y - 9, 8, 5); px('#ffe08a', X - 3, y - 7, 2, 2); px('#ffe08a', X + 1, y - 7, 2, 2); px(O, X + 6, y - 14, 1, 10); px('#ffd24a', X + 5, y - 15, 3, 2); },
    m_sail(t, X, Y, i, c) { const y = Y + wave(t, i || 0), x = X + Math.sin(t / 5200 + (i || 0)) * 16; px('rgba(214,240,255,.5)', x - 10, y + 1, 20, 1); cut('#8a5a3c', [[x - 8, y - 3], [x + 9, y - 3], [x + 6, y + 1], [x - 5, y + 1]]); px(O, x, y - 21, 1, 18); cut(c || '#fff4e0', [[x + 1, y - 20], [x + 10, y - 5], [x + 1, y - 5]]); cut(dim(c || '#fff4e0', 0.15), [[x - 1, y - 17], [x - 7, y - 5], [x - 1, y - 5]]); },
    m_ferry(t, pts, ms, i, c) { MOVE.along(t, pts, ms, i, (X, Y, d, mv) => { const y = Y + wave(t, i || 0), q = (a, b, w, h, k) => px(k, d > 0 ? X + a : X - a - w, y + b, w, h); if (mv) { px('rgba(224,244,255,.65)', X - d * 20 - 4, y + 2, 9, 1); px('rgba(224,244,255,.35)', X - d * 31 - 4, y + 4, 9, 1); } cut(c || '#3f6fc0', [[X - 18 * d, y - 6], [X + 20 * d, y - 6], [X + 14 * d, y + 2], [X - 15 * d, y + 2]]); q(-17, -6, 35, 1, '#fff4e0'); card('#f4ecd8', X - 13 * d - (d < 0 ? 24 : 0), y - 12, 24, 6); for (let k = 0; k < 5; k++) q(-11 + k * 4, -10, 2, 2, '#ffe08a'); card('#f4ecd8', X - 6 * d - (d < 0 ? 12 : 0), y - 17, 12, 5); q(-3, -21, 5, 4, O); q(-2, -21, 3, 4, '#e8564a'); }); },
    m_whale(t, X, Y, i) { const u = (t / 9000 + (i || 0) * 0.31) % 1, r = u < 0.5 ? Math.sin(u * 2 * Math.PI) : 0; if (r <= 0.05) { px('rgba(224,244,255,.4)', X - 14, Y + 4, 28, 1); return; } const y = Y + 8 - r * 8, G = g(); G.save(); G.beginPath(); G.rect(X - 34, Y - 44, 70, 49); G.clip(); oval('#3f6fa8', X, y, 18, 9); oval('#5c90c8', X - 3, y - 4, 12, 4, 0); oval('#d8e8ff', X - 7, y + 5, 11, 3, 0); cut('#3f6fa8', [[X + 16, y - 1], [X + 25, y - 10], [X + 28, y - 5], [X + 32, y - 9], [X + 30, y + 1], [X + 18, y + 4]]); px(O, X - 11, y, 2, 2); px('#ffffff', X - 11, y, 1, 1); G.restore(); px('rgba(224,244,255,.8)', X - 20, Y + 4, 40, 1); if (u > 0.12 && u < 0.36) for (let k = 0; k < 9; k++) { const a = ((t / 700) + k / 9) % 1; px('#d6f0ff', X - 5 + (k - 4) * a * 2.2, y - 9 - Math.sin(a * Math.PI) * 15, 1, 2); } },
    m_balloon(t, X, Y, i, c, c2) { const y = Y + Math.sin(t / 1900 + (i || 0) * 2) * 5, x = X + Math.sin(t / 3700 + (i || 0)) * 6; put(kept('ball' + c + c2, 30, 44, 15, 40, () => { px(O, -4, -8, 1, 5); px(O, 3, -8, 1, 5); card('#a8743e', -3, -4, 6, 4); oval((a) => (Math.floor((a + 30) / 4) & 1 ? c : c2 || lit(c, 0.6)), 0, -22, 11, 13); cut(c, [[-6, -12], [6, -12], [3, -8], [-3, -8]]); }), x, y); if ((t / 2300 + (i || 0)) % 1 < 0.16) px('#ffd24a', x - 1, y - 9, 2, 3); },
    m_train(t, pts, ms, n, c, stripe) { MOVE.along(t, pts, ms, 0, (X, Y, d, mv, at) => { const o = pathOf(pts), l = 15; for (let k = n - 1; k >= 0; k--) { const q = clamp(at - (n - 1) * l / 2 + k * l, 0.01, o.L - 0.01), p = spot(o, q), x = Math.round(p[0]), y = Math.round(p[1]), end = k === 0 ? -1 : k === n - 1 ? 1 : 0; px(O, x - 8, y - 10, 16, 11); px(c, x - 7, y - 9, 15, 8); px(lit(c, 0.4), x - 7, y - 9, 15, 1); px(stripe || '#3f6fc0', x - 7, y - 4, 15, 2); for (let e = 0; e < 3; e++) px('#ffe08a', x - 5 + e * 4, y - 7, 3, 2); if (end) { const s = Math.abs(p[2]) < 1 ? 1 : p[2] > 0 ? end : -end; px(O, s > 0 ? x + 8 : x - 10, y - 8, 2, 8); px(c, s > 0 ? x + 8 : x - 9, y - 7, 1, 6); px('#2a2b52', s > 0 ? x + 5 : x - 7, y - 8, 3, 3); if ((end > 0) === (d > 0) && mv) px('#fff4c0', s > 0 ? x + 10 : x - 11, y - 4, 2, 2); } } }); },
    m_steam(t, X, Y, i) { for (let k = 0; k < 4; k++) { const a = ((t / 2600) + k / 4 + (i || 0) * 0.21) % 1; put(puff(2 + Math.round(a * 3), Math.max(1, Math.round((1 - a) * 6))), X + Math.sin(a * 5 + k) * 3, Y - a * 18); } },
    m_flag(t, X, Y, c, c2, h) { h = h || 22; px(O, X - 1, Y - h, 3, h); px('#e8ecff', X, Y - h, 1, h); for (let i = 0; i < 13; i++) { const y = Y - h + 1 + Math.round(Math.sin(t / 190 - i * 0.6) * (i / 13) * 2); px(O, X + 2 + i, y - 1, 1, 10); px(i < 6 || !c2 ? c : c2, X + 2 + i, y, 1, 8); } },
    m_fish(t, X, Y, i) { const u = (t / 5200 + (i || 0) * 0.37) % 1; if (u > 0.2) return; const a = u / 0.2, x = X - 12 + a * 24, y = Y - Math.sin(a * Math.PI) * 13; px(O, x - 4, y - 2, 8, 5); px('#a8d8ff', x - 3, y - 1, 6, 3); px('#ff8a5c', x - 3, y, 6, 1); px(O, a < 0.5 ? x + 1 : x + 2, y - 1, 1, 1); if (a > 0.85 || a < 0.12) px('#eaf8ff', X + (a > 0.5 ? 9 : -14), Y + 1, 6, 1); }
  };
  for (const k in MOVE) if (k !== 'along') K.A[k] = MOVE[k];
  const compass = (X, Y) => { oval('#20306c', X, Y, 24, 24); oval('#2c4488', X, Y, 19, 19, 0); for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) cut('#5c78c4', [[X, Y], [X + a * 11, Y + b * 5], [X + a * 13, Y + b * 13], [X + a * 5, Y + b * 11]], 0); for (const [a, b, c] of [[0, -1, '#ff6a5c'], [1, 0, '#ffd98a'], [0, 1, '#ffd98a'], [-1, 0, '#ffd98a']]) { cut(c, [[X, Y], [X + b * 5 + a * 5, Y + a * 5 + b * 5], [X + a * 21, Y + b * 21]]); cut(dim(c, 0.3), [[X, Y], [X - b * 5 + a * 5, Y - a * 5 + b * 5], [X + a * 21, Y + b * 21]]); } oval('#fff4e0', X, Y, 2.4, 2.4); word('N', X + 0.5, Y - 36, '#fff4e0', 8); };
  /* a big bridge between two islands: towers, cables, a deck */
  const span = (x0, y0, x1, y1, c) => { const n = Math.hypot(x1 - x0, y1 - y0);
    if (Math.abs(y1 - y0) > Math.abs(x1 - x0)) {   /* seen along its length: the deck, two gates over it, a cable on each side */
      const at = (y) => x0 + (x1 - x0) * (y - y0) / (y1 - y0); for (let y = y0; y <= y1; y++) { const x = Math.round(at(y)); px(O, x - 6, y, 13, 1); px('#8d95bc', x - 5, y, 11, 1); px('#c8cfee', x - 5, y, 1, 1); px('#c8cfee', x + 5, y, 1, 1); if ((y - y0) % 8 < 4) px('#ffdf94', x, y, 1, 1); }
      const T = n > 40 ? [0.3, 0.86] : [0.62]; for (const s of [-1, 1]) { let a = [x0 + s * 7, y0]; for (const q of T) { const y = y0 + (y1 - y0) * q, b = [at(y) + s * 8, y - 24]; for (const [k, d] of [[O, 1], [lit(c, 0.3), 0]]) line(k, [0, 0.33, 0.66, 1].map((u) => [a[0] + (b[0] - a[0]) * u + d, a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * 6]), 1); a = b; } line(lit(c, 0.3), [a, [x1 + s * 7, y1]], 1); }
      for (const q of T) { const y = Math.round(y0 + (y1 - y0) * q), x = Math.round(at(y)); for (const s of [-10, 7]) { px(O, x + s, y - 27, 4, 30); px(c, x + s + 1, y - 26, 2, 28); } for (const d of [-25, -13]) { px(O, x - 8, y + d, 17, 4); px(c, x - 8, y + d + 1, 17, 2); } px('#ff6a5c', x - 9, y - 28, 1, 1); px('#ff6a5c', x + 8, y - 28, 1, 1); } return;
    }
    const u = (q) => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q], p = [0.24, 0.76]; line(O, [[x0, y0], [x1, y1]], 6); line('#8d95bc', [[x0, y0], [x1, y1]], 4); line('#c8cfee', [[x0, y0 - 1], [x1, y1 - 1]], 1); for (const q of p) { const [a, b] = u(q); px(O, a - 3, b - 27, 7, 32); px(c, a - 2, b - 26, 5, 30); px(lit(c, 0.35), a + 2, b - 26, 1, 30); px('#ff6a5c', a, b - 29, 1, 2); } const cab = []; for (let i = 0; i <= 40; i++) { const q = i / 40, h = q < p[0] ? (q / p[0]) * 25 : q > p[1] ? ((1 - q) / (1 - p[1])) * 25 : 4 + 21 * Math.abs((q - 0.5) / (p[1] - 0.5)) ** 2, [a, b] = u(q); cab.push([a, b - h]); if (i % 2 && n > 60) seg('#8d95bc', a, b - h, a, b - 2, 1); } line(O, cab.map(([a, b]) => [a, b + 1]), 2); line(lit(c, 0.3), cab, 1); };

  /* ================= DRESSING A WORLD ================= */
  const DEFS = {}, def = (n, f) => { DEFS[n] = f; };
  /* a coast from polygons: round corners, then a little ragged. amp: how ragged */
  function coast(polys, W, H, amp) {
    const c = canvas(W, H, true); c.fillStyle = '#fff'; polys.forEach((p, k) => {
      const n = p.length, q = []; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], d = p[(i + 1) % n], e = p[(i + 2) % n], L = Math.max(2, Math.ceil(Math.hypot(d[0] - b[0], d[1] - b[1]) / 5)); for (let s = 0; s < L; s++) { const t = s / L, f = (v) => 0.5 * (2 * b[v] + (d[v] - a[v]) * t + (2 * a[v] - 5 * b[v] + 4 * d[v] - e[v]) * t * t + (-a[v] + 3 * b[v] - 3 * d[v] + e[v]) * t * t * t); q.push([f(0), f(1)]); } }
      c.beginPath(); q.forEach(([a, b], i) => { const z = (amp === undefined ? 7 : amp), x = a + (nz(a + k * 90, b, 17) - 0.5) * z * 2, y = b + (nz(a, b + 400 + k * 50, 17) - 0.5) * z * 2; if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.closePath(); c.fill();
    });
    const D = c.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H); for (let i = 0; i < m.length; i++) m[i] = D[i * 4 + 3] > 127 ? 1 : 0; return (x, y) => x >= 0 && y >= 0 && x < W && y < H && m[y * W + x] === 1;
  }
  function dress(w, key) {
    w.key = key; if (w.was) return; const f = DEFS[key], d = Object.assign({ night: undefined, lights: undefined }, /^x/.test(key) ? { shine: (w.glow || []).map(([x, y, r, c]) => [x, y, r * 1.2, 0.5, c]) } : {}, typeof f === 'function' ? f(w, K, KIT) : f), was = (w.was = { $: {} });
    for (const k in d) { if (k === 'stops') continue; was.$[k] = [k in w, w[k]]; w[k] = d[k]; }
    if (d.stops) { was.stops = w.stops.map((s) => [s.at, s.via, s.way]); d.stops.forEach((q, i) => { if (!q || !w.stops[i]) return; w.stops[i].at = q[0]; w.stops[i].via = q[1] || undefined; }); }
    w.J = w.J ? Object.assign({}, w.J) : undefined;
  }
  function off(w) {
    w.kv = null; w.cars = w.wins = w.smokes = null; if (!w.was) return; const q = w.was; w.was = null; for (const k in q.$) if (q.$[k][0]) w[k] = q.$[k][1]; else delete w[k]; if (q.stops) q.stops.forEach((s, i) => { w.stops[i].at = s[0]; if (s[1]) w.stops[i].via = s[1]; else delete w.stops[i].via; });
  }
  let stampN = 0;   /* a painted map is a big picture: only the last three stay in memory */
  function few(all, w, stay) { w.seenAt = ++stampN; const s = new Set(stay || []), on = all.filter((q) => q.base && q.lk).sort((a, b) => s.has(b) - s.has(a) || b.seenAt - a.seenAt); for (const q of on.slice(Math.max(3, s.size))) { q.base = null; q.kv = null; q.overs = null; } }
  /* the wood where two worlds meet (map/engine.js, seamWood) */
  const wood = (snow) => { const one = (p) => p.c, low = canvas(19, 25); low.imageSmoothingEnabled = false; low.drawImage(leaf('green', 0).c, 0, 0, 26, 34, 0, 0, 19, 25); return { tall: snow ? [one(fir(0, 1)), one(fir(1, 1))] : [one(leaf('dark', 0)), one(leaf('green', 1)), one(fir(0, 0)), one(leaf('dark', 2)), one(fir(1, 0))], low: [snow ? one(fir(1, 1)) : low.canvas] }; };
  /* a changed copy of a world's own list: [name, x, y] takes that one out, [name, x, y, [x2, y2]] moves it, [name, x, y, {any: 'thing', put: [...]}] puts another in its place */
  const edit = (list, changes, more) => { const out = (list || []).map((p) => p.slice()); for (const [n, x, y, to] of changes || []) { const i = out.findIndex((p) => p[0] === n && p[1] === x && p[2] === y); if (i < 0) { console.warn('[map] edit: no ' + n + ' at ' + x + ',' + y); continue; } if (!to) out.splice(i, 1); else if (Array.isArray(to)) { out[i][1] = to[0]; out[i][2] = to[1]; } else out.splice(i, 1, ...(to.put || [])); } return out.concat(more || []); };
  const KIT = { edit, O, px, hash, nz, rgb, mix, lit, dim, row, seg, line, cut, oval, card, word, win, tower, mount, brush, palm, home, leaf, fir, kept, put, coast, LAND, SEA, cloud, puff, pond, rail, rails, compass, span, bulb: BULB, along: MOVE.along, pathOf, spot, wave, g, tint, prop(name, f) { K.P[name] = f; NEW.add(name); }, move(name, f) { K.A[name] = f; NEWA.add(name); } }, NEWA = new Set();
  /* the engine tells which mover comes next: the old ones are toned, the new ones are not */
  const mover = (name) => { tinting = name !== null && !NEWA.has(name) && !/^m\d*_/.test(name); };
  window.KV_MAPS = { swap, props, ground, roads, trail, more, open, close, over, air, off, few, wood, live, sky, label, dress, def, tint, tinted, mover, KIT, defs: DEFS };
})();
