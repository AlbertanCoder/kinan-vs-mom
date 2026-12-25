/* THE NEW LOOK OF WORLD 10: Niagara Falls (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w10 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, tiles } = K, OUT = '#1b1220', PI = Math.PI, LOOKS = {};
  const mod = (a, n) => ((a % n) + n) % n;

  /* a small brush for pictures of our own (the frames of a wheel) */
  const pen = (g) => { const Q = { g: g, R(c, x, y, w, h) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }, ln(c, x0, y0, x1, y1, w) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) Q.R(c, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, w || 1, w || 1); }, ring(c, x, y, r, w) { const n = Math.ceil(r * 7); for (let i = 0; i < n; i++) { const a = i / n * PI * 2; Q.R(c, x + Math.cos(a) * r, y + Math.sin(a) * r, w || 1, w || 1); } } }; return Q; };
  const pictures = (n, w, h, paint) => Array.from({ length: n }, (_, k) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(pen(c.getContext('2d')), k); return c; });
  /* over all that is painted already: the air between him and it */
  const haze = (P, c, y, h) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = c; P.g.fillRect(-9, y, P.w + 18, h); P.g.restore(); };
  const hazeV = (P, c0, c1, y0, y1) => { const g = P.g, k = g.createLinearGradient(0, y0, 0, y1); k.addColorStop(0, c0); k.addColorStop(1, c1); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = k; g.fillRect(-9, y0, P.w + 18, y1 - y0); g.restore(); };
  /* letters of glowing glass */
  const neon = (P, s, x, y, c, k) => { k = k || 1; const w = String(s).length * 6 * k; P.glow(c, x + w / 2, y + 3.5 * k, w * 0.62, 0.6, 10 * k + 6); P.big(s, x, y + 1, lit(c, -0.45), k); P.big(s, x, y, c, k); P.big(s, x, y, 'rgba(255,255,255,.45)', k); return w; };
  /* a box of a building: outline, wall, lit left edge, dark right edge */
  const wall = (P, x, y, w, h, c) => { P.R(OUT, x - 1, y - 1, w + 2, h + 1); P.R(c, x, y, w, h); P.R(lit(c, 0.22), x, y, 2, h); P.R(lit(c, 0.3), x, y, w, 1); P.R(lit(c, -0.3), x + w - 4, y, 4, h); };
  const pane = (P, x, y, w, h, a, b) => { P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.fadeV(x, y, w, h, [a, b], 4); };
  const soft = (P, x, y, rx, ry, c, a) => { const g = P.g, q = g.globalAlpha; g.globalAlpha = a; P.oval(c, x, y, rx, ry); g.globalAlpha = q; };
  /* a bank of spray: soft heaps */
  const mist = (P, x, y, s, a, seed, c) => { const r = rnd((seed || 1) * 71 + Math.round(x)); for (let i = 0; i < 9; i++) { const q = r(-1, 1), R = s * (0.22 + r(0.24)); soft(P, x + q * s, y - r(0.3) * s * (1 - q * q) - R * 0.3, R * 1.35, R * 0.8, c || '#ffffff', a * (0.6 + r(0.5))); } };
  /* falling water from x0 to x1, from its lip (a number or a function of x) down to y1. C: [deep, middle, light, white] */
  const falls = (P, x0, x1, lip, y1, C, seed) => {
    const r = rnd(seed || 7), top = typeof lip === 'function' ? lip : () => lip; let x = x0, a = r(9);
    while (x < x1) { const w = Math.min(x1 - x, 1 + Math.floor(r(3))), f = (Math.sin(x * 0.11 + a) + Math.sin(x * 0.043 + a * 2)) * 0.25 + 0.5, k = r(), c = mix(mix(C[0], C[1], f), C[2], k > 0.72 ? 0.65 : k * 0.35), t = Math.round(top(x + w / 2)); P.R(c, x, t, w, y1 - t);
      P.R(mix(c, C[3], 0.55), x, t + 1, w, 2 + r(5)); for (let q = 0; q < 3; q++) { const y = t + 4 + r(y1 - t - 8), h = 5 + r((y1 - t) * 0.22); P.R(mix(c, k > 0.5 ? C[3] : C[0], 0.35 + r(0.3)), x, y, 1, Math.min(h, y1 - y)); } x += w; }
    for (let q = x0; q < x1; q += 2) P.R(C[3], q, Math.round(top(q)) - (q % 3 ? 0 : 1), 2, 1);
  };
  /* what runs down it, every frame */
  const run = (P, x, x0, x1, lip, y1, c, t, n, W) => { const top = typeof lip === 'function' ? lip : () => lip; P.g.globalAlpha = 0.6; for (let i = 0; i < n; i++) { const X = x0 + mod(i * 61.7, x1 - x0), sx = Math.round(x + X); if (sx < -2 || sx > W) continue; const a = top(X), H = y1 - a, h = 6 + i * 7 % 11, y = mod(t * (1.5 + i % 4 * 0.35) + i * 47, H + h) - h; const p = Math.max(0, y), q = Math.min(H, y + h); if (q > p) P.R(c, sx, a + p, 1 + (i % 3 === 0), q - p); } P.g.globalAlpha = 1; };
  const rainbow = (P, cx, cy, r, a, w) => { const C = ['#ff6a7a', '#ffa85a', '#ffe06a', '#7ae08a', '#6ac8ff', '#8a8af0', '#c88af0']; P.g.globalAlpha = a; C.forEach((c, n) => { const R = r - n * w; let py = null; for (let x = -R; x <= R; x++) { const y = cy - Math.sqrt(R * R - x * x), h = py === null ? 1 : Math.min(40, Math.abs(y - py)); P.R(c, cx + x, x < 0 ? y : y - h, 1, w + h); py = y; } }); P.g.globalAlpha = 1; };
  const gull = (P, x, y, c) => { P.R(c, x - 4, y - 1, 3, 1); P.R(c, x - 1, y, 2, 1); P.R(c, x + 1, y - 1, 3, 1); };
  /* a tour boat seen from the side, k: its length */
  const tourBoat = (P, x, y, k, o) => { o = o || {}; const h = Math.round(k * 0.13), B = o.hull || '#f6f2ea', D = o.band || '#2f62b8'; P.poly(OUT, [x - 1, y - h - 1, x + k + 3, y - h - 1, x + k - h, y + 1, x + 3, y + 1]); P.poly(B, [x, y - h, x + k + 1, y - h, x + k - h - 1, y, x + 4, y]); P.R(D, x + 2, y - h * 0.55, k - 3, Math.max(1, h * 0.25)); P.R(lit(B, 0.6), x, y - h, k, 1); const u = Math.round(k * 0.6), a = x + k * 0.12; P.R(OUT, a - 1, y - h * 2 - 1, u + 2, h + 1); P.R(B, a, y - h * 2, u, h); for (let q = 3; q < u - 3; q += 5) P.R('#4a90b8', a + q, y - h * 2 + 2, 3, Math.max(2, h - 4)); P.R('#d8465a', a, y - h * 2 - 1, u, 1); for (let q = 1; q < u - 2; q += 4) { P.R(['#d8465a', '#3f7ae0'][q >> 2 & 1], a + q, y - h * 2 - 4, 3, 3); P.R('#e8b890', a + q + 1, y - h * 2 - 6, 1, 2); } P.R(OUT, a + u * 0.7, y - h * 3 - 5, 6, h); P.R('#d8465a', a + u * 0.7 + 1, y - h * 3 - 4, 4, h - 1); };
  /* a little lit room inside the ground, and somebody who lives there */
  const roomIn = (P, F) => (x, y, a, b, c, what) => { P.R(OUT, x - 4, y - 4, a + 8, b + 8); P.R(F, x - 3, y - 3, a + 6, b + 6); P.R(lit(F, 0.3), x - 3, y - 3, a + 6, 1); P.fadeV(x, y, a, b, [lit(c, -0.35), c], 6); P.R(lit(c, -0.6), x, y + b - 5, a, 5); P.R(lit(c, 0.2), x, y + b - 5, a, 1); what(x, y + b - 5); };
  const mole = (P, x, y, c) => { P.oval(OUT, x, y - 7, 7, 9); P.oval(c, x, y - 7, 6, 8); P.oval(lit(c, 0.25), x + 2, y - 8, 3, 4); P.R('#ff9aa8', x + 5, y - 9, 3, 2); P.R(OUT, x + 2, y - 11, 1, 1); P.R('#ffd24a', x - 5, y - 16, 11, 3); P.R('#fff6c8', x + 4, y - 17, 3, 3); };
  /* the little room behind a kick board, at the foot of a hut: x0..x1, its floor at h */
  const closet = (P, x0, x1, h, a, b) => { P.R(OUT, x0 - 1, h - 17, x1 - x0 + 2, 17); P.fadeV(x0, h - 16, x1 - x0, 16, [a || '#2a1a2a', b || '#a8623a'], 4); P.R('rgba(12,8,30,.4)', x0, h - 16, x1 - x0, 3); P.R('rgba(255,220,150,.25)', x0, h - 1, x1 - x0, 1); P.glow('#ffb45c', (x0 + x1) / 2, h - 5, 26, 0.5); };
  const buoy = (P, x, y, r) => { P.disc(OUT, x, y, r + 1); P.disc('#fff6ea', x, y, r); for (let q = 0; q < 4; q++) { const a = q * PI / 2 + PI / 4; P.R('#e0405a', x + Math.cos(a) * (r - 2) - 2, y + Math.sin(a) * (r - 2) - 2, 4, 4); } P.disc(OUT, x, y, Math.max(1, r - 4)); };
  const FW = ['#1f8a8a', '#3fb0a4', '#a8e8dc', '#ffffff'];
  /* a face of rock: lumps lit from above */
  const rock = (P, x0, y0, w, h, c, seed, n) => { const r = rnd(seed); P.R(c, x0, y0, w, h); for (let i = 0; i < (n || w * h / 420); i++) { const x = x0 + r(w), y = y0 + r(h), a = 7 + r(20), b = 5 + r(12), k = r(-0.14, 0.12), C = lit(c, k), q = [x - a * 0.5, y + r(3), x - a * 0.2, y - b * 0.5, x + a * 0.35, y - b * 0.45, x + a * 0.55, y + b * 0.1, x + a * 0.2, y + b * 0.5, x - a * 0.35, y + b * 0.45]; P.poly(lit(C, -0.26), q.map((v, u) => v + (u % 2 ? 1 : 1))); P.poly(C, q); P.ln(lit(C, 0.2), q[2], q[3], q[4], q[5]); P.ln(lit(C, 0.12), q[0], q[1], q[2], q[3]); } };

  /* ======================= 10-1 THE STREET OF LIGHTS: a warm night, every front has its own neon ======================= */
  const HOT = ['#ff4fc8', '#3fe8e0', '#ffd24a', '#7a9aff', '#ff7a5a', '#a8f06a'];
  function hillSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#070620'], [0.5, '#0f0d38'], [0.76, '#2a1a62'], [0.88, '#5c2a86'], [0.96, '#a83f92'], [1, '#d85a8a']], 46);
    S.stars(P, 0, -400, w, 500, 210, 12); S.moon(P, Math.round(w * 0.2), 46, 10, '#fff0d0');
    for (const [y, c] of [[70, 'rgba(120,70,180,.22)'], [98, 'rgba(190,80,180,.20)'], [122, 'rgba(240,120,170,.18)']]) S.streaks(P, w, y, 14, c, 8, y);
    for (const [y, c] of [[-60, 'rgba(90,60,170,.20)'], [-130, 'rgba(70,56,160,.18)'], [-210, 'rgba(60,50,150,.16)']]) S.streaks(P, w, y, 26, c, 7, -y);
    const x = Math.round(w * 0.62), y = -86; P.oval(OUT, x, y, 31, 11); P.oval('#6a5ac8', x, y, 30, 10); P.oval('#9a8af0', x - 4, y - 4, 22, 4); P.poly('#ff6ad0', [x + 24, y - 9, x + 36, y - 11, x + 32, y]); P.poly('#c83a9a', [x + 24, y + 8, x + 36, y + 11, x + 32, y]); P.R(OUT, x - 8, y + 10, 16, 5); P.R('#ffd98a', x - 6, y + 11, 12, 2); neon(P, '11!', x - 9, y - 4, '#ffe06a', 1);   /* an airship that knows what day it is */
  }
  /* the hotels on the hill, a tower with a lit pod among them */
  function hillFar(P, w) {
    S.skyline(P, w, 170, 40, 96, '#33246e', { rim: '#5c3f9a', lit: '#ffd98a', how: 0.4, seed: 23 });
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(92,44,140,.35)'; P.g.fillRect(0, 60, w, 140); P.g.restore();
    const x = 520; P.poly('#5a3f98', [x - 5, 176, x - 3, 56, x + 3, 56, x + 5, 176]); P.R('#8a66c8', x - 3, 56, 1, 120); P.oval('#5a3f98', x, 50, 24, 7); P.oval('#7a5ab8', x, 47, 20, 5); P.R('#ffd98a', x - 19, 50, 38, 2); P.R('#ff7ac8', x - 16, 54, 32, 1); P.R('#5a3f98', x - 1, 22, 2, 22); P.R('#ff5a6a', x - 1, 20, 2, 2); P.glow('#ffb46a', x, 51, 40, 0.5, 16);
    S.skyline(P, w, 178, 18, 56, '#24194f', { rim: '#4a3488', lit: '#ffc46a', how: 0.5, seed: 41 });
  }
  /* the big wheel: five pictures of its spokes; the cabins move by themselves */
  let wheel = null; const WR = 56;
  const wheelPics = () => wheel || (wheel = pictures(5, WR * 2 + 8, WR * 2 + 8, (Q, k) => { const c = WR + 4, a0 = k / 5 * PI / 6; for (let i = 0; i < 12; i++) { const a = a0 + i * PI / 6; Q.ln('#6a5ac0', c, c, c + Math.cos(a) * WR, c + Math.sin(a) * WR); } for (const [r, q] of [[WR, '#9a8af0'], [WR - 1, '#5a4ab0'], [WR - 8, '#7a6ad0'], [18, '#7a6ad0']]) Q.ring(q, c, c, r); for (let i = 0; i < 24; i++) { const a = a0 + i * PI / 12; Q.ln('#4a3c9a', c + Math.cos(a) * (WR - 8), c + Math.sin(a) * (WR - 8), c + Math.cos(a + PI / 12) * WR, c + Math.sin(a + PI / 12) * WR); } }));
  function hillMid(P, w) {
    /* hotels with something on their roofs */
    const H = (x, y, b, c, r, seed) => { wall(P, x, y, b, 184 - y, c); const q = rnd(seed); for (let v = y + 9; v < 170; v += 9) for (let u = 6; u < b - 8; u += 8) { const on = q() < 0.62; P.R(lit(c, -0.45), x + u - 1, v - 1, 6, 6); P.R(on ? (q() < 0.2 ? '#ff9ad8' : '#ffcf7a') : lit(c, -0.3), x + u, v, 4, 4); if (on) P.R('#fff0c0', x + u, v, 4, 1); } P.R(lit(c, 0.18), x - 3, y - 4, b + 6, 4); P.R(OUT, x - 3, y, b + 6, 1); for (let u = 0; u < b + 6; u += 4) P.R(r, x - 3 + u, y - 3, 2, 2); P.glow(r, x + b / 2, y - 2, b * 0.8, 0.4, 14); };
    H(14, 62, 62, '#3b2a78', '#ff4fc8', 3); H(92, 96, 44, '#332468', '#3fe8e0', 5); H(330, 54, 54, '#432c7c', '#ffd24a', 9); H(400, 88, 70, '#37276e', '#ff7a5a', 12); H(560, 70, 48, '#3a2a74', '#7a9aff', 15); H(690, 48, 60, '#442a78', '#3fe8e0', 21); H(768, 92, 52, '#33256a', '#ffd24a', 27);
    neon(P, 'HOTEL', 27, 44, '#ff6ad0', 1); P.R('#5a3f98', 24, 55, 2, 4); P.R('#5a3f98', 60, 55, 2, 4);
    neon(P, 'STAY', 344, 36, '#ffd24a', 1); neon(P, '11', 712, 22, '#3fe8e0', 2);
    /* the wheel's stand */
    const x = 222, y = 92; P.glow('#a07aff', x, y, 96, 0.35); for (const s of [-1, 1]) { P.ln(OUT, x, y, x + s * 34, 184, 5); P.ln('#7a66d0', x, y, x + s * 34, 184, 3); P.ln('#b8a8ff', x - 1, y, x + s * 34 - 1, 184, 1); } P.R('#7a66d0', x - 24, 160, 48, 3); P.R('#b8a8ff', x - 24, 160, 48, 1);
    hazeV(P, 'rgba(60,28,110,.10)', 'rgba(74,34,120,.55)', 60, 190);
  }
  function hillMidLive(P, x, t, W, lite) {
    const X = Math.round(x + 222), Y = 92; if (X < -80 || X > W + 80) return; const a = t / 420, n = wheelPics(), f = mod(a, PI / 6) / (PI / 6), g = P.g; g.drawImage(n[Math.floor(f * 5) % 5], X - WR - 4, Y - WR - 4);
    P.R('#ffd24a', X - 3, Y - 3, 7, 7); P.R('#fff4c8', X - 2, Y - 2, 3, 3);
    for (let i = 0; i < 12; i++) { const b = a + i * PI / 6, px = Math.round(X + Math.cos(b) * WR), py = Math.round(Y + Math.sin(b) * WR), c = HOT[i % 6]; if (!lite) { g.globalAlpha = 0.22; P.R(c, px - 5, py - 1, 11, 10); g.globalAlpha = 1; } P.R(OUT, px - 4, py, 9, 8); P.R(c, px - 3, py + 1, 7, 6); P.R('#fff6d8', px - 2, py + 2, 5, 2); P.R('#c8b8ff', px, py - 1, 1, 2); }
  }
  /* searchlights over the hill */
  function beams(P, x, t, W, lite) { if (lite) return; const g = P.g; g.save(); g.globalCompositeOperation = 'lighter'; for (const [q, c, s, k] of [[90, '#ff4fc8', 0.9, 0], [330, '#3fe8e0', 1.1, 2], [610, '#ffd24a', 0.8, 4]]) { const a = Math.sin(t / 190 * s + k) * 0.42, X = x + q, tx = X + Math.sin(a) * 420, ty = 170 - Math.cos(a) * 420, v = g.createLinearGradient(X, 170, tx, ty); v.addColorStop(0, fade(c, 0.26)); v.addColorStop(1, fade(c, 0)); g.fillStyle = v; g.beginPath(); g.moveTo(X - 3, 170); g.lineTo(tx - 34, ty); g.lineTo(tx + 34, ty); g.lineTo(X + 3, 170); g.fill(); } g.restore(); }

  /* ---- the fronts of the street ---- */
  const FY = 180;
  const awning = (P, x, y, w, c, d) => { P.R(OUT, x - 1, y - 1, w + 2, 10); for (let q = 0; q < w; q += 8) { const k = q / 8 % 2 ? d : c, b = Math.min(8, w - q); P.R(k, x + q, y, b, 7); P.R(lit(k, 0.3), x + q, y, b, 1); P.R(lit(k, -0.25), x + q, y + 5, b, 2); P.R(OUT, x + q + 1, y + 8, b - 2, 2); P.R(k, x + q + 1, y + 7, b - 2, 2); } };
  const shopGlass = (P, x, y, w, h, a, b) => { P.R(OUT, x - 2, y - 2, w + 4, h + 4); P.R('#e8dcf0', x - 1, y - 1, w + 2, h + 2); P.fadeV(x, y, w, h, [a, b], 5); };
  const door = (P, x, y, w, h, c) => { P.R(OUT, x - 1, y - h - 1, w + 2, h + 1); P.R(c, x, y - h, w, h); P.R(lit(c, 0.3), x, y - h, w, 1); P.R('#ffdf9a', x + 3, y - h + 3, w - 6, h * 0.5); P.R('#ffd24a', x + w - 3, y - h * 0.4, 1, 3); };
  function hillStreet(P, w) {
    const r = rnd(5); P.fadeV(0, FY - 2, w, 16, ['#4a3478', '#2c2152'], 4);
    /* the arcade: somebody from space keeps watch on its roof */
    { const x = 8, y = 94; wall(P, x, y, 122, FY - y, '#2c3a8e'); for (let q = 0; q < 122; q += 10) P.R('#364aa6', x + q, y + 4, 1, FY - y); P.R('#1b2362', x, y + 6, 122, 16); neon(P, 'ARCADE', x + 25, y + 7, '#3fe8e0', 2);
      const M = ['0010000100', '0001001000', '0011111100', '0110110110', '1111111111', '1011111101', '1010000101', '0001101100']; M.forEach((s, v) => { for (let u = 0; u < 10; u++) if (s[u] === '1') { P.R('#1f6a4a', x + 41 + u * 4, y - 32 + v * 4, 4, 4); P.R('#6af09a', x + 41 + u * 4, y - 32 + v * 4, 3, 3); } }); P.glow('#6af09a', x + 61, y - 16, 34, 0.5); P.R('#7a6ab0', x + 52, y - 2, 3, 2); P.R('#7a6ab0', x + 70, y - 2, 3, 2);
      P.R(OUT, x + 6, y + 28, 110, FY - y - 30); P.fadeV(x + 7, y + 29, 108, FY - y - 31, ['#4a2a86', '#7a3a96'], 5); for (let k = 0; k < 5; k++) { const a = x + 11 + k * 21, c = HOT[(k * 2) % 6]; P.R(OUT, a, y + 36, 16, FY - y - 38); P.R(lit(c, -0.35), a + 1, y + 37, 14, FY - y - 39); P.R(c, a + 1, y + 37, 14, 4); P.R('#0f1236', a + 3, y + 43, 10, 9); P.R(HOT[(k + 3) % 6], a + 5, y + 47, 2, 2); P.R('#ffffff', a + 9, y + 45, 1, 1); P.R(lit(c, 0.4), a + 2, y + 55, 12, 2); P.R('#ff5a6a', a + 4, y + 54, 2, 2); P.glow(c, a + 8, y + 47, 15, 0.45); } }
    /* mini golf: a volcano, and somebody green who lost his ball */
    { const x = 146, y = 124; P.poly(OUT, [x + 4, y, x + 44, y - 47, x + 72, y - 47, x + 112, y]); P.poly('#6a3a5a', [x + 6, y, x + 45, y - 45, x + 71, y - 45, x + 110, y]); P.poly('#8a4a66', [x + 6, y, x + 45, y - 45, x + 56, y - 45, x + 46, y]); P.poly('#ff7a3a', [x + 47, y - 45, x + 69, y - 45, x + 72, y - 30, x + 66, y - 34, x + 62, y - 16, x + 57, y - 32, x + 50, y - 24]); P.poly('#ffd24a', [x + 50, y - 45, x + 66, y - 45, x + 63, y - 34, x + 58, y - 38, x + 53, y - 34]); P.glow('#ff8a3a', x + 58, y - 46, 44, 0.75);
      wall(P, x, y, 116, FY - y, '#1f6a5a'); P.R('#17503f', x + 4, y + 5, 108, 15); neon(P, 'MINI GOLF', x + 31, y + 9, '#ffd24a', 1); P.disc('#ffffff', x + 16, y + 12, 5); for (const [a, b] of [[14, 10], [18, 11], [15, 14]]) P.R('#b8c0d8', x + a, y + b, 1, 1);
      P.R(OUT, x + 6, y + 24, 104, 32); P.fadeV(x + 7, y + 25, 102, 31, ['#2c8a5a', '#58c06a'], 5); P.R('#f0f0e0', x + 24, y + 30, 1, 22); P.poly('#ff5a6a', [x + 25, y + 30, x + 35, y + 33, x + 25, y + 37]); P.oval('#14402e', x + 24, y + 53, 6, 2); P.R('#a8f06a', x + 44, y + 38, 12, 16); P.R('#a8f06a', x + 52, y + 33, 13, 9); P.R(OUT, x + 60, y + 35, 2, 2); P.R('#ffffff', x + 58, y + 41, 6, 1); P.R('#5aa85a', x + 44, y + 38, 2, 16); P.ln('#d8d0f0', x + 57, y + 45, x + 70, y + 54, 1); P.disc('#ffffff', x + 75, y + 53, 2); P.R('#4a2a5a', x + 88, y + 32, 14, 24); P.R('#ffdf9a', x + 91, y + 36, 8, 10); }
    /* sweets: a lolly as big as a car */
    { const x = 280, y = 112; wall(P, x, y, 96, FY - y, '#d85a9a'); for (let q = 6; q < 96; q += 12) P.R('#f07ab0', x + q, y + 1, 6, FY - y - 1); P.R('#fff0f6', x + 10, y + 5, 76, 13); P.R(OUT, x + 10, y + 18, 76, 1); P.big('SWEETS', x + 26, y + 8, '#c83a86', 1, true);
      P.R('#fff4e4', x + 74, y - 26, 3, 27); P.disc(OUT, x + 75, y - 34, 16); P.disc('#ff4f8a', x + 75, y - 34, 15); for (let q = 0; q < 46; q++) { const a = q * 0.42, R = 1 + q * 0.29; P.R('#fff4e4', x + 74 + Math.cos(a) * R, y - 35 + Math.sin(a) * R, 3, 3); } P.R('#ffffff', x + 65, y - 45, 4, 2); P.glow('#ff8ac0', x + 75, y - 34, 34, 0.5);
      for (const [q, c] of [[14, '#3fe8e0'], [34, '#ffd24a'], [52, '#a8f06a']]) { P.disc(OUT, x + q, y - 6, 6); P.disc(c, x + q, y - 6, 5); P.poly(c, [x + q - 5, y - 6, x + q - 11, y - 11, x + q - 11, y - 1]); P.poly(c, [x + q + 5, y - 6, x + q + 11, y - 11, x + q + 11, y - 1]); P.R('#ffffff', x + q - 3, y - 9, 2, 2); }
      awning(P, x - 4, y + 24, 104, '#fff4f0', '#ff6aa8'); shopGlass(P, x + 7, y + 38, 48, 22, '#ffb45c', '#ffe6a8'); for (let q = 0; q < 6; q++) { P.R('#fff8ea', x + 9 + q * 8, y + 44, 6, 14); P.R(HOT[q], x + 9 + q * 8, y + 48, 6, 10); P.R('#a85a7a', x + 9 + q * 8, y + 43, 6, 2); } door(P, x + 66, FY, 18, 32, '#8a3a9a'); }
    /* the show: a marquee with running lights */
    { const x = 392, y = 104; wall(P, x, y, 112, FY - y, '#6a2a5a'); P.R(OUT, x + 44, y - 50, 26, 52); P.R('#c83a5a', x + 45, y - 49, 24, 50); P.R('#ff7a8a', x + 45, y - 49, 24, 1); neon(P, 'S', x + 53, y - 45, '#ffe06a', 1); neon(P, 'H', x + 53, y - 33, '#ffe06a', 1); neon(P, 'O', x + 53, y - 21, '#ffe06a', 1); neon(P, 'W', x + 53, y - 9, '#ffe06a', 1);
      P.poly(OUT, [x - 6, y + 10, x + 118, y + 10, x + 112, y + 36, x, y + 36]); P.poly('#ffd24a', [x - 5, y + 11, x + 117, y + 11, x + 111, y + 35, x + 1, y + 35]); P.R('#fff6e4', x + 6, y + 14, 100, 17); P.text('THE DAD JOKES', x + 30, y + 16, '#c83a5a'); P.text('11 ACTS NO REFUNDS', x + 20, y + 24, '#5a3a7a'); P.glow('#ffd98a', x + 56, y + 36, 74, 0.6, 26);
      P.fadeV(x + 8, y + 40, 96, 36, ['#a83a5a', '#ff9a6a'], 5); for (const q of [12, 34, 60, 82]) door(P, x + q, FY, 18, 32, '#8a2a4a'); P.R('#ffe9b0', x + 52, y + 46, 6, 30); }
    /* the fun house: you walk in through its laugh */
    { const x = 522, y = 100; wall(P, x, y, 110, FY - y, '#7a3ac0'); for (let q = 0; q < 110; q += 20) P.poly('#9a5ae0', [x + q, y + 1, x + q + 10, y + 1, x + q + 2, FY, x + Math.max(0, q - 8), FY]); const cx = x + 55, cy = y + 28; for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2; P.poly(k % 2 ? '#ff7a5a' : '#ffd24a', [cx + Math.cos(a - 0.2) * 40, cy + Math.sin(a - 0.2) * 40, cx + Math.cos(a) * 56, cy + Math.sin(a) * 54, cx + Math.cos(a + 0.2) * 40, cy + Math.sin(a + 0.2) * 40]); } P.disc(OUT, cx, cy, 43); P.disc('#ffc83a', cx, cy, 42); P.disc('#ffe06a', cx - 4, cy - 5, 36); for (const s of [-16, 16]) { P.oval('#ffffff', cx + s, cy - 12, 8, 10); P.oval(OUT, cx + s + 2, cy - 9, 4, 6); P.R('#ffffff', cx + s + 1, cy - 13, 2, 3); P.hang('#a8501a', cx + s - 9, cy - 24, cx + s + 9, cy - 24, -6, 0); P.hang('#a8501a', cx + s - 9, cy - 25, cx + s + 9, cy - 25, -6, 0); P.oval('#ffa05a', cx + s * 1.75, cy + 6, 6, 4); } P.disc('#ff5a6a', cx, cy + 2, 6); P.R('#ffb0a8', cx - 3, cy - 1, 3, 2);
      P.poly(OUT, [cx - 36, cy + 8, cx - 30, cy + 7, cx - 22, cy + 12, cx, cy + 15, cx + 22, cy + 12, cx + 30, cy + 7, cx + 36, cy + 8, cx + 30, cy + 30, cx + 22, FY, cx - 22, FY, cx - 30, cy + 30]); P.poly('#6a1444', [cx - 33, cy + 10, cx - 22, cy + 14, cx, cy + 17, cx + 22, cy + 14, cx + 33, cy + 10, cx + 28, cy + 29, cx + 20, FY, cx - 20, FY, cx - 28, cy + 29]); P.poly('#fffaf0', [cx - 31, cy + 12, cx - 22, cy + 15, cx, cy + 18, cx + 22, cy + 15, cx + 31, cy + 12, cx + 29, cy + 19, cx, cy + 25, cx - 29, cy + 19]); for (let q = -24; q < 28; q += 8) P.R('#d8c8d8', cx + q, cy + 13, 1, 11); P.fadeV(cx - 12, cy + 33, 24, FY - cy - 33, ['#ff7a5a', '#ffd98a'], 5); P.R(OUT, cx - 13, cy + 32, 26, 1); P.glow('#ffb45c', cx, FY - 12, 34, 0.5); }
    /* burgers */
    { const x = 652, y = 118; wall(P, x, y, 100, FY - y, '#c8463a'); P.R('#fff0dc', x, y + 8, 100, 14); P.big('BURGERS', x + 28, y + 11, '#c8463a', 1); const bx = x + 50, by = y - 3; P.oval(OUT, bx, by - 6, 31, 7); P.oval('#e0a050', bx, by - 6, 30, 6); P.R('#6a3424', bx - 31, by - 17, 62, 8); P.R('#8a4a30', bx - 31, by - 17, 62, 2); for (let q = -30; q < 30; q += 6) P.R('#6ad05a', bx + q, by - 20 + (q / 6 & 1), 6, 4); P.poly('#ffd24a', [bx - 26, by - 17, bx + 26, by - 17, bx + 20, by - 11, bx + 14, by - 17]); P.R('#ff5a5a', bx - 27, by - 22, 54, 3); P.clip(bx - 40, by - 48, 80, 27, () => { P.oval(OUT, bx, by - 22, 32, 19); P.oval('#e09a48', bx, by - 21, 31, 17); P.oval('#f4bc6a', bx - 6, by - 25, 20, 10); }); for (const [a, b] of [[-16, -30], [-6, -35], [6, -33], [16, -29], [-2, -28], [10, -26]]) P.R('#fff4d8', bx + a, by + b, 3, 2); P.glow('#ffb45c', bx, by - 18, 48, 0.4);
      shopGlass(P, x + 8, y + 30, 52, 20, '#ffb45c', '#ffe9b0'); for (const q of [14, 30, 46]) { P.R('#a83a5a', x + q, y + 42, 8, 8); P.R('#5a2a3a', x + q + 3, y + 36, 2, 6); P.R('#fff6d0', x + q + 1, y + 34, 6, 3); } door(P, x + 72, FY, 18, 32, '#7a2a3a'); }
    /* BOO: the crooked house */
    { const x = 776, y = 96, C = '#33285e'; P.poly(OUT, [x - 1, FY, x + 5, y - 1, x + 98, y + 5, x + 106, FY]); P.poly(C, [x + 1, FY, x + 6, y, x + 97, y + 6, x + 104, FY]); P.poly(OUT, [x - 8, y + 4, x + 24, y - 34, x + 34, y - 34, x + 58, y + 6]); P.poly('#5a3a8a', [x - 5, y + 3, x + 25, y - 32, x + 33, y - 32, x + 55, y + 4]); P.poly(OUT, [x + 58, y + 8, x + 60, y - 52, x + 90, y - 48, x + 96, y + 8]); P.poly(lit(C, 0.06), [x + 60, y + 8, x + 62, y - 50, x + 88, y - 46, x + 93, y + 8]); P.poly(OUT, [x + 54, y - 48, x + 78, y - 82, x + 97, y - 44]); P.poly('#5a3a8a', [x + 57, y - 49, x + 78, y - 79, x + 94, y - 46]); for (let q = 6; q < FY - y; q += 7) P.R(lit(C, -0.22), x + 6, y + q, 92, 1);
      const W2 = (a, b, g) => { P.R(OUT, x + a - 1, y + b - 1, 15, 18); P.fadeV(x + a, y + b, 13, 16, ['#8af06a', '#d8ff9a'], 3); P.R(OUT, x + a + 6, y + b, 1, 16); P.R(OUT, x + a, y + b + 7, 13, 1); P.glow('#9af06a', x + a + 6, y + b + 8, 24, 0.5); if (g) { P.oval('#ffffff', x + a + 7, y + b + 9, 4, 5); P.R('#ffffff', x + a + 3, y + b + 9, 8, 7); P.R(OUT, x + a + 5, y + b + 8, 1, 2); P.R(OUT, x + a + 8, y + b + 8, 1, 2); } };
      W2(12, 14, 1); W2(72, 16, 0); W2(70, -36, 1); W2(24, -14, 0); P.R(OUT, x + 38, y + 38, 26, FY - y - 38); P.R('#150f2e', x + 40, y + 40, 22, FY - y - 40); P.R('#ffd24a', x + 45, y + 50, 4, 3); P.R('#ffd24a', x + 54, y + 50, 4, 3); neon(P, 'BOO!', x + 40, y + 24, '#a8f06a', 1);
      P.disc(OUT, x + 48, y - 8, 14); P.disc('#5aa84a', x + 48, y - 8, 13); P.disc('#8ad05a', x + 45, y - 12, 8); for (const q of [42, 53]) { P.disc(OUT, x + q, y - 13, 5); P.disc('#fff6c0', x + q, y - 13, 4); P.R(OUT, x + q, y - 14, 2, 4); } P.R(OUT, x + 40, y - 3, 16, 3); for (const q of [42, 46, 50]) P.R('#fffaf0', x + q, y - 3, 2, 2); for (const e of [28, 60]) for (let k = 0; k < 3; k++) { P.R(OUT, x + e + k * 4 - 1, y + 1, 5, 9); P.R('#6ab84a', x + e + k * 4, y + 1, 3, 8); } }
    /* the wax show: nothing but dads */
    { const x = 902, y = 112; wall(P, x, y, 106, FY - y, '#5a6ab8'); P.poly(OUT, [x - 6, y, x + 53, y - 27, x + 112, y]); P.poly('#8a98e0', [x - 3, y - 1, x + 53, y - 25, x + 109, y - 1]); P.poly('#6a78c8', [x + 12, y - 4, x + 53, y - 21, x + 94, y - 4]); P.disc('#ffd24a', x + 53, y - 10, 5); P.text('11', x + 50, y - 12, '#7a4a1a'); P.R('#2a3070', x + 6, y + 4, 94, 13); neon(P, 'WAX DADS', x + 29, y + 7, '#8ac8ff', 1);
      for (const q of [4, 34, 64, 94]) { P.R(OUT, x + q - 1, y + 20, 10, 48); P.R('#c8d0ff', x + q, y + 20, 8, 48); P.R('#ffffff', x + q, y + 20, 2, 48); P.R('#8a94d8', x + q + 6, y + 20, 2, 48); P.R('#e0e6ff', x + q - 2, y + 19, 12, 3); } for (const [q, c, h] of [[15, '#c8465a', '#6a4030'], [45, '#3f8a6a', '#8a8298'], [75, '#e0a03c', '#4a3038']]) { P.fadeV(x + q, y + 24, 16, 43, ['#ffb45c', '#ffe6a8'], 5); P.R('#7a5a6a', x + q + 2, y + 60, 12, 7); P.R('#3a4a8a', x + q + 4, y + 51, 8, 9); P.R(c, x + q + 3, y + 41, 10, 11); P.disc('#e8b48a', x + q + 8, y + 36, 4); P.R(h, x + q + 4, y + 31, 8, 3); P.R(h, x + q + 6, y + 38, 4, 2); } }
    P.R(OUT, 0, FY, w, 1); P.R('#6a5298', 0, FY + 1, w, 2);
    /* the pavement shines with all of it */
    for (let i = 0; i < 90; i++) { const x = r(w); P.R(fade(HOT[Math.floor(x / 60) % 6], 0.3), x, FY + 3 + r(9), 4 + r(12), 1); }
    hazeV(P, 'rgba(60,26,110,0)', 'rgba(52,26,104,.46)', 92, 186);
  }
  function hillStreetLive(P, x, t, W, lite) {   /* the running lights round the marquee and along the roofs */
    const k = Math.floor(t / 7), dot = (a, b, i, c) => { const X = Math.round(x + a); if (X < -3 || X > W) return; const on = (i + k) % 4 === 0; P.R(on ? '#fffbe0' : lit(c, -0.25), X, b, 2, 2); };
    for (let i = 0; i < 16; i++) dot(390 + i * 7.6, 112, i, '#ffb43a'); for (let i = 0; i < 14; i++) dot(396 + i * 7.6, 137, i + 2, '#ffb43a'); for (let i = 0; i < 12; i++) dot(436, 56 + i * 4, i, '#ffe06a');
    if (lite) return; for (let i = 0; i < 12; i++) { dot(10 + i * 10, 95, i, '#3fe8e0'); dot(654 + i * 8, 119, i, '#ffd24a'); } for (let i = 0; i < 10; i++) dot(282 + i * 9.6, 113, i, '#fff0f6');
    const q = Math.round(x + 204), a = mod(t, 90); if (a < 46) for (let i = 0; i < 5; i++) P.R(i % 2 ? '#ffd24a' : '#ff7a3a', q + Math.sin(i * 2.3) * a * 0.42, 77 - Math.sin(a / 46 * PI) * (18 + i * 5), 2, 2);   /* the volcano spits */
  }
  /* what stands on the pavement in front of him: quiet and dark, only the lamps are bright */
  function hillNear(P, w) {
    const D = '#2c2152';
    for (let x = 0; x < w; x += 7) { P.R(OUT, x, 166, 3, 22); P.R('#4a3a80', x, 166, 1, 22); } P.R(OUT, 0, 163, w, 5); P.R('#5c4a98', 0, 164, w, 2); P.R('#8a74c8', 0, 164, w, 1); P.R(OUT, 0, 184, w, 3); P.R('#4a3a80', 0, 184, w, 1);
    const hole = (x, b) => P.hole(x, 160, b, 32);
    hole(118, 96); { const x = 126; P.R(OUT, x, 152, 74, 38); P.R('#8a2a4a', x + 1, 153, 72, 26); for (let q = 0; q < 72; q += 12) P.R('#b89aa8', x + 1 + q, 153, 6, 26); P.R('#ffcf7a', x + 6, 128, 62, 24); P.R(OUT, x + 4, 124, 3, 30); P.R(OUT, x + 67, 124, 3, 30); P.R('#ffe9b0', x + 10, 132, 54, 18); P.fadeV(x + 7, 127, 60, 25, ['#ff9a4a', '#ffcf7a'], 4); for (let q = 0; q < 60; q += 4) { const k = 5 + Math.sin(q / 60 * PI) * 9; P.R('#e8b05a', x + 7 + q, 152 - k - 1, 4, k + 1); P.R('#fff2cc', x + 7 + q + (q >> 2 & 1), 152 - k, 3, k); P.R('#ffd98a', x + 8 + q, 152 - k * 0.5, 2, 1); } awning(P, x - 3, 114, 80, '#c8465a', '#f0dce4'); P.R('#fff0dc', x + 20, 158, 34, 9); P.text('POPCORN', x + 23, 160, '#8a2a4a'); for (const q of [14, 60]) { P.disc(OUT, x + q, 185, 8); P.disc('#c8a04a', x + q, 185, 6); P.disc(D, x + q, 185, 4); P.R('#c8a04a', x + q - 5, 185, 11, 1); P.R('#c8a04a', x + q, 180, 1, 11); } P.glow('#ffb45c', x + 37, 140, 52, 0.45); }
    hole(430, 60); { const x = 436; P.R(OUT, x, 140, 46, 52); P.R('#3a4a9a', x + 1, 141, 44, 51); P.R('#6a7ad0', x + 1, 141, 44, 2); P.R('#ffcf7a', x + 8, 149, 30, 18); P.R(OUT, x + 22, 149, 1, 18); P.R('#2c3a7a', x + 4, 168, 38, 3); P.R(OUT, x - 4, 128, 54, 13); P.R('#5a2458', x - 3, 129, 52, 11); P.big('TICKETS', x + 2, 131, '#ffd98a', 1); P.glow('#ffb45c', x + 23, 158, 34, 0.45); }
    for (const [x, b, c] of [[300, 54, '#ff6ab0'], [640, 60, '#ffd24a'], [846, 48, '#6ac8ff']]) { P.R(OUT, x - b / 2, 176, b, 15); P.R('#4a3a80', x - b / 2 + 1, 177, b - 2, 14); P.R('#6a58a8', x - b / 2 + 1, 177, b - 2, 1); S.bush(P, x, 178, b - 4, '#2f8a5a', { bloom: c }); }
    { const x = 716; P.R(OUT, x, 172, 62, 4); P.R('#6a4a7a', x + 1, 172, 60, 2); P.R(OUT, x, 162, 62, 4); P.R('#6a4a7a', x + 1, 162, 60, 2); for (const q of [6, 52]) P.R(OUT, x + q, 162, 4, 30); }   /* a bench */
    { const x = 560; const B = [[0, 0, '#d84a7a'], [12, -10, '#3aa8c8'], [-11, -12, '#d8a03a'], [2, -22, '#7a5ad0'], [14, -28, '#4ab07a']]; for (const [a, b] of B) P.ln('#7a68b0', x + a, 118 + b, x + 1, 168); for (const [a, b, c] of B) { P.oval(OUT, x + a, 108 + b, 9, 11); P.oval(c, x + a, 108 + b, 8, 10); P.oval(lit(c, 0.3), x + a - 3, 105 + b, 3, 4); } P.R(OUT, x - 3, 166, 9, 26); }   /* somebody sells balloons */
    for (const x of [70, 370, 670, 940]) S.lamp(P, x, 190, 74, true, '#3a2c6e');
    const CC = ['#ff8ad0', '#7af0e8', '#ffe08a', '#a8b8ff']; S.garland(P, 70, 108, 370, 108, 22, 16, CC); S.garland(P, 370, 108, 670, 108, 22, 16, CC); S.garland(P, 670, 108, 940, 108, 20, 16, CC); S.garland(P, 940, 108, 1070, 108, 12, 16, CC);
    haze(P, 'rgba(44,24,92,.34)', 100, 100);
  }
  /* under the street: where the neon is bent, and where the old machines go */
  function hillUnder(P, w, h) {
    const r = rnd(19); P.fadeV(0, 0, w, h, ['#2c2250', '#221a44', '#171235', '#0f0c28'], 24);
    for (let i = 0; i < 120; i++) { const x = r(w), y = r(h), k = 4 + r(10); P.R(i % 2 ? 'rgba(255,220,255,.05)' : 'rgba(0,0,20,.25)', x, y, k * 2, k * 0.7); }
    /* the cables of the whole street */
    [['#ff4fc8', 14], ['#3fe8e0', 20], ['#ffd24a', 26]].forEach(([c, y], n) => { P.R(OUT, 0, y - 1, w, 5); P.R(lit(c, -0.5), 0, y, w, 3); P.R(lit(c, -0.2), 0, y, w, 1); for (let x = 20 + n * 30; x < w; x += 70) { P.R(OUT, x, y - 2, 8, 7); P.R('#6a5a98', x + 1, y - 1, 6, 5); } for (let x = 9 + n * 17; x < w; x += 88) P.R(lit(c, 0.4), x, y, 14, 1); });
    const room = roomIn(P, '#5a4a88');
    room(26, 52, 150, 66, '#6a3a86', (x, y) => { P.R(OUT, x + 14, y - 22, 84, 4); P.R('#a86a4a', x + 15, y - 22, 82, 2); for (const q of [18, 90]) P.R(OUT, x + q, y - 18, 4, 18); neon(P, '11', x + 40, y - 40, '#ff6ad0', 2); mole(P, x + 26, y - 22, '#6a5a78'); P.poly('#7ad8ff', [x + 33, y - 32, x + 40, y - 34, x + 33, y - 29]); mole(P, x + 116, y, '#7a6a88'); for (let q = 0; q < 5; q++) { P.R(HOT[q], x + 126 + q * 4, y - 44, 2, 40); P.glow(HOT[q], x + 127 + q * 4, y - 24, 8, 0.4, 24); } });
    room(208, 52, 190, 66, '#3a4a8a', (x, y) => { for (let k = 0; k < 6; k++) { const a = x + 10 + k * 30, c = HOT[(k * 5 + 1) % 6], up = k % 3 === 1 ? 6 : 0; P.R(OUT, a, y - 40 + up, 22, 40 - up); P.R(lit(c, -0.4), a + 1, y - 39 + up, 20, 39 - up); P.R(c, a + 1, y - 39 + up, 20, 5); const on = k !== 3; P.R(on ? '#101a3a' : '#0a0a1a', a + 4, y - 31 + up, 14, 11); if (on) { P.R(HOT[k], a + 6, y - 24 + up, 4, 2); P.R('#ffffff', a + 12, y - 28 + up, 2, 2); P.glow(c, a + 11, y - 25 + up, 18, 0.45); } else P.text('ZZ', a + 7, y - 28, '#5a5a8a'); P.R(lit(c, 0.3), a + 3, y - 17 + up, 16, 2); } });
    room(430, 52, 90, 66, '#8a4a3a', (x, y) => { for (let q = 0; q < 60; q++) P.disc(q % 3 ? '#fff4d8' : '#ffdc8a', x + 6 + (q * 17) % 80, y - 3 - (q * 11) % (26 - Math.abs((q * 17) % 80 - 40) * 0.5), 3); mole(P, x + 44, y - 18, '#5a4a68'); P.R('#c8465a', x + 60, y - 46, 14, 20); P.R('#fff4e4', x + 64, y - 46, 3, 20); });
    room(90, 156, 130, 60, '#2a6a5a', (x, y) => { for (let q = 0; q < 46; q++) { const c = ['#ffffff', '#ff8ab0', '#8ad8ff', '#ffe06a'][q % 4], X = x + 10 + (q * 19) % 70, Y = y - 3 - (q * 7) % 18; P.disc(lit(c, -0.35), X, Y, 3); P.disc(c, X - 1, Y - 1, 2); } P.text('LOST BALLS', x + 80, y - 46, '#d8ffd8'); mole(P, x + 100, y, '#6a5a78'); P.ln('#d8d0f0', x + 108, y - 24, x + 112, y - 1, 1); });
    room(262, 156, 160, 60, '#7a3a5a', (x, y) => { for (const [q, c] of [[14, '#c8465a'], [52, '#3f8ad0'], [90, '#e0a03c']]) { P.disc(OUT, x + q + 12, y - 24, 14); P.disc(c, x + q + 12, y - 24, 13); P.disc('#fff4e4', x + q + 12, y - 24, 9); P.disc(c, x + q + 12, y - 24, 5); P.R(OUT, x + q + 10, y - 10, 4, 10); } P.poly('#ffd24a', [x + 128, y, x + 134, y - 30, x + 150, y - 30, x + 156, y]); P.R('#ffffff', x + 137, y - 24, 4, 5); P.R('#ffffff', x + 144, y - 24, 4, 5); P.R(OUT, x + 139, y - 22, 2, 2); P.R(OUT, x + 146, y - 22, 2, 2); P.R('#a83a4a', x + 137, y - 14, 11, 3); });
    room(20, 256, 170, 60, '#3a3a7a', (x, y) => { P.R('#8a7ab8', x, y - 3, 170, 1); P.R(OUT, x + 40, y - 34, 90, 30); P.R('#d8465a', x + 41, y - 33, 88, 28); P.R('#ffcf7a', x + 47, y - 28, 76, 11); for (let q = 0; q < 76; q += 15) P.R('#d8465a', x + 59 + q, y - 28, 3, 11); for (const q of [54, 74, 94, 114]) P.disc(OUT, x + q, y - 3, 4); P.glow('#ffe6a0', x + 132, y - 14, 26, 0.6); });
    room(230, 256, 110, 60, '#5a3a8a', (x, y) => { P.text('FALLS SWITCH', x + 30, y - 50, '#ffe6a0'); P.R(OUT, x + 44, y - 40, 22, 34); P.R('#8a92b0', x + 45, y - 39, 20, 32); P.R('#c8465a', x + 53, y - 34, 5, 14); P.disc('#ff7a8a', x + 55, y - 34, 4); P.text('ON', x + 51, y - 14, '#1b1220'); mole(P, x + 22, y, '#6a5a78'); mole(P, x + 90, y, '#7a6a88'); });
    room(380, 256, 120, 60, '#2a5a8a', (x, y) => { P.fadeV(x, y - 20, 120, 20, ['#3fa8d0', '#2a6ab0'], 4); tourBoat(P, x + 30, y - 12, 50, {}); P.R('#d8f4ff', x + 6, y - 19, 18, 1); P.R('#d8f4ff', x + 90, y - 16, 20, 1); });
    P.dark(w / 2, h, w * 0.7, 0.55, 150);
  }
  const hillTile = (P, t, tx, ty, i) => {
    if (t === 2) return void K.brick(P, tx, ty, i, '#c83a9a'); if (t === 7) return void K.shelf(P, tx, ty, i, '#5a78e0', '#ffd24a');
    const h = i.h, B = '#322959', c = HOT[Math.floor(tx / 5) % 6]; P.R(B, 0, 0, 16, 16); P.R(lit(B, 0.07), h % 9, 2 + h % 6, 6, 3); P.R(lit(B, -0.16), (h * 3) % 10, 9 + h % 4, 6, 2); P.R(lit(B, 0.2), (h * 7) % 14, (h * 5) % 14, 1, 1); if (h % 6 === 1) { P.round(lit(B, -0.35), h % 8, 6, 8, 6); P.round(lit(B, 0.12), h % 8, 6, 7, 5); P.R(lit(B, 0.3), h % 8 + 1, 6, 4, 1); }
    if (ty === 13 && !i.u) { P.R(OUT, 0, 9, 16, 5); P.R(lit(c, -0.45), 0, 10, 16, 3); P.R(lit(c, -0.1), 0, 10, 16, 1); if (tx % 4 === 1) { P.R(OUT, 5, 7, 7, 9); P.R('#6a5a98', 6, 8, 5, 7); P.R('#a898d8', 6, 8, 5, 1); } }   /* the cable that feeds the signs */
    if (i.l) P.R(lit(B, 0.32), 0, 0, 1, 16); if (i.r) P.R(lit(B, -0.45), 15, 0, 1, 16); if (i.d) P.R(lit(B, -0.45), 0, 14, 16, 2);
    if (i.u) { const U = '#9a86cc'; P.R(U, 0, 0, 16, 6); P.R(lit(U, 0.6), 0, 0, 16, 1); P.R(fade(c, 0.42), 0, 1, 16, 2); P.R(lit(U, -0.2), 0, 4, 16, 2); P.R(OUT, 0, 6, 16, 1); if (tx % 2 === 0) P.R(lit(U, -0.4), 0, 1, 1, 5); if (tx % 5 === 2) { P.R(fade(c, 0.55), 3, 1, 9, 3); P.R(fade(c, 0.24), 4, 8, 7, 7); P.R(fade(c, 0.24), 6, 7, 3, 9); } else P.R(fade(c, 0.28), h % 7, 8 + h % 3, 6, 1); }
  };
  /* the arcades he runs over: n: which one; closet: the little room behind the board */
  const arcade = (at, n, sign, closet) => { const C = ['#3a4ac0', '#c83a7a', '#1f8a8a', '#7a3ac0'][n], N = ['#3fe8e0', '#ffd24a', '#ff6ad0', '#a8f06a'][n]; return { at: at, m: [3, 26, 3, 0], paint(P, w, h) {
    P.glow(N, w / 2, -6, w * 0.8, 0.5, 26); P.R(OUT, 8, -12, w - 16, 13); P.R(lit(C, -0.5), 9, -11, w - 18, 12); neon(P, sign, Math.round((w - sign.length * 6) / 2) + 1, -9, N, 1);
    P.R(OUT, -1, 0, w + 2, h); P.R(C, 0, 0, w, h); P.R(lit(C, 0.18), 0, 9, 2, h); P.R(lit(C, -0.35), w - 3, 6, 3, h); P.R('#fff6e0', 0, 0, w, 2); P.R(lit(N, 0.2), 0, 2, w, 2); P.R(lit(C, -0.45), 0, 4, w, 5); P.R(OUT, 0, 9, w, 1);
    if (!closet) { for (let q = 0; q < 3; q++) { const x = 5 + q * 30, c = HOT[(q * 2 + n) % 6]; P.R(OUT, x, 13, 26, h - 13); P.R(lit(c, -0.35), x + 1, 14, 24, h - 14); P.R(c, x + 1, 14, 24, 4); P.R('#0d1030', x + 4, 20, 18, 14); P.R(lit(c, 0.35), x + 2, 37, 22, 3); P.R('#ff5a6a', x + 5, 35, 3, 3); P.R('#ffd24a', x + 13, 36, 2, 2); P.R('#7af0e8', x + 17, 36, 2, 2); P.R(OUT, x + 9, 43, 8, 5); P.R('#ffd98a', x + 12, 43, 1, 3); P.glow(c, x + 13, 27, 18, 0.4); } }
    else {
      for (let q = 0; q < 2; q++) { const x = 5 + q * 36; P.R(OUT, x, 12, 34, 20); P.fadeV(x + 1, 13, 32, 18, ['#2a3a8a', '#6ab8e0'], 4); P.R('#d8e0f0', x + 15, 13, 1, 5); P.R('#d8e0f0', x + 12, 18, 7, 1); P.R('#d8e0f0', x + 12, 19, 1, 3); P.R('#d8e0f0', x + 18, 19, 1, 3); for (let u = 0; u < 6; u++) { const c = HOT[(u + q + n) % 6]; P.disc(lit(c, -0.3), x + 4 + u * 5, 28 - (u % 2) * 3, 3); P.disc(c, x + 3 + u * 5, 27 - (u % 2) * 3, 2); } P.R('rgba(255,255,255,.3)', x + 3, 13, 2, 18); }
      P.R(OUT, 14, h - 16, w - 30, 16); P.fadeV(16, h - 15, w - 34, 15, ['#3a1f4a', '#a85a4a'], 4); P.glow('#ffb45c', 40, h - 6, 28, 0.5); P.R(lit(C, 0.3), 14, h - 16, w - 30, 1); P.R(OUT, 0, h - 16, 14, 1); }
  }, live(P, t) { const w = (at[2] - at[0] + 1) * 16, k = Math.floor(t / 8); for (let q = 0; q < w / 6 - 1; q++) P.R((q + k) % 3 ? lit(N, -0.4) : '#fffbe0', 3 + q * 6, 5, 2, 2); if (!closet) for (let q = 0; q < 3; q++) { const x = 9 + q * 30, a = mod(t + q * 40, 64) / 64; P.R(HOT[(q + 3) % 6], x + 2 + Math.round(a * 12), 26, 3, 3); P.R('#ffffff', x + 7, 22 + Math.round(Math.abs(Math.sin(a * 6.3)) * 6), 1, 2); P.R('#ffd24a', x + 2 + (q * 5) % 9, 31, 5, 1); } } }; };
  const counter = (at, idol) => ({ at: at, m: [8, 36, 6, 0], paint(P, w, h) {   /* what he won here when he was ten */
    P.glow(idol ? '#ff6ad0' : '#ffd24a', 16, -8, 26, 0.55); P.R(OUT, -3, -1, 38, 7); P.R('#fff6e4', -2, 0, 36, 3); P.R('#ffffff', -2, 0, 36, 1); P.R('#c8a0c0', -2, 3, 36, 2); P.R(OUT, 0, 6, 32, 26); P.R('#7a3a8a', 1, 6, 30, 26); P.fadeV(4, 9, 24, 13, ['#2a2a6a', '#6a8ad8'], 4); P.R('rgba(255,255,255,.35)', 6, 9, 2, 13); for (let q = 0; q < 4; q++) P.R(HOT[q], 7 + q * 5, 17, 3, 4); P.R(OUT, 4, 22, 24, 1); P.R('#ffd24a', 5, 24, 22, 7); P.text('PRIZE', 6, 25, '#7a3a1a');
    if (!idol) { P.poly(OUT, [6, 0, 4, -15, 25, -15, 23, 0]); for (let q = 0; q < 6; q++) P.poly(q % 2 ? '#fff6ea' : '#e8364b', [7 + q * 2.8, 0, 5 + q * 3.3, -14, 8.3 + q * 3.3, -14, 9.8 + q * 2.8, 0]); for (const [a, b] of [[7, -17], [12, -19], [17, -18], [22, -16], [10, -15], [15, -16], [20, -14]]) { P.disc('#c89a5a', a, b, 3); P.disc('#fff4d0', a - 1, b - 1, 2); } P.R(OUT, -5, -16, 11, 11); P.R('#fffaf0', -4, -15, 9, 9); P.R('#e8364b', -3, -18, 6, 3); P.R('#f6a23c', -8, -12, 4, 3); P.R(OUT, -2, -13, 2, 2); P.R('#e8364b', -4, -7, 3, 3); P.R(OUT, 17, -30, 8, 13); P.R('#2f6fd0', 18, -25, 6, 7); P.R('#e8b48a', 18, -27, 6, 3); P.R('#f6c445', 17, -30, 8, 3); P.R('#fff0b0', 18, -30, 3, 1); P.ln('#a86a3c', 17, -22, 4, -16, 1); }
    else { P.R(OUT, 1, -6, 14, 5); P.R('#a87a4a', 2, -5, 12, 2); P.R('#c89a5a', 4, -9, 8, 5); P.R('#5a3424', 4, -6, 8, 1); P.R('#6a4a2a', 19, -9, 5, 9); P.R('#ffd24a', 17, -11, 9, 3); P.R('#fff0a8', 17, -11, 9, 1); P.R(OUT, 17, -31, 9, 20); P.R('#ffd24a', 18, -33, 7, 3); }
  }, live(P, t) { if (!idol) return; const c = ['#ff3df0', '#00ffd0', '#f6c445', '#7ec8ff'][Math.floor(t / 20) % 4]; P.g.globalAlpha = 0.25; P.R(c, 13, -33, 17, 25); P.g.globalAlpha = 1; P.R(c, 18, -30, 7, 18); P.R('#ffffff', 20, -29, 2, 16); } });
  LOOKS['10-1'] = {
    ground: '#2e2654', top: '#9a86cc', brick: '#c83a9a', sky: hillSky, air: ['dust', '#ffb0e0', '#a8f0ff', '#ffe9a8'], spring: ['#ff4fa8', '#fff0f8', '#4a5ad0'],
    layers: [{ p: 0.03, w: 800, y: -10, h: 200, live: beams }, { p: 0.05, w: 820, y: 10, h: 180, paint: hillFar }, { p: 0.13, w: 860, y: -20, h: 212, paint: hillMid, live: hillMidLive }, { p: 0.28, w: 1040, y: -10, h: 204, paint: hillStreet, live: hillStreetLive }, { p: 0.5, w: 1000, y: 60, h: 134, paint: hillNear }],
    tile: hillTile, caps: [(b) => mix('#9a86cc', HOT[Math.floor((b >> 4) / 5) % 6], 0.35), '#efe6ff', '#1b1238', 5], under: { w: 540, paint: hillUnder },
    dress: [arcade([31, 9, 36, 11], 0, 'PLAY 11', false), counter([66, 9, 67, 10], false), counter([72, 9, 73, 10], true), arcade([97, 9, 101, 11], 1, 'CLAWS', true), arcade([164, 9, 168, 11], 2, 'PRIZES', true), arcade([240, 9, 244, 11], 3, 'LUCKY', true)]
  };

  /* ======================= 10-2 THE BOAT UNDER THE FALLS: noon, the river green as glass, spray in the sun ======================= */
  function boatSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#1f5cb8'], [0.6, '#3c8edc'], [0.8, '#7ac4f0'], [0.93, '#c4ecf6'], [1, '#eafaf4']], 44); S.sun(P, Math.round(w * 0.3), 40, 11, '#fff2b8');
    P.g.save(); P.g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 8; k++) { const a = 0.2 + k * 0.36, x = w * 0.3; P.g.fillStyle = 'rgba(255,248,214,.05)'; P.g.beginPath(); P.g.moveTo(x, 40); P.g.lineTo(x + Math.cos(a) * 700, 40 + Math.sin(a) * 700); P.g.lineTo(x + Math.cos(a + 0.12) * 700, 40 + Math.sin(a + 0.12) * 700); P.g.fill(); } P.g.restore();
  }
  const CL = ['#a4c8ec', '#d6eaf8', '#ffffff'];
  function dayClouds(P, w) { for (const [x, y, s, n] of [[70, 50, 40, 1], [250, 74, 54, 2], [430, 44, 34, 3], [590, 66, 58, 4], [150, -50, 60, 5], [470, -84, 72, 6], [320, -160, 48, 7], [660, -190, 44, 8], [40, -230, 50, 9]]) S.cloud(P, x, y, s, CL, n); }
  function gorgeFar(P, w) {
    S.skyline(P, w, 78, 6, 26, '#8fbcd8', { rim: '#c4e2f0', seed: 31, lit: '#e8f8ff', how: 0.3 });
    const x = 610; P.poly('#7aa8cc', [x - 3, 80, x - 2, 26, x + 2, 26, x + 3, 80]); P.oval('#7aa8cc', x, 22, 13, 4); P.oval('#a4cce4', x, 20, 11, 3); P.R('#7aa8cc', x, 8, 1, 12);
    S.ridge(P, w, 82, [[3, 3, 0], [2, 7, 1]], '#6aa890', 130, { rim: '#a0d4a8', fade: '#8ac8b4' }); for (let i = 0; i < 40; i++) { const X = i * w / 40 + (i * 29) % 11; P.disc('#4f9478', X, 82 + (i * 5) % 5, 5 + (i * 7) % 4); P.disc('#74b48c', X - 1, 80 + (i * 5) % 5, 3 + (i * 7) % 3); }
    haze(P, 'rgba(200,236,244,.34)', 0, 140);
  }
  /* rock in layers, lit from the left; trees on top */
  function cliff(P, x0, x1, top, y1, c, seed, o) {
    o = o || {}; const r = rnd(seed); const T0 = (x) => top + Math.round(Math.sin(x * 0.07 + seed) * 2 + Math.sin(x * 0.021 + seed * 2) * 3);
    /* beds of rock: thick pale ones, thin dark ones between that lie a little further in */
    const beds = []; for (let y = 0, n = 0; y < y1 - top + 14; n++) { const thin = n % 3 === 2, hh = thin ? 3 + Math.floor(r(2)) : 8 + Math.floor(r(9)); beds.push([y, hh, thin ? -0.26 : r(-0.05, 0.12), thin, Math.floor(r(999))]); y += hh; }
    for (let x = x0; x < x1; x += 2) { const t = T0(x), e = Math.min(x - x0, x1 - x) * 1.3, off = e < 9 ? 9 - e : 0, wob = Math.sin(x * 0.05 + seed) * 2; for (const [y, hh, k, thin] of beds) { const Y = Math.round(t + off + y + wob), H = Math.min(hh, y1 - Y); if (H <= 0) break; P.R(lit(c, k), x, Y, 2, H); if (!thin) { P.R(lit(c, k + 0.24), x, Y, 2, 1); if (H > 5) P.R(lit(c, k - 0.12), x, Y + H - 3, 2, 3); } } }
    for (const [y, hh, k, thin, z] of beds) { if (thin) continue; const q = rnd(z + 3); for (let x = x0 + q(30); x < x1 - 4; x += 12 + q(46)) { const Y = T0(x) + y + Math.sin(x * 0.05 + seed) * 2, H = Math.min(hh, y1 - Y); if (H > 3) { P.R(lit(c, k - 0.3), x, Y + 1, 1, H - 1); P.R(lit(c, k + 0.22), x + 1, Y + 1, 1, H - 2); if (q() < 0.4) P.R(lit(c, k + 0.1), x + 2, Y + 1, 5 + q(7), H - 2); } } }
    for (let i = 0; i < (x1 - x0) / 9; i++) { const X = x0 + r(x1 - x0), Y = top + 14 + r(Math.max(6, y1 - top - 30)); P.R(o.moss || '#5a9a5c', X, Y, 4 + r(9), 2); P.R(lit(o.moss || '#5a9a5c', 0.3), X, Y, 3 + r(5), 1); }
    if (o.trees !== false) for (let x = x0 + 3; x < x1 - 2; x += 6 + r(5)) { const R = 5 + r(4), y = T0(x) - 1, C = o.trees || ['#3f8a4c', '#5aa450', '#357a50', '#d8843a'][Math.floor(r(3.35))]; P.disc(lit(C, -0.5), x, y - R * 0.4 + 1, R + 1); P.disc(C, x, y - R * 0.4, R); P.disc(lit(C, 0.26), x - 2, y - R * 0.8, R * 0.5); }
  }
  /* the great horseshoe: its middle lies far back */
  const HS = (x) => { const f = (x - 480) / 236; return 58 + (1 - f * f) * 22; };
  function bigFalls(P, w) {
    P.fadeV(0, 132, w, 62, ['#cdf2ea', '#6cc8b8', '#2f9a92', '#1f7a80'], 8);
    cliff(P, -20, 236, 62, 152, '#8a7a72', 3); cliff(P, 720, 1010, 66, 152, '#94806e', 8);
    /* the smaller falls, with fallen rocks at its foot */
    falls(P, 62, 176, (x) => 64 + Math.sin(x * 0.09) * 2, 140, FW, 11); P.R('#5a5c60', 118, 62, 9, 60); P.R('#7a7c80', 118, 62, 3, 60); P.R('#4f8a4c', 116, 58, 13, 6);
    { const r = rnd(6); for (let i = 0; i < 26; i++) { const x = 48 + r(142), y = 142 + r(9), k = 5 + r(7); P.oval(OUT, x, y, k + 1, k * 0.7 + 1); P.oval('#77706e', x, y, k, k * 0.7); P.oval('#a49a94', x - 2, y - 2, k * 0.6, k * 0.35); } }
    /* the horseshoe */
    falls(P, 246, 714, HS, 152, FW, 21);
    for (let x = 246; x < 714; x++) { const t = HS(x); P.R('#7ad8c4', x, t - 5, 1, 4); P.R('#c8f6ea', x, t - 6, 1, 1); }   /* the green water bends over its edge */
    for (const [a, b] of [[238, 258], [704, 724]]) { P.poly('#5c5450', [a, 152, a + 4, 62, b - 4, 62, b, 152]); P.poly('#8a7e76', [a, 152, a + 4, 62, a + 9, 62, a + 6, 152]); }
    /* the light in its hollow */
    { const g = P.g; g.save(); g.globalCompositeOperation = 'source-atop'; const k = g.createLinearGradient(246, 0, 714, 0); k.addColorStop(0, 'rgba(14,74,96,.34)'); k.addColorStop(0.3, 'rgba(14,74,96,0)'); k.addColorStop(0.62, 'rgba(255,255,240,.12)'); k.addColorStop(1, 'rgba(14,74,96,.2)'); g.fillStyle = k; g.fillRect(246, 40, 468, 112); g.restore(); }
    rainbow(P, 470, 178, 150, 0.4, 3);
    /* the spray that never stops */
    for (const [x, s, a] of [[300, 60, 0.32], [390, 76, 0.36], [480, 92, 0.4], [570, 76, 0.36], [660, 58, 0.32], [110, 54, 0.3]]) mist(P, x, 156, s, a, x);
    for (const [x, y, s] of [[480, 104, 60], [430, 90, 40], [545, 94, 44]]) mist(P, x, y, s, 0.12, x + 3);
    { const r = rnd(17); for (let i = 0; i < 90; i++) { const Y = 160 + r(32); P.R(i % 3 ? 'rgba(232,255,250,.6)' : 'rgba(20,96,104,.5)', r(w), Y, 6 + r(18) * (Y - 150) / 30, 1); } }
    hazeV(P, 'rgba(220,246,244,.10)', 'rgba(160,226,220,.30)', 60, 192);
  }
  function bigFallsLive(P, x, t, W, lite) {
    run(P, x, 250, 712, HS, 146, '#ffffff', t, lite ? 14 : 44, W); run(P, x, 64, 174, 66, 134, '#ffffff', t, lite ? 4 : 12, W);
    if (lite) return; const g = P.g; for (let i = 0; i < 6; i++) { const X = Math.round(x + 290 + i * 74 + Math.sin(t / 70 + i) * 10); if (X < -60 || X > W + 60) continue; const y = 140 - mod(t * 0.22 + i * 17, 46), a = 1 - Math.abs(mod(t * 0.22 + i * 17, 46) / 46 * 2 - 1); g.globalAlpha = 0.16 * a; P.oval('#ffffff', X, y, 26, 9); P.oval('#ffffff', X + 10, y - 5, 16, 7); g.globalAlpha = 1; }
    for (let i = 0; i < 5; i++) { const X = Math.round(x + mod(i * 210 + t * (0.3 + i * 0.05), 1000)), Y = 34 + i * 13 + Math.round(Math.sin(t / 40 + i * 2) * 5), f = Math.floor(t / 9 + i) % 3; P.R('#ffffff', X - 4, Y - (f === 0 ? 2 : f === 1 ? 0 : -1), 4, 1); P.R('#ffffff', X, Y, 2, 1); P.R('#ffffff', X + 2, Y - (f === 0 ? 2 : f === 1 ? 0 : -1), 4, 1); P.R('#5a6a80', X, Y + 1, 2, 1); }
  }
  function riverBoats(P, w) {
    P.fadeV(0, 164, w, 30, ['#5cc0b0', '#2f9a94', '#1c7a80'], 6); for (let x = 0; x < w; x += 2) P.hole(x, 160, 2, 5 + Math.round(Math.sin(x / w * PI * 2 * 9) * 1.5 + Math.sin(x / w * PI * 2 * 4) * 1.5) + 1);
    { const r = rnd(3); for (let i = 0; i < 130; i++) P.R(i % 3 ? 'rgba(210,250,240,.55)' : 'rgba(12,80,92,.5)', r(w), 168 + r(24), 5 + r(14), 1); }
    for (const [x, y, k, b] of [[60, 172, 96, '#2f62b8'], [390, 176, 116, '#c83a5a'], [760, 171, 84, '#2f62b8']]) { tourBoat(P, x, y, k, { band: b }); for (let q = 0; q < k * 1.5; q += 3) P.R('#eafff8', x - k * 0.3 + q, y + 1 + (q >> 2) % 2, 3, 1); P.R('rgba(240,255,250,.7)', x - k * 0.4, y - 1, k * 0.4, 2); }
    for (const [x, c] of [[260, '#e0505a'], [600, '#4a9a5a'], [930, '#e0505a']]) { P.R(OUT, x - 5, 160, 11, 14); P.poly(c, [x - 4, 173, x - 2, 160, x + 3, 160, x + 5, 173]); P.R('#fff6ea', x - 3, 165, 7, 3); P.R(OUT, x, 153, 1, 7); P.R('#ffe06a', x - 1, 151, 3, 3); P.R('#eafff8', x - 9, 173, 19, 1); }
    haze(P, 'rgba(150,216,214,.22)', 100, 100);
  }
  const poncho = (P, x, y, c) => { P.R(OUT, x - 1, y - 1, 11, 23); P.poly(c, [x + 1, y, x + 8, y, x + 9, y + 21, x, y + 21]); P.R(lit(c, 0.35), x + 1, y, 2, 20); P.R(lit(c, -0.3), x + 7, y + 4, 2, 17); P.R(lit(c, -0.35), x + 3, y, 3, 4); };
  function boatNear(P, w) {
    const D = '#3f6a72', R = (x0, x1) => { for (let x = x0; x < x1; x += 22) { P.R(OUT, x - 1, 160, 5, 30); P.R(D, x, 161, 3, 29); P.R(lit(D, 0.4), x, 161, 1, 29); P.R('#d8f0ea', x - 1, 159, 5, 2); } for (const y of [164, 174]) for (let x = x0; x < x1 - 4; x += 22) P.hang('#a8c8c4', x + 3, y, x + 22, y, 3, 0); };
    R(0, 120); R(256, 470); R(560, 720); R(850, 1000);
    /* the ponchos hang out to drip */
    { const x = 140; for (const q of [0, 94]) { P.R(OUT, x + q, 140, 4, 52); P.R('#8a6a4a', x + q + 1, 140, 2, 52); } P.R(OUT, x - 4, 140, 106, 4); P.R('#a8805a', x - 3, 141, 104, 2); ['#d8485a', '#3f78d0', '#d8485a', '#3f78d0', '#3f78d0', '#d8485a', '#3f78d0'].forEach((c, n) => poncho(P, x + 9 + n * 12, 145, c)); P.R('#fff6ea', x + 22, 126, 54, 12); P.R(OUT, x + 22, 138, 54, 1); P.text('GET WET', x + 35, 130, '#2f62b8'); }
    /* the ticket hut */
    { const x = 480; P.R(OUT, x, 134, 66, 58); P.R('#e8f0ea', x + 1, 135, 64, 57); for (let q = 0; q < 64; q += 8) P.R('#c8d8d4', x + 1 + q, 135, 1, 57); P.R('#3f8a94', x + 1, 170, 64, 22); awning(P, x - 5, 128, 76, '#e8f4f0', '#2f7ab8'); P.fadeV(x + 10, 145, 30, 20, ['#24506a', '#3f8aa0'], 3); P.R('#fff6ea', x + 8, 165, 34, 3); P.R('#5a4a4a', x + 20, 150, 8, 15); P.disc('#e0b090', x + 24, 150, 4); P.R('#2f62b8', x + 19, 145, 10, 3); P.R(OUT, x + 12, 112, 42, 15); P.R('#ffd24a', x + 13, 113, 40, 13); P.big('BOATS', x + 18, 116, '#2f5a8a', 1); buoy(P, x + 53, 156, 7); }
    /* a telescope for a coin, coils of rope, crates */
    { const x = 236; P.R(OUT, x - 1, 160, 4, 32); P.poly(OUT, [x - 11, 152, x + 10, 146, x + 13, 157, x - 8, 162]); P.poly('#5a8a94', [x - 9, 153, x + 9, 148, x + 11, 156, x - 7, 160]); P.poly('#a8d0d0', [x - 9, 153, x + 9, 148, x + 10, 150, x - 8, 155]); }
    for (const x of [744, 812]) { P.oval(OUT, x, 187, 15, 6); for (let q = 0; q < 3; q++) { P.oval('#8a7a50', x, 186 - q * 4, 14 - q, 4); P.oval('#c8b078', x, 185 - q * 4, 13 - q, 3); } P.oval('#4a4436', x, 176, 6, 2); }
    for (const [x, y, c] of [[764, 176, '#a87a4a'], [782, 176, '#8a6a4a'], [772, 160, '#b8854e']]) { P.box(c, x, y, 16, 15, OUT); P.ln(lit(c, -0.35), x + 1, y + 1, x + 14, y + 13); P.ln(lit(c, -0.35), x + 14, y + 1, x + 1, y + 13); }
    for (const x of [20, 330, 640, 920]) { P.R(OUT, x - 2, 148, 7, 44); P.R('#8a6a4a', x - 1, 149, 5, 43); P.R('#b8905e', x - 1, 149, 1, 43); buoy(P, x + 1, 166, 7); P.oval('#ffffff', x + 1, 143, 6, 4); P.disc('#ffffff', x + 6, 139, 2); P.R('#ffb03c', x + 8, 139, 3, 1); P.R('#8a9ab0', x - 5, 142, 7, 2); P.R('#ffb03c', x, 147, 1, 2); }
    haze(P, 'rgba(70,150,160,.26)', 100, 100);
  }
  /* under the piers: the bed of the river, and all that fell into it */
  function riverBed(P, w, h) {
    P.fadeV(0, 0, w, h, ['#1f7a80', '#17606e', '#124a5e', '#0f3650', '#1a2a40'], 30); const r = rnd(41), g = P.g;
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const x = i * w / 9 + r(20), q = g.createLinearGradient(0, 0, 0, 240); q.addColorStop(0, 'rgba(120,230,210,.18)'); q.addColorStop(1, 'rgba(120,230,210,0)'); g.fillStyle = q; for (const d of [0, -w]) { g.beginPath(); g.moveTo(x + d, 0); g.lineTo(x + d + 22, 0); g.lineTo(x + d + 70, 240); g.lineTo(x + d + 26, 240); g.fill(); } } g.restore();
    for (let x = 24; x < w; x += 90) { P.R(OUT, x - 1, 0, 13, 330); P.R('#5a4a40', x, 0, 11, 330); P.R('#7a6450', x, 0, 2, 330); P.R('#3a3436', x + 9, 0, 2, 330); for (let y = 12; y < 320; y += 21) P.R('#4a8a6a', x + (y % 5), y, 7, 3); }
    S.ridge(P, w, 336, [[8, 2, 0], [4, 5, 1]], '#4a5a60', h, { rim: '#7a9a94', fade: '#26303e' }); for (let i = 0; i < 60; i++) { const x = r(w), y = 344 + r(66), k = 4 + r(8); P.oval(OUT, x, y, k + 1, k * 0.6 + 1); P.oval(['#6a7a80', '#8a8478', '#5a7a78'][i % 3], x, y, k, k * 0.6); P.R('rgba(220,255,240,.3)', x - k * 0.4, y - k * 0.3, k * 0.6, 1); }
    const fish = (x, y, k, c, d) => { P.oval(OUT, x, y, k + 1, k * 0.5 + 1); P.poly(OUT, [x - d * k * 0.8, y, x - d * k * 1.7, y - k * 0.6, x - d * k * 1.7, y + k * 0.6]); P.oval(c, x, y, k, k * 0.5); P.poly(c, [x - d * k * 0.8, y, x - d * k * 1.55, y - k * 0.45, x - d * k * 1.55, y + k * 0.45]); P.oval(lit(c, 0.35), x + d * k * 0.1, y - k * 0.2, k * 0.6, k * 0.18); P.R('#ffffff', x + d * k * 0.55 - 1, y - k * 0.2, 3, 2); P.R(OUT, x + d * k * 0.6, y - k * 0.2, 1, 2); };
    fish(80, 50, 13, '#7ab08a', 1); fish(250, 34, 9, '#e0a04a', -1); fish(268, 44, 8, '#e0a04a', -1); fish(236, 48, 7, '#e8b45a', -1); fish(430, 86, 24, '#6a8a9a', 1); fish(160, 150, 10, '#d86a5a', 1); fish(330, 190, 14, '#7a9ad0', -1); fish(70, 240, 18, '#5a9a8a', 1);
    /* somebody went over the falls in a barrel, and likes it here */
    { const x = 316, y = 326; P.R(OUT, x - 21, y - 44, 42, 46); P.R('#a8703c', x - 20, y - 43, 40, 44); for (let q = -14; q < 20; q += 8) P.R('#7a4a2a', x + q, y - 43, 1, 44); for (const q of [-38, -8]) { P.R('#6a7a88', x - 21, y + q, 42, 4); P.R('#a8b8c4', x - 21, y + q, 42, 1); } P.R(OUT, x - 12, y - 30, 24, 16); P.fadeV(x - 11, y - 29, 22, 14, ['#ffb45c', '#ffe6a0'], 3); P.disc('#e8b48a', x, y - 20, 6); P.R('#5a3a2a', x - 6, y - 28, 12, 4); P.R(OUT, x - 3, y - 21, 1, 2); P.R(OUT, x + 3, y - 21, 1, 2); P.R(OUT, x - 2, y - 17, 5, 1); P.R('#c8d8e0', x + 12, y - 60, 3, 18); P.R('#c8d8e0', x + 12, y - 60, 9, 3); P.glow('#ffb45c', x, y - 22, 34, 0.5); P.text('BARREL 11', x - 17, y - 4, '#ffe6a0'); }
    { const x = 150, y = 340; P.box('#7a4a34', x, y - 18, 34, 18, OUT); P.R('#ffd24a', x + 2, y - 22, 30, 5); P.R('#fff0a8', x + 4, y - 22, 6, 1); P.R('#ffd24a', x + 15, y - 13, 5, 6); P.glow('#ffd24a', x + 17, y - 22, 30, 0.5); }   /* coins from every telescope */
    { const x = 420, y = 342; P.R(OUT, x, y - 4, 26, 7); P.R(OUT, x + 1, y - 4, 10, 8); P.R(OUT, x + 14, y - 4, 10, 8); P.R('#3f8ad0', x + 2, y - 3, 8, 5); P.R('#3f8ad0', x + 15, y - 3, 8, 5); P.R('#ffffff', x + 3, y - 3, 3, 1); poncho(P, x + 40, y - 30, '#d8485a'); }   /* lost sunglasses, a lost poncho */
    for (let i = 0; i < 40; i++) { const x = r(w), y = r(330); P.R('rgba(210,255,246,.45)', x, y, 2, 2); P.R('#ffffff', x, y, 1, 1); }
    P.dark(w / 2, h, w * 0.7, 0.5, 120);
  }
  const pierTile = (P, t, tx, ty, i) => {
    if (t === 2) return void K.brick(P, tx, ty, i, '#d8604a'); if (t === 7) { K.shelf(P, tx, ty, i, '#dfe8f0', '#e0a03c'); if (!i.l || !i.r) P.R('#2f62b8', 0, 5, 16, 1); return; }
    const h = i.h, C = '#7a5a48', a = tx & 1; P.R('#3f4a50', 0, 0, 16, 16);
    for (const [x, y, k] of [[h % 5, 1, 5], [8 + h % 4, 5, 5], [(h * 3) % 6, 9, 6]]) { P.round('#2a333c', x, y, k + 2, 6); P.round(['#66767c', '#5a6c70', '#74807e'][(h + x) % 3], x, y, k + 1, 5); P.R('#94a6a6', x + 1, y, k - 1, 1); }   /* cribs of timber, filled with stones */
    if (ty % 2 === 1) { P.R(OUT, 0, 0, 16, 6); P.R(C, 0, 1, 16, 4); P.R(lit(C, 0.3), 0, 1, 16, 1); P.R(lit(C, -0.3), 0, 4, 16, 1); P.R(lit(C, -0.3), 3 + h % 7, 2, 5, 1); }
    if (tx % 4 === 0) { P.R(OUT, 3, 0, 10, 16); P.R(lit(C, 0.06), 4, 0, 8, 16); P.R(lit(C, 0.36), 4, 0, 1, 16); P.R(lit(C, -0.3), 11, 0, 1, 16); P.R(lit(C, -0.25), 7, h % 9, 1, 6); if (ty % 2) { P.R('#c8d0d0', 7, 2, 2, 2); } if (ty > 13) P.R('#4a8a6a', 4, 8, 8, 3); }
    if (i.l) P.R('rgba(200,240,230,.35)', 0, 0, 1, 16); if (i.r) P.R('rgba(10,20,40,.5)', 15, 0, 1, 16); if (i.d) P.R('rgba(10,20,40,.5)', 0, 14, 16, 2);
    if (i.u) { const U = '#c49a6c'; P.R(U, 0, 0, 16, 6); P.R('#fff0d0', 0, 0, 16, 1); P.R(lit(U, 0.25), 0, 1, 16, 1); P.R(lit(U, -0.3), 0, 5, 16, 1); P.R(OUT, 0, 6, 16, 1); P.R(OUT, a ? 0 : 8, 1, 1, 5); P.R(lit(U, -0.2), 2 + h % 8, 3, 4, 1); P.R('#6a5048', (a ? 0 : 8) + 2, 2, 1, 1); if (h % 4 === 0) { P.R('rgba(170,240,236,.75)', 2 + h % 6, 1, 7, 2); P.R('#ffffff', 3 + h % 6, 1, 3, 1); } }   /* wet boards */
  };
  /* THE TOUR BOAT at its dock: the hull is the step, its upper decks are the shelves */
  const bigBoat = { at: [18, 10, 28, 11], m: [26, 132, 34, 2], paint(P, w, h) {
    const W0 = '#f2f4f4';
    /* what stands on the hull: open decks, behind him */
    P.R('rgba(20,60,90,.35)', 46, -31, 84, 31); P.fadeV(48, -30, 80, 30, ['#6aa0c0', '#a4d0dc'], 4); for (let q = 0; q < 6; q++) { const x = 50 + q * 13; P.R('#dfeaf0', x, -30, 2, 30); } for (const [q, c] of [[55, '#c85a6a'], [68, '#5a84c8'], [81, '#c85a6a'], [94, '#5a84c8'], [107, '#5a84c8']]) { P.poly(c, [q, 0, q + 1, -13, q + 7, -13, q + 8, 0]); P.R('#dcb49a', q + 2, -17, 4, 4); P.poly(c, [q + 1, -13, q + 4, -20, q + 7, -13]); }
    P.R('rgba(20,60,90,.35)', 78, -79, 52, 47); P.fadeV(80, -78, 48, 44, ['#5a94b8', '#9accdc'], 4); for (const q of [80, 95, 110, 126]) P.R('#dfeaf0', q, -78, 2, 46); P.R('#dfeaf0', 80, -56, 48, 2); P.disc('#8a5a3a', 104, -46, 7); P.disc('#7ab4cc', 104, -46, 5); P.R('#8a5a3a', 97, -47, 15, 1); P.R('#8a5a3a', 103, -53, 1, 15);   /* the wheel */
    P.R(OUT, 138, -60, 20, 60); P.R('#d8485a', 139, -59, 18, 59); P.R('#f07a80', 139, -59, 4, 59); P.R('#9a2f48', 153, -59, 4, 59); P.R(W0, 139, -48, 18, 9); P.R(OUT, 137, -62, 22, 4); P.text('11', 145, -46, '#2f62b8');
    P.ln('#8a98a8', 20, 0, 20, -50); P.R('#e0a03c', 18, -52, 5, 3); S.bunting(P, 20, -48, 78, -80, 6, ['#e0505a', '#ffd24a', '#3f8ad0', '#5ab06a'], { wire: '#a8b8c4' }); P.poly('#e0505a', [104, -128, 104, -114, 122, -121]); P.R('#8a98a8', 103, -130, 1, 50);
    P.R('#c8d4dc', -14, -11, w + 34, 1); for (let x = -14; x < w + 20; x += 9) P.R('#c8d4dc', x, -11, 1, 11);
    /* the hull */
    P.poly(OUT, [-18, -1, w + 30, -1, w + 16, 34, -10, 34]); P.poly(W0, [-16, 0, w + 28, 0, w + 24, 11, -14, 11]); P.poly('#2f62b8', [-14, 11, w + 24, 11, w + 20, 20, -12, 20]); P.poly('#5a8ae0', [-14, 11, w + 24, 11, w + 24, 12, -14, 12]); P.poly('#d8485a', [-12, 20, w + 20, 20, w + 19, 23, -11, 23]); P.poly('#26426a', [-11, 23, w + 19, 23, w + 15, 33, -9, 33]); P.R('#ffffff', -16, 0, w + 43, 2); P.R('#a8b8c8', -15, 2, w + 41, 1);
    for (let x = 4; x < 60; x += 14) { P.disc(OUT, x, 7, 4); P.disc('#e0a03c', x, 7, 3); P.disc('#4a90b8', x, 7, 2); P.R('#dff4ff', x - 1, 6, 1, 1); } for (let x = 130; x < w; x += 14) { P.disc(OUT, x, 7, 4); P.disc('#e0a03c', x, 7, 3); P.disc('#4a90b8', x, 7, 2); P.R('#dff4ff', x - 1, 6, 1, 1); }
    P.big('BIG SPLASH', 62, 12, '#ffffff', 1); P.disc(OUT, w + 12, 16, 3); P.R('#c8d4dc', w + 11, 16, 2, 9); for (const x of [-6, 46, 134, w - 4]) { P.R(OUT, x, 14, 8, 15); P.R('#4a4450', x + 1, 15, 6, 13); P.R('#7a7484', x + 1, 15, 2, 13); }
  } };
  /* the huts on the piers */
  const boatHut = (at, c, low) => ({ at: at, m: [4, 20, 4, 0], paint(P, w, h) {
    P.poly(OUT, [18, 0, 40, -17, 62, 0]); P.poly(lit(c, -0.2), [21, 0, 40, -15, 59, 0]); buoy(P, 40, -6, 5);
    P.R(OUT, -1, 0, w + 2, h); P.R(c, 0, 0, w, h); for (let x = 0; x < w; x += 7) { P.R(lit(c, -0.3), x, 5, 1, h - 5); P.R(lit(c, 0.12), x + 1, 5, 1, h - 5); } P.R(OUT, -3, -1, w + 6, 7); P.R('#eef4f0', -2, 0, w + 4, 4); P.R('#ffffff', -2, 0, w + 4, 1); P.R('#a8bcc0', -2, 3, w + 4, 2); P.R('rgba(20,10,40,.25)', 0, 6, w, 3); P.R(lit(c, -0.4), w - 3, 6, 3, h - 6);
    if (!low) { P.R(OUT, 5, 11, 34, 17); P.fadeV(6, 12, 32, 15, ['#24506a', '#5ab0c0'], 3); P.R('#eef4f0', 21, 12, 2, 15); P.R('rgba(255,255,255,.4)', 8, 12, 3, 15); buoy(P, 55, 19, 8); P.ln('#e8c890', 68, 10, 73, 28, 2); P.ln('#e8c890', 75, 10, 70, 28, 2); P.R('#d8485a', 66, 8, 4, 4); P.R('#d8485a', 74, 8, 4, 4); closet(P, 16, 64, h); }
    else { closet(P, 16, 64, h); P.R('#eef4f0', 4, 11, 6, 14); }
  } });
  LOOKS['10-2'] = {
    ground: '#3f4a50', top: '#c49a6c', brick: '#d8604a', sky: boatSky, air: ['bubble', '#ffffff', '#d8fff8'], pit: { c: ['#0f4a5e', '#1f7f86', '#58c4b4', '#eafff8'] }, spring: ['#3f7ae0', '#fff6ea', '#e0a03c'], skins: false,
    layers: [{ p: 0.03, w: 760, y: -300, h: 420, paint: dayClouds }, { p: 0.07, w: 720, y: 0, h: 140, paint: gorgeFar }, { p: 0.2, w: 1000, y: 20, h: 174, paint: bigFalls, live: bigFallsLive }, { p: 0.34, w: 1000, y: 100, h: 94, paint: riverBoats }, { p: 0.52, w: 1000, y: 100, h: 94, paint: boatNear }],
    tile: pierTile, caps: ['#c49a6c', '#fff0d0', '#4a342c', 5], under: { w: 540, paint: riverBed },
    dress: [bigBoat, boatHut([48, 9, 52, 11], '#c8604a'), boatHut([87, 9, 91, 10], '#3f8a94', true), boatHut([246, 9, 250, 11], '#4a7ab8')]
  };

  /* ======================= 10-3 BEHIND THE FALLS: dark wet rock, and windows on a wall of white water ======================= */
  const RK = '#274450';
  function waterWall(P, w) {
    falls(P, 0, w, -262, 194, ['#5cb8bc', '#8ad8d2', '#d8fbf4', '#ffffff'], 33); const r = rnd(8);
    for (let i = 0; i < 26; i++) soft(P, r(w), -240 + r(420), 40 + r(50), 14 + r(16), '#ffffff', 0.14); for (let i = 0; i < 12; i++) soft(P, r(w), 150 + r(40), 50 + r(40), 18, '#ffffff', 0.3);
  }
  const waterWallLive = (P, x, t, W, lite) => run(P, x, 0, 700, -40, 190, '#ffffff', t * 1.6, lite ? 16 : 52, W);
  /* an opening in the rock: its edge shines with the light outside */
  const arch = (P, x, y, w, h, o) => {
    o = o || {}; const cx = x + w / 2, rr = o.round ? h / 2 : w / 2, L1 = '#4f7f86', L2 = '#a8e4dc'; P.glow('#8af0e4', cx, y + h / 2, Math.max(w, h) * 0.95, 0.5);
    for (let q = 0; q < h; q++) { let half = w / 2; if (o.round) half = Math.sqrt(Math.max(0, 1 - Math.pow((q + 0.5 - h / 2) / (h / 2), 2))) * w / 2; else if (q < rr) half = Math.sqrt(Math.max(0, 1 - Math.pow((rr - q - 0.5) / rr, 2))) * w / 2; half = Math.round(half); P.R(OUT, cx - half - 6, y + q, half * 2 + 12, 1); P.R(L1, cx - half - 5, y + q, half * 2 + 10, 1); P.R(lit(L1, -0.35), cx - half - 5, y + q, 3, 1); P.R(L2, cx + half + 1, y + q, 2, 1); P.R(L2, cx - half - 2, y + q, 1, 1); P.hole(cx - half, y + q, half * 2, 1); }
    if (!o.round) { for (let q = 0; q < 9; q++) { const a = PI + (q + 0.5) / 9 * PI, X = cx + Math.cos(a) * (rr + 4), Y = y + rr + Math.sin(a) * (rr + 4); P.R(lit(RK, -0.4), X - 4, Y - 3, 9, 8); P.R(q % 2 ? '#5a8a90' : '#4a7880', X - 3, Y - 2, 7, 6); P.R('#8ac0be', X - 3, Y - 2, 7, 1); } P.R(OUT, x - 9, y + h - 1, w + 18, 8); P.R('#5c8a8e', x - 8, y + h, w + 16, 6); P.R('#c8f4ea', x - 8, y + h, w + 16, 1); P.R('#37585f', x - 8, y + h + 4, w + 16, 2); }
    if (o.rail) { for (let q = 0; q <= w; q += Math.max(12, w / Math.round(w / 16))) { P.R(OUT, x + q - 1, y + h - 24, 3, 24); P.R('#e0a83c', x + q, y + h - 24, 1, 24); } for (const q of [24, 13]) { P.R(OUT, x, y + h - q - 1, w, 4); P.R('#f0c04c', x, y + h - q, w, 2); P.R('#fff0b0', x, y + h - q, w, 1); } }
    if (o.bars) { P.R(OUT, cx - 2, y, 5, h); P.R('#8a6a3c', cx - 1, y, 3, h); P.R('#d8a85a', cx - 1, y, 1, h); }
  };
  const caveLamp = (P, x, y) => { P.R(OUT, x - 1, y - 12, 3, 8); P.R(OUT, x - 5, y - 5, 11, 15); P.R('#8a5a2a', x - 4, y - 4, 9, 13); P.R('#ffd98a', x - 3, y - 2, 7, 9); P.R('#fff8dc', x - 1, y - 1, 3, 6); P.R('#c88a3a', x - 4, y - 4, 9, 2); P.glow('#ffb04a', x, y + 2, 54, 0.8); P.glow('#ffe0a0', x, y + 2, 18, 0.7); };
  const fern = (P, x, y, k, c) => { for (let i = -3; i <= 3; i++) { const a = i * 0.36, X = x + Math.sin(a) * k, Y = y - Math.cos(a) * k * 0.75 + Math.abs(i) * k * 0.13; P.ln(lit(c, i < 0 ? 0.15 : -0.1), x, y, X, Y); for (let q = 0.3; q < 1; q += 0.24) { P.R(i % 2 ? c : lit(c, 0.2), x + (X - x) * q - 1, y + (Y - y) * q, 3, 2); } } };
  function caveWall(P, w) {
    P.fadeV(0, -300, w, 494, ['#0f2028', '#16303a', '#20404c', '#274a54'], 26); rock(P, 0, -296, w, 484, RK, 71, 620); hazeV(P, 'rgba(10,24,34,.72)', 'rgba(16,38,48,0)', -300, 20);
    /* upstairs: an older gallery, nobody goes there any more */
    for (const [x, y, a, b] of [[60, -136, 44, 60], [128, -136, 44, 60], [380, -170, 60, 74], [560, -128, 40, 52], [622, -128, 40, 52], [684, -128, 40, 52], [900, -160, 56, 70]]) arch(P, x, y, a, b, {});
    { P.R(OUT, 30, -66, 230, 6); P.R('#6a5040', 31, -65, 228, 4); P.R('#a8805a', 31, -65, 228, 1); for (let x = 36; x < 258; x += 22) { P.R(OUT, x, -84, 3, 20); P.R('#8a6a48', x + 1, -84, 1, 20); P.R(OUT, x + 2, -60, 3, 10); } P.R(OUT, 31, -86, 228, 3); P.R('#8a6a48', 31, -85, 228, 1); }
    { const x = 470; for (const q of [6, 34]) P.R('#5a7a80', x + q, -300, 1, 222); P.R(OUT, x, -78, 42, 46); P.R('#c89a3c', x + 1, -77, 40, 44); P.R('#1c343c', x + 5, -70, 32, 32); for (let q = 0; q < 32; q += 5) P.R('#e8c060', x + 5 + q, -70, 1, 32); P.R('#ffe9a8', x + 1, -77, 40, 1); P.text('LIFT', x + 13, -76, '#5a3a14'); P.glow('#ffcf7a', x + 21, -56, 26, 0.5); }   /* the old lift */
    for (const [x, y] of [[300, -120], [820, -90], [1000, -110], [570, -40]]) { P.R('#4a6a70', x, -300, 1, y + 288); caveLamp(P, x, y); }
    for (const [x, y] of [[36, -20], [250, -8], [350, -50], [700, -30], [780, -12], [990, -36]]) { P.oval(lit(RK, -0.3), x, y + 3, 18, 5); P.oval(lit(RK, 0.18), x, y, 17, 4); fern(P, x - 6, y - 2, 15, '#4a9a6a'); fern(P, x + 7, y - 1, 12, '#5aae74'); }
    /* the lookouts */
    arch(P, 44, 32, 124, 112, { rail: true });
    arch(P, 246, 44, 62, 62, { round: true }); arch(P, 330, 44, 62, 62, { round: true });
    arch(P, 446, 40, 70, 104, { rail: true }); arch(P, 540, 28, 86, 116, { rail: true }); arch(P, 650, 40, 70, 104, { rail: true });
    arch(P, 856, 34, 110, 110, { rail: true });
    /* between them: lamps, hooks with wet ponchos, the plan of the tunnels, somebody old in the stone */
    for (const x of [20, 208, 428, 528, 638, 738, 836, 986]) caveLamp(P, x, 88);
    { const x = 250; P.R(OUT, x, 118, 138, 5); P.R('#8a6a48', x + 1, 119, 136, 3); P.R('#c8a070', x + 1, 119, 136, 1); for (let q = 0; q < 8; q++) { const c = ['#c89a28', '#c89a28', '#b88a24', '#3a78a0'][(q * 3) % 4]; P.poly(OUT, [x + 7 + q * 17, 122, x + 15 + q * 17, 122, x + 18 + q * 17, 152, x + 4 + q * 17, 152]); P.poly(c, [x + 8 + q * 17, 123, x + 14 + q * 17, 123, x + 17 + q * 17, 151, x + 5 + q * 17, 151]); P.R(lit(c, 0.3), x + 7 + q * 17, 126, 2, 24); P.R(lit(c, -0.35), x + 12 + q * 17, 130, 1, 20); P.R('#a8e4dc', x + 10 + q * 17, 154 + q % 3 * 3, 1, 2); } }
    { const x = 752, y = 60; P.R(OUT, x, y, 66, 44); P.R('#a88a5a', x + 1, y + 1, 64, 42); P.R('#d8c89a', x + 4, y + 4, 58, 36); P.ln('#7a6a48', x + 8, y + 30, x + 24, y + 30, 3); P.ln('#7a6a48', x + 24, y + 30, x + 30, y + 18, 3); P.ln('#7a6a48', x + 30, y + 18, x + 56, y + 18, 3); for (let q = 0; q < 5; q++) P.R('#5aa8b8', x + 36 + q * 4, y + 21, 2, 16); P.R('#d8485a', x + 27, y + 15, 5, 5); P.text('YOU ARE WET', x + 12, y + 7, '#7a4a2a'); }
    { const x = 790, y = 126; for (let q = 0; q < 44; q++) { const a = q * 0.34, R = 15 - q * 0.32; P.R('#7aa4a4', x + Math.cos(a) * R, y + Math.sin(a) * R, 3, 2); P.R('#3a5a62', x + Math.cos(a) * R + 1, y + Math.sin(a) * R + 2, 2, 1); } }   /* a shell of long ago */
    /* wet: water runs down the stone, moss under it */
    { const r = rnd(14); for (let i = 0; i < 46; i++) { const x = r(w), y = -60 + r(200), l = 8 + r(30); if ((x > 40 && x < 172) || (x > 440 && x < 726) || (x > 852 && x < 970)) continue; P.R('rgba(150,232,224,.32)', x, y, 1, l); P.R('rgba(220,255,250,.6)', x, y + l, 1, 2); } for (let i = 0; i < 40; i++) { const x = r(w), y = 158 + r(24); P.R('#3a7a5e', x, y, 5 + r(10), 2); P.R('#5aa87a', x, y, 3 + r(5), 1); } }
    hazeV(P, 'rgba(18,48,60,0)', 'rgba(16,42,54,.55)', 104, 192);
  }
  function caveNear(P, w) {
    const r = rnd(27), D = '#1c343e'; for (let i = 0; i < 24; i++) { const x = i * w / 24 + r(12), k = 12 + r(18); P.oval(OUT, x, 194, k + 1, k * 0.42 + 1); P.oval(D, x, 194, k, k * 0.42); P.oval(lit(D, 0.2), x - k * 0.3, 192 - k * 0.16, k * 0.4, k * 0.12); }
    for (const [x0, x1] of [[20, 230], [330, 560], [690, 940]]) { for (let x = x0; x <= x1; x += 30) { P.R(OUT, x - 1, 158, 6, 34); P.R('#5a4a3c', x, 159, 4, 33); P.R('#8a7050', x, 159, 1, 33); } for (let x = x0; x < x1; x += 30) if (x + 30 <= x1) for (const y of [163, 174]) { P.hang('#7a6a4c', x + 4, y, x + 30, y, 4, 0); P.hang('#b09a6a', x + 4, y - 1, x + 30, y - 1, 4, 0); } }
    { const x = 262; P.R(OUT, x, 172, 20, 20); P.R('#5a7a88', x + 1, 173, 18, 19); P.R('#8ab0b8', x + 1, 173, 3, 19); P.oval('#c8f4ec', x + 10, 173, 9, 2); P.R('#a8e4dc', x + 10, 140, 1, 4); }   /* a bucket for the drips */
    { const x = 596; P.R(OUT, x + 14, 150, 4, 42); P.R('#6a4a34', x + 15, 150, 2, 42); P.R(OUT, x - 4, 134, 42, 20); P.R('#c8963a', x - 3, 135, 40, 18); P.R('#ffe0a0', x - 3, 135, 40, 1); P.text('SLIPPERY', x + 1, 138, '#4a2a18'); P.text('AND LOUD', x + 1, 146, '#4a2a18'); }
    { const x = 640; P.R(OUT, x, 170, 24, 22); P.R('#7a5234', x + 1, 171, 22, 21); for (const q of [174, 185]) P.R('#5a7a80', x, q, 24, 2); P.R('#a8744a', x + 1, 171, 4, 21); }
    { const x = 988; P.R(OUT, x - 1, 150, 4, 42); P.poly(OUT, [x - 13, 140, x + 10, 133, x + 13, 145, x - 9, 152]); P.poly('#b8862e', [x - 11, 141, x + 9, 135, x + 11, 144, x - 8, 150]); P.poly('#f0c860', [x - 11, 141, x + 9, 135, x + 10, 138, x - 10, 144]); }
    haze(P, 'rgba(20,56,68,.3)', 100, 100);
  }
  /* what is under the tunnels: the old power house, crystals, and the plug */
  function caveUnder(P, w, h) {
    rock(P, 0, 0, w, h, '#22383f', 91, 420); hazeV(P, 'rgba(16,34,44,0)', 'rgba(14,16,38,.72)', 0, h); const room = roomIn(P, '#47676c'), r = rnd(3);
    room(24, 26, 170, 72, '#2f6a74', (x, y) => { for (const q of [22, 78, 134]) { P.R(OUT, x + q - 20, y - 14, 44, 14); P.R('#8a6a3c', x + q - 19, y - 13, 42, 13); P.disc(OUT, x + q + 2, y - 24, 19); P.disc('#c89a4a', x + q + 2, y - 24, 18); P.disc('#7a5a2c', x + q + 2, y - 24, 13); for (let k = 0; k < 8; k++) { const a = k * PI / 4; P.ln('#ffd98a', x + q + 2, y - 24, x + q + 2 + Math.cos(a) * 12, y - 24 + Math.sin(a) * 12, 2); } P.disc('#fff0c0', x + q + 2, y - 24, 3); } P.text('SINCE EVER', x + 64, y - 62, '#d8f4ea'); });
    room(230, 40, 110, 66, '#1f5a78', (x, y) => { P.fadeV(x, y - 34, 110, 34, ['#5cc8cc', '#1f7a94'], 5); P.R(OUT, x + 40, y - 24, 32, 10); P.disc('#3a3a48', x + 56, y - 14, 15); P.R('#5a5a6c', x + 41, y - 14, 30, 4); P.R('#b8c8d0', x + 54, y - 61, 3, 38); for (let q = 0; q < 9; q++) P.R(q % 2 ? '#e8f4f4' : '#8aa0a8', x + 53, y - 60 + q * 4, 5, 3); P.R('#ffd24a', x + 6, y - 58, 42, 15); P.text('DO NOT', x + 15, y - 56, '#5a2a18'); P.text('PULL', x + 19, y - 50, '#5a2a18'); });   /* the plug of the falls */
    room(376, 26, 120, 72, '#4a3a7a', (x, y) => { for (const [q, k, c] of [[14, 30, '#8a6af0'], [30, 46, '#a88aff'], [46, 24, '#6ac8ff'], [66, 38, '#8af0e0'], [84, 52, '#b89aff'], [102, 28, '#6a9aff']]) { P.poly(OUT, [x + q - 7, y, x + q - 6, y - k * 0.7, x + q, y - k - 1, x + q + 7, y - k * 0.66, x + q + 8, y]); P.poly(c, [x + q - 6, y, x + q - 5, y - k * 0.7, x + q, y - k, x + q + 6, y - k * 0.66, x + q + 7, y]); P.poly(lit(c, 0.5), [x + q - 5, y - k * 0.7, x + q, y - k, x + q, y, x + q - 4, y]); P.glow(c, x + q, y - k * 0.5, 22, 0.4); } mole(P, x + 56, y, '#7a6a88'); });
    room(70, 146, 120, 62, '#7a5a3a', (x, y) => { P.R(OUT, x + 10, y - 9, 100, 3); P.R('#8a98a8', x + 10, y - 8, 100, 1); P.R(OUT, x + 26, y - 26, 34, 16); P.poly('#6a7a88', [x + 27, y - 25, x + 59, y - 25, x + 55, y - 11, x + 31, y - 11]); for (let q = 0; q < 5; q++) P.disc(['#6ac8ff', '#b89aff', '#8af0e0'][q % 3], x + 32 + q * 6, y - 27, 4); P.disc(OUT, x + 34, y - 8, 4); P.disc(OUT, x + 52, y - 8, 4); mole(P, x + 78, y - 9, '#8a7a90'); });
    room(236, 156, 190, 66, '#6a3f4a', (x, y) => { P.R(OUT, x + 20, y - 20, 90, 4); P.R('#a8744a', x + 21, y - 20, 88, 2); for (const q of [24, 102]) P.R(OUT, x + q, y - 16, 4, 16); for (const [q, c] of [[34, '#e8c04a'], [58, '#e8c04a'], [82, '#5aa8d0']]) { P.oval(OUT, x + q, y - 28, 8, 8); P.oval(c, x + q, y - 27, 7, 7); P.disc('#e8b48a', x + q + 1, y - 30, 3); P.R(OUT, x + q + 2, y - 31, 1, 1); } P.R('#fff6e0', x + 44, y - 24, 6, 4); P.R('#fff6e0', x + 68, y - 24, 6, 4); P.R(OUT, x + 130, y - 40, 40, 40); P.R('#8a5a3a', x + 131, y - 39, 38, 39); P.fadeV(x + 138, y - 26, 24, 26, ['#ff7a3a', '#ffd98a'], 4); P.glow('#ff9a4a', x + 150, y - 12, 44, 0.7); P.text('DRY AT LAST', x + 34, y - 54, '#ffe0a8'); });
    room(20, 262, 150, 62, '#2a5a6a', (x, y) => { P.fadeV(x, y - 24, 150, 24, ['#4ab8c0', '#1c6a80'], 4); tourBoat(P, x + 40, y - 16, 56, { band: '#c83a5a' }); for (let q = 0; q < 9; q++) P.R('#c8f4ec', x + 6 + q * 16, y - 22 + q % 3 * 5, 10, 1); });
    room(220, 268, 120, 62, '#3a6a5a', (x, y) => { for (let q = 0; q < 6; q++) fern(P, x + 12 + q * 20, y, 22 + q % 3 * 6, ['#4aa86a', '#6ac47a'][q % 2]); P.disc('#fff0b0', x + 60, y - 46, 4); P.glow('#fff0b0', x + 60, y - 46, 40, 0.6); });
    for (let i = 0; i < 30; i++) P.star(['#8af0e0', '#b89aff'][i % 2], r(w), 8 + r(h - 30), i % 5 ? 0 : 1);
  }
  const caveTile = (P, t, tx, ty, i) => {
    if (t === 2) return void K.brick(P, tx, ty, i, '#c8784a'); if (t === 7) return void K.shelf(P, tx, ty, i, '#a87a4e', '#d8a84a');
    const h = i.h, up = ty < 9, C = up ? '#35525c' : '#36505a', c = lit(C, (K.hash(tx >> 1, ty) % 7 - 3) * 0.02); P.R(c, 0, 0, 16, 16);
    /* big lumps of stone, each two blocks wide */
    { const a = (tx + ty) & 1, s = K.hash((tx + (ty & 1)) >> 1, ty) % 6; P.R(lit(c, 0.16 + s * 0.01), a ? 0 : 2, 1 + s % 2, a ? 13 : 14, 1); P.R(lit(c, -0.3), 0, 14 + s % 2, 16, 1); P.R(lit(c, -0.14), a ? 4 : 1, 11 + s % 3, 10, 2); if (!a) { P.R(lit(c, -0.34), 0, 2, 1, 13); P.R(lit(c, 0.12), 1, 3, 1, 9); } if (h % 3 === 0) { P.R(lit(c, 0.09), 3 + h % 7, 5, 6, 3); P.R(lit(c, 0.18), 3 + h % 7, 5, 4, 1); } if (h % 7 === 3) { P.R(lit(c, -0.3), 6, 4, 1, 4); P.R(lit(c, -0.3), 7, 8, 1, 3); } }
    if (h === 11 || h === 44) { for (let q = 0; q < 14; q++) { const a = q * 0.6, R = 5 - q * 0.33; P.R('#8ab4ac', 8 + Math.cos(a) * R, 8 + Math.sin(a) * R, 2, 1); } } else if (h === 23 || h === 61) { P.R('#8a6af0', 5, 7, 3, 6); P.R('#c8b0ff', 5, 7, 1, 5); P.R('#6ac8ff', 9, 9, 3, 4); P.R('#d8f4ff', 9, 9, 1, 3); }
    if (h % 9 === 4) P.R('rgba(170,240,232,.4)', h % 13, 0, 1, 11);
    if (i.l) { P.R(lit(c, 0.4), 0, 0, 1, 16); } if (i.r) P.R(lit(c, -0.45), 15, 0, 1, 16);
    if (i.d) { P.R(lit(c, -0.45), 0, 13, 16, 3); for (let q = 0; q < 16; q += 4) { const k = K.hash(tx * 4 + q / 4, ty) % 6; P.R(OUT, q, 16, 4, 1); if (k > 2) { P.R(OUT, q, 16, 4, k - 1); P.R(lit(c, -0.2), q + 1, 14, 2, k); P.R('#a8e8e0', q + 1, 13 + k, 1, 1); } } }
    if (i.u) { const U = '#7fa8a4'; P.R(U, 0, 0, 16, 5); P.R('#e4fff6', 0, 0, 16, 1); P.R(lit(U, 0.2), 0, 1, 16, 1); P.R(lit(U, -0.28), 0, 4, 16, 1); P.R(OUT, 0, 5, 16, 1); if (tx % 2 === 0) P.R(lit(U, -0.45), 0, 1, 1, 4); if (h % 3 === 0) { P.R('#bff4ea', 3 + h % 8, 2, 5, 1); } if (h % 4 === 1) { P.R('#4a9a6e', h % 10, 3, 6, 2); P.R('#7ac88e', h % 10, 3, 4, 1); P.R('#4a9a6e', h % 10 + 2, 5, 2, 3); } }
  };
  /* a window through the rock of the roof */
  const loop = (at, deco) => ({ at: at, deco: deco, m: [4, 4, 4, 6], paint(P, w, h) { P.glow('#8af0e4', w / 2, h / 2, w, 0.4); P.R(OUT, -2, -2, w + 4, h + 4); P.R('#5c8a8e', -1, -1, w + 2, h + 2); P.R('#c8f4ea', -1, -1, w + 2, 1); P.R('#c8f4ea', w - 1, 0, 2, h); P.R('#37585f', -1, 0, 3, h); falls(P, 3, w - 2, 3, h - 5, ['#5cb8bc', '#8ad8d2', '#d8fbf4', '#ffffff'], at[0]); soft(P, w / 2, h - 7, w * 0.42, 6, '#ffffff', 0.6); for (const x of [Math.round(w / 3), Math.round(w * 2 / 3)]) { P.R(OUT, x - 1, 1, 4, h - 6); P.R('#c89a3c', x, 1, 2, h - 6); P.R('#ffe9a8', x, 1, 1, h - 6); } P.R(OUT, -4, h - 6, w + 8, 8); P.R('#6f9ea0', -3, h - 5, w + 6, 5); P.R('#e0fff6', -3, h - 5, w + 6, 1); }, live(P, t, B) { const w = (at[2] - at[0] + 1) * 16, h = (at[3] - at[1] + 1) * 16; if (!B.lite) for (let i = 0; i < 9; i++) { const y = mod(t * 3 + i * 23, h - 16); P.R('#ffffff', 5 + (i * 13) % (w - 10), 3 + y, 1, 8); } } });
  /* the store in the rock */
  const rockStore = (at, s) => ({ at: at, m: [4, 6, 4, 0], paint(P, w, h) {
    P.poly(OUT, [-3, h, -2, 6, 3, -1, w - 2, -1, w + 2, 5, w + 3, h]); rock(P, 0, 2, w, h - 2, '#3c5c66', at[0], 26); P.R('#7fa8a4', 1, 0, w - 2, 4); P.R('#e4fff6', 1, 0, w - 2, 1); P.R(OUT, 0, 5, w, 1); P.R('#8fc0ba', -1, 6, 1, h - 8); P.R('rgba(10,20,34,.4)', w - 4, 6, 4, h - 6);
    P.R(OUT, 8, 9, 46, 15); P.R('#a87a4a', 9, 10, 44, 13); P.R('#e0b47a', 9, 10, 44, 1); P.big(s, 9 + Math.round((44 - s.length * 6) / 2) + 1, 13, '#4a2a18'); P.R(OUT, 62, 9, 9, 13); P.R('#ffd98a', 64, 11, 5, 9); P.R('#fff8dc', 66, 12, 1, 6); P.glow('#ffb04a', 66, 15, 30, 0.8); fern(P, 10, 0, 7, '#5aae74'); fern(P, 74, 0, 6, '#4a9a6a'); closet(P, 16, 64, h, '#1a2a34', '#a86a3a'); P.R('#8a6a48', 14, h - 18, 52, 2);
  } });
  LOOKS['10-3'] = {
    ground: '#2b434c', top: '#7fa8a4', brick: '#c8784a', sky: [[0, '#0f2028'], [1, '#8ad8d2']], air: ['bubble', '#c8f8f0', '#ffffff'], pit: { c: ['#14505e', '#2f98a0', '#8ae4da', '#ffffff'], slow: 2, y: 8 }, spring: ['#e0a83c', '#fff6e0', '#3a7a88'], skins: false,
    layers: [{ p: 0.12, w: 700, y: -262, h: 456, paint: waterWall, live: waterWallLive }, { p: 0.36, w: 1020, y: -300, h: 494, over: '#0f2028', paint: caveWall }, { p: 0.54, w: 1020, y: 100, h: 94, paint: caveNear }],
    shafts: [{ p: 0.36, w: 1020, list: [[60, 40, 192, 90, -60, '#8af4e6', 0.16], [460, 44, 192, 50, -56, '#8af4e6', 0.15], [560, 34, 192, 64, -60, '#8af4e6', 0.17], [666, 44, 192, 50, -56, '#8af4e6', 0.15], [870, 40, 192, 84, -60, '#8af4e6', 0.16]] }],
    tile: caveTile, caps: ['#7fa8a4', '#e4fff6', '#16262e', 5], under: { w: 520, paint: caveUnder },
    dress: [loop([26, 1, 28, 4]), loop([40, 1, 42, 4]), loop([116, 1, 118, 3]), loop([130, 1, 132, 3]), loop([198, 1, 200, 4]), loop([210, 1, 212, 4]), loop([250, 1, 252, 4]), loop([62, 2, 64, 6], true), loop([156, 2, 158, 6], true), rockStore([52, 9, 56, 11], 'TOWELS'), rockStore([150, 9, 154, 11], 'SOCKS')]
  };

  return LOOKS;
};
