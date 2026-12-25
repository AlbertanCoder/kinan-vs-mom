/* THE NEW LOOK OF WORLD 4: Edmonton (see looks/kit.js): the highway, the old neighbourhood in snow, the bus and the train, the mega mall, the job site, the river valley, the avenue at night */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w04 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, hash, S, tiles } = K, OUT = '#1b1220', LOOK = {};

  /* ======================= what the places of this world share ======================= */
  /* a colour laid over what is already painted (haze, dusk): stronger downwards when a1 is bigger than a0 */
  function veil(P, w, y, h, c, a0, a1) { const g = P.g; g.save(); g.globalCompositeOperation = 'source-atop'; const G = g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, fade(c, a0)); G.addColorStop(1, fade(c, a1 == null ? a0 : a1)); g.fillStyle = G; g.fillRect(-60, y, w + 120, h); g.restore(); }
  /* sunbeams in the sky, from one point */
  function rays(P, x, y, n, a0, step, wide, c, r) { const g = P.g; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = c; for (let k = 0; k < n; k++) { const a = a0 + k * step; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (r || 1500), y + Math.sin(a) * (r || 1500)); g.lineTo(x + Math.cos(a + wide) * (r || 1500), y + Math.sin(a + wide) * (r || 1500)); g.fill(); } g.restore(); }
  function sun(P, x, y, r, c, a) { P.glow(c, x, y, r * 9, 0.42 * (a || 1)); P.glow(c, x, y, r * 3, 0.3 * (a || 1)); P.disc(lit(c, 0.55), x, y, r + 1); P.disc('#fffdf4', x, y, r); }
  /* a heaped summer cloud: rows of puffs, each with its own light; s: half its width, tall: how high it towers; c: [shadow, middle, light, white] */
  function cumulus(P, x, y, s, tall, c, seed) {
    const r = rnd((seed || 1) * 613), rows = 4, B = []; for (let q = 0; q < rows; q++) { const f = q / (rows - 1), ww = s * (0.36 + 0.64 * f), n = 2 + q * 2; for (let i = 0; i < n; i++) { const a = n > 1 ? i / (n - 1) * 2 - 1 : 0; B.push([x + a * ww * 0.86 + r(-0.06, 0.06) * s, y - tall * (1 - f) * (1 - a * a * 0.28) - s * 0.1, s * (0.2 + r(0.12)) * (1.12 - 0.3 * a * a)]); } }
    P.clip(x - s * 2, y - tall - s, s * 4, tall + s + 1, () => { for (const [a, b, R] of B) P.disc(c[0], a, b, R + 1); for (const [a, b, R] of B) { P.disc(c[0], a, b + 1, R); P.disc(c[1], a - R * 0.1, b - R * 0.1, R * 0.9); P.disc(c[2], a - R * 0.2, b - R * 0.22, R * 0.7); P.disc(c[3], a - R * 0.3, b - R * 0.34, R * 0.42); } });
    P.R(c[0], x - s * 0.9, y - 2, s * 1.8, 3); P.R(mix(c[0], c[1], 0.5), x - s * 0.74, y - 4, s * 1.4, 2);
  }
  /* a tall house of the town. k: 0 bands of glass, 1 single windows, 2 fins, 3 a glass skin, 4 old brick. o: { lit, how, glass, side, hat } */
  function bld(P, x, b, w, h, c, k, o) {
    o = o || {}; const t = b - h, r = rnd(Math.round(x * 7 + h)), G = o.glass || lit(c, -0.24), s = Math.max(2, Math.round(w * (o.side || 0.2)));
    P.R(c, x, t, w, h); P.R(lit(c, -0.17), x + w - s, t, s, h); P.R(lit(c, 0.3), x, t, w - s, 1); P.R(lit(c, 0.2), x, t, 1, h);
    if (k === 0) for (let q = t + 4; q < b - 2; q += 5) { P.R(G, x + 2, q, w - s - 2, 2); P.R(lit(G, -0.2), x + w - s, q, s - 1, 2); if (o.lit) for (let p = 2; p < w - s - 1; p += 3) if (r() < (o.how || 0.3)) P.R(o.lit, x + p, q, 2, 2); }
    if (k === 1 || k === 4) for (let q = t + 4; q < b - 4; q += k === 4 ? 9 : 5) for (let p = 3; p < w - s - 2; p += k === 4 ? 7 : 4) { const on = o.lit && r() < (o.how || 0.3); if (k === 4) { P.R(lit(c, -0.35), x + p - 1, q - 1, 5, 7); P.R(on ? o.lit : G, x + p, q, 3, 5); P.R(lit(c, 0.3), x + p - 1, q + 6, 5, 1); } else P.R(on ? o.lit : G, x + p, q, 2, 3); }
    if (k === 2) { for (let p = 2; p < w - s - 1; p += 3) P.R(G, x + p, t + 3, 1, h - 4); for (let q = t + 10; q < b; q += 16) P.R(lit(c, 0.1), x, q, w - s, 1); if (o.lit) for (let q = t + 6; q < b - 3; q += 5) for (let p = 2; p < w - s - 1; p += 3) if (r() < (o.how || 0.3) * 0.7) P.R(o.lit, x + p, q, 1, 2); }
    if (k === 3) { P.fadeV(x + 1, t + 1, w - s - 1, h - 1, [lit(c, 0.32), c, lit(c, -0.1)], 7); P.poly(fade('#ffffff', 0.18), [x + 1, t + h * 0.5, x + (w - s) * 0.6, t + 1, x + w - s, t + 1, x + 1, t + h * 0.8]); for (let q = t + 5; q < b; q += 6) P.R(lit(c, -0.14), x + 1, q, w - s - 1, 1); for (let p = 5; p < w - s; p += 5) P.R(lit(c, -0.1), x + p, t + 1, 1, h - 1); if (o.lit) for (let q = t + 2; q < b - 3; q += 6) for (let p = 1; p < w - s - 3; p += 5) if (r() < (o.how || 0.3)) P.R(o.lit, x + p, q, 4, 3); }
    if (o.hat === 1) { P.R(c, x + 3, t - 5, w - 7, 5); P.R(lit(c, 0.3), x + 3, t - 5, w - 7, 1); P.R(c, x + (w >> 1), t - 15, 1, 10); } if (o.hat === 2) { P.poly(lit(c, 0.1), [x, t, x + w * 0.45, t - w * 0.6, x + w, t]); P.poly(lit(c, -0.18), [x + w * 0.45, t - w * 0.6, x + w, t, x + w * 0.62, t]); } if (o.hat === 3) { P.R(c, x + 2, t - 3, 6, 3); P.R(lit(c, -0.1), x + 11, t - 4, w - 15, 4); }
  }
  /* somebody small far away; o: { skin, hair, legs, arm: 1 up, 2 both up, hat, h } */
  function guy(P, x, y, c, o) {
    o = o || {}; const s = o.skin || ['#e8b48a', '#c88a60', '#8a5a40', '#f0c8a4'][Math.abs(Math.round(x * 3 + y)) % 4], hr = o.hair || ['#3a2430', '#6a4430', '#2a2030', '#a87840'][Math.abs(Math.round(x * 5 + y)) % 4], l = o.legs || '#3a3a5c';
    P.R(l, x - 2, y - 5, 2, 5); P.R(lit(l, -0.2), x + 1, y - 5, 2, 5); P.R(c, x - 3, y - 11, 7, 7); P.R(lit(c, 0.25), x - 3, y - 11, 1, 6); P.R(lit(c, -0.2), x + 3, y - 11, 1, 6);
    if (o.arm) { P.R(c, x + 4, y - 14, 2, 5); P.R(s, x + 4, y - 16, 2, 2); } else P.R(lit(c, -0.12), x + 4, y - 10, 1, 5); if (o.arm === 2) { P.R(c, x - 5, y - 14, 2, 5); P.R(s, x - 5, y - 16, 2, 2); }
    P.R(s, x - 2, y - 15, 5, 5); P.R(hr, x - 2, y - 17, 5, 2); P.R(hr, x - 3, y - 16, 1, 3); if (o.hat) { P.R(o.hat, x - 3, y - 18, 7, 3); P.R(lit(o.hat, 0.3), x - 3, y - 18, 7, 1); }
  }
  const CROWD = ['#d8465a', '#3f7ac8', '#e0a03c', '#4a9a6a', '#8a58b8', '#e8dcc8', '#e07a4a', '#4a5a88'];
  /* a tile() of my own ground, with the bricks and shelves of the kit (or my own) */
  const mk = (o, ground) => (P, t, tx, ty, i) => { if (t === 2) return void (o.brickFn || K.brick)(P, tx, ty, i, o.brick); if (t === 7) return void (o.shelfFn || K.shelf)(P, tx, ty, i, o.shelf, o.legs); return ground(P, tx, ty, i); };
  /* a wheel standing on y */
  function wheel(P, x, y, r, c) { P.disc(OUT, x, y - r, r); P.disc('#3a3448', x, y - r, r - 1); P.disc(c || '#c8ccd8', x, y - r, Math.max(1, r - 3)); P.R('#ffffff', x - 1, y - r - 1, 1, 1); P.R(lit(c || '#c8ccd8', -0.4), x, y - r, 1, 1); }
  /* light in a car's window */
  function glass(P, x, y, w, h, c) { P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.fadeV(x, y, w, h, c || ['#d4f0fc', '#7ab8dc'], 4); P.poly('rgba(255,255,255,.55)', [x + w * 0.15, y + h, x + w * 0.45, y, x + w * 0.65, y, x + w * 0.35, y + h]); }

  /* ======================= 4-1 THE HIGHWAY INTO EDMONTON: a summer morning, the worst traffic jam there ever was ======================= */
  function roadSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#1f5fb8'], [0.58, '#3f8fdc'], [0.78, '#8cccf2'], [0.9, '#d8ecec'], [1, '#ffe2ae']], 44);
    const x = Math.round(w * 0.2); sun(P, x, 58, 12, '#ffe9a8'); rays(P, x, 58, 8, -0.1, 0.34, 0.13, 'rgba(255,246,206,.05)');
  }
  function roadClouds(P, w) {
    const C = ['#a8c8e6', '#d4e6f6', '#eef6fc', '#ffffff'], D = ['#b4c8de', '#e0e4ea', '#f8efe4', '#fffaf0'];
    cumulus(P, 330, 104, 70, 40, D, 3); cumulus(P, 700, 112, 56, 28, D, 5); cumulus(P, 80, 116, 46, 20, D, 4); cumulus(P, 540, 116, 40, 16, D, 12);
    S.cloud(P, 470, 60, 26, C, 2); S.cloud(P, 180, 34, 30, C, 8); S.cloud(P, 640, 40, 34, C, 1); cumulus(P, 420, -40, 70, 34, C, 6); cumulus(P, 120, -90, 54, 26, C, 7); cumulus(P, 650, -130, 84, 40, C, 9); S.cloud(P, 300, -190, 44, C, 10);
    P.ln('rgba(255,255,255,.55)', 380, 20, 520, 34, 2); P.ln('rgba(255,255,255,.35)', 300, 12, 380, 20, 1); P.R('#ffffff', 520, 33, 6, 2); P.R('#e8465a', 521, 31, 2, 2);   /* a plane, coming in to land */
    for (let i = 0; i < 7; i++) { const a = 214 + i * 6, b = 40 + Math.abs(i - 3) * 4; P.R('#3f5a80', a - 2, b, 2, 1); P.R('#3f5a80', a, b + 1, 2, 1); P.R('#3f5a80', a + 2, b, 2, 1); }   /* geese */
  }
  function roadFar(P, w) {   /* the skyline comes into view over the canola */
    S.ridge(P, w, 137, [[2, 2, 0.6], [2, 5, 2]], '#9cc4c8', 200, { rim: '#bcdcd8' });
    const c = '#94b4d4', o = { glass: '#7c9cc4', lit: '#e4f2fc', how: 0.34 };
    S.skyline(P, w, 140, 5, 14, '#a8c4d8', { rim: '#c4dce8', seed: 12 });
    for (const [x, ww, h, k, hat, cc] of [[206, 18, 34, 1, 0, c], [226, 15, 46, 0, 3, '#a0b8d0'], [243, 21, 40, 2, 0, '#8cacd0'], [266, 17, 60, 3, 1, '#88b4d8'], [285, 22, 52, 0, 0, '#98b0d0'], [309, 16, 72, 1, 0, '#a4bcd8'], [327, 25, 96, 3, 0, '#7cacd6'], [354, 18, 62, 2, 3, '#94b0d4'], [374, 22, 50, 1, 2, '#9cb8d4'], [398, 16, 68, 0, 1, '#8caed2'], [416, 24, 42, 3, 0, '#90bcd8'], [442, 18, 54, 2, 0, '#9cb4d0'], [462, 22, 32, 0, 3, '#a4bcd4'], [486, 16, 24, 1, 0, c]]) bld(P, x, 142, ww, h, cc, k, Object.assign({ hat: hat }, o));
    P.poly('#6c9ccc', [327, 46, 346, 37, 352, 46]); P.poly('#a8d0ec', [327, 46, 346, 37, 344, 46]);   /* the tall one with the slanted top */
    P.poly('#b8dcec', [520, 142, 536, 118, 552, 142]); P.poly('#8cbcd8', [536, 118, 552, 142, 540, 142]); P.poly('#b8dcec', [548, 142, 560, 124, 572, 142]); P.poly('#8cbcd8', [560, 124, 572, 142, 563, 142]);   /* glass pyramids */
    /* the refineries on the east side, steam and one small flame */
    for (const [x, h, b] of [[640, 38, 5], [652, 28, 9], [668, 46, 4], [680, 24, 13], [700, 34, 6], [712, 20, 12], [62, 30, 5], [74, 18, 12]]) { P.R('#94acc4', x, 142 - h, b, h); P.R('#bcd0e0', x, 142 - h, 1, h); P.R('#7c94b4', x + b - 2, 142 - h, 2, h); if (b < 7) for (let q = 142 - h + 4; q < 140; q += 8) P.R('#d88a8a', x, q, b, 2); }
    for (const x of [642, 670, 703, 64]) S.cloud(P, x + 12, 142 - (x === 670 ? 50 : x === 642 ? 42 : 38), 12, ['#b8cce0', '#dce8f0', '#f8fbff'], x);
    P.R('#ffb45c', 654, 109, 3, 4); P.R('#fff0b0', 655, 110, 1, 3);
    /* fields: canola in bloom, barley, a line of poplars */
    S.ridge(P, w, 145, [[2, 1, 1], [1, 4, 0]], '#e8d048', 200, { rim: '#fff08a' }); for (let i = 0; i < 90; i++) P.R(i % 3 ? '#f6e468' : '#ccb03c', (i * 53) % w, 148 + (i * 7) % 8, 6 + (i % 5) * 2, 1);
    S.ridge(P, w, 156, [[1, 3, 0], [1, 5, 1]], '#a4c060', 200, { rim: '#d0e07c' }); for (let i = 0; i < 60; i++) P.R(i % 2 ? '#b8d070' : '#8cac54', (i * 71) % w, 159 + (i * 5) % 10, 9 + (i % 4) * 4, 1);
    for (let i = 0; i < 30; i++) { const x = (i * 131) % w, y = 153 + (i * 7) % 5; if (x > 190 && x < 520 && i % 3) continue; S.tree(P, x, y, 11 + (i * 5) % 9, ['#7cac70', '#8cb868', '#6c9c70'][i % 3], { out: '#6c9474', trunk: '#8c8c78', seed: i }); }
    veil(P, w, 20, 180, '#d8ecf4', 0.05, 0.2);
  }
  /* a small car seen from the side, for the lanes behind; w about 40 */
  function farCar(P, x, y, c, k) {
    if (k === 1) { P.R(OUT, x, y - 21, 46, 18); P.R(c, x + 1, y - 20, 44, 16); P.R(lit(c, 0.4), x + 1, y - 20, 44, 1); P.R(lit(c, -0.25), x + 1, y - 8, 44, 4); P.R('#a8d4ec', x + 32, y - 17, 10, 6); P.R('#a8d4ec', x + 4, y - 17, 8, 6); P.R('#a8d4ec', x + 14, y - 17, 8, 6); P.R('#a8d4ec', x + 24, y - 17, 6, 6); for (const q of [9, 36]) wheel(P, x + q, y, 4); }
    else S.car(P, x, y, c, { w: 46 });
  }
  function roadMain(P, w) {
    const wire = '#5a6a8a';
    S.ridge(P, w, 162, [[2, 2, 0], [1, 5, 1]], '#7cb050', 200, { rim: '#b8dc6c', tuft: '#94c45c', fade: '#5c9048' });
    /* pylons with their wires */
    const py = (x) => { P.ln(wire, x - 9, 164, x - 2, 62, 2); P.ln(wire, x + 9, 164, x + 2, 62, 2); for (let q = 0; q < 6; q++) { const a = 9 - q * 1.2, y = 164 - q * 17; P.ln(wire, x - a, y, x + a - 1.2, y - 17); P.ln(wire, x + a, y, x - a + 1.2, y - 17); } for (const [y, l] of [[72, 18], [88, 14]]) { P.R(wire, x - l, y, l * 2, 2); P.R(wire, x - l, y + 2, 1, 3); P.R(wire, x + l - 1, y + 2, 1, 3); } };
    for (const x of [160, 490, 900]) py(x); for (const [a, b] of [[160, 490], [490, 900], [900, 1260]]) for (const [d, y] of [[-18, 77], [17, 77], [-14, 93], [13, 93]]) P.hang('rgba(70,84,120,.6)', a + d, y, b + d, y, 18, 0);
    for (const [x, h, c] of [[8, 40, '#5c9c4c'], [226, 46, '#6cac50'], [420, 38, '#5c9c4c'], [716, 44, '#6cac50'], [742, 34, '#5a9850'], [1070, 48, '#64a44c']]) S.tree(P, x, 166, h, c, { seed: x });
    /* THE GREEN SIGN of the old picture */
    const sign = (x, y, ww, h) => { for (const q of [12, ww - 16]) { P.R(OUT, x + q - 1, y + h, 6, 172 - y - h); P.R('#8a93a8', x + q, y + h, 4, 172 - y - h); P.R('#c4ccdc', x + q, y + h, 1, 172 - y - h); } P.R(OUT, x - 1, y - 1, ww + 2, h + 2); P.R('#2f8a58', x, y, ww, h); P.R('#e8f8ec', x + 2, y + 2, ww - 4, 1); P.R('#e8f8ec', x + 2, y + h - 3, ww - 4, 1); P.R('#e8f8ec', x + 2, y + 2, 1, h - 4); P.R('#e8f8ec', x + ww - 3, y + 2, 1, h - 4); P.R('#4cac74', x + 3, y + 3, ww - 6, 1); };
    sign(46, 82, 92, 44); P.text('THIS WAY TO', 70, 88, '#e8f8ec'); P.big('EDMONTON', 64, 97, '#ffffff', 1, true); P.text('2 SEASONS: SNOW', 62, 109, '#ffe08a'); P.text('AND ROADWORK', 68, 116, '#ffe08a');
    /* two grain elevators and a siding */
    const elev = (x, h, c, s) => { P.R(OUT, x - 1, 166 - h, 36, h); P.R(c, x, 166 - h, 34, h); P.R(lit(c, 0.18), x, 166 - h, 3, h); P.R(lit(c, -0.2), x + 26, 166 - h, 8, h); for (let q = 166 - h + 6; q < 164; q += 6) P.R(lit(c, -0.12), x, q, 34, 1); P.poly(OUT, [x - 3, 167 - h, x + 7, 150 - h, x + 27, 150 - h, x + 37, 167 - h]); P.poly(lit(c, -0.3), [x - 1, 166 - h, x + 8, 151 - h, x + 26, 151 - h, x + 35, 166 - h]); P.poly(lit(c, -0.12), [x - 1, 166 - h, x + 8, 151 - h, x + 17, 151 - h, x + 15, 166 - h]); P.R(OUT, x + 10, 140 - h, 14, 11); P.R(c, x + 11, 141 - h, 12, 10); P.R(lit(c, -0.3), x + 10, 139 - h, 14, 2); P.R('#a8d4ec', x + 15, 144 - h, 4, 3); if (s) P.text(s, x + 5, 176 - h, '#fff4dc'); P.R(lit(c, -0.45), x + 12, 152, 10, 14); };
    elev(262, 62, '#b8503c', 'WHEAT'); elev(302, 54, '#c89038', 'OATS'); P.R(OUT, 340, 146, 18, 20); P.R('#c4ccd8', 341, 147, 16, 19); P.R('#eef2f8', 341, 147, 3, 19); P.oval('#dfe5ee', 349, 146, 8, 4);
    P.R('#5a5468', 236, 167, 160, 2); for (let q = 238; q < 396; q += 6) P.R('#7a6a60', q, 169, 3, 1); for (const [x, c] of [[352, '#5a7ab0'], [374, '#b8784a']]) { P.R(OUT, x, 155, 20, 11); P.R(c, x + 1, 156, 18, 9); P.R(lit(c, 0.3), x + 1, 156, 18, 1); for (let q = 3; q < 18; q += 4) P.R(lit(c, -0.25), x + q, 157, 1, 8); P.disc(OUT, x + 4, 166, 2); P.disc(OUT, x + 15, 166, 2); }
    /* the new flyover: it climbs away to the left and it is full */
    const deck = (q) => 118 + Math.pow(1 - q, 2) * 46; for (const q of [0.3, 0.52, 0.74, 0.96]) { const x = 520 + q * 150, y = deck(q); P.R(lit('#8894a8', -0.5), x - 5, y + 8, 12, 172 - y - 8); P.R('#98a4b8', x - 4, y + 8, 10, 172 - y - 8); P.R('#c4ccd8', x - 4, y + 8, 2, 172 - y - 8); P.poly('#98a4b8', [x - 14, y + 8, x + 16, y + 8, x + 6, y + 16, x - 4, y + 16]); }
    for (let i = 0; i < 180; i++) { const q = i / 160, y = Math.round(q <= 1 ? deck(q) : 118); P.R('#5c6880', 512 + i, y - 1, 1, 10); P.R('#b4bccc', 512 + i, y, 1, 7); P.R('#e4e8f0', 512 + i, y, 1, 1); P.R('#8894a8', 512 + i, y + 6, 1, 1); }
    for (const [x, c, k] of [[646, '#d8706a', 0], [596, '#e0b050', 1], [548, '#6a90c8', 0]]) { const q = (x + 16 - 520) / 150, y = Math.round(q <= 1 ? deck(q) : 118) - 1, g = P.g; g.save(); g.translate(x, y); g.rotate(-0.09 * (x < 640 ? x < 570 ? 3 : 1.6 : 0)); const F = (cc, a, b, e, f) => { g.fillStyle = cc; g.fillRect(a, b, e, f); }; F(OUT, 0, -11, 30, 9); F(c, 1, -10 + (k ? 0 : 4), 28, k ? 7 : 4); if (!k) F(c, 7, -10, 15, 5); F('#c8e8f8', 9, -9, 5, 3); F('#c8e8f8', 16, -9, 5, 3); F(OUT, 4, -4, 5, 4); F(OUT, 21, -4, 5, 4); g.restore(); }
    /* the gas station, and the pride of the prairies: the giant perogy on its fork */
    P.R(OUT, 762, 124, 82, 10); P.R('#e8485a', 763, 125, 80, 8); P.R('#ffffff', 763, 129, 80, 2); P.R('#ff9a9a', 763, 125, 80, 1); for (const x of [774, 824]) { P.R(OUT, x - 1, 134, 7, 36); P.R('#dfe4ee', x, 134, 5, 36); P.R('#a8b0c4', x + 4, 134, 1, 36); } P.R('rgba(255,240,180,.35)', 780, 134, 44, 3); for (const x of [788, 806]) { P.R(OUT, x - 1, 151, 12, 19); P.R('#4a90c8', x, 152, 10, 18); P.R('#e8f4fc', x + 2, 155, 6, 5); P.R('#e8485a', x, 163, 10, 2); } P.R(OUT, 850, 100, 34, 70); P.R('#f4f0e4', 851, 101, 32, 34); P.R('#5a6478', 864, 135, 6, 35); P.R('#e8485a', 851, 101, 32, 9); P.text('GAS', 861, 103, '#ffffff'); P.text('11.11', 857, 114, '#2f8a58'); P.text('BUNS 11', 853, 124, '#3a3a58');
    P.R(OUT, 940, 98, 7, 74); P.R('#c4ccdc', 941, 98, 5, 74); P.R('#ffffff', 941, 98, 1, 74); P.R(OUT, 925, 94, 37, 7); P.R('#c4ccdc', 926, 95, 35, 5); P.R('#ffffff', 926, 95, 35, 1); for (const q of [926, 937, 948, 957]) { P.R(OUT, q - 1, 70, 6, 26); P.R('#c4ccdc', q, 71, 4, 25); P.R('#ffffff', q, 71, 1, 25); }
    P.oval(OUT, 943, 76, 33, 19); P.oval('#d8a860', 943, 76, 32, 18); P.oval('#f4d8a0', 942, 74, 30, 15); P.oval('#fff0cc', 936, 69, 18, 7); for (let q = -27; q <= 27; q += 6) { P.disc('#e0b878', 943 + q, 76 + Math.sqrt(1 - q * q / 1000) * 14, 3); P.disc('#fbe4b8', 942 + q, 75 + Math.sqrt(1 - q * q / 1000) * 14, 2); } P.R('#ffffff', 954, 60, 12, 5); P.R('#ffffff', 957, 57, 7, 4); P.R('#6cac50', 958, 60, 2, 2); P.R('#6cac50', 963, 62, 2, 1);   /* sour cream and chives */
    P.R(OUT, 903, 150, 84, 14); P.R('#8a5a3c', 904, 151, 82, 12); P.R('#b8805a', 904, 151, 82, 1); P.text('WORLD FAMOUS SNACK', 908, 155, '#ffe9b0');
    /* a barn, bales, and a cow that has seen it all */
    P.R(OUT, 1006, 136, 48, 32); P.R('#b84440', 1007, 137, 46, 31); for (let q = 1012; q < 1052; q += 6) P.R('#983438', q, 137, 1, 31); P.poly(OUT, [1002, 138, 1008, 122, 1030, 112, 1052, 122, 1058, 138]); P.poly('#6a5470', [1004, 137, 1010, 123, 1030, 114, 1050, 123, 1056, 137]); P.poly('#8a7090', [1004, 137, 1010, 123, 1030, 114, 1030, 118, 1012, 127, 1009, 137]); P.R('#f4ecdc', 1022, 148, 16, 20); P.R('#983438', 1023, 149, 14, 19); P.ln('#f4ecdc', 1023, 149, 1037, 167); P.ln('#f4ecdc', 1037, 149, 1023, 167); P.R('#f4ecdc', 1026, 128, 8, 8); P.R('#5a3440', 1027, 129, 6, 6);
    for (const [x, y] of [[212, 168], [996, 169], [724, 168]]) { P.oval(OUT, x, y - 6, 9, 8); P.oval('#d8b048', x, y - 6, 8, 7); P.oval('#f0d070', x - 1, y - 7, 5, 4); P.oval('#d8b048', x - 1, y - 7, 3, 2); }
    P.R(OUT, 196, 159, 15, 8); P.R('#f8f4ec', 197, 160, 13, 6); P.R('#4a3a48', 200, 160, 4, 4); P.R('#4a3a48', 206, 162, 3, 3); P.R(OUT, 191, 157, 6, 6); P.R('#f8f4ec', 192, 158, 4, 4); P.R('#ffb0b8', 191, 160, 2, 2); for (const q of [198, 201, 206, 209]) P.R(OUT, q, 166, 1, 4);
    veil(P, w, 40, 160, '#cfe6f2', 0.16, 0.3);
  }
  function roadNear(P, w) {   /* the lanes the other way: nobody moves there either */
    P.R('#8a92a4', 0, 170, w, 30); P.R('#a8b0c0', 0, 170, w, 1); P.R('#747c90', 0, 178, w, 22);
    const C = [['#c87068', 0], ['#7090b8', 1], ['#d0b470', 0], ['#78a888', 0], ['#b8bcc8', 1], ['#a080b0', 0], ['#c88858', 1], ['#6a8cb8', 0]]; C.forEach(([c, k], n) => { const x = 14 + n * 124 + (n % 3) * 12; farCar(P, x, 177, c, k); farCar(P, x + 56, 177, C[(n * 3 + 2) % 8][0], (n + 1) % 2); });
    veil(P, w, 120, 80, '#b4cade', 0.42, 0.42);
    /* the concrete wall between the lanes, its reflectors, dandelions at its foot */
    P.R('#5c6478', 0, 172, w, 20); P.R('#c4c8d2', 0, 173, w, 12); P.R('#e8eaf0', 0, 173, w, 2); P.R('#a8adbc', 0, 181, w, 5); P.R('#949aac', 0, 185, w, 7); for (let x = 0; x < w; x += 49) { P.R('#7c8296', x, 173, 1, 19); P.R('#f0f2f6', x + 1, 173, 1, 12); P.R('#e89048', x + 22, 176, 5, 3); P.R('#fff0c0', x + 22, 176, 5, 1); } for (let i = 0; i < 26; i++) P.R(i % 2 ? '#b4b8c6' : '#8c92a6', (i * 97) % w, 177 + (i * 5) % 12, 7 + (i % 5) * 3, 1);
    /* tall lights over the road */
    for (const x of [120, 446, 772]) { P.R('#5c6680', x, 74, 3, 100); P.R('#98a2b8', x, 74, 1, 100); P.R('#5c6680', x - 3, 168, 9, 6); for (const s of [-1, 1]) { P.ln('#5c6680', x + 1, 78, x + 1 + s * 26, 70, 2); P.R('#5c6680', x + 1 + s * 26 - 6, 68, 13, 4); P.R('#e8f0f8', x + 1 + s * 26 - 4, 72, 9, 1); } }
    S.grass(P, 0, 192, w, '#7ca858', 12); for (let x = 9; x < w; x += 23 + (x * 7) % 19) { P.R('#6c9c4c', x, 186, 1, 6); P.R('#f0c83c', x - 1, 184, 3, 3); P.R('#fff0a0', x - 1, 184, 1, 1); }
    veil(P, w, 60, 140, '#b8cfe0', 0.12, 0.1);
  }
  function roadUnder(P, w, h) {   /* under the road: the big drain, and the gremlins who make the potholes, from below */
    const r = rnd(41); P.fadeV(0, 0, w, h, ['#6a4c40', '#523a40', '#382a42', '#201838'], 26);
    P.R('#8a8078', 0, 0, w, 6); for (let i = 0; i < 90; i++) P.R(['#a89c90', '#746860', '#c4b8a8'][i % 3], r(w), r(6), 3 + r(3), 2);
    for (let i = 0; i < 100; i++) { const x = r(w), y = 12 + r(h - 20), k = 2 + r(5); P.oval('#2a2030', x, y + 1, k + 1, k * 0.7 + 1); P.oval(['#8a7468', '#786a74', '#9a8068'][i % 3], x, y, k, k * 0.7); P.R('rgba(255,240,220,.28)', x - k * 0.4, y - k * 0.4, k * 0.7, 1); }
    /* the drain: a round tunnel with water, seen from the side; a duck sails through */
    P.R(OUT, 0, 126, w, 58); P.R('#7a8098', 0, 128, w, 54); P.R('#b4bacc', 0, 129, w, 2); P.R('#2c2848', 0, 136, w, 38); for (let x = 0; x < w; x += 32) { P.R('#545a78', x, 128, 2, 54); P.R('#9aa0b8', x + 2, 128, 1, 54); P.R('#3a365c', x + 14, 136, 1, 26); } S.water(P, 0, 160, w, 15, ['#4a90a8', '#2c5880'], '#b4e8f0', 3);
    P.R('#f4ecdc', 130, 153, 12, 7); P.R('#f4ecdc', 139, 147, 6, 7); P.R('#ffa040', 145, 150, 3, 2); P.R(OUT, 142, 149, 1, 1); P.R('#ffffff', 131, 153, 6, 1); P.poly('#ffffff', [340, 160, 362, 160, 358, 166, 344, 166]); P.poly('#ffffff', [350, 148, 350, 159, 361, 159]); P.poly('#d8e0f0', [348, 150, 348, 159, 342, 159]);
    for (const x of [60, 250, 440]) { P.R(OUT, x - 1, 6, 16, 121); P.R('#5a5f78', x, 6, 14, 121); P.R('#8a90a8', x, 6, 2, 121); for (let y = 14; y < 124; y += 9) P.R('#c0c6d8', x + 3, y, 8, 2); P.R(OUT, x - 5, 0, 24, 5); P.R('#7a8098', x - 4, 0, 22, 3); }
    /* gremlin works */
    const gre = (x, y, c, k) => { P.oval(OUT, x, y - 6, 7, 7); P.oval(c, x, y - 6, 6, 6); P.oval(lit(c, 0.25), x - 2, y - 8, 3, 3); P.poly(c, [x - 5, y - 8, x - 12, y - 12, x - 6, y - 4]); P.poly(c, [x + 5, y - 8, x + 12, y - 12, x + 6, y - 4]); P.R('#ffffff', x - 3, y - 8, 2, 3); P.R('#ffffff', x + 2, y - 8, 2, 3); P.R(OUT, x - 2, y - 7, 1, 2); P.R(OUT, x + 2, y - 7, 1, 2); P.R('#ffffff', x - 2, y - 3, 5, 1); P.R('#ffb03c', x - 6, y - 13, 12, 3); P.R('#ffd98a', x - 4, y - 15, 8, 2); if (k) { P.R('#8a93a8', x + 9, y - 12, 4, 7); P.R('#c8d0e0', x + 10, y - 5, 2, 7); P.R(OUT, x + 6, y - 13, 10, 2); } };
    const den = (x, y, ww, hh, f) => { P.glow('#ffb45c', x + ww / 2, y + hh / 2, ww * 0.85, 0.5); P.round(OUT, x - 3, y - 3, ww + 6, hh + 6); P.fadeV(x, y, ww, hh, ['#5c3a34', '#a8683c', '#d89450'], 6); for (let q = 0; q < ww; q += 9) P.R('rgba(60,26,30,.22)', x + q, y + (q % 4), 4, hh); P.R('#5a3630', x, y + hh - 4, ww, 4); P.R('#e0a868', x, y + hh - 4, ww, 1); for (const q of [4, ww - 9]) { P.R(OUT, x + q - 1, y, 7, hh); P.R('#8a5a3a', x + q, y, 5, hh); P.R('#c08a58', x + q, y, 1, hh); } P.R(OUT, x, y, ww, 6); P.R('#8a5a3a', x, y + 1, ww, 4); P.R('#c08a58', x, y + 1, ww, 1); f(x, y + hh - 4); };
    den(86, 30, 120, 58, (x, y) => { gre(x + 34, y, '#6ab070', 1); gre(x + 84, y, '#70a8c0', 1); P.R(OUT, x + 52, y - 38, 24, 15); P.R('#f4ecd4', x + 53, y - 37, 22, 13); P.text('DIG', x + 58, y - 33, '#c84a4a'); P.poly('#7a5a4a', [x + 102, y, x + 114, y - 9, x + 118, y]); });
    den(290, 34, 104, 56, (x, y) => { P.R(OUT, x + 24, y - 14, 34, 14); P.R('#b8784a', x + 25, y - 13, 32, 3); P.R('#7a4a34', x + 27, y - 10, 3, 10); P.R('#7a4a34', x + 52, y - 10, 3, 10); P.R('#ffffff', x + 32, y - 18, 5, 5); P.disc('#e8a0b0', x + 46, y - 15, 3); gre(x + 16, y, '#d8a050', 0); gre(x + 72, y, '#a888c8', 0); P.text('LUNCH', x + 34, y - 36, '#ffe9b0'); });
    den(170, 214, 130, 60, (x, y) => { gre(x + 26, y, '#c87a8a', 0); gre(x + 104, y, '#6ab070', 1); P.R(OUT, x + 46, y - 34, 40, 24); P.R('#3f6a58', x + 47, y - 33, 38, 22); P.text('1. DIG', x + 50, y - 30, '#e8f8ec'); P.text('2. HIDE', x + 50, y - 23, '#e8f8ec'); P.text('3. HEE', x + 50, y - 16, '#e8f8ec'); });
    P.R('#f4ecdc', 40, 250, 60, 4); for (let q = 0; q < 9; q++) { P.R('#f4ecdc', 44 + q * 6, 240, 2, 24 - Math.abs(q - 4) * 2); } P.oval('#f4ecdc', 112, 250, 12, 7); P.R('#2a1c34', 115, 247, 3, 3); for (let q = 0; q < 5; q++) P.R('#ffffff', 112 + q * 3, 256, 1, 3); for (let q = 0; q < 6; q++) P.R('#f4ecdc', 34 - q * 5, 251 + q, 4, 3);   /* somebody much older */
    den(360, 300, 110, 56, (x, y) => { P.R(OUT, x + 20, y - 12, 54, 12); P.R('#c84a5a', x + 21, y - 11, 52, 11); P.R('#f4ecf8', x + 21, y - 14, 14, 5); P.oval('#6ab070', x + 28, y - 16, 6, 5); P.text('Z Z', x + 40, y - 30, '#ffe9b0'); gre(x + 90, y, '#70a8c0', 0); });
    P.dark(w / 2, h, w * 0.7, 0.55, 170);
  }
  const roadStripes = (P, tx, ty, i) => { P.R(OUT, 0, 0, 16, 16); P.R('#fff4e4', 0, 1, 16, 13); P.clip(0, 1, 16, 13, () => { for (let q = -8; q < 16; q += 8) P.poly('#f07a34', [q + 7, 1, q + 11, 1, q + 5, 14, q + 1, 14]); }); P.R('rgba(255,255,255,.6)', 0, 1, 16, 1); P.R('rgba(60,20,40,.3)', 0, 12, 16, 2); if (i.l) P.R(OUT, 0, 0, 1, 16); if (i.r) P.R(OUT, 15, 0, 1, 16); };
  const roadTile = mk({ brickFn: roadStripes, shelf: '#a8b0c4', legs: '#6a7288' }, (P, tx, ty, i) => {
    const h = i.h, E = '#74503e'; P.R(E, 0, 0, 16, 16); P.R(lit(E, 0.08), 0, 4 + h % 3, 16, 3); P.R(lit(E, -0.14), 0, 12 - h % 3, 16, 2);
    if (h % 3 === 0) { const a = h % 9, b = 7 + h % 4; P.round(lit(E, -0.42), a, b, 7, 5); P.round('#a08a80', a + 1, b, 5, 4); P.R('#ccbcb0', a + 1, b, 3, 1); } if (h % 4 === 1) { P.R(lit(E, -0.3), 9, 3 + h % 9, 3, 2); P.R(lit(E, 0.28), 9, 3 + h % 9, 2, 1); } P.R(lit(E, 0.2), (h * 5) % 14, (h * 3) % 12 + 3, 1, 1);
    if (!i.u && ty === 13 && i.real) { P.R(OUT, 0, 5, 16, 7); P.R('#5a7ca8', 0, 6, 16, 5); P.R('#9cc0e0', 0, 6, 16, 1); P.R('#3c5880', 0, 10, 16, 1); if (tx % 5 === 0) { P.R(OUT, 5, 3, 6, 11); P.R('#7a9cc4', 6, 4, 4, 9); P.R('#b4d4ec', 6, 4, 1, 9); } }
    if (i.l) { P.R(lit(E, 0.3), 0, 0, 1, 16); } if (i.r) { P.R(lit(E, -0.45), 15, 0, 1, 16); P.R(lit(E, -0.22), 14, 0, 1, 16); } if (i.d) P.R(lit(E, -0.45), 0, 14, 16, 2);
    if (i.u) { P.R('#4c5068', 0, 0, 16, 7); P.R('#eceae4', 0, 0, 16, 1); P.R('#8a90a8', 0, 1, 16, 1); P.R('#5c6280', 0, 2, 16, 2); P.R('#6e7490', (h * 3) % 13, 3, 2, 1); P.R('#3c4058', (h * 7) % 14, 5, 2, 1); if (tx % 4 < 2) { P.R('#ffcf4a', 0, 3, 16, 2); P.R('#fff0a0', 0, 3, 16, 1); } P.R('#2c2a40', 0, 7, 16, 1); P.R('#a8988c', 0, 8, 16, 3); for (let q = 0; q < 16; q += 3) { P.R(['#c8baac', '#8a7c74', '#b8a89c'][hash(tx * 8 + q, ty) % 3], q, 8 + hash(tx + q, 2) % 2, 2, 2); } P.R(lit(E, -0.35), 0, 11, 16, 1); }
  });
  /* the cars of the jam: a box as wide and as high as its blocks; what is on the roof goes all the way across, so it is honest to stand on */
  const load = {   /* what lies on top: y 0 is its upper edge */
    box: (P, w, c) => { P.R(OUT, 0, -1, w, 8); P.R(c, 0, 0, w, 6); P.R(lit(c, 0.55), 0, 0, w, 1); P.R(lit(c, -0.3), 0, 5, w, 1); P.R(lit(c, -0.15), w * 0.5, 2, w * 0.3, 1); },
    canoe: (P, w, c) => { P.poly(OUT, [-1, -1, w + 1, -1, w - 2, 4, w - 9, 8, 9, 8, 2, 4]); P.poly(c, [0, 0, w, 0, w - 3, 4, w - 10, 7, 10, 7, 3, 4]); P.R('#ffe0a8', 0, 0, w, 1); P.R(lit(c, 0.25), 3, 2, w - 6, 1); P.R(lit(c, -0.3), 10, 6, w - 20, 1); },
    planks: (P, w) => { P.R(OUT, 0, -1, w, 8); P.R('#d8a05c', 0, 0, w, 3); P.R('#ffe0a0', 0, 0, w, 1); P.R('#b07a44', 0, 3, w, 1); P.R('#c88f50', 0, 4, w, 2); for (let q = 5; q < w; q += 13) P.R('#a06a3c', q, 2, 5, 1); for (const q of [8, w - 11]) P.R('#d8465a', q, 0, 3, 6); },
    bags: (P, w) => { const C = ['#c8465a', '#4a7ab8', '#e0a03c', '#5a9a6a', '#8a5a40']; P.R(OUT, 0, -1, w, 9); let x = 0, k = 0; while (x < w) { const b = Math.min(w - x, [13, 10, 16, 9][k % 4]), c = C[(k * 2 + (w >> 4)) % 5]; P.R(c, x, 0, b - 1, 7); P.R(lit(c, 0.5), x, 0, b - 1, 1); P.R(lit(c, -0.3), x, 6, b - 1, 1); P.R('#ffe6a0', x + (b >> 1) - 1, 3, 2, 1); x += b; k++; } P.R('#ffe9c0', 0, 0, w, 1); }
  };
  function carDress(at, c, o) {
    o = o || {}; const w = (at[2] - at[0] + 1) * 16; return { at: at, m: [3, 3, 6, 1], paint(P) {
      const h = 32, nose = w > 40 ? 10 : 5, tail = w > 56 ? 5 : 3, cab = 9; P.R('rgba(12,8,30,.4)', 1, h - 2, w - 2, 3);
      P.poly(OUT, [-1, h - 4, -1, 17, tail, 15, tail + 4, 6, w - nose - 6, 6, w - nose + 1, 15, w - 1, 17, w + 1, 20, w + 1, h - 4]); P.poly(c, [0, h - 5, 0, 18, tail + 1, 16, tail + 5, 7, w - nose - 7, 7, w - nose, 16, w - 2, 18, w, 21, w, h - 5]);
      const m = Math.round((tail + w - nose) / 2); P.poly(OUT, [tail + 3, 16, tail + 6, 8, w - nose - 8, 8, w - nose - 2, 16]); P.poly('#8cc8e8', [tail + 5, 15, tail + 7, 9, m - 1, 9, m - 1, 15]); P.poly('#a8dcf4', [m + 2, 15, m + 2, 9, w - nose - 9, 9, w - nose - 4, 15]); P.poly('rgba(255,255,255,.6)', [tail + 7, 15, tail + 10, 9, tail + 13, 9, tail + 10, 15]); P.poly('rgba(255,255,255,.6)', [m + 4, 15, m + 7, 9, m + 9, 9, m + 6, 15]);
      /* somebody waits in there */
      P.R(o.skin || '#e0a880', m + 5, 11, 4, 4); P.R(o.hair || '#4a3040', m + 4, 10, 5, 2); if (o.dog) { P.R('#c89058', tail + 9, 11, 5, 4); P.R('#8a5a38', tail + 8, 11, 2, 3); P.R(OUT, tail + 13, 12, 1, 1); }
      P.R(lit(c, 0.4), 1, 18, w - 3, 1); P.R(lit(c, 0.15), 1, 19, w - 2, 1); P.R(lit(c, -0.25), 0, h - 9, w, 4); P.R(lit(c, -0.4), m, 16, 1, h - 21); P.R(lit(c, -0.4), tail + 3, 17, 1, 7); P.R('#fff0d0', m + 3, 20, 4, 1); P.R('#fff0d0', tail + 6, 20, 4, 1);
      if (o.wood) { P.R('#a86e40', tail + 5, 20, w - nose - tail - 10, 5); P.R('#d8a064', tail + 5, 20, w - nose - tail - 10, 1); P.R('#7a4a30', tail + 5, 23, w - nose - tail - 10, 1); } if (o.sign) P.text(o.sign, Math.round(w / 2 - o.sign.length * 2), 20, '#ffffff');
      P.R('#d8dce8', w - 3, h - 9, 4, 3); P.R('#d8dce8', -1, h - 9, 4, 3); P.R('#fff6c0', w - 3, 20, 3, 4); P.R('#ffffff', w - 3, 20, 3, 1); P.R('#ff4a4a', 0, 20, 2, 4); P.R('#ffb0a0', 0, 20, 2, 1); P.glow('#ff5a4a', 0, 22, 9, 0.5);
      for (const q of [cab, w - cab - 1]) { P.R(lit(c, -0.5), q - 6, h - 11, 13, 4); wheel(P, q, h, 6); }
      load[o.load || 'box'](P, w, o.lc || '#5a6a98'); for (const q of [tail + 7, w - nose - 10]) P.R(OUT, q, 6, 2, 2);
    }, live(P, t) { if ((t + at[0] * 13) % 170 < 9) { P.R('#ffffff', w + 3, 18, 2, 1); P.R('#ffffff', w + 3, 21, 3, 1); P.R('#ffffff', w + 3, 24, 2, 1); } } };
  }
  /* 3 blocks wide, 3 high: a pickup with something very big on it. k: 0 a camper, 1 hay, 2 a moving van, 3 the plumber's van */
  function truckDress(at, c, k) {
    return { at: at, m: [3, 3, 3, 1], paint(P) {
      const w = 48, h = 48; P.R('rgba(12,8,30,.4)', 1, h - 2, w - 2, 3);
      P.poly(OUT, [-1, h - 5, -1, 27, 27, 27, 29, 19, 41, 19, 46, 29, 49, 31, 49, h - 5]); P.poly(c, [0, h - 6, 0, 28, 28, 28, 30, 20, 40, 20, 45, 30, 48, 32, 48, h - 6]); P.R(lit(c, 0.4), 0, 28, 28, 1); P.R(lit(c, -0.25), 0, h - 10, 48, 4); P.poly(OUT, [30, 30, 32, 21, 40, 21, 44, 30]); P.poly('#a8dcf4', [32, 29, 33, 22, 39, 22, 42, 29]); P.R('#e0a880', 34, 25, 4, 4); P.R('#c84a4a', 33, 23, 6, 2); P.poly('rgba(255,255,255,.55)', [38, 29, 40, 23, 41, 25, 40, 29]);
      P.R('#fff6c0', 45, 33, 3, 4); P.R('#ff4a4a', 0, 32, 2, 4); P.glow('#ff5a4a', 0, 34, 9, 0.5); P.R('#d8dce8', 44, h - 11, 5, 3); P.R('#d8dce8', -1, h - 11, 5, 3); P.R('#fff0d0', 31, 34, 4, 1);
      if (k === 0) { P.R(OUT, -1, -1, 50, 21); P.R('#f4ecdc', 0, 0, 48, 19); P.R(OUT, 0, 19, 28, 9); P.R('#f4ecdc', 1, 18, 26, 9); P.R('#ffffff', 0, 0, 48, 2); P.R('#d8c8b4', 0, 17, 48, 2); P.R('#e8784a', 0, 12, 48, 2); P.R('#f0b04a', 0, 14, 48, 1); glass(P, 4, 4, 9, 6); glass(P, 34, 4, 10, 6); P.R(OUT, 17, 3, 11, 24); P.R('#c8b8a0', 18, 4, 9, 23); P.R('#a8dcf4', 20, 6, 5, 5); P.R('#e8b04a', 25, 15, 1, 2); P.R('#5a9a6a', 5, 21, 8, 5); }
      if (k === 1) { P.R(OUT, -1, -1, 50, 20); P.R(OUT, 0, 18, 28, 10); for (const [x, y, b] of [[0, 0, 16], [16, 0, 16], [32, 0, 17], [0, 9, 13], [13, 9, 16], [29, 9, 20], [0, 18, 14], [14, 18, 13]]) { P.R('#d8a83c', x, y, b - 1, 8); P.R('#ffe68a', x, y, b - 1, y ? 1 : 2); P.R('#a87a28', x, y + 7, b - 1, 1); P.R('#b8882c', x + 3, y + 4, 5, 1); P.R('#f0cc60', x + 8, y + 5, 3, 1); P.R('#8a5a2a', x + 4, y, 1, 8); } P.R('#fff2b0', 0, 0, 48, 1); }
      if (k === 2) { P.R(OUT, -1, -1, 50, 20); P.R(OUT, 0, 18, 29, 21); P.R('#4a90b8', 0, 0, 48, 18); P.R('#4a90b8', 1, 17, 27, 21); P.R('#c0e4f4', 0, 0, 48, 1); P.R('#74b4d4', 0, 1, 48, 1); P.R('#2f6890', 0, 16, 48, 2); P.R('#f4ecdc', 5, 5, 38, 9); P.text('WE MOVE', 11, 7, '#c8465a'); P.R('#2f6890', 1, 36, 27, 2); P.R('#74b4d4', 5, 21, 19, 12); P.poly('#ffd35c', [7, 27, 15, 21, 23, 27]); P.R('#fff0d0', 9, 27, 12, 5); P.R('#c8465a', 13, 28, 4, 4); }
      if (k === 3) { P.R(OUT, -1, -1, 50, 20); P.R(OUT, 0, 18, 29, 21); P.R('#e8b83c', 0, 0, 48, 18); P.R('#e8b83c', 1, 17, 27, 21); P.R('#fff2b0', 0, 0, 48, 1); P.R('#f8d878', 0, 1, 48, 1); P.R('#a87a28', 0, 16, 48, 2); P.R('#3a4a78', 0, 11, 48, 4); P.text('DRIP + CO', 6, 5, '#3a4a78'); P.R('#5aa8e0', 9, 22, 7, 7); P.poly('#5aa8e0', [9, 23, 12, 17, 16, 23]); P.R('#c8ecfc', 10, 24, 2, 3); P.R('#a87a28', 1, 36, 27, 2); }
      for (const q of [10, 38]) { P.R(lit(c, -0.5), q - 6, h - 12, 13, 5); wheel(P, q, h, 6); }
    } };
  }
  LOOK['4-1'] = {
    ground: '#74503e', top: '#5c6280', brick: '#f07a34', sky: roadSky, air: ['dust', '#ffffff', '#fff0b0'], pit: { c: ['#16202e', '#28465c', '#5c8c9c', '#c8e6ea'], y: 24, slow: 0.5 },
    layers: [{ p: 0.03, w: 800, y: -260, h: 390, paint: roadClouds }, { p: 0.09, w: 780, y: 24, h: 170, paint: roadFar }, { p: 0.28, w: 1100, y: 44, h: 150, paint: roadMain }, { p: 0.5, w: 980, y: 60, h: 134, paint: roadNear }],
    tile: roadTile, caps: ['#5c6280', '#eceae4', '#2c2a40', 7], under: { w: 512, paint: roadUnder }, spring: ['#f4ecf8', '#5a90d8', '#8a6a5a'],
    dress: [
      carDress([8, 10, 10, 11], '#d8465a', { load: 'box', lc: '#3f5a90', dog: 1 }), carDress([14, 10, 17, 11], '#5aa88a', { load: 'canoe', lc: '#c84a3c', wood: 1, hair: '#a87040' }), truckDress([21, 9, 23, 11], '#4a7ab8', 0),
      carDress([43, 10, 45, 11], '#e8a03c', { load: 'bags', skin: '#a87050' }), truckDress([55, 9, 57, 11], '#c8503c', 1),
      { at: [60, 7, 71, 7], m: [4, 11, 4, 66], paint(P, w) {   /* THE FLYOVER */
        for (const x of [14, 90, 166]) { P.R(OUT, x - 1, 16, 14, 65); P.R('#8c93a8', x, 16, 12, 64); P.R('#bcc3d4', x, 16, 3, 64); P.R('#6a7088', x + 9, 16, 3, 64); P.poly(OUT, [x - 14, 14, x + 26, 14, x + 13, 25, x - 1, 25]); P.poly('#9ca4b8', [x - 12, 15, x + 24, 15, x + 12, 24, x, 24]); P.R('#5a6078', x + 2, 30 + x % 20, 5, 1); } P.R('rgba(20,16,40,.35)', 0, 16, w, 4);
        P.R('#6a7490', -2, -9, w + 4, 2); P.R('#a8b4cc', -2, -9, w + 4, 1); for (let x = 2; x < w; x += 12) P.R('#6a7490', x, -9, 2, 9);
        P.R(OUT, -3, -1, w + 6, 18); P.R('#aab0c2', -2, 0, w + 4, 16); P.R('#fffdf4', -2, 0, w + 4, 1); P.R('#5c6280', -2, 1, w + 4, 4); for (let x = 4; x < w; x += 24) P.R('#ffcf4a', x, 2, 12, 2); P.R('#e4e8f0', -2, 5, w + 4, 1); P.R('#7c849c', -2, 13, w + 4, 3); for (let x = 30; x < w; x += 48) P.R('#7c849c', x, 6, 1, 8); for (let x = 9; x < w; x += 48) { P.R('#e8784a', x, 8, 8, 3); P.R('#ffe0b0', x, 8, 8, 1); }
      } },
      carDress([88, 10, 90, 11], '#8a68b8', { load: 'planks', dog: 1 }), truckDress([96, 9, 98, 11], '#5a9a6a', 2),
      carDress([114, 10, 115, 11], '#58a8c8', { load: 'box', lc: '#e8485a' }),
      { at: [116, 7, 124, 11], m: [1, 3, 6, 1], paint(P, w, h) {   /* THE SEMI's trailer */
        P.R('rgba(12,8,30,.4)', 0, h - 2, w, 3); P.R(OUT, w - 4, h - 20, 10, 6); P.R(OUT, -1, -1, w + 1, h - 14); P.R('#f4ecdc', 0, 0, w - 1, h - 17); P.R('#ffffff', 0, 0, w - 1, 2); P.R('#cfc4b8', 0, h - 22, w - 1, 5); P.R('#e8485a', 0, 6, w - 1, 3); P.R('#e8485a', 0, h - 26, w - 1, 3); for (let x = 8; x < w; x += 12) P.R('rgba(90,70,90,.14)', x, 9, 1, h - 35);
        P.big('KNOTTY BUNS', 13, 15, '#c8385a', 1, true); P.text('FRESH AT 5 IN THE', 13, 28, '#5a5a78'); P.text('MORNING', 13, 36, '#5a5a78');
        for (const x of [112, 126]) { P.oval(OUT, x, 25, 9, 8); P.oval('#c87a3c', x, 25, 8, 7); P.oval('#f0b060', x - 1, 23, 6, 4); P.ln('#ffe6b0', x - 5, 26, x + 4, 21); P.ln('#ffe6b0', x - 3, 29, x + 6, 24); } P.oval(OUT, 119, 37, 9, 7); P.oval('#c87a3c', 119, 37, 8, 6); P.oval('#f0b060', 118, 35, 6, 3); P.ln('#ffe6b0', 113, 38, 123, 33);
        P.R('#5a6078', 4, h - 17, w - 10, 5); P.R('#8a90a8', 4, h - 17, w - 10, 1); P.R(OUT, 90, h - 12, 3, 12); P.R('#8a90a8', 86, h - 3, 11, 2); for (const x of [12, 28, 44]) wheel(P, x, h, 8); P.R('#ff4a4a', 0, h - 21, 2, 3); for (let x = 20; x < w; x += 24) P.R('#ffb03c', x, h - 20, 3, 2);
      } },
      { at: [125, 9, 127, 11], m: [0, 12, 3, 1], paint(P, w, h) {   /* and its cab */
        P.R('rgba(12,8,30,.4)', 0, h - 2, w, 3); P.R(OUT, 0, -11, 5, 40); P.R('#c4ccdc', 1, -10, 3, 38); P.R('#ffffff', 1, -10, 1, 38); P.R(OUT, 4, -1, 45, h - 6); P.R('#d8465a', 5, 0, 43, h - 9); P.R('#ffc0b0', 5, 0, 43, 1); P.R('#f07a7a', 5, 1, 43, 2); P.R(OUT, 0, -1, 6, 3); P.R('#d8465a', 0, 0, 5, 2); P.R('#a82c48', 5, h - 16, 43, 6); P.R('#ffe6a0', 5, 22, 43, 2); glass(P, 24, 6, 20, 13); P.R('#e0a880', 34, 11, 5, 6); P.R('#3f7a4a', 33, 9, 8, 3); P.R('#8a5a3a', 34, 15, 5, 2); P.R(OUT, 21, 3, 1, h - 14); P.R(OUT, 9, 6, 9, 11); P.R('#5a2a48', 10, 7, 7, 9); P.R('#ffe0d0', 26, 26, 5, 1); for (let q = 0; q < 4; q++) P.R('#e4e8f4', 44, 26 + q * 3, 4, 2); P.R('#fff6c0', 44, 21, 5, 5); P.R('#d8dce8', 40, h - 10, 9, 4); for (const x of [12, 38]) wheel(P, x, h, 7);
      } },
      { at: [128, 4, 132, 4], m: [3, 20, 3, 26], paint(P, w) {   /* the green sign over the dig: its gantry holds it from above */
        P.R(OUT, -3, -20, w + 6, 6); P.R('#8a93a8', -2, -19, w + 4, 4); P.R('#c4ccdc', -2, -19, w + 4, 1); for (const x of [8, w - 11]) { P.R(OUT, x, -15, 4, 15); P.R('#8a93a8', x + 1, -15, 2, 15); } P.R(OUT, -1, -1, w + 2, 41); P.R('#2f8a58', 0, 0, w, 39); P.R('#f4fff4', 0, 0, w, 2); P.R('#f4fff4', 0, 37, w, 1); P.R('#f4fff4', 0, 0, 1, 38); P.R('#f4fff4', w - 1, 0, 1, 38); P.R('#4cac74', 1, 2, w - 2, 1); P.big('EDMONTON', 16, 7, '#ffffff'); P.text('11 KM  11 HOURS', 10, 18, '#ffe08a'); P.R('#ffcf4a', 4, 26, w - 8, 9); P.text('ROAD WORK', 23, 28, '#2c2a40');
      } },
      { at: [148, 6, 153, 7], m: [30, 13, 30, 66], paint(P, w, h) {   /* THE OVERPASS */
        for (const x of [-22, w + 6]) { P.R(OUT, x - 1, 20, 18, 78); P.R('#8c93a8', x, 20, 16, 76); P.R('#bcc3d4', x, 20, 3, 76); P.R('#6a7088', x + 12, 20, 4, 76); for (let y = 34; y < 90; y += 15) P.R('#7a8198', x + 3, y, 9, 1); } P.R('rgba(27,18,32,.55)', -28, 32, w + 56, 5);
        P.R('#7c86a0', -30, 7, 30, 12); P.R('#aab2c6', -30, 7, 30, 1); P.R('#7c86a0', w, 7, 30, 12); P.R('#aab2c6', w, 7, 30, 1); P.R('#6a7490', 0, -11, w, 2); P.R('#a8b4cc', 0, -11, w, 1); for (let x = 2; x < w; x += 13) P.R('#6a7490', x, -11, 2, 11);
        P.R(OUT, -1, -1, w + 2, h + 2); P.R('#aab0c2', 0, 0, w, h); P.R('#fffdf4', 0, 0, w, 1); P.R('#5c6280', 0, 1, w, 5); for (let x = 3; x < w; x += 24) P.R('#ffcf4a', x, 3, 12, 2); P.R('#e4e8f0', 0, 6, w, 1); P.R('#7c849c', 0, 24, w, 1); P.R('#8a91a6', 0, 25, w, 7); for (let x = 0; x < w; x += 16) { P.R('#7c849c', x, 7, 1, 25); P.R('#c4cad8', x + 1, 7, 1, 17); }
        P.R('#2f8a58', 3, 9, 44, 13); P.R('#f4fff4', 3, 9, 44, 1); P.R('#f4fff4', 3, 21, 44, 1); P.text('LOW: DUCK', 7, 13, '#ffffff');
      } },
      carDress([164, 10, 166, 11], '#48a0b0', { load: 'bags', dog: 1 }), truckDress([173, 9, 175, 11], '#8a93a8', 3), carDress([190, 10, 191, 11], '#e8b83c', { load: 'canoe', lc: '#4a8a5a' }),
      { at: [193, 8, 200, 11], m: [3, 3, 4, 1], paint(P, w, h) {   /* THE CITY BUS */
        P.R('rgba(12,8,30,.4)', 2, h - 2, w - 4, 3); P.R(OUT, -2, -1, w + 4, h - 5); P.R('#f4f0ea', -1, 0, w + 2, h - 8); P.R('#ffffff', -1, 0, w + 2, 2); P.R('#d0d4e0', -1, 5, w + 2, 1); P.R('#2f5fa8', -1, 33, w + 2, 16); P.R('#6a9cdc', -1, 33, w + 2, 1); P.R('#ffcf4a', -1, 38, w + 2, 2); P.R('#1f4480', -1, 47, w + 2, 6); P.R('#c8ccd8', -1, 52, w + 2, 4);
        P.R(OUT, 4, 9, w - 6, 21); for (let q = 0; q < 6; q++) { const x = 6 + q * 17; P.fadeV(x, 11, 15, 17, ['#cfeefc', '#7ab4dc'], 4); P.poly('rgba(255,255,255,.55)', [x + 2, 28, x + 7, 11, x + 10, 11, x + 5, 28]); if (q !== 4) { P.R(['#e0a880', '#a87050', '#f0c8a4', '#8a5a40', '', '#e0a880'][q], x + 5, 18, 5, 5); P.R(['#4a3040', '#2a2030', '#d8a048', '#2a2030', '', '#c8c8d8'][q], x + 4, 16, 6, 3); P.R(['#c8465a', '#4a9a6a', '#e0a03c', '#8a58b8', '', '#4a7ab8'][q], x + 3, 23, 9, 5); } }
        P.R(OUT, w - 22, 9, 24, 21); P.fadeV(w - 20, 11, 21, 17, ['#e0f6ff', '#8cc4e4'], 4); P.R('#c88a60', w - 12, 17, 5, 5); P.R('#2f5fa8', w - 13, 15, 7, 3); P.R('#2f5fa8', w - 14, 22, 9, 6);
        for (const x of [40, 91]) { P.R(OUT, x, 9, 15, 44); P.R('#a8c8e0', x + 2, 11, 5, 40); P.R('#a8c8e0', x + 8, 11, 5, 40); P.R('#ffffff', x + 2, 11, 1, 40); }
        P.R(OUT, w - 40, 3, 38, 7); P.text('SORRY', w - 32, 4, '#ffb43c'); P.text('4 TOWN', 58, 42, '#ffffff'); P.R('#fff6c0', w - 3, 42, 4, 5); P.R('#ff4a4a', -1, 40, 2, 6); for (const x of [22, 106]) { P.R(OUT, x - 9, h - 15, 19, 6); wheel(P, x, h, 8); }
      } },
      { at: [194, 1, 201, 7], deco: true, m: [2, 2, 2, 66], paint(P) {   /* the sign gantry over the bus, a magpie's nest on top */
        for (const x of [0, 118]) { P.R(OUT, x - 1, 12, 8, 166); P.R('#7c86a0', x, 12, 6, 166); P.R('#b8c0d4', x, 12, 2, 166); } P.R(OUT, 0, 22, 124, 7); P.R('#7c86a0', 0, 23, 124, 5); P.R('#b8c0d4', 0, 23, 124, 1); for (let x = 8; x < 116; x += 12) { P.ln('#5a6480', x, 29, x + 6, 72); P.ln('#5a6480', x + 12, 29, x + 6, 72); } P.R(OUT, 0, 72, 124, 5); P.R('#7c86a0', 0, 73, 124, 3); P.oval('#5a3c30', 100, 14, 14, 6); for (let q = 0; q < 14; q++) P.ln(q % 2 ? '#8a6448' : '#6a4a38', 87 + q * 2, 10 + (q * 5) % 7, 95 + q * 2, 8 + (q * 7) % 9); P.R('#ffd35c', 108, 8, 2, 2); P.R('#d8e8f8', 94, 9, 2, 1);
      } },
      ...[[195, 5, 'STOP'], [198, 2, 'SLOW']].map(([x, y, s]) => ({ at: [x, y, x + 1, y], m: [2, 3, 2, 14], paint(P, w) { P.R(OUT, -2, -1, w + 4, 27); P.R('#2f8a58', -1, 0, w + 2, 25); P.R('#f4fff4', -1, 0, w + 2, 2); P.R('#f4fff4', -1, 23, w + 2, 1); P.R('#4cac74', -1, 2, w + 2, 1); P.text(s, 9, 7, '#ffffff'); P.text('?', 15, 15, '#ffe08a'); } })),
      { at: [221, 4, 231, 9], deco: true, m: [4, 4, 4, 0], paint(P, w, h) {   /* WELCOME */
        for (const x of [16, w - 22]) { P.R(OUT, x - 1, 40, 8, h - 40); P.R('#9a6a44', x, 40, 6, h - 40); P.R('#d8a068', x, 40, 2, h - 40); } P.R(OUT, -3, -3, w + 6, 53); P.R('#2f8a58', -2, -2, w + 4, 51); P.R('#f4fff4', 1, 1, w - 2, 1); P.R('#f4fff4', 1, 45, w - 2, 1); P.R('#f4fff4', 1, 1, 1, 45); P.R('#f4fff4', w - 2, 1, 1, 45); P.text('WELCOME TO', 68, 6, '#ffe9b0'); P.big('EDMONTON', 40, 15, '#ffffff', 2); P.text('YOU MADE IT', 24, 36, '#ffe08a'); P.text('ALMOST', 112, 36, '#ffe08a'); veil(P, w + 8, -4, 60, '#a8cce0', 0.2);
      } }
    ]
  };

  /* ======================= 4-2 THE OLD NEIGHBOURHOOD: it snowed all night, a cold bright morning at the park (no house of anybody: only roofs far away) ======================= */
  const SN = '#f4f8fc', SB = '#c2d4ee', SD = '#93acd6';
  /* a bare tree, snow on the upper side of its branches */
  function bare(P, x, y, h, c, o) {
    o = o || {}; const r = rnd((o.seed || 1) * 97 + Math.round(x)), snow = o.snow === undefined ? SN : o.snow;
    const br = (X, Y, a, l, w, d) => { const X1 = X + Math.cos(a) * l, Y1 = Y + Math.sin(a) * l; if (w > 1 && !o.pale) P.ln(OUT, X, Y, X1, Y1, w + 2); P.ln(c, X, Y, X1, Y1, w); if (w > 2) P.ln(lit(c, 0.25), X - w / 2 + 0.5, Y, X1 - w / 2 + 0.5, Y1); if (snow && Math.abs(Math.cos(a)) > 0.3) P.ln(snow, X, Y - w / 2 - 0.5, X1, Y1 - w / 2 - 0.5); if (d > 0) { const n = d > 2 ? 3 : 2; for (let i = 0; i < n; i++) br(X1, Y1, a + (i - (n - 1) / 2) * r(0.5, 0.85) + r(-0.15, 0.15), l * r(0.62, 0.82), Math.max(1, w * 0.62), d - 1); } };
    br(x, y, -Math.PI / 2 + r(-0.06, 0.06), h * 0.34, Math.max(2, h * 0.075), o.deep || 4); if (snow) { P.R(snow, x - h * 0.08, y - 2, h * 0.16, 2); }
  }
  /* a heap of snow: flat foot, blue shadow, bright top */
  function heap(P, x, y, w, h, c, seed) { const r = rnd(seed || 3), a = r(6), b = r(6); for (let q = 0; q < w; q++) { const f = q / (w - 1) * 2 - 1, t = Math.max(0, Math.round(h * Math.pow(1 - f * f, 0.62) * (0.88 + 0.12 * Math.sin(q * 0.16 + a) + 0.05 * Math.sin(q * 0.41 + b)))); if (!t) continue; P.R(c[0], x + q, y - t, 1, t); P.R(c[1], x + q, y - t, 1, Math.max(1, t * (0.62 - f * 0.24))); P.R(c[2], x + q, y - t, 1, Math.max(1, Math.min(4, t * (0.3 - f * 0.2)))); } }
  function snowSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#2c5ca8'], [0.55, '#4f8ed0'], [0.76, '#9cc8ec'], [0.88, '#dce6f2'], [0.95, '#ffdfcc'], [1, '#ffd0b0']], 46);
    const x = Math.round(w * 0.24), y = 92; P.g.save(); P.g.globalCompositeOperation = 'lighter'; P.g.strokeStyle = 'rgba(255,240,220,.09)'; P.g.lineWidth = 3; P.g.beginPath(); P.g.arc(x, y, 74, 0, 7); P.g.stroke(); P.g.restore();   /* a halo of ice, and the two sun dogs */
    sun(P, x, y, 9, '#ffe0a8'); for (const s of [-1, 1]) { P.glow('#ffb880', x + s * 74, y, 20, 0.42, 28); P.glow('#fff0d8', x + s * 74, y, 6, 0.5, 9); }
  }
  function snowHigh(P, w) {
    const C = ['#a8c4e8', '#d0e0f4', '#f0f6fc'];
    for (const [y, c, n] of [[-180, 'rgba(255,255,255,.22)', 10], [-90, 'rgba(255,255,255,.26)', 12], [10, 'rgba(255,255,255,.34)', 12], [60, 'rgba(255,240,232,.45)', 10]]) S.streaks(P, w, y, 34, c, n, y + 400);
    S.cloud(P, 150, -60, 44, C, 2); S.cloud(P, 560, -130, 58, C, 3); S.cloud(P, 420, 52, 34, C, 4); S.cloud(P, 690, 74, 26, C, 5);
  }
  function snowFar(P, w) {   /* the trees of the valley, and roofs with their smoke going straight up: that is how cold it is */
    S.ridge(P, w, 128, [[8, 2, 0.4], [4, 5, 2]], '#aac0e0', 200, { rim: '#cfdcf0' });
    for (let i = 0; i < 54; i++) S.pine(P, i * w / 54 + (i * 13) % 9, 136 + (i * 5) % 6, 16 + (i * 7) % 13, i % 2 ? '#7c98c0' : '#8ca8cc', { out: '#7490ba', trunk: '#7488ac', snow: i % 3 ? null : '#d8e4f4' });
    S.ridge(P, w, 142, [[3, 2, 1], [2, 5, 0]], '#d4e0f2', 200, { rim: '#f0f6fc' });
    const roof = (x, y, ww, c) => { P.R(c, x, y - 7, ww, 9); P.R(lit(c, 0.2), x, y - 7, 2, 9); P.poly('#8ea4c8', [x - 4, y - 6, x + ww * 0.3, y - 16, x + ww * 0.7, y - 16, x + ww + 4, y - 6]); P.poly('#eef4fc', [x - 4, y - 7, x + ww * 0.3, y - 17, x + ww * 0.7, y - 17, x + ww + 4, y - 7]); P.poly('#c8d8ee', [x + ww * 0.56, y - 7, x + ww * 0.62, y - 17, x + ww * 0.7, y - 17, x + ww + 4, y - 7]); P.R('#b08078', x + ww * 0.62, y - 22, 4, 7); P.R('#f4f8fc', x + ww * 0.62, y - 23, 4, 2); P.R('#ffd890', x + 4, y - 5, 3, 3); P.R('#ffd890', x + ww - 8, y - 5, 3, 3); };
    for (let i = 0; i < 15; i++) { const x = i * 48 + (i * 17) % 14, y = 148 + (i * 7) % 5; roof(x, y, 22 + (i * 5) % 10, ['#a8a0b8', '#b4a8a4', '#98a8c0', '#b0a0a8'][i % 4]); if (i % 4 === 1) { const X = x + (22 + (i * 5) % 10) * 0.62 + 2; for (let q = 0; q < 22; q++) P.disc(q % 2 ? 'rgba(244,240,248,.32)' : 'rgba(255,236,228,.32)', X + Math.sin(q * 0.35 + i) * 1.6 + q * 0.3, y - 25 - q * (1.4 + i % 3 * 0.5), 1.4 + q * 0.16); } }
    S.ridge(P, w, 154, [[2, 3, 0]], '#c6d6ee', 200, { rim: '#eaf2fc' }); for (let i = 0; i < 22; i++) bare(P, (i * 91) % w, 158, 15 + (i * 7) % 9, '#8c98bc', { seed: i, pale: 1, deep: 2, snow: null });
    veil(P, w, 90, 110, '#ffe4d8', 0.1, 0.16);
  }
  const hillAt = (x) => { const f = x < 236 ? Math.max(0, (x - 110) / 126) : Math.max(0, 1 - (x - 236) / 236); return 168 - 74 * (f * f * (3 - 2 * f)); };
  function snowPark(P, w) {
    S.ridge(P, w, 165, [[2, 2, 0], [1, 5, 1]], '#dce8f6', 200, { rim: '#ffffff', fade: '#a8c0e4' });
    /* THE BIG HILL: it was even bigger when he was four */
    for (let x = 108; x < 474; x++) { const t = Math.round(hillAt(x)), s = (hillAt(x + 2) - hillAt(x - 2)) / 4; P.R(s < -0.05 ? '#eef4fc' : '#d2e0f4', x, t, 1, 172 - t); P.R('#ffffff', x, t, 1, 2); P.R(s < -0.05 ? '#d8e6f8' : '#b4c8e8', x, t + (170 - t) * 0.62, 1, (170 - t) * 0.38); }
    for (const [d, c] of [[6, '#b4c8e8'], [11, '#c0d2ee'], [19, '#b4c8e8'], [24, '#c0d2ee']]) for (let x = 250; x < 460; x++) if (hillAt(x) + d < 168) P.R(c, x, hillAt(x) + d + Math.sin(x / 19) * 2, 1, 1);   /* tracks */
    for (let q = 0; q < 12; q++) P.R('#b4c8e8', 226 - q * 8, hillAt(226 - q * 8) + 7 + (q % 2) * 2, 3, 2); 
    guy(P, 232, 95, '#d8465a', { hat: '#3f7ac8', legs: '#4a5a88', arm: 2 }); guy(P, 246, 96, '#e0a03c', { hat: '#8a58b8', legs: '#4a5a88' }); guy(P, 196, hillAt(196) + 3, '#4a9a6a', { hat: '#d8465a', legs: '#4a5a88' }); P.ln('#7a5a58', 192, hillAt(196) - 5, 180, hillAt(180) + 3); P.R('#c84a5a', 172, hillAt(176) + 2, 12, 3);
    S.pine(P, 128, 170, 52, '#5a86a0', { snow: SN, out: '#3c5c84' }); S.pine(P, 154, 172, 40, '#5a86a0', { snow: SN, out: '#3c5c84' }); bare(P, 62, 170, 76, '#7a6880', { seed: 4 });
    /* the rink: boards, a lamp at each end, a shack to warm up in */
    P.R('#5a78ac', 508, 152, 176, 18); P.R('#cfe4f8', 510, 158, 172, 12); P.fadeV(510, 158, 172, 12, ['#d8ecfc', '#a4c8ec'], 4); P.R('#ffffff', 520, 161, 60, 1); P.R('#ffffff', 600, 165, 48, 1); P.R('#e88a9a', 594, 158, 2, 12); P.R('#7aa0dc', 548, 158, 2, 12); P.R('#7aa0dc', 640, 158, 2, 12);
    P.R(OUT, 505, 146, 182, 13); P.R('#f0f4fa', 506, 147, 180, 9); P.R('#ffffff', 506, 145, 180, 3); P.R('#e0b04a', 506, 155, 180, 3); for (let x = 520; x < 686; x += 24) P.R('#b8c8e0', x, 148, 1, 8); for (const [x, c] of [[528, '#d8465a'], [604, '#4a7ab8'], [652, '#5a9a6a']]) { P.R(c, x, 149, 13, 5); P.R(lit(c, 0.35), x, 149, 13, 1); }
    for (const x of [500, 690]) { P.R('#4a5a88', x, 88, 3, 82); P.R('#8a9ac4', x, 88, 1, 82); P.R('#4a5a88', x - 6, 84, 15, 5); P.R('#fff4d0', x - 5, 88, 13, 2); P.R(SN, x - 6, 82, 15, 3); } P.hang('#5a6a98', 502, 90, 691, 90, 16, 15, (x, y, k) => { const c = ['#ffd27a', '#ff9aa8', '#9adcff', '#b4f0a8'][k % 4]; P.glow(c, x, y + 3, 6, 0.45); P.R(c, x - 1, y + 1, 3, 3); });
    P.R(OUT, 704, 138, 52, 33); P.R('#b8684a', 705, 139, 50, 32); for (let q = 144; q < 170; q += 5) P.R('#98503c', 705, q, 50, 1); P.R('#d88a64', 705, 139, 2, 32); P.R(OUT, 713, 147, 14, 24); P.R('#6a7ab0', 714, 148, 12, 23); P.R(OUT, 733, 147, 16, 12); P.R('#ffcf72', 734, 148, 14, 10); P.R('#b8684a', 740, 148, 2, 10); P.glow('#ffb45c', 741, 153, 24, 0.6); P.poly(OUT, [699, 140, 706, 126, 754, 126, 761, 140]); P.poly(SN, [701, 138, 707, 125, 753, 125, 759, 138]); P.poly(SB, [736, 138, 740, 125, 753, 125, 759, 138]); P.R(OUT, 743, 114, 7, 12); P.R('#8a90a8', 744, 115, 5, 11); for (let q = 0; q < 7; q++) P.disc('rgba(244,240,248,.7)', 747 + Math.sin(q) * 2, 110 - q * 6, 2 + q * 0.6); for (let q = 703; q < 758; q += 6) P.R('#e4f4ff', q, 139, 1, 3 + (q * 7) % 5);
    /* the playground under its snow */
    const bar = (x0, y0, x1, y1, c) => { P.ln(OUT, x0, y0, x1, y1, 4); P.ln(c, x0, y0, x1, y1, 2); }; bar(782, 170, 790, 126, '#d8584a'); bar(798, 170, 790, 126, '#d8584a'); bar(846, 170, 854, 126, '#d8584a'); bar(862, 170, 854, 126, '#d8584a'); bar(788, 126, 856, 126, '#e8c04a'); P.R(SN, 787, 121, 70, 4); for (const x of [806, 828]) { P.R('#8a93b0', x, 128, 1, 29); P.R('#8a93b0', x + 12, 128, 1, 29); P.R('#3f5a90', x - 1, 157, 15, 3); P.R(SN, x - 1, 153, 15, 4); }
    P.R(OUT, 884, 124, 5, 48); P.R('#4a9a8a', 885, 124, 3, 48); P.R(OUT, 902, 124, 5, 48); P.R('#4a9a8a', 903, 124, 3, 48); for (let y = 134; y < 168; y += 8) P.R('#4a9a8a', 886, y, 18, 2); P.poly(OUT, [900, 132, 910, 131, 948, 162, 958, 164, 958, 171, 944, 171, 904, 140]); P.poly('#e8b03c', [902, 133, 910, 133, 947, 164, 957, 166, 957, 169, 944, 169, 904, 138]); P.poly(SN, [902, 129, 910, 129, 947, 160, 957, 162, 957, 165, 946, 165, 906, 134]); P.poly(OUT, [878, 126, 895, 110, 913, 126]); P.poly('#d8584a', [880, 125, 895, 112, 911, 125]); P.poly(SN, [879, 122, 895, 107, 912, 122, 903, 121, 895, 116, 886, 122]);
    /* the snow family */
    const man = (x, y, s, c, hat) => { for (const [d, r] of [[0, 9], [13, 7], [23, 5]]) { P.disc('#7c98c8', x, y - (r + d) * s, r * s + 1); P.disc('#dfeafa', x, y - (r + d) * s, r * s); P.disc('#ffffff', x - 2 * s, y - (r + d + 1.5) * s, r * s * 0.66); } P.R(c, x - 5 * s, y - 24 * s, 11 * s, 3 * s); P.R(c, x + 3 * s, y - 23 * s, 3 * s, 8 * s); P.R(OUT, x - 2, y - 30 * s, 1, 1); P.R(OUT, x + 1, y - 30 * s, 1, 1); P.poly('#ff9a4a', [x, y - 28 * s, x + 6 * s, y - 27 * s, x, y - 26 * s]); if (hat) { P.R(hat, x - 5 * s, y - 34 * s, 11 * s, 2); P.R(hat, x - 3 * s, y - 39 * s, 7 * s, 6 * s); } P.ln('#7a5a58', x - 7 * s, y - 17 * s, x - 14 * s, y - 24 * s); P.ln('#7a5a58', x + 7 * s, y - 17 * s, x + 14 * s, y - 22 * s); };
    man(986, 172, 0.95, '#d8465a', '#3a3a5c'); man(1010, 172, 0.72, '#4a9a6a', '#8a58b8'); man(1028, 172, 0.5, '#e0a03c'); 
    /* garages along the back lane, a hoop with icicles */
    S.fence(P, 0, 172, 52, 20, '#a88a80'); P.R(SN, 0, 150, 52, 3); S.fence(P, 1044, 172, 16, 20, '#a88a80'); P.R(SN, 1044, 150, 16, 3);
    bare(P, 484, 170, 70, '#7a6880', { seed: 7 }); bare(P, 772, 170, 58, '#8a7484', { seed: 11 }); S.pine(P, 868, 171, 44, '#5a86a0', { snow: SN, out: '#3c5c84' }); S.pine(P, 966, 170, 60, '#5a86a0', { snow: SN, out: '#3c5c84' });
    veil(P, w, 40, 160, '#d4e2f6', 0.14, 0.26);
  }
  function snowParkLive(P, x, t, W, lite) {   /* sleds on the hill, skaters on the rink */
    for (const [d, c, k] of [[0, '#d8465a', 0], [190, '#4a7ab8', 1], [310, '#e0a03c', 2]]) { const f = ((t + d) % 420) / 230; if (f > 1) continue; const q = f * f * 0.75 + f * 0.25, X = 252 + q * 200, Y = Math.round(hillAt(X)) + 2, sx = Math.round(x + X); if (sx < -20 || sx > W + 20) continue; P.R('#6a5a70', sx - 8, Y - 1, 16, 2); P.R('#d8a070', sx - 8, Y - 3, 16, 2); P.R(c, sx - 3, Y - 9, 6, 6); P.R('#f0c8a4', sx - 1, Y - 13, 4, 4); P.R(['#3f7ac8', '#e0a03c', '#4a9a6a'][k], sx - 2, Y - 15, 5, 3); if (!lite) { P.R('rgba(255,255,255,.9)', sx - 13, Y - 4, 3, 2); P.R('rgba(255,255,255,.6)', sx - 18, Y - 6, 3, 2); } }
    for (const [d, c, s] of [[0, '#5a7ac0', 1], [2.3, '#c85a6a', 1.3]]) { const X = Math.round(x + 596 + Math.sin(t / 90 * s + d) * 70); if (X < -10 || X > W + 10) continue; P.R('#3a3a5c', X - 2, 160, 2, 5); P.R('#3a3a5c', X + 1, 161, 2, 5); P.R(c, X - 3, 152, 6, 8); P.R('#f0c8a4', X - 2, 147, 4, 5); P.R(lit(c, -0.3), X - 2, 145, 5, 3); }
  }
  function snowNear(P, w) {
    const C = ['#8aa6d4', '#a9c0e4', '#cfdef4'];
    for (const [x, ww, h] of [[10, 130, 20], [170, 90, 14], [300, 150, 22], [470, 110, 16], [600, 140, 21], [770, 100, 15], [880, 110, 19]]) heap(P, x, 194, ww, h, C, x);
    S.fence(P, 40, 190, 150, 24, '#8a7488'); S.fence(P, 330, 190, 118, 24, '#8a7488'); S.fence(P, 640, 190, 140, 24, '#8a7488'); for (const [x, ww] of [[40, 150], [330, 118], [640, 140]]) for (let q = 0; q < ww; q += 9) { P.R('#dfe9f8', x + q - 1, 164, 8, 3); P.R('#b4c8e8', x + q - 1, 167, 7, 1); }
    /* a mitten somebody found, skates on a nail, a red shovel, berries */
    P.R('#c85a6a', 97, 160, 5, 7); P.R('#c85a6a', 102, 162, 2, 3); P.R('#f4d8dc', 97, 166, 5, 2); for (const x of [380, 390]) { P.R('#e8ecf6', x, 171, 5, 8); P.R('#e8ecf6', x, 176, 8, 3); P.R('#5a6a98', x - 1, 180, 10, 1); P.ln('#5a5470', x + 2, 171, 386, 166); } P.ln('#6a5070', 508, 152, 500, 186, 2); P.poly('#b85060', [495, 176, 505, 178, 503, 191, 493, 189]);
    for (const [x, h] of [[232, 34], [560, 30], [822, 36]]) { bare(P, x, 188, h, '#6a5a80', { seed: x, deep: 3, snow: '#cfdef4' }); const r = rnd(x); for (let i = 0; i < 9; i++) P.R('#c84a5a', x - h * 0.4 + r(h * 0.8), 188 - h * 0.45 - r(h * 0.42), 2, 2); }
    for (const [x, ww, h] of [[-20, 120, 10], [120, 140, 9], [282, 100, 12], [420, 150, 9], [590, 110, 12], [720, 150, 9], [890, 110, 11]]) heap(P, x, 196, ww, h, ['#9cb4dc', '#b8cbe8', '#dde8f8'], x + 5);
    veil(P, w, 100, 100, '#a4bce2', 0.2, 0.2);
  }
  function snowUnder(P, w, h) {   /* under the snow everybody sleeps until May */
    const r = rnd(52); P.fadeV(0, 0, w, h, ['#66709a', '#525684', '#3c3a68', '#242044'], 26);
    for (let i = 0; i < 90; i++) { const x = r(w), y = 6 + r(h - 20), k = 2 + r(5); P.oval('#262048', x, y + 1, k + 1, k * 0.7 + 1); P.oval(['#7c84a8', '#8a7c98', '#6c7ca4'][i % 3], x, y, k, k * 0.7); P.R('rgba(230,240,255,.35)', x - k * 0.4, y - k * 0.4, k * 0.7, 1); }
    for (let i = 0; i < 26; i++) { const x = r(w), y = r(90), l = 6 + r(16); P.R('#a8d8f4', x, y, l, 2); P.R('#e8f8ff', x, y, l * 0.6, 1); }   /* lenses of ice */
    for (let i = 0; i < 7; i++) { let x = r(w), y = 0; for (let q = 0; q < 22; q++) { const a = x + r(-4, 4), b = y + 3 + r(3); P.ln('#9a86a0', x, y, a, b, q < 8 ? 2 : 1); x = a; y = b; } }
    const den = (x, y, a, b, f) => { P.glow('#ffb45c', x, y, a * 1.7, 0.5); P.oval(OUT, x, y, a + 3, b + 3); P.oval('#7a4a44', x, y, a, b); P.oval('#a86a4a', x, y + 2, a * 0.92, b * 0.86); P.oval('#c8885a', x - 4, y - 2, a * 0.6, b * 0.5); P.clip(x - a, y - b, a * 2, b * 2 - 5, () => 0); P.R('#5a3634', x - a * 0.86, y + b * 0.58, a * 1.72, 3); P.R('#d8a070', x - a * 0.86, y + b * 0.58, a * 1.72, 1); f(x, Math.round(y + b * 0.58)); };
    const zz = (x, y) => { P.text('Z', x, y, '#e8f0ff'); P.text('Z', x + 6, y - 7, '#e8f0ff'); P.text('Z', x + 13, y - 13, '#c8d8f8'); };
    den(110, 74, 66, 36, (x, y) => {   /* the bear */ P.oval(OUT, x + 2, y - 14, 40, 17); P.oval('#6a4434', x + 2, y - 14, 38, 15); P.oval('#8a5c44', x - 4, y - 19, 26, 8); P.disc(OUT, x - 30, y - 16, 13); P.disc('#6a4434', x - 30, y - 16, 12); P.disc('#8a5c44', x - 32, y - 18, 8); P.disc('#6a4434', x - 38, y - 27, 4); P.disc('#6a4434', x - 24, y - 28, 4); P.oval('#d8a880', x - 37, y - 12, 6, 4); P.R(OUT, x - 42, y - 14, 3, 2); P.R(OUT, x - 35, y - 18, 4, 1); P.R('#c84a5a', x - 8, y - 22, 44, 21); for (let q = 0; q < 44; q += 8) for (let s = 0; s < 20; s += 8) P.R((q + s) % 16 ? '#e8707a' : '#a83a50', x - 8 + q, y - 22 + s, 4, 4); P.R('#f4e8e0', x - 8, y - 23, 44, 3); zz(x - 28, y - 40); });
    den(330, 60, 50, 28, (x, y) => { for (const [d, c] of [[-26, '#c8a080'], [-4, '#b89078'], [18, '#d8b090']]) { P.R('#4a6ab0', x + d - 8, y - 9, 20, 9); P.R('#7c9cd8', x + d - 8, y - 9, 20, 2); P.R('#f4f0fa', x + d - 8, y - 12, 8, 4); P.oval(c, x + d - 4, y - 13, 5, 4); P.R(OUT, x + d - 6, y - 13, 3, 1); } P.R('#f4ecd8', x - 12, y - 32, 26, 12); P.text('MAY 1', x - 9, y - 29, '#c84a5a'); zz(x + 26, y - 20); });
    den(236, 178, 60, 32, (x, y) => {   /* a box he buried when he was four */ P.R(OUT, x - 24, y - 24, 48, 24); P.R('#4a90b8', x - 23, y - 23, 46, 23); P.R('#a0d4ec', x - 23, y - 23, 46, 2); P.R('#2f6890', x - 23, y - 15, 46, 2); P.R('#ffd35c', x - 4, y - 18, 8, 7); P.text('TREASURE', x - 16, y - 9, '#ffffff'); P.R('#c8ccd8', x + 30, y - 22, 3, 22); P.oval('#c8ccd8', x + 31, y - 25, 4, 5); P.R('#ffffff', x + 28, y - 27, 3, 3); P.R('#ffffff', x + 33, y - 27, 3, 3); P.R(OUT, x + 29, y - 26, 1, 1); P.R(OUT, x + 34, y - 26, 1, 1); P.disc('#e8707a', x - 36, y - 5, 5); P.disc('#ffffff', x - 37, y - 6, 2); });
    den(440, 196, 46, 27, (x, y) => { P.oval('#5a9a6a', x - 12, y - 8, 11, 8); P.disc('#5a9a6a', x - 18, y - 16, 4); P.disc('#5a9a6a', x - 7, y - 16, 4); P.R(OUT, x - 20, y - 16, 4, 1); P.R(OUT, x - 9, y - 16, 4, 1); P.R('#2f5a44', x - 17, y - 7, 10, 1); P.R('#e8707a', x + 6, y - 6, 22, 6); P.R('#f4e8e0', x + 6, y - 7, 22, 2); P.oval('#5a9a6a', x + 12, y - 10, 6, 4); zz(x + 14, y - 22); });
    den(96, 262, 56, 30, (x, y) => { for (const d of [-26, 0, 26]) { P.oval('#f4f0fa', x + d, y - 7, 9, 7); P.disc('#f4f0fa', x + d - 7, y - 12, 5); P.R('#f4f0fa', x + d - 14, y - 14, 7, 2); P.R('#ffb0c0', x + d - 13, y - 14, 5, 1); P.R(OUT, x + d - 9, y - 12, 2, 1); } P.R('#e88a3c', x - 40, y - 4, 10, 3); P.R('#6cac50', x - 43, y - 5, 4, 4); zz(x + 30, y - 24); });
    P.dark(w / 2, h, w * 0.7, 0.55, 160);
  }
  const snowBlock = (P, tx, ty, i) => { P.R('#5a78ac', 0, 0, 16, 16); for (const [x, y, w] of [[0, 0, 9], [10, 0, 6], [0, 8, 5], [6, 8, 10]]) { P.R('#c4d8f0', x, y, w, 7); P.R('#ffffff', x, y, w, 2); P.R('#a0badf', x, y + 6, w, 1); P.R('#dfeafa', x, y + 2, 1, 4); } };
  const snowShelf = (P, tx, ty, i) => { P.R(OUT, i.l ? 0 : -1, 0, 16 + (i.l ? 0 : 1) + (i.r ? 0 : 1), 9); P.R('#8a5f4a', 0, 5, 16, 3); P.R('#b48464', 0, 5, 16, 1); P.R(SN, 0, 0, 16, 5); P.R('#ffffff', 0, 0, 16, 2); P.R(SB, 0, 4, 16, 1); P.R('#e4f4ff', 3 + i.h % 9, 8, 1, 3 + i.h % 3); };
  const snowGround = tiles.snow({ rock: '#5d6b98', snow: SN });
  LOOK['4-2'] = {
    ground: '#5d6b98', top: SN, brick: '#a8c0e4', sky: snowSky, air: 'snow', pit: { c: ['#1b2c54', '#37689c', '#8cc4e6', '#eef8ff'], y: 20, slow: 0.4 },
    layers: [{ p: 0.03, w: 760, y: -260, h: 360, paint: snowHigh }, { p: 0.09, w: 720, y: 60, h: 134, paint: snowFar }, { p: 0.27, w: 1060, y: 40, h: 154, paint: snowPark, live: snowParkLive }, { p: 0.5, w: 980, y: 130, h: 64, paint: snowNear }],
    tile: mk({ brickFn: snowBlock, shelfFn: snowShelf }, (P, tx, ty, i) => snowGround(P, 1, tx, ty, i)), caps: [SN, '#ffffff', SD, 7], under: { w: 520, paint: snowUnder }, spring: ['#4a90d8', '#ffffff', '#8a5f4a'],
    dress: [
      { at: [8, 11, 10, 11], m: [6, 1, 6, 0], paint(P, w) {   /* what the plow left */
        P.poly('#6a80ac', [-6, 16, -3, 6, 0, -1, w, -1, w + 4, 7, w + 6, 16]); P.poly('#b8cce8', [-4, 16, -1, 6, 0, 0, w, 0, w + 2, 8, w + 4, 16]); P.R('#ffffff', 0, 0, w, 3); for (const [x, y, a, b] of [[2, 5, 10, 6], [14, 8, 9, 6], [25, 4, 12, 7], [38, 9, 8, 5]]) { P.round('#8aa4d0', x, y, a, b); P.round('#dce8f8', x, y, a - 1, b - 1); P.R('#ffffff', x + 1, y, a - 4, 1); } for (const [x, y] of [[11, 12], [23, 13], [36, 7], [5, 13]]) P.R('#7a6a70', x, y, 3, 2); P.R('#d8465a', 30, 11, 4, 5); P.R('#f4d8dc', 30, 10, 4, 1);
      } },
      { at: [114, 10, 115, 11], m: [3, 1, 0, 0], paint(P, w, h) { P.R('#6a80ac', -2, -1, w + 2, h + 1); P.R('#b8cce8', -1, 0, w + 1, h); for (let y = 7; y < h; y += 9) for (let x = (y % 2) * 7 - 1; x < w; x += 15) { P.R('#dce8f8', x + 1, y, 13, 7); P.R('#ffffff', x + 1, y, 13, 1); P.R('#94aed6', x + 1, y + 7, 14, 1); } P.R('#ffffff', -1, 0, w + 1, 6); P.R('#d0e0f4', -1, 5, w + 1, 1); } },
      { at: [116, 8, 126, 11], m: [2, 34, 3, 0], paint(P, w, h) {   /* THE OLD SNOW FORT */
        P.R('#5a4a6a', 20, -32, 2, 34); P.poly('#d8465a', [22, -31, 42, -26, 22, -19]); P.poly('#ff8a8a', [22, -31, 42, -26, 22, -28]); P.star('#ffe6a0', 28, -26, 2);
        P.R('#4f689c', -2, -1, w + 4, h + 1); P.R('#a9c0e4', -1, 0, w + 2, h); for (let y = 6, n = 0; y < 48; y += 10, n++) for (let x = (n % 2) * -9 - 1; x < w; x += 19) { const c = ['#d4e2f6', '#dfeafa', '#c8daf2'][(x * 3 + n) % 3 < 0 ? 0 : Math.abs(x * 3 + n) % 3]; P.R(c, Math.max(-1, x + 1), y, Math.min(17, w + 1 - x - 1), 9); P.R('#ffffff', Math.max(-1, x + 1), y, Math.min(17, w - x), 1); P.R('#8aa6d4', Math.max(-1, x + 1), y + 8, Math.min(17, w - x), 1); }
        P.R('#ffffff', -1, 0, w + 2, 6); P.R('#c8daf2', -1, 5, w + 2, 2); for (let x = 4; x < w; x += 17) P.R('#ffffff', x, 6, 8, 2);
        for (const x of [52, 88, 132]) { P.R('#4f689c', x - 1, 19, 14, 12); P.R('#2c4478', x, 20, 12, 10); P.R('#3f5c98', x, 27, 12, 3); P.R('#ffffff', x - 1, 31, 14, 2); }
        P.R(OUT, 14, 17, 30, 19); P.R('#b87a4c', 15, 18, 28, 17); P.R('#e0a870', 15, 18, 28, 1); P.text('KIDS', 21, 20, '#fff4dc'); P.text('ONLY', 21, 28, '#fff4dc');
        P.R('#4f689c', 62, 45, w - 62 + 3, 19); P.R('#2a3f74', 64, 48, w - 64 + 3, 16); P.R('#3a5490', 64, 60, w - 64 + 3, 4); P.R('#1f3060', 64, 48, 14, 16); P.R('#94aed6', 60, 45, w - 60 + 3, 2); for (let x = 68; x < w; x += 9) { P.R('#a8dcf6', x, 47, 2, 3 + (x * 5) % 5); P.R('#f0faff', x, 47, 1, 2 + (x * 5) % 4); }
      } },
      { at: [124, 5, 126, 5], m: [3, 4, 3, 34], paint(P, w) {   /* its lookout */ for (const x of [4, w - 9]) { P.R(OUT, x - 1, 8, 7, 42); P.R('#8a5f4a', x, 8, 5, 42); P.R('#b48464', x, 8, 1, 42); } P.ln('#8a5f4a', 8, 36, 40, 14, 2); P.R(OUT, -2, -1, w + 4, 11); P.R('#b48464', -1, 5, w + 2, 4); P.R('#d8a884', -1, 5, w + 2, 1); P.R('#ffffff', -1, 0, w + 2, 4); P.R(SB, -1, 3, w + 2, 2); for (let x = 3; x < w; x += 8) P.R('#e4f4ff', x, 9, 1, 3 + (x * 3) % 4); } },
      { at: [140, 0, 147, 8], deco: true, m: [70, 60, 70, 20], paint(P) {   /* the old poplar behind the top of the hill */ bare(P, 74, 162, 190, '#6a5670', { seed: 9, deep: 5 }); } },
      { at: [142, 3, 144, 3], m: [4, 3, 40, 10], paint(P, w) {   /* and its branch */ P.poly(OUT, [-3, -1, w + 38, 5, w + 38, 14, 20, 9, -3, 7]); P.poly('#7a6278', [-2, 0, w + 38, 6, w + 38, 12, 20, 8, -2, 6]); P.R(OUT, -3, -1, w + 6, 9); P.R('#7a6278', -2, 3, w + 4, 4); P.R('#a08a9c', -2, 4, w + 4, 1); P.R('#ffffff', -2, 0, w + 4, 3); P.R(SB, -2, 3, w + 4, 1); P.ln('#7a6278', 8, 7, 2, 13, 1); P.ln('#7a6278', 30, 8, 36, 14, 1); } },
      { at: [178, 6, 180, 6], m: [16, 4, 16, 130], paint(P, w) {   /* a tall spruce grows up out of the valley: its flat white top carries him */
        P.R(OUT, 19, 16, 10, 134); P.R('#5c4450', 20, 16, 8, 134); P.R('#7e6068', 20, 16, 2, 134); for (let q = 4; q >= 0; q--) { const y = 10 + q * 25, a = 26 + q * 3; P.poly('#2c4c78', [10, y - 8, 38, y - 8, 24 + a + 10, y + 26, 24 - a - 10, y + 26]); P.poly('#4a7c98', [12, y - 7, 36, y - 7, 24 + a + 7, y + 24, 24 - a - 7, y + 24]); P.poly('#6aa0b4', [12, y - 7, 22, y - 7, 14, y + 24, 24 - a - 7, y + 24]); for (let k = -a; k < a; k += 9) { P.poly('#f4f8fc', [24 + k, y + 22, 24 + k + 9, y + 22, 24 + k + 5, y + 14]); } } P.round(OUT, -3, -1, w + 6, 13); P.round('#c2d4ee', -2, 0, w + 4, 11); P.R('#ffffff', -1, 0, w + 2, 7); for (let x = 2; x < w; x += 11) P.R('#ffffff', x, 7, 6, 2);
      } },
      { at: [202, 9, 204, 11], m: [5, 4, 5, 0], paint(P, w, h) {   /* the garage at the end of the lane */
        P.R(OUT, -1, 6, w + 2, h - 6); P.R('#7a8cb4', 0, 7, w, h - 7); for (let y = 12; y < h; y += 5) P.R('#66789f', 0, y, w, 1); P.R('#a0b0d0', 0, 7, 2, h - 7); P.R(OUT, 6, 17, 36, h - 17); P.R('#f0ece8', 7, 18, 34, h - 18); for (let y = 25; y < h; y += 7) { P.R('#b8b4c4', 7, y, 34, 1); } for (const x of [10, 20, 30]) { P.R('#5a7ab0', x, 20, 7, 4); P.R('#a8d4f0', x, 20, 7, 1); } P.R('#8a90a8', 22, 38, 5, 2);
        P.R(OUT, -5, -1, w + 10, 12); P.R('#a85a50', -4, 6, w + 8, 4); P.R('#ffffff', -4, 0, w + 8, 6); P.R(SB, -4, 5, w + 8, 2); for (let x = -2; x < w + 2; x += 6) { P.R('#a8dcf6', x, 10, 2, 3 + Math.abs(x * 7) % 6); P.R('#f0faff', x, 10, 1, 2 + Math.abs(x * 7) % 5); } P.ln('#a86a40', 45, 22, 45, 46, 2); P.R('#d8465a', 42, 40, 6, 8);
      } },
      { at: [221, 9, 230, 11], deco: true, m: [0, 0, 0, 0], paint(P) { S.sign(P, 100, 48, 'SLOW: SLEDS', '#c84a5a', { post: 18 }); P.R(SN, 100, 17, 52, 3); } }
    ]
  };

  return LOOK;
};
