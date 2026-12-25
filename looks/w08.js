/* THE NEW LOOK, World 8: Toronto: the airport, the subway and its valley, the square, the giant tower, the brick toy store, the islands, the market, the rooftops,
   the aquarium, the castle on the hill, the lighthouse (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w08 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, tiles } = K, OUT = '#1b1220', PI = Math.PI, LOOK = {};

  /* ======================= what several places share ======================= */
  /* haze: air between him and what is already painted (never on the empty sky) */
  const haze = (P, c, a, y, h) => { const g = P.g; g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = c; g.fillRect(0, y, P.w, h); g.restore(); };
  const hazeV = (P, c, a0, a1, y, h) => { const g = P.g, q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, fade(c, a0)); q.addColorStop(1, fade(c, a1)); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(0, y, P.w, h); g.restore(); };
  const shadeV = (P, x, y, w, h, c, a0, a1) => { const g = P.g, q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, fade(c, a0)); q.addColorStop(1, fade(c, a1)); g.fillStyle = q; g.fillRect(x, y, w, h); };

  /* a sun you can see: a soft halo, a clear disc */
  const sun = (P, x, y, r, c, a) => { P.glow(c, x, y, r * 7, (a || 1) * 0.5); P.glow(lit(c, 0.3), x, y, r * 2.6, (a || 1) * 0.4); P.disc(mix(c, '#ffffff', 0.45), x, y, r); P.disc(mix(c, '#ffffff', 0.8), x - 1, y - 1, r - 2); };
  /* one tall building; k: which kind. o: { lit: colour of a lit window, how: share of them, rim: its lit edge, sky: what the glass mirrors } */
  function block(P, x, base, w, h, c, k, o) {
    o = o || {}; const r = rnd(Math.round(x * 7 + h * 3) + k * 101), t = base - h, rim = o.rim || lit(c, 0.35), sh = lit(c, -0.2), gl = o.sky || lit(c, 0.3), L = o.lit, how = o.how == null ? 0.3 : o.how;
    const win = (X, Y, W, H) => { if (L && r() < how) P.R(r() < 0.25 ? lit(L, 0.4) : L, X, Y, W, H); else P.R(sh, X, Y, W, H); };
    if (k === 6) {   /* two curved slabs that lean on nothing */
      for (let q = 0; q < h; q++) { const f = q / h, d = Math.round(Math.sin(f * 5.2 + 0.6) * w * 0.16), a = x + d, b = w - Math.round(Math.abs(Math.sin(f * 3.1)) * w * 0.16); P.R(q % 4 === 3 ? sh : c, a, t + q, b, 1); P.R(rim, a, t + q, 1, 1); if (q % 4 < 3) P.R(sh, a + b - 3, t + q, 3, 1); if (L && q % 4 === 1) for (let z = 3; z < b - 3; z += 4) if (r() < how) P.R(L, a + z, t + q, 2, 1); } return; }
    P.R(c, x, t, w, h);
    if (k === 0) {   /* glass: it mirrors the sky */
      for (let q = 0; q < w; q += 3) P.R(mix(c, gl, 0.25 + 0.55 * Math.abs(Math.sin(q * 0.31 + x))), x + q, t, 2, h); for (let y = t + 4; y < base; y += 5) P.R(sh, x, y, w, 1); P.poly(fade(gl, 0.35), [x, t + h * 0.5, x + w, t + h * 0.18, x + w, t + h * 0.3, x, t + h * 0.66]);
      if (L) for (let y = t + 5; y < base - 3; y += 5) for (let q = 0; q < w - 2; q += 3) if (r() < how) P.R(L, x + q, y, 2, 4);
    } else if (k === 1) {   /* long bands of windows */
      for (let y = t + 4; y < base - 2; y += 6) { P.R(sh, x + 1, y, w - 2, 3); if (L) for (let q = 2; q < w - 4; q += 4) if (r() < how) P.R(L, x + q, y, 3, 3); }
    } else if (k === 2) {   /* stone, in steps, with a spire */
      const a = Math.round(w * 0.18), b = Math.round(h * 0.16); P.R(c, x + a, t - b, w - a * 2, b); P.R(c, x + a * 2, t - b - Math.round(b * 0.8), Math.max(3, w - a * 4), Math.round(b * 0.8)); P.R(rim, x + a, t - b, w - a * 2, 1); P.R(rim, x + a, t - b, 1, b); P.R(rim, x + a * 2, t - b - Math.round(b * 0.8), Math.max(3, w - a * 4), 1); P.R(c, x + w / 2, t - b * 2 - 8, 1, 10);
      for (let y = t - b + 3; y < base - 3; y += 6) for (let q = 3; q < w - 3; q += 5) if (y > t || (q > a + 1 && q < w - a - 2)) win(x + q, y, 2, 3);
    } else if (k === 3) {   /* flats with balconies */
      for (let y = t + 3; y < base - 2; y += 5) { P.R(sh, x + 2, y, w - 4, 3); for (let q = 3; q < w - 4; q += 6) { P.R(lit(c, 0.12), x + q + 3, y, 2, 3); if (L && r() < how) P.R(L, x + q, y, 2, 3); } P.R(rim, x - 1, y + 3, w + 2, 1); }
    } else if (k === 4) {   /* a dark slab of fins */
      for (let q = 1; q < w; q += 3) P.R(lit(c, 0.16), x + q, t + 3, 1, h - 3); for (let y = t + 8; y < base; y += 9) P.R(sh, x, y, w, 1); if (L) for (let y = t + 4; y < base - 3; y += 9) for (let q = 2; q < w - 2; q += 3) if (r() < how) P.R(L, x + q, y, 2, 2 + (r() < 0.4 ? 3 : 0));
    } else {   /* a slanted top */
      P.poly(c, [x, t, x + w, t - w * 0.6, x + w, t + 1, x, t + 1]); P.ln(rim, x, t - 1, x + w - 1, t - w * 0.6); for (let y = t + 3; y < base - 3; y += 6) for (let q = 2; q < w - 3; q += 4) win(x + q, y, 3, 4);
    }
    P.R(rim, x, t, 1, h); if (k !== 5) P.R(rim, x, t, w, 1); P.R(fade(OUT, 0.18), x + w - Math.max(2, Math.round(w * 0.16)), t + 1, Math.max(2, Math.round(w * 0.16)), h - 1);
    if (k !== 2 && k !== 5) { const z = r(); if (z < 0.4) { P.R(c, x + 3, t - 4, w - 7, 4); P.R(rim, x + 3, t - 4, w - 7, 1); } else if (z < 0.6) { P.R(c, x + w * 0.6, t - 12, 1, 12); P.R(c, x + w * 0.6 - 1, t - 5, 3, 5); } }
  }
  /* the city: a row of buildings. o: { cols, min, max, seed, gap: [[x, w], ...] left free, + what block() takes } */
  function city(P, w, base, o) {
    const r = rnd(o.seed || 7), gaps = o.gap || []; let last = -1;
    for (let x = 2; x < w - 14;) {
      const g = gaps.find(([a, b]) => x + 16 > a && x < a + b); if (g) { x = g[0] + g[1]; continue; }
      const b = Math.min(w - x - 1, 14 + Math.floor(r(o.fat || 16))), hill = 0.55 + 0.45 * Math.sin((x / w) * PI * 2 * (o.waves || 2) + (o.shift || 0)), h = Math.round(o.min + (o.max - o.min) * hill * (0.45 + r(0.55))); let k = Math.floor(r(7)); if (k === last) k = (k + 1) % 7; last = k;
      block(P, x, base, b, h, o.cols[Math.floor(r(o.cols.length))], k, o); x += b + (r() < 0.3 ? Math.floor(r(5)) : 0);
    }
  }
  /* THE GIANT TOWER of the city: a thin concrete needle with a pod up high. y: its foot; h: all of it */
  function giant(P, x, y, h, c, o) {
    o = o || {}; const L = lit(c, 0.42), D = lit(c, -0.24), D2 = lit(c, -0.42), pod = y - h * 0.62, W = Math.max(3, h * 0.055), rim = o.rim || L;
    for (let q = 0; q < h * 0.62; q++) { const f = q / (h * 0.62), k = Math.max(2, Math.round(W * (0.42 + 1.1 * f * f))), X = Math.round(x - k / 2); P.R(c, X, pod + q, k, 1); P.R(L, X, pod + q, Math.max(1, k * 0.24), 1); P.R(D, X + k * 0.62, pod + q, Math.max(1, k * 0.38), 1); }
    for (let q = 0; q < h * 0.2; q++) { const k = Math.max(1, Math.round(W * 0.42 * (1 - q / (h * 0.2) * 0.6))); P.R(c, x - k / 2, pod - q, k, 1); if (k > 2) P.R(L, x - k / 2, pod - q, 1, 1); }
    P.R(D2, x, y - h, 1, h * 0.2); P.R(o.lamp || '#ff6a5a', x, y - h, 1, 2);
    const a = Math.max(3, Math.round(h * 0.052)), u = Math.max(4, Math.round(h * 0.05));   /* the pod: a wide ring, windows round it, a white ball under it */
    P.poly(D, [x - a * 0.7, pod + u, x + a * 0.7, pod + u, x + a * 1.5, pod + u * 0.35, x - a * 1.5, pod + u * 0.35]); P.R(c, x - a * 1.8, pod - u * 0.35, a * 3.6, u * 0.75); P.R(D2, x - a * 1.7, pod - u * 0.12, a * 3.4, Math.max(1, u * 0.28)); P.R(rim, x - a * 1.8, pod - u * 0.35, a * 3.6, 1); if (o.lit) for (let q = -a * 1.6; q < a * 1.6; q += 3) P.R(o.lit, x + q, pod - u * 0.12, 2, Math.max(1, u * 0.28));
    P.R(c, x - a, pod - u * 0.85, a * 2, u * 0.5); P.R(rim, x - a, pod - u * 0.85, a * 2, 1); const s = y - h * 0.8; P.R(c, x - a * 0.6, s, Math.max(3, a * 1.2), Math.max(2, u * 0.4)); P.R(rim, x - a * 0.6, s, Math.max(3, a * 1.2), 1);
  }
  /* a raccoon at home (only inside the ground, where no real one runs): x its middle, y its feet */
  function coon(P, x, y, o) {
    o = o || {}; const F = '#8a86a0', D = '#4a4660', W = '#e8e4f0', s = o.left ? -1 : 1; for (let q = 0; q < 4; q++) P.oval(q % 2 ? D : F, x - s * (8 + q * 2), y - 4 - q * 3, 3, 3);
    P.oval(OUT, x, y - 6, 7, 7); P.oval(F, x, y - 6, 6, 6); P.oval(W, x + s, y - 5, 3, 4); P.oval(OUT, x, y - 16, 8, 7); P.oval(F, x, y - 16, 7, 6); for (const q of [-5, 5]) { P.R(OUT, x + q - 2, y - 24, 5, 4); P.R(F, x + q - 1, y - 23, 3, 3); }
    P.R(W, x - 5, y - 18, 11, 2); P.R(D, x - 6, y - 16, 5, 4); P.R(D, x + 2, y - 16, 5, 4); P.R('#ffffff', x - 4, y - 15, 2, 2); P.R('#ffffff', x + 3, y - 15, 2, 2); P.R(OUT, x - 3, y - 15, 1, 2); P.R(OUT, x + 4, y - 15, 1, 2); P.R(W, x - 2, y - 13, 5, 3); P.R(OUT, x, y - 13, 2, 1); if (o.hat) { P.R(OUT, x - 6, y - 24, 13, 3); P.R(o.hat, x - 5, y - 29, 11, 6); P.R(lit(o.hat, 0.35), x - 5, y - 29, 11, 1); P.R(o.hat, x - 6, y - 24, 14, 2); }
  }
  /* a lit room cut into the ground: paint(x, floorY, w) puts the things in */
  function den(P, x, y, w, h, wall, o, paint) {
    o = o || {}; P.R(OUT, x - 3, y - 3, w + 6, h + 6); P.R(lit(wall, 0.42), x - 2, y - 2, w + 4, h + 4); P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.fadeV(x, y, w, h, [lit(wall, -0.34), wall, lit(wall, 0.16)], 7); if (o.stripe) for (let q = x + 4; q < x + w - 3; q += 10) P.R(fade(o.stripe, 0.16), q, y, 4, h);
    const f = o.floor || '#8a5a3a'; P.R(f, x, y + h - 5, w, 5); P.R(lit(f, 0.45), x, y + h - 5, w, 1); P.R(OUT, x + w / 2, y, 1, 6); P.poly('#ffe6a0', [x + w / 2 - 5, y + 10, x + w / 2 + 6, y + 10, x + w / 2 + 3, y + 6, x + w / 2 - 2, y + 6]); paint(x, y + h - 5, w); P.glow(o.lamp || '#ffb45c', x + w / 2, y + 12, Math.max(w, h) * 0.75, 0.6);
  }
  /* what is behind a hole in the floor: rows 12 to 14 of these columns, painted by paint(P, w, h), y 0 = the rim */
  const pits = (list, paint, live, row) => list.map(([a, b]) => ({ at: [a, row || 12, b, 14], deco: true, paint: paint, live: live }));

  /* ======================= 8-1 AIRPORT ARRIVALS: a bright morning behind very big windows ======================= */
  {
    const ST = '#35507e', STL = '#a9c6ea', TEAL = '#1f9aa8', YEL = '#ffc93c', BAG = ['#d8465a', '#3f7ac8', '#e09a34', '#43946a', '#9a5cc0', '#2f9aa0'];
    const sky = (P, w) => { P.fadeV(0, -400, w, 592, [[0, '#1c5cba'], [0.6, '#3f92e4'], [0.78, '#86c8f6'], [0.89, '#d2ecfa'], [0.94, '#ffeccc'], [1, '#ffe2b0']], 44); sun(P, Math.round(w * 0.2), 66, 12, '#ffe9a0'); };
    const clouds = (P) => { const C = ['#8fb8e4', '#cbe2f6', '#f6fbff']; S.cloud(P, 120, 74, 44, C, 3); S.cloud(P, 330, 50, 30, C, 4); S.cloud(P, 520, 88, 52, C, 5); S.cloud(P, 690, 58, 26, C, 6); S.cloud(P, 240, -60, 60, C, 7); S.cloud(P, 610, -120, 70, C, 8); S.cloud(P, 60, -190, 50, C, 9); S.cloud(P, 420, -250, 64, C, 2); };
    function jet(P, x, y, c) { P.R(c, x, y + 4, 13, 2); P.poly(c, [x + 4, y + 4, x + 8, y - 1, x + 10, y - 1, x + 8, y + 5]); P.poly(c, [x + 4, y + 5, x + 8, y + 11, x + 10, y + 11, x + 8, y + 5]); P.R(c, x, y + 1, 2, 4); }
    /* a plane at its gate. x: left end, y: its belly, L long, H high; a: the colour of its tail */
    const plane = (P, x, y, L, H, a, flip) => {
      const X = (f) => (flip ? x + L - 1 - f : x + f), W = '#f4f7fb', G = '#aebdd2', M = '#d8e2ee', px = (c, f, yy, n, h) => P.R(c, flip ? X(f) - n + 1 : X(f), yy, n, h), pl = (c, p) => P.poly(c, p.map((v, k) => (k % 2 ? v : X(v))));
      pl(OUT, [L * 0.8, y - H * 0.9, L * 0.9, y - H * 2.35, L, y - H * 2.35, L * 0.975, y - H * 0.7]); pl(a, [L * 0.815, y - H * 0.9, L * 0.908, y - H * 2.28, L * 0.988, y - H * 2.28, L * 0.962, y - H * 0.7]); pl(lit(a, 0.35), [L * 0.815, y - H * 0.9, L * 0.908, y - H * 2.28, L * 0.925, y - H * 2.28, L * 0.84, y - H * 0.9]); P.disc('#ffffff', X(L * 0.935), y - H * 1.75, 3); P.disc(a, X(L * 0.935) + 1, y - H * 1.75, 2);
      for (let q = 0; q < L; q++) { const f = q / L; let t = y - H, b = y; if (f < 0.13) { const k = Math.sqrt(1 - Math.pow(1 - f / 0.13, 2)); t = y - H * 0.4 - H * 0.6 * k; b = y - H * 0.4 + H * 0.4 * k; } else if (f > 0.68) { const k = (f - 0.68) / 0.32; t = y - H + k * k * H * 0.1; b = y - k * H * 0.74; }
        t = Math.round(t); b = Math.round(b); const h = b - t; px(OUT, q, t - 1, 1, h + 2); px(M, q, t, 1, h); px(W, q, t, 1, Math.round(h * 0.5)); px('#ffffff', q, t + 1, 1, 1); px(G, q, b - Math.round(h * 0.22), 1, Math.round(h * 0.22)); if (f > 0.05) px(a, q, Math.round(y - H * 0.4), 1, 2); }
      pl('#24406e', [L * 0.045, y - H * 0.62, L * 0.075, y - H * 0.86, L * 0.105, y - H * 0.86, L * 0.105, y - H * 0.62]); for (let q = Math.round(L * 0.19); q < L * 0.8; q += 5) px('#3f6496', q, Math.round(y - H * 0.7), 2, 3); for (const f of [0.14, 0.72]) { px('#8ea2bd', Math.round(L * f), Math.round(y - H * 0.82), 5, 9); px(W, Math.round(L * f) + 1, Math.round(y - H * 0.82) + 1, 3, 7); }
      for (const f of [0.12, 0.52, 0.56]) { px('#5a6a84', Math.round(L * f), y, 2, 6); P.disc(OUT, X(L * f), y + 7, 3); P.disc('#8a94a8', X(L * f), y + 7, 1); }
      const e = X(L * 0.42), s = flip ? 1 : -1; P.oval(OUT, e, y + 1, 10, 5); P.oval('#c8d4e4', e, y + 1, 9, 4); P.oval(a, e + s * 6, y + 1, 3, 4); P.oval('#24304a', e + s * 8, y + 1, 1, 3); pl(OUT, [L * 0.4, y - H * 0.34, L * 0.55, y - H * 0.34, L * 0.74, y + 4, L * 0.68, y + 5]); pl('#c2cfe0', [L * 0.415, y - H * 0.3, L * 0.54, y - H * 0.3, L * 0.72, y + 3, L * 0.68, y + 4]); pl('#eef3f9', [L * 0.415, y - H * 0.3, L * 0.45, y - H * 0.3, L * 0.7, y + 3, L * 0.68, y + 3]);
    };
    const far = (P, w) => {
      city(P, w, 146, { cols: ['#8fb2d4', '#a4c2de', '#7fa4cc', '#b8cce0', '#c8b890', '#88a8c4'], min: 14, max: 78, seed: 31, waves: 1, shift: -1.2, gap: [[286, 26]], rim: '#e2f0fa', sky: '#d8eefc' }); giant(P, 299, 146, 124, '#a8b8cc', { rim: '#eef6fc' });
      S.ridge(P, w, 142, [[3, 2, 0], [2, 5, 1]], '#8cc0a0', 170, { rim: '#c0e0b8' }); hazeV(P, '#cfe8f8', 0.22, 0.55, 20, 130); for (let i = 0; i < 34; i++) S.bush(P, i * w / 34 + (i * 7) % 9, 146, 14 + (i * 5) % 9, '#7fb48c');
    };
    const apron = (P, w) => {
      const r = rnd(14); P.fadeV(0, 136, w, 56, ['#a9c08c', '#9fb4a0', '#93a2ae', '#7c8ca0', '#6c7c94'], 10); P.R('#c8dc9c', 0, 136, w, 1); for (let i = 0; i < 60; i++) P.R(i % 2 ? 'rgba(255,255,255,.18)' : 'rgba(40,50,80,.14)', r(w), 146 + r(44), 8 + r(26), 1); for (let x = 0; x < w; x += 40) P.R('#ffe08a', x, 146, 20, 1);
      /* a hangar, the control tower, a windsock */
      P.poly('#5f7ea6', [560, 138, 560, 112, 604, 98, 648, 112, 648, 138]); P.poly('#86a6cc', [563, 138, 563, 114, 604, 101, 645, 114, 645, 138]); P.R('#3d5880', 574, 116, 60, 22); for (let q = 0; q < 60; q += 8) P.R('#54719c', 574 + q, 116, 1, 22); P.big('8', 601, 104, '#ffffff');
      P.poly(OUT, [469, 138, 473, 74, 487, 74, 491, 138]); P.poly('#d4dfea', [470, 138, 474, 74, 486, 74, 490, 138]); P.poly('#a4b6cc', [482, 74, 486, 74, 490, 138, 483, 138]); for (let q = 84; q < 134; q += 9) P.R('#6a84a8', 478, q, 3, 4); P.poly(OUT, [462, 74, 458, 58, 502, 58, 498, 74]); P.poly('#7cc8ec', [464, 73, 460, 60, 500, 60, 496, 73]); P.poly('#d4f2ff', [464, 73, 460, 60, 470, 60, 472, 73]); for (const q of [474, 486]) P.R('#e8eef6', q, 60, 1, 13); P.R('#e8eef6', 458, 57, 44, 3); P.R('#c8465a', 458, 55, 44, 2); P.R('#5a6e8c', 480, 42, 1, 13); P.R('#ff6a5a', 479, 41, 3, 2);
      P.R('#e8eef6', 700, 110, 2, 28); P.poly('#ff7a3a', [702, 110, 722, 114, 722, 119, 702, 119]); P.R('#ffffff', 708, 111, 5, 8);
      /* the gates: a glass bridge to each plane */
      const gate = (x, y) => { P.R(OUT, x - 1, y - 1, 66, 16); P.R('#8ea6c4', x, y, 64, 14); P.R('#dceaf6', x, y, 64, 2); for (let q = 3; q < 62; q += 9) { P.R('#4f7098', x + q, y + 4, 7, 6); P.R('#a8d4ee', x + q, y + 4, 7, 2); } P.R('#5a7090', x + 44, y + 14, 5, 26); P.R('#8ea6c4', x + 44, y + 14, 1, 26); P.R('#3d5070', x + 38, y + 38, 17, 3); };
      plane(P, 30, 130, 178, 21, '#d8404a'); gate(-14, 112); plane(P, 268, 134, 158, 19, '#2f8a6a', true); plane(P, 690, 132, 186, 22, '#3f5fc8'); gate(640, 113); plane(P, 512, 146, 96, 12, '#e8a02c', true);
      /* a tug with its bags, a tanker */
      const tug = (x, y) => { P.R(OUT, x - 1, y - 11, 18, 10); P.R('#ffc93c', x, y - 10, 16, 8); P.R(OUT, x + 2, y - 17, 9, 7); P.R('#a8d8f0', x + 3, y - 16, 7, 6); for (let k = 0; k < 3; k++) { const X = x - 22 - k * 22; P.R(OUT, X, y - 5, 21, 3); P.R('#7a8aa4', X + 1, y - 6, 18, 2); for (let q = 0; q < 3; q++) { const u = (q + k) % 2 * 2; P.R(OUT, X + 1 + q * 6, y - 12 - u, 6, 7 + u); P.R(BAG[(k * 2 + q) % 6], X + 2 + q * 6, y - 11 - u, 4, 5 + u); } for (const q of [3, 15]) P.disc(OUT, X + q, y - 1, 2); } for (const q of [3, 13]) P.disc(OUT, x + q, y - 1, 3); }; tug(260, 160); tug(950, 156);
      P.round(OUT, 440, 142, 42, 15); P.round('#e8eef4', 441, 143, 40, 13); P.R('#9ab0c8', 441, 152, 40, 3); P.R('#2f8ad0', 446, 147, 28, 3); P.R(OUT, 482, 145, 13, 12); P.R('#2f8ad0', 483, 146, 11, 10); P.R('#c8ecff', 488, 147, 5, 4); for (const q of [448, 456, 474, 488]) P.disc(OUT, q, 158, 3);
      hazeV(P, '#dff0f8', 0.3, 0.12, 40, 152);
    };
    const hall = (P, w) => {
      /* the roof, high up, and its lamps */
      P.fadeV(0, -400, w, 196, ['#1e2f56', '#2b4272', '#3c5a90'], 16); for (let y = -390; y < -210; y += 26) { P.R('#46669e', 0, y, w, 2); P.R('#16244a', 0, y + 2, w, 1); } for (let x = 20; x < w; x += 80) { P.R('#16244a', x, -400, 2, 196); for (let y = -380; y < -214; y += 52) { P.R('#fff2cc', x + 28, y, 22, 3); P.glow('#ffe6a8', x + 39, y + 4, 24, 0.5); } } P.R(OUT, 0, -206, w, 14); P.R('#5c7eb4', 0, -205, w, 11); P.R('#c4dcf6', 0, -205, w, 1);
      /* the glass: light on it, thin bars, a beam every so often */
      for (let x = 14; x < w; x += 96) { P.poly('rgba(255,255,255,.10)', [x, 150, x + 60, -192, x + 84, -192, x + 24, 150]); P.poly('rgba(255,255,255,.07)', [x + 32, 150, x + 92, -192, x + 98, -192, x + 38, 150]); } for (let x = 0; x < w; x += 48) { P.R('#24395f', x, -192, 3, 344); P.R(STL, x, -192, 1, 344); } for (const y of [-130, -66, -2, 88]) { P.R('#24395f', 0, y, w, 3); P.R(STL, 0, y, w, 1); }
      /* the steel trees that hold the roof */
      const arms = [-150, -78, 78, 150]; for (const x of [72, 392, 712]) { for (const [c, d] of [[OUT, 1], ['#dfe9f4', 0]]) { for (const q of arms) P.poly(c, [x - 3 - d, 104 + d, x + q - 3 - d, -194, x + q + 3 + d, -194, x + 3 + d, 104 + d]); P.poly(c, [x - 4 - d, 98, x + 4 + d, 98, x + 6 + d, 192, x - 6 - d, 192]); } for (const q of arms) P.poly('#8fa8c8', [x, 104, x + q, -194, x + q + 3, -194, x + 3, 104]); P.poly('#9fb6d2', [x + 1, 98, x + 4, 98, x + 6, 192, x + 1, 192]); P.R('#ffffff', x - 3, 100, 1, 92); P.R(OUT, x - 7, 92, 14, 9); P.R('#b8cce4', x - 6, 93, 12, 7); P.R('#ffffff', x - 6, 93, 12, 1); }
      /* long flags high up, for a tall phone */
      for (const [x, c, d] of [[180, '#d8465a', '#fff4e4'], [232, '#2f8a96', '#ffe08a'], [500, '#e09a34', '#fff4e4'], [552, '#3f7ac8', '#fff4e4'], [830, '#43946a', '#ffe08a'], [882, '#9a5cc0', '#fff4e4']]) { P.R('#24395f', x + 12, -192, 1, 40); P.R(OUT, x - 1, -153, 28, 96); P.R(c, x, -152, 26, 94); P.R(lit(c, 0.35), x, -152, 26, 2); P.R(lit(c, -0.25), x + 21, -150, 5, 92); P.disc(d, x + 12, -118, 8); P.disc(c, x + 12, -118, 5); P.R(d, x + 4, -96, 17, 2); P.R(d, x + 7, -90, 11, 2); }
      /* the low wall under the glass */
      P.R(OUT, 0, 149, w, 43); P.fadeV(0, 151, w, 41, ['#3a5684', '#2c4470', '#22365c'], 8); P.R('#b6d0ee', 0, 150, w, 2); P.R('#5c7cae', 0, 152, w, 3); P.R('#1a2a4c', 0, 155, w, 1); for (let x = 8; x < w; x += 48) { P.R('#1f3258', x, 158, 1, 34); P.R('#4a6a9c', x + 1, 158, 1, 34); } P.R('#16244a', 0, 186, w, 6); P.R('#4a6a9c', 0, 186, w, 1);
      const seats = (x, n, c) => { P.R(OUT, x - 1, 181, n * 17 + 2, 4); P.R('#8a9ab4', x, 182, n * 17, 2); for (const q of [6, n * 17 - 8]) { P.R('#8a9ab4', x + q, 184, 2, 7); P.R(OUT, x + q - 3, 190, 8, 2); } for (let k = 0; k < n; k++) { const X = x + k * 17; P.round(OUT, X, 161, 16, 21); P.round(c, X + 1, 162, 14, 13); P.R(lit(c, 0.35), X + 2, 162, 12, 1); P.R(lit(c, -0.3), X + 2, 173, 12, 2); P.round(lit(c, 0.12), X + 1, 176, 14, 5); P.R(lit(c, 0.45), X + 2, 176, 12, 1); } };
      const palm = (x, y, s) => { P.poly(OUT, [x - 9, y - 15, x + 9, y - 15, x + 7, y, x - 7, y]); P.poly('#d8e0ec', [x - 8, y - 14, x + 8, y - 14, x + 6, y - 1, x - 6, y - 1]); P.R('#ffffff', x - 8, y - 14, 16, 1); P.poly('#9aaac4', [x + 2, y - 14, x + 8, y - 14, x + 6, y - 1, x + 2, y - 1]); for (let k = 0; k < 9; k++) { const a = -PI * (0.08 + k * 0.105), l = s * (0.8 + (k * 7 % 5) * 0.08); let X = x, Y = y - 15; for (let q = 1; q <= 7; q++) { const nx = x + Math.cos(a) * l * q / 7, ny = y - 15 + Math.sin(a) * l * q / 7 + q * q * 0.42; P.ln(k % 2 ? '#2f7a54' : '#3f9a60', X, Y, nx, ny, 3); P.ln('#7cd08a', X, Y - 1, nx, ny - 1); X = nx; Y = ny; } } };
      const hang = (x, y, W, h, paint) => { for (const q of [8, W - 9]) P.R('#24395f', x + q, -192, 2, y + 192); P.R(OUT, x - 1, y - 1, W + 2, h + 2); P.R('#20304f', x, y, W, h); P.R('#5c7cae', x, y, W, 1); paint(x, y); };
      seats(108, 5, '#2f8a96'); P.R('#c8465a', 162, 168, 9, 9); P.R('#ff9a9a', 162, 168, 9, 1); P.R('#8a2a40', 164, 172, 5, 3);
      hang(108, 44, 96, 20, (x, y) => { P.R(YEL, x + 2, y + 2, 18, 16); P.R('#20304f', x + 6, y + 9, 10, 2); P.poly('#20304f', [x + 4, y + 10, x + 10, y + 4, x + 10, y + 16]); P.R('#ffffff', x + 29, y + 5, 5, 2); P.R('#ffffff', x + 26, y + 7, 11, 8); P.R('#20304f', x + 29, y + 7, 1, 8); P.R('#20304f', x + 33, y + 7, 1, 8); jet(P, x + 43, y + 5, '#ffffff'); P.text('BAGS', x + 64, y + 4, '#ffffff'); P.text('GATES', x + 64, y + 11, '#9ac0ea'); });
      /* the help desk */
      P.R(OUT, 225, 156, 64, 36); P.R('#e4ecf6', 226, 157, 62, 5); P.R('#ffffff', 226, 157, 62, 1); P.R('#2f8a96', 226, 162, 62, 30); P.R('#4fb4bc', 226, 162, 62, 1); for (let q = 0; q < 62; q += 8) P.R('#267684', 226 + q, 163, 1, 29); P.R('#8a9ab4', 256, 118, 3, 39); P.disc(OUT, 257, 108, 12); P.disc('#ffc93c', 257, 108, 11); P.disc('#ffe08a', 256, 107, 8); P.R('#20304f', 255, 105, 4, 9); P.R('#20304f', 255, 100, 4, 3); P.box('#20304f', 232, 146, 14, 10, OUT); P.R('#6fd0ea', 234, 148, 10, 6); palm(313, 192, 24);
      /* the coffee stand */
      P.R(OUT, 432, 112, 88, 80); P.fadeV(433, 128, 86, 42, ['#5a3426', '#8a5236', '#b8743c'], 6); for (const x of [440, 466, 492]) { P.R('#3a2028', x, 132, 20, 13); P.R('#ffe0a0', x + 2, 134, 12, 1); P.R('#e8b070', x + 2, 137, 15, 1); P.R('#e8b070', x + 2, 140, 9, 1); } P.R('#c8ccd8', 446, 150, 22, 18); P.R('#ffffff', 446, 150, 22, 1); P.R('#3a3a50', 449, 154, 16, 6); P.R('#ff6a5a', 451, 156, 2, 2); for (let q = 0; q < 5; q++) { P.R('#fff4e4', 478 + q * 7, 161, 5, 7); P.R('#c8643c', 478 + q * 7, 163, 5, 2); } P.R('#f4e4c8', 430, 168, 92, 4); P.R('#ffffff', 430, 168, 92, 1); P.R('#8a4a34', 433, 172, 86, 20); for (let q = 0; q < 86; q += 10) P.R('#6a3428', 433 + q, 172, 1, 20); P.R('#b8704a', 433, 172, 86, 1);
      for (let q = 0; q < 8; q++) { const c = q % 2 ? '#fff4e4' : '#c8465a'; P.R(OUT, 428 + q * 12, 110, 13, 19); P.R(c, 429 + q * 12, 111, 12, 15); P.R(c, 431 + q * 12, 126, 8, 2); P.R(lit(c, 0.4), 429 + q * 12, 111, 12, 2); P.R(lit(c, -0.22), 429 + q * 12, 122, 12, 2); } P.R(OUT, 462, 94, 28, 17); P.R('#fff4e4', 467, 98, 14, 11); P.R('#fff4e4', 481, 100, 4, 6); P.R('#8a4a34', 482, 102, 2, 2); P.R('#c8643c', 467, 102, 14, 3); P.glow('#ffb45c', 476, 148, 66, 0.5);
      seats(544, 4, '#d0803c');
      /* the big board */
      hang(536, 40, 126, 44, (x, y) => { P.R('#101a34', x + 3, y + 3, 120, 38); jet(P, x + 6, y + 5, YEL); P.text('ARRIVALS', x + 24, y + 7, YEL); P.R('#3f5f94', x + 5, y + 15, 116, 1); const C = ['#8af0b0', '#ffe08a', '#ff9a8a', '#8af0b0'], N = ['HERE', 'SOON', 'LATE', 'HERE']; for (let q = 0; q < 4; q++) { const Y = y + 18 + q * 6; P.R('#c8d8f0', x + 7, Y + 1, 14, 3); P.R('#7f98c4', x + 26, Y + 1, 20 + (q * 11) % 24, 3); P.text(N[q], x + 86, Y, C[q]); } P.glow('#6fa8e8', x + 62, y + 22, 60, 0.25); });
      /* the toy and gift shop */
      P.R(OUT, 770, 104, 104, 88); P.R('#c8587a', 771, 105, 102, 16); P.R('#f08aa4', 771, 105, 102, 1); P.big('GIFTS', 804, 109, '#fff4e4', 1, true); for (const [x, ww] of [[776, 38], [836, 32]]) { P.R(OUT, x - 1, 125, ww + 2, 50); P.fadeV(x, 126, ww, 48, ['#ffd98a', '#ffeec0'], 4); P.R('#d8a060', x, 148, ww, 2); P.R('#d8a060', x, 172, ww, 2); P.poly('rgba(255,255,255,.35)', [x, 160, x + ww * 0.6, 126, x + ww * 0.8, 126, x, 172]); }
      const bear = (x, y, c) => { P.disc(c, x, y - 4, 4); P.disc(c, x, y - 10, 4); P.R(c, x - 5, y - 15, 3, 3); P.R(c, x + 2, y - 15, 3, 3); P.R('#f4dcb8', x - 1, y - 10, 3, 2); P.R(OUT, x - 2, y - 12, 1, 1); P.R(OUT, x + 2, y - 12, 1, 1); }; bear(785, 148, '#a86a3c'); bear(799, 148, '#7a8ac8'); P.R('#c8465a', 806, 136, 6, 12); P.disc('#bfe4f8', 785, 164, 6); P.R('#8a5a3a', 780, 169, 11, 3); P.R('#3f8a5a', 784, 162, 3, 5); P.R('#d8404a', 798, 156, 12, 13); P.R('#d8404a', 795, 157, 18, 4); P.star('#ffffff', 804, 163, 2); bear(846, 172, '#e8dcec'); P.box('#3f7ac8', 856, 162, 9, 10, OUT); P.R(YEL, 840, 138, 10, 10); P.R('#43946a', 854, 134, 10, 14); P.R('#7a3a54', 818, 122, 14, 70); P.R('#ffcf82', 820, 126, 10, 66); P.glow('#ffc46a', 822, 150, 64, 0.5); P.R('#8a3a54', 771, 176, 45, 16); P.R('#8a3a54', 834, 176, 39, 16);
      /* the red canoe under the roof, the clock, the luggage trolleys, gate 8 */
      P.R('#24395f', 248, -192, 1, 226); P.R('#24395f', 332, -192, 1, 226); P.poly(OUT, [230, 26, 244, 36, 336, 36, 350, 26, 340, 46, 326, 52, 254, 52, 240, 46]); P.poly('#c23c44', [233, 30, 245, 38, 335, 38, 347, 30, 338, 45, 325, 50, 255, 50, 242, 45]); P.R('#f07a6a', 246, 38, 88, 1); P.R('#8a2434', 254, 48, 72, 2); P.R('#ffe0a8', 258, 42, 64, 2);
      P.R('#24395f', 703, 46, 18, 3); P.disc(OUT, 712, 62, 15); P.disc('#e8eef6', 712, 62, 13); P.disc('#ffffff', 711, 61, 11); for (let q = 0; q < 12; q++) P.R('#35507e', 712 + Math.sin(q * PI / 6) * 10, 62 - Math.cos(q * PI / 6) * 10, 1, 1); P.ln('#20304f', 712, 62, 712, 54, 2); P.ln('#20304f', 712, 62, 718, 65, 2); P.R('#d8465a', 711, 61, 2, 2);
      for (let q = 0; q < 5; q++) { const x = 654 + q * 8; P.R('#8a9ab4', x, 164, 2, 24); P.R('#dce8f4', x, 164, 1, 24); P.R('#d8465a', x - 4, 162, 7, 3); P.R('#8a9ab4', x, 186, 18, 2); P.disc(OUT, x + 3, 189, 2); P.disc(OUT, x + 16, 189, 2); }
      P.R(OUT, 900, 118, 52, 74); P.R('#4a6a9c', 901, 119, 50, 72); P.R('#a8c8ea', 901, 119, 50, 1); P.R(YEL, 906, 123, 40, 13); P.big('GATE 8', 908, 126, '#20304f'); P.R('#1a2a4c', 908, 141, 36, 51); P.fadeV(910, 143, 32, 49, ['#9ad4f0', '#e8f6fc'], 5); P.R('#35507e', 925, 143, 2, 49); P.poly('rgba(255,255,255,.5)', [912, 186, 921, 146, 924, 146, 915, 186]);
      palm(20, 192, 26); palm(890, 192, 20); hazeV(P, '#28406e', 0.1, 0.3, 96, 96);
    };
    const live1 = (P, x, t) => { const u = (t * 0.12) % 760, X = x + u, Y = 70 - u * 0.06; P.R('#ffffff', X, Y, 16, 3); P.R('#d8404a', X, Y - 4, 3, 4); P.R('#b8cce0', X + 5, Y + 2, 6, 3); P.R('rgba(255,255,255,.5)', X - 34, Y + 1, 32, 1); };
    /* bags under the floor, and those who sort them */
    const under = (P, w, h) => {
      const r = rnd(5); P.fadeV(0, 0, w, h, ['#34486c', '#263456', '#1a2344', '#121836'], 22); for (let x = 0; x < w; x += 45) { P.R('#1a2546', x, 0, 2, h); P.R('#42597f', x + 2, 0, 1, h); } for (const y of [118, 236, 354]) { P.R(OUT, 0, y - 1, w, 9); P.R('#4c6490', 0, y, w, 7); P.R('#8fabd4', 0, y, w, 1); for (let x = 10; x < w; x += 45) P.R('#26355a', x, y + 3, 26, 2); }
      const belt = (x, y, ww, n) => { P.R(OUT, x, y - 1, ww, 11); P.R('#3a4668', x, y + 3, ww, 6); P.R('#22263a', x, y, ww, 3); for (let q = 4; q < ww; q += 9) P.disc('#8a9ab8', x + q, y + 6, 2); for (let q = 6; q < ww - 16; q += 18 + r(12)) { const c = BAG[n++ % 6], b = 10 + r(6), k = 8 + r(6); P.R(OUT, x + q - 1, y - k - 1, b + 2, k + 1); P.R(c, x + q, y - k, b, k); P.R(lit(c, 0.4), x + q, y - k, b, 1); P.R(lit(c, -0.3), x + q + b * 0.3, y - k, 1, k); P.R(OUT, x + q + b / 2 - 2, y - k - 3, 5, 2); } };
      belt(0, 34, w, 0); belt(0, 98, 260, 3); belt(330, 98, w - 330, 1); P.poly(OUT, [258, 98, 330, 34, 340, 34, 270, 107]); P.poly('#5c7298', [262, 98, 332, 36, 336, 36, 268, 104]);
      den(P, 24, 140, 130, 82, '#4a5a86', { floor: '#7a6a5a' }, (x, y) => { for (const [a, k, b, c, u] of [[8, 12, 22, 0, 0], [30, 20, 18, 1, 0], [49, 14, 24, 2, 0], [12, 26, 20, 3, 12], [52, 25, 18, 4, 14]]) { const Y = y - u; P.R(OUT, x + a - 1, Y - k - 1, b + 2, k + 1); P.R(BAG[c], x + a, Y - k, b, k); P.R(lit(BAG[c], 0.4), x + a, Y - k, b, 1); P.R(lit(BAG[c], -0.3), x + a, Y - k + 4, b, 1); } coon(P, x + 104, y, { hat: '#3f7ac8', left: 1 }); P.text('MINE?', x + 88, y - 46, '#ffe9a8'); });
      den(P, 206, 140, 104, 82, '#8a5a6a', { stripe: '#ffffff' }, (x, y) => { P.R(OUT, x + 8, y - 24, 40, 24); P.R('#c8a070', x + 9, y - 23, 38, 23); P.R('#8a6a48', x + 9, y - 12, 38, 1); for (let q = 0; q < 6; q++) P.R(['#ffffff', '#ff8aa0', '#8ad0ff'][q % 3], x + 12 + q * 6, y - 27 - q % 2 * 2, 4, 5); P.R(OUT, x + 60, y - 14, 34, 14); P.R('#c8465a', x + 61, y - 13, 32, 13); P.R('#ffe6a0', x + 74, y - 13, 6, 13); coon(P, x + 76, y - 13, {}); });
      den(P, 366, 140, 130, 82, '#3f7a80', {}, (x, y) => { for (let q = 0; q < 3; q++) { P.R(OUT, x + 6 + q * 28, y - 50, 26, 50); P.R('#5a9aa0', x + 7 + q * 28, y - 49, 24, 48); for (let k = 0; k < 3; k++) { P.box('#7abcc0', x + 9 + q * 28, y - 46 + k * 16, 20, 13); P.R(YEL, x + 25 + q * 28, y - 40 + k * 16, 2, 3); } } P.oval('#e8dcec', x + 108, y - 6, 9, 6); P.disc('#e8dcec', x + 100, y - 11, 5); P.R('#e8dcec', x + 96, y - 18, 2, 4); P.R('#e8dcec', x + 102, y - 18, 2, 4); P.text('Z', x + 108, y - 26, '#ffffff'); });
      belt(0, 272, w, 2); belt(0, 334, w, 4); den(P, 90, 374, 150, 40, '#5a4a7a', {}, (x, y) => { coon(P, x + 30, y, {}); coon(P, x + 60, y, { left: 1, hat: '#e09a34' }); P.R(OUT, x + 84, y - 12, 44, 12); P.R('#8a5a3a', x + 85, y - 11, 42, 11); });
      for (const x of [178, 336]) { P.R(OUT, x, 0, 10, h); P.R('#7a5aa0', x + 1, 0, 8, h); P.R('#b89ae0', x + 2, 0, 1, h); for (let y = 20; y < h; y += 60) { P.R(OUT, x - 2, y, 14, 7); P.R('#9a7ac8', x - 1, y + 1, 12, 5); } } shadeV(P, 0, 0, w, h, '#0c1230', 0, 0.35);
    };
    /* the floor: cream stone over steel, the bag belt runs along inside it */
    const tile = (P, t, tx, ty, i) => {
      const h = i.h, C = '#41598a'; if (t === 2) return void K.brick(P, tx, ty, i, '#3f86c8'); if (t === 7) return void K.shelf(P, tx, ty, i, '#8fa8cc', '#c8d8ec');
      P.R(C, 0, 0, 16, 16); P.R(lit(C, 0.16), 0, 0, 16, 1); P.R(lit(C, -0.34), 0, 15, 16, 1); if (tx % 2 === 0) { P.R(lit(C, -0.34), 0, 0, 1, 16); P.R(lit(C, 0.14), 1, 1, 1, 14); }
      if (ty === 13) { P.R('#182340', 0, 2, 16, 12); P.R('#2c3a5e', 0, 2, 16, 1); P.R('#5a6c92', 0, 11, 16, 2); P.R('#24262f', 0, 10, 16, 1); for (const q of [3, 11]) P.R('#94a6c8', q, 12, 2, 1); const k = K.hash(tx, 3) % 5; if (k < 3) { const c = mix(BAG[K.hash(tx, 1) % 6], '#26365c', 0.3), b = 7 + k * 2, y = 7 - k * 2; P.R(OUT, 2, y - 1, b + 2, 4 + k * 2); P.R(c, 3, y, b, 3 + k * 2); P.R(lit(c, 0.35), 3, y, b, 1); P.R(OUT, 5, y - 2, 4, 1); } if (tx % 4 === 0) { P.R(C, 0, 2, 3, 12); P.R(lit(C, 0.3), 0, 2, 1, 12); } }
      else if (h % 9 === 2) { P.R(lit(C, -0.42), 4, 5, 9, 6); for (let q = 5; q < 12; q += 2) P.R(lit(C, 0.12), q, 6, 1, 4); } else if (h % 7 === 3) { P.R(lit(C, 0.4), 12, 12, 1, 1); P.R(lit(C, 0.4), 3, 3, 1, 1); }
      if (i.l) P.R(lit(C, 0.4), 0, 0, 1, 16); if (i.r) P.R(lit(C, -0.5), 15, 0, 1, 16); if (i.d) P.R(lit(C, -0.5), 0, 14, 16, 2);
      if (i.u) { P.R('#f2ecdc', 0, 0, 16, 6); P.R('#ffffff', 0, 0, 16, 1); P.R('#d8d0c0', 0, 4, 16, 1); P.R(TEAL, 0, 5, 16, 2); P.R(lit(TEAL, 0.35), 0, 5, 16, 1); P.R('#182340', 0, 7, 16, 1); if (tx % 2 === 0) P.R('#c4b8a8', 0, 1, 1, 4); P.R('#ffffff', 3 + h % 8, 2, 4, 1); P.R('#e0d4c0', (h * 3) % 13, 3, 2, 1); }
    };
    /* a carousel: steel sides, rubber teeth, windows where the bags go by */
    const car = (c0, r0, c1, dir) => { const w = (c1 - c0 + 1) * 16, h = (12 - r0) * 16; return { at: [c0, r0, c1, 11], m: [2, 2, 2, 0], paint(P) {
      P.R(OUT, -2, 0, w + 4, h); P.R('#8fa2c0', -1, 1, w + 2, h - 1); P.R('#d8e6f6', -1, 1, w + 2, 1); P.R('#2a3148', 0, 4, w, 5); for (let q = 1; q < w; q += 6) P.R('#4c5876', q, 4, 4, 5); P.R('#e8f0fa', -1, 9, w + 2, 2); P.R('#6a7c9c', -1, h - 4, w + 2, 4); P.R(OUT, -1, h - 5, w + 2, 1);
      for (let q = 0; q + 31 < w + 1; q += 32) { P.R(OUT, q + 4, 13, 25, h - 22); P.R('#17213c', q + 5, 14, 23, h - 24); } P.R(YEL, -1, h - 8, w + 2, 2); for (let q = 0; q < w; q += 8) P.R(OUT, q, h - 8, 4, 2);
    }, live(P, t) { for (let q = 0; q + 31 < w + 1; q += 32) P.clip(q + 5, 14, 23, h - 24, () => { for (let k = 0; k < 2; k++) { const u = ((t * 0.35 * dir + k * 22 + q * 0.7) % 44 + 44) % 44 - 14, c = BAG[(k + q / 32) % 6 | 0], hh = Math.min(13, h - 26), X = q + 5 + u, Y = h - 10 - hh; P.R(c, X, Y, 13, hh); P.R(lit(c, 0.4), X, Y, 13, 1); P.R(OUT, X + 4, Y - 1, 5, 1); } }); } }; };
    const dress = [
      { at: [66, 5, 68, 5], m: [6, 84, 6, 24], paint(P, w) {   /* the arrivals board he can stand on */
        for (const q of [2, w - 4]) { P.R(OUT, q, -84, 3, 84); P.R('#8fa8cc', q + 1, -84, 1, 84); } P.R(OUT, -6, 0, w + 12, 38); P.R('#8fa8cc', -5, 0, w + 10, 5); P.R('#e8f2fc', -5, 0, w + 10, 1); P.R('#5a7098', -5, 4, w + 10, 1); P.R('#101a34', -4, 6, w + 8, 30); jet(P, 0, 9, YEL); P.text('LANDED', 18, 10, YEL); for (let q = 0; q < 3; q++) { P.R('#6a84b4', 0, 19 + q * 6, 12, 3); P.R('#9ab4dc', 15, 19 + q * 6, 16 - q * 3, 3); P.R(['#8af0b0', '#8af0b0', '#ffb08a'][q], 40, 19 + q * 6, 10, 3); }
      } },
      car(88, 10, 95, -1), car(113, 10, 119, 1), car(166, 9, 175, -1),
      { at: [97, 3, 101, 6], m: [3, 50, 3, 3], paint(P, w, h) {   /* the lost and found chute */
        P.R(OUT, 10, -50, w - 20, 52); P.R('#7f94b8', 11, -50, w - 22, 52); P.R('#c4d6ee', 11, -50, 3, 52); P.R('#54688e', w - 18, -50, 6, 52); for (let y = -44; y < 0; y += 14) { P.R('#54688e', 11, y, w - 22, 2); P.R('#c4d6ee', 11, y + 2, w - 22, 1); }
        P.R(OUT, -1, 0, w + 2, h + 1); P.R('#92a8cc', 0, 0, w, h); P.R('#e4f0fc', 0, 0, w, 2); P.R('#c4d6ee', 0, 0, 2, h); P.R('#5c7098', w - 4, 0, 4, h); for (const q of [16, 32, 48, 64]) { P.R('#6c82aa', q, 2, 1, h - 2); P.R('#b4c8e6', q + 1, 2, 1, h - 2); } for (const y of [16, 32, 48]) { P.R('#6c82aa', 0, y, w, 1); P.R('#b4c8e6', 0, y + 1, w, 1); } P.R(OUT, 7, 7, w - 14, 24); P.R('#24385e', 8, 8, w - 16, 22); P.R(YEL, 8, 8, w - 16, 2); P.text('LOST AND', 14, 13, '#ffffff'); P.text('FOUND', 20, 21, YEL); P.R(OUT, 54, 20, 9, 7); P.R('#d8465a', 55, 21, 7, 5); P.R('#d8465a', 57, 19, 3, 1);
        P.R(OUT, -3, h - 5, w + 6, 8); for (let q = -2; q < w + 2; q += 4) P.R(((q + 2) >> 2) % 2 ? '#2a2c40' : YEL, q, h - 4, 4, 5); P.R('rgba(255,255,255,.4)', -2, h - 4, w + 4, 1);
      } },
      { at: [209, 3, 211, 3], m: [8, 60, 8, 14], paint(P, w) {   /* the big welcome sign */
        for (const q of [0, w - 2]) { P.R(OUT, q - 1, -60, 4, 60); P.R('#8fa8cc', q, -60, 2, 60); } P.R(OUT, -8, 0, w + 16, 28); P.R('#f2ecdc', -7, 0, w + 14, 4); P.R('#ffffff', -7, 0, w + 14, 1); P.R('#1f9a70', -7, 5, w + 14, 22); P.R('#5cd0a0', -7, 5, w + 14, 1); P.R('#146a50', -7, 25, w + 14, 2); P.big('WELCOME', 3, 10, '#ffffff'); P.R('#a8f0cc', 3, 20, 42, 1); for (const q of [-4, w + 2]) P.R(YEL, q, 9, 2, 13);
      } },
      { at: [252, 7, 255, 8], m: [2, 14, 1, 1], paint(P, w, h) {   /* the left-luggage lockers, and the counter they stand on */
        P.R(OUT, -1, 0, w + 2, h); P.R('#3f8a96', 0, 0, w, h); P.R('#8ad4d8', 0, 0, w, 2); P.R('#285e6c', w - 2, 2, 2, h - 2); P.R('#1c3a4c', 16, 16, 46, 16); P.R('#0f2434', 16, 16, 46, 2); for (const q of [0, 16, 32, 48]) { P.box('#57a8b0', q + 1, 4, 13, 11); P.R(YEL, q + 10, 8, 2, 3); } P.box('#57a8b0', 1, 18, 13, 12); P.R(YEL, 11, 22, 2, 3); P.R(OUT, 18, 22, 14, 10); P.R('#d8465a', 19, 23, 12, 9); P.R('#ff9a9a', 19, 23, 12, 1); P.R(OUT, 6, -10, 20, 10); P.R('#e09a34', 7, -9, 18, 9); P.R('#ffd08a', 7, -9, 18, 1); P.R(OUT, 13, -13, 6, 3);
      } },
      { at: [252, 9, 258, 9], m: [2, 0, 2, 32], paint(P, w) { P.R(OUT, -2, -1, w + 4, 17); P.R('#f2ecdc', -1, 0, w + 2, 5); P.R('#ffffff', -1, 0, w + 2, 1); P.R('#8fa2c0', -1, 5, w + 2, 10); P.R('#d8e6f6', -1, 6, w + 2, 1); for (let q = 4; q < w; q += 8) P.R('#6a7c9c', q, 8, 4, 5); for (const q of [3, w - 9]) { P.R(OUT, q, 16, 7, 32); P.R('#8fa2c0', q + 1, 16, 5, 32); P.R('#d8e6f6', q + 1, 16, 1, 32); } } }
    ];
    LOOK['8-1'] = {
      ground: '#3a4f7c', top: '#f2ecdc', brick: '#3f86c8', sky: sky, air: 'dust',
      layers: [{ p: 0.03, w: 760, y: -340, h: 460, paint: clouds, live: live1 }, { p: 0.07, w: 820, y: 14, h: 160, paint: far }, { p: 0.17, w: 1000, y: 36, h: 156, paint: apron }, { p: 0.5, w: 960, y: -400, h: 592, over: '#1e2f56', paint: hall }],
      shafts: [{ p: 0.5, w: 960, list: [[40, -120, 190, 70, 110, '#ffe6b0', 0.16], [330, -120, 190, 60, 110, '#ffe6b0', 0.13], [610, -120, 190, 80, 110, '#ffe6b0', 0.15], [800, -120, 190, 40, 110, '#ffe6b0', 0.12]] }],
      tile: tile, caps: ['#f2ecdc', '#ffffff', TEAL, 5], under: { w: 540, paint: under }, spring: ['#d8465a', '#ffe0a0', '#3f7ac8'], dress: dress
    };
  }

  /* ======================= 8-2 THE SUBWAY RUSH: stations and tunnels cut open, and between them the golden valley under the long bridge ======================= */
  {
    const CON = '#5a5672', GOLD = '#ffc93c', RED = '#d8384a', LEAF = ['#e8883a', '#d85a3a', '#f0b43c', '#c8403c', '#b8a03c', '#7a9a48'];
    const sky = (P, w) => { P.fadeV(0, -400, w, 592, [[0, '#3470c0'], [0.6, '#5a9cdc'], [0.76, '#9ccbea'], [0.88, '#ffe8c4'], [0.95, '#ffcf98'], [1, '#ffb884']], 44); sun(P, Math.round(w * 0.74), 74, 13, '#ffd070'); };
    const clouds = (P) => { const C = ['#c8a8c8', '#f4d8d0', '#fff6e8']; S.cloud(P, 90, 62, 34, C, 3); S.cloud(P, 300, 84, 48, C, 5); S.cloud(P, 500, 50, 30, C, 6); S.cloud(P, 640, 92, 40, C, 8); S.cloud(P, 190, -70, 56, C, 9); S.cloud(P, 560, -130, 64, C, 4); S.cloud(P, 380, -230, 48, C, 7); S.streaks(P, 740, 96, 26, 'rgba(255,240,220,.6)', 9, 3); };
    const far = (P, w) => { city(P, w, 140, { cols: ['#a08cb4', '#b49cb8', '#9088b4', '#c4a8b4', '#a898c0'], min: 12, max: 72, seed: 12, waves: 2, shift: 0.4, gap: [[508, 24]], rim: '#ffe4c8', sky: '#ffd8b8', lit: '#fff0c0', how: 0.12 }); giant(P, 520, 140, 122, '#b8a0bc', { rim: '#ffeed8' }); hazeV(P, '#ffdcb8', 0.18, 0.6, 16, 130); };
    const crowns = (P, w, y, n, size, cols, out, seed) => { const r = rnd(seed); for (let i = 0; i < n; i++) { const x = (i + r(0.8)) * w / n, h = size * r(0.75, 1.2); S.tree(P, x, y + r(8), h, cols[Math.floor(r(cols.length))], { out: out, trunk: '#6a4a50', seed: i + seed }); } };
    const hills = (P, w) => {
      S.ridge(P, w, 128, [[9, 1, 0.4], [4, 3, 1]], '#b0909c', 200, { rim: '#f4ccb0', fade: '#c89c8c' }); const r = rnd(6); for (let i = 0; i < 90; i++) { const x = r(w), y = 134 + r(40), k = 5 + r(5); P.disc(mix(LEAF[i % 6], '#a88898', 0.55), x, y, k); P.disc(mix(LEAF[i % 6], '#ffd8b0', 0.45), x - 1, y - 2, k * 0.55); }
      hazeV(P, '#f8c8a4', 0.15, 0.3, 110, 90);
    };
    /* the valley: a river, an old brick works, the arched bridge that crosses it, houses on the rim */
    const valley = (P, w) => {
      S.ridge(P, w, 152, [[12, 1, 2.2], [5, 3, 0]], '#9a6a58', 200, { rim: '#e8b070', fade: '#7a5058' });
      crowns(P, w, 168, 30, 34, LEAF.map((c) => mix(c, '#a07880', 0.32)), '#7a4c58', 3);
      P.poly('#5a88b0', [330, 192, 360, 172, 420, 164, 440, 158, 452, 158, 446, 168, 412, 178, 470, 192]); P.poly('#a8d0e0', [344, 192, 372, 174, 424, 165, 444, 160, 446, 162, 428, 168, 392, 178, 400, 192]); for (let q = 0; q < 14; q++) P.R('#fff0d0', 366 + (q * 23) % 60, 168 + (q * 7) % 22, 6, 1);
      /* the bridge far across: steel arches, stone piers */
      const B = '#6a7a8c', Y = 116; P.R(OUT, 520, Y - 1, 300, 8); P.R('#a8a4ac', 520, Y, 300, 3); P.R('#ffe8cc', 520, Y, 300, 1); P.R('#7a7888', 520, Y + 3, 300, 3); for (let q = 0; q < 300; q += 6) P.R('#8a8896', 520 + q, Y - 5, 1, 5); P.R('#8a8896', 520, Y - 5, 300, 1);
      for (let k = 0; k < 4; k++) { const x = 520 + k * 75; P.R(OUT, x - 1, Y + 6, 12, 80); P.R('#9a8c94', x, Y + 6, 10, 80); P.R('#e0c4b4', x, Y + 6, 2, 80); P.R('#74687a', x + 7, Y + 6, 3, 80); for (let q = 0; q < 64; q++) { const u = Math.sin((q + 0.5) / 64 * PI), a = Math.round(34 - u * 26); P.R(OUT, x + 10 + q, Y + 6 + a - 2, 1, 7); P.R(B, x + 10 + q, Y + 6 + a - 1, 1, 5); P.R('#c8ccd0', x + 10 + q, Y + 6 + a - 1, 1, 1); if (q % 8 === 4) { P.R(OUT, x + 10 + q - 1, Y + 6, 3, a - 1); P.R(B, x + 10 + q, Y + 6, 1, a - 1); } } }
      /* the brick works with its chimney */
      P.R(OUT, 168, 92, 14, 90); P.poly('#b8604a', [170, 182, 171, 93, 179, 93, 181, 182]); P.R('#e89a78', 171, 93, 2, 88); P.R('#f4e0c8', 170, 97, 10, 3); P.R('#8a4438', 169, 91, 12, 3); P.R(OUT, 82, 139, 132, 44); P.R('#b06450', 83, 146, 130, 36); for (let y = 150; y < 182; y += 4) P.R('#94503e', 83, y, 130, 1); for (let k = 0; k < 5; k++) { const x = 83 + k * 26; P.poly(OUT, [x - 1, 147, x + 7, 133, x + 27, 147]); P.poly('#6a5064', [x, 146, x + 7, 135, x + 25, 146]); P.poly('#ffd8a0', [x + 1, 145, x + 7, 136, x + 7, 145]); P.R('#4a3448', x + 6, 158, 14, 16); P.R('#ffcf82', x + 7, 159, 12, 14); P.R('#4a3448', x + 12, 158, 2, 16); }
      crowns(P, w, 190, 26, 40, LEAF.map((c) => mix(c, '#8a5a70', 0.16)), '#6a3848', 8);
      hazeV(P, '#e4b0a0', 0.34, 0.26, 90, 102);
    };
    /* near: the tops of the trees go by under the rail; a pole now and then */
    const near = (P, w) => {
      const r = rnd(4); for (let i = 0; i < 40; i++) { const x = i * w / 40 + r(10), k = 14 + r(10), y = 186 + r(8), c = mix(LEAF[Math.floor(r(6))], '#5a3a5a', 0.42); P.disc(lit(c, -0.45), x, y, k + 1); P.disc(lit(c, -0.12), x, y, k); P.disc(lit(c, 0.08), x - k * 0.25, y - k * 0.3, k * 0.6); for (let q = 0; q < 14; q++) P.R(q % 2 ? lit(c, 0.28) : lit(c, -0.35), x - k * 0.7 + r(k * 1.4), y - k * 0.9 + r(k), 2, 1); }
      for (const x of [60, 380, 700]) { P.R(OUT, x - 1, 40, 5, 152); P.R('#5a5a78', x, 40, 3, 152); P.R('#c8b8c0', x, 40, 1, 152); P.R(OUT, x - 1, 45, 40, 3); P.R('#7a7a98', x, 46, 38, 1); P.ln('#5a5a78', x + 2, 62, x + 26, 47); P.R('#7ad0a0', x + 34, 48, 3, 5); }
      hazeV(P, '#6a4870', 0.05, 0.2, 150, 42);
    };

    /* ---- under the street: what the station and the tunnels are cut out of. y0: the street's level, y1: where the earth ends ---- */
    const earth = (P, w, y0, y1, seed) => {
      const r = rnd(seed); P.fadeV(0, y0, w, y1 - y0, ['#8a5a44', '#74484a', '#5a3a50'], 16); for (let i = 0; i < w * (y1 - y0) / 900; i++) { const x = r(w), y = y0 + 8 + r(y1 - y0 - 14), k = 2 + r(5); P.oval('#3e2840', x, y + 1, k + 1, k * 0.7 + 1); P.oval(['#9a7a6c', '#8a7080', '#b08a70'][i % 3], x, y, k, k * 0.7); P.R('rgba(255,236,210,.4)', x - k * 0.4, y - k * 0.4, k * 0.6, 1); }
      for (const y of [y0 + 30, y1 - 24]) { P.R(OUT, 0, y, w, 7); P.R('#c87a48', 0, y + 1, w, 5); P.R('#ffc896', 0, y + 2, w, 1); P.R('#8a4a30', 0, y + 5, w, 1); for (let x = 40 + seed * 7 % 30; x < w; x += 110) { P.R(OUT, x, y - 2, 10, 11); P.R('#e09058', x + 1, y - 1, 8, 9); P.R('#ffdcb0', x + 1, y - 1, 8, 1); } }
      const b = (x, y) => { P.oval('#f4e8d0', x, y, 6, 5); P.R(OUT, x - 3, y - 1, 2, 2); P.R('#f4e8d0', x + 5, y + 1, 5, 3); for (let q = 0; q < 6; q++) { P.R('#e8d8bc', x + 12 + q * 5, y - 2 + (q % 2), 3, 2); P.R('#e8d8bc', x + 13 + q * 5, y, 1, 7 - Math.abs(q - 2)); } }; b(w * 0.3, y1 - 40); b(w * 0.8, y0 + 56);
      P.R(OUT, 0, y0 - 2, w, 8); P.R('#6a6478', 0, y0 - 1, w, 6); P.R('#cfc4cc', 0, y0 - 1, w, 2); for (let x = 0; x < w; x += 24) P.R('#ffd98a', x, y0 + 2, 12, 1);
    };
    const street = (P, w, y, seed) => { const C = ['#d88a70', '#8fb8d8', '#e8c890', '#a8c890', '#c89ac0'], R = ['#7a4a4a', '#4a5a80', '#5a4458', '#4a6a62']; for (let x = 24, k = seed; x + 100 < w; x += 156, k++) { S.house(P, x, y, 88, 42, C[k % 5], { roof: R[k % 4], door: ['#3f7ac0', '#d8703c', '#3f8a5a'][k % 3], bed: ['#ff8ab0', '#ffd35c'], lit: k % 2 === 0 }); S.tree(P, x + 122, y, 58, LEAF[k % 5], { seed: k }); } for (let x = 10; x < w; x += 170) S.lamp(P, x, y, 40, true, '#4a4660'); if (w > 300) S.car(P, 200, y, '#3f8ac0'); };
    /* a station: glazed tiles, columns, lamps. c: [wall, band, columns], name */
    const station = (P, w, C, name, seed) => {
      const Y0 = -120; street(P, w, Y0, seed); earth(P, w, Y0, 6, seed);
      P.R(OUT, 0, 4, w, 188); P.fadeV(0, 24, w, 168, [lit(C[0], 0.14), C[0], lit(C[0], -0.12)], 9); P.R('#4c4660', 0, 5, w, 17); P.R('#8a82a0', 0, 5, w, 1); P.R('#2c2840', 0, 21, w, 3); for (let x = 0; x < w; x += 32) P.R('#2c2840', x, 6, 2, 15);
      for (let y = 24; y < 186; y += 8) P.R('rgba(30,20,60,.13)', 0, y, w, 1); for (let y = 24, n = 0; y < 186; y += 8, n++) for (let x = n % 2 * 8; x < w; x += 16) { P.R('rgba(30,20,60,.13)', x, y, 1, 8); if (K.hash(x, y) % 9 === 0) P.R('rgba(255,255,255,.14)', x + 1, y + 1, 15, 7); }
      P.R(OUT, 0, 60, w, 24); P.R(C[1], 0, 61, w, 22); P.R(lit(C[1], 0.4), 0, 61, w, 1); P.R('#ffe9a8', 0, 63, w, 1); P.R('#ffe9a8', 0, 80, w, 1); for (let x = 38; x + 90 < w; x += 104) P.big(name, x + Math.round((91 - name.length * 12) / 2), 65, '#fff6e0', 2);
      P.R(OUT, 0, 129, w, 63); P.fadeV(0, 130, w, 62, [lit(C[1], -0.28), lit(C[1], -0.42), lit(C[1], -0.55)], 7); P.R(lit(C[1], 0.12), 0, 130, w, 1); for (let x = 0; x < w; x += 16) P.R('rgba(10,6,30,.22)', x, 131, 1, 61); for (let y = 138; y < 190; y += 8) P.R('rgba(10,6,30,.18)', 0, y, w, 1);
      /* posters, a map, a clock, benches, a machine */
      const post = (x, c, f) => { P.R(OUT, x - 1, 90, 30, 38); P.R('#f4ecdc', x, 91, 28, 36); P.R(c, x + 2, 93, 24, 26); f(x + 2, 93); P.R('#8a8098', x + 5, 121, 18, 1); P.R('#8a8098', x + 8, 124, 12, 1); };
      post(42, '#3f8ad0', (x, y) => { P.disc('#ffe9a8', x + 17, y + 7, 4); P.R('#2f5f94', x, y + 18, 24, 8); P.poly('#ffffff', [x + 5, y + 18, x + 11, y + 6, x + 11, y + 18]); P.R('#8a5a3a', x + 4, y + 18, 13, 3); }); post(80, '#f0b43c', (x, y) => { P.poly('#d8465a', [x + 4, y + 24, x + 12, y + 6, x + 20, y + 24]); P.R('#fff4e0', x + 8, y + 16, 9, 2); P.disc('#fff4e0', x + 12, y + 5, 2); });
      P.R(OUT, 140, 88, 60, 40); P.R('#fff8ea', 141, 89, 58, 38); P.ln('#d8465a', 146, 116, 164, 116, 2); P.ln('#d8465a', 164, 116, 180, 98, 2); P.ln('#d8465a', 180, 98, 194, 98, 2); P.ln('#3f8ad0', 150, 94, 176, 120, 2); P.ln('#43946a', 168, 92, 168, 122, 2); for (const [a, b] of [[150, 116], [164, 116], [172, 107], [186, 98], [168, 95], [156, 100]]) { P.disc(OUT, a, b, 2); P.R('#ffffff', a - 1, b - 1, 2, 2); }
      if (w > 330) { P.R(OUT, 236, 100, 34, 92); P.R(RED, 237, 101, 32, 90); P.R('#ff9a8a', 237, 101, 32, 1); P.R('#2a2038', 240, 106, 19, 56); for (let k = 0; k < 4; k++) { for (let q = 0; q < 3; q++) P.box(['#ffc93c', '#6fd0ea', '#7ad08a', '#ff9ab8'][(k + q) % 4], 242 + q * 6, 110 + k * 13, 4, 8); P.R('#8a82a0', 240, 119 + k * 13, 19, 1); } P.R('#ffe9a8', 262, 118, 4, 9); P.R('#2a2038', 241, 170, 26, 10); P.glow('#ffb8a0', 250, 134, 40, 0.3); post(300, '#8a5ac0', (x, y) => { P.disc('#ffe9a8', x + 12, y + 12, 8); P.star('#ff8ab0', x + 12, y + 12, 4); }); }
      for (const x of w > 330 ? [58, 352] : [58]) { P.R(OUT, x - 1, 171, 72, 6); P.R('#c88a50', x, 172, 70, 4); P.R('#ffd09a', x, 172, 70, 1); P.R(OUT, x - 1, 158, 72, 7); P.R('#b07844', x, 159, 70, 5); P.R('#ffd09a', x, 159, 70, 1); for (const q of [6, 60]) P.R('#3a3450', x + q, 160, 4, 32); }
      for (let x = 24; x < w; x += 104) { P.R(OUT, x - 1, 22, 16, 170); P.R(C[2], x, 22, 14, 170); P.R(lit(C[2], 0.35), x, 22, 3, 170); P.R(lit(C[2], -0.35), x + 10, 22, 4, 170); for (let y = 32; y < 190; y += 10) P.R(lit(C[2], -0.22), x, y, 14, 1); P.R(OUT, x - 4, 22, 22, 8); P.R(lit(C[2], 0.2), x - 3, 23, 20, 6); P.R(lit(C[2], 0.5), x - 3, 23, 20, 1); P.R(lit(C[2], -0.5), x - 2, 186, 18, 6); }
      for (let x = 76; x < w; x += 104) { P.R(OUT, x - 27, 26, 54, 6); P.R('#fff6d8', x - 26, 27, 52, 4); P.R('#8a82a0', x - 26, 26, 52, 1); P.glow('#fff0c0', x, 32, 70, 0.55, 60); }
      shadeV(P, 0, 120, w, 72, '#160e30', 0, 0.28);
    };
    /* the wall of the tunnel that rushes by: painted once, then slid */
    let strip = null, other = null;
    const pic = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), R = (k, x, y, a, b) => { g.fillStyle = k; for (const d of [0, -w, w]) g.fillRect(Math.round(x + d), Math.round(y), Math.round(a), Math.round(b)); }; f(g, R); return c; };
    const wall = () => strip || (strip = pic(720, 96, (g, R) => {
      const G = ['#2c2a50', '#282648', '#232142', '#1e1c3a', '#191734']; for (let y = 0; y < 96; y++) R(G[Math.min(4, Math.floor((y + (y % 2) * 6) / 20))], 0, y, 720, 1);
      for (let x = 0; x < 720; x += 40) { R('#161430', x, 0, 7, 96); R('#3e3a68', x, 0, 1, 96); R('#100e26', x + 7, 0, 2, 96); } for (const [y, c] of [[10, '#4a4270'], [14, '#3a5a78'], [18, '#6a4260']]) { R('#100e26', 0, y + 1, 720, 2); R(c, 0, y, 720, 1); } for (let x = 20; x < 720; x += 40) R('#5a5284', x, 8, 3, 13);
      /* lamps */ for (let x = 60; x < 720; x += 144) { const q = g.createRadialGradient(x, 28, 0, x, 28, 64); q.addColorStop(0, 'rgba(255,196,110,.55)'); q.addColorStop(0.4, 'rgba(255,170,90,.18)'); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(x - 64, 0, 128, 96); R(OUT, x - 6, 24, 13, 7); R('#ffe6a0', x - 5, 25, 11, 5); R('#ffffff', x - 3, 26, 7, 2); }
      /* a platform nobody uses any more */ R('#0e0c22', 220, 34, 160, 62); R('#3a5a62', 222, 36, 156, 44); for (let x = 222; x < 378; x += 8) R('#2e4a54', x, 36, 1, 44); for (let y = 42; y < 80; y += 6) R('#2e4a54', 222, y, 156, 1); R('#b89a68', 250, 44, 96, 14); R('#5a3a3a', 252, 46, 92, 10); for (let x = 258; x < 340; x += 7) R('#e0c890', x, 49, 4, 4); R('#5a4a5a', 222, 80, 156, 4); R('#8a7a80', 222, 80, 156, 1); R('#2a2040', 300, 72, 40, 2); R('#2a2040', 304, 74, 2, 6); R('#2a2040', 334, 74, 2, 6);
      /* a signal, a ladder in its niche, a door */ R('#0e0c22', 452, 40, 11, 26); R('#5ae08a', 455, 56, 5, 5); R('#5a2a38', 455, 44, 5, 5); R('#0e0c22', 520, 30, 26, 66); for (let y = 34; y < 96; y += 7) R('#6a628a', 526, y, 14, 1); R('#6a628a', 526, 30, 1, 66); R('#6a628a', 539, 30, 1, 66); R('#0e0c22', 628, 46, 26, 50); R('#4a3a5a', 630, 48, 22, 48); R('#ffc93c', 646, 72, 2, 2);
      R('#3a3666', 0, 84, 720, 2); R('#141230', 0, 86, 720, 10);
    }));
    const twin = () => other || (other = pic(420, 64, (g, R) => { g.clearRect(0, 0, 420, 64); g.fillStyle = OUT; g.fillRect(4, 0, 412, 64); g.fillStyle = '#5c5e80'; g.fillRect(5, 1, 410, 62); g.fillStyle = '#8486a4'; g.fillRect(5, 1, 410, 1); g.fillStyle = '#8a3448'; g.fillRect(5, 38, 410, 4); for (let x = 14; x < 400; x += 24) { g.fillStyle = '#1b1832'; g.fillRect(x - 1, 9, 18, 18); g.fillStyle = '#a07a58'; g.fillRect(x, 10, 16, 16); g.fillStyle = '#c09a6c'; g.fillRect(x, 10, 16, 3); if (x % 5 < 3) { g.fillStyle = '#4a3850'; g.fillRect(x + 5, 18, 6, 8); g.fillRect(x + 6, 14, 4, 4); } } }));
    /* a tunnel: earth over it, its arch at both ends, inside it the wall that rushes by */
    const tunnel = (c0, c1, seed) => { const w = (c1 - c0 + 1) * 16; return { at: [c0, 0, c1, 11], deco: true, m: [14, 400, 14, 0], paint(P) {
      const Y0 = -120; street(P, w, Y0, seed); earth(P, w, Y0, 66, seed); P.R('#1e1c3a', 0, 96, w, 96);
      for (const s of [0, 1]) { const x = s ? w - 2 : -14; P.R(OUT, x - 1, -124, 18, 316); P.R('#a49cb4', x, -123, 16, 315); P.R('#e8dce0', x, -123, 3, 315); P.R('#6a6484', x + 11, -123, 5, 315); for (let y = -110; y < 190; y += 22) P.R('#7c7694', x, y, 16, 1); P.R(OUT, x - 3, -128, 22, 7); P.R('#c4bccc', x - 2, -127, 20, 5); }
    }, live(P, t, B) {
      const g = P.g, k = wall(), off = K.mod(t * 3.2, 720); P.clip(2, 96, w - 4, 96, () => {
        const a = Math.max(0, Math.floor(-(g.getTransform ? 0 : 0) / 720)); for (let x = -off; x < w; x += 720) g.drawImage(k, Math.round(x), 96);
        if (!B.lite) { const o = twin(), X = w - K.mod(t * 7, 2600); if (X > -440 && X < w) { g.globalAlpha = 0.85; g.drawImage(o, Math.round(X), 126); g.globalAlpha = 1; } for (let q = 0; q < 6; q++) { const Y = 104 + (q * 37) % 80, L = 40 + q * 13, u = w - K.mod(t * (9 + q) + q * 190, w + 200); P.R('rgba(200,190,255,.16)', u, Y, L, 1); } }
        const G = g.createLinearGradient(0, 160, 0, 192); G.addColorStop(0, 'rgba(12,8,30,0)'); G.addColorStop(1, 'rgba(12,8,30,.5)'); g.fillStyle = G; g.fillRect(0, 160, w, 32);
      });
    } }; };
    /* between two cars: the track goes by far down there */
    const gaps = pits([[22, 23], [33, 35], [48, 49], [59, 60], [73, 74], [87, 89], [112, 115], [126, 129], [140, 142], [154, 155], [168, 170], [182, 184], [193, 195], [206, 208], [220, 224], [246, 250], [257, 260]], (P, w, h) => {
      P.fadeV(0, 0, w, h, ['#3a2f4c', '#2a2140', '#1a1430', '#0e0a20'], 9); P.R('rgba(10,6,24,.5)', 0, 0, 3, h); P.R('rgba(10,6,24,.5)', w - 3, 0, 3, h); P.R(OUT, 0, 11, w, 7); P.R('#6a6880', 0, 12, w, 4); P.R('#b8b4c8', 0, 12, w, 1); P.R(OUT, w / 2 - 6, 9, 12, 11); P.R('#8a869c', w / 2 - 5, 10, 10, 9); P.R('#d8d4e4', w / 2 - 5, 10, 10, 1);
    }, function (P, t) { const w = (this.at[2] - this.at[0] + 1) * 16; P.clip(0, 26, w, 22, () => { const o = K.mod(t * 5, 14); for (let x = -o; x < w; x += 14) { P.R('#4a3440', x, 37, 8, 4); P.R('#6a4a50', x, 37, 8, 1); } P.R('#0e0a20', 0, 32, w, 5); P.R('#9a96b0', 0, 33, w, 2); P.R('#e8e4f4', 0, 33, w, 1); }); });
    const deck = { at: [135, 0, 161, 4], deco: true, m: [0, 60, 0, 0], paint(P, w) {   /* the road on top of the bridge: its rail and its lamps */
      for (let x = 0; x < w; x += 8) { P.R('#4a6a72', x, 66, 2, 14); P.R('#9ac0b8', x, 66, 1, 14); } P.R(OUT, 0, 64, w, 4); P.R('#6a9a94', 0, 65, w, 2); P.R('#c8ece0', 0, 65, w, 1); for (let x = 40; x < w; x += 130) S.lamp(P, x, 80, 34, true, '#3f5f66');
    }, live(P, t, B) { const w = this.wide; P.clip(0, 40, w, 40, () => { for (let q = 0; q < (B.lite ? 1 : 3); q++) { const s = q % 2 ? 1 : -1, u = K.mod(s * t * (1.4 + q * 0.3) + q * 260, w + 240) - 100, c = ['#c8465a', '#e8b03c', '#3f8ac0'][q]; P.R(OUT, u - 1, 66, 40, 11); P.R(c, u, 67, 38, 9); P.R(OUT, u + 7, 59, 23, 9); P.R('#a8d8f0', u + 8, 60, 21, 7); P.R(lit(c, 0.4), u, 67, 38, 1); P.R(OUT, u + 6, 74, 7, 6); P.R(OUT, u + 26, 74, 7, 6); } }); }, wide: 27 * 16 };
    const tile = (P, t, tx, ty, i) => {
      const h = i.h; if (t === 2) return void K.brick(P, tx, ty, i, '#c8503c'); if (t === 7) return void K.shelf(P, tx, ty, i, '#7a86a8', '#a8b4d0');
      if (ty <= 5 && tx >= 134 && tx <= 162) {   /* the road deck: green steel, rivets, asphalt on top */
        const C = '#3f7a74'; P.R(C, 0, 0, 16, 16); P.R('#6a6478', 0, 0, 16, 4); P.R('#d8d0d8', 0, 0, 16, 1); P.R(OUT, 0, 4, 16, 1); P.R(lit(C, 0.4), 0, 5, 16, 1); P.poly(lit(C, -0.3), tx % 2 ? [0, 6, 3, 6, 16, 13, 13, 13] : [13, 6, 16, 6, 3, 13, 0, 13]); P.R(lit(C, 0.2), 0, 13, 16, 3); P.R(lit(C, 0.5), 0, 13, 16, 1); P.R(OUT, 0, 15, 16, 1); for (const q of [2, 10]) P.R('#c8f0dc', q, 14, 1, 1); return; }
      if (ty <= 5) {   /* the lining of the tunnel: rings of concrete, a light now and then */
        const C = CON; P.R(C, 0, 0, 16, 16); P.R(lit(C, (h % 5 - 2) * 0.03), 1, 1, 14, 14); if (tx % 3 === 0) { P.R(lit(C, -0.4), 0, 0, 2, 16); P.R(lit(C, 0.25), 2, 0, 1, 16); } if (i.u) { P.R(OUT, 0, 0, 16, 1); P.R(lit(C, 0.35), 0, 1, 16, 2); P.R(lit(C, -0.3), 0, 3, 16, 1); }
        if (h % 6 === 1) P.R(lit(C, -0.3), 4 + h % 6, 6, 6, 1); if (i.d) { P.R(lit(C, 0.22), 0, 9, 16, 5); P.R(lit(C, 0.5), 0, 9, 16, 1); P.R(lit(C, -0.45), 0, 14, 16, 2); if (tx % 3 === 1) { P.R('#ffc93c', 4, 11, 4, 2); P.R('#2a2440', 8, 11, 4, 2); } } if (i.l) P.R(lit(C, 0.4), 0, 0, 1, 16); if (i.r) P.R(lit(C, -0.5), 15, 0, 1, 16); return; }
      if (tx >= 14 && tx <= 269 && ty >= 10) {   /* the silver cars: ribs, windows with somebody in them, doors, a red stripe */
        const C = '#aeb8c8', k = K.mod(tx, 7), door = k > 4; P.R(C, 0, 0, 16, 16); if (i.l) P.R('#ffffff', 1, 0, 1, 16); if (i.r) P.R('#5c667e', 14, 0, 1, 16);
        if (ty === 10) { P.R('#e4ebf4', 0, 0, 16, 6); P.R('#ffffff', 0, 0, 16, 1); P.R('#8e9ab0', 0, 5, 16, 1); P.R(OUT, 0, 6, 16, 1); P.R('#c6d0de', 0, 7, 16, 9); P.R('#8e9ab0', 0, 8, 16, 1); if (k % 3 === 1) { P.R('#8e9ab0', 3, 2, 10, 2); P.R('#5c667e', 3, 3, 10, 1); } if (!door) { P.R(OUT, 0, 11, 16, 5); P.fadeV(0, 12, 16, 4, ['#ffd98a', '#ffd98a'], 1); if (k === 0) P.R('#c6d0de', 0, 11, 2, 5); if (k === 4) P.R('#c6d0de', 14, 11, 2, 5); if (k === 2) P.R(OUT, 7, 11, 2, 5); } else { P.R('#8e9ab0', k === 5 ? 1 : 0, 10, 15, 6); P.R(OUT, k === 5 ? 3 : 1, 12, 11, 4); P.R('#ffd98a', k === 5 ? 4 : 2, 13, 9, 3); P.R(OUT, k === 5 ? 15 : 0, 10, 1, 6); } }
        else if (ty === 11) {
          if (!door) { P.R(OUT, 0, 0, 16, 11); P.R('#ffd98a', 0, 0, 16, 9); P.R('#e8a868', 0, 7, 16, 2); const v = h % 6; if (v < 2) { P.R('#6a4a68', 4, 3, 7, 6); P.R('#4a2f4a', 5, 0, 5, 4); P.R('#8a6a80', 4, 3, 1, 6); } else if (v === 2) { P.R('#8a86a0', 4, 2, 8, 7); P.R('#8a86a0', 4, 0, 2, 2); P.R('#8a86a0', 10, 0, 2, 2); P.R('#3a3450', 5, 4, 2, 2); P.R('#3a3450', 9, 4, 2, 2); P.R('#ffffff', 5, 4, 1, 1); P.R('#ffffff', 9, 4, 1, 1); } P.R('rgba(255,255,255,.5)', 1 + h % 10, 0, 1, 9); if (k === 0) P.R('#c6d0de', 0, 0, 2, 11); if (k === 4) P.R('#c6d0de', 14, 0, 2, 11); if (k === 2) P.R(OUT, 7, 0, 2, 11); }
          else { const a = k === 5 ? 1 : 0; P.R('#8e9ab0', a, 0, 15, 16); P.R('#c6d0de', a, 0, 1, 16); P.R(OUT, a + 1 + (k === 5 ? 1 : 0), 0, 11, 9); P.R('#ffd98a', a + 2 + (k === 5 ? 1 : 0), 0, 9, 8); P.R('rgba(255,255,255,.55)', a + 4, 0, 2, 8); P.R(OUT, k === 5 ? 15 : 0, 0, 1, 16); }
          if (!door) { P.R(RED, 0, 12, 16, 4); P.R('#ff9a8a', 0, 12, 16, 1); }
        } else if (ty === 12) { if (!door) { P.R('#8a1e34', 0, 0, 16, 1); for (const y of [3, 6, 9, 12]) { P.R('#d4dce8', 0, y, 16, 1); P.R('#8e9ab0', 0, y + 1, 16, 1); } } else { P.R('#8e9ab0', 0, 0, 16, 16); P.R(OUT, k === 5 ? 15 : 0, 0, 1, 16); P.R(GOLD, k === 5 ? 12 : 2, 2, 2, 5); P.R('#c6d0de', k === 5 ? 1 : 1, 0, 1, 16); } }
        else if (ty === 13) { P.R('#8e9ab0', 0, 0, 16, 5); P.R('#c6d0de', 0, 0, 16, 1); P.R(OUT, 0, 5, 16, 1); P.R('#3a3450', 0, 6, 16, 10); P.R('#524c70', 0, 6, 16, 1); if (k === 1 || k === 3) { P.R('#5a5478', 1, 8, 14, 6); P.R('#7a7498', 1, 8, 14, 1); } }
        else { P.R('#1e1a34', 0, 0, 16, 16); if (k === 0 || k === 2) { P.disc(OUT, 8, 5, 7); P.disc('#8a86a4', 8, 5, 6); P.disc('#4a4664', 8, 5, 4); P.disc('#c8c4dc', 8, 5, 1); } if (k === 1) { P.R('#5a5478', 0, 2, 16, 5); P.R('#8a86a4', 0, 2, 16, 1); } P.R('#9a96b0', 0, 12, 16, 2); P.R('#e8e4f4', 0, 12, 16, 1); }
        if (i.l) P.R(OUT, 0, 0, 1, 16); if (i.r) P.R(OUT, 15, 0, 1, 16); return; }
      /* the platform */
      const C = '#6a5a72'; P.R(C, 0, 0, 16, 16); for (const y of [0, 8]) { P.R(lit(C, 0.14), 0, y, 16, 1); P.R(lit(C, -0.34), 0, y + 7, 16, 1); P.R(lit(C, -0.34), (tx % 2 ? 0 : 8) + (y ? 4 : 0), y, 1, 7); } if (h % 6 === 2) P.R(lit(C, 0.14), 3, 10, 5, 4); if (i.l) P.R(lit(C, 0.4), 0, 0, 1, 16); if (i.r) P.R(lit(C, -0.5), 15, 0, 1, 16); if (i.d) P.R(lit(C, -0.5), 0, 14, 16, 2);
      if (i.u) { P.R('#e8dcd4', 0, 0, 16, 5); P.R('#ffffff', 0, 0, 16, 1); P.R(GOLD, 0, 3, 16, 3); P.R('#ffe9a0', 0, 3, 16, 1); for (let q = 1; q < 16; q += 4) P.R('#a87a1c', q, 4, 2, 1); P.R(OUT, 0, 6, 16, 1); if (tx % 2 === 0) P.R('#b0a0a8', 0, 1, 1, 2); }
    };
    const under = (P, w, h) => {   /* below the track: old tunnels, the raccoons' own little line */
      earth(P, w, -8, h, 11); P.R('#4a3448', 0, 0, w, 4); P.R(OUT, 0, 0, w, 1); hazeV(P, '#2a1838', 0.2, 0.62, 0, h);
      const tube = (y, hh) => { P.R(OUT, 0, y - 4, w, hh + 8); P.R('#7a7490', 0, y - 3, w, hh + 6); P.R('#c8c0d0', 0, y - 3, w, 1); P.fadeV(0, y, w, hh, ['#1c1836', '#2a2550', '#3a3264'], 5); for (let x = 0; x < w; x += 30) { P.R('#141030', x, y, 4, hh); P.R('#4a4278', x + 4, y, 1, hh); } P.R('#5a3c48', 0, y + hh - 4, w, 4); for (let x = 0; x < w; x += 10) P.R('#7a5450', x, y + hh - 3, 6, 2); P.R('#c8c4dc', 0, y + hh - 5, w, 1); };
      tube(56, 62); for (let k = 0; k < 3; k++) { const x = 60 + k * 92, c = ['#d8465a', '#3f8ad0', '#43946a'][k]; P.R(OUT, x - 1, 74, 86, 36); P.R(c, x, 75, 84, 34); P.R(lit(c, 0.4), x, 75, 84, 2); P.R(lit(c, -0.3), x, 100, 84, 5); for (let q = 0; q < 3; q++) { P.R(OUT, x + 6 + q * 26, 80, 22, 18); P.R('#ffdf98', x + 7 + q * 26, 81, 20, 16); if ((q + k) % 3 < 2) P.clip(x + 7 + q * 26, 81, 20, 16, () => coon(P, x + 17 + q * 26, 106, { left: k % 2, hat: q === 1 ? '#8a5ac0' : 0 })); } for (const q of [12, 26, 58, 72]) { P.disc(OUT, x + q, 111, 4); P.disc('#a8a4bc', x + q, 111, 2); } P.R('#6a6484', x + 85, 104, 8, 2); P.glow('#ffc870', x + 42, 90, 56, 0.35); }
      for (const x of [16, 356, 440]) { P.R('#ffe6a0', x, 60, 8, 3); P.glow('#ffc46a', x + 4, 64, 40, 0.6); }
      den(P, 40, 160, 120, 74, '#7a4a5a', { stripe: '#ffffff' }, (x, y) => { P.R(OUT, x + 6, y - 40, 44, 26); P.R('#fff4e0', x + 7, y - 39, 42, 24); P.ln('#d8465a', x + 10, y - 20, x + 44, y - 34, 2); P.ln('#3f8ad0', x + 12, y - 34, x + 40, y - 18, 2); P.text('TO CHEESE', x + 9, y - 48, '#ffe9a8'); coon(P, x + 70, y, { hat: '#3f6fc0', left: 1 }); P.R(OUT, x + 88, y - 16, 24, 16); P.R('#e8b050', x + 89, y - 15, 22, 15); P.disc('#c88830', x + 96, y - 9, 2); P.disc('#c88830', x + 104, y - 5, 2); });
      den(P, 330, 160, 140, 74, '#4a6a72', {}, (x, y) => { P.big('OLD HOLLOW', x + 40, y - 48, '#ffe9a8'); P.R(OUT, x + 8, y - 12, 60, 4); P.R('#c88a50', x + 9, y - 11, 58, 2); for (const q of [14, 60]) P.R('#3a3450', x + q, y - 9, 3, 9); P.g.globalAlpha = 0.75; P.oval('#e8f0ff', x + 96, y - 16, 9, 12); P.R('#e8f0ff', x + 87, y - 16, 18, 12); for (const q of [87, 93, 99]) P.R('#e8f0ff', x + q, y - 5, 4, 4); P.g.globalAlpha = 1; P.R(OUT, x + 92, y - 21, 2, 3); P.R(OUT, x + 98, y - 21, 2, 3); P.R(OUT, x + 94, y - 14, 4, 1); });
      tube(286, 40); P.poly('#3f6a88', [0, 316, w, 316, w, 326, 0, 326]); for (let q = 0; q < 24; q++) P.R('#8ac8e0', (q * 61) % w, 317 + (q * 5) % 8, 12, 1); P.poly('#ffe08a', [180, 314, 214, 314, 208, 322, 186, 322]); P.R('#8a5a3a', 196, 292, 2, 22); P.poly('#fff4e0', [198, 293, 212, 311, 198, 311]);
    };
    const S1 = { at: [0, 0, 31, 11], deco: true, m: [0, 400, 0, 0], paint(P, w) { station(P, w - 14, ['#cfc4a8', '#2f7a86', '#c85a48'], 'CENTRAL', 1); const x = w - 16; P.R(OUT, x - 1, -124, 18, 316); P.R('#a49cb4', x, -123, 16, 315); P.R('#e8dce0', x, -123, 3, 315); P.R('#6a6484', x + 11, -123, 5, 315); for (let y = -110; y < 190; y += 22) P.R('#7c7694', x, y, 16, 1); } };
    const S2 = { at: [268, 0, 303, 11], deco: true, m: [0, 400, 0, 0], paint(P, w) { P.g.save(); P.g.translate(14, 0); station(P, w - 14, ['#d8bca8', '#8a3a5c', '#c8963c'], 'SQUARE', 3); P.g.restore(); P.R(OUT, -1, -124, 18, 316); P.R('#a49cb4', 0, -123, 16, 315); P.R('#e8dce0', 0, -123, 3, 315); P.R('#6a6484', 11, -123, 5, 315); for (let y = -110; y < 190; y += 22) P.R('#7c7694', 0, y, 16, 1); } };
    LOOK['8-2'] = {
      ground: '#4a4058', top: '#e8dcd4', brick: '#c8503c', sky: sky, cars: false, air: ['leaf', '#f0a03c', '#e8703a', '#f6cf5a'],
      layers: [{ p: 0.02, w: 740, y: -300, h: 430, paint: clouds }, { p: 0.05, w: 780, y: 10, h: 150, paint: far }, { p: 0.1, w: 700, y: 100, h: 92, paint: hills }, { p: 0.22, w: 900, y: 80, h: 112, paint: valley }, { p: 0.5, w: 960, y: 36, h: 156, paint: near }],
      tile: tile, caps: ['#e8dcd4', '#ffffff', GOLD, 4], under: { w: 520, paint: under }, spring: [RED, '#fff0d8', '#6a7290'],
      dress: [S1, tunnel(56, 107, 2), tunnel(164, 215, 0), S2, deck].concat(gaps, [
        { at: [63, 5, 71, 5], paint(P, w) {   /* the sign of the station nobody uses */
          P.R(CON, 0, 0, w, 16); P.R(OUT, 1, 0, w - 2, 16); P.R('#d8c8a0', 2, 1, w - 4, 14); P.R('#2f6a62', 4, 3, w - 8, 10); for (let q = 4; q < w - 4; q += 4) { P.R('#d8c8a0', q, 2, 1, 1); P.R('#8a6a4a', q + 2, 2, 1, 1); P.R('#8a6a4a', q + 2, 13, 1, 1); } P.big('OLD HOLLOW', 42, 5, '#ffe9b8'); for (const q of [10, 24, 110, 124]) P.star('#c8965a', q, 8, 2); P.R('#5a4a4a', 18, 4, 1, 5); P.R('#5a4a4a', 19, 8, 2, 1);
        } },
        { at: [124, 7, 127, 7], m: [6, 120, 6, 26], paint(P, w) {   /* the lamp of the bridge */
          P.R(OUT, w / 2 - 3, -120, 6, 122); P.R('#3f7a74', w / 2 - 2, -120, 4, 122); P.R('#9ad0c0', w / 2 - 2, -120, 1, 122); P.R(OUT, -4, -1, w + 8, 9); P.R('#4f8e86', -3, 0, w + 6, 7); P.R('#d0f4e4', -3, 0, w + 6, 1); P.R('#2c5a58', -3, 5, w + 6, 2); for (let q = 2; q < w; q += 8) P.R('#a8e0cc', q, 3, 1, 1); for (const x of [6, w - 7]) { P.R(OUT, x - 1, 8, 3, 6); P.disc(OUT, x, 18, 7); P.disc('#ffe6a0', x, 18, 6); P.disc('#ffffff', x - 1, 16, 3); P.R('#3f7a74', x - 4, 11, 9, 2); P.glow('#ffc46a', x, 18, 26, 0.8); }
        } },
        { at: [229, 2, 231, 2], m: [10, 130, 10, 26], paint(P, w) {   /* the signals over the track */
          for (const x of [-7, w + 3]) { P.R(OUT, x - 1, -130, 6, 140); P.R('#7a86a8', x, -130, 4, 140); P.R('#d8e0f0', x, -130, 1, 140); } P.R(OUT, -10, -1, w + 20, 10); P.R('#8a96b8', -9, 0, w + 18, 8); P.R('#ffffff', -9, 0, w + 18, 1); for (let q = -8; q < w + 8; q += 8) P.ln('#5a668a', q, 7, q + 8, 1); P.R('#5a668a', -9, 6, w + 18, 2); for (const [x, c] of [[6, '#ff6a5a'], [34, '#5ae08a']]) { P.R(OUT, x - 1, 9, 10, 17); P.R('#2a2a44', x, 9, 8, 16); P.disc(c, x + 4, 14, 3); P.disc('#4a4a60', x + 4, 21, 2); P.glow(c, x + 4, 14, 16, 0.7); }
        } }
      ])
    };
  }
  return LOOK;
};
