/* PAST MOM'S BEDTIME, level 5, Edmonton as a pop-up picture book: the hills of "once upon a time", the castle with a sleepy dragon behind it, their own street in the snow.
   Everything is cut paper: a torn white edge, a soft shadow, folds, tabs and strings (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny5 = function (K, G) {
  'use strict';
  const { mix, lit, fade, rnd, hash, mod } = K, N = window.KV_NYE.kit(K), PI = Math.PI, PAD = 7, INK = '#3a2a58';

  /* ============ scissors and paper ============ */
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
  /* a small brush for one piece of paper. on(f): what f paints stays on the paper that is there */
  const pen = (g) => {
    const q = {
      g: g,
      R(c, x, y, w, h) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w > 0 && h > 0) { g.fillStyle = c; g.fillRect(x, y, w, h); } },
      poly(c, a) {
        let y0 = 1e9, y1 = -1e9; const n = a.length; for (let i = 1; i < n; i += 2) { y0 = Math.min(y0, a[i]); y1 = Math.max(y1, a[i]); }
        for (let y = Math.floor(y0); y < y1; y++) { const m = y + 0.5, xs = []; for (let i = 0; i < n; i += 2) { const x0 = a[i], b0 = a[i + 1], x1 = a[(i + 2) % n], b1 = a[(i + 3) % n]; if ((b0 <= m) !== (b1 <= m)) xs.push(x0 + (m - b0) / (b1 - b0) * (x1 - x0)); } xs.sort((p, s) => p - s); for (let i = 0; i + 1 < xs.length; i += 2) q.R(c, Math.round(xs[i]), y, Math.round(xs[i + 1]) - Math.round(xs[i]), 1); }
      },
      oval(c, x, y, rx, ry) { for (let k = Math.ceil(-ry); k <= ry; k++) { const s = 1 - k * k / (ry * ry || 1); if (s < 0) continue; const h = Math.round(rx * Math.sqrt(s)); if (h > 0) q.R(c, x - h, y + k, h * 2, 1); } },
      disc(c, x, y, r) { q.oval(c, x, y, r, r); },
      ln(c, x0, y0, x1, y1, w) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); w = w || 1; for (let i = 0; i <= n; i++) q.R(c, x0 + (x1 - x0) * i / n - (w > 1 ? w / 2 : 0), y0 + (y1 - y0) * i / n - (w > 1 ? w / 2 : 0), w, w); },
      on(f) { g.globalCompositeOperation = 'source-atop'; f(); g.globalCompositeOperation = 'source-over'; }
    };
    return q;
  };
  /* the grain of the paper, and where a torn edge has lost a bit */
  const GRAIN = (() => { const [c, g] = sheet(64, 64), r = rnd(5); for (let i = 0; i < 620; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,250,235,.10)' : 'rgba(40,20,70,.07)'; g.fillRect(Math.floor(r(64)), Math.floor(r(64)), r() > 0.8 ? 3 : 1, 1); } return c; })();
  const TORN = (() => { const [c, g] = sheet(60, 60), r = rnd(9); for (let y = 0; y < 60; y += 3) for (let x = 0; x < 60; x += 3) if (r() > 0.42) { g.fillStyle = '#fff'; g.fillRect(x, y, 3, 3); } return c; })();
  /* one piece of cut paper, w x h with room for its shadow. o: { edge: colour of the torn edge, s: how far its shadow falls (0: none), k: how dark, thin: a fine edge } */
  const POOL = {}, slot = (i, w, h) => {   /* the same few sheets for every cut, by size: new ones are slow, and so are too big ones */
    const a = w <= 64 && h <= 64 ? 64 : w <= 144 && h <= 144 ? 144 : 0, k = i + '-' + a; let q = POOL[k]; if (!q || q[0].width < w || q[0].height < h) q = POOL[k] = sheet(a || Math.max(w, q ? q[0].width : 0), a || Math.max(h, q ? q[0].height : 0)); const g = q[1]; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); return q;
  };
  const work = (w, h, fn, o, z, zg) => {
    const W = Math.ceil(w) + PAD * 2, H = Math.ceil(h) + PAD * 2, [a, ag] = slot(0, W, H); ag.save(); ag.beginPath(); ag.rect(0, 0, W, H); ag.clip(); ag.translate(PAD, PAD); fn(pen(ag)); ag.setTransform(1, 0, 0, 1, 0, 0); ag.globalCompositeOperation = 'source-atop'; ag.fillStyle = ag.createPattern(GRAIN, 'repeat'); ag.fillRect(0, 0, W, H); ag.restore();
    const lay = (g, c, x, y) => g.drawImage(c, 0, 0, W, H, x, y, W, H), tint = (i, c) => { const [t, tg] = slot(i, W, H); lay(tg, a, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = c; tg.fillRect(0, 0, W, H); return t; }, s = o.s == null ? 4 : o.s, e = o.edge || '#fff8ec';
    if (s) { const d = tint(1, '#150a34'); for (const [q, v] of [[s + 1, 0.10], [s, 0.13], [s - 1, 0.15]]) { zg.globalAlpha = v * (o.k || 1); lay(zg, d, q, q + 1); } zg.globalAlpha = 1; }
    const hi = tint(1, e), lo = tint(2, mix(e, '#7a6aa8', 0.38));
    if (!o.thin) { const [r, rg] = slot(3, W, H); for (const [x, y] of [[-2, 0], [0, -2], [-1, -2], [-2, -1], [2, 0], [0, 2], [2, 1], [1, 2]]) lay(rg, x > 0 || y > 1 ? lo : hi, x, y); rg.globalCompositeOperation = 'destination-in'; rg.fillStyle = rg.createPattern(TORN, 'repeat'); rg.fillRect(0, 0, W, H); lay(zg, r, 0, 0); }
    lay(zg, lo, 1, 1); lay(zg, lo, 0, 1); lay(zg, lo, 1, 0); lay(zg, hi, -1, 1); lay(zg, hi, 1, -1); lay(zg, hi, -1, 0); lay(zg, hi, 0, -1); lay(zg, hi, -1, -1); lay(zg, a, 0, 0); return z;
  };
  const make = (w, h, fn, o) => { const [z, g] = sheet(w + PAD * 2, h + PAD * 2); return work(w, h, fn, o || {}, z, g); };
  /* cuts it and puts it down, round the corner of the strip too */
  const cut = (P, x, y, w, h, fn, o) => { const W = Math.ceil(w) + PAD * 2, H = Math.ceil(h) + PAD * 2, [z, g] = slot(4, W, H); work(w, h, fn, o || {}, z, g); x = Math.round(x) - PAD; y = Math.round(y) - PAD; for (const d of P.w > 1e8 ? [0] : [0, P.w, -P.w]) if (!d || (x + d < P.w && x + d + W > 0)) P.g.drawImage(z, 0, 0, W, H, x + d, y, W, H); };
  /* puts down a piece that was made before */
  const put = (P, c, x, y) => { x = Math.round(x) - PAD; y = Math.round(y) - PAD; for (const d of [0, P.w, -P.w]) if (!d || (x + d < P.w && x + d + c.width > 0)) P.g.drawImage(c, x + d, y); };
  /* a piece that is made once and then moves */
  const kept = {}, keep = (k, f) => kept[k] || (kept[k] = f());
  const flat = (g) => ({ g: g, w: 1e9 });
  /* printed paper: dots, stripes, checks, lines of writing, little hearts */
  const print = (q, kind, c, x, y, w, h, z) => q.on(() => {
    z = z || 10; if (kind === 'dot') for (let b = 0, i = 0; b < h; b += z * 0.8, i++) for (let a = (i % 2) * z / 2; a < w; a += z) q.R(c, x + a, y + b, 2, 2);
    if (kind === 'line') for (let a = 0; a < w; a += z) q.R(c, x + a, y, 2, h);
    if (kind === 'slant') for (let a = -h; a < w; a += z) for (let b = 0; b < h; b += 1) q.R(c, x + a + b, y + b, 2, 1);
    if (kind === 'word') { const r = rnd(Math.round(x + y) + 7); for (let b = 0; b < h; b += z) for (let a = r(6); a < w;) { const l = 4 + r(12); q.R(c, x + a, y + b, l, 1); a += l + 3; } }
    if (kind === 'v') for (let b = 0, i = 0; b < h; b += z, i++) for (let a = (i % 2) * z / 2; a < w; a += z) { q.R(c, x + a, y + b, 1, 2); q.R(c, x + a + 1, y + b + 1, 1, 2); q.R(c, x + a + 2, y + b, 1, 2); }
    if (kind === 'tile') for (let b = 0, i = 0; b < h; b += z * 0.6, i++) for (let a = (i % 2) * z / 2; a < w; a += z) { q.R(c, x + a, y + b, z * 0.6, 1); }
  });
  /* a fold from (x, y) down h: lit on its left, in the shade on its right for w */
  const fold = (q, x, y, h, w, k) => q.on(() => { k = k || 1; q.R('rgba(30,12,70,' + 0.17 * k + ')', x, y, w, h); q.R('rgba(30,12,70,' + 0.16 * k + ')', x, y, 2, h); q.R('rgba(255,250,230,' + 0.34 * k + ')', x - 1, y, 1, h); });
  /* a string from the top of the page */
  const string = (P, x, y, c) => { P.R(c || 'rgba(255,250,235,.55)', x, -400, 1, y + 400); };
  const bow = (P, x, y, c) => { P.poly(c, [x - 5, y - 3, x, y, x - 5, y + 3]); P.poly(c, [x + 6, y - 3, x + 1, y, x + 6, y + 3]); P.R(lit(c, 0.4), x, y - 1, 1, 2); };

  /* ============ things to cut out. x: the middle, y: the foot ============ */
  const hill = (P, w, y, h, waves, c, fn, o) => {   /* a sheet as wide as the page that joins up with itself */
    const top = (x) => waves.reduce((a, [k, n, s]) => a - Math.sin(x / w * PI * 2 * n + s) * k, 0), up = waves.reduce((a, q) => a + q[0], 0) + 4;
    const z = make(w + 40, h + up, (q) => { for (let x = -PAD; x < w + 48; x++) q.R(c, x, up + top(x - 20), 1, h * 2 + 40); if (fn) fn(q, (x) => up + top(x), up); }, o);
    const Y = Math.round(y - up) - PAD; P.g.drawImage(z, PAD + 20, 0, w, z.height - PAD, 0, Y, w, z.height - PAD); return (x) => y + top(x);
  };
  const cloud = (s, c, k) => make(s * 2, s * 1.1, (q) => { for (const [a, b, r] of [[0.32, 0.72, 0.3], [0.74, 0.5, 0.42], [1.2, 0.44, 0.44], [1.62, 0.7, 0.32]]) q.disc(c, a * s, b * s, r * s); q.R(c, s * 0.3, s * 0.6, s * 1.36, s * 0.42); q.on(() => { q.R(fade('#6a6ac0', 0.16), 0, s * 0.82, s * 2, s * 0.3); for (const [a, b, r] of [[0.66, 0.42, 0.24], [1.12, 0.36, 0.26]]) { q.disc(fade('#ffffff', 0.4), a * s, b * s, r * s); } }); if (k) print(q, k, fade('#7a8ad0', 0.3), 0, 0, s * 2, s * 1.1, 7); });
  const fir = (P, x, y, h, c, kind, o) => {   /* a tree of paper: 'fold' one card with a crease, 'steps' three skirts, 'pleat' a fan, 'ball' a round crown */
    const w = Math.round(h * (kind === 'ball' ? 0.62 : 0.5)); cut(P, x - w / 2, y - h, w, h, (q) => {
      q.R('#8a5a48', w / 2 - 2, h - 12, 5, 12); q.on(() => q.R('#5a3444', w / 2 + 1, h - 12, 2, 12));
    }, o); const m = h - (kind === 'ball' ? 10 : 7);
    if (kind === 'ball') cut(P, x - w / 2, y - h, w, m, (q) => { q.oval(c, w / 2, m / 2, w / 2, m / 2); q.on(() => { q.oval(lit(c, 0.12), w / 2 - 2, m / 2 - 2, w * 0.36, m * 0.36); q.oval(lit(c, 0.24), w / 2 - 3, m / 2 - 4, w * 0.2, m * 0.2); }); fold(q, w / 2, 0, m, w / 2); }, o);
    else if (kind === 'steps') for (let i = 2; i >= 0; i--) { const t = m * i * 0.27, b = m * (0.46 + i * 0.27), s = w * (0.5 + i * 0.25); cut(P, x - s / 2, y - h + t, s, b - t, (q) => { q.poly(lit(c, 0.1 - i * 0.05), [0, b - t, s / 2, 0, s, b - t]); fold(q, s / 2, 0, m, s / 2); if (i === 1) print(q, 'dot', fade('#ffffff', 0.25), 0, 4, s, b, 8); }, Object.assign({ s: 3 }, o)); }
    else cut(P, x - w / 2, y - h, w, m, (q) => { q.poly(c, [0, m, w / 2, 0, w, m]); if (kind === 'pleat') q.on(() => { for (let i = 0; i < 8; i++) q.poly(i % 2 ? 'rgba(30,12,70,.18)' : 'rgba(255,250,230,.12)', [w / 2, 0, w * i / 8, m + 1, w * (i + 1) / 8, m + 1]); }); else fold(q, w / 2, 0, m, w / 2); }, o);
  };
  const starCard = (r, c) => make(r * 2 + 1, r * 2 + 1, (q) => { const a = []; for (let i = 0; i < 10; i++) { const k = i % 2 ? r * 0.46 : r, u = i * PI / 5 - PI / 2; a.push(r + 0.5 + Math.cos(u) * k, r + 0.5 + Math.sin(u) * k); } q.poly(c, a); fold(q, r + 1, 0, r * 2, r, 0.7); }, { s: 2, thin: true });
  /* a sheet of words: a sign cut out of card, on a stick, or hanging */
  const card = (P, x, y, s, c, ink, o) => { o = o || {}; const w = s.length * 4 + 9; if (o.post) cut(P, x + w / 2 - 2, y + 10, 4, o.post, (q) => { q.R('#a87a5a', 0, 0, 4, o.post); }, { s: 2, thin: true }); cut(P, x, y, w, 13, (q) => { q.R(c, 0, 0, w, 13); q.on(() => q.R('rgba(60,30,80,.12)', 0, 10, w, 3)); }, { s: 3 }); P.text(s, x + 5, y + 4, ink || INK); return w; };
  /* a tab to pull: a strip of card in a slit, with an arrow */
  const tab = (P, x, y, c, s) => { const w = s.length * 4 + 22; P.R('rgba(20,8,48,.5)', x - 5, y - 2, 3, 15); cut(P, x - 3, y, w, 11, (q) => { q.R(c, 0, 0, w - 4, 11); q.R(c, w - 4, 2, 4, 7); q.on(() => q.R('rgba(255,255,255,.22)', 0, 0, w, 2)); }, { s: 3 }); P.text(s, x + 4, y + 3, '#fff6e6'); const a = x + w - 13; P.R('#fff6e6', a, y + 5, 5, 1); P.R('#fff6e6', a + 3, y + 4, 1, 3); P.R('#fff6e6', a + 2, y + 3, 1, 5); };
  /* the page itself behind everything: a printed sky, with more on strings high up for a tall screen */
  const page = (stops, n, seed) => (P, w, h) => { N.sky({ stops: stops, n: n, low: 90, seed: seed })(P, w, h); const g = P.g; g.globalAlpha = 0.45; g.fillStyle = g.createPattern(GRAIN, 'repeat'); g.fillRect(0, -400, w, 592); g.globalAlpha = 1; const r = rnd(seed); for (let i = 0; i < 9; i++) { const x = (i + 0.2 + r(0.6)) * w / 9, y = -330 + ((i * 4) % 9) * 32 + r(14), k = 4 + Math.floor(r(4)); P.R('rgba(255,250,235,.3)', x, -400, 1, y + 400); if (i % 3 === 1) put(P, cloud(18 + k, '#d8e0fa', 0), x - 20, y); else put(P, starCard(k, '#ffe08a'), x - k, y - k); } };
  /* the folds of the book, far away */
  const folds = (P, w) => { for (const x of [w * 0.5]) { for (let i = 0; i < 12; i++) P.R('rgba(40,16,80,' + (0.13 * (1 - i / 12)).toFixed(3) + ')', x + i * 2, -400, 2, 592); P.R('rgba(255,250,235,.28)', x - 2, -400, 2, 592); } };
  /* the foot of the page: a fringe of cut grass, or snow */
  const fringe = (P, w, y, c, h, seed, o) => { const r = rnd(seed); const T = []; for (let x = 0; x < w; x += 4) T.push(r(h)); const z = make(w + 40, 40, (q) => { for (let x = -8; x < w + 48; x++) { const k = mod(x - 20, w) / 4, i = Math.floor(k), t = T[i % T.length] * (1 - Math.abs(k - i - 0.5) * 1.6); q.R(c, x, h + 2 - Math.max(0, t), 1, 60); } if (o && o.fn) o.fn(q); }, o); P.g.drawImage(z, PAD + 20, 0, w, 40 + PAD, 0, y - h - 2 - PAD, w, 40 + PAD); };

  /* ============ 1: once upon a time ============ */
  const sky1 = (P, w) => {
    folds(P, w);
    for (const [x, y, r] of [[60, 64, 5], [148, 30, 4], [262, 92, 4], [330, 44, 6], [466, 76, 5], [560, 28, 4], [648, 60, 5]]) { string(P, x, y - r); put(P, starCard(r, '#ffe08a'), x - r, y - r); }
    /* the moon, cut out of one round and one hole */
    const X = 404, Y = 62; string(P, X, Y - 24); cut(P, X - 26, Y - 26, 52, 52, (q) => { q.disc('#ffe9a8', 26, 26, 25); q.g.globalCompositeOperation = 'destination-out'; q.disc('#000', 38, 20, 21); q.g.globalCompositeOperation = 'source-over'; print(q, 'dot', fade('#e8a85a', 0.4), 0, 0, 52, 52, 7); q.on(() => { q.R(INK, 9, 26, 5, 1); q.R(INK, 8, 25, 1, 1); q.R(INK, 14, 25, 1, 1); q.R(INK, 14, 35, 4, 1); q.R(INK, 18, 34, 1, 1); q.disc('rgba(240,110,120,.45)', 9, 31, 3); }); }); P.glow('#ffe0a0', X, Y, 70, 0.3); bow(P, X, Y - 27, '#e8708a');
  };
  const cloudsLive = (list) => (P, x, t, W) => { for (const [i, a, y, s, c, k] of list) { const X = x + a, Y = Math.round(y + (G.reduced ? 0 : Math.sin(t / 70 + i * 2) * 2.4)); if (X > W || X < -s * 2 - 8) continue; P.R('rgba(255,250,235,.5)', X + s * 0.55, -400, 1, Y + 400 + s * 0.3); P.R('rgba(255,250,235,.5)', X + s * 1.4, -400, 1, Y + 400 + s * 0.3); P.g.drawImage(keep('c' + s + c + k, () => cloud(s, c, k)), X - PAD, Y - PAD); } };
  const mounts = (P, w) => {
    const m = (x, y, a, h, c, k) => cut(P, x - a / 2, y - h, a, h, (q) => { q.poly(c, [0, h, a * 0.5, 0, a, h]); if (k) print(q, k, fade('#ffffff', 0.17), 0, 0, a, h, 11); fold(q, a * 0.5, 0, h, a, 1.3); q.on(() => { q.poly('#f6f0ff', [a * 0.36, h * 0.28, a * 0.5, 0, a * 0.64, h * 0.28, a * 0.57, h * 0.22, a * 0.52, h * 0.32, a * 0.45, h * 0.23]); q.poly('rgba(80,60,150,.26)', [a * 0.5, 0, a * 0.64, h * 0.28, a * 0.57, h * 0.22, a * 0.52, h * 0.32, a * 0.5, h * 0.28]); }); });
    m(90, 176, 190, 100, '#8274c8', 'slant'); m(360, 176, 210, 116, '#7a6cc4', 'dot'); m(560, 176, 180, 92, '#8c80d2', 'slant'); m(220, 180, 170, 78, '#9c94de', 0); m(464, 180, 150, 70, '#a8a0e4', 'dot'); m(690, 180, 170, 76, '#9c94de', 0);
    hill(P, w, 160, 36, [[6, 2, 1], [4, 3, 3]], '#7fb4c4', (q) => print(q, 'word', fade('#ffffff', 0.22), 0, 6, w + 40, 40, 6));
  };
  const hills1 = (P, w) => {
    /* a rainbow of seven strips, stuck in behind the hill */
    { const C = ['#e8788a', '#f0a070', '#f2cf7c', '#8cc8a0', '#7ab0e0', '#9a8ad8']; for (let i = 0; i < 6; i++) { const r = 84 - i * 8; cut(P, 536 - r, 172 - r, r * 2, r, (q) => { q.disc(C[i], r, r, r); if (i === 5) { q.g.globalCompositeOperation = 'destination-out'; q.disc('#000', r, r, r - 8); q.g.globalCompositeOperation = 'source-over'; } }, { s: 2, thin: i < 5 }); if (i < 5) continue; } P.g.save(); P.g.globalCompositeOperation = 'destination-out'; P.disc('#000', 536, 172, 35); P.g.restore(); }
    hill(P, w, 150, 44, [[13, 2, 0.6], [6, 5, 2]], '#5fa88c', (q) => { print(q, 'dot', fade('#ffffff', 0.2), 0, 0, w + 40, 80, 12); });
    /* the windmill (its sails turn: see millLive) */
    cut(P, 92, 88, 40, 68, (q) => { q.poly('#f0dcc0', [7, 68, 12, 14, 28, 14, 33, 68]); q.poly('#d8697c', [8, 15, 20, 0, 32, 15]); fold(q, 20, 0, 68, 20); q.on(() => { q.R('#8a5a78', 16, 52, 8, 16); q.R('#ffd98a', 17, 28, 6, 7); q.R('#8a5a78', 20, 28, 1, 7); q.R('#c8a890', 11, 44, 18, 1); q.R('#c8a890', 12, 22, 16, 1); }); });
    /* a village of folded cards */
    const house = (x, y, w0, h, c, r) => cut(P, x, y - h - 14, w0, h + 14, (q) => { q.R(c, 3, 14, w0 - 6, h); q.poly(r, [0, 15, w0 / 2, 0, w0, 15]); q.R(r, w0 - 10, 2, 4, 9); fold(q, w0 / 2, 0, h + 14, w0 / 2, 0.8); q.on(() => { q.R('#ffdf96', 6, 19, 5, 6); q.R('#ffdf96', w0 - 11, 19, 5, 6); q.R('#7a4a68', w0 / 2 - 2, h + 5, 5, 9); q.R(lit(r, 0.3), 3, 13, w0 - 6, 1); }); });
    for (const [x, y, a, h, c, r] of [[470, 158, 26, 18, '#f0dcc0', '#d8697c'], [500, 162, 30, 24, '#e8b8a0', '#6a78c0'], [536, 158, 24, 17, '#f4e6d0', '#d8925a'], [562, 163, 28, 20, '#dcc8e0', '#4f8f9a']]) house(x, y, a, h, c, r);
    hill(P, w, 172, 24, [[8, 3, 2.4], [4, 7, 0]], '#3f8a7c', (q, top) => { print(q, 'v', fade('#c8ffe0', 0.2), 0, 0, w + 40, 60, 12); q.on(() => { for (let x = 380; x < 640; x++) { const y = top(x) + 6 + Math.sin(x / 26) * 5; q.R('#e8d4a8', x, y, 1, 4); q.R('#b89a78', x, y + 4, 1, 1); } }); });
    for (const [x, y, h, c, k] of [[40, 170, 44, '#4a9a80', 'steps'], [170, 176, 38, '#6ab890', 'ball'], [392, 172, 46, '#4a9a80', 'fold'], [424, 176, 34, '#74b88a', 'ball'], [628, 172, 40, '#4a9a80', 'pleat'], [810, 172, 50, '#4a9a80', 'steps'], [850, 176, 36, '#6ab890', 'ball'], [950, 172, 44, '#5aa88a', 'pleat']]) fir(P, x, y, h, c, k);
    /* the first words of every story, on a ribbon that hangs from the top of the page */
    const X = 176, Y = 46, W0 = 228; string(P, X + 26, Y); string(P, X + W0 - 26, Y);
    for (const [a, d] of [[X - 22, 1], [X + W0 - 14, -1]]) cut(P, a, Y + 8, 36, 24, (q) => { q.poly('#b84a68', d > 0 ? [0, 0, 36, 0, 36, 24, 0, 24, 9, 12] : [0, 0, 36, 0, 27, 12, 36, 24, 0, 24]); }, { s: 3 });
    cut(P, X, Y, W0, 26, (q) => { q.R('#f8ead0', 0, 0, W0, 26); print(q, 'dot', fade('#e8a85a', 0.25), 0, 0, W0, 26, 9); q.on(() => { q.R('#d8697c', 0, 2, W0, 1); q.R('#d8697c', 0, 23, W0, 1); }); }, { s: 4 }); P.big('ONCE UPON A TIME', X + 20, Y + 6, fade('#d8697c', 0.35), 2); P.big('ONCE UPON A TIME', X + 19, Y + 5, '#4a3470', 2); bow(P, X + 26, Y - 1, '#e8708a'); bow(P, X + W0 - 26, Y - 1, '#e8708a');
  };
  const millLive = (P, x, t, W) => {
    for (const a of [202, 378]) P.R('rgba(255,250,235,.55)', x + a, -400, 1, 400);   /* (the ribbon's strings go on up) */
    const X = x + 112, Y = 104; if (X > -40 && X < W + 40) { const a = (G.reduced ? 20 : t) / 90; for (let i = 0; i < 4; i++) { const u = a + i * PI / 2, c = Math.cos(u), s = Math.sin(u); P.poly('#fff8ec', [X + c * 3 - s * 1, Y + s * 3 + c * 1, X + c * 31 - s * 1, Y + s * 31 + c * 1, X + c * 31 + s * 9, Y + s * 31 - c * 9, X + c * 8 + s * 7, Y + s * 8 - c * 7]); P.poly(i % 2 ? '#e8a07a' : '#d8697c', [X + c * 5, Y + s * 5, X + c * 29, Y + s * 29, X + c * 29 + s * 7, Y + s * 29 - c * 7, X + c * 9 + s * 5, Y + s * 9 - c * 5]); } P.disc('#5a3a68', X, Y, 3); P.R('#ffe0a0', X - 1, Y - 1, 1, 1); }
  };
  const near1 = (P, w) => {
    hill(P, w, 170, 28, [[5, 3, 0], [3, 8, 1]], '#2f6a6e', (q) => print(q, 'v', fade('#a8f0d8', 0.12), 0, 0, w + 40, 60, 14));
    for (const [x, y, h, c, k] of [[34, 180, 66, '#2f7468', 'pleat'], [84, 184, 44, '#3f8070', 'ball'], [300, 182, 74, '#2f7468', 'steps'], [352, 184, 46, '#3a7a6c', 'fold'], [520, 184, 52, '#3f8070', 'ball'], [566, 182, 70, '#2c6c66', 'pleat'], [780, 182, 62, '#2f7468', 'fold'], [826, 184, 78, '#2c6c66', 'steps']]) fir(P, x, y, h, lit(c, -0.06), k, { edge: '#cfd4dc', k: 1.2 });
    card(P, 150, 148, 'TURN THE PAGE', '#d8c8b0', '#4a3470', { post: 26 }); card(P, 418, 144, 'NO YAWNING YET', '#d8c8b0', '#8a3a58', { post: 30 }); tab(P, 640, 164, '#a84a62', 'PULL FOR SHEEP');
    /* the edges of toadstools and tulips, stuck in the grass */
    for (const [x, c] of [[120, '#c0566c'], [262, '#b88a4a'], [480, '#c0566c'], [720, '#7a6ab0'], [880, '#c0566c']]) { cut(P, x - 8, 168, 16, 18, (q) => { q.R('#d8ccc0', 6, 6, 4, 12); q.oval(c, 8, 6, 8, 6); q.R('#d8ccc0', 6, 9, 4, 9); q.on(() => { q.R('#e8dcd0', 3, 3, 2, 2); q.R('#e8dcd0', 9, 2, 2, 2); q.R('#e8dcd0', 12, 6, 2, 1); }); }, { s: 2, thin: true, edge: '#cfd4dc' }); }
    fringe(P, w, 184, '#27585e', 7, 3, { edge: '#a8c4c4', fn: (q) => print(q, 'word', fade('#a8f0d8', 0.12), 0, 12, w + 40, 30, 5) });
  };

  /* ============ 2: the castle, and somebody behind it ============ */
  const sun2 = (P, w) => {
    folds(P, w); const X = 470, Y = 150;   /* a sun of paper rings, half gone to bed */
    for (let i = 0; i < 24; i++) { const a = i * PI / 12, b = a + PI / 24; P.poly('rgba(255,226,160,.13)', [X, Y, X + Math.cos(a) * 190, Y + Math.sin(a) * 190, X + Math.cos(b) * 190, Y + Math.sin(b) * 190]); }
    for (const [r, c] of [[74, '#e8806e'], [58, '#f09a72'], [42, '#f8b87c'], [27, '#ffd894']]) cut(P, X - r, Y - r, r * 2, r * 2, (q) => { q.disc(c, r, r, r); if (r === 58) print(q, 'dot', fade('#ffffff', 0.25), 0, 0, r * 2, r * 2, 9); }, { s: 3, thin: r < 50 }); P.glow('#ffb070', X, Y, 130, 0.35);
    P.R(INK, X - 11, Y - 14, 7, 1); P.R(INK, X - 12, Y - 15, 1, 1); P.R(INK, X - 4, Y - 15, 1, 1); P.R(INK, X + 5, Y - 14, 7, 1); P.R(INK, X + 4, Y - 15, 1, 1); P.R(INK, X + 12, Y - 15, 1, 1); P.R(INK, X - 2, Y - 7, 5, 1); P.R(INK, X - 3, Y - 8, 1, 1); P.R(INK, X + 3, Y - 8, 1, 1);
    for (const [x, y, r] of [[90, 40, 5], [206, 66, 4], [300, 30, 5], [600, 46, 4], [668, 74, 5]]) { string(P, x, y - r); put(P, starCard(r, '#ffe9b0'), x - r, y - r); }
    hill(P, w, 146, 48, [[16, 2, 2], [7, 5, 0.4]], '#a8628a', (q) => print(q, 'slant', fade('#ffd0c0', 0.12), 0, 0, w + 40, 90, 12)); hill(P, w, 160, 34, [[9, 3, 0], [4, 7, 1]], '#8f5484', (q) => print(q, 'dot', fade('#ffd0c0', 0.14), 0, 0, w + 40, 60, 10));
    for (let i = 0; i < 15; i++) fir(P, 20 + i * 48 + hash(i, 2) % 16, 172 + hash(i, 4) % 6, 26 + hash(i, 3) % 16, ['#7a4a86', '#8a4a78', '#6a4a8c'][i % 3], ['fold', 'pleat', 'ball'][hash(i, 7) % 3], { s: 2, thin: true, edge: '#e8c8d8' });
  };
  /* the dragon, green card, in pieces: tail, back, wing, neck (the head is a piece of its own: it lies on the wall) */
  const DG = '#4f9c78', DD = '#3a7f6c', DL = '#a8d49a', DS = '#ecc478';
  const thick = (q, c, pts, r0, r1) => { for (let i = 0; i <= 90; i++) { const f = i / 90, n = pts.length - 1, k = Math.min(n - 1, Math.floor(f * n)), u = f * n - k, p = (j) => pts[Math.max(0, Math.min(n, j))], cr = (a, b, d, e) => 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u); q.disc(c, cr(p(k - 1)[0], p(k)[0], p(k + 1)[0], p(k + 2)[0]), cr(p(k - 1)[1], p(k)[1], p(k + 1)[1], p(k + 2)[1]), r0 + (r1 - r0) * f); } };
  const dragon = () => {
    const [c, g] = sheet(480, 210), T = flat(g); const at = (x, y, w, h, fn, o) => cut(T, x + PAD, y + PAD, w, h, fn, o);
    const spine = (pts) => { for (const [x, y, a, s] of pts) at(x - 9, y - 9, 18, 18, (q) => { q.poly(DS, [9 + Math.cos(a) * s, 9 + Math.sin(a) * s, 9 + Math.cos(a + 2) * 6, 9 + Math.sin(a + 2) * 6, 9 + Math.cos(a - 2) * 6, 9 + Math.sin(a - 2) * 6]); }, { s: 2, thin: true }); };
    /* the tail comes round the castle's far side and curls up */
    spine([[372, 122, -0.9, 10], [396, 140, -0.8, 9], [420, 150, -1.1, 8], [440, 142, -2.2, 8]]);
    at(330, 60, 130, 130, (q) => { thick(q, DG, [[10, 60], [50, 84], [92, 100], [114, 84], [104, 60], [88, 66]], 24, 4); print(q, 'v', fade('#d8ffd0', 0.22), 0, 0, 130, 130, 9); }); at(392, 108, 30, 32, (q) => { q.poly(DS, [0, 14, 24, 1, 19, 15, 27, 30]); }, { s: 2 });
    /* the back, as round as a hill */
    spine([[226, 66, -1.9, 12], [250, 50, -1.8, 12], [276, 42, -1.6, 13], [306, 42, -1.5, 13], [334, 52, -1.2, 13], [358, 70, -1, 12]]);
    at(196, 48, 190, 150, (q) => { q.oval(DG, 95, 92, 93, 90); print(q, 'v', fade('#d8ffd0', 0.2), 0, 0, 224, 150, 11); q.on(() => { q.oval('rgba(255,250,220,.10)', 90, 60, 80, 50); }); });
    /* a folded wing: a fan of pleats */
    at(252, 14, 128, 100, (q) => { const e = [[4, 40], [26, 16], [58, 2], [94, 8], [124, 34]], a = [40, 98]; for (let i = 0; i < 4; i++) { q.poly(i % 2 ? '#74b88a' : '#8ccc98', [a[0], a[1], e[i][0], e[i][1], (e[i][0] + e[i + 1][0]) / 2 + (a[0] - (e[i][0] + e[i + 1][0]) / 2) * 0.14, (e[i][1] + e[i + 1][1]) / 2 + (a[1] - (e[i][1] + e[i + 1][1]) / 2) * 0.14, e[i + 1][0], e[i + 1][1]]); } q.on(() => { for (const p of e) q.ln('#3a7f6c', a[0], a[1], p[0], p[1], 2); }); });
    /* the neck goes up and over, and down to the wall */
    spine([[214, 116, -0.3, 11], [207, 88, -0.4, 11], [194, 60, -0.7, 11], [174, 42, -1.2, 11], [150, 36, -1.7, 10]]);
    at(60, 20, 150, 150, (q) => { thick(q, DG, [[142, 148], [136, 100], [122, 58], [92, 34], [68, 52], [60, 84]], 20, 14); q.on(() => { thick(q, DL, [[126, 150], [120, 106], [108, 70], [90, 54], [80, 64], [74, 90]], 8, 4); for (let i = 0; i < 9; i++) q.ln(fade('#3a7f6c', 0.4), 98 + i * 2.6, 58 + i * 10, 118 + i * 2.2, 58 + i * 9, 1); }); print(q, 'v', fade('#d8ffd0', 0.16), 0, 0, 150, 150, 11); });
    return c;
  };
  const dragonHead = () => {   /* asleep, in a nightcap, with its chin on the wall. 96 x 74 */
    const [c, g] = sheet(112, 92), T = flat(g), at = (x, y, w, h, fn, o) => cut(T, x + PAD, y + PAD, w, h, fn, o);
    at(70, 24, 24, 26, (q) => { q.poly(DS, [2, 24, 22, 2, 14, 25]); }, { s: 2 });   /* the ear */
    at(66, 34, 26, 26, (q) => { q.poly('#74b88a', [0, 8, 25, 0, 20, 10, 24, 17, 13, 17, 12, 25, 0, 20]); }, { s: 2 });
    at(0, 26, 82, 40, (q) => { q.oval(DG, 56, 20, 25, 19); q.oval(DG, 22, 26, 21, 12); q.R(DG, 22, 14, 34, 24); q.on(() => { q.oval(DL, 26, 38, 32, 7); q.oval('rgba(255,250,220,.14)', 46, 10, 22, 8); q.oval('rgba(255,250,220,.14)', 18, 19, 14, 4); q.disc(DD, 8, 22, 2); q.disc(DD, 16, 20, 2); q.disc('rgba(240,120,120,.5)', 60, 26, 5); }); });
    const L = (a) => { for (const [x, y, w] of a) T.g.fillStyle = '#1f3f48', T.g.fillRect(x + PAD * 2 - PAD, y + PAD * 2 - PAD, w, 2); };
    L([[41, 43, 2], [42, 45, 3], [45, 46, 7], [52, 45, 3], [55, 43, 2]]); L([[44, 49, 1], [48, 50, 1], [52, 49, 1]]);   /* an eye that is shut, with lashes */
    L([[9, 56, 3], [12, 57, 9], [21, 58, 12], [33, 57, 8], [41, 55, 3]]);   /* a small smile */
    /* the nightcap */
    at(40, 0, 56, 34, (q) => { q.poly('#6a5ac0', [2, 28, 20, 4, 38, 2, 52, 16, 52, 24, 40, 13, 34, 28]); print(q, 'dot', '#ffe08a', 0, 0, 56, 34, 8); }, { s: 3 }); at(38, 24, 42, 9, (q) => { q.R('#f4e6f4', 0, 1, 42, 7); q.R('#f4e6f4', 1, 0, 40, 9); q.on(() => { for (let i = 0; i < 9; i++) q.R('#c8b4dc', i * 5 + 1, 3, 1, 4); }); }, { s: 2, thin: true }); at(88, 20, 11, 11, (q) => { q.disc('#ffe08a', 5, 5, 5); }, { s: 2, thin: true });
    return c;
  };
  const DX = 108;
  const dragonLive = (P, x, t, W) => { if (x + DX > W || x + DX + 480 < 0) return; P.g.drawImage(keep('dr', dragon), x + DX - PAD, Math.round(2 + (G.reduced ? 0 : Math.sin(t / 58) * 2))); };
  const castle = (P) => {
    const A = '#c98ab4', B = '#b87aac', C = '#d89cc0', RO = '#5f4fa4', X = 250;
    const wall = (q, w, h, c) => { q.on(() => { const r = rnd(w * 3 + h); for (let y = 6; y < h; y += 7) for (let x = (y / 7 % 2) * 5; x < w; x += 11) if (r() < 0.5) { q.R(fade('#6a3a7a', 0.24), x, y, 5, 1); q.R(fade('#fff0e0', 0.2), x, y + 1, 5, 1); } }); void c; };
    const win = (q, x, y, w, h) => { q.on(() => { q.R('#6a3f86', x - 1, y - 1, w + 2, h + 2); q.R('#6a3f86', x, y - 2, w, 1); q.R('#ffc870', x, y, w, h); q.R('#ffe9a8', x, y, w, Math.ceil(h / 2)); q.R('#6a3f86', x + Math.floor(w / 2), y, 1, h); }); };
    const tower = (x, top, w, h, c, wins) => cut(P, x, top, w, h, (q) => { q.R(c, 0, 0, w, h); q.R(c, -2, 0, w + 4, 5); fold(q, w * 0.62, 0, h, w, 1); wall(q, w, h, c); q.on(() => q.R('rgba(40,10,70,.22)', 0, 5, w, 2)); for (const [a, b] of wins) win(q, a, b, 6, 10); });
    const roof = (x, y, w, h, c) => { cut(P, x - 4, y - h, w + 8, h, (q) => { q.poly(c, [0, h, (w + 8) / 2, 0, w + 8, h]); print(q, 'tile', fade('#ffffff', 0.2), 0, 4, w + 8, h, 7); fold(q, (w + 8) * 0.56, 0, h, w, 1.1); }); P.glow('#ffb060', x + w / 2, y + 22, 24, 0.22); };
    const teeth = (x, y, w, h, c, n) => cut(P, x, y - 6, w, h + 6, (q) => { q.R(c, 0, 6, w, h); const s = w / (n * 2 - 1); for (let i = 0; i < n; i++) q.R(c, Math.round(i * s * 2), 0, Math.round(s), 7); wall(q, w, h, c); q.on(() => q.R('rgba(255,245,230,.2)', 0, 6, w, 1)); });
    tower(X + 70, 62, 42, 110, B, [[10, 18], [25, 18], [17, 44]]); roof(X + 70, 62, 42, 40, RO);
    tower(X + 40, 92, 26, 80, A, [[10, 14]]); roof(X + 40, 92, 26, 28, '#7a5ab4'); tower(X + 118, 82, 24, 90, A, [[9, 14], [9, 36]]); roof(X + 118, 82, 24, 28, '#7a5ab4');
    tower(X + 148, 96, 38, 80, C, [[15, 18]]); roof(X + 148, 96, 38, 34, RO);
    teeth(X + 14, 138, 154, 48, A, 13);
    cut(P, X + 66, 122, 52, 66, (q) => { q.R(C, 0, 4, 52, 62); for (let i = 0; i < 4; i++) q.R(C, i * 15, -2, 7, 8); wall(q, 52, 66, C); q.on(() => { q.disc('#5a3478', 26, 38, 15); q.R('#5a3478', 11, 38, 30, 30); q.disc('#38204f', 26, 38, 12); q.R('#38204f', 14, 38, 24, 30); for (let i = 0; i < 4; i++) q.R('#a87ab0', 16 + i * 6, 26, 1, 40); q.R('#a87ab0', 14, 40, 24, 1); q.R('#a87ab0', 14, 50, 24, 1); }); });
    card(P, X + 63, 136 - 6, 'SHH. NAP TIME', '#f0dcc0', '#7a3a68');
    teeth(X - 46, 122, 54, 66, C, 5); { P.R('#6a3f86', X - 24, 138, 10, 15); P.R('#ffc870', X - 23, 139, 8, 13); P.R('#ffe9a8', X - 23, 139, 8, 6); P.R('#6a3f86', X - 19, 139, 1, 13); }   /* the low tower is a good pillow */
    for (const [x, n] of [[X - 30, 5], [X + 24, 4], [X + 128, 5], [X + 176, 3]]) for (let i = 0; i < n; i++) { const a = x + i * 7, b = 178 - hash(i, x) % 16; P.disc('#4a7a68', a, b, 4); P.disc('#6a9c7c', a - 1, b - 1, 2); if (i % 2) P.R('#f0a0a8', a, b - 2, 2, 2); }   /* roses go up the wall */
  };
  const castleLive = (P, x, t, W) => {
    const X = x + 250; if (X > W + 160 || X < -260) return; const s = G.reduced ? 0 : Math.sin(t / 58), hy = 58 + Math.round(s);
    for (const [a, y, c] of [[91, 22, '#e8707e'], [53, 64, '#ffd07a'], [130, 54, '#ffd07a'], [167, 62, '#e8707e']]) { P.R('#4a3470', X + a, y - 12, 1, 13); for (let i = 0; i < 12; i++) P.R(c, X + a + 1 + i, y - 12 + i * 0.32 + (G.reduced ? 0 : Math.sin(t / 16 - i * 0.6) * i * 0.12), 1, Math.max(1, 7 - i * 0.6)); }
    P.g.drawImage(keep('dh', dragonHead), X - 74 - PAD, hy - PAD);
    for (let i = 0; i < 3; i++) { const u = mod(t / 210 + i / 3, 1), r = 3 + u * 5, px = X - 74 - u * 30, py = hy + 44 - u * 34; if (u > 0.92) continue; P.disc('rgba(90,60,120,.18)', px + 2, py + 3, r); P.disc('rgba(255,250,240,' + (0.85 * (1 - u)).toFixed(2) + ')', px, py, r); }
    for (let i = 0; i < 2; i++) { const u = mod(t / 260 + i / 2, 1); P.big('Z', X - 30 + u * 14 + i * 6, hy - 4 - u * 30, 'rgba(255,250,240,' + (u < 0.15 ? u * 6 : 0.95 - u * 0.8).toFixed(2) + ')', u > 0.5 ? 2 : 1); }
  };
  const near2 = (P, w) => {
    hill(P, w, 168, 30, [[5, 2, 1], [3, 7, 0]], '#7a4468', (q) => print(q, 'v', fade('#ffc8c0', 0.13), 0, 0, w + 40, 60, 14));
    const E = { edge: '#dcc4cc', k: 1.2 };
    for (const [x, y, h, c, k] of [[30, 182, 62, '#a0544e', 'ball'], [80, 184, 44, '#b06a4a', 'pleat'], [290, 184, 70, '#8a4460', 'steps'], [560, 184, 58, '#a0544e', 'pleat'], [604, 184, 72, '#8a4460', 'steps'], [806, 184, 50, '#b06a4a', 'ball'], [852, 184, 66, '#94485a', 'fold']]) fir(P, x, y, h, c, k, E);
    card(P, 128, 144, 'DO NOT TICKLE THE DRAGON', '#dcc4a8', '#7a2f50', { post: 30 }); tab(P, 420, 162, '#5f4a94', 'PULL TO SNORE'); card(P, 664, 144, 'KNIGHTS IN BED BY 8', '#dcc4a8', '#4a3470', { post: 30 });
    /* a small knight of card who did not make it to bed */
    cut(P, 506, 154, 20, 30, (q) => { q.R('#8a90b8', 5, 2, 10, 10); q.R('#8a90b8', 4, 12, 12, 11); q.R('#6a70a0', 5, 23, 4, 7); q.R('#6a70a0', 11, 23, 4, 7); q.on(() => { q.R('#3a3460', 6, 6, 8, 2); q.R('#c05a70', 8, 12, 4, 11); q.R('#aab0d0', 5, 2, 2, 10); }); q.R('#c05a70', 9, -3, 2, 5); }, Object.assign({ s: 3 }, E)); P.text('Z', 530, 148, '#e8d4dc'); P.text('Z', 535, 141, 'rgba(232,212,220,.6)');
    fringe(P, w, 184, '#5c3258', 7, 6, { edge: '#c8a4b4', fn: (q) => print(q, 'word', fade('#ffc8c0', 0.12), 0, 12, w + 40, 30, 5) });
  };

  /* ============ 3: their own street, in the snow, at night ============ */
  const SNOW = '#e4e8fa', SH = '#a8b4e0';
  const sky3 = (P, w) => {
    folds(P, w); const r = rnd(4); for (let i = 0; i < 15; i++) { const x = 20 + i * 47 + r(16), y = 24 + r(78), k = 3 + Math.floor(r(4)); if (Math.abs(x - 372) < 44) continue; string(P, x, y - k, 'rgba(220,226,255,.3)'); put(P, starCard(k, i % 4 ? '#ffe08a' : '#fff4d0'), x - k, y - k); }
    const X = 372, Y = 60; P.glow('#ffe9b0', X, Y, 90, 0.45); string(P, X, Y - 28); cut(P, X - 30, Y - 30, 60, 60, (q) => { q.disc('#ffefb8', 30, 30, 29); q.g.globalCompositeOperation = 'destination-out'; q.disc('#000', 45, 23, 25); q.g.globalCompositeOperation = 'source-over'; print(q, 'dot', fade('#e8b45a', 0.35), 0, 0, 60, 60, 8); q.on(() => { q.R(INK, 9, 28, 6, 1); q.R(INK, 8, 27, 1, 1); q.R(INK, 15, 27, 1, 1); q.R(INK, 16, 40, 5, 1); q.R(INK, 21, 39, 1, 1); q.disc('rgba(240,130,120,.45)', 10, 35, 3); }); }); bow(P, X, Y - 31, '#7ab0f0');
    hill(P, w, 140, 54, [[12, 2, 0], [5, 5, 2]], '#4a5cac', (q) => print(q, 'dot', fade('#ffffff', 0.18), 0, 0, w + 40, 80, 11)); for (let i = 0; i < 16; i++) fir(P, 14 + i * 44 + hash(i, 2) % 14, 156 + hash(i, 5) % 8, 24 + hash(i, 3) % 14, ['#3a4c98', '#44589f', '#36468c'][i % 3], ['fold', 'steps', 'pleat'][hash(i, 6) % 3], { s: 2, thin: true, edge: '#b8c4ee' });
    hill(P, w, 162, 34, [[6, 3, 1], [3, 7, 0]], '#7484cc', (q) => print(q, 'dot', fade('#ffffff', 0.22), 0, 0, w + 40, 60, 9));
  };
  const HC = ['#a84c6c', '#3f74ac', '#b07a44', '#3f8a78', '#7a5aa8', '#a85c4c'];
  const home = (P, x, i) => {   /* a house that folds up out of the page: a front with a gable, a side, a roof with snow */
    const c = HC[i % 6], w = 104, h = 58 + (hash(i, 2) % 3) * 6, y = 186, t = y - h, R = lit(c, -0.34), fr = '#f0e4e8';
    cut(P, x + 74, t - 28, 12, 26, (q) => { q.R('#8a5468', 0, 0, 12, 26); print(q, 'tile', fade('#ffffff', 0.25), 0, 5, 12, 26, 6); q.R(SNOW, -1, 0, 14, 4); });
    cut(P, x, t, w, h, (q) => { q.R(c, 0, 0, w, h); if (i % 3 === 0) print(q, 'tile', fade('#ffffff', 0.12), 0, 8, w, h, 12); else if (i % 3 === 1) q.on(() => { for (let a = 5; a < h; a += 5) q.R(fade('#1a1040', 0.12), 0, a, w, 1); }); else print(q, 'dot', fade('#ffffff', 0.13), 0, 6, w, h, 10); fold(q, 68, 0, h, 40, 1); q.on(() => q.R('rgba(20,8,60,.25)', 0, 0, w, 6)); });
    cut(P, x - 7, t - 34, w + 14, 36, (q) => { q.poly(R, [0, 36, 26, 6, w - 6, 6, w + 14, 36]); print(q, 'tile', fade('#ffffff', 0.14), 0, 8, w + 14, 30, 9); });
    cut(P, x - 6, t - 36, w + 12, 22, (q) => { q.poly(SNOW, [4, 18, 24, 2, w - 6, 2, w + 9, 18]); for (let k = 0; k < 8; k++) q.oval(SNOW, 11 + k * 13, 16 + (hash(k, i) % 3), 8, 3 + hash(k, i + 3) % 3); q.on(() => { q.R(fade('#8a98d8', 0.45), 0, 17, w + 12, 6); q.R('#ffffff', 22, 3, w - 30, 1); }); }, { s: 3 });
    /* the gable, folded forward */
    cut(P, x + 6, t - 24, 48, 28, (q) => { q.poly(c, [0, 28, 24, 2, 48, 28]); fold(q, 25, 0, 28, 24, 0.6); }, { s: 3 }); cut(P, x + 1, t - 28, 58, 30, (q) => { q.poly(SNOW, [0, 30, 29, 0, 58, 30, 49, 30, 29, 9, 9, 30]); q.on(() => q.poly(fade('#8a98d8', 0.5), [29, 0, 58, 30, 49, 30, 29, 9])); }, { s: 2 });
    P.disc(R, x + 30, t - 6, 5); P.disc('#ffce78', x + 30, t - 6, 4); P.R(R, x + 26, t - 6, 9, 1); P.R(R, x + 30, t - 10, 1, 9);
    const pane = (a, b, ww, hh, on, k) => { cut(P, a, b, ww, hh, (q) => { q.R(fr, 0, 0, ww, hh); }, { s: 2, thin: true }); N.win(P, a + 2, b + 2, ww - 4, hh - 4, on, k, { bar: fr, dark: '#28306a' }); P.R(SNOW, a - 2, b + hh - 1, ww + 4, 3); P.R(SH, a - 2, b + hh + 1, ww + 4, 1); if (on) P.glow('#ffb45a', a + ww / 2, b + hh / 2, ww * 1.3, 0.3); };
    pane(x + 8, t + 14, 18, 20, hash(i, 5) % 5 > 0, i * 3 + 1); pane(x + 80, t + 14, 16, 20, hash(i, 9) % 4 > 0, i + 2);
    cut(P, x + 46, t + h - 38, 18, 36, (q) => { const d = ['#5f7fd0', '#c05068', '#4a9a7c', '#d0904a'][i % 4]; q.R(d, 0, 0, 18, 36); q.on(() => { q.R(lit(d, -0.25), 3, 14, 12, 8); q.R(lit(d, -0.25), 3, 25, 12, 8); q.R('#ffd98a', 4, 3, 10, 7); q.R(d, 8, 3, 1, 7); }); }, { s: 2, thin: true });
    P.oval('#2f6a54', x + 55, t + h - 21, 5, 5); P.oval('#c05068', x + 55, t + h - 18, 2, 1); P.oval(c, x + 55, t + h - 21, 2, 2);   /* a wreath */
  };
  const street = (P, w) => {
    hill(P, w, 172, 24, [[2, 3, 1]], '#94a2de'); for (let i = 0; i < 8; i++) home(P, 10 + i * 130, i);
    for (let i = 0; i < 8; i++) fir(P, 128 + i * 130, 184, 44 + hash(i, 4) % 16, ['#2f6a72', '#386f86', '#2c5f7c'][i % 3], ['steps', 'fold'][i % 2]);
    /* a chain of paper rings from house to house */
    for (let i = 0; i < 8; i++) { let k = 0; P.hang(null, 58 + i * 130, 92, 188 + i * 130, 92, 17, 7, (x, y) => { const c = ['#c8586e', '#d8a860', '#5f9ac8', '#5fa888'][k++ % 4]; P.R('rgba(20,8,60,.25)', x - 2, y + 2, 7, 5); P.R(c, x - 3, y - 2, 7, 1); P.R(c, x - 3, y + 2, 7, 1); P.R(lit(c, 0.3), x - 4, y - 1, 1, 3); P.R(lit(c, -0.3), x + 4, y - 1, 1, 3); }); }
    hill(P, w, 184, 12, [[1.6, 4, 0], [1, 9, 2]], '#aab6e8');
  };
  const cat = (P, x) => { G.vader(x + 470, 187, 1.05); };
  const near3 = (P, w) => {
    const E = { edge: '#a8b4e0', k: 1.2 };
    hill(P, w, 176, 20, [[4, 3, 0], [2, 8, 1]], '#6070ba', (q) => print(q, 'dot', fade('#ffffff', 0.12), 0, 0, w + 40, 50, 11), { edge: '#c0caf0' });
    for (const [x, y, h, c, k] of [[24, 184, 60, '#2c5270', 'steps'], [70, 186, 40, '#34607c', 'fold'], [318, 186, 48, '#2c5270', 'pleat'], [606, 184, 62, '#2c5270', 'steps'], [650, 186, 42, '#34607c', 'pleat'], [838, 186, 52, '#2c5270', 'fold']]) fir(P, x, y, h, c, k, E);
    /* street lamps of card */
    for (const x of [214, 556, 780]) { cut(P, x - 7, 118, 14, 68, (q) => { q.R('#34306a', 5, 14, 4, 54); q.R('#34306a', 2, 62, 10, 6); q.poly('#34306a', [0, 5, 7, 0, 14, 5]); q.R('#34306a', 2, 5, 10, 11); q.on(() => q.R('#f0c070', 3, 6, 8, 8)); }, E); P.glow('#ffc070', x, 128, 34, 0.45); P.R(SNOW, x - 7, 117, 13, 3); }
    /* a sled against the drift, a mailbox, a snowman of three rounds who has seen the time */
    card(P, 112, 146, 'BEDTIME WAS AT 8', '#c8c4d8', '#4a3470', { post: 30 }); tab(P, 690, 164, '#4a5aa8', 'PULL FOR SNOW');
    cut(P, 262, 150, 28, 36, (q) => { q.disc('#b8c2e6', 14, 26, 11); q.disc('#b8c2e6', 14, 11, 8); q.on(() => { q.disc('rgba(60,50,130,.2)', 19, 30, 9); q.disc('rgba(60,50,130,.2)', 17, 14, 6); q.R(INK, 10, 9, 3, 1); q.R(INK, 16, 9, 3, 1); q.R('#c87a4a', 13, 11, 5, 2); q.R(INK, 12, 15, 4, 1); q.R('#a84a62', 5, 17, 18, 3); }); q.R('#4a3f86', 8, 0, 12, 5); q.R('#4a3f86', 5, 4, 18, 2); }, E);
    fringe(P, w, 186, '#5262ac', 3, 8, { edge: '#c0caf0', fn: (q) => print(q, 'dot', fade('#ffffff', 0.12), 0, 6, w + 40, 30, 9) });
  };
  const flake = (r) => make(r * 2 + 1, r * 2 + 1, (q) => { const c = '#cdd8fa'; for (let i = 0; i < 3; i++) { const a = i * PI / 3 + PI / 2, x = Math.cos(a) * r, y = Math.sin(a) * r; q.ln(c, r + 0.5 - x, r + 0.5 - y, r + 0.5 + x, r + 0.5 + y, 2); for (const s of [-1, 1]) for (const d of [-0.5, 0.5]) q.ln(c, r + 0.5 + x * 0.6 * s, r + 0.5 + y * 0.6 * s, r + 0.5 + Math.cos(a + d) * r * 0.95 * s, r + 0.5 + Math.sin(a + d) * r * 0.95 * s, 1); } }, { s: 3, thin: true });
  /* big flakes of paper on threads: they go up and down as if somebody holds them */
  const flakes = (P, x, t, W) => { for (const [i, a, y, r] of [[0, 60, 54, 8], [1, 196, 34, 6], [2, 300, 70, 9], [3, 452, 40, 7], [4, 590, 62, 8], [5, 700, 36, 6]]) { const X = x + a, Y = Math.round(y + (G.reduced ? 0 : Math.sin(t / 64 + i * 1.7) * 4)); if (X < -20 || X > W + 20) continue; P.R('rgba(220,226,255,.35)', X, -400, 1, Y + 400 - r); P.g.drawImage(keep('f' + r, () => flake(r)), X - r - PAD, Y - r - PAD); } };

  return [
    { ground: '#c8b080', foot: '#1e4650', sky: page(['#141f5c', '#22348a', '#3c56b4', '#6682d2', '#a2aee8', '#ecd0dc'], 90, 5),
      layers: [{ p: 0.025, w: 700, y: -400, h: 592, foot: false, paint: sky1 }, { p: 0.045, w: 760, y: 40, h: 152, foot: false, paint: mounts, live: cloudsLive([[0, 40, 92, 26, '#dfe6ff', 0], [1, 236, 34, 30, '#e8ecff', 'dot'], [2, 470, 30, 24, '#dfe6ff', 0], [3, 620, 84, 28, '#e8ecff', 'dot']]) }, { p: 0.1, w: 1000, y: 0, h: 192, foot: false, paint: hills1, live: millLive }, { p: 0.28, w: 900, y: 96, h: 96, paint: near1 }] },
    { ground: '#c8b080', foot: '#47264a', sky: page(['#3a2a80', '#6a3f94', '#a8548c', '#e07a74', '#ffb884', '#ffdca0'], 50, 7),
      layers: [{ p: 0.03, w: 700, y: -400, h: 592, foot: false, paint: sun2, live: cloudsLive([[0, 20, 74, 24, '#f4c8d0', 0], [1, 590, 96, 26, '#f8d0c8', 'dot']]) }, { p: 0.09, w: 900, y: 100, h: 92, foot: false, live: dragonLive }, { p: 0.09, w: 900, y: 10, h: 182, foot: false, paint: castle, live: castleLive }, { p: 0.28, w: 920, y: 96, h: 96, paint: near2 }] },
    { ground: '#c8b080', foot: '#3c4a90', sky: page(['#0c1246', '#1a2468', '#33449a', '#5f70c0', '#a094cc'], 120, 9),
      layers: [{ p: 0.03, w: 700, y: -400, h: 592, foot: false, paint: sky3, live: flakes }, { p: 0.12, w: 1040, y: 60, h: 132, foot: false, paint: street }, { p: 0.25, w: 920, y: 100, h: 92, foot: false, live: cat }, { p: 0.27, w: 920, y: 96, h: 96, paint: near3 }], air: 'snow' }
  ];
};
