/* THE WORLD MAPS OF WORLDS 1 TO 15 IN THE NEW LOOK (2026-12-25): the same maps, stops and trails, painted like the Christmas maps: evening
   light, lit windows, street lamps, soft ground, deep water, rounder trees. Fetched only when the player picked NEW LOOK (index.html lookMaps);
   map/engine.js asks this file for each part (build0, "lk") and stays the original without it. Nothing here changes where Kinan can walk. */
(function () {
  'use strict';
  const K = window.KINAN; if (!K || !K.look) return;
  const { px, box, shadow, hash, GROUND, RIM, LINE, CLIFFS, WATER } = K, O = '#1b1220';
  const TAU = Math.PI * 2, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const RGB = {}, rgb = (c) => RGB[c] || (RGB[c] = c[0] === '#' ? [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)] : [0, 0, 0]);
  const hex = (v) => '#' + v.map((n) => Math.round(clamp(n, 0, 255)).toString(16).padStart(2, '0')).join('');
  const MIX = {}, mix = (a, b, t) => { const k = a + b + t; if (MIX[k]) return MIX[k]; const p = rgb(a), q = rgb(b); return (MIX[k] = hex([0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * t))); };
  /* smooth hills of numbers 0..1, "s" pixels wide */
  function nz(x, y, s) {
    x /= s; y /= s; const a = Math.floor(x), b = Math.floor(y); let u = x - a, v = y - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    const p = hash(a, b), q = hash(a + 1, b), r = hash(a, b + 1), t = hash(a + 1, b + 1);
    return p + (q - p) * u + (r - p) * v + (p - q - r + t) * u * v;
  }

  /* the same hills for a whole map: worked out every fourth pixel, straight in between (five times faster) */
  function hills(W, H, f) {
    const w = (W >> 2) + 2, h = (H >> 2) + 2, G = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) G[y * w + x] = f(x * 4, y * 4);
    return (X, Y) => { const i = (Y >> 2) * w + (X >> 2), u = (X & 3) / 4, v = (Y & 3) / 4, a = G[i], b = G[i + 1], c = G[i + w], d = G[i + w + 1]; return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  }

  /* ---- the hour of the day in each world: the light over the map, the colour of its lamps ---- */
  const WARM = '255,196,110', MOOD = {
    1: ['#b9aee2', WARM], 2: ['#dcbfb4', WARM], 3: ['#a3add8', '255,184,96'], 4: ['#a9a8e0', WARM], 5: ['#dfae9c', '255,190,110'], 6: ['#e2b09c', '255,176,96'],
    6.5: ['#cdb4c8', WARM], 7: ['#a2b6d8', '255,206,140'], 8: ['#b4a6dc', WARM], 9: ['#dcb8a4', '255,190,104'], 9.5: ['#b8aedc', WARM], 10: ['#a0a6de', '255,200,130'],
    11: ['#d2c4ff', '120,240,255'], 12: ['#e4bf9c', '255,190,96'], 13: ['#d2accc', '255,170,130'], 14: ['#c4a6d4', '255,186,90'], 15: ['#aeb0e4', '255,212,130']
  };

  /* ---- ground: every kind of land in a few calm tones with clean edges, like the snow drifts of the Christmas maps ---- */
  const NAT = { grass: 1, forest: 1, boreal: 1, fern: 1, wheat: 1, sand: 1, snow: 1, rock: 1, badlands: 1, dirt: 1, mud: 1, gravel: 1, paved: 1 };
  const RAMP = {
    grass: ['#4b9551', '#57a556', '#66b35b', '#79c264'], forest: ['#2a6640', '#317445', '#3a834a', '#489352'], boreal: ['#346f45', '#3e7e4a', '#4b8d50', '#5c9d58'], fern: ['#28704a', '#30804e', '#3a9054', '#4aa25c'],
    wheat: ['#c8953f', '#d8aa4a', '#e6bf5a', '#f2d272'], sand: ['#d9b274', '#e4c184', '#eed096', '#f6deac'], snow: ['#c5d3ee', '#d8e3f6', '#e9f0fc', '#ffffff'],
    rock: ['#77768a', '#878699', '#9896a6', '#aca9b6'], dirt: ['#a87444', '#b98350', '#c9945e', '#d6a56e'], mud: ['#6a4833', '#79543a', '#886042', '#966e4c'], gravel: ['#a39b8e', '#b0a899', '#bdb5a5', '#cac2b2'],
    paved: ['#b9b0ac', '#c4bbb4', '#cfc6bd', '#dad2c8'], badlands: ['#b4643f', '#c9784c', '#da905e', '#eab07c']
  };
  const lv = (n) => (n < 0.3 ? 0 : n < 0.52 ? 1 : n < 0.74 ? 2 : 3);
  /* a tuft of grass or a flower in some of the 9 x 7 squares: 1 light, -1 dark, 2.. a flower */
  function tuft(X, Y, some) {
    const cx = Math.floor(X / 9), cy = Math.floor(Y / 7), h = hash(cx * 3 + 1, cy * 5 + 2); if (h > some) return 0;
    const u = X - cx * 9 - 1 - Math.floor(hash(cx, cy + 9) * 4), v = Y - cy * 7 - 1 - Math.floor(hash(cx + 7, cy) * 3); if (u < 0 || v < 0 || u > 4 || v > 2) return 0;
    if (h < some * 0.07) return u < 2 && v < 2 ? 2 + Math.floor(hash(cy, cx) * 4) : 0;
    return v === 2 ? (u > 0 && u < 4 ? -1 : 0) : v === 1 ? (u === 0 || u === 2 || u === 4 ? 1 : 0) : (u === 0 || u === 4 ? 1 : 0);
  }
  const PETAL = ['#fff4c8', '#ffb0c8', '#ffd95e', '#c8b4ff'];
  function land(z, X, Y, n) {
    const R = RAMP[z]; if (!R) return null; let i = lv(n);
    if (z === 'grass' || z === 'forest' || z === 'boreal' || z === 'fern') { const t = tuft(X, Y, z === 'grass' ? 0.3 : 0.42); if (t >= 2) return z === 'grass' ? PETAL[t - 2] : R[3]; if (t > 0) return R[Math.min(3, i + 1)]; if (t < 0) return R[Math.max(0, i - 1)]; return R[i]; }
    if (z === 'wheat') { const q = (Y + Math.sin(X / 40) * 5 + 600) % 5; return q < 1 ? R[Math.max(0, i - 1)] : q < 2 && hash(X >> 1, Y) > 0.5 ? R[Math.min(3, i + 1)] : R[i]; }
    if (z === 'sand' || z === 'snow') { const q = (Y + Math.sin(X / 19) * 3 + n * 22 + 600) % 11; return q < 1 ? R[Math.max(0, i - 1)] : q < 2 ? R[Math.min(3, i + 1)] : R[i]; }
    if (z === 'badlands') { const q = (Y + Math.sin(X / 34) * 7 + n * 30 + 600) / 6, k = Math.floor(q), f = q - k; return f < 0.17 ? '#94492f' : R[[1, 2, 3, 1, 0, 2][k % 6]]; }
    if (z === 'paved') { const row = Math.floor(Y / 8), sx = X + (row & 1) * 6, a = sx % 12 === 0 || Y % 8 === 0; return a ? '#a59c9c' : R[clamp(i + (hash(Math.floor(sx / 12), row) > 0.72 ? 1 : 0) - (hash(row, Math.floor(sx / 12)) > 0.8 ? 1 : 0), 0, 3)]; }
    if (z === 'rock') return (X + Y * 2 + Math.floor(n * 40)) % 29 < 1 ? R[0] : R[i];
    return hash(X >> 1, Y >> 1) > 0.93 ? R[Math.max(0, i - 1)] : R[i];
  }
  function far(m, W, H, to) {   /* how many pixels (x 3) to the nearest place where the mask is "to" */
    const d = new Uint16Array(W * H), big = 900; for (let i = 0; i < d.length; i++) d[i] = m[i] === to ? 0 : big;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; let v = d[i]; if (!v) continue; if (x) v = Math.min(v, d[i - 1] + 3); if (y) { v = Math.min(v, d[i - W] + 3); if (x) v = Math.min(v, d[i - W - 1] + 4); if (x < W - 1) v = Math.min(v, d[i - W + 1] + 4); } d[i] = v; }
    for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const i = y * W + x; let v = d[i]; if (!v) continue; if (x < W - 1) v = Math.min(v, d[i + 1] + 3); if (y < H - 1) { v = Math.min(v, d[i + W] + 3); if (x) v = Math.min(v, d[i + W - 1] + 4); if (x < W - 1) v = Math.min(v, d[i + W + 1] + 4); } d[i] = v; }
    return d;
  }
  function ground(w, D, CLIFF) {
    paths = [];
    const W = w.WW, H = w.WH, M = w.M, m = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) m[y * W + x] = M(x, y) ? 1 : 0;
    const shore = far(m, W, H, 1), wa = WATER[w.water] || WATER.blue, void0 = w.water === 'void' || w.water === 'space', cl = CLIFFS[w.cliff], at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 1 : m[y * W + x]);
    const deep = mix(wa.a, '#101c4c', 0.42), mid = mix(wa.a, '#101c4c', 0.14), light = mix(wa.a, '#8fe6ff', 0.26), pale = mix(wa.a, '#d8fbff', 0.6);
    const flat = w.ground, put = (o, c, k) => { const v = rgb(c); D[o] = v[0] * k; D[o + 1] = v[1] * k; D[o + 2] = v[2] * k; D[o + 3] = 255; };
    const names = [], idx = {}, Z = new Uint8Array(W * H); for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { const i = Y * W + X; if (!m[i]) continue; const z = w.zone(X, Y); if (idx[z] === undefined) { idx[z] = names.length; names.push(z); } Z[i] = idx[z]; }
    const N = hills(W, H, (X, Y) => nz(X, Y, 64) * 0.62 + nz(X + 400, Y + 90, 21) * 0.38), JX = hills(W, H, (X, Y) => (nz(X, Y + 300, 19) - 0.5) * 30), JY = hills(W, H, (X, Y) => (nz(X + 700, Y, 19) - 0.5) * 30), WV = hills(W, H, (X, Y) => nz(X, Y, 26) * 9);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const i = Y * W + X, o = i * 4;
      if (m[i]) {
        let z = names[Z[i]]; const n = N(X, Y);
        if (NAT[z]) { const j = clamp(Math.round(Y + JY(X, Y)), 0, H - 1) * W + clamp(Math.round(X + JX(X, Y)), 0, W - 1); if (m[j] && NAT[names[Z[j]]]) z = names[Z[j]]; }   /* no ruler-straight borders between fields and woods */
        if (!at(X - 1, Y) || !at(X + 1, Y) || !at(X, Y - 1) || !at(X, Y + 1)) { put(o, mix(LINE[z] || LINE[flat], '#1a1430', 0.35), 1); continue; }
        if (!at(X, Y - 2) || !at(X - 2, Y) || !at(X + 2, Y)) { put(o, RAMP[z] ? mix(RAMP[z][3], '#ffffff', 0.32) : RIM[z], 1); continue; }
        const c = land(z, X, Y, n); if (c) put(o, c, 1); else put(o, GROUND[z](X, Y), 0.93 + lv(n) * 0.03);
        continue;
      }
      let d = 0; for (let k = 1; k <= CLIFF; k++) if (at(X, Y - k)) { d = k; break; }
      if (d) {   /* the bank: grass hangs over the edge, then layers of earth, darker on the way down */
        const hang = 1 + Math.floor(hash(X >> 1, 7) * 3), b = d <= 2 ? 0 : d <= 4 ? 1 : d <= 7 ? 2 : d <= 10 ? 3 : 4; let c = cl[b];
        if (w.cliff === 'brick') { c = cl[Math.floor(d / 3) % 4]; if (X % 8 === 0) c = O; } else if (d <= hang && RAMP[w.ground]) c = RAMP[w.ground][1];
        put(o, c, w.cliff === 'brick' ? 1 : hash(X >> 2, (d >> 1) + 40) > 0.72 ? 1.1 : hash(X >> 1, d >> 1) > 0.86 ? 0.84 : 1); continue;
      }
      if (void0) {   /* space: slow clouds of violet, stars in two sizes */
        const q = nz(X, Y, 90) * 0.6 + nz(X + 90, Y + 40, 33) * 0.4, s = hash(X >> 1, Y >> 1); put(o, s > 0.9985 ? '#ffffff' : hash(X, Y) > 0.9972 ? '#9a8cff' : q > 0.66 ? '#2a1258' : q > 0.55 ? '#1d0d42' : q > 0.42 ? '#140930' : '#0d0620', 1); continue;
      }
      const s = shore[i] / 3, r = s + Math.sin((X + Y * 0.6) / 11) * 1.4 + WV(X, Y); let c;
      if (at(X, Y - CLIFF - 1) || at(X, Y - CLIFF - 2) || at(X, Y - CLIFF - 3)) c = mix(wa.edge, '#0e1a44', 0.3);
      else if (s <= 2 && nz(X + 50, Y, 7) > 0.34) c = '#e6f8ff'; else if (s > 4 && s < 6 && nz(X, Y + 80, 9) > 0.62) c = pale;
      else c = r < 9 ? light : r < 17 ? wa.a : r < 30 ? mid : deep;
      if (s > 6 && Y % 9 === 0) { const q = hash(Math.floor((X + Y * 5) / 26), Y); if (q > 0.7 && (X + Y * 5) % 26 < 5 + q * 8) c = mix(c, '#c8f0ff', 0.3); }
      put(o, c, 1);
    }
  }

  /* ---- roads with kerbs, and the trail: a golden path of flat stones ---- */
  function roads(w, g, dense) {
    for (const r of (w.roads || [])) {
      const p = dense(r, 1), M = w.M;
      for (const [c, a, b] of [['#3a3a52', 6, 13], ['#a9a7b4', 5, 11], ['#55586c', 4, 9]]) for (const [X, Y] of p) if (M(X, Y)) px(c, X - a, Y - a, b, b);
      p.forEach(([X, Y], i) => { if (!M(X, Y)) return; if (i % 14 < 7) px('#ffe6a0', X, Y, 1, 1); if (hash(i, 31) > 0.93) px('#63667a', X - 3 + Math.floor(hash(i, 5) * 6), Y - 3 + Math.floor(hash(i, 6) * 6), 2, 1); });
    }
  }
  const TRAIL = { tan: ['#6a4022', '#f0b850', '#ffe08c', '#fff8d4'], gravel: ['#4a3a30', '#c0b49c', '#e0d4bc', '#fff6e0'], sand: ['#7a4e26', '#f2cc8a', '#ffe8b4', '#fffae0'], snow: ['#5c648c', '#d4def2', '#eef4ff', '#ffffff'], brick: [O, '#e0a83a', '#f6c445', '#ffe58a'], metal: ['#2b2f45', '#b0b8c8', '#d4dae6', '#ffffff'], candy: ['#7d1f33', '#ffffff', '#ffd6de', '#e8364b'] };
  let paths = [];   /* the pieces of trail really drawn (none over water): they shine a little */
  function trail(stroke, r, style) {
    paths.push(r);
    const c = TRAIL[style] || TRAIL.tan;
    stroke(r.map(([a, b]) => [a + 1, b + 2]), 'rgba(16,10,36,.3)', 11); stroke(r, c[0], 10); stroke(r, c[1], 8); stroke(r.map(([a, b]) => [a - 0.5, b - 0.8]), c[2], 5); stroke(r, c[0] + '66', 8, [0.8, 8]); stroke(r.map(([a, b]) => [a - 0.5, b - 1.2]), c[3], 1.6, [4, 9]);
  }

  /* ---- trees and houses, painted once and stamped ---- */
  const PIC = {};
  function pic(key, W, H, f) { if (PIC[key]) return PIC[key]; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), I = g.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = f(x, y); if (!q) continue; const v = rgb(q), o = (y * W + x) * 4; I.data[o] = v[0]; I.data[o + 1] = v[1]; I.data[o + 2] = v[2]; I.data[o + 3] = 255; } g.putImageData(I, 0, 0); return (PIC[key] = c); }
  const LEAF = { green: ['#173c33', '#2a6b45', '#3d8a4c', '#5cab57', '#8ccc66'], dark: ['#12302e', '#205540', '#2e7048', '#418a50', '#68a95c'], gold: ['#4e2a24', '#a45a2c', '#cc7c30', '#e8a23e', '#ffd070'], red: ['#4a1a2a', '#94303a', '#bc4440', '#dc6848', '#f8a068'], pink: ['#5a2c4c', '#b45c8c', '#d880a8', '#f0a8c4', '#ffd6e2'] };
  const BLOB = [[[9, 8, 7], [5, 12, 5], [14, 12, 5], [9, 13, 6]], [[8, 6, 5], [6, 11, 6], [13, 10, 6], [10, 14, 5]], [[10, 7, 6], [5, 10, 4], [15, 11, 4], [10, 13, 7]]];
  function crown(kind, v) {
    const R = LEAF[kind], B = BLOB[v], in1 = (x, y) => { let t = -1; for (let k = 0; k < B.length; k++) { const [a, b, r] = B[k]; if ((x - a) * (x - a) + (y - b) * (y - b) <= r * r + 1) t = k; } return t; };
    return pic('tree' + kind + v, 21, 24, (x, y) => {
      const k = in1(x, y); if (k < 0) return y >= 17 && y < 23 && x >= 9 && x <= 11 ? (x === 9 ? '#7a5236' : x === 11 ? '#3e2620' : '#5e3c2a') : in1(x - 1, y) >= 0 || in1(x + 1, y) >= 0 || in1(x, y - 1) >= 0 || in1(x, y + 1) >= 0 ? R[0] : null;
      const [a, b, r] = B[k], s = (-(x - a) * 0.6 - (y - b) * 0.8) / r + (hash(x + v * 9, y) - 0.5) * 0.5; return s > 0.62 ? R[4] : s > 0.16 ? R[3] : s > -0.42 ? R[2] : R[1];
    });
  }
  function fir(v, snow) {
    const R = snow ? ['#14283c', '#285a54', '#38705c', '#e6f0ff', '#ffffff'] : v ? ['#12302e', '#1d5240', '#2b6b48', '#3d8450', '#66a55e'] : ['#153830', '#235f42', '#327a4a', '#4a9554', '#78b868'];
    const w = (y) => (y < 2 ? 0 : ((y - 2) % 6) * 0.95 + 1 + Math.floor((y - 2) / 6) * 1.35), inn = (x, y) => y >= 1 && y < 23 && Math.abs(x - 9) <= w(y);
    return pic('fir' + v + snow, 19, 27, (x, y) => { if (!inn(x, y)) return y >= 23 && y < 26 && x >= 8 && x <= 10 ? '#4a2e28' : inn(x - 1, y) || inn(x + 1, y) || inn(x, y + 1) || inn(x, y - 1) ? R[0] : null; const tier = (y - 2) % 6, side = (x - 9) / (w(y) + 0.1); return tier === 5 ? R[1] : side < -0.35 && tier > 1 ? R[4] : side < 0.2 ? R[3] : side < 0.65 ? R[2] : R[1]; });
  }
  const stamp = (c, X, Y) => K.g().drawImage(c, Math.round(X), Math.round(Y));
  const ROOF = { '#e8364b': ['#c4505a', '#a03848', '#e27a78'], '#2a5bd7': ['#4d6fb4', '#385594', '#7c9cd8'], '#44c55a': ['#4d9066', '#38724e', '#78b88a'], '#8a5426': ['#94664a', '#744c3a', '#bc8c68'] }, WALL = ['#f4e4c8', '#e8d2b4', '#dcdfec', '#f2d2bc', '#f8f0e0'];
  function home(X, Y, roof) {
    const v = Math.floor(hash(X * 3, Y) * 3), R = ROOF[roof] || ROOF['#e8364b'], C = WALL[Math.floor(hash(Y, X * 5) * 5)], D = mix(C, '#5a3c5c', 0.28); shadow(X + 10, Y + 1, 14, 3);
    const win = (a, b) => { box('#7ec8ff', a, b, 4, 4); }, door = (a, b) => { box('#7a4a30', a, b - 7, 4, 7); px('#ffd98a', a + 3, b - 4, 1, 1); };
    if (v === 1) {   /* the gable to the street */
      box(C, X + 1, Y - 12, 18, 12); px(D, X + 15, Y - 12, 4, 12); for (let r = 0; r < 11; r++) { const h = 1 + r; px(O, X + 10 - h - 2, Y - 23 + r, h * 2 + 4, 1); } px(O, X + 9, Y - 24, 2, 1); for (let r = 0; r < 10; r++) { const h = r; px(C, X + 10 - h, Y - 21 + r, h * 2, 1); px(R[2], X + 10 - h - 2, Y - 22 + r, 2, 1); px(R[0], X + 10 + h, Y - 22 + r, 2, 1); }
      win(X + 8, Y - 16); win(X + 3, Y - 9); door(X + 11, Y);
    } else {
      const tall = v === 2 ? 5 : 0; box(C, X, Y - 12 - tall, 20, 12 + tall); px(D, X + 16, Y - 12 - tall, 4, 12 + tall); if (hash(X, 3) > 0.4) { box('#8a5c50', X + 14, Y - 27 - tall, 4, 8); px('#b47c68', X + 14, Y - 27 - tall, 4, 1); }
      for (let r = 0; r < 8; r++) { const e = 7 - r, a = X - 3 + Math.floor(e * 0.6), b = 26 - Math.floor(e * 0.6) * 2; px(O, a - 1, Y - 21 - tall + r, b + 2, 1); px(r === 0 ? R[2] : r % 3 === 2 ? R[1] : R[0], a, Y - 21 - tall + r, b, 1); } px(O, X - 1, Y - 22 - tall, 22, 1); px(O, X - 4, Y - 13 - tall, 28, 1);
      win(X + 2, Y - 9); win(X + 14, Y - 9); if (tall) { win(X + 2, Y - 16); win(X + 14, Y - 16); win(X + 8, Y - 16); } door(X + 8, Y);
    }
    if (hash(X, Y * 3) > 0.45) { px('#1f5038', X - 5, Y - 3, 6, 4); px('#4f9c55', X - 4, Y - 3, 4, 2); }
  }
  function tower(X, Y, w, h, c, win) {
    const v = Math.floor(hash(X, h) * 4), lit = mix(c, '#ffffff', 0.2), dk = mix(c, '#241c48', 0.34), base = mix(c, '#241c48', 0.12); shadow(X + w / 2, Y + 1, w * 0.72, 3);
    box(base, X, Y - h, w, h); px(lit, X, Y - h, Math.max(2, Math.round(w * 0.14)), h); px(dk, X + w - Math.round(w * 0.3), Y - h, Math.round(w * 0.3), h); px(mix(c, '#ffffff', 0.45), X, Y - h, w, 1);
    if (v === 0) { box(base, X + 3, Y - h - 6, w - 8, 5); px(O, X + w / 2, Y - h - 17, 1, 11); px('#ff6a6a', X + w / 2 - 1, Y - h - 18, 3, 2); } else if (v === 1) { box(dk, X + 2, Y - h - 4, 6, 3); box(dk, X + w - 9, Y - h - 5, 5, 4); } else if (v === 2) { box(lit, X + 2, Y - h - 5, w - 4, 4); box(base, X + 5, Y - h - 9, w - 10, 4); }
    const q = !win || /^#(e6fbff|f6c445|ffffff|cfeeff|f6e7a6)$/i.test(win) ? '#d6eaf4' : win; for (let y = Y - h + 4; y < Y - 7; y += v === 3 ? 5 : 6) for (let x = X + 3; x < X + w - 3; x += v === 3 ? 4 : 5) px(q, x, y, v === 3 ? 2 : 3, 3);
    px('#d6eaf4', X + 3, Y - 4, w - 6, 3);
  }
  let WN = 0;
  const kindAt = (X, Y) => { const h = hash(X * 7, Y * 3); return WN === 9 ? (h < 0.4 ? 'gold' : h < 0.72 ? 'red' : 'green') : WN === 13 ? (h < 0.34 ? 'pink' : h < 0.7 ? 'green' : 'dark') : h < 0.3 ? 'dark' : 'green'; };
  const props = {
    tree(X, Y) { shadow(X + 1, Y + 1, 8, 3); stamp(crown(kindAt(X, Y), Math.floor(hash(X, Y) * 3)), X - 10, Y - 21); },
    pine(X, Y) { shadow(X + 1, Y + 1, 7, 2.6); stamp(fir(hash(X, Y) > 0.5 ? 1 : 0, 0), X - 9, Y - 24); },
    snowpine(X, Y) { shadow(X + 1, Y + 1, 7, 2.6); stamp(fir(0, 1), X - 9, Y - 24); },
    bush(X, Y) { shadow(X, Y + 1, 7, 2); stamp(pic('bush', 13, 9, (x, y) => { const f = (a, b) => (a - 4) * (a - 4) + (b - 5) * (b - 5) <= 13 || (a - 8) * (a - 8) + (b - 4) * (b - 4) <= 15 || (b > 4 && b < 8 && a > 0 && a < 12); if (!f(x, y)) return f(x - 1, y) || f(x + 1, y) || f(x, y + 1) || f(x, y - 1) ? '#173c33' : null; return (x * 5 + y * 3) % 17 === 4 ? '#ffb0c8' : y < 4 && x < 9 ? '#6cb45c' : y < 6 ? '#3d8a4c' : '#2a6b45'; }), X - 6, Y - 7); },
    rockpile(X, Y) { shadow(X, Y + 1, 8, 2); stamp(pic('rock', 15, 11, (x, y) => { const f = (a, b) => (a - 5) * (a - 5) * 0.8 + (b - 7) * (b - 7) * 1.4 <= 15 || (a - 10) * (a - 10) + (b - 6) * (b - 6) <= 17; if (!f(x, y) || y > 9) return y <= 9 && (f(x - 1, y) || f(x + 1, y) || f(x, y + 1) || f(x, y - 1)) ? '#2c2a44' : null; return y < 4 ? '#d4d0dc' : x < 6 && y < 7 ? '#b0acbc' : y < 7 ? '#97939f' : '#726e84'; }), X - 7, Y - 9); },
    home, tower,
    kv_flowers(X, Y) { for (let k = 0; k < 7; k++) { const a = X - 7 + Math.floor(hash(X + k, Y) * 15), b = Y - 4 + Math.floor(hash(X, Y + k) * 8); px('#2f7a48', a, b + 1, 1, 2); px(PETAL[(k + X) & 3], a - 1, b, 3, 1); px(PETAL[(k + X) & 3], a, b - 1, 1, 3); px('#fff8e0', a, b, 1, 1); } }
  };

  /* ---- more to see where a map is bare; never on a path, a stop, a road or a landmark ---- */
  const EXTRA = { 12: [['tree', 34], ['bush', 20], ['home', 16], ['kv_flowers', 16]], 13: [['tree', 60], ['bush', 24], ['home', 20], ['kv_flowers', 22]], 14: [['tree', 26], ['bush', 26], ['home', 22], ['kv_flowers', 24], ['rockpile', 10]], 15: [['tree', 60], ['bush', 26], ['home', 26], ['kv_flowers', 26]] };
  function more(w, items, keep) {
    WN = w.n; const list = EXTRA[w.n] || [['kv_flowers', 14], ['bush', 10]], ROOFS = Object.keys(ROOF);
    list.forEach(([k, n], si) => {
      let put = 0; for (let i = 0; i < n * 14 && put < n; i++) {
        const X = Math.round(hash(i, si * 41 + w.n * 11 + 5) * (w.WW - 40)) + 20, Y = Math.round(hash(i + 555, si * 23 + w.n * 3) * (w.WH - 50)) + 34, z = w.zone(X, Y), wide = k === 'home' ? 24 : 8;
        if (!NAT[z] || z === 'snow' || (k !== 'home' && z === 'paved') || ((z === 'sand' || z === 'badlands') && k !== 'rockpile')) continue; if (!w.M(X, Y) || !w.M(X - 8, Y) || !w.M(X + wide, Y) || !w.M(X, Y - 22) || !w.M(X, Y + 5)) continue;
        if (keep.some(([a, b, r]) => (a - X) * (a - X) + (b - Y) * (b - Y) < (r + 4) * (r + 4) || (k === 'home' && (a - X - 20) * (a - X - 20) + (b - Y) * (b - Y) < r * r))) continue;
        if (items.some(([, a, b]) => (a - X) * (a - X) + (b - Y) * (b - Y) * 1.6 < (k === 'home' ? 1300 : 170))) continue;
        items.push(k === 'home' ? [k, X, Y, ROOFS[(X + Y) & 3]] : [k, X, Y]); put++;
      }
    });
  }

  /* ---- the things on the map wait on their own sheet, so that their windows can be lit and their shadows laid ---- */
  let sheet = null, dark = null;
  const canvas = (W, H, read) => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d', read ? { willReadFrequently: true } : undefined); };
  function open(w) { sheet = canvas(w.WW, w.WH, true); sheet.imageSmoothingEnabled = false; return sheet; }
  const GLASS = new Set(['#7ec8ff', '#cfeeff', '#d6eaf4', '#f6e7a6', '#cfe4ff', '#a8d8f0', '#9bd0ff'].map((c) => { const v = rgb(c); return v[0] << 16 | v[1] << 8 | v[2]; }));
  function windows(D, W, H, each) {   /* small patches of glass: two in three are lit */
    const seen = new Uint8Array(W * H), at = (i) => (D[i * 4 + 3] > 200 && GLASS.has(D[i * 4] << 16 | D[i * 4 + 1] << 8 | D[i * 4 + 2]));
    for (let i0 = 0; i0 < W * H; i0++) {
      if (seen[i0] || !at(i0)) continue; const q = [i0], mine = []; seen[i0] = 1; let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
      while (q.length) { const i = q.pop(), x = i % W, y = (i - x) / W; mine.push(i); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < W * H && !seen[j] && at(j)) { seen[j] = 1; q.push(j); } }
      if (mine.length > 130 || mine.length < 2 || x1 - x0 > 30 || y1 - y0 > 14) continue;
      const h = hash(x0 + 3, y0 * 3), on = h < 0.68, C = on ? (h < 0.25 ? ['#fff0b4', '#ffd070'] : h < 0.5 ? ['#ffe298', '#f8b458'] : ['#ffd88c', '#ffc46c']) : ['#566596', '#3e4a7c'];
      for (const i of mine) { const v = rgb(((i - i % W) / W - y0) * 2 <= y1 - y0 ? C[0] : C[1]); D[i * 4] = v[0]; D[i * 4 + 1] = v[1]; D[i * 4 + 2] = v[2]; } if (on) each(x0, y0, x1 - x0 + 1, y1 - y0 + 1, mine);
    }
  }
  const DISC = {}; const disc = (c) => { if (DISC[c]) return DISC[c]; const g = canvas(64, 64), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(' + c + ',1)'); r.addColorStop(0.3, 'rgba(' + c + ',.42)'); r.addColorStop(0.65, 'rgba(' + c + ',.12)'); r.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return (DISC[c] = g.canvas); };
  function close(w, g) {
    const W = w.WW, H = w.WH, [night, lamp] = MOOD[w.n] || MOOD[1], L = canvas(W, H), glow = (c, X, Y, r, a) => { L.globalAlpha = a; L.drawImage(disc(c), X - r, Y - r, r * 2, r * 2); }; L.globalCompositeOperation = 'lighter';
    /* street lamps along the roads, where nothing stands */
    const I = sheet.getImageData(0, 0, W, H), D = I.data, free = (X, Y) => { for (let y = Y - 19; y <= Y + 2; y += 2) for (let x = X - 4; x <= X + 4; x += 2) if (x < 0 || y < 0 || x >= W || y >= H || D[(y * W + x) * 4 + 3]) return false; return true; }, lamps = [];
    const onRoad = (X, Y) => (w.roads || []).some((r) => K.polyDist(r, X, Y) < 7), stops = w.stops.map((s) => s.at);
    for (const r of (w.roads || [])) { let d = 0, side = 1, last = 30; for (let i = 1; i < r.length; i++) { const [a, b] = r[i - 1], [c, e] = r[i], len = Math.hypot(c - a, e - b) || 1; for (let q = 0; q < len; q += 4) { d += 4; if (d - last < 58) continue; const X = Math.round(a + (c - a) * q / len - (e - b) / len * 9 * side), Y = Math.round(b + (e - b) * q / len + (c - a) / len * 9 * side); if (!w.M(X, Y) || !w.M(X, Y + 4) || onRoad(X, Y) || !free(X, Y) || lamps.some((p) => Math.hypot(p[0] - X, p[1] - Y) < 44) || w.E.some((k) => k.geo.some((p, n) => n % 3 === 0 && Math.abs(p[0] - X) < 9 && p[1] > Y - 22 && p[1] < Y + 9)) || stops.some((p) => Math.hypot(p[0] - X, p[1] - Y) < 20)) continue; lamps.push([X, Y]); last = d; side = -side; } } }
    windows(D, W, H, (x, y, a, b, mine) => { L.globalAlpha = 0.34; L.fillStyle = 'rgb(255,190,100)'; for (const i of mine) L.fillRect(i % W, (i - i % W) / W, 1, 1); glow(lamp, x + a / 2, y + b / 2, 7 + Math.sqrt(a * b) * 1.5, 0.2); });
    sheet.putImageData(I, 0, 0);
    { const G = sheet; for (const [X, Y] of lamps) { const p = (c, a, b, u, v) => { G.fillStyle = c; G.fillRect(a, b, u, v); }; p(O, X - 1, Y - 15, 3, 16); p('#59608a', X, Y - 14, 1, 14); p(O, X - 3, Y - 20, 7, 6); p('#ffeeb8', X - 2, Y - 19, 5, 4); p(O, X - 2, Y - 21, 5, 1); glow(lamp, X + 0.5, Y - 17, 22, 0.62); glow(lamp, X + 0.5, Y + 1, 26, 0.3); } }
    /* the trail shines a little by itself, so the way is always easy to see */
    if (w.n !== 11) {
      const T = canvas(W, H); T.lineCap = T.lineJoin = 'round'; T.globalCompositeOperation = 'lighter';
      for (const [wd, a] of [[22, 0.07], [13, 0.1], [7, 0.13]]) { T.strokeStyle = 'rgba(255,196,104,' + a + ')'; T.lineWidth = wd; for (const e of paths) { T.beginPath(); e.forEach(([a1, b1], i) => (i ? T.lineTo(a1, b1) : T.moveTo(a1, b1))); T.stroke(); } }
      T.globalCompositeOperation = 'destination-out'; T.drawImage(sheet.canvas, 0, 0); L.globalAlpha = 1; L.drawImage(T.canvas, 0, 0);   /* (behind whatever stands in front of it) */
    }
    for (const s of w.stops) { if (s.hide) continue; const b = /CASTLE|FORT/.test(s.name); glow(lamp, s.at[0], s.at[1] - 6, b ? 74 : 46, b ? 0.34 : 0.26); }
    /* long evening shadows, down to the right */
    dark = canvas(W, H); dark.drawImage(sheet.canvas, 0, 0); dark.globalCompositeOperation = 'source-in'; dark.fillStyle = '#150d30'; dark.fillRect(0, 0, W, H); g.save(); g.globalAlpha = 0.085; for (let k = 1; k <= 8; k++) g.drawImage(dark.canvas, k, k * 0.5); g.restore(); dark = null;
    g.drawImage(sheet.canvas, 0, 0); sheet = null; L.globalAlpha = 1; w.lights = L.canvas; w.night = night; w.lit = true;
  }
  /* a tall landmark in front of Kinan stands in the same evening */
  function over(w, c) {
    const W = c.width, H = c.height, g = c.getContext('2d'), I = g.getImageData(0, 0, W, H); windows(I.data, W, H, () => {}); g.putImageData(I, 0, 0);
    const old = canvas(W, H); old.drawImage(c, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = w.night; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; if (w.lights) g.drawImage(w.lights, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(old.canvas, 0, 0); g.restore();
  }
  /* fireflies over the grass, snowflakes and petals: a few slow points of light */
  const AIR = { 6: 0, 11: 0, 7: 0, 13: 'petal', 15: 'fly', 12: 'fly', 14: 'fly' };
  function air(x, w, t, cx, cy, VW, VH) {
    const k = AIR[w.n] === undefined ? 'fly' : AIR[w.n]; if (!k) return;
    for (let i = 0; i < 22; i++) {
      if (k === 'petal') { const X = ((hash(i, 3) * w.WW - t * 0.012 * (1 + hash(i, 4)) - cx) % VW + VW) % VW, Y = ((hash(i, 8) * w.WH + t * 0.014 * (1 + hash(i, 9)) - cy) % VH + VH) % VH; x.fillStyle = i % 3 ? '#ffc6da' : '#ffe6ee'; x.fillRect(X + Math.sin(t / 700 + i) * 5, Y, 2, 1 + (Math.floor(t / 300 + i) & 1)); continue; }
      const X = ((hash(i, 3) * w.WW + Math.sin(t / 2300 + i * 2) * 22 - cx) % VW + VW) % VW, Y = ((hash(i, 8) * w.WH + Math.cos(t / 1900 + i) * 14 - cy) % VH + VH) % VH, a = Math.max(0, Math.sin(t / 900 + i * 2.4)); if (a < 0.05) continue;
      x.fillStyle = 'rgba(255,240,150,' + (a * 0.9).toFixed(2) + ')'; x.fillRect(X, Y, 1, 1); x.fillStyle = 'rgba(255,226,120,' + (a * 0.22).toFixed(2) + ')'; x.fillRect(X - 1, Y - 1, 3, 3);
    }
  }
  function off(w) { if (w.lit) { w.lit = false; w.lights = null; w.night = undefined; } }
  let stampN = 0;   /* a painted map is a big picture: only the last three stay in memory */
  function few(all, w) { w.seenAt = ++stampN; const on = all.filter((q) => q.base && q.lk).sort((a, b) => b.seenAt - a.seenAt); for (const q of on.slice(3)) { q.base = null; q.lights = null; q.overs = null; } }
  /* the wood where two worlds meet (map/engine.js, seamWood): tall trees, and low ones beside the road */
  const wood = (snow) => { const f = snow ? [fir(0, 1), fir(0, 1), fir(1, 0)] : [crown('dark', 0), crown('green', 1), fir(0, 0), crown('dark', 2), fir(1, 0), crown('green', 0)], low = canvas(17, 13);
    low.imageSmoothingEnabled = false; low.drawImage(crown(snow ? 'dark' : 'green', 1), 0, 0, 21, 17, 0, 0, 17, 13);
    return { tall: f, low: [low.canvas] }; };
  window.KV_MAPS = { props, ground, roads, trail, more, open, close, over, air, off, few, wood };
})();
