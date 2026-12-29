/* ============================================================================
   THE QUIET (World 20). STAMP IT BRIGHT: the roof of the sky is black. When Kinan slams, a ring of light runs out nine tiles and paints what it touches, for good.
   Same's stamp, three beats later, paints seven. Nothing hurts here: whoever falls is brought back by an owl.

   This file is the kit (docs/QUIET-KIT.md). index.html talks to it exactly as to the Moon's (moonCore, window.KV_MOON); every level brings its own code in its level file:
     KV_DARK.level('20-1', { init, pre, back, mid, over, cam, hall, slam, ring, found, stay, come, fell, look, ... })      each one is optional and gets M (this level's things)
   HOW THE PICTURE IS MADE. There are two worlds, one on top of the other: a black one (silhouettes with a thin cold rim) and one in colour. `M.mask` is one picture of
   the whole level, a quarter as big: where it is white, the world in colour shows. It is only ever added to. So a thing is drawn once, in colour, and the dark one is made
   from it. The far roofs and the sky take their colour from the same mask.
   What a level's area can have in `moon` (columns and rows as everywhere):
     cues: col                             the talk rows from this column on are said by cue(k) and soon(k, ...), as in World 19
     hue: 'blue' | 'violet' | 'teal' | 'rose' | 'gold'      the colour of the painted air
     chimneys: [[c0, row, c1, row2]]       solid brick, its top at that row, down to row2 (the bottom)
     shelves: [[c0, row, c1, kind]]        he can stand on it and jump up through it: 'plank' | 'awning' | 'gutter' | 'pipe'
     hidden: [[c0, row, c1, kind]]         the same, but nobody sees it until it is painted (it is always there)
     secret: [[c0, r0, c1, r1]]            solid ground of `solid` that nobody sees until it is painted
     facades: [[c0, row, c1]]              houses behind the way (not solid, a bit bluer), so that shelves and awnings hang on something
     finds: [[kind, col, row, opt]]        things that stand there and answer when the light finds them (FIND below; opt: { v, hidden, face, w, on(M, o) })
     (M.ears.push({ x, y, hear(q) }): something that hears every stamp, painted or not, at the moment the ring passes it; q.who === 'same' if it was his)
     fresh: [[c0, r0, c1, r1]]             new snow: a stamp on it goes "fff", and nothing in it takes colour until clear(M, c0, r0, c1, r1)
     yellow: { col, row, text, from, to }  the yellow ring: comes from the left when he stands at col (and, with a row, up there or higher), and paints everything between the columns `from` and `to`
     same: col | false, stay: true         Same (left out: from the start); stay: KICK beside him says "stay", KICK again says "come"
     hints: [[col0, col1, cue]]            after two falls between these columns this line is said; after four an owl stamps for him
     asleep: true                          no stars and no music until the first stamp, and that one is a big one
     meter: true                           the loudness meter: noise(M, n) fills it, hook woke(M) when it is full
   Everything counts frames: no timers, nothing is kept in the save.
   ============================================================================ */
(function (root) {
  'use strict';
  const T = 16, ROWS = 15, BEAT = 27, LAG = BEAT * 3, REACH = 9 * T, REACH2 = 7 * T, LOW = 26, Q = 4, CW = 16;   /* LOW: rows painted under the lowest one (tall screens); Q: how much smaller the mask is; CW: columns in one kept piece of ground */
  let B = null;
  const LEVELS = {};
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const hash = (a, b) => ((Math.imul(a + 7, 73856093) ^ Math.imul((b | 0) + 99, 19349663)) >>> 7);
  const cur = () => (B && B.L && B.L.s2 && B.L.s2.moon) || null;

  /* ---- THE BRUSH (the same as World 19's) ---- */
  const O = '#0c1026';
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const oval = (g, c, cx, cy, rx, ry) => { g.fillStyle = c; ry = Math.max(1, Math.round(ry)); for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / ry) * (y / ry)))); if (w) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1); } };
  const disc = (g, c, x, y, r) => oval(g, c, x, y, r, r);
  const line = (g, c, x0, y0, x1, y1, t) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); g.fillStyle = c; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t || 1, t || 1); };
  const poly = (g, c, p) => { g.fillStyle = c; let a = 1e9, b = -1e9; for (const q of p) { a = Math.min(a, q[1]); b = Math.max(b, q[1]); } for (let y = Math.floor(a); y < b; y++) { const xs = []; for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length], m = y + 0.5; if ((u[1] <= m) !== (v[1] <= m)) xs.push(u[0] + (m - u[1]) / (v[1] - u[1]) * (v[0] - u[0])); } xs.sort((u, v) => u - v); for (let i = 0; i + 1 < xs.length; i += 2) { const l = Math.round(xs[i]), r = Math.round(xs[i + 1]); if (r > l) g.fillRect(l, y, r - l, 1); } } };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
  const PICS = {};
  /* a picture, painted once; outlined (a dark line all round, like the game's own figures) unless plain */
  const pic = (id, w, h, f, plain) => {
    if (PICS[id]) return PICS[id];
    const [c, g] = canvas(w, h); f(g); if (plain) return PICS[id] = c;
    const [n, q] = canvas(w + 2, h + 2); for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2]]) q.drawImage(c, a, b);
    q.globalCompositeOperation = 'source-in'; q.fillStyle = O; q.fillRect(0, 0, n.width, n.height); q.globalCompositeOperation = 'source-over'; q.drawImage(c, 1, 1); return PICS[id] = n;
  };
  /* the same picture as the dark has it: a black shape with a thin cold edge where the sky would light it */
  const night = (id, c) => PICS['n:' + id] || (() => {
    const [n, g] = canvas(c.width, c.height); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2a3b70'; g.fillRect(0, 0, n.width, n.height);
    const [m, q] = canvas(c.width, c.height); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#080c1e'; q.fillRect(0, 0, n.width, n.height); g.globalCompositeOperation = 'source-atop'; g.drawImage(m, 1, 1); return PICS['n:' + id] = n;
  })();
  const mix = (a, b, f) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - f) + parseInt(b.substr(i, 2), 16) * f).toString(16).padStart(2, '0')).join('');
  const text = (g, s, x, y, c, z, o) => { g.save(); g.font = '700 ' + (z || 10) + "px 'Pixelify Sans', monospace"; g.textAlign = 'center'; g.textBaseline = 'middle'; if (o !== false) { g.fillStyle = O; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1], [0, 2]]) g.fillText(s, x + a, y + b); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const seen = (x, w) => x + w > B.camX - 20 && x < B.camX + B.W + 20;
  const flip = (g, x, y, f, d) => { g.save(); g.translate(Math.round(x), Math.round(y)); if (f < 0) g.scale(-1, 1); d(g); g.restore(); };
  /* a soft round light, white, as a stencil; grain: its edge is loose, like snow */
  const soft = (grain) => pic('soft' + (grain ? 1 : 0), 128, 128, (g) => { const d = g.createImageData(128, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const r = Math.hypot(x - 63.5, y - 63.5) / 64, k = grain ? clamp((1 - r) / 0.09 + (hash(x >> 1, y >> 1) % 100) / 160 - 0.3, 0, 1) : Math.pow(clamp(1 - r, 0, 1), 1.3), i = (y * 128 + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = 255; d.data[i + 3] = r >= 1 ? 0 : Math.round(k * 255); } g.putImageData(d, 0, 0); }, true);
  /* a ring of light that fades towards its middle */
  const band = (c) => pic('band' + c, 160, 160, (g) => { const q = g.createRadialGradient(80, 80, 0, 80, 80, 80); q.addColorStop(0, 'rgba(' + c + ',0)'); q.addColorStop(0.62, 'rgba(' + c + ',0)'); q.addColorStop(0.9, 'rgba(' + c + ',.5)'); q.addColorStop(0.985, 'rgba(' + c + ',.95)'); q.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = q; g.fillRect(0, 0, 160, 160); }, true);

  /* ---- THE COLOURS ---- */
  const SNOW = ['#ffffff', '#e6f2ff', '#bcd6f8', '#8cb0e6', '#5f82c4'];
  const AIR = {
    blue: { sky: ['#060a26', '#0f1a50', '#1e3a86', '#3f6cb8', '#8fbce8'], far: ['#2c4a96', '#36589e', '#40649e'], aur: ['92,240,190', '120,170,255', '190,130,255'] },
    violet: { sky: ['#0d0828', '#201452', '#3e2882', '#7450b0', '#c8a4e8'], far: ['#48348e', '#543c94', '#604894'], aur: ['255,130,210', '150,150,255', '110,230,230'] },
    teal: { sky: ['#041024', '#082844', '#0e4a68', '#2c8094', '#92d8d0'], far: ['#1c5478', '#24607e', '#2c6c80'], aur: ['110,255,170', '90,230,240', '150,180,255'] },
    rose: { sky: ['#110a28', '#2e1650', '#602c70', '#ac5882', '#f8b0a4'], far: ['#643470', '#724076', '#80507c'], aur: ['255,150,150', '255,190,120', '190,140,255'] },
    gold: { sky: ['#0b0c2a', '#1e1e50', '#443e70', '#90727e', '#ecc08c'], far: ['#4c4678', '#5c527a', '#6e607c'], aur: ['255,214,120', '150,240,170', '150,170,255'] }
  };
  const air = () => AIR[(cur() || {}).hue] || AIR.blue;
  /* the houses under the snow: shingles (light, middle, dark), wall (light, middle, dark), trim */
  const HOUSE = [
    ['#6e8ad8', '#4a64b4', '#33468a', '#f2dcae', '#dcbc84', '#a88858', '#ffffff'], ['#e0705a', '#b84a44', '#843038', '#9ad4c8', '#6cb0a8', '#447c80', '#fff4dc'],
    ['#5cbc94', '#3a9078', '#28645c', '#f4b888', '#dc9468', '#a4664c', '#fff4dc'], ['#b07cd0', '#8454a8', '#5c3a80', '#f6c8d0', '#dc9cac', '#a46c84', '#ffffff'],
    ['#e8a850', '#c07c38', '#8a5430', '#a4b8e8', '#7c92cc', '#546aa0', '#fff4dc'], ['#52a4b4', '#357c90', '#26566c', '#e88c70', '#c4645a', '#8c4448', '#ffe8c0']
  ];

  /* ---- THE GROUND: roofs with snow on them, and under them the houses. The kept pieces are CW columns wide and as high as the level ---- */
  const tileAt = (M, x, y) => (y >= ROWS ? (B.tileAt(x, ROWS - 1) === 1 ? 1 : 0) : B.tileAt(x, y));
  const cell = (M, x, y) => (Math.min(y, ROWS + LOW - 1) + M.up) * M.w + x;
  const full = (M, x, y, dark) => (x < 0 || x >= M.w ? true : tileAt(M, x, y) === 1 && !(dark && M.hid.has(cell(M, x, y))));
  /* which house a column belongs to: a new one starts where the roof steps or there is a hole, and after 13 to 20 columns */
  function houses(M) {
    const top = (c) => { for (let y = -M.up; y < ROWS; y++) if (B.tileAt(c, y) === 1 && B.tileAt(c, y + 1) === 1 && !M.skin.has(cell(M, c, y))) return y; return 99; };
    let a = 0, last = null; M.house = []; for (let c = 0; c < M.w; c++) { const t = top(c); if (t !== last || c - a > 13 + hash(a, 5) % 8) { a = c; last = t; } M.house[c] = a; }
    M.hend = []; for (let c = M.w - 1; c >= 0; c--) M.hend[c] = c < M.w - 1 && M.house[c + 1] === M.house[c] ? M.hend[c + 1] : c;
  }
  /* snow along the top of a block: a soft lower edge, a bit over the side at the ends */
  function cap(g, sx, sy, tx, l, r, thin) {
    for (let q = l ? -2 : 0; q < (r ? 18 : 16); q++) {
      const p = tx * T + q, e = Math.min(l ? q + 3 : 9, r ? 18 - q : 9), h = Math.round((thin ? 4 : 8) + 1.8 * Math.sin(p * 0.23) + 1.4 * Math.sin(p * 0.61 + 1)), y0 = sy - (Math.sin(p * 0.11) > 0.3 ? 2 : 1) + (e < 2 ? 2 : e < 4 ? 1 : 0), n = Math.max(3, Math.min(h, h - 4 + e));
      R(g, SNOW[3], sx + q, y0, 1, n + 1); R(g, SNOW[2], sx + q, y0, 1, n - 1); R(g, SNOW[1], sx + q, y0, 1, Math.max(1, n - 3)); R(g, SNOW[0], sx + q, y0, 1, 2);
    }
  }
  const icicles = (g, sx, y, tx, n) => { for (let i = 0; i < n; i++) { const v = hash(tx * 5 + i, 3), x = sx + 1 + Math.floor(i * T / n) + v % 3, h = 3 + v % 7; R(g, '#9cc8f4', x, y, 2, h - 2); R(g, '#eef8ff', x, y, 1, h); } };
  function brick(g, sx, sy, tx, ty, d, l, r, M) {
    R(g, '#6c2734', sx, sy, T, T); for (let k = 0; k < 4; k++) for (let i = -1; i < 3; i++) { const x = i * 8 + (k + ty * 4) % 2 * 4, a = Math.max(0, x), b = Math.min(T, x + 7); if (b <= a) continue; const v = hash(tx * 2 + i, ty * 4 + k) % 5; R(g, ['#b8483c', '#c8543f', '#aa3f3a', '#d86a4c', '#b8483c'][v], sx + a, sy + k * 4, b - a, 3); R(g, ['#d8644c', '#e4785a', '#c4544a', '#f08c66', '#d8644c'][v], sx + a, sy + k * 4, b - a, 1); }
    if (l) R(g, 'rgba(255,190,140,.45)', sx, sy, 2, T); if (r) R(g, 'rgba(60,10,40,.45)', sx + 12, sy, 4, T);
    if (d === 1) { R(g, '#8a3338', sx - (l ? 2 : 0), sy - 4, T + (l ? 2 : 0) + (r ? 2 : 0), 6); R(g, '#d8644c', sx - (l ? 2 : 0), sy - 4, T + (l ? 2 : 0) + (r ? 2 : 0), 1); }
    if (d > 3) R(g, 'rgba(18,18,66,' + Math.min(0.7, (d - 3) * 0.07) + ')', sx, sy, T, T);
  }
  function roof(g, a, b, sx, sy, tx, ty, d) {
    const p = HOUSE[hash(a, 11) % HOUSE.length], i = tx - a, n = b - a;
    if (d < 2 || d === 2 && n < 2) { R(g, p[2], sx, sy, T, T); for (let k = 0; k < 3; k++) for (let q = -1; q < 2; q++) { const x = q * 8 + (k + ty) % 2 * 4, x0 = Math.max(0, x), x1 = Math.min(T, x + 7); if (x1 <= x0) continue; R(g, p[1], sx + x0, sy + k * 5 + 1, x1 - x0, 4); R(g, p[0], sx + x0, sy + k * 5 + 1, x1 - x0, 1); } }
    else if (d === 2) { R(g, p[2], sx, sy, T, 4); R(g, p[6], sx, sy + 4, T, 6); R(g, '#c8d4ec', sx, sy + 9, T, 1); R(g, p[5], sx, sy + 10, T, 6); if (hash(tx, 7) % 3) icicles(g, sx, sy + 10, tx, 3); }
    else {
      const w = d - 3, wk = hash(a, 23) % 3; R(g, p[4], sx, sy, T, T);
      if (wk === 0) for (let k = 0; k < 4; k++) { R(g, p[5], sx, sy + k * 4 + 3, T, 1); R(g, p[3], sx, sy + k * 4, T, 1); } else if (wk === 1) for (let k = 0; k < 4; k++) R(g, p[5], sx + (k + ty) % 2 * 4 + (k * 7 + tx * 5) % 12, sy + k * 4 + 1, 3, 1); else for (let k = 0; k < 2; k++) R(g, p[5], sx + 7 + k * 8, sy, 1, T);
      const c = i % 4, k = w % 4; if (n > 3 && (c === 1 || c === 2) && (k === 1 || k === 2) && a + i - c + 3 <= b) {
        const v = hash(tx - c, ty - k), on = v % 4 !== 0, X = sx + (c === 1 ? 3 : 0), Y = sy + (k === 1 ? 3 : 0), W = 13, H = k === 1 ? 13 : 11; R(g, p[6], X, Y, W, H); const x = X + (c === 1 ? 2 : 1), y = Y + (k === 1 ? 2 : 1), h = H - (k === 1 ? 3 : 4); R(g, on ? '#ffd070' : '#3a4a86', x, y, 10, h); R(g, on ? '#fff0b4' : '#5a70b4', x, y, c === 1 ? 10 : 4, k === 1 ? 4 : 2); if (c === 1 && on && v % 3 === 0) R(g, '#e88c60', x, y, 5, h); if (c === 2 && on && v % 3 === 0) R(g, '#e88c60', x + 5, y, 5, h);
        if (k === 2) { R(g, SNOW[1], sx + (c === 1 ? 1 : 0), sy + 9, 15, 3); R(g, SNOW[3], sx + (c === 1 ? 1 : 0), sy + 12, 15, 1); if (on && v % 5 === 1 && c === 1) { R(g, '#5a3c50', x + 3, y + 1, 6, 6); R(g, '#5a3c50', x + 3, y - 1, 2, 2); R(g, '#5a3c50', x + 7, y - 1, 2, 2); R(g, '#ffe27a', x + 4, y + 2, 1, 1); R(g, '#ffe27a', x + 7, y + 2, 1, 1); } }
      }
      if (i === 0) { R(g, p[6], sx, sy, 3, T); R(g, p[5], sx + 3, sy, 1, T); } if (i === n) { R(g, p[6], sx + 13, sy, 3, T); R(g, p[5], sx + 12, sy, 1, T); }
      if (w > 1) R(g, 'rgba(18,18,66,' + Math.min(0.78, (w - 1) * 0.055) + ')', sx, sy, T, T);
    }
  }
  const SHELF = {
    plank: (g, x, y, l, r) => { R(g, '#6a4030', x, y + 2, T, 6); R(g, '#b87a50', x, y + 2, T, 3); R(g, '#d89c68', x, y + 2, T, 1); if (l) R(g, '#4a2c28', x + 3, y + 4, 2, 2); if (r) R(g, '#4a2c28', x + 11, y + 4, 2, 2); },
    awning: (g, x, y, l, r, tx) => { for (let i = 0; i < 2; i++) { R(g, (tx + i) % 2 ? '#f4ecdc' : '#e0605a', x + i * 8, y + 2, 8, 9); oval(g, (tx + i) % 2 ? '#f4ecdc' : '#e0605a', x + i * 8 + 4, y + 11, 4, 2); } R(g, 'rgba(60,20,60,.3)', x, y + 9, T, 2); },
    gutter: (g, x, y, l, r) => { R(g, '#5c6c9c', x, y + 2, T, 7); R(g, '#9cb0dc', x, y + 3, T, 2); R(g, '#3c4870', x, y + 8, T, 2); if (l || r) R(g, '#c8d8f4', l ? x : x + 14, y + 1, 2, 9); },
    pipe: (g, x, y, l, r) => { R(g, '#7c5024', x, y + 2, T, 7); R(g, '#e0a848', x, y + 3, T, 3); R(g, '#fff0b8', x, y + 3, T, 1); if (l || r) { R(g, '#a8742c', l ? x : x + 12, y, 4, 11); R(g, '#fff0b8', l ? x + 1 : x + 13, y + 1, 1, 9); } }
  };
  function tileArt(g, M, tx, ty, sx, sy, dark) {
    const t = tileAt(M, tx, ty), id = cell(M, tx, ty), k = M.skin.get(id); if (!t || dark && M.hid.has(id)) return;
    if (M.run.tile && M.run.tile(M, g, t, tx, ty, sx, sy, dark)) return;
    if (t === 7) { const l = B.tileAt(tx - 1, ty) !== 7, r = B.tileAt(tx + 1, ty) !== 7; (SHELF[k] || SHELF.plank)(g, sx, sy, l, r, tx); if (k !== 'pipe') cap(g, sx, sy, tx, l, r, 1); if (hash(tx, ty) % 3 === 0) icicles(g, sx, sy + 9, tx, 2); return; }
    if (t !== 1) return; let d = 0; while (d < 40 && full(M, tx, ty - d - 1) && (M.skin.get(cell(M, tx, ty - d - 1)) === 'c') === (k === 'c')) d++; const same = (x) => full(M, x, ty) && (M.skin.get(cell(M, x, ty)) === 'c') === (k === 'c'), l = !same(tx - 1), r = !same(tx + 1);
    if (k === 'c') brick(g, sx, sy, tx, ty, d, l, r, M); else roof(g, M.house[tx], M.hend[tx], sx, sy, tx, ty, d);
    if (d === 0 && !full(M, tx, ty - 1)) cap(g, sx, sy, tx, !full(M, tx - 1, ty), !full(M, tx + 1, ty)); if (!full(M, tx, ty + 1)) { R(g, 'rgba(16,16,60,.4)', sx, sy + 13, T, 3); icicles(g, sx, sy + 16, tx, 3); }
  }
  /* one kept piece: in colour, or in the dark */
  function piece(M, n, dark) {
    const id = n * 2 + (dark ? 1 : 0), h = M.pieces.get(id); if (h) { h.at = M.t; return h.c; }
    const [c, g] = canvas(CW * T, (M.up + ROWS + LOW) * T); g.translate(0, M.up * T);
    for (const f of M.facades) {
      const x0 = f.a * T, x1 = (f.b + 1) * T, m = (x0 + x1) / 2, X0 = n * CW * T, p = HOUSE[hash(f.a, 11) % HOUSE.length]; if (x1 < X0 - 8 || x0 > X0 + CW * T + 8) continue;
      for (let x = Math.max(f.a, n * CW - 1); x <= Math.min(f.b, (n + 1) * CW); x++) for (let y = f.r; y < ROWS + LOW; y++) roof(g, f.a, f.b, (x - n * CW) * T, y * T, x, y, y - f.r + 3);
      for (let q = Math.max(x0 - 5, X0 - 1); q < Math.min(x1 + 5, X0 + CW * T + 1); q++) { const top = Math.round(f.r * T + 5 - (m - x0 + 5 - Math.abs(q - m)) * 0.55), X = q - X0; R(g, p[1], X, top, 1, f.r * T + 5 - top); for (let k = f.r * T; k > top; k -= 5) R(g, p[2], X, k, 1, 1); R(g, SNOW[4], X, top - 1, 1, 3); R(g, SNOW[3], X, top - 1, 1, 1); if (Math.abs(q - m) < 9) { const w = Math.round(Math.sqrt(81 - (q - m) * (q - m))); R(g, p[6], X, f.r * T - 12 - w, 1, w * 2); if (w > 4) R(g, '#ffd070', X, f.r * T - 10 - w, 1, w * 2 - 4); } }
      const k = Math.ceil((m - x0 + 5) * 0.55) + 4; g.fillStyle = 'rgba(' + [1, 3, 5].map((i) => parseInt(air().sky[2].substr(i, 2), 16)).join(',') + ',.5)'; g.beginPath(); g.moveTo(x0 - 6 - X0, f.r * T + 6); g.lineTo(m - X0, f.r * T - k); g.lineTo(x1 + 6 - X0, f.r * T + 6); g.lineTo(x1 - X0, f.r * T + 6); g.lineTo(x1 - X0, (ROWS + LOW) * T); g.lineTo(x0 - X0, (ROWS + LOW) * T); g.lineTo(x0 - X0, f.r * T + 6); g.fill(); disc(g, '#d8b078', m - X0, f.r * T - 12, 6); disc(g, '#ffd88c', m - X0 - 1, f.r * T - 13, 5); R(g, '#8a7aa0', m - X0, f.r * T - 19, 1, 13); R(g, '#8a7aa0', m - X0 - 6, f.r * T - 12, 13, 1);
    }
    for (let y = -M.up; y < ROWS + LOW; y++) for (let x = n * CW - 1; x <= (n + 1) * CW; x++) if (x >= 0 && x < M.w) tileArt(g, M, x, y, (x - n * CW) * T, y * T, dark);
    if (dark) {
      g.globalCompositeOperation = 'source-atop'; R(g, 'rgba(7,10,28,.945)', 0, -M.up * T, c.width, c.height); g.globalCompositeOperation = 'source-over';
      for (let y = -M.up; y < ROWS + LOW; y++) for (let x = Math.max(0, n * CW); x < Math.min(M.w, (n + 1) * CW); x++) { const t = tileAt(M, x, y), X = (x - n * CW) * T, on = t && !M.hid.has(cell(M, x, y)); if (!on || t === 1 && full(M, x, y - 1, true) || M.run.rough && M.run.rough(M, x, y)) continue; for (let q = 0; q < T; q++) { const s = Math.sin((x * T + q) * 0.11) > 0.3 ? 2 : 1; R(g, '#1c2852', X + q, y * T - s, 1, 1); R(g, '#0f1732', X + q, y * T - s + 1, 1, 2); } if (t === 1) { if (!full(M, x - 1, y)) R(g, '#121a38', X, y * T, 1, T); if (!full(M, x + 1, y)) R(g, '#0d1430', X + 15, y * T, 1, T); } }
    }
    M.pieces.set(id, { c: c, at: M.t }); if (M.pieces.size > 18) { let o = null; for (const [k, v] of M.pieces) if (!o || v.at < o[1].at) o = [k, v]; M.pieces.delete(o[0]); }
    return c;
  }
  /* a block changed (a level opened something): its piece is painted again */
  function redraw(M, c0, c1) { for (let n = Math.floor((c0 - 1) / CW); n <= Math.floor(((c1 == null ? c0 : c1) + 1) / CW); n++) { M.pieces.delete(n * 2); M.pieces.delete(n * 2 + 1); } }

  /* ---- THE FAR ROOFS AND THE SKY ---- */
  const SPAN = [230, 270, 320, 380], PAR = [0.05, 0.12, 0.24, 0.42], LIFT = [150, 164, 182, 206], HIGH = [90, 120, 150, 190];
  const farPic = (k, v, dark) => pic('far' + ((cur() || {}).hue || '') + k + '.' + v + (dark ? 'n' : ''), SPAN[k] + 40, HIGH[k] + 160, (g) => {
    const A = air(), s = [0.45, 0.7, 1, 1.5][k], base = HIGH[k], low = mix(A.sky[2], A.sky[3], 0.4), tone = (c) => mix(c, k < 1 ? A.sky[3] : A.sky[2], [0.8, 0.64, 0.5, 0.4][k]);
    let x = -10, i = 0; const n = [0, 0, 0, 0];
    while (x < SPAN[k] + 30) {
      const h = hash(i + v * 13, k + 40), w = Math.round((44 + h % 34) * s), top = base - Math.round((26 + (h >> 4) % 38) * s), p = HOUSE[(h >> 3) % 6], gb = Math.round(w * 0.42), m = x + w / 2, wall = dark ? ['#070b1c', '#080c20', '#090e24', '#0a1028'][k] : tone(p[4]), rf = dark ? wall : tone(p[1]), sn = dark ? ['#0e1530', '#101834', '#121b3a', '#141f42'][k] : mix(SNOW[1], A.sky[3], [0.66, 0.5, 0.36, 0.26][k]), t = Math.max(1, Math.round(4 * s));
      R(g, wall, x + 2 * s, top, w - 4 * s, 400); poly(g, rf, [[x - 3 * s, top + 2], [m, top - gb], [x + w + 3 * s, top + 2]]);
      if (!dark && k > 1) { const e = mix(wall, A.sky[1], 0.3), e2 = mix(rf, A.sky[1], 0.28); for (let q = top + 8; q < top + 260; q += k > 2 ? 6 : 4) R(g, e, x + 2 * s, q, w - 4 * s, 1); for (let q = 6; q < gb; q += k > 2 ? 6 : 4) R(g, e2, m - w / 2 * q / gb, top - gb + q + 2, w * q / gb, 1); R(g, sn, x, top + 1, w, 2); disc(g, sn, m, top - gb * 0.42, 5 * s); disc(g, h % 2 ? mix('#ffd680', low, 0.1) : e, m, top - gb * 0.42, 3.6 * s); R(g, sn, m, top - gb * 0.42 - 4 * s, 1, 8 * s); }
      for (const d of [-1, 1]) for (let q = 0; q < t; q++) line(g, sn, m, top - gb - t + q + 1, m + d * (w / 2 + 4 * s), top + 2 - t + q, 1);
      if (h % 3) { const cx = x + w * 0.68, cw = 8 * s, cy = top - gb * 0.9; R(g, dark ? wall : tone('#b8483c'), cx, cy, cw, gb * 0.8); R(g, sn, cx - 1, cy - t, cw + 2, t); }
      if (h % 4 === 1 && k > 0) { const ax = x + w * 0.25, c = dark ? sn : tone('#5c6c9c'), ay = top - gb - 14 * s; R(g, c, ax, ay, 1, gb + 12 * s); for (let q = 0; q < 3; q++) R(g, c, ax - (6 - q) * s, ay + q * 4 * s, (12 - q * 2) * s, 1); }
      for (let r = 0; r < 5; r++) for (let q = 0; q < 2; q++) { const lit = hash(i * 7 + q, r + v * 3) % 3, ww = Math.round(7 * s), wx = x + w * (q ? 0.6 : 0.2), wy = top + (10 + r * 24) * s; if (!dark && lit) { R(g, mix('#ffd680', low, [0.4, 0.22, 0.1, 0][k]), wx, wy, ww, ww * 1.3); if (k > 1) { R(g, wall, wx + ww / 2, wy, 1, ww * 1.3); R(g, wall, wx, wy + ww * 0.6, ww, 1); } R(g, sn, wx - 1, wy + ww * 1.3, ww + 2, Math.max(1, t / 2)); } else if (dark && lit === 1 && hash(i, r + q * 5 + v) % 9 === 0) R(g, '#5a4a30', wx, wy, Math.max(1, ww / 3), Math.max(1, ww / 3)); }
      x += w - 2 + (h >> 7) % Math.round(10 * s); i++;
    }
    if (!dark && k < 3) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 1 - Math.pow(0.84, 3 - k); R(g, A.sky[3], 0, 0, SPAN[k] + 40, HIGH[k] + 160); }   /* the further, the hazier */
  }, true);
  const starPic = (n) => pic('stars' + n, 512, 300, (g) => { for (let i = 0; i < [70, 130][n]; i++) { const x = hash(i, 61 + n) % 512, y = hash(i, 67 + n * 3) % 300, v = hash(i, 71) % 9; R(g, v < 5 ? '#6f86c8' : v < 8 ? '#b8ccf4' : '#ffffff', x, y, 1, 1); if (v === 8) { R(g, '#6f86c8', x - 1, y, 3, 1); R(g, '#6f86c8', x, y - 1, 1, 3); R(g, '#ffffff', x, y, 1, 1); } } }, true);
  /* slow curtains of light: painted small, now and then, and shown big */
  function curtains(M) {
    if (!M.aur) { M.aur = canvas(116, 48); } const [c, g] = M.aur, A = air(); if (M.aurT != null && M.t - M.aurT < 4) return c; M.aurT = M.t; g.clearRect(0, 0, 116, 48);
    for (let i = 0; i < 3; i++) for (let x = 0; x < 116; x++) { const t = M.t / 160 + i * 2, u = x / 116, y = 8 + i * 5 + 5 * Math.sin(u * 5 + t + i) + 3 * Math.sin(u * 13 - t * 1.4), a = clamp(0.32 + 0.34 * Math.sin(u * 9 + t * 1.7 + i * 2) + 0.24 * Math.sin(u * 31 + t * 3), 0, 1), h = 12 + 8 * Math.sin(u * 7 - t); if (a < 0.03) continue; for (let q = 0; q < h; q += 2) { g.fillStyle = 'rgba(' + A.aur[i] + ',' + (a * 0.8 * (1 - q / h) * (q < 2 ? 0.6 : 1)).toFixed(3) + ')'; g.fillRect(x, y + q, 1, 2); } }
    return c;
  }
  /* the backdrop, in colour or in the dark, on g, whose (0, 0) is the level's left top corner of the picture */
  function backdrop(M, g, dark, ox, y0, h) {
    if (M.run.scene && M.run.scene(M, g, dark, ox, y0, h)) return;   /* a level with a sky of its own, all of it */
    const A = air(), W = B.W, cy = y0 + B.VT, up = cy * 0.12, wake = M.wake;
    if (dark) { const k = g.createLinearGradient(0, y0, 0, y0 + h); k.addColorStop(0, '#010208'); k.addColorStop(0.7, '#050818'); k.addColorStop(1, '#0a0f26'); g.fillStyle = k; } else { const k = g.createLinearGradient(0, cy - 60, 0, cy + 230); A.sky.forEach((c, i) => k.addColorStop([0, 0.25, 0.52, 0.8, 1][i], c)); g.fillStyle = k; } g.fillRect(0, y0, W, h);
    const sx = Math.round((ox * 0.02) % 512), sy = Math.round(cy - 130 - up); if (wake > 0) for (let i = 0; i < 2; i++) { const a = wake * (i ? clamp(M.glow * 1.5, 0, 1) : 1) * (dark ? 0.95 : 0.8); if (a > 0.02) { g.globalAlpha = a; for (let x = -sx; x < W; x += 512) g.drawImage(starPic(i), x, sy); if (B.VT) for (let x = -sx - 200; x < W; x += 512) g.drawImage(starPic(i), x, sy - 300); } }
    const la = Math.min(1, wake * (0.3 + 0.7 * M.glow) + (M.burst || 0)) * (dark ? 0.75 : 1); if (la > 0.02 && !B.lite) { g.globalAlpha = la; g.imageSmoothingEnabled = true; g.drawImage(curtains(M), -8, Math.round(cy - 40 - up - B.VT * 0.4), W + 16, 150 + B.VT * 0.3); g.imageSmoothingEnabled = false; } g.globalAlpha = 1;
    const own = M.run.sky && M.run.sky(M, g, dark, ox, cy, y0, h);   /* sky returns true: the level has its own distance, no far roofs */
    if (!own) for (let k = B.lite ? 1 : 0; k < 4; k++) { const s = SPAN[k], p = ox * PAR[k], y = Math.round(cy + LIFT[k] - HIGH[k] - cy * [0.1, 0.16, 0.26, 0.42][k] + (k > 1 ? 10 : 0)); for (let n = Math.floor((p - 40) / s); n * s - p < W; n++) g.drawImage(farPic(k, ((n % 4) + 4) % 4, dark), Math.round(n * s - p), y); const f = y + HIGH[k] + 158; if (f < y0 + h) R(g, dark ? '#080c1e' : mix(A.sky[2], A.sky[1], 0.4), 0, f, W, y0 + h - f); }
    /* mist in the deep: how far down it goes, nobody knows */
    const q = g.createLinearGradient(0, 150, 0, 250); q.addColorStop(0, dark ? 'rgba(4,6,18,0)' : 'rgba(' + parseInt(A.sky[1].substr(1, 2), 16) + ',' + parseInt(A.sky[1].substr(3, 2), 16) + ',' + parseInt(A.sky[1].substr(5, 2), 16) + ',0)'); q.addColorStop(1, dark ? '#040612' : A.sky[1]); g.globalAlpha = 0.85; g.fillStyle = q; g.fillRect(0, 150, W, Math.max(0, y0 + h - 150)); g.globalAlpha = 1;
  }

  /* ---- THINGS THE LIGHT FINDS. art(g, v, w): painted once, in colour, in a box of w by h, standing on its lower edge; live(g, o, x, y, M): what moves (x, y: its foot); o.t: frames since the light found it ---- */
  const FIND = {};
  function find(n, o) { FIND[n] = Object.assign({ w: 16, h: 16 }, o); }
  const HUES = ['#e8605a', '#5a90e8', '#4cb884', '#f0b040', '#b078e0', '#f088b4', '#58c0c4', '#f4ecdc'];
  const poleSnow = (g, x, y, w) => { oval(g, SNOW[2], x, y + 1, w, 2); oval(g, SNOW[0], x, y, w, 2); };
  find('antenna', { w: 40, h: 58, ring: 1, art: (g) => { R(g, '#8494bc', 19, 4, 2, 54); R(g, '#d4e2fa', 19, 4, 1, 54); for (let i = 0; i < 4; i++) { const n = 18 - i * 3; R(g, '#8494bc', 20 - n, 8 + i * 6, n * 2, 2); R(g, '#d4e2fa', 20 - n, 8 + i * 6, n * 2, 1); for (const d of [-1, 1]) R(g, SNOW[0], 20 + d * n - 1, 7 + i * 6, 2, 1); } line(g, '#8494bc', 20, 36, 10, 57, 1); line(g, '#8494bc', 20, 36, 30, 57, 1); disc(g, '#ff7a6a', 20, 3, 2); } });
  find('dish', { w: 30, h: 30, art: (g) => { R(g, '#7c8cb4', 14, 16, 3, 14); line(g, '#7c8cb4', 15, 24, 8, 29, 2); line(g, '#7c8cb4', 15, 24, 23, 29, 2); poly(g, '#7484b0', [[3, 6], [12, 1], [24, 12], [22, 22], [12, 18]]); poly(g, '#e8f0fe', [[3, 6], [10, 2], [22, 13], [21, 21], [11, 16]]); poly(g, '#a8bce4', [[6, 9], [18, 17], [21, 21], [11, 16]]); line(g, '#5c6c94', 13, 11, 24, 5, 1); disc(g, '#ffcc50', 25, 4, 2); } });
  find('vane', { w: 30, h: 40, art: (g) => { R(g, '#6c7ca8', 14, 14, 2, 26); R(g, '#c4d4f4', 14, 14, 1, 26); R(g, '#6c7ca8', 6, 24, 18, 1); text(g, 'N', 5, 28, '#c4d4f4', 7, false); text(g, 'S', 25, 28, '#c4d4f4', 7, false); }, live: (g, o, x, y) => { const s = Math.cos((o.t < 90 ? o.t * o.t / 700 * (1 - o.t / 100) * 9 : 0) + Math.sin(B.frame / 60) * 0.3), c = pic('cock', 24, 18, (q) => { poly(q, '#f0b040', [[1, 4], [6, 9], [12, 9], [17, 3], [20, 3], [20, 8], [16, 15], [7, 15], [2, 12]]); poly(q, '#ffdc80', [[1, 4], [6, 9], [12, 9], [12, 11], [6, 11]]); R(q, '#e8504a', 17, 0, 3, 3); R(q, '#e87a30', 20, 5, 3, 2); R(q, O, 18, 4, 1, 1); R(q, '#b87820', 10, 15, 2, 3); }); g.save(); g.translate(Math.round(x), Math.round(y - 38)); g.scale(Math.abs(s) < 0.15 ? 0.15 : s, 1); g.drawImage(c, -12, -12); g.restore(); } });
  find('snowman', { w: 26, h: 34, art: (g) => { disc(g, SNOW[3], 13, 25, 9); disc(g, SNOW[1], 12, 24, 8); disc(g, SNOW[0], 10, 22, 4); disc(g, SNOW[3], 13, 11, 6); disc(g, SNOW[0], 12, 10, 5); R(g, O, 10, 9, 2, 2); R(g, O, 15, 9, 2, 2); poly(g, '#f08a3a', [[13, 11], [20, 13], [13, 14]]); R(g, '#e8504a', 7, 15, 12, 3); R(g, '#e8504a', 16, 17, 3, 7); for (const q of [21, 26]) R(g, O, 12, q, 2, 2); line(g, '#8a5a3c', 4, 22, 0, 15, 1); line(g, '#8a5a3c', 21, 22, 25, 14, 1); R(g, '#3c4a80', 8, 1, 10, 5); R(g, '#3c4a80', 5, 5, 16, 2); } });
  find('skylight', { w: 36, h: 18, ring: 1, art: (g) => { poly(g, '#5c6c9c', [[0, 18], [6, 2], [30, 2], [36, 18]]); poly(g, '#ffcf6c', [[3, 17], [8, 4], [17, 4], [17, 17]]); poly(g, '#ffcf6c', [[19, 17], [19, 4], [28, 4], [33, 17]]); poly(g, '#fff2bc', [[5, 12], [8, 4], [17, 4], [17, 7]]); poly(g, '#fff2bc', [[19, 7], [19, 4], [28, 4], [30, 9]]); poleSnow(g, 18, 2, 14); } , glow: [0, -8, 34, 'rgba(255,214,120,.6)', 0.7] });
  find('pots', { w: 26, h: 16, art: (g) => { for (let i = 0; i < 3; i++) { const h = [12, 15, 10][i]; R(g, '#a8503c', 1 + i * 9, 16 - h, 7, h); R(g, '#e08058', 1 + i * 9, 16 - h, 2, h); R(g, '#c86848', i * 9, 16 - h, 9, 2); R(g, SNOW[0], i * 9, 15 - h, 9, 2); } } });
  find('birdhouse', { w: 18, h: 40, art: (g) => { R(g, '#8a5a3c', 8, 16, 3, 24); R(g, '#e8605a', 3, 6, 13, 12); R(g, '#f49080', 3, 6, 3, 12); disc(g, O, 9, 12, 2.4); R(g, '#8a5a3c', 8, 16, 4, 1); poly(g, SNOW[1], [[0, 8], [9, 0], [18, 8], [16, 9], [9, 3], [2, 9]]); } });
  find('crate', { w: 22, h: 18, art: (g) => { R(g, '#8a5638', 0, 3, 22, 15); R(g, '#c88a54', 1, 4, 20, 3); R(g, '#b07444', 1, 8, 20, 3); R(g, '#c88a54', 1, 12, 20, 3); R(g, '#6a4030', 2, 4, 2, 13); R(g, '#6a4030', 18, 4, 2, 13); R(g, SNOW[2], 0, 3, 22, 2); R(g, SNOW[0], 0, 1, 22, 3); } });
  find('bucket', { w: 14, h: 14, art: (g) => { poly(g, '#8494bc', [[1, 3], [13, 3], [11, 14], [3, 14]]); poly(g, '#d4e2fa', [[2, 3], [6, 3], [6, 14], [4, 14]]); oval(g, SNOW[0], 7, 3, 6, 2); } });
  /* a very small pair of boots, side by side */
  find('boots', { w: 14, h: 9, art: (g) => { for (const x of [0, 7]) { R(g, '#e87a30', x + 1, 0, 4, 6); R(g, '#ffb060', x + 1, 0, 1, 6); R(g, '#e87a30', x + 1, 5, 6, 3); R(g, '#8a3c20', x + 1, 8, 6, 1); R(g, '#fff4dc', x + 1, 0, 4, 1); } } });
  find('post', { w: 16, h: 48, art: (g) => { R(g, '#4a5a8c', 6, 8, 4, 40); R(g, '#8ca4d8', 6, 8, 1, 40); R(g, '#4a5a8c', 4, 44, 8, 4); R(g, '#4a5a8c', 3, 6, 10, 3); poleSnow(g, 8, 5, 5); } });
  /* somebody asleep under a blanket of snow: it goes up and down */
  find('bump', { w: 44, h: 20, art: (g, v) => { oval(g, SNOW[3], 22, 20, 21, 15); oval(g, SNOW[1], 21, 20, 19, 14); oval(g, SNOW[0], 16, 13, 9, 5); const c = HUES[v % 7]; oval(g, c, 35, 15, 6, 5); R(g, '#f4ecdc', 29, 16, 12, 3); disc(g, '#f4ecdc', 39, 9, 2.4); }, live: (g, o, x, y) => { const u = (B.frame + o.v * 40) % 150; if (u < 90) text(g, u % 60 < 30 ? 'z' : 'Z', x + 16 + u / 9, y - 22 - u / 4, 'rgba(220,235,255,' + (1 - u / 90).toFixed(2) + ')', 8 + (u >> 4), false); }, breathe: 1 });
  /* fairy lights and washing: between two poles, `w` columns apart */
  const sag = (u, w) => Math.round(4 * u * (1 - u) * (4 + w / 22));
  const GAR = { shirt: (g, c) => { poly(g, c, [[3, 0], [13, 0], [16, 5], [13, 7], [12, 5], [12, 16], [4, 16], [4, 5], [3, 7], [0, 5]]); R(g, 'rgba(255,255,255,.35)', 4, 1, 2, 14); }, sock: (g, c) => { poly(g, c, [[5, 0], [10, 0], [10, 9], [14, 12], [14, 15], [7, 15], [5, 12]]); R(g, '#f4ecdc', 5, 0, 5, 2); }, pants: (g, c) => { poly(g, c, [[3, 0], [13, 0], [14, 16], [9, 16], [8, 5], [7, 16], [2, 16]]); R(g, 'rgba(255,255,255,.3)', 4, 1, 2, 14); }, sheet: (g, c) => { R(g, c, 0, 0, 16, 16); R(g, 'rgba(255,255,255,.4)', 0, 0, 3, 16); R(g, 'rgba(30,20,80,.18)', 8, 0, 2, 16); }, mitten: (g, c) => { disc(g, c, 8, 6, 5); disc(g, c, 13, 8, 2); R(g, '#f4ecdc', 5, 10, 7, 5); } }, GN = Object.keys(GAR);
  const garment = (i) => { const n = GN[i % 5], c = HUES[(i * 3 + 1) % 8]; return pic('gar' + n + c, 16, 16, (g) => GAR[n](g, c)); };
  const lineArt = (kind) => ({ w: 0, h: 46, wide: 1, art: (g, v, W) => { for (const x of [4, W - 6]) { R(g, '#6c5a7c', x, 6, 3, 40); R(g, '#b0a0cc', x, 6, 1, 40); poleSnow(g, x + 1, 5, 4); } for (let x = 5; x < W - 5; x++) R(g, '#c4d0ec', x, 9 + sag((x - 5) / (W - 10), W), 1, 1); if (kind === 'wash') for (let i = 0, x = 14; x < W - 22; x += 19, i++) g.drawImage(garment(v + i), x, 8 + sag((x + 3) / (W - 10), W)); else for (let x = 12, i = 0; x < W - 8; x += 9, i++) R(g, HUES[(i + v) % 7], x, 11 + sag((x - 5) / (W - 10), W), 3, 4); },
    live: (g, o, x, y, M) => { const W = o.w, x0 = x - W / 2, y0 = y - 46; if (kind === 'wash') return; for (let q = 12, i = 0; q < W - 8; q += 9, i++) if ((i + (B.frame >> 4)) % 3) { const c = HUES[(i + o.v) % 7]; B.glowDisc(x0 + q + 1, y0 + 13 + sag((q - 5) / (W - 10), W), 7, c, 0.4); } } });
  find('wash', lineArt('wash')); find('lights', lineArt('lights'));
  find('smoke', { w: 8, h: 2, still: 1, live: (g, o, x, y) => { B.glowDisc(Math.round(x), Math.round(y - 2), 14, 'rgba(255,170,90,.6)', 0.4 + 0.1 * Math.sin(B.frame / 20)); for (let i = 0; i < 6; i++) { const u = ((B.frame * 0.35 + i * 16 + hash(o.x, 1) % 90) % 96) / 96; g.globalAlpha = 0.5 * (1 - u) * Math.min(1, o.t / 60); disc(g, i % 2 ? '#d4c8ec' : '#eef0fc', x + Math.sin(u * 5 + i + o.x) * 5 + u * 12, y - 4 - u * 46, 2 + u * 5); } g.globalAlpha = 1; } });

  /* something of a level's own to stand on (from above only), and it carries him: f(m, t) moves it. home: an owl brings him back to it while it is under way */
  function pad(M, x, y, w, f, o) { const m = Object.assign({ kind: 'pad', ride: 'moon', own: true, x: x, y: y, x0: 0, y0: 0, w: w, h: 6, dx: 0, dy: 0, off: false, f: f || (() => {}) }, o); M.tw.movers.push(m); M.tw.on = true; return m; }

  /* THE OWLS: round as a snowball, with orange earmuffs. Poses: sit, shh (one wing at the beak), shut (asleep), back (turned away), wide, fly0, fly1 */
  const FEAT = [['#c4b4e4', '#9c88cc', '#f0e8ff'], ['#e8d4b0', '#c0a070', '#fff6e0'], ['#a8c4e8', '#7898cc', '#e8f4ff']];
  const owlPic = (p, v) => pic('owl' + p + v, 34, 26, (g) => { const [c, d, h] = FEAT[v % 3], fly = p === 'fly0' ? -1 : p === 'fly1' ? 1 : 0;
    if (fly) for (const s of [-1, 1]) poly(g, d, [[17 + s * 7, 10], [17 + s * 16, 10 + fly * 8], [17 + s * 15, 15 + fly * 7], [17 + s * 7, 19]]);
    disc(g, d, 17, 15, 10); disc(g, c, 16.5, 14.5, 9); if (p === 'back') { for (let y = 0; y < 3; y++) for (let x = -1; x < 2; x++) R(g, d, 16 + x * 5 + (y % 2) * 2, 11 + y * 4, 2, 1); }
    else { oval(g, h, 17, 19, 6, 5); for (let i = 0; i < 3; i++) R(g, c, 13 + i * 3, 18 + (i % 2) * 2, 2, 1); const e = p === 'shut'; for (const s of [-1, 1]) { disc(g, h, 17 + s * 4, 12, 4); if (e) R(g, d, 17 + s * 4 - 2, 12, 5, 1); else { disc(g, '#ffd84a', 17 + s * 4, 12, 3); R(g, O, 16 + s * 4, p === 'wide' ? 11 : 10, 2, p === 'wide' ? 3 : 4); R(g, '#ffffff', 16 + s * 4, p === 'wide' ? 11 : 10, 1, 1); } } poly(g, '#f08a3a', [[15, 14], [19, 14], [17, 18]]); }
    for (let x = -9; x <= 9; x++) R(g, x < 0 ? '#e07a2c' : '#a8501c', 17 + x, Math.round(12 - Math.sqrt(100 - x * x) * 1.05 + (Math.abs(x) > 7 ? 1 : 0)) , 1, 2); for (const s of [-1, 1]) { oval(g, '#c8641c', 17 + s * 10, 12, 3, 5); oval(g, '#ff9a3c', 17 + s * 10, 11, 2, 4); } if (p !== 'back' && !fly) { }
    if (p === 'shh') { poly(g, d, [[24, 14], [27, 20], [18, 17], [16, 14], [19, 13]]); poly(g, c, [[24, 15], [26, 19], [19, 16], [18, 14]]); } else if (!fly) for (const s of [-1, 1]) oval(g, d, 17 + s * 8, 17, 2, 5);
    if (!fly) { R(g, '#f08a3a', 13, 24, 3, 2); R(g, '#f08a3a', 18, 24, 3, 2); } });
  find('owl', { w: 34, h: 26, still: 1, pose: (o) => (o.pose ? o.pose : o.sleep && o.t > 60 ? 'shut' : o.t < 14 ? 'wide' : o.t < 100 ? 'shh' : (B.frame + o.x) % 200 < 7 ? 'shut' : 'sit'), pic: (o) => owlPic(o.lit ? FIND.owl.pose(o) : 'back', o.v), on: (M, o) => { if (!o.mute) say(o.x, o.y - 34, 'SHHH', '#ffc890', 50, 10); } });

  /* ---- SAME: he copies everything, three beats later ---- */
  function sameDraw(g, x, y, S) {
    const sq = S.sq > 0 ? (S.sq > 5 ? 2 : 1) : 0, d = S.face < 0 ? -1 : 1, by = y - (S.up || 0); x = Math.round(x);
    for (const w of [-8, -1, 7]) { const wy = by - 3 + (S.g ? 0 : 1); disc(g, O, x + w + 0.5, wy, 3.6); disc(g, '#5a5a70', x + w + 0.5, wy, 2.4); R(g, '#c9c5cf', x + w + ((S.t || 0) >> 3) % 2, wy - 1, 1, 1); }
    const top = by - 18 + sq, bh = 14 - sq; R(g, O, x - 12, top, 24, bh); R(g, O, x - 11, top - 1, 22, bh + 1); R(g, '#e8eef4', x - 11, top + 1, 22, bh - 2); R(g, '#ffffff', x - 11, top, 22, 2); R(g, '#b4c0d0', x - 11, by - 7, 22, 2); R(g, '#8b98ac', d > 0 ? x - 11 : x + 9, top + 2, 2, bh - 4); R(g, '#f08a3a', x - 11, by - 8, 22, 2);
    R(g, '#3f78c8', x - 12, by - 9, 24, 4); R(g, '#78a8ec', x - 12, by - 9, 24, 1); if (S.loose) R(g, '#3f78c8', x - d * 13, by - 6, 3, 10); else R(g, '#3f78c8', x - d * 12 - 2, by - 7, 4, 6 + Math.round(Math.sin(B.frame / 12)));
    const blink = !S.stay && B.frame % 170 < 6; for (const q of [-4.5, 4.5]) { const ex = x + q + d * 3, ey = top + 5; disc(g, O, ex, ey, 4.6); disc(g, '#fff6c0', ex, ey, 3.6); if (!blink) { const px = Math.round(ex + d * 1.2) - (d < 0 ? -1 : 1); R(g, O, px, ey - 1, 2, 3); R(g, '#ffffff', px, ey - 1, 1, 1); } else R(g, '#c4cede', ex - 3, ey - 3, 7, 5); }
    line(g, O, x - d * 8, top, x - d * 10, top - 8 + Math.sin(B.frame / 14) * 1.2, 1); disc(g, '#8fe8ff', x - d * 10, top - 9, 1.8);
  }
  const under = (x, f) => B.solid(Math.floor(x / T), Math.floor((f + 4) / T)) || B.tileAt(Math.floor(x / T), Math.floor((f + 4) / T)) === 7;
  const beside = (M) => { const S = M.same, P = B.P; return !!(S && S.met && Math.abs(S.x + S.shx - P.x - 5) < 30 && Math.abs(S.f - P.y - P.h) < 14); };
  function sameTick(M) {
    const S = M.same, P = B.P; if (!S) return; S.t++; if (S.sq > 0) S.sq--; if (S.heart > 0) S.heart--;
    if (!S.met) { if (P.x + 5 > S.x - 10 && P.onGround && !P.dead) { S.met = 1; say(S.x, S.f - 28, 'BEEP!', '#8fe8ff', 50); tone(880, 0.12, 'square', 0.03); } else return; }
    const L = S.q[S.q.length - 1], st = M.stamp; M.stamp = 0;
    if (S.on) { S.x = S.on.x + S.ox; S.f = S.on.y; S.g = 1; }   /* on something that moves */
    if (S.stay) {   /* he stays, and does his stamping from over there; and he remembers where Kinan went */
      if (!P.dead && !M.lift && (!L || Math.abs(L.x - P.x - 5) + Math.abs(L.f - P.y - P.h) > 1.5)) S.q.push({ x: P.x + 5, f: P.y + P.h, g: P.onGround ? 1 : 0, face: P.face || 1 }); if (S.q.length > 9000) S.q.splice(0, 3000);
      if (st) S.echo.push(M.t + LAG); if (S.echo.length) { const u = S.echo[0] - M.t; S.up = u < 16 && u > 0 ? Math.round(Math.sin(u / 16 * 3.14) * 13) : 0; if (u === 16) tone(523, 0.08, 'square', 0.025, 300); if (u <= 0) { S.echo.shift(); S.up = 0; S.sq = 8; sameStamp(M, S.x, S.f); } } return;
    }
    if (!P.dead && !M.lift) S.q.push({ x: P.x + 5, f: P.y + P.h, g: P.onGround ? 1 : 0, face: P.face || 1, st: st, j: S.lg && !P.onGround && P.vy < -1 ? 1 : 0 }); S.lg = P.onGround;
    let n = S.q.length > LAG ? 1 : 0; if (S.run) { n = clamp(Math.ceil((S.q.length - LAG) / 26), 2, 40); if (S.q.length <= LAG + 1) { S.run = 0; n = 1; S.heart = 60; } if (S.t % 5 === 0) { tone(300 + S.t % 3 * 60, 0.03, 'square', 0.012); B.dust(S.x, S.f, 1, 'rgba(230,242,255,.8)'); } }
    while (n-- > 0 && S.q.length > (S.run ? LAG : LAG)) {
      const r = S.q.shift(), g0 = S.g; S.x = r.x; S.f = r.f; S.g = r.g; S.face = r.face; if (r.g && !g0) S.sq = 8; if (r.j && !S.run) tone(523, 0.08, 'square', 0.02, 300); if (r.g) print(M, S.x, S.f, 1); if (r.st) { S.sq = 8; sameStamp(M, r.x, r.f); }
    }
    /* side by side, not one behind the other; never out over an edge */
    const near = Math.abs(S.x - P.x - 5) < 15 && Math.abs(S.f - P.y - P.h) < 12 && P.onGround && Math.abs(P.vx) < 0.4; let to = 0; if (near) for (const d of [-(P.face || 1), P.face || 1]) { const X = P.x + 5 + d * 22; if (under(X, S.f) && under(X + d * 9, S.f) && !B.solid(Math.floor((X + d * 9) / T), Math.floor((S.f - 8) / T))) { to = X - S.x; break; } } S.shx += clamp(to - S.shx, -2, 2);
  }
  function sameStamp(M, x, f) { M.stats.same++; ring(M, x, f, { max: REACH2, c: '143,232,255', who: 'same' }); say(x, f - 34, 'SAME.', '#8fe8ff', 44); }
  function stay(M) { const S = M.same; S.stay = 1; S.x += S.shx; S.shx = 0; S.q = []; S.echo = []; S.run = 0; S.sq = 8; S.heart = 40; M.stats.stay++; say(B.P.x + 5, B.P.y - 16, 'STAY.', '#fffbe0', 40); tone(660, 0.1, 'triangle', 0.06, 440); B.haptic(8); if (M.run.stay) M.run.stay(M, S); }
  function come(M) { const S = M.same; if (M.run.come && M.run.come(M, S)) return; S.stay = 0; S.run = 1; S.echo = []; S.up = 0; M.stats.come++; say(B.P.x + 5, B.P.y - 16, 'COME!', '#fffbe0', 40); tone(440, 0.1, 'triangle', 0.06, 720); tone(880, 0.14, 'square', 0.02, 1175); }
  function kicked(M) { const S = M.same, d = B.P.face || 1; if (M.run.kick && M.run.kick(M, d)) return; if (!M.canStay || !S || !S.met || M.lift || M.pan) return; if (S.stay) come(M); else if (beside(M) && S.g) stay(M); }

  /* ---- SOUND. Every new thing the light finds is the next note of the walking song (nobody has told him yet) ---- */
  const SONG = [67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 69, 67, 72, 67, 64, 67, 64];
  const tone = (f, len, type, vol, slide) => B.AudioSys.tone(f, len, { type: type || 'triangle', vol: vol || 0.08, slide: slide || f });
  const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const chime = (m, v) => { const f = midi(m); tone(f, 0.7, 'sine', 0.09 * v); tone(f * 2, 0.4, 'triangle', 0.025 * v); tone(f * 4.01, 0.16, 'sine', 0.02 * v); };
  /* the tune: silent, or it comes up slowly. The silence is only ever asked for a second ahead (pre asks again), so it can't outlive the level */
  function music(on) { const M = cur(), A = B.AudioSys; if (!A || !A.music || !A.ctx) return; const g = A.music.gain, t = A.ctx.currentTime; try { if (M.vol == null) M.vol = g.value; if (on ? M.loudNow : 0) return; g.cancelScheduledValues(t); g.setValueAtTime(0.0001, t); if (on) { M.loudNow = 1; g.linearRampToValueAtTime(M.vol, t + 4); } else g.setValueAtTime(M.vol, t + 1.2); } catch (e) { } }
  function say(x, y, w, c, t, z) { const M = cur(); if (M.words.length > 8) M.words.shift(); M.words.push({ x: x, y: y, w: w, c: c || '#fffbe0', t: 0, len: t || 60, z: z || 12 }); }
  /* cue(k): talk row k of this level now; again: also if it was said before. soon(k): it waits until nobody else is talking */
  function cue(k, again) { const M = cur(), t = B.L.talk && B.L.talk.find((q) => q.cue === k || Math.round(q.x / T) === M.cues + 4 * k); if (!t || M.said[k] && !again) return false; M.said[k] = 1; t.cue = k; t.x = B.P.x - 40; t.done = false; return true; }
  function soon() { const M = cur(); for (const k of arguments) if (!M.said[k] && !M.cq.includes(k)) M.cq.push(k); }

  /* ---- THE PAINT ---- */
  const pt = (M, c, r) => (c < 0 || c >= M.w || r < -M.up || r >= ROWS + LOW ? 0 : M.pt[(r + M.up) * M.w + c]);
  const lit = (x, y) => { const M = cur(); return !!pt(M, Math.floor(x / T), Math.floor(y / T)); };
  /* a stamp: a ring of light from (x, y). o: { max: how far, v: px a frame, c: 'r,g,b', who } */
  function ring(M, x, y, o) { const q = Object.assign({ x: x, y: y - 4, r: 6, max: REACH, v: 5.4, c: '210,236,255', n: 0, f: 0 }, o); q.todo = M.finds.filter((f) => !f.lit && dist(f, q.x, q.y) < q.max).sort((a, b) => dist(a, q.x, q.y) - dist(b, q.x, q.y)); q.ears = M.ears.slice(); M.rings.push(q); if (M.run.ring) M.run.ring(M, q); return q; }
  const dist = (o, x, y) => Math.hypot(Math.max(0, Math.abs(o.x - x) - o.w / 2), Math.max(0, y - o.y, o.y - o.h - y));
  function paintDisc(M, x, y, r) {
    const g = M.mg, s = soft(1); const e = r + 7; g.drawImage(s, (x - e) / Q, (y - e) / Q + M.mu * T / Q, e * 2 / Q, e * 2 / Q); unfresh(M, x - e, y - e, x + e, y + e);
    const r1 = r - 5, a = Math.floor((x - r1) / T), b = Math.floor((x + r1) / T), c = Math.floor((y - r1) / T), d = Math.floor((y + r1) / T); for (let q = c; q <= d; q++) for (let p = a; p <= b; p++) if (Math.hypot(p * T + 8 - x, q * T + 8 - y) < r1) mark(M, p, q);
  }
  function mark(M, c, r) { if (c < 0 || c >= M.w || r < -M.up || r >= ROWS + LOW) return; const i = (r + M.up) * M.w + c; if (M.pt[i] || M.fresh.has(i)) return; M.pt[i] = 1; if (r >= 0 && r < ROWS && !M.cols[c]) { M.cols[c] = 1; M.nc++; } }
  function unfresh(M, x0, y0, x1, y1) { if (!M.fresh.size) return; for (const i of M.fresh) { const c = i % M.w, r = Math.floor(i / M.w); if ((c + 1) * T > x0 && c * T < x1 && (r - M.up + 1) * T > y0 && (r - M.up) * T < y1) M.mg.clearRect(c * T / Q, (r - M.up + M.mu) * T / Q, T / Q, T / Q); } }
  /* new snow is gone from here: now it takes colour */
  function clear(M, c0, r0, c1, r1) { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) M.fresh.delete((r + M.up) * M.w + c); }
  /* the yellow ring paints from top to bottom, with a loose edge where it began and where it ends */
  function paintBox(M, Y, x0, x1) {
    const g = M.mg, E = Y.e || (Y.e = []); g.fillStyle = '#fff'; for (let i = 0; i * 2 < M.mask.height; i++) { const y = i * 2 * Q - M.mu * T, d = clamp(Math.abs(y - B.camY - 110), 0, 225), v = 18 + 11 * Math.sin(y / 31) + 5 * Math.sin(y / 11) + hash(i, 9) % 4, l = E[i] == null ? Y.x0 + v : E[i], r = Math.min(Y.x1 - v, x1 - 230 + Math.sqrt(52900 - d * d)); if (r > l) { g.fillRect(l / Q - 1, i * 2, (r - l) / Q + 1, 2); E[i] = r; } }
    unfresh(M, x0 - 99, -9999, x1 + 99, 9999); for (let c = Math.floor(x0 / T); c <= Math.floor((Math.min(x1, Y.x1 - 36) - 1) / T); c++) for (let r = -M.up; r < ROWS + LOW; r++) mark(M, c, r); for (const o of M.finds) if (!o.lit && o.x < x1 && o.x > x0 - 60) found(M, o, null);
  }
  function found(M, o, q) { if (o.lit) return; o.lit = 1; o.t = 0; o.pop = 18; M.stats.found++; const K = FIND[o.k]; if (!K.still || K.on) { M.notes.push(SONG[M.note++ % SONG.length] + (q ? Math.min(12, (q.n++ >> 2) * 12) : 0)); if (M.note % SONG.length === 0) M.notes.push(0, 0, 0); } if (K.on) K.on(M, o); if (o.on) o.on(M, o, q); if (M.run.found) M.run.found(M, o, q); }
  /* the ground nearest to (x, y), or null */
  function floorAt(x, y) { const c = Math.floor(x / T), r0 = Math.floor(y / T); for (let k = 0; k < 9; k++) for (const s of [k, -k]) if (B.solid(c, r0 + s) && !B.solid(c, r0 + s - 1)) return (r0 + s) * T; return null; }
  function ringsTick(M) {
    for (const q of M.rings) {
      if (q.f) { q.f++; continue; } q.r = Math.min(q.max, q.r + q.v); paintDisc(M, q.x, q.y, q.r); while (q.todo.length && dist(q.todo[0], q.x, q.y) < q.r) found(M, q.todo.shift(), q);
      q.ears = q.ears.filter((e) => { if (Math.hypot(e.x - q.x, e.y - q.y) > q.r) return true; e.hear(q, e); return false; });
      if (q.first) { M.wake = clamp(q.r / q.max, M.wake, 1); M.burst = M.wake * 0.8; }
      /* the front throws up the snow it runs through */
      for (const d of [-1, 1]) { const x = q.x + d * q.r, y = floorAt(x, q.y); if (y != null && Math.abs(y - q.y) < 70 && seen(x, 1) && !B.lite) for (let i = 0; i < 3; i++) B.part(x + (i - 1) * 3, y - 2, { vx: d * (0.3 + i * 0.35), vy: -1.2 - (hash(q.r * 7 | 0, i) % 18) / 10, g: 0.09, life: 20 + i * 5, size: 1 + (i === 1 ? 1 : 0), color: i ? '#ffffff' : 'rgba(' + q.c + ',1)' }); }
      if (q.r >= q.max) q.f = 1;
    }
    M.rings = M.rings.filter((q) => q.f < 16);
  }
  function slam(x, y) {
    const M = cur(); if (!M || M.lift) return; M.stats.slams++; M.slamAt = M.t; if (M.run.slam && M.run.slam(M, x, y)) return;
    if (M.fresh.has(cell(M, Math.floor(x / T), Math.floor((y - 4) / T)))) { say(x, y - 30, 'Fff.', '#a8bce4', 44); tone(90, 0.2, 'sine', 0.05, 60); return; }
    M.stamp = 1; tone(98, 0.5, 'sine', 0.16, 49); tone(392, 0.9, 'triangle', 0.05, 784); B.haptic(14);
    if (M.asleep) { M.asleep = 0; ring(M, x, y, { max: 25 * T, v: 3.1, first: 1 }); B.freeze(7); B.shake(4); music(1); } else ring(M, x, y, { max: (B.easy ? 11 : 9) * T });
  }
  /* the yellow ring: his own voice, on its way to somebody who isn't listening */
  function yellowTick(M) {
    const Y = M.yel, P = B.P; if (!Y || Y.done) return; if (!Y.on) { if (P.x + 5 < Y.x || Y.row != null && P.y + P.h > (Y.row + 1) * T || !P.onGround || P.dead || M.lift || M.pan) return; Y.on = 1; Y.t = 0; Y.f = Math.max(Y.x0, B.camX - 40); }
    Y.t++; const u = Y.f; Y.f = Math.min(Y.x1 + 290, Y.f + (Y.t < 24 ? 0 : 6.4)); if (Y.f > u) paintBox(M, Y, u - 46, Y.f - 46); if (Y.t % 9 === 0 && Y.t < 140) tone(520 + hash(Y.t, 3) % 500, 0.05, 'square', 0.012); if (Y.t === 24) { tone(196, 1.6, 'triangle', 0.09, 392); if (M.run.yellow) M.run.yellow(M, Y); }
    if (Y.f >= Y.x1 + 290) { Y.out = (Y.out || 0) + 1; if (Y.t > 210) Y.done = 1; }
  }

  /* ---- KIND THINGS: an owl brings back whoever falls; the meter; footprints ---- */
  function safeTick(M) {
    const P = B.P; if (P.onGround && !P.dead && !P.rideM && !M.lift) { const c = Math.floor((P.x + 5) / T), r = Math.floor((P.y + P.h + 3) / T), ok = (x) => B.solid(x, r) || B.tileAt(x, r) === 7; if (ok(Math.floor(P.x / T)) && ok(Math.floor((P.x + P.w - 1) / T))) { const two = ok(c - 1) && ok(c + 1); if (two || !M.safe || Math.abs(M.safe.x - P.x) > 3 * T || Math.abs(M.safe.y - P.y) > 2 * T) M.safe = { x: two ? P.x : c * T + 3, y: r * T - P.h }; } }
    if (P.onGround && P.rideM && P.rideM.home) { const m = P.rideM; M.safe = { m: m, x: m.x + m.w / 2 - 5, y: m.y - P.h }; } if (M.safe && M.safe.m) { const m = M.safe.m; M.safe.x = m.x + m.w / 2 - 5; M.safe.y = m.y - P.h; if (M.lift && M.lift.fall) { M.lift.x1 = M.safe.x; M.lift.y1 = M.safe.y; } }
    if (M.lift) { const F = M.lift, n = F.n, u = Math.min(1, ++F.t / n), e = u * u * (3 - 2 * u); P.x = F.x0 + (F.x1 - F.x0) * e; P.y = F.y0 + (F.y1 - F.y0) * e - Math.sin(u * 3.1416) * F.h; P.vx = P.vy = 0; P.slam = null; P.onGround = false; P.rideM = null; if (F.t % 14 === 1) tone(150, 0.12, 'sine', 0.05, 90); if (u >= 1) { M.lift = null; P.vy = 0.5; M.owlOff = { x: P.x + 5, y: P.y - 12, t: 0 }; if (F.fall) say(P.x + 5, P.y - 40, 'Shhh.', '#ffc890', 50); if (M.run.again) M.run.again(M); } return; }
    if (P.dead || !M.safe || P.onGround) return; const c = Math.floor((P.x + 5) / T); let floor = false; for (let r = Math.floor(P.y / T); r < ROWS && !floor; r++) floor = B.solid(c, r) || B.tileAt(c, r) === 7; if (!floor) for (const m of M.tw.movers) if (!m.off && m.y > P.y && P.x + P.w > m.x - 20 && P.x < m.x + m.w + 20) floor = true;
    if (P.y > 206 || !floor && P.vy > 0 && P.y > M.safe.y + (M.safe.m ? 4 : 9) * T) { M.stats.falls++; let n = 0; for (const h of M.hints) if (M.safe.x > h.a && M.safe.x < h.b) { n = ++h.n; if (n === 2) soon(h.k); } if (M.run.fell) M.run.fell(M, n); carry(M, M.safe.x, M.safe.y, 1); if (n >= 4) M.owlStamp = 1; }
  }
  /* an owl takes him by the hood and sets him down there */
  function carry(M, x, y, fall) { const P = B.P, d = Math.hypot(x - P.x, y - P.y); M.lift = { t: 0, n: Math.round(clamp(d / 5, 34, 80)), x0: P.x, y0: P.y, x1: x, y1: y, h: 26, fall: fall }; tone(420, 0.25, 'sine', 0.07, 300); }
  function print(M, x, f, k) { const L = k ? M.pw : M.pk; if (L && Math.abs(L.x - x) < (k ? 3 : 7) && L.f === f || !B.solid(Math.floor(x / T), Math.floor((f + 2) / T))) return; const q = { x: x, f: f, k: k }; if (k) M.pw = q; else M.pk = q; M.prints.push(q); if (M.prints.length > 500) M.prints.shift(); }
  /* noise: how loud he was, 0 to 1. The meter is full at 1: somebody wakes up (hook woke) */
  function noise(M, n) { M.loud = Math.min(1.05, M.loud + n * (B.easy ? 0.6 : 1)); if (M.loud >= 1 && !M.woke) { M.woke = 1; if (M.run.woke) M.run.woke(M); } }

  /* ---- BUILDING A LEVEL ---- */
  function open(def, s2, tw, w, up) {
    tw.on = true; const M = s2.moon = { def: def, tw: tw, w: w, up: up, run: LEVELS[String(def.id || '').replace(/^lab-w/, '')] || {}, layers: [], rings: [], finds: [], words: [], notes: [], note: 0, said: {}, cq: [], cues: 9999, hints: [], hid: new Set(), skin: new Map(), fresh: new Set(), pieces: new Map(), facades: [], ears: [], prints: [], wake: 1, glow: 0, nc: 0, loud: 0, t: 0, kn: 0, kd: 0, s: {}, stats: { slams: 0, same: 0, found: 0, stay: 0, come: 0, falls: 0, stuck: 0, kicks: 0 } };
    M.pt = new Uint8Array(w * (up + ROWS + LOW)); M.cols = new Uint8Array(w); M.mu = up + 34; const [c, g] = canvas(w * T / Q, (M.mu + ROWS + LOW) * T / Q); M.mask = c;   /* (mu: on a tall screen one sees higher than the level goes) */ M.mg = g; g.imageSmoothingEnabled = true;
  }
  function add(M, a, base, set) {
    M.base = base; M.set = set; if (a.cues) M.cues = base + a.cues; if (a.hue) M.hue = a.hue; M.len = a.len || a.cues || 0; M.canStay = !!a.stay; M.stayAt = Array.isArray(a.stay) ? a.stay : null; if (a.asleep) { M.asleep = 1; M.wake = 0; } M.meter = !!a.meter;
    const put = (c0, r0, c1, r1, v, k, hid) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) { const i = cell(M, base + c, r); if (v) set(base + c, r, v); if (k) M.skin.set(i, k); if (hid) M.hid.add(i); } };
    for (const q of a.chimneys || []) { put(q[0], q[1], q[2], q[3] == null ? ROWS - 1 : q[3], 1, 'c'); if (q[3] == null) put(q[0], ROWS, q[2], ROWS + LOW - 1, 0, 'c'); if (q[4] !== 0) M.finds.push({ k: 'smoke', x: (base + (q[0] + q[2] + 1) / 2) * T, y: q[1] * T, w: 8, h: 2, v: 0, t: 0, bricks: 1 }); }
    for (const q of a.shelves || []) put(q[0], q[1], q[2], q[1], 7, q[3] || 'plank');
    for (const q of a.hidden || []) put(q[0], q[1], q[2], q[1], 7, q[3] || 'plank', 1);
    for (const q of a.secret || []) put(q[0], q[1], q[2], q[3], 0, 0, 1);
    for (const q of a.fresh || []) for (let r = q[1]; r <= q[3]; r++) for (let c = q[0]; c <= q[2]; c++) M.fresh.add(cell(M, base + c, r));
    for (const q of a.facades || []) M.facades.push({ a: base + q[0], r: q[1], b: base + q[2] });
    for (const q of a.finds || []) thing(M, q[0], (base + q[1]) * T + 8, (q[2] + 1) * T, q[3]);
    if (a.yellow) { const y = a.yellow; M.yel = { x: (base + y.col) * T, row: y.row, x0: (base + (y.from || 0)) * T, x1: (base + y.to) * T, w: y.text }; }
    for (const h of a.hints || []) M.hints.push({ a: (base + h[0]) * T, b: (base + h[1]) * T, k: h[2], n: 0 });
    if (a.same !== false) M.same = { x: (base + (a.same == null ? 4 : a.same)) * T, f: (a.sameRow == null ? 12 : a.sameRow) * T, q: [], echo: [], g: 1, face: 1, t: 0, shx: 0, up: 0, met: a.same == null ? 1 : 0 };
    if (M.run.init) M.run.init(M, a, base);
  }
  function thing(M, k, x, y, opt) { const K = FIND[k], o = Object.assign({ k: k, x: x, y: y, v: hash(x, y) % 24, t: 0, lit: 0, pop: 0 }, opt); o.w = K.wide ? (o.cols || 6) * T : K.w; o.h = K.h; M.finds.push(o); return o; }
  function ready(M) { if (M.house) return; houses(M); if (M.asleep) music(0); if (M.run.start) M.run.start(M); }

  /* ---- EVERY FRAME ---- */
  function pre() {
    const M = cur(), P = B.P; if (!M) return; ready(M); M.t++; if (M.asleep && M.t % 20 === 1) music(0);
    if (P.kicks !== M.kn) { M.kn = P.kicks; if (P.kicks) M.kd = 3; } if (M.kd > 0 && --M.kd === 0 && !P.dead) kicked(M);
    if (M.cq.length && !B.line() && M.t > (M.cw || 0)) { cue(M.cq.shift()); M.cw = M.t + 20; }
    if (M.notes.length && M.t % 5 === 0) { const n = M.notes.shift(); if (n) chime(n + (M.notes.length > 6 ? 12 : 0), 1); }
    panTick(M); awningTick(M); safeTick(M); ringsTick(M); yellowTick(M); if (M.run.pre) M.run.pre(M); sameTick(M);
    if (M.owlStamp && !M.lift && P.onGround) { M.owlStamp = 0; ring(M, P.x + 5, P.y + P.h, { max: 16 * T, c: '255,200,144' }); }
    for (const o of M.finds) { if (o.lit) { o.t++; if (o.pop > 0) o.pop--; } }
    for (const w of M.words) w.t++; M.words = M.words.filter((w) => w.t < w.len);
    M.idle = P.onGround && Math.abs(P.vx) < 0.3 ? (M.idle || 0) + 1 : 0; if (M.owlOff && ++M.owlOff.t > 60) M.owlOff = null;
    if (P.onGround && !P.dead) { M.gy = P.y + P.h; if (!P.rideM) print(M, P.x + 5, P.y + P.h, 0); }
    if (M.burst > 0 && !M.rings.some((q) => q.first)) M.burst -= 0.002;
    if (M.loud > 0) { M.loud = Math.max(0, M.loud - 0.005); if (M.loud < 0.3) M.woke = 0; }
    const g = M.len ? clamp(M.nc / (M.len * 0.9), 0, 1) : 0; M.glow += clamp(g - M.glow, -0.004, 0.004);
    if (B.L.cleared && !M.run.quiet) { if (P.onGround && !B.input.left && !B.input.right && B.frame % 42 === 0) { P.vy = -3.6; P.onGround = false; } if (!M.fin) { M.fin = 1; B.confetti(true); } }
  }
  /* an awning throws him up again (hold JUMP: higher; slammed on: highest) */
  function awningTick(M) {
    const P = B.P, on = P.onGround && !P.rideM && !P.dead, c = Math.floor((P.x + 5) / T), r = Math.floor((P.y + P.h + 3) / T); let k = null; if (on) for (const q of [c, Math.floor(P.x / T), Math.floor((P.x + P.w - 1) / T)]) if (B.tileAt(q, r) === 7 && M.skin.get(cell(M, q, r)) === 'awning') { k = q; break; }
    if (k != null) { const big = M.slamAt === M.t - 1 || M.slamAt === M.t; P.vy = big ? -10 : B.input.jump ? -8.4 : -6.8; M.safe = { x: k * T + 3, y: r * T - P.h }; P.onGround = false; P.slam = null; P.cuttable = false; P.springy = true; P.coyote = 0; M.gy = r * T; M.boing = { x: k * T + 8, y: r * T, t: 12 }; tone(big ? 220 : 300, 0.2, 'triangle', 0.08, big ? 880 : 640); B.dust(P.x + 5, r * T, 5, 'rgba(240,248,255,.9)'); M.stats.boing = (M.stats.boing || 0) + 1; }
    if (M.boing && --M.boing.t <= 0) M.boing = null;
  }
  function again() { const M = cur(), P = B.P; if (!M) return; M.lift = null; M.safe = null; if (M.same) { const S = M.same; S.q = []; S.echo = []; S.on = null; S.stay = S.run = S.up = 0; if (S.met) { S.x = P.x - 14; S.f = P.y + P.h; } } M.gy = P.y + P.h; if (M.run.again) M.run.again(M); }

  /* ---- THE CAMERA: it holds still in an ordinary jump, and follows what he stands on (as in World 19) ---- */
  function cam(want) {
    const M = cur(), P = B.P; if (!M) return want; if (M.run.cam) { const c = M.run.cam(M, want); if (c != null) return go(c, 0.14); }
    const top = -M.up * T, feet = P.y + P.h; let to = clamp((M.gy == null ? feet : M.gy) - 168, top, 40);
    if (!P.onGround) { if (P.y < B.camY + 62) to = Math.min(to, P.y - 62); if (feet > B.camY + 196) to = Math.max(B.camY, feet - 186); }
    return go(clamp(to, top, 40), P.onGround ? 0.12 : 0.18);
  }
  const go = (to, k) => { const d = clamp((to - B.camY) * k, -9, 9); return Math.abs(to - B.camY) < 0.6 ? B.camY : B.camY + d / (d < 0 ? 0.10 : 0.06); };

  /* ---- THE WHOLE PICTURE: picture(M) stops him, and the camera goes back and back until all of the level is in it: a small street in colour in an enormous dark, and he made it.
     picture(M, secs, o): o.fly: frames, first it flies back along the way he came, near enough to see it; o.ring: [x, y], and a ring of light runs along with it, from there to the beginning;
     o.paint(): what that ring paints (the picture is taken before and after) ---- */
  /* where he has painted the top of something, the picture shows it down to the ground: no black bites in the houses */
  function whole(M) { for (let c = 0; c < M.w; c++) { let r = -M.up; while (r < ROWS + LOW && !M.pt[(r + M.up) * M.w + c]) r++; if (r < ROWS) { M.mg.fillStyle = '#fff'; M.mg.fillRect(c * T / Q, (r + 1 + M.mu) * T / Q, T / Q, M.mask.height); } } unfresh(M, -99, -9999, 1e6, 9999); }
  function photo(M) {
    const F = M.ph || (M.ph = { n: 0, k: 0.5 }), N = Math.ceil((M.len + 24) / CW); if (F.n >= N) return true; if (!F.n) whole(M);
    if (!F.c) { [F.c, F.g] = canvas((M.len + 24) * T * F.k, (M.up + ROWS + 9) * T * F.k); F.g.imageSmoothingEnabled = true; }
    const n = F.n++, w = CW * T, h = (M.up + ROWS + 9) * T, [c, g] = canvas(w, h), A = air(), G = F.g, x = n * w; g.translate(0, M.up * T); const k = g.createLinearGradient(0, -60, 0, 230); [A.sky[1], mix(A.sky[1], A.sky[2], 0.5), A.sky[2], A.sky[2], A.sky[1]].forEach((q, i) => k.addColorStop([0, 0.25, 0.52, 0.8, 1][i], q)); g.fillStyle = k; g.fillRect(0, -M.up * T, w, h); for (const o of M.finds) if (o.lit) thingDraw(M, g, o, x, false, true); g.drawImage(piece(M, n, false), 0, -M.up * T);
    g.globalCompositeOperation = 'destination-in'; g.imageSmoothingEnabled = true; g.drawImage(M.mask, x / Q, (M.mu - M.up) * T / Q, w / Q, h / Q, 0, -M.up * T, w, h);
    { const f = g.createLinearGradient(0, -M.up * T, 0, (ROWS + 9) * T); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.16, '#000'); f.addColorStop(0.74, '#000'); f.addColorStop(0.98, 'rgba(0,0,0,0)'); g.fillStyle = f; g.fillRect(0, -M.up * T, w, h); for (const [a, b] of [[0, 90], [M.len * T + 40, M.len * T - 30]]) if (x < Math.max(a, b) && x + w > Math.min(a, b)) { const f = g.createLinearGradient(a - x, 0, b - x, 0); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); g.fillStyle = f; g.fillRect(0, -M.up * T, w, h); } } g.globalCompositeOperation = 'source-over'; if (M.run.photo) M.run.photo(M, g, x);   /* photo(M, g, x0): what a level wants in the picture on top of that */
    G.drawImage(piece(M, n, true), 0, 0, w, h, x * F.k, 0, w * F.k, h * F.k); G.drawImage(c, 0, 0, w, h, x * F.k, 0, w * F.k, h * F.k); return F.n >= N;
  }
  function picture(M, secs, o) { if (M.pan) return; M.ph = null; const P = B.P; M.pan = { t: 0, hold: Math.round((secs || 2.6) * 60), x: P.x, y: P.y, z: 0, ph: 0, o: o || {}, cy: B.camY + 120 }; B.AudioSys && tone(262, 2.4, 'triangle', 0.05, 523); }
  function panTick(M) {
    const F = M.pan, P = B.P; if (!F) return; P.x = F.x; P.y = F.y; P.vx = P.vy = 0; if (F.wait !== 0) { if (B.line && B.line() && (F.wait = (F.wait || 0) + 1) < 240) return; F.wait = 0; } /* the line he is saying ends before the picture */ F.t++; if (!F.ok) { F.ok = photo(M); if (F.ok && F.o.paint && !F.old) { F.old = M.ph.c; M.ph = null; F.o.paint(); F.ok = 0; } if (F.ok) F.t = 0; return; }
    if (F.o.fly) { flyTick(M, F); return; }
    const I = B.input, press = I.jump || I.right || I.left; if (F.t > 150 && press && F.t < 100 + F.hold) F.t = 100 + F.hold; const a = clamp(F.t / 100, 0, 1), b = clamp((F.t - 100 - F.hold) / 46, 0, 1), e = (u) => u * u * (3 - 2 * u); F.z = e(a) * (1 - e(b)); if (b >= 1) { M.pan = null; M.ph = null; }
  }
  /* near him, back along the street to its beginning, then all of it */
  const all = (M) => { const [l, r] = B.seen || [0, B.W]; return Math.min((r - l) * 0.94 / (M.len * T + 60), 0.5); }, e3 = (u) => u * u * (3 - 2 * u);
  function flyTick(M, F) {
    const I = B.input, n = F.o.fly, z1 = all(M), zf = Math.max(z1, 0.36), [l, r] = B.seen || [0, B.W], hx = (r - l) / 2 / zf, mid = M.len * T / 2, X = B.camX + B.W / 2, a = Math.max(hx - 20, Math.min(mid, hx)), A = 50, C = A + n, D = C + 56, E = D + F.hold;
    if (F.t > 60 && F.t < E && (I.jump || I.left || I.right) && F.t > 24) { F.held = (F.held || 0) + 1; if (F.held > 14) { F.cut = F.cam.slice(); F.t = E; } } else F.held = 0;
    const k = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] * Math.pow(q[2] / p[2], u)], K0 = [X, F.cy, 1], K1 = [X, F.cy - 30, zf], y2 = -40, K2 = [Math.min(X, a), y2, zf], K3 = [mid, -50, z1], u = F.t;
    F.cam = u < A ? k(K0, K1, e3(u / A)) : u < C ? k(K1, K2, (e3((u - A) / n) + (u - A) / n) / 2) : u < D ? k(K2, K3, e3((u - C) / 56)) : u < E ? K3 : k(F.cut || K3, K0, e3(clamp((u - E) / 46, 0, 1)));
    F.z = Math.log(F.cam[2]) / Math.log(z1); if (F.o.ring) F.r = u < 12 ? 1 : Math.max(F.r + 3, u < C ? Math.abs(F.o.ring[0] - F.cam[0]) + hx * 0.35 * e3(clamp((u - 12) / 60, 0, 1)) : F.r + (u < E ? 40 : 90)); if (u >= E + 46) { M.pan = null; M.ph = null; }
  }
  function panDraw(M, g) {
    const F = M.pan; if (!F || !F.ok || F.z <= 0) return; const [sL, sR] = B.seen || [0, B.W], W = sR - sL, y0 = Math.round(B.camY) - B.VT, h = B.H + B.VT, c = M.ph.c, z1 = all(M), z = F.cam ? F.cam[2] : Math.pow(z1, F.z), X = B.camX + B.W / 2, Y = B.camY + 120, fx = F.cam ? F.cam[0] : X + (M.len * T / 2 - X) * F.z * (1 - (1 - F.z) * 0.5), fy = F.cam ? F.cam[1] : Y + ((M.picY == null ? 90 : M.picY) - Y) * F.z, mx = B.W / 2 + ((sL + sR) / 2 - B.W / 2) * F.z, my = Math.round(B.camY) + 120;
    g.globalAlpha = clamp(F.z * 6, 0, 1); const k = g.createLinearGradient(0, y0, 0, y0 + h); k.addColorStop(0, '#010208'); k.addColorStop(1, '#070b1e'); g.fillStyle = k; g.fillRect(0, y0, B.W, h); for (let i = 0; i < 2; i++) for (let x = 0; x < B.W; x += 512) for (let y = y0; y < y0 + h; y += 300) g.drawImage(starPic(i), x, y);
    g.imageSmoothingEnabled = true; if (!B.lite) { g.globalAlpha = 0.9 * F.z; g.drawImage(curtains(M), -8, my - 118, B.W + 16, 120); } g.globalAlpha = clamp(F.z * 6, 0, 1); const put = (c) => g.drawImage(c, mx - fx * z, my - (fy + M.up * T) * z, c.width / M.ph.k * z, c.height / M.ph.k * z), G = F.o.ring; if (F.old && G) { const x = mx + (G[0] - fx) * z, y = my + (G[1] - fy) * z, r = (F.r || 1) * z; put(F.old); g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.clip(); put(c); g.restore(); for (const [w, a] of [[7, 0.2], [3, 0.6], [1, 1]]) { g.globalAlpha = a; g.strokeStyle = w === 1 ? '#ffffff' : 'rgb(210,236,255)'; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.stroke(); } g.globalAlpha = 1; } else put(c); g.imageSmoothingEnabled = false;
    if (M.run.pan) M.run.pan(M, g, (x, y) => [mx + (x - fx) * z, my + (y - fy) * z], z, F);
    const px = mx + (F.x + 5 - fx) * z, py = my + (F.y + 9 - fy) * z; if (z < 0.6) { B.glowDisc(px, py, 9, 'rgba(255,240,190,.9)', 0.8); R(g, '#e8404a', px - 1, py - 2, 3, 4); R(g, '#ffd8b0', px - 1, py - 3, 3, 2); } g.globalAlpha = 1;
  }

  /* ---- DRAWING ---- */
  function thingDraw(M, g, o, ox, dark, plain) {
    const K = FIND[o.k], x = o.x - ox, y = Math.round(o.y - (o.hopY || 0)); if (K.alone) return; let c = K.pic ? K.pic(o) : K.art ? pic(o.k + (K.wide ? o.w + '.' : '') + (o.v % (K.wide ? 24 : 7)), o.w, o.h, (q) => K.art(q, o.v, o.w)) : null;
    if (dark) { if (o.hidden || !c) return; c = night(o.k + (K.pic ? 'b' : '') + (K.wide ? o.w + '.' + o.v : o.v % 7), c); g.drawImage(c, Math.round(x - c.width / 2), y - c.height + 1); return; }
    if (c) { const u = o.pop / 18, hop = o.lit ? Math.sin(u * 3.14) * 7 : 0, sq = o.lit ? Math.sin(u * 9) * u * 0.22 : 0, br = K.breathe ? 0.05 * Math.sin((B.frame + o.v * 30) / 26) : 0, h = Math.round(c.height * (1 + sq + br)), w = Math.round(c.width * (1 - sq)), sh = K.ring && o.lit && o.t < 50 ? Math.sin(o.t * 1.6) * (1 - o.t / 50) * 1.6 : 0; if (o.face < 0) flip(g, x, y, -1, (q) => q.drawImage(c, -(w >> 1), Math.round(1 - h - hop), w, h)); else g.drawImage(c, Math.round(x - w / 2 + sh), Math.round(y + 1 - h - hop), w, h); }
    if (K.live && !plain && o.lit) K.live(g, o, x, y, M);
  }
  let LY = null, SM = null;
  function back_() {
    const M = cur(), g = B.ctx, ox = Math.round(B.camX), cy = Math.round(B.camY), W = B.W, VT = B.VT, y0 = cy - VT, h = B.H + VT + 2; ready(M); if (M.pan && M.pan.z > 0.2) return;
    const n0 = Math.floor(ox / T / CW), n1 = Math.floor((ox + W) / T / CW), F = M.finds.filter((o) => seen(o.x - o.w / 2 - 20, o.w + 40)), src = (y0 + M.up * T);
    const draw = (q, dark) => { backdrop(M, q, dark, ox, y0, h); if (M.run.back) M.run.back(M, q, ox, dark); for (const o of F) if (!o.front) thingDraw(M, q, o, ox, dark); for (let n = n0; n <= n1; n++) q.drawImage(piece(M, n, dark), 0, src, CW * T, h, n * CW * T - ox, y0, CW * T, h); for (const o of F) if (o.front) thingDraw(M, q, o, ox, dark); if (M.run.front) M.run.front(M, q, ox, dark); };
    const P = B.P, dark = (q) => draw(q, true), bands = (q, X, Y, op) => { for (const w of M.rings) { const r = w.r, k = w.f ? 1 - w.f / 16 : 1; q.globalCompositeOperation = op; q.globalAlpha = 0.75 * k; q.imageSmoothingEnabled = true; q.drawImage(band(w.c), w.x - r - X, w.y - r - Y, r * 2, r * 2); q.imageSmoothingEnabled = false; } q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; };
    /* where in the picture is there any colour? Nowhere but round him: only that bit is painted twice. Everywhere: the dark one is left out */
    let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9, n = 0, all = 0; const box = (a, b, c, d) => { if (a < bx0) bx0 = a; if (b < by0) by0 = b; if (c > bx1) bx1 = c; if (d > by1) by1 = d; }, c0 = Math.floor(ox / T), c1 = Math.floor((ox + W - 1) / T), r0 = Math.floor(y0 / T), r1 = Math.floor((y0 + h - 1) / T);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) { all++; if (r < -M.up ? M.pt[clamp(c, 0, M.w - 1)] : pt(M, c, r) || c < 0 || c >= M.w) { n++; box(c * T - 20, r * T - 20, c * T + 36, r * T + 36); } }
    if (n === all) { draw(g, false); glitter(M, g, ox); bands(g, ox, 0, 'source-over'); }
    else {
      dark(g); const L = []; if (!P.dead) L.push([P.x + 5, P.y + 10, 40, M.asleep ? 0.5 : 0.62]); if (M.same && M.same.met) L.push([M.same.x + (M.same.face || 1) * 16, M.same.f - 12, 26, 0.42]); for (const c of B.candles) if (!c.got && seen(c.x, 8)) L.push([c.x + 4, c.y + 6, 15, 0.45]); for (const q of M.lamps || []) L.push([q.x, q.y, q.r, q.a == null ? 0.6 : q.a]);
      for (const q of L) box(q[0] - q[2], q[1] - q[2], q[0] + q[2], q[1] + q[2]); for (const q of M.rings) box(q.x - q.r - 9, q.y - q.r - 9, q.x + q.r + 9, q.y + q.r + 9);
      bx0 = clamp(Math.floor(bx0 - ox), 0, W); bx1 = clamp(Math.ceil(bx1 - ox), 0, W); by0 = clamp(Math.floor(by0 - y0), 0, h); by1 = clamp(Math.ceil(by1 - y0), 0, h);
      if (bx1 > bx0 && by1 > by0) {
        /* the stencil: what is painted, and the small lights */
        const w4 = Math.ceil(W / Q) + 2, h4 = Math.ceil(h / Q) + 2; if (!LY || LY[0].width !== W || LY[0].height !== h) { LY = canvas(W, h); SM = canvas(w4, h4); } const [lc, l] = LY, [sc, s] = SM, src4 = y0 + M.mu * T, a4 = Math.floor(ox / Q), b4 = Math.floor(src4 / Q);
        s.globalAlpha = 1; s.clearRect(0, 0, w4, h4); s.drawImage(M.mask, a4, b4, w4, h4, 0, 0, w4, h4); for (const [x, y, r, a] of L) { s.globalAlpha = a; s.drawImage(soft(0), (x - r) / Q - a4, (y - r + M.mu * T) / Q - b4, r * 2 / Q, r * 2 / Q); }
        l.save(); l.beginPath(); l.rect(bx0, by0, bx1 - bx0, by1 - by0); l.clip(); l.save(); l.translate(0, -y0); draw(l, false); glitter(M, l, ox); l.restore(); bands(l, ox, y0, 'source-atop');
        l.globalCompositeOperation = 'destination-in'; l.imageSmoothingEnabled = true; l.drawImage(sc, a4 * Q - ox, b4 * Q - src4, w4 * Q, h4 * Q); l.imageSmoothingEnabled = false; l.restore(); g.drawImage(lc, bx0, by0, bx1 - bx0, by1 - by0, bx0, y0 + by0, bx1 - bx0, by1 - by0);
      }
    }
    /* new snow that nobody has touched: dull and thick, and it takes no colour */
    if (M.fresh.size) for (const i of M.fresh) { const c = i % M.w, r = Math.floor(i / M.w) - M.up; if (c * T < ox - T || c * T > ox + W) continue; const X = c * T - ox, on = pt(M, c, r + 1) || pt(M, c - 1, r) || pt(M, c + 1, r), top = !M.fresh.has(i - M.w); R(g, on ? '#8a9ccc' : '#1a2448', X, r * T + (top ? 4 : 0), T, top ? 12 : T); if (top) { oval(g, on ? '#aebee6' : '#24315e', X + 8, r * T + 5, 9, 4); R(g, on ? '#c4d2f2' : '#2c3b6e', X + 3 + c % 4, r * T + 2, 6, 1); } }
  }
  /* painted snow glitters */
  function glitter(M, g, ox) { if (B.lite) return; const k = B.frame / 26; for (let i = 0; i < 26; i++) { const e = Math.floor(k + i * 0.37), u = (k + i * 0.37) % 1, x = Math.floor(ox / 640) * 640 + hash(i, e) % 1280 - 320, f = floorAt(x, B.P.y + 30 - (i % 3) * 60); if (f == null) continue; const X = x - ox, Y = f + (hash(e, i) % 5) - 1, s = u < 0.5 ? 1 : 0; R(g, '#ffffff', X - 1 - s, Y, 3 + s * 2, 1); R(g, '#ffffff', X, Y - 1 - s, 1, 3 + s * 2); } }
  function keyTag(g, x, y, w, key) { const f = Math.round(Math.sin(B.frame / 9) * 2), kw = (key || 'KICK').length * 6 + 8, W = w.length * 6 + kw + 10, [sL, sR] = B.seen || [0, B.W]; x = clamp(Math.round(x), sL + W / 2 + 4, sR - W / 2 - 4); y += f; R(g, O, x - W / 2 - 1, y - 9, W + 2, 18); R(g, '#fff3dc', x - W / 2, y - 8, W, 16); R(g, '#ff6fae', x - W / 2 + 2, y - 6, kw, 12); text(g, key || 'KICK', x - W / 2 + 2 + kw / 2, y + 1, '#ffffff', 10, false); text(g, w, x + kw / 2, y + 1, O, 10, false); poly(g, '#fff3dc', [[x - 4, y + 8], [x + 4, y + 8], [x, y + 12]]); }
  function mid() {
    const M = cur(), g = B.ctx, ox = Math.round(B.camX); if (M.pan && M.pan.z > 0.2) return;
    for (const q of M.prints) if (seen(q.x - 4, 8)) { const on = lit(q.x, q.f - 6), c = on ? '#7f9fd8' : '#22305e'; if (q.k) { R(g, c, q.x - ox - 1, q.f - 1, 2, 1); } else { R(g, c, q.x - ox - 2, q.f - 1, 4, 2); R(g, on ? '#a8c4f0' : '#18234a', q.x - ox - 2, q.f, 4, 1); } }
    if (M.run.mid) M.run.mid(M, g, ox);
    const S = M.same; if (S && !S.hide && seen(S.x - 20, 40)) { sameDraw(g, S.x + S.shx - ox, S.f, S); if (S.heart > 0) text(g, '♥', S.x + S.shx - ox, S.f - 34 - (60 - S.heart) * 0.2, '#ff7a9a', 12); }
  }
  const tagHere = (M) => !M.stayAt || M.stayAt.some((q) => B.P.x > (M.base + q[0]) * T && B.P.x < (M.base + q[1] + 1) * T);
  function over() {
    const M = cur(), g = B.ctx, ox = Math.round(B.camX), cy = Math.round(B.camY), P = B.P, [sL, sR] = B.seen || [0, B.W]; if (M.pan && M.pan.z > 0.2) { panDraw(M, g); return; }
    /* the front of a ring: a bright line */
    for (const q of M.rings) { const k = q.f ? 1 - q.f / 16 : 1, x = q.x - ox, r = q.r; for (const [w, a] of [[5, 0.16], [2.5, 0.5], [1, 1]]) { g.globalAlpha = a * k; g.strokeStyle = w === 1 ? '#ffffff' : 'rgb(' + q.c + ')'; g.lineWidth = w; g.beginPath(); g.arc(x, q.y, r, 0, 6.2832); g.stroke(); } g.globalAlpha = 1; }
    const Y = M.yel; if (Y && Y.on && !Y.done && (Y.out || 0) < 20) { const k = 1 - (Y.out || 0) / 20, y = cy + 110; for (let i = 0; i < 4; i++) { const rr = 230 + i * 6, x = Y.f - ox - rr - i * 15; for (const [w, a] of [[9, 0.12], [4, 0.4], [1.5, 1]]) { g.globalAlpha = a * k * (1 - i * 0.24); g.strokeStyle = w < 2 ? '#fffbe0' : '#ffd23c'; g.lineWidth = w; g.beginPath(); g.arc(x, y, rr, -1.25, 1.25); g.stroke(); } } g.globalAlpha = 1; if (!B.lite) for (let i = 0; i < 4; i++) { const a = (hash(Y.t, i) % 200 - 100) / 90; R(g, i % 2 ? '#fff2a0' : '#ffd23c', Y.f - ox - 230 + Math.cos(a) * 232, y + Math.sin(a) * 232, 2, 2); } }
    root.KV_DARK.cast.frame(g); if (M.run.over) M.run.over(M, g, ox);
    if (M.lift || M.owlOff) { const F = M.lift, q = M.owlOff, x = F ? P.x + 5 : q.x + q.t * 2.6, y = F ? P.y - 15 : q.y - q.t * 1.8, c = owlPic((B.frame >> 2) % 2 ? 'fly0' : 'fly1', 0); g.drawImage(c, Math.round(x - ox - c.width / 2), Math.round(y - c.height / 2)); }
    /* it snows, softly */
    if (!B.lite && !M.nosnow) for (let i = 0; i < 46; i++) { const z = 0.5 + (i % 4) * 0.25, w = B.W + 40, hh = B.H + B.VT + 20, x = (((hash(i, 91) % w) + Math.sin(B.frame / 50 + i) * 8 - ox * z * 0.6 + B.frame * 0.1 * z) % w + w) % w - 20, y = cy - B.VT - 10 + (((hash(i, 93) % hh) + B.frame * (0.35 + z * 0.3) - cy * 0.4) % hh + hh) % hh, on = lit(x + ox, y); g.globalAlpha = on ? 0.9 : 0.3; R(g, on ? '#ffffff' : '#8fa4dc', x, y, z > 1 ? 2 : 1, z > 1 ? 2 : 1); } g.globalAlpha = 1;
    const S = M.same; if (M.canStay && S && S.met && P.onGround && !P.dead && !B.L.cleared && !M.lift && !M.words.some((w) => w.w === 'STAY.' || w.w === 'COME!' || w.w === 'SAME.' && beside(M))) {   /* (not over the word that one of them is saying) */ const nr = beside(M); if (S.stay ? (nr && M.idle > 6 || M.call && M.idle > 4 || M.idle > 200) : nr && M.idle > 10 && tagHere(M)) keyTag(g, (S.stay && !nr ? P.x + 5 : S.x + S.shx) - ox, (S.stay && !nr ? P.y : S.f - 18) - 24, S.stay ? 'COME' : 'STAY'); }
    /* he stays: three small lamps count the beats until his stamp; and if he is out of the picture, a small one of him at its edge */
    if (S && S.stay && !S.on && !M.lift) { if (S.echo.length) { const n = 3 - Math.ceil((S.echo[0] - M.t) / BEAT); for (let i = 0; i < 3; i++) { const x = P.x + 5 - ox + (i - 1) * 9, y = P.y - 14; disc(g, O, x, y, 3.6); disc(g, i < n + 1 ? '#8fe8ff' : '#33407a', x, y, 2.4); } }
      const X = S.x - ox; if (X < sL - 8 || X > sR + 8 || S.f < cy - B.VT * 0.6 || S.f - 24 > cy + B.H) { const x = clamp(X, sL + 22, sR - 22), y = clamp(S.f - 12, cy + 52, cy + 190); disc(g, O, x, y, 18); disc(g, '#24407c', x, y, 17); sameDraw(g, x, y + 10, S); poly(g, '#24407c', X < sL ? [[x - 15, y - 6], [x - 15, y + 6], [x - 22, y]] : X > sR ? [[x + 15, y - 6], [x + 15, y + 6], [x + 22, y]] : S.f > cy + 120 ? [[x - 6, y + 15], [x + 6, y + 15], [x, y + 22]] : [[x - 6, y - 15], [x + 6, y - 15], [x, y - 22]]); } }
    if (M.meter) { const x = Math.round((sL + sR) / 2) - 46, y = cy - B.VT + 44 + Math.round(B.VT * 0.5), n = Math.ceil(M.loud * 12); R(g, O, x - 1, y - 1, 94, 14); R(g, '#1c2650', x, y, 92, 12); g.drawImage(owlPic(M.loud > 0.75 ? 'wide' : M.loud > 0.35 ? 'sit' : 'shut', 0), x - 14, y - 9); for (let i = 0; i < 12; i++) R(g, i < n ? (i < 5 ? '#6fe0a8' : i < 9 ? '#ffd23c' : '#ff7a5a') : '#33407a', x + 22 + i * 6, y + 8 - Math.round(i / 2) - 1, 4, 3 + Math.round(i / 2)); }
    if (Y && Y.on && Y.t > 20 && Y.t < 210) { const w = Y.w.split(' '), max = Math.floor((sR - sL - 40) / 7), L = ['']; for (const q of w) { if ((L[L.length - 1] + ' ' + q).length > max) L.push(q); else L[L.length - 1] += (L[L.length - 1] ? ' ' : '') + q; } g.globalAlpha = clamp((Y.t - 20) / 14, 0, 1) * clamp((210 - Y.t) / 20, 0, 1); L.forEach((q, i) => text(g, q, (sL + sR) / 2 + (hash(B.frame >> 2, 5) % 23 === 0 ? 1 : 0), cy + 58 + i * 14, '#ffe27a', 12)); g.globalAlpha = 1; }
    for (const w of M.words) { const half = w.w.length * 4 + 4, x = half * 2 > sR - sL ? (sL + sR) / 2 : clamp(Math.round(w.x) - ox, sL + half, sR - half); g.globalAlpha = Math.min(1, (w.len - w.t) / 12); text(g, w.w, x, Math.round(w.y - Math.min(10, w.t)), w.c, w.t < 6 ? w.z - 6 + w.t : w.z); g.globalAlpha = 1; }
    if (M.pan) panDraw(M, g);
  }

  function look() {
    const M = cur(); if (!M) return null; const P = B.P, S = M.same;
    return Object.assign({ hp: P.hp, camY: B.camY, stats: M.stats, held: [], things: [], glow: +M.glow.toFixed(2), painted: M.nc, rings: M.rings.length, same: S ? { x: Math.round(S.x), f: Math.round(S.f), met: S.met, stay: S.stay ? 1 : 0, run: S.run ? 1 : 0, near: beside(M) } : null, lift: !!M.lift, pan: !!M.pan, yel: M.yel ? (M.yel.done ? 2 : M.yel.on ? 1 : 0) : null, loud: +M.loud.toFixed(2), face: P.face, ln: B.line ? B.line() : '', cq: M.cq.length, said: Object.keys(M.said).join(',') }, M.run.look ? M.run.look(M) : {});
  }
  const KIT = { T, BEAT, LAG, REACH, REACH2, O, R, oval, disc, line, poly, canvas, pic, night, mix, text, seen, flip, clamp, hash, HUES, SNOW, AIR, air, FIND, find, thing, SHELF, owlPic, sameDraw, say, cue, soon, tone, chime, music, ring, paint: (M, x, y, r) => paintDisc(M, x, y, r), lit, clear, noise, carry, stay, come, beside, picture, photo, redraw, floorAt, keyTag, pad, brick, cap, icicles, garment, found, cur };
  root.KV_DARK = Object.assign({ level: (id, run) => { LEVELS[id] = run; }, AT: (cues, rows) => rows.map((q, i) => [cues + i * 4, q[0], q[1], q[2] || clamp(0.7 + q[1].length * 0.045, 1, 3.4), 'now']) }, KIT); Object.defineProperty(root.KV_DARK, 'B', { get: () => B });
  const ask = (n, d) => () => { const M = cur(); return M && M.run[n] ? M.run[n](M) || d : d; };
  root.KV_MOON = {
    WAIT: 54, join: (b) => { B = b; }, open, add, slam, pre, again, cam, tile: () => true, below: () => true, back: back_, mid, over, pose() {}, look,
    sky() { const g = B.ctx; g.fillStyle = '#010208'; g.fillRect(0, -B.VT - 4, B.W, B.H + B.VT + 90); },
    tick() {}, through: () => 0, still: ask('still', false), free: ask('free', false), under: () => false, stuck: () => true, flip: ask('flip', 0), hall: ask('hall', null), lead: ask('lead', 0),
    clear: (x0, y0, x1, y1) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 8); for (let k = 0; k <= n; k++) if (B.solid(Math.floor((x0 + (x1 - x0) * k / n) / T), Math.floor((y0 + (y1 - y0) * k / n) / T))) return false; return true; }
  };
})(typeof self !== 'undefined' ? self : this);

/* ============================================================================
   THE CAST OF WORLD 20 (F.cast): the people of its story, drawn big enough to act, once, for every file that shows them (w20-hello, -wait, -twenty, -turn; the castle and 20-8 take
   their colours from it), and the small machine that runs a played scene (F.cast.scene: hello, wait).
   PEN: shapes in the units of a figure, moved, turned and scaled, filled line by line, so that every edge is a hard pixel edge at any size, with a dark line round them.
   Every head can turn: `a` is where it looks (0: at us, 1.57: to the right, 3.14: away from us, -1.57: to the left). One world unit is one pixel at z = 1; the ground is y = 0, up is minus.
   on(g, x, y, z, f): the same pen on a canvas that somebody has moved and scaled already (hard pixels there, too).
   ============================================================================ */
(function () {
  'use strict';
  const F = window.KV_DARK; if (F.cast) return;
  const O = F.O, clamp = F.clamp, hash = F.hash, mix = F.mix, sin = Math.sin, cos = Math.cos, PI = Math.PI, abs = Math.abs, max = Math.max, min = Math.min;
  const ease = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, wrap = (a) => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };

  /* ---- THE PEN ---- */
  class Pen {
    constructor(g, box) { this.g = g; this.box = box || [0, 0, 9999, 9999]; this.m = [1, 0, 0, 1, 0, 0]; this.st = []; this.cl = null; }
    push() { this.st.push(this.m.slice()); return this; }
    pop() { this.m = this.st.pop(); return this; }
    move(x, y) { const m = this.m; m[4] += m[0] * x + m[2] * y; m[5] += m[1] * x + m[3] * y; return this; }
    turn(a) { const m = this.m, c = cos(a), s = sin(a), [p, q, r, t] = m; m[0] = p * c + r * s; m[1] = q * c + t * s; m[2] = r * c - p * s; m[3] = t * c - q * s; return this; }
    size(x, y) { const m = this.m; if (y == null) y = x; m[0] *= x; m[1] *= x; m[2] *= y; m[3] *= y; return this; }
    get k() { const m = this.m; return Math.sqrt(abs(m[0] * m[3] - m[1] * m[2])); }
    at(x, y) { const m = this.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
    /* the line round a figure: a pixel when it is small, up to three when it is near */
    get line() { return clamp(Math.round(this.k * 0.62), 1, 3); }
    poly(c, pts, o) { return this.raw(c, pts.map((q) => this.at(q[0], q[1])), o); }
    raw(c, P, o) {
      const g = this.g, B = this.box; let a = 1e9, b = -1e9; for (const q of P) { a = min(a, q[1]); b = max(b, q[1]); } const y0 = max(Math.ceil(a - 0.5), B[1] - 4), y1 = min(Math.ceil(b - 0.5), B[3] + 4); if (!(y1 > y0)) return { y0: y0, rows: [] };
      const rows = []; for (let y = y0; y < y1; y++) rows.push([]);
      for (let i = 0; i < P.length; i++) { let u = P[i], v = P[(i + 1) % P.length]; if (u[1] === v[1]) continue; if (u[1] > v[1]) { const t = u; u = v; v = t; } const d = (v[0] - u[0]) / (v[1] - u[1]), e = min(y1, Math.ceil(v[1] - 0.5)); for (let y = max(y0, Math.ceil(u[1] - 0.5)); y < e; y++) rows[y - y0].push(u[0] + (y + 0.5 - u[1]) * d); }
      const C = this.cl; rows.forEach((r, i) => { r.sort((p, q) => p - q); let n = []; for (let k = 0; k + 1 < r.length; k += 2) { const l = Math.round(r[k]), q = Math.round(r[k + 1]); if (q > l) n.push(l, q); }
        if (C) { const z = C.rows[y0 + i - C.y0], w = []; if (z) for (let k = 0; k < n.length; k += 2) for (let j = 0; j < z.length; j += 2) { const l = max(n[k], z[j]), q = min(n[k + 1], z[j + 1]); if (q > l) w.push(l, q); } n = w; } rows[i] = n; });
      const run = (w) => { for (let i = 0; i < rows.length;) { const r = rows[i]; let j = i + 1; while (j < rows.length && rows[j].length === r.length && r.every((v, k) => v === rows[j][k])) j++; for (let k = 0; k < r.length; k += 2) if (r[k] < B[2] + 4 && r[k + 1] > B[0] - 4) g.fillRect(r[k] - w, y0 + i - w, r[k + 1] - r[k] + 2 * w, j - i + 2 * w); i = j; } };
      if (o) { g.fillStyle = typeof o === 'string' ? o : O; run(this.line); } if (c) { g.fillStyle = c; run(0); } return { y0: y0, rows: rows };
    }
    /* a soft closed curve through the points */
    blob(c, pts, o, n) { return this.poly(c, curve(pts, n || 5), o); }
    oval(c, x, y, rx, ry, o) { const p = [], n = max(8, min(30, Math.round(sqrt2(max(rx, ry) * this.k)))); for (let i = 0; i < n; i++) p.push([x + cos(i / n * 2 * PI) * rx, y + sin(i / n * 2 * PI) * ry]); return this.poly(c, p, o); }
    box_(c, x, y, w, h, r, o) { r = min(r || 0, w / 2, h / 2); if (!r) return this.poly(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o); const p = [], k = [[x + w - r, y + r, -PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, PI / 2], [x + r, y + r, PI]]; for (const q of k) for (let i = 0; i <= 4; i++) { const a = q[2] + i / 4 * PI / 2; p.push([q[0] + cos(a) * r, q[1] + sin(a) * r]); } return this.poly(c, p, o); }
    /* an arm, a leg, a rope: a thick line with round ends. w: one width, or one for every point */
    limb(c, pts, w, o) { const W = (i) => (Array.isArray(w) ? w[i] : w) / 2; const go = (col, e) => { for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i], r = W(i) + e; if (i) { const [u, v] = pts[i - 1], q = W(i - 1) + e, L = Math.hypot(x - u, y - v) || 1, nx = -(y - v) / L, ny = (x - u) / L; this.poly(col, [[u + nx * q, v + ny * q], [x + nx * r, y + ny * r], [x - nx * r, y - ny * r], [u - nx * q, v - ny * q]]); } this.oval(col, x, y, r, r); } }; if (o) go(typeof o === 'string' ? o : O, this.line / this.k); if (c) go(c, 0); }
    within(s, f) { const b = this.cl; this.cl = s; f(); this.cl = b; }
  }
  const sqrt2 = (r) => 6 + Math.sqrt(max(0, r)) * 2.6;
  function curve(p, n) { const r = [], N = p.length; for (let i = 0; i < N; i++) { const a = p[(i + N - 1) % N], b = p[i], c = p[(i + 1) % N], d = p[(i + 2) % N]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; r.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } } return r; }
  /* shoulder, elbow, hand */
  const reach = (s, t, l, bend) => { let dx = t[0] - s[0], dy = t[1] - s[1], d = Math.hypot(dx, dy) || 0.01; const m = min(d, l * 2 - 0.4); dx *= m / d; dy *= m / d; d = m; const h = Math.sqrt(max(0, l * l - d * d / 4)) * (bend || 1); return [s, [s[0] + dx / 2 - dy / d * h, s[1] + dy / 2 + dx / d * h], [s[0] + dx, s[1] + dy]]; };

  /* the pen on a canvas whose camera has moved and scaled it already: (x, y) and z are in its units, the pixels are the screen's */
  let base = null; function on(g, x, y, z, f) {
    const M = g.getTransform(), B = base && base.g === g ? base.m : new DOMMatrix(), q = B.inverse().multiply(M), W = Math.ceil(g.canvas.width / B.a), H = Math.ceil(g.canvas.height / B.d), x0 = Math.floor(-B.e / B.a), y0 = Math.floor(-B.f / B.d), p = new Pen(g, [x0, y0, x0 + W + 1, y0 + H + 1]);
    p.m = [q.a, q.b, q.c, q.d, q.e, q.f]; p.move(x, y); p.size(z); g.save(); g.setTransform(B); f(p); g.restore(); return p;
  }

  /* ---- THE COLOURS OF THE PEOPLE ---- */
  const SK = ['#dca27a', '#c4855f', '#a5694a', '#f0c09a'], HR = ['#2c1b13', '#4c301e', '#6e482c'], RED = ['#cc4450', '#9a2c3c', '#e8707a'], GOLD = '#f4c44a', JEAN = ['#46689e', '#2f4a78', '#6488be'], LIL = ['#8656cc', '#6238a0', '#b48cf0', '#f0e4d0'];
  /* s: skin, h: hair, top, slv: sleeves, pants, shoe [light, dark, the edge at the top], cuff, k: how tall, w: how broad */
  const BROWN = ['#7a4a34', '#63392a', '#f0e8dc'], DARK = ['#4a3a4c', '#342838', '#6a566c'];
  const WHO = {
    kinan: { s: SK, h: HR, brow: HR[0], top: RED, slv: RED, pants: JEAN, shoe: BROWN, cuff: GOLD, k: 1, w: 1 },
    mom: { s: ['#cc9066', '#b4774f', '#96603e', '#e4b088'], h: ['#1f1518', '#40303a', '#62505e'], brow: '#1f1518', top: ['#644ab4', '#46308a', '#8a70d8'], slv: ['#644ab4', '#46308a', '#8a70d8'], pants: ['#38426a', '#262e4c', '#54608c'], shoe: DARK, cuff: '#46308a', k: 1.1, w: 1 },
    dad: { s: ['#eabb94', '#cf9a72', '#b07e58', '#fad8b8'], h: ['#6e4c34', '#8a6446', '#5a4030'], brow: '#5a4030', cap: ['#6e737e', '#50545e', '#959aa6'], top: ['#34436a', '#222e4c', '#50628e'], slv: ['#34436a', '#222e4c', '#50628e'], pants: ['#34436a', '#222e4c', '#50628e'], shoe: DARK, cuff: '#c9d4dc', k: 1.18, w: 1.06 },
    shad: { s: ['#dca27a', '#c4855f', '#9c6844', '#f0c09a'], h: ['#5a3a20', '#7a5230', '#3c2614'], brow: '#4a2e18', cap: ['#2f62d8', '#1e449c', '#5a8af0'], top: ['#f08a3a', '#c0641c', '#ffb060'], slv: ['#626a7c', '#464c5c', '#848c9e'], pants: ['#a86c2e', '#80501e', '#c48a48'], shoe: DARK, cuff: '#464c5c', k: 1.22, w: 1.08 },
    annie: { s: ['#b47a50', '#96603c', '#7a4c2e', '#d09a70'], h: ['#241612', '#4c3024', '#6c4a34'], brow: '#241612', top: ['#b0722e', '#7e4c1e', '#d2964e'], slv: ['#b0722e', '#7e4c1e', '#d2964e'], pants: ['#34283c', '#241a2a', '#4e3e56'], shoe: DARK, cuff: '#7e4c1e', k: 1.1, w: 0.98 },
    chenoa: { s: ['#cc9066', '#b4774f', '#96603e', '#e4b088'], h: ['#19131f', '#3a2e42', '#5e5068'], brow: '#19131f', top: RED, slv: ['#342a3c', '#221a28', '#4e4258'], pants: ['#38426a', '#262e4c', '#54608c'], shoe: ['#c9ccd8', '#9a9eb0', '#ffffff'], cuff: '#221a28', k: 1.07, w: 0.98 },
    nb: { s: ['#eabb94', '#cf9a72', '#b07e58', '#fad8b8'], h: ['#cfd3de', '#eceff6', '#a4a8b8'], brow: '#a4a8b8', top: ['#58a89a', '#3a7a72', '#84ccbc'], slv: ['#58a89a', '#3a7a72', '#84ccbc'], pants: ['#f0b8c8', '#d890a8', '#ffd4e0'], shoe: ['#b07a48', '#8a5a30', '#d8a468'], cuff: '#84ccbc', k: 1.1, w: 1.04 }   /* the neighbour from number four, in his dressing gown */
  };
  /* an eye that can be nearly shut, look anywhere, and be wet */
  function eye(p, x, y, w, h, q, skin, o) {
    const lid = clamp(q.lid || 0, 0, 1), joy = clamp(q.joy || 0, 0, 1);
    if (joy > 0.7) { p.limb(o || O, [[x - w * 0.55, y + h * 0.18], [x - w * 0.25, y - h * 0.14], [x + w * 0.25, y - h * 0.14], [x + w * 0.55, y + h * 0.18]], h * 0.2); return; }
    if (lid > 0.88) { p.limb(o || O, [[x - w * 0.55, y + h * 0.1], [x - w * 0.2, y + h * 0.28], [x + w * 0.2, y + h * 0.28], [x + w * 0.55, y + h * 0.1]], h * 0.17); return; }
    const s = p.box_('#ffffff', x - w / 2, y - h / 2, w, h, min(w, h) * 0.32, 1);
    p.within(s, () => {
      const lx = clamp(q.lx || 0, -1, 1), ly = clamp(q.ly || 0, -1, 1), pw = min(w * 0.72, h * 0.6) * (q.big || 1), ph = h * 0.74 * (q.big || 1), X = x + lx * (w - pw) * 0.56, Y = y + h * 0.05 + ly * h * 0.2;
      p.oval(q.iris || '#4a2a16', X, Y, pw / 2, ph / 2); p.oval('#150b0a', X, Y + ph * 0.05, pw * 0.32, ph * 0.33); p.oval('#ffffff', X - pw * 0.17, Y - ph * 0.22, pw * 0.17, pw * 0.17); if (q.wet) { p.oval('#ffffff', X + pw * 0.2, Y + ph * 0.2, pw * 0.1, pw * 0.1); p.box_('#a8dcff', x - w, y + h * 0.5 - h * 0.14 * q.wet, w * 2, h, 0); }
      p.box_('rgba(20,20,60,.22)', x - w, y - h / 2, w * 2, h * 0.12, 0);
      if (lid > 0.02) { p.box_(o || O, x - w, y - h / 2 - 1, w * 2, 1 + h * (lid * 0.96 + 0.07), 0); p.box_(skin, x - w, y - h / 2 - 1, w * 2, 1 + h * lid * 0.96, 0); }
      if (joy > 0.05) p.oval(skin, x, y + h * (0.95 - joy * 0.42), w * 0.9, h * 0.42);
    });
  }
  /* a mouth: smile -1 to 1, open 0 to 1. Shut it is one thin line; it never shows its teeth */
  function mouth(p, x, y, w, q, c) {
    const s = clamp(q.smile || 0, -1, 1), o = clamp(q.open || 0, 0, 1.2), wob = q.wob ? sin(F.B.frame * 0.9) * q.wob * w * 0.09 : 0, e = s * w * 0.2;
    if (o > 0.1) { const h = w * 0.62 * o, W = w * (0.42 - 0.08 * o + 0.1 * max(0, s)); if (s < 0.3) { /* no grin where nobody's grinning: a small round one, and its corners hang */ const k = p.blob('#6a1c2a', [[x - W * 0.74, y + h * 0.3 - e * 0.5], [x - W * 0.4, y - h * 0.24], [x + W * 0.4, y - h * 0.24], [x + W * 0.74, y + h * 0.3 - e * 0.5], [x + W * 0.46, y + h * 0.72], [x - W * 0.46, y + h * 0.72]], 1); if (o > 0.35) p.within(k, () => p.oval('#c0606c', x, y + h * 0.86, W * 0.56, h * 0.3)); return; } const r = p.blob('#6a1c2a', [[x - W, y - e * 0.7], [x, y - e * 0.1 - h * 0.12], [x + W, y - e * 0.7], [x + W * 0.72, y + h * 0.62], [x, y + h], [x - W * 0.72, y + h * 0.62]], 1); p.within(r, () => p.oval('#e0707c', x, y + h * 1.08, W * 0.8, h * 0.46)); return; }
    p.limb(c, [[x - w * 0.44, y - e + wob], [x - w * 0.2, y + e * 0.3 - wob], [x + w * 0.2, y + e * 0.3 + wob], [x + w * 0.44, y - e - wob]], w * 0.15);
  }
  /* a baseball cap: the dome, and the peak where he looks */
  function cap(p, C, s, c) { p.blob(C[0], [[-13.6 - s * 0.4, -6], [-13.6 - s, -13], [-8 - s, -18.8], [0 - s, -20.2], [8 - s, -18.8], [13.6 - s, -13], [13.6 - s * 0.4, -6]], 1); p.limb(C[2], [[-9 - s, -14.4], [-5.4 - s, -17.2], [0 - s, -18]], 1.6); p.limb(C[1], [[-12.6 - s * 0.6, -7], [0 - s, -6.4], [12.6 - s * 0.6, -7]], 1.6); if (c > -0.35) { const x = s * 10; p.blob(C[0], [[x - 11 + abs(s) * 2.4, -7.6], [x - 6, -9.2], [x + 6, -9.2], [x + 11 - abs(s) * 2.4, -7.6], [x + 9, -4.8], [x, -4], [x - 9, -4.8]], 1); p.limb(C[2], [[x - 7, -7.8], [x + 3, -8]], 1); p.limb(C[1], [[x - 8, -5.4], [x, -4.9], [x + 8, -5.4]], 1.3); } else { p.oval(O, 3 * s, -8.4, 4, 2.6); p.limb(C[1], [[-5, -6.2], [5, -6.2]], 1.6); } }
  /* the edge of the hair in front: from the crown down to low(f), f: how far round from the middle of the face */
  function fringe(p, a, s, C, low, hi) { const N = 26, hair = []; for (let i = 0; i <= N; i++) { const t = -PI / 2 + PI * i / N; hair.push([14.4 * sin(t) - s * 0.6, low(wrap(t - a))]); } for (let i = N; i >= 0; i--) { const t = -PI / 2 + PI * i / N; hair.push([(14.6 + 0.4 * cos(t * 2)) * sin(t) - s * 0.8, -4 - 15 * Math.pow(max(0, cos(t)), 0.55)]); } const h = p.poly(C[0], hair); p.within(h, hi); }
  const HAIR = {
    /* what hangs behind, and what falls over the forehead */
    kinan: [(p, a, s, c, H) => p.blob(H[0], [[-15 - s, -6], [-12.6 - s, -15], [-5 - s, -19.5], [5 - s, -19.5], [12.6 - s, -15], [15 - s, -6], [16 - s, 4], [14 - s, 11.8], [6 - s, 12.8], [-6 - s, 12.8], [-14 - s, 11.8], [-16 - s, 4]], 1),
      (p, a, s, c, H) => fringe(p, a, s, H, (f) => { f = abs(f); return f < 0.98 ? -6.4 + 1.9 * cos(f * 6.4) : f < 1.28 ? -6 + (f - 0.98) / 0.3 * 13.5 : 11.4 - min(2, abs(2 - f)); }, () => { p.blob(H[1], [[-12 - s, -8], [-8 - s, -15.5], [0 - s, -17.6], [6 - s, -16], [2 - s, -13], [-4 - s, -10.5], [-8 - s, -5], [-11.5 - s, 4], [-13 - s, 0]]); p.limb(H[2], [[-8.6 - s, -11.5], [-5 - s, -14.6], [0 - s, -15.6]], 1); for (const f of [-2.7, -2.1, 2.1, 2.7, 3.14]) if (cos(a + f) > 0.1) p.limb(H[1], [[13 * sin(a + f), -8], [13.6 * sin(a + f), 2], [13 * sin(a + f), 9]], 1); })],
    mom: [(p, a, s, c, H) => { p.oval(H[0], -s * 4, -21, 7.4, 5.6, 1); p.limb(H[2], [[-s * 4 - 3.4, -22.6], [-s * 4 + 1, -24]], 1.2); p.blob(H[0], [[-15.4 - s, -5], [-13 - s, -14], [-6 - s, -18.8], [6 - s, -18.8], [13 - s, -14], [15.4 - s, -5], [16.6 - s, 5], [15 - s, 13], [7 - s, 14], [-7 - s, 14], [-15 - s, 13], [-16.6 - s, 5]], 1); },
      (p, a, s, c, H) => fringe(p, a, s, H, (f) => { const u = abs(f - 0.12); return u < 1 ? -10.4 + 5.6 * u * u : abs(f) < 1.36 ? -4 + (abs(f) - 0.94) / 0.42 * 15 : 12.6; }, () => { p.limb(H[1], [[X_(a, 0.12), -17], [X_(a, 0.12), -10.4]], 1); p.limb(H[1], [[-11 - s, -11], [-6 - s, -15.6], [-1 - s, -16.4]], 2.2); p.limb(H[1], [[11 - s, -10], [7 - s, -14.6]], 1.6); for (const f of [-2.7, -2.1, 2.1, 2.7, 3.14]) if (cos(a + f) > 0.1) p.limb(H[1], [[13 * sin(a + f), -8], [14 * sin(a + f), 2], [13.4 * sin(a + f), 10]], 1.1); })],
    dad: [(p, a, s, c, H) => p.blob(H[0], [[-13 - s, -10], [13 - s, -10], [13.6 - s, -2], [12 - s, 4.4], [-12 - s, 4.4], [-13.6 - s, -2]], 1), (p, a, s, c, H, W) => cap(p, W.cap, s, c)],
    shad: [(p, a, s, c, H) => p.blob(H[0], [[-13.4 - s, -10], [13.4 - s, -10], [14 - s, -2], [12.6 - s, 6], [-12.6 - s, 6], [-14 - s, -2]], 1), (p, a, s, c, H, W) => cap(p, W.cap, s, c)],
    nb: [(p, a, s, c, H, W) => { p.blob(H[0], [[-15 - s, -7], [-12 - s, -10], [12 - s, -10], [15 - s, -7], [14.6 - s, 1], [-14.6 - s, 1]], 1); p.blob(W.s[0], [[-12.4 - s * 0.6, -4], [-12 - s * 0.6, -12], [-6 - s * 0.6, -17], [6 - s * 0.6, -17], [12 - s * 0.6, -12], [12.4 - s * 0.6, -4]], 1); p.limb(W.s[3], [[-6, -14], [-1, -15.4]], 1.4); }, () => {}],
    annie: [(p, a, s, c, H) => { const L = []; for (let i = 0; i < 13; i++) { const t = i / 13 * 2 * PI + 0.2; L.push([-s * 1.6 + cos(t) * 14.4, -3 + sin(t) * 13, 6.4 + i % 3 * 0.7]); } const e = p.line / p.k; for (const q of L) p.oval(O, q[0], q[1], q[2] + e, q[2] + e); for (const q of L) p.oval(H[0], q[0], q[1], q[2], q[2]); p.oval(H[0], -s, -3, 14, 13); L.forEach((q, i) => { if (i % 2) p.limb(H[1], [[q[0] - 2.4, q[1] - 1], [q[0], q[1] - 2.8], [q[0] + 2.4, q[1] - 1.4]], 1.2); }); },
      (p, a, s, c, H) => { fringe(p, a, s, H, (f) => { f = abs(f); return f < 1 ? -7 + 1.4 * sin(f * 9 + 1) - (0.5 - f) * 1.4 : f < 1.3 ? -5 + (f - 1) / 0.3 * 11 : 7 + 1.5 * sin(f * 9); }, () => { for (let i = 0; i < 12; i++) { const x = -12 + i * 5 % 25 - s, y = -15 + i * 7 % 11; p.limb(H[i % 3 ? 1 : 2], [[x - 2, y + 1], [x, y - 0.8], [x + 2, y + 0.6]], 1.1); } }); }],
    chenoa: [(p, a, s, c, H) => { const d = s > 0.12 ? -1 : 1, b = c < -0.3, x = b ? 0 : d * 13.4 - s * 3, w = sin(F.B.frame / 24) * 0.8; if (!b) { p.limb(H[0], [[x - d * 3, -11], [x + d * 4, -9], [x + d * 5 + w, 2], [x + d * 3 + w * 1.6, 12]], [7, 8.4, 7.4, 3], 1); p.limb(H[1], [[x + d * 3.4, -7], [x + d * 4 + w, 2]], 1.3); } p.blob(H[0], [[-13.6 - s, -4], [-13 - s, -13], [-6 - s, -19], [6 - s, -19], [13 - s, -13], [13.6 - s, -4], [12 - s, 4], [-12 - s, 4]], 1); if (!b) p.box_('#f6c445', x - 3 - d * 1.4, -14, 4.4, 6.4, 1.4, 1); },
      (p, a, s, c, H) => { fringe(p, a, s, H, (f) => (abs(f) < 0.98 ? -9.6 + (f + 1) * 2.1 : abs(f) < 1.3 ? -6 + (abs(f) - 0.98) / 0.32 * 7 : 2.6), () => { p.limb(H[1], [[-10 - s, -10], [-5 - s, -15], [2 - s, -16.4]], 2); p.limb(H[1], [[9 - s, -9], [6 - s, -13]], 1.3); }); if (c < -0.3) { p.limb(H[0], [[0, -8], [1, 2], [0, 13]], [8, 8.6, 3], 1); p.box_('#f6c445', -3.4, -11, 6.8, 5, 1.4, 1); p.limb(H[1], [[-1.4, -4], [-1, 6]], 1.3); } }]
  };
  const X_ = (a, f) => 13.6 * sin(a + f);
  /* somebody's head. (0, 0): the middle of it; it hangs on a neck 12 below. q: a, lx, ly, lid, joy, brow (1: worried), up (brows), smile, open, wet, tear, tear2, blush, lamp (1: on his head, 2: on) */
  function head(p, who, q) {
    const W = WHO[who], S = W.s, H = W.h, a = wrap(q.a || 0), s = sin(a), c = cos(a), X = (f, r) => (r || 12) * sin(a + f), V = (f) => cos(a + f), kid = who === 'kinan';
    HAIR[who][0](p, a, s, c, H, W);
    const lo = max(-PI / 2, a - 1.2), hi = min(PI / 2, a + 1.2);
    if (hi > lo + 0.1) {
      const l = 12 * sin(lo), r = 12 * sin(hi), L = lo > -PI / 2 + 0.05, Rr = hi < PI / 2 - 0.05, pr = clamp((abs(s) - 0.55) / 0.45, 0, 1), d = s < 0 ? -1 : 1, face = [[l, -11], [r, -11], [r + (Rr ? 0 : 0.2), 3], [r - (Rr ? 0.5 : 2), 8], [r - (Rr ? 2 : 4.6), 10.6], [l + (L ? 2 : 4.6), 10.6], [l + (L ? 0.5 : 2), 8], [l - (L ? 0 : 0.2), 3]];
      if (pr > 0) { p.oval(S[0], 12 * s + d * pr * 1.5, 2.2, 2.6, 2, 1); p.oval(S[0], 10.6 * s + d * pr * 0.6, 7.6, 2.6, 2.6, 1); }
      const f = p.poly(S[0], face, 1); if (pr > 0) { p.oval(S[0], 12 * s + d * pr * 1.2, 2.2, 2.4, 1.8); p.oval(S[0], 10.4 * s, 7.6, 2.4, 2.4); }
      p.within(f, () => { p.poly(S[1], [[X(1.0), -11], [X(1.0) + 14, -11], [X(1.0) + 14, 12], [X(0.7), 12], [X(0.95), 4]]); p.box_(S[1], -14, 9, 28, 3, 0); p.box_('rgba(90,40,40,.28)', -14, -11, 28, 5.4, 0); for (const e of [-1, 1]) if (V(e * 0.8) > 0.2) p.oval(q.blush ? '#e8705e' : '#e08a72', X(e * 0.8, 11.4), 4, (2.6 + (q.blush || 0)) * V(e * 0.8), 1.4 + (q.blush || 0) * 0.6); });
      if (who === 'shad') { const e = [l - (L ? 0.4 : 0), r + (Rr ? 0.4 : 0)]; p.blob(H[0], [[e[0], 1.6], [e[0] + (e[1] - e[0]) * 0.14, 4.4], [X(0) - 4 * max(0.4, V(0)), 3.2], [X(0) + 4 * max(0.4, V(0)), 3.2], [e[1] - (e[1] - e[0]) * 0.14, 4.4], [e[1], 1.6], [e[1] + 0.2, 8], [e[1] - (e[1] - e[0]) * 0.16, 12.6], [e[0] + (e[1] - e[0]) * 0.16, 12.6], [e[0] - 0.2, 8]], 1); p.limb(H[1], [[X(-0.4), 11], [X(0.2), 11.4]], 1.2); }
      for (const e of [-1, 1]) { const v = V(e * 0.5); if (v < 0.22) continue; const x = X(e * 0.5, 11.8), w = 5.6 * Math.pow(v, 0.75), y = -1.1; eye(p, x, y, w, 6, q, S[0]); if (q.tear > 0 && (e > 0 ? 1 : q.tear2) && !(q.joy >= 0.9)) { const u = q.tear % 1, Y = y + 3.4 + u * 7.4; p.within(f, () => p.box_('rgba(190,230,255,.75)', x - 0.45, y + 3, 0.9, u * 7.4, 0)); p.oval('#c4e8ff', x, Y, 0.95, 1.25); p.oval('#ffffff', x - 0.25, Y - 0.35, 0.35, 0.35); }
        const br = q.brow || 0, b0 = (kid ? -5.9 : -6.1) - (q.up || 0) * 1.5; p.limb(W.brow, [[x - e * w * 0.5, b0 - max(0, br) * 1.7 - min(0, br) * 1.4], [x + e * w * 0.52, b0 + max(0, br) * 0.6]], kid || who === 'annie' || who === 'chenoa' || who === 'mom' ? 1.35 : 1.7); }
      if (pr < 0.7) p.oval(S[2], X(0, 12), 2.6, 1.1, 0.7); { const mv = max(0.42, V(0)); if (V(0) > 0.12) { const mx = X(0, 10.6); if (who === 'dad' || who === 'shad') p.limb(who === 'dad' ? '#5a4030' : H[2], [[mx - 5 * mv, 5.6], [mx - 2.4 * mv, 4.5], [mx, 5], [mx + 2.4 * mv, 4.5], [mx + 5 * mv, 5.6]], 1.9); mouth(p, mx, who === 'dad' || who === 'shad' ? 7.4 : 6.1, 6.6 * mv, q, who === 'shad' ? '#c8785c' : '#7c3c30'); } }
    }
    HAIR[who][1](p, a, s, c, H, W);
    if (who !== 'mom' && who !== 'annie') for (const e of [-1, 1]) if (V(e * 1.42) > 0.05 && V(e * 1.42) < 0.98) { const x = X(e * 1.42, kid ? 12.8 : 12.4), y = kid ? 0.6 : 0; p.oval(S[0], x, y, 2 * max(0.4, V(e * 1.42)) + 0.5, 3, 1); p.oval(S[1], x, y + 0.4, 1, 1.6); }
    if (q.lamp) { const y = (t) => -9.4 - 1.6 * cos(t), b = []; for (let i = 0; i <= 12; i++) { const t = -PI / 2 + PI * i / 12; b.push([14.8 * sin(t) - s * 0.7, y(t)]); } p.limb('#3c4266', b, 2.2, 1); p.limb('#7480ac', b.slice(0, 6), 0.7); if (c > -0.2) { const x = X(0, 13.6); p.box_('#59618c', x - 3.4 * max(0.6, c), -14.2, 6.8 * max(0.6, c), 6.6, 1.6, 1); p.oval(q.lamp > 1 ? '#fffbe0' : '#aab6d8', x, -10.9, 2.3 * max(0.6, c), 2.3, 1); if (q.lamp < 2) p.oval('#e8f0ff', x - 0.7, -11.6, 0.7, 0.7); } }
  }
  const kinHead = (p, q) => head(p, 'kinan', q);
  /* a neck and a pair of shoulders under a head at (0, 0), for a face that fills the picture. long: how far down they go */
  function bust(p, who, q) {
    const W = WHO[who], T = W.top, A = W.slv, b = wrap(q.b == null ? (q.a || 0) * 0.5 : q.b), s = sin(b), c = cos(b), y1 = 34 + (q.long || 0), x = 9 * s; p.box_(W.s[1], -4.6 + s, 8, 9.2, 10, 2, 1);
    const t = p.poly(T[0], [[-21, y1], [-21, 22.6], [-19.4, 18.6], [-14, 15.6], [-5, 13.8], [5, 13.8], [14, 15.6], [19.4, 18.6], [21, 22.6], [21, y1]], 1);
    p.within(t, () => { p.box_(T[1], 13.6, 10, 12, 60 + y1, 0); if (A !== T) for (const e of [-1, 1]) p.box_(e < 0 ? A[0] : A[1], e < 0 ? -24 : 13.4, 10, 10.6, 60 + y1, 0); p.limb(T[2], [[-18.6, 20.4], [-14, 17], [-6, 15.4]], 1.4); if (c > 0.1) front(p, who, x, 13.4, y1 + 2, 6.4); else if (who === 'shad' || who === 'dad') { p.box_(who === 'dad' ? '#c9d4dc' : '#d8f03a', -10, 10, 2.4, 60 + y1, 0); p.box_(who === 'dad' ? '#c9d4dc' : '#d8f03a', 8, 10, 2.4, 60 + y1, 0); } });
    if (who === 'kinan' && c > 0.1) p.limb(GOLD, [[x - 8, 14.4], [x - 5, 13.6]], 1.6);
  }
  /* what's on the front of somebody's chest. x: its middle, from y0 to y1, w: half as wide as it is open at the top */
  function front(p, who, x, y0, y1, w) {
    const h = y1 - y0; if (who === 'kinan') { p.poly('#f4f0e6', [[x - w, y0 - 3], [x + w, y0 - 3], [x + w * 0.4, y1 - 5], [x - w * 0.4, y1 - 5]]); p.limb(GOLD, [[x - w, y0 - 2], [x - w * 0.4, y1 - 5]], 2); p.limb(GOLD, [[x + w, y0 - 2], [x + w * 0.4, y1 - 5]], 2); p.limb(RED[1], [[x, y1 - 5], [x, y1 + 6]], 1); }
    else if (who === 'mom') { p.poly('#f4f0e6', [[x - w * 0.9, y0 - 3], [x + w * 0.9, y0 - 3], [x + w * 0.5, y0 + 2.4], [x, y0 + 4.4], [x - w * 0.5, y0 + 2.4]]); p.limb(WHO.mom.top[1], [[x - w, y0 - 1], [x, y0 + 5.4], [x + w, y0 - 1]], 1.2); }
    else if (who === 'dad') { for (const e of [-1, 1]) p.box_('#c9d4dc', x + e * 7.4 - 1.1, y0 - 3, 2.2, h + 12, 0); p.box_('#e8e870', x - 24, y0 + h * 0.52, 48, 2.2, 0); p.box_('#c9d4dc', x - 24, y0 + h * 0.52 + 2.2, 48, 0.9, 0); p.limb(WHO.dad.top[1], [[x, y0 + 2], [x, y1 + 6]], 1); p.limb(WHO.dad.top[2], [[x - 4, y0 - 1.6], [x, y0 + 2.4], [x + 4, y0 - 1.6]], 1.6); }
    else if (who === 'shad') { for (const e of [-1, 1]) p.box_('#d8f03a', x + e * 6.6 - 1.5, y0 - 3, 3, h + 12, 0); p.box_('#d8f03a', x - 24, y0 + h * 0.55, 48, 2.6, 0); p.poly('#626a7c', [[x - 4, y0 - 3], [x + 4, y0 - 3], [x, y0 + 4]]); p.limb(WHO.shad.top[1], [[x, y0 + 4], [x, y1 + 6]], 1); }
    else if (who === 'annie') { p.poly('#f4e4c8', [[x - w * 0.8, y0 - 3], [x + w * 0.8, y0 - 3], [x + 1, y0 + h * 0.36], [x - 1, y0 + h * 0.36]]); p.limb(WHO.annie.top[1], [[x, y0 + h * 0.36], [x, y1 + 6]], 1.1); for (let i = 0; i < 2; i++) p.oval('#f6c445', x + 2.6, y0 + h * (0.5 + i * 0.24), 0.9, 0.9); }
    else if (who === 'chenoa') { p.limb('#342a3c', [[x - w * 0.7, y0 - 0.6], [x, y0 + 1.6], [x + w * 0.7, y0 - 0.6]], 1.8); p.box_('#f4f0e6', x - 3, y0 + h * 0.36, 6, 2, 0.6); }
    else { p.poly('#f4f0e6', [[x - 4, y0 - 3], [x + 4, y0 - 3], [x, y0 + h * 0.5]]); p.limb(WHO.nb.top[2], [[x - 5, y0 - 1], [x, y0 + h * 0.5], [x + 5, y0 - 1]], 2); p.limb(WHO.nb.top[2], [[x - 24, y1 - 7], [x + 24, y1 - 7]], 2); }
  }
  /* a hand at the end of an arm; n: how many fingers show */
  function paw(p, x, y, r, c, o) { p.oval(c[0], x, y, r, r * 0.95, 1); p.oval(c[3] || c[0], x - r * 0.25, y - r * 0.3, r * 0.45, r * 0.4); if (o) p.oval(c[0], x + o * r * 0.7, y - r * 0.75, r * 0.42, r * 0.5, 1); }
  /* all of somebody. (0, 0): the snow under him. big: how big his head is; socks: 1 or [left, right] colours; hang: a jacket of that colour over his arm. pose: 'sit' (cross-legged), 'stand', 'walk' and 'run' (w: where he is in his step), 'fall' (on his back). b: where his body faces; hL, hR: where his hands are */
  const kinan = (p, q) => human(p, 'kinan', q);
  function human(p, who, q) {
    const W = WHO[who], RED = W.top, SL = W.slv, JEAN = W.pants, SH = W.shoe, SK = W.s;
    const b = wrap(q.b == null ? (q.a || 0) * 0.7 : q.b), s = sin(b), c = cos(b), d = s < 0 ? -1 : 1, pose = q.pose || 'stand', sit = pose === 'sit', B = F.B.frame, w = q.w || 0, br = sin((q.t == null ? B : q.t) / 26) * 0.5, run = pose === 'run', go = run || pose === 'walk', bob = go ? abs(sin(w)) * (run ? 3.4 : 1.4) : 0, sh = (q.sad || 0) * 2.2;
    p.push(); if (W.k !== 1 || W.w !== 1) p.size(W.k * W.w, W.k); if (pose === 'fall') { p.move(0, -9); p.turn(-1.35 * (q.fd || 1)); p.move(0, 22); }
    const hip = sit ? -8 : -19 - bob; if (run) { p.move(0, hip); p.turn(0.2 * d); p.move(0, -hip); }
    const top = hip - 25 + sh - br * 0.6, arm = (sx, to, near, bend) => { const S0 = [sx, top + 5.4], t = to || [sx + d * 2, hip - 2], j = reach(S0, t, 11.4, bend), h = j[2], u = Math.hypot(h[0] - j[1][0], h[1] - j[1][1]) || 1, e = [(h[0] - j[1][0]) / u, (h[1] - j[1][1]) / u]; p.limb(near ? SL[0] : SL[1], j, [9.4, 8.4, 7.6], 1); if (near) p.limb(SL[2], [[S0[0] - 1.6, S0[1] - 0.6], [j[1][0] - 1.8, j[1][1] - 0.8]], 1.5); p.limb(W.cuff, [[h[0] - e[0] * 0.6, h[1] - e[1] * 0.6], [h[0] + e[0] * 0.8, h[1] + e[1] * 0.8]], 7.8, 1); const X = h[0] + e[0] * 4, Y = h[1] + e[1] * 4; if (q.mit && near) { p.oval('#9a52e0', X, Y, 4.8, 4.6, 1); } else paw(p, X, Y, 3.9, SK, 0); };
    /* a leg */
    const leg = (x, f, near) => { const st = go ? sin(w + f) * (run ? 13 : 7) * d : 0, up = go ? max(0, cos(w + f)) * (run ? 9 : 3) : 0; const k = [x + st * 0.4 + d * (go ? up * 0.5 : 0), hip * 0.5 - up * 0.5], ft = [x + st, -3.4 - up]; p.limb(near ? JEAN[0] : JEAN[1], [[x * 0.8, hip - 1], k, ft], [10, 9, 8], 1); const so = q.socks ? (Array.isArray(q.socks) ? q.socks[x < 0 ? 0 : 1] : '#e8e0f0') : null; p.blob(so || SH[0], [[ft[0] - 4.4, ft[1] - 3], [ft[0] + 4, ft[1] - 3], [ft[0] + 4.4 + max(0, s) * 3, ft[1] + 1], [ft[0] + 4 + max(0, s) * 3, ft[1] + 3.6], [ft[0] - 4 + min(0, s) * 3, ft[1] + 3.6], [ft[0] - 4.4 + min(0, s) * 3, ft[1] + 1]], 1); if (!so) p.box_(SH[2], ft[0] - 4.4, ft[1] - 4.6, 8.8, 2.2, 1); };
    if (sit) { /* one leg under the other */
      p.limb(JEAN[1], [[8, -6], [16 + s * 3, -5], [3, -3.4]], [11, 9, 8], 1); p.limb(JEAN[0], [[-8, -6], [-17 + s * 4, -5], [-2 + s * 4, -2.6]], [11, 9.4, 8], 1); p.limb(JEAN[2], [[-10, -8.4], [-16 + s * 4, -7.4]], 1.8); for (const e of [[7, SH[1]], [-6 + s * 6, SH[0]]]) { p.blob(e[1], [[e[0] - 6, -5], [e[0] + 5, -5.4], [e[0] + 6.4, -1.6], [e[0] + 3, 0.6], [e[0] - 6.6, 0.4], [e[0] - 7.4, -2.4]], 1); } }
    else if (pose === 'fall') { for (const e of [-1, 1]) { const k = sin((q.t || B) / 5 + e) * 2.4 * (q.kick || 0); p.limb(e > 0 ? JEAN[0] : JEAN[1], [[e * 4, hip], [e * 6 - 9, hip + 8], [e * 6 - 17 + k, hip + 3 - k]], [10, 9, 8], 1); p.oval(SH[0], e * 6 - 21 + k, hip + 1 - k, 5.4, 4.6, 1); } }
    else { leg(-5.4 * max(0.45, abs(c)), 0, d > 0 ? 0 : 1); leg(5.4 * max(0.45, abs(c)), PI, d > 0 ? 1 : 0); }
    const ln = q.lean || 0; let hL = q.hL, hR = q.hR; if (ln) { const un = (h) => { if (!h) return h; const x = h[0], y = h[1] - hip, k = cos(-ln), z = sin(-ln); return [x * k - y * z, x * z + y * k + hip]; }; hL = un(hL); hR = un(hR); p.move(0, hip); p.turn(ln); p.move(0, -hip); }
    const ws = 12.6 - 1.8 * abs(s), fx = 11 * s, far = d > 0 ? 1 : -1;   /* the arm on the far side first */
    const sL = -10.4 * max(0.36, abs(c)) - (d > 0 ? 0 : 1), sR = 10.4 * max(0.36, abs(c)) + (d > 0 ? 1 : 0), swing = (f) => (go ? [sin(w + f) * (run ? 15 : 7) * d + (run ? d * 3 : 0), hip - 3 - (run ? 6 : 0)] : null);
    const A1 = () => arm(sL, hL || (swing(PI) ? [sL + swing(PI)[0], swing(PI)[1]] : [sL - 1.6, hip + 1]), d > 0 || c > 0.75, q.eL == null ? 1 : q.eL), A2 = () => arm(sR, hR || (swing(0) ? [sR + swing(0)[0], swing(0)[1]] : [sR + 1.6, hip + 1]), d <= 0 || c > 0.75, q.eR == null ? -1 : q.eR), under = c < 0 ? 1 : 0;
    if (q.under || under) { A1(); A2(); } else if (far > 0) { if (abs(c) < 0.75) A2(); } else if (abs(c) < 0.75) A1();
    p.oval(SK[1], s * 1.5, top - 1, 4.6, 5, 1);
    const t = p.blob(RED[0], [[-ws + 2.4, top + 1.6], [-5, top - 1], [5, top - 1], [ws - 2.4, top + 1.6], [ws, top + 8], [ws - 0.6, hip + 1], [ws - 1.6, hip + 4], [-ws + 1.6, hip + 4], [-ws + 0.6, hip + 1], [-ws, top + 8]], 1);
    p.within(t, () => { p.box_(RED[1], ws * 0.42, top - 4, 30, 60, 0); p.box_(RED[1], -20, hip - 1.6, 40, 2, 0); p.limb(RED[2], [[-ws + 2.6, top + 4], [-ws + 2, hip - 4]], 2.2); if (c > 0.1) front(p, who, fx, top - 1, hip, 5.4 * Math.pow(c, 0.7)); else if (who === 'kinan') p.limb(GOLD, [[-20, top + 9], [20, top + 9]], 2.4); else if (who === 'dad' || who === 'shad') p.limb(who === 'dad' ? '#e8e870' : '#d8f03a', [[-20, hip - 11], [20, hip - 11]], 2.6); });
    if (q.tied) { const y = hip - 1; p.limb(LIL[0], [[-ws + 1, y], [0, y + 1.6], [ws - 1, y]], 5.4, 1); p.limb(LIL[2], [[-ws + 1.6, y - 1.6], [0, y], [2, y]], 1.4); const kx = clamp(fx * 0.8, -8, 8); if (c > -0.1) { p.limb(LIL[1], [[kx, y + 1], [kx - 4.6, y + 9]], 4.6, 1); p.limb(LIL[0], [[kx, y + 1], [kx + 4.8, y + 8.4]], 4.6, 1); p.oval(LIL[2], kx, y + 1.6, 3.4, 3, 1); } else p.blob(LIL[0], [[-10, y + 1], [10, y + 1], [11, y + 12], [-11, y + 12]], 1); }
    if (!(q.under || under)) { if (abs(c) >= 0.75) { A1(); A2(); } else if (far > 0) A1(); else A2(); }
    if (q.hang) { const x = sL - 3, y = top + 17; p.blob(q.hang, [[x - 5, y - 3], [x + 9, y - 3], [x + 10, y + 16], [x + 3, y + 18], [x - 6, y + 16]], 1); p.limb(mix(q.hang, '#ffffff', 0.35), [[x - 3, y], [x - 4, y + 13]], 1.4); p.limb(mix(q.hang, '#1a1440', 0.35), [[x + 6, y], [x + 6.4, y + 14]], 2.4); }
    const hz = q.big || (W.k > 1 ? 0.95 : 1); p.push(); p.move(s * 1.4 + (q.nx || 0), top - 13 * (0.5 + hz * 0.5) + (q.ny || 0) + sh * 0.5); p.turn((q.tilt || 0) - ln * 0.7); if (hz !== 1) p.size(hz); head(p, who, q); p.pop(); p.pop();
    return top;
  }

  /* ---- GLITCHY: small, purple, one eye; his ears say what he doesn't ---- */
  const GP = ['#7d35d4', '#5a1fa6', '#a266f2', '#c79cff'], PNK = '#ff4fe6', CYN = '#35f2d0';
  /* q: a, ears (0: hanging, 1: up) or [left, right], sad (his shoulders), lid, lx, ly, smile, open, joy, hL, hR (hands), n (fingers up on hR), tall, coat (his jacket), zip (0 to 1), glitch, card, stand, w (his step) */
  function glitchy(p, q) {
    const a = wrap(q.a || 0), s = sin(a), c = cos(a), t = q.t == null ? F.B.frame : q.t, sd = q.sad || 0, st = q.stand || 0, foot = st * 5 + (q.up || 0), br = sin(t / 30) * 0.4, H = 25.4 - sd * 1.8 + (q.tall || 0) * 3.4 + br, W = 13.6 - 1.2 * abs(s) + sd * 0.5, top = -H - foot, E = Array.isArray(q.ears) ? q.ears : [q.ears == null ? 0.4 : q.ears, q.ears == null ? 0.4 : q.ears];
    p.push(); if (q.tilt) { p.move(0, -6); p.turn(q.tilt); p.move(0, 6); }
    const jit = q.glitch > 0 && hash(t >> 2, 5) % 10 < q.glitch * 7 ? 1 : 0;
    const ear = (e) => { const x = 8 * (e || 0) * max(0.35, abs(c)) - s * 2 * (e ? 1 : 0), k = e < 0 ? E[0] : E[1], sw = sin(t / 34 + e * 2) * 0.05 + (q.sway || 0) * 0.5, an = (e ? e * (1.95 - 1.68 * clamp(k, 0, 1.15)) : (0.9 - 0.9 * clamp((E[0] + E[1]) / 1.2, 0, 1)) * (s < 0 ? -1 : 1)) + sw, L = e ? 7 : 6; const m = [x + sin(an * 0.55) * L * 0.8, top + 1 - cos(an * 0.55) * L * 0.8], z = [m[0] + sin(an) * L, m[1] - cos(an) * L]; p.limb(CYN, [[x, top + 1.5], m, z], [3, 2.4, 2], 1); p.oval('#c8fff0', z[0], z[1], 2, 2, 1); };
    const arm = (e, to, n) => { const S0 = [e * (W - 0.6) * max(0.55, abs(c)), top + 12.5 + sd * 1.4], T0 = to || [S0[0] + e * 3, top + 20 + sd], j = reach(S0, T0, 6.4, -e), h = j[2]; const C = q.coat > 0.4 ? LIL : GP; p.limb(q.coat > 0.4 ? LIL[0] : e * s > 0.3 ? GP[1] : GP[0], j, [5.6, 5.2, 4.8], 1); if (q.coat > 0.4) p.limb(LIL[3], [h, [h[0] + 0.1, h[1] + 0.1]], 5.6, 1); if (n) for (let i = 0; i < 4; i++) { const u = clamp(n - i, 0, 1), an = -1.571 + (i - 1.5) * 0.42; if (u > 0) p.limb(GP[2], [[h[0], h[1] - 1], [h[0] + cos(an) * (3 + 3.4 * u), h[1] - 1 + sin(an) * (3 + 3.4 * u)]], 2.1, 1); } p.oval(GP[0], h[0], h[1] - (q.coat > 0.4 ? 0.6 : 0), 3.3, 3.2, 1); p.oval(GP[2], h[0] - 0.9, h[1] - 1, 1.3, 1.1); };
    if (st > 0) for (const e of [-1, 1]) { const u = q.w ? sin(q.w + (e > 0 ? PI : 0)) : 0, x = e * 5.4 * max(0.6, abs(c)) + u * 3 * (s || 0.4); p.limb(GP[1], [[x, -foot - 1], [x, -2 - max(0, u) * 2]], 5, 1); p.oval(GP[1], x + s, -1.4 - max(0, u) * 2, 4, 2.4, 1); }
    ear(0); const near = (e) => (c >= 0 ? 1 : 0) || abs(c) < 0.5 && e * s < 0; ear(-1); ear(1); for (const e of [-1, 1]) if (!near(e)) arm(e, e < 0 ? q.hL : q.hR, e > 0 ? q.n : 0);
    if (jit) for (const e of [[-1.6, CYN], [1.6, PNK]]) p.box_(e[1], -W + e[0], top, W * 2, H, 3.4);
    const b = p.box_(GP[0], -W, top, W * 2, H, 3.6, 1);
    p.within(b, () => { p.box_(GP[1], W * 0.55, top - 1, 20, 40, 0); p.box_(GP[1], -20, -foot - 3, 40, 6, 0); p.box_(GP[2], -W, top + 4, 2.4, H - 9, 0); p.box_(PNK, -20, top - 1, 40, 4.9, 0); p.box_('#ffa0f4', -W, top - 1, W * 1.2, 2.2, 0); p.box_(CYN, -20, -foot - 5.6, 40, 3, 0); p.box_('#1cb8a8', W * 0.55, -foot - 5.6, 20, 3, 0);
      if (c < 0.1) { /* his back: a seam and four small screws */ const X = -11 * s; p.limb(GP[1], [[X, top + 5], [X, -foot - 6]], 1); for (const u of [-1, 1]) for (const v of [7.4, 13]) { const x = 12 * sin(a - PI + u * 0.62); p.oval(GP[1], x, top + v, 1.1, 1.1); p.oval(GP[2], x - 0.3, top + v - 0.3, 0.4, 0.4); } } });
    if (q.coat > 0) { /* his jacket, and its zipper that always sticks */
      const y = top + H * (1 - 0.6 * clamp(q.coat * 1.4, 0, 1)), k = p.blob(LIL[0], [[-W - 1, y + 1], [0, y + 2], [W + 1, y + 1], [W + 1.4, -foot - 4], [W, -foot], [-W, -foot], [-W - 1.4, -foot - 4]], 1); p.within(k, () => { p.box_(LIL[1], W * 0.5, top, 20, 40, 0); p.limb(LIL[2], [[-W + 1.4, y + 4], [-W + 1, -foot - 2]], 1.8); if (c > 0) { const X = 11 * s; if (q.zip < 1) p.poly(GP[0], [[X - 3.4 * (1 - (q.zip || 0)), y], [X + 3.4 * (1 - (q.zip || 0)), y], [X, -foot - (q.zip || 0) * 10]]); p.limb('#dfe6f4', [[X, y + 2 + (1 - (q.zip || 0)) * 9], [X, -foot]], 1.2); p.box_('#8894b4', X - 1.2, y + 2 + (1 - (q.zip || 0)) * 9 - 1, 2.4, 3, 0.6); } }); p.limb(LIL[3], [[-W, y + 1.6], [0, y + 3], [W, y + 1.6]], 4, 1); }
    for (const e of [-1, 1]) if (near(e)) arm(e, e < 0 ? q.hL : q.hR, e > 0 ? q.n : 0);
    /* the eye: big, and it sticks out a little when one sees him from the side */
    if (c > -0.12) { const v = max(0.3, Math.pow(max(0, c), 0.7)), x = 12.4 * s, y = top + 10.2; eye(p, x, y, 13 * v, 10.2, Object.assign({ iris: '#2a1040' }, q), GP[0]); for (const e of [-1, 1]) if (cos(a + e * 0.95) > 0.25) p.oval('#ff8ac8', 12.6 * sin(a + e * 0.95), top + 16.2, 2 * cos(a + e * 0.95), 1); if (c > 0.05) mouth(p, 11.6 * s, top + 17.6, 5.6 * max(0.5, v), q, '#2a1040'); if (q.wet > 0.4 && q.tear) { const u = q.tear % 1; p.oval('#c4e8ff', x + 1, y + 5 + u * 9, 0.9, 1.2); } }
    if (jit) { const y = top + 4 + hash(t >> 2, 9) % 14; p.box_(hash(t >> 2, 3) % 2 ? CYN : PNK, -W - 2, y, W * 2 + 4, 1.4, 0); }
    p.pop(); return top;
  }

  /* ---- THE CLASS: nineteen of the same, in snowsuits and orange vests. 0 is Pim, at the end of the rope; 18 is TUM, at the front. Suits and toques as in the castle ---- */
  const NAMES = ['PIM', 'LEFTY', 'FIZZ', 'OSK', 'WEE', 'OTTI', 'NOX', 'ASKA', 'INKA', 'BUBB', 'BAM', 'BIM', 'TIPS', 'WALDA', 'ROLO', 'YOLI', 'LULU', 'HIX', 'TUM'], NB = ['#4058b0', '#293c84', '#6480d8', '#a8e6ff'];
  const CLOTH = ['#5a90e8', '#4cb884', '#f088b4', '#b078e0', '#58c0c4', '#a4cc50', '#e8dcc8'], WOOL = ['#f0b040', '#f088b4', '#4cb884', '#e8605a', '#5a90e8', '#f4ecdc', '#b078e0', '#a4cc50'];
  const SUIT = NAMES.map((n, i) => CLOTH[((19 - i) * 3 + 1) % 7]), TOQUE = NAMES.map((n, i) => { const c = 19 - i, h = WOOL[(c * 5 + 3) % 8]; return c === 3 || h === SUIT[i] ? '#f0b040' : h; }), MITT = TOQUE.map((c) => mix(c, '#ffffff', 0.25));
  const VEST = ['#f58a30', '#c8641e', '#ffb666', '#ffee9a'];
  /* a very ordinary rock */
  function rock(p, x, y, z) { p.push(); p.move(x, y); p.size(z || 1); p.blob('#8c8c98', [[-7.4, 1], [-6, -4], [-1, -6], [5, -4.6], [7.6, 0], [5.6, 4.4], [-1, 5.6], [-6, 4.4]], 1); p.blob('#b4b4c0', [[-5, -1], [-3.6, -3.8], [0.6, -4.8], [2, -3], [-1, -0.8]]); p.limb('#6c6c7c', [[2, 1], [4.6, 2.4], [2, 3.6]], 1); p.pop(); }
  /* a flashlight. (0, 0): where a hand holds it; r: which way it shines, on: 0 to 1 */
  function torch(p, x, y, r, on_) { p.push(); p.move(x, y); p.turn(r); p.box_('#e85a50', -5, -2, 9, 4, 1, 1); p.box_('#ff9a8c', -4.6, -1.8, 8, 1.1, 0); p.poly('#c8d0e0', [[4, -2], [7.4, -3.4], [7.4, 3.4], [4, 2]], 1); p.oval(on_ ? '#fffbe0' : '#8898b8', 7.6, 0, 1.2, 2.8); p.pop(); }
  /* q: i, a (3.14: his back), pose: 'sleep' | 'sit' | 'stand', lid, lx, ly, smile, open, joy, tear, hL, hR, w, tilt, torch (Pim's flashlight on its string), hide (mittens over his eyes), rock (she holds it with both arms), light: [x, y, r, on] = the flashlight in her right hand */
  function small(p, q) {
    const i = q.i || 0, pim = i === 0, a = q.a || 0, s = sin(a), c = cos(a), C = SUIT[i], D = mix(C, '#1a1440', 0.4), L = mix(C, '#ffffff', 0.35), M = MITT[i], sit = q.pose !== 'stand', sl = q.pose === 'sleep', t = q.t == null ? F.B.frame : q.t, br = sin(t / 32 + i * 1.7) * (sl ? 0.9 : 0.4), z = pim ? 0.88 : 0.96 + (i * 7 % 5) * 0.03, leg = sit ? 4 : 7, BO = (e) => (i === 1 ? (e < 0 ? ['#e8605a', '#ff9a8c'] : ['#58c0c4', '#98e8ec']) : ['#e87a30', '#ffb060']);
    p.push(); p.size(z); if (q.tilt) p.turn(q.tilt); const bob = q.w ? abs(sin(q.w)) * 1.4 : 0; if (bob) p.move(0, -bob);
    if (sit) for (const e of [-1, 1]) { p.limb(D, [[e * 4, -4], [e * 6 + s * 3, -2.6]], 6, 1); p.oval(BO(e)[0], e * 7 + s * 3, -2.2, 3.4, 2.8, 1); p.oval(BO(e)[1], e * 7 + s * 3 - 1, -3.2, 1.2, 0.8); } else for (const e of [-1, 1]) { const u = q.w ? sin(q.w + (e > 0 ? PI : 0)) * 3 : 0; p.limb(D, [[e * 3.6, -7], [e * 3.6 + u, -2.6]], 6, 1); p.blob(BO(e)[0], [[e * 3.6 + u - 3, -3.6], [e * 3.6 + u + 3, -3.6], [e * 3.6 + u + 3.4 + s, 0], [e * 3.6 + u - 3.4 + s, 0]], 1); }
    const top = -leg - 14 - br * 0.5, arm = (e, to) => { const S0 = [e * 7.4 * max(0.6, abs(c)), top + 5], j = reach(S0, to || [e * 9, top + 12], 5.4, e); p.limb(C, j, [5.4, 5, 4.6], 1); p.oval(M, j[2][0], j[2][1], 2.7, 2.7, 1); return j[2]; };
    const both = q.rock || q.hide, hL = q.rock ? [-5.6, top + 10] : q.hL, hR = q.rock ? [5.6, top + 10] : q.light ? [q.light[0], q.light[1]] : q.hR; if (c < 0.2 && !both) { arm(-1, hL); arm(1, hR); }
    const b = p.blob(C, [[-6, top + 1], [6, top + 1], [8.8, top + 7], [8.6, -leg], [6, -leg + 2.4], [-6, -leg + 2.4], [-8.6, -leg], [-8.8, top + 7]], 1); p.within(b, () => { p.box_(D, 4.4, top - 2, 9, 30, 0); p.box_(VEST[0], -12, top + 2.4, 24, 10, 0); p.box_(VEST[1], 4.4, top + 2.4, 12, 10, 0); p.box_(VEST[3], -12, top + 9.4, 24, 1.7, 0); if (c > -0.3) { p.box_(VEST[3], -5.4 + s * 5, top, 1.6, 11, 0); p.box_(VEST[3], 4 + s * 5, top, 1.6, 11, 0); } else p.box_(VEST[3], -12, top + 5, 24, 1.4, 0); p.box_(L, -9, top + 12.6, 2, 6, 0); if (c > 0.3 && p.k > 1.7) { p.box_('#fff6e0', s * 6 - 4.4, top + 4.4, 8.8, 4, 0.6); } });
    if (c > 0.55 && p.k > 1.7 && !q.rock) { const [X, Y] = p.at(s * 6, top + 6.6); F.text(p.g, NAMES[i], X, Y, '#5a3020', max(5, Math.round((NAMES[i].length > 4 ? 2.9 : 3.4) * p.k)), false); }
    if (pim && q.torch && !q.light) { p.limb('#e8d8b0', [[-3, top + 2], [-4, top + 9]], 0.8); p.limb('#e85a50', [[-4, top + 9], [-4 + s, top + 13]], 3, 1); p.oval(q.torch > 1 ? '#fff6c0' : '#aab6d8', -4 + s, top + 14, 1.7, 1.3); }
    if (q.rock) rock(p, s * 3, top + 8, 0.78);
    if (c >= 0.2 && !q.hide || q.rock) { arm(-1, hL); const h = arm(1, hR); if (q.light) torch(p, h[0], h[1], q.light[2], q.light[3]); }
    p.push(); p.move(s * 1.4, top - 7.4 + (sl ? 1.4 + br * 0.6 : 0)); if (sl || q.nod) p.turn((q.nod || 0) + (sl ? (i % 2 ? 0.34 : -0.3) : 0));
    const h = p.oval(NB[0], 0, 0, 9.6, 8.8, 1); p.within(h, () => { p.oval(NB[1], 6, 4, 9, 9); p.oval(NB[0], -2.4, -1.6, 9, 8.6); p.oval(NB[2], -5.4, -2, 2.6, 3); if (c > -0.2) for (const f of [[-0.95, 3.4], [-0.8, 5], [-0.16, 3.4], [0.16, 3.8], [0.8, 4.6], [0.95, 3]]) { const v = cos(a + f[0]); if (v > 0.2) p.oval(NB[3], 9.6 * sin(a + f[0]), f[1], 0.7, 0.7); } });
    if (c > -0.2) { for (const e of [-1, 1]) { const v = cos(a + e * 0.44), x = 9.4 * sin(a + e * 0.44); if (v > 0.25) eye(p, x, 0.9, 4.7 * v, 5.2, Object.assign({ iris: '#1c2c5c' }, q, sl ? { lid: 1, joy: 0 } : null), NB[0]); if (q.tear && v > 0.4 && e > 0) { const u = q.tear % 1; p.oval('#c8ecff', x + 0.4, 4 + u * 5, 0.9, 1.3); } } if (c > 0.15) mouth(p, 9 * s, 6, 3.8 * c, Object.assign({ smile: 0.3 }, q), '#101c40'); }
    /* the toque: a cuff, a cap and a pompom. Hers comes down to her eyes */
    const ty = pim ? -3 : -5, tw = pim ? 11.4 : 9.8, cc = TOQUE[i]; p.blob(cc, [[-tw + 0.6, ty], [-tw + 1.6, ty - 6], [-3, ty - 10.4], [4, ty - 10.2], [tw - 1.6, ty - 6], [tw - 0.6, ty]], 1); p.limb(mix(cc, '#ffffff', 0.4), [[-tw + 3, ty - 4], [-3.4, ty - 8.4]], 1.6); p.limb('#f4ecdc', [[-tw + 0.8, ty - 0.4], [0, ty + 0.9], [tw - 0.8, ty - 0.4]], 3.4, 1); p.oval('#fffaf0', s * -1 + (pim ? 1.6 : 0), ty - 11, 2.9, 2.7, 1); p.pop();
    if (q.hide) for (const e of [-1, 1]) { const H = [e * 4.2 + s * 3, top - 6.4]; p.limb(C, [[e * 7.4, top + 5], [e * 10, top], H], [5.4, 5, 4.6], 1); p.oval(M, H[0], H[1], 4, 3.4, 1); } p.pop();
  }

  /* ---- MISS TALLY: as big as a hill, and very kind. Her toque and her mittens are the ones he has walked over in 20-8 ---- */
  const TB = NB, KN = ['#2f9a86', '#f0eee4', '#e05a50', '#ff8c7c', '#a83840'];
  /* her toque: green and white, with a red cuff, and a small red lamp on top so that nobody flies into it. (0, 0): the middle of its cuff; w: half as wide as her head there */
  function toque(p, w, h, t) {
    const pts = [[-w, 2], [-w * 0.97, -h * 0.3], [-w * 0.8, -h * 0.7], [-w * 0.42, -h * 0.96], [0, -h * 1.02], [w * 0.42, -h * 0.96], [w * 0.8, -h * 0.7], [w * 0.97, -h * 0.3], [w, 2]], d = p.poly(KN[1], curve(pts, 5), 1);
    p.within(d, () => { for (let i = 0; i < 2; i++) { const y0 = -h * (0.16 + i * 0.44), y1 = y0 - h * 0.23; p.poly(KN[0], [[-w * 1.1, y0 + 4], [0, y0 - 3], [w * 1.1, y0 + 4], [w * 1.1, y1 + 4], [0, y1 - 3], [-w * 1.1, y1 + 4]]); } p.box_(KN[0], -w * 0.5, -h * 1.1, w, h * 0.16, 0); for (let i = -5; i < 6; i++) p.limb('rgba(20,40,90,.22)', [[w * 0.2 * i, 4], [w * 0.13 * i, -h * 0.6], [w * 0.05 * i, -h * 1.05]], 1.6); p.blob('rgba(20,30,90,.24)', [[w * 0.45, -h * 1.1], [w * 1.2, -h], [w * 1.2, 8], [w * 0.6, 8]]); });
    p.limb(KN[2], [[-w * 1.02, 0], [-w * 0.5, 3.4], [0, 4.6], [w * 0.5, 3.4], [w * 1.02, 0]], 19, 1); p.limb(KN[3], [[-w * 0.98, -5], [-w * 0.4, -1.6], [w * 0.2, -0.6]], 4); for (let i = -7; i < 8; i++) { const u = i / 7.4, y = 4.6 - 4.6 * u * u; p.limb(KN[4], [[w * u, y - 7], [w * u, y + 7]], 1.5); }
    p.box_('#6a7484', -3, -h - 8, 6, 9, 1, 1); p.oval((t % 90) < 46 ? '#ff6a5a' : '#8a3038', 0, -h - 11, 5, 5, 1); if (t % 90 < 46) p.oval('#ffd0c4', -1.4, -h - 12.6, 1.8, 1.8);
  }
  /* a mitten of hers. point: which way one finger sticks out (or null) */
  function bigMitt(p, X, Y, e, pt) { if (pt != null) p.limb(KN[2], [[X, Y], [X + cos(pt) * 40, Y + sin(pt) * 40]], 17, 1); p.limb(KN[2], [[X - e * 10, Y + 6], [X - e * 21, Y - 9]], 16, 1); p.oval(KN[2], X, Y, 22, 20, 1); p.oval(KN[3], X - 6, Y - 7, 10, 6); }
  /* q: up (0: asleep, a hill with snow on it; 1: sitting up), a (-0.6 to 0.6), back (we see her back: SMALL HANDS ON BOARD), lid, lx, ly, smile, open, joy, brow, wet, tear, hL, hR, point (left hand), lamp (how much is in her lantern), board (1: in her left hand, 2: in her right one), full (all twenty ticks), nose (a handkerchief), hide (mittens over her eyes) */
  function tally(p, q) {
    const u = q.up == null ? 1 : q.up, t = q.t == null ? F.B.frame : q.t, br = sin(t / 58) * (u < 0.5 ? 5 : 1.6), H = 128 + u * 92 + br, W = 172 - u * 22 - br * 0.6, a = q.a || 0, s = sin(a), hx = s * 20, fy = -H * 0.66;
    let hL = q.hL, hR = q.hR; if (q.nose) { hL = [hx * 1.5 - 34, fy + 26]; hR = [hx * 1.5 + 34, fy + 26]; } if (q.hide) { hL = [hx * 1.5 - 33, fy - 6]; hR = [hx * 1.5 + 33, fy - 6]; } const fr = q.nose || q.hide;
    const arm = (e, to, near) => { const S0 = [e * (W - 34), -H * 0.42], j = reach(S0, to, 62, to[1] < S0[1] ? e : -e); p.limb(TB[0], j, [46, 42, 36], 1); p.limb(TB[2], [[j[0][0] - 8, j[0][1] - 10], [j[1][0] - 8, j[1][1] - 9], [j[2][0] - 6, j[2][1] - 8]], 5); const v = Math.hypot(j[2][0] - j[1][0], j[2][1] - j[1][1]) || 1, X = j[2][0], Y = j[2][1], ux = (X - j[1][0]) / v, uy = (Y - j[1][1]) / v; p.limb('#f4ecdc', [[X - ux * 20 - uy * 14, Y - uy * 20 + ux * 14], [X - ux * 20 + uy * 14, Y - uy * 20 - ux * 14]], 12, 1); bigMitt(p, X, Y, e, e < 0 ? q.point : null); };
    if (hL && q.back) arm(-1, hL); if (hR && q.back) arm(1, hR);
    if (u < 0.35) { const k = 1 - u / 0.35; p.push(); p.move(W * 0.72 * k + hx, -H * (0.62 + (1 - k) * 0.36)); p.turn(0.95 * k); p.size(0.8); toque(p, 78, 62, t); p.pop(); }
    const pts = [[-W, 2], [-W * 0.98, -H * 0.3], [-W * 0.8 + hx * 0.2, -H * 0.62], [-W * 0.52 + hx * 0.7, -H * 0.9], [hx, -H], [W * 0.52 + hx * 0.7, -H * 0.9], [W * 0.8 + hx * 0.2, -H * 0.62], [W * 0.98, -H * 0.3], [W, 2]], b = p.poly(TB[0], curve(pts, 7), 1);
    p.within(b, () => {
      p.blob(TB[1], [[W * 0.45, -H * 1.1], [W * 1.4, -H], [W * 1.4, 30], [W * 0.3, 30], [W * 0.62, -H * 0.4]]); p.blob(TB[2], [[-W * 0.9, -H * 0.3], [-W * 0.6 + hx * 0.4, -H * 0.76], [-W * 0.18 + hx, -H * 0.97], [-W * 0.4 + hx * 0.6, -H * 0.74], [-W * 0.74, -H * 0.3]]);
      /* the orange vest, with its stripes; on its back it says what she's got */
      const v = H * (0.5 - u * 0.08), bk = q.back || u < 0.3; const vs = p.poly(VEST[0], curve([[-W * 1.1, 20], [-W * 1.1, -v * 0.8], [-W * 0.6, -v * 1.08], [0, -v * (bk && u > 0.5 ? 1.02 : 1.02 - u * 0.2)], [W * 0.6, -v * 1.08], [W * 1.1, -v * 0.8], [W * 1.1, 20]], 6)); p.within(vs, () => p.blob(VEST[1], [[W * 0.5, -v * 1.4], [W * 1.4, -v * 1.4], [W * 1.4, 30], [W * 0.36, 30], [W * 0.62, -v * 0.4]])); if (!bk) for (const e of [-1, 1]) p.limb(VEST[3], [[e * W * 0.5, -v * 1.12], [e * W * 0.44, 10]], 8); p.limb(VEST[3], [[-W * 1.1, -v * 0.32], [0, -v * 0.22], [W * 1.1, -v * 0.32]], 9); p.limb('#fffbe0', [[-W * 1.1, -v * 0.32 - 2], [0, -v * 0.22 - 2], [W * 0.4, -v * 0.25 - 2]], 2); if (u > 0.5 && !bk) p.limb(VEST[1], [[hx * 0.4, -v * 0.86], [0, 10]], 3);
      if (bk) { const z = p.k, T = (w, y, n) => { const [X, Y] = p.at(0, y); if (n * z > 5) F.text(p.g, w, X, Y, '#6a2a14', Math.round(n * z), false); }; if (u > 0.5) { p.limb(VEST[3], [[-W * 1.1, -v * 0.96], [0, -v * 0.88], [W * 1.1, -v * 0.96]], 7); T('SMALL HANDS', -v * 0.62, 26); T('ON BOARD', -v * 0.36, 17); } else T('SMALL HANDS', -v * 0.68, 28); }
      /* freckles: they glow a little */
      for (let i = 0; i < 46; i++) { const x = (hash(i, 71) % 200 - 100) / 100 * W * 0.86, y = -H * (0.52 + (hash(i, 73) % 100) / 230); if (!q.back && u > 0.4 && abs(x - hx * 2) < 74 && y > -H * 0.9 + 12) continue; const g = 0.5 + 0.5 * sin(t / 40 + i * 1.9); p.oval(mix(TB[2], TB[3], 0.3 + 0.6 * g), x, y, 1.7 + i % 3 * 0.5, 1.7 + i % 3 * 0.5); }
    });
    if (u > 0.35 && !q.back) {
      const f = ease(0.42, 0.85, u), y = fy, X = (k, r) => hx * 1.5 + (r || 78) * sin(a + k); p.push(); p.move(0, y * (1 - f) * 0.2);
      for (const e of [-1, 1]) { const v = cos(a + e * 0.42), x = X(e * 0.42), w = 27 * v, h = 31 * f; if (f > 0.1) eye(p, x, y - 8, w, max(4, h), Object.assign({ iris: '#3a68b0' }, q, { lid: max(q.lid || 0, 1 - f * 1.1) }), TB[0]); if (f > 0.3) p.limb('#1a2858', [[x - e * w * 0.46, y - 30 - (q.brow || 0) * 7 - (q.raise || 0) * 6], [x, y - 33 - (q.brow || 0) * 2 - (q.raise || 0) * 7], [x + e * w * 0.52, y - 28 - (q.raise || 0) * 6]], 4.4); p.oval('#d084ac', X(e * 0.72, 80), y + 18, 11 * cos(a + e * 0.72), 6); if (q.tear) { const n = (q.tear + (e > 0 ? 0.45 : 0)) % 1; p.oval('#c8ecff', x + e * 4, y + 10 + n * 40, 3.6, 5.2); p.oval('#ffffff', x + e * 4 - 1, y + 8 + n * 40, 1.2, 1.6); } }
      for (const k of [[-0.62, 10], [-0.5, 17], [-0.36, 11], [-0.22, 18], [0.22, 18], [0.36, 11], [0.5, 17], [0.62, 10], [0, 4]]) p.oval(TB[3], X(k[0], 80), y + k[1], 2.3, 2.3); p.oval(TB[1], X(0, 82), y + 10, 5, 3.4); mouth(p, X(0, 80), y + 27, 40, Object.assign({ smile: 0.6 }, q), '#101c40'); p.pop();
      /* the whistle */
      p.limb(VEST[3], [[-34 + hx * 0.5, -H * 0.4], [-6, -H * 0.2], [26 + hx * 0.4, -H * 0.4]], 1.8); p.box_('#cfd8ea', -13, -H * 0.2, 14, 8, 3, 1); p.oval('#cfd8ea', 0, -H * 0.2 + 6, 6, 6, 1); p.oval('#59618c', 0, -H * 0.2 + 6, 2, 2);
    }
    /* the snow that lay on her: when she sits up it slides off */
    const sn = clamp(1 - u * 1.5, 0, 1); if (sn > 0 && !q.nosnow) { const d = (1 - sn) * 70; p.blob('#c0d8f8', [[-W * 0.7 - d, -H * 0.72 + d], [-W * 0.36 - d * 0.5, -H * 0.99 + d * 0.5], [0, -H * 1.045 + d * 0.3], [W * 0.36 + d * 0.5, -H * 0.99 + d * 0.5], [W * 0.7 + d, -H * 0.72 + d], [W * 0.5, -H * 0.8 + d * 0.8], [W * 0.25, -H * 0.8 + d * 0.8], [0, -H * 0.88 + d * 0.6], [-W * 0.25, -H * 0.8 + d * 0.8], [-W * 0.5, -H * 0.8 + d * 0.8]], 1); p.blob('#f4f9ff', [[-W * 0.62 - d, -H * 0.79 + d], [-W * 0.34 - d * 0.5, -H + d * 0.5], [0, -H * 1.045 + d * 0.3], [W * 0.3 + d * 0.5, -H * 1.01 + d * 0.5], [W * 0.1, -H * 0.95 + d * 0.4], [-W * 0.3, -H * 0.88 + d * 0.7]]); }
    if (u >= 0.35) { p.push(); p.move(hx * 1.06, -H * 0.915); p.turn(a * 0.12); toque(p, W * 0.56, 58, t); p.pop(); }
    if (hL && !q.back) { if (q.board === 1 || q.board === true) board(p, hL[0] - 6, hL[1] - 24, 1, q); arm(-1, hL); } if (hR && !q.back) { if (q.board === 2 && !fr) board(p, hR[0] + 4, hR[1] - 26, 1, q); if (!fr || q.hide) arm(1, hR); if (q.lamp != null) lantern(p, hR[0], hR[1] + 6, 1.5, q.lamp); }
    if (q.nose) { const x = hx * 1.5, y = fy + 18; arm(1, hR); p.blob('#dfe4f8', [[x - 40, y - 8], [x - 20, y - 24], [x + 20, y - 24], [x + 40, y - 8], [x + 34, y + 24], [x, y + 34], [x - 34, y + 24]], 1); p.blob('#ffffff', [[x - 32, y - 8], [x - 14, y - 19], [x + 12, y - 19], [x + 20, y], [x - 6, y + 20], [x - 28, y + 12]]); for (const e of [-1, 1]) bigMitt(p, x + e * 40, y + 14, -e, null); }
    return H;
  }
  /* her clipboard */
  function board(p, x, y, z, q) { p.push(); p.move(x, y); p.turn(-0.12); p.size(z); p.box_('#a8743c', -24, -32, 48, 62, 3, 1); p.box_('#fbf4e0', -20, -26, 40, 53, 1); p.box_('#aab6d8', -9, -36, 18, 8, 2, 1); for (let i = 0; i < 5; i++) { p.box_('#8898b8', -15, -18 + i * 9, 22, 2, 0); if (i < 4 || q && q.full) p.limb('#58a878', [[11, -17 + i * 9], [13, -15 + i * 9], [17, -21 + i * 9]], 1.6); } p.pop(); }
  /* the lantern: f, how much light is left in it */
  function lantern(p, x, y, z, f) { p.push(); p.move(x, y); p.size(z); p.limb('#8894b4', [[-7, 6], [-6, -3], [0, -6], [6, -3], [7, 6]], 1.6, 1); p.box_('#59618c', -9, 5, 18, 4, 1.4, 1); p.box_(f > 0.02 ? mix('#3c3a5c', '#ffd870', 0.25 + 0.5 * f) : '#2a3258', -8, 9, 16, 19, 2, 1); if (f > 0.01) { const k = 0.45 + f * 0.9, w = sin(F.B.frame / 5) * 0.6; p.blob('#ffb03c', [[0, 24], [-4 * k, 21], [-3 * k + w, 21 - 6 * k], [w, 21 - 12 * k], [3 * k + w, 21 - 6 * k], [4 * k, 21]]); p.blob('#fff6c0', [[0, 24], [-2 * k, 21.5], [w * 0.6, 21 - 6 * k], [2 * k, 21.5]]); } p.limb('#8894b4', [[-8, 9], [-8, 28]], 1.2); p.limb('#8894b4', [[8, 9], [8, 28]], 1.2); p.box_('#59618c', -10, 27, 20, 4, 1.4, 1); p.pop(); }

  /* ---- SAME ---- */
  /* q: f (which way he looks), lean, up, t, wide (his eyes), w (his wheels turn), vest, shut */
  function same(p, q) {
    const d = q.f < 0 ? -1 : 1, y = -(q.up || 0), t = q.t == null ? F.B.frame : q.t; p.push(); p.move(0, y); if (q.lean) p.turn(q.lean);
    for (const x of [-11, 0, 11]) { p.oval('#5c5c74', x, -4.4, 5, 5, 1); p.oval('#c9c5cf', x, -4.4, 2, 2); const a = (q.w || 0) + x; p.oval('#8a8aa4', x + cos(a) * 3, -4.4 + sin(a) * 3, 0.9, 0.9); }
    p.limb('#5c6890', [[-d * 11, -25], [-d * 12 + sin(t / 20) * 0.6, -33], [-d * 15 + sin(t / 14) * 1.6, -39]], 1.5, 1); p.oval('#8fe8ff', -d * 15 + sin(t / 14) * 1.6, -40, 2.4, 2.4, 1);
    const b = p.box_('#eef3f8', -17, -26, 34, 19, 3.4, 1); p.within(b, () => { p.box_('#ffffff', -17, -26, 34, 3, 0); p.box_('#b8c4d6', 10, -24, 9, 20, 0); p.box_('#f08a3a', -17, -11.6, 34, 3, 0); p.box_('#c8641c', 10, -11.6, 9, 3, 0); p.box_('#b8c4d6', -17, -9, 34, 4, 0); });
    if (q.vest) { /* the old one, faded nearly to white. It fits him exactly */ const v = p.box_('#f8cca4', -18.4, -14.4, 36.8, 10.4, 2, 1); p.within(v, () => { p.box_('#e8a878', 10, -16, 12, 16, 0); p.box_('#fff4dc', -20, -11.4, 40, 1.8, 0); p.box_('#f0b080', -20, -7.4, 40, 1.6, 0); p.box_('#d89868', d * 3 - 0.5, -16, 1, 14, 0); }); }
    p.limb('#3f78c8', [[-17, -11.4], [0, -10], [17, -11.4]], q.vest ? 0.01 : 5, q.vest ? 0 : 1); if (!q.vest) p.limb('#78a8ec', [[-16, -12.6], [0, -11.4], [4, -11.4]], 1.4); p.limb('#3f78c8', [[-d * 15, -10], [-d * 18 + sin(t / 18), -3]], 4.4, 1);
    const bl = q.shut || q.blink !== 0 && t % 170 < 6; for (const e of [-6.6, 6.6]) { const x = e + d * 4, r = 6 * (q.wide ? 1.08 : 1); p.oval('#fff6c0', x, -19, r, r, 1); if (bl) { p.oval('#d8dfea', x, -19, r, r); p.limb(O, [[x - 4, -18], [x + 4, -18]], 1.2); } else { p.oval('#ffffff', x - 1.4, -21, 2.6, 2); const X = x + clamp(q.lx == null ? d : q.lx, -1, 1) * 2.2, Y = -19 + (q.ly || 0) * 2.2; p.oval(O, X, Y, 2.1, 3); p.oval('#ffffff', X - 0.6, Y - 1.2, 0.8, 0.8); } }
    p.pop();
  }

  /* ---- THE VERY BIG OWL ---- */
  const FE = ['#c0afe4', '#947fc6', '#efe7ff', '#e07a2c', '#ffa04a'];
  /* q: a, muff (1: he lifts one earmuff), lid, wide, ly, lx, wL, wR (0: folded, 1: out: a hand's reach), hL, hR (where a wing's tip is), roll (his head goes round), lamp (what is under his right wing) */
  function owl(p, q) {
    const a = q.a || 0, s = sin(a), t = q.t == null ? F.B.frame : q.t, br = sin(t / 34) * 0.7; p.push(); if (q.sq) p.size(1 + q.sq * 0.12, 1 - q.sq * 0.12);
    const wing = (e, to, near) => { const S0 = [e * 23, -38], T0 = to || [e * 24, -11], c = near === 2 ? FE[1] : FE[1]; if (to) { const L = Math.hypot(T0[0] - S0[0], T0[1] - S0[1]) || 1, nx = -(T0[1] - S0[1]) / L, ny = (T0[0] - S0[0]) / L, f = (k, w) => [S0[0] + (T0[0] - S0[0]) * k + nx * w, S0[1] + (T0[1] - S0[1]) * k + ny * w], g = e > 0 ? 1 : -1; p.blob(c, [f(0, -7 * g), f(0.5, -9 * g), f(0.95, -5 * g), f(1.06, 1 * g), f(0.86, 8 * g), f(0.7, 6 * g), f(0.6, 12 * g), f(0.42, 9 * g), f(0.32, 13 * g), f(0, 8 * g)], 1); p.limb(FE[0], [f(0.06, -3 * g), f(0.5, -4.6 * g), f(0.9, -1 * g)], 3); } else { p.blob(c, [[e * 17, -42], [e * 26, -36], [e * 29.6, -22], [e * 26, -8], [e * 20, -5], [e * 19, -14], [e * 16, -24]], 1); p.limb(FE[0], [[e * 23, -36], [e * 26, -23], [e * 23.6, -12]], 2.4); } };
    for (const e of [-1, 1]) for (let i = -1; i < 2; i++) p.limb('#f08a3a', [[e * 9, -3], [e * 9 + i * 3.4, -0.4]], 2.8, 1);
    if (q.back) { if (q.hL) wing(-1, q.hL); if (q.hR) wing(1, q.hR); }
    const b = p.blob(FE[0], [[0, -52 - br], [18, -46 - br], [27, -28], [22, -8], [10, -2.4], [-10, -2.4], [-22, -8], [-27, -28], [-18, -46 - br]], 1); p.within(b, () => { p.blob(FE[1], [[12, -56], [34, -50], [34, 4], [2, 4], [16, -14], [19, -30]]); const v = p.oval(FE[2], s * 8, -18, 17, 19); p.within(v, () => { for (let y = 0; y < 5; y++) for (let x = -3; x < 4; x++) p.limb(FE[0], [[s * 8 + x * 6.4 + y % 2 * 3.2 - 1.8, -32 + y * 6.6], [s * 8 + x * 6.4 + y % 2 * 3.2, -30.4 + y * 6.6], [s * 8 + x * 6.4 + y % 2 * 3.2 + 1.8, -32 + y * 6.6]], 1.2); }); });
    if (q.lamp) { p.push(); p.move(25, -15); lampHead(p, 0.92, q.lamp > 1 ? 1 : 0); p.pop(); }
    if (!q.back || !q.hL) { if (!q.hL || !q.back) wing(-1, q.hL); } if (!q.back || !q.hR) wing(1, q.hR);
    /* the head */
    p.push(); p.move(s * 3, -52 - br + (q.nod || 0) * 4); if (q.roll) p.turn(q.roll); const X = (k, r) => (r || 21) * sin(a + k); p.blob(FE[0], [[-19, 8], [-24, -4], [-20, -17], [-8, -23], [8, -23], [20, -17], [24, -4], [19, 8], [0, 14]], 1); p.limb(FE[2], [[-18, -9], [-13, -16], [-5, -19]], 2.4);
    for (const e of [-1, 1]) { const v = cos(a + e * 0.5); if (v < 0.1) continue; const x = X(e * 0.5), r = 11.4; p.oval(FE[2], x, -3, r * v, r + 0.6); const w = q.wide ? 1.12 : 1, l = max(q.lid || 0, t % 210 < 7 && !q.stare ? 1 : 0); if (l > 0.85) p.limb(O, [[x - 7 * v, -2], [x - 3 * v, 0.4], [x + 3 * v, 0.4], [x + 7 * v, -2]], 1.6); else { const i = p.oval('#ffd548', x, -3, 7.8 * v * w, 7.8 * w, 1); p.within(i, () => { p.oval('#ffef9c', x - 2, -6, 6 * v, 4); const xx = x + (q.lx || 0) * 2.4, yy = -3 + (q.ly || 0) * 2.4; p.oval(O, xx, yy, 4 * v * (q.wide ? 0.8 : 1), 4.3 * (q.wide ? 0.8 : 1)); p.oval('#ffffff', xx - 1.4, yy - 1.7, 1.3, 1.3); if (l > 0) { p.box_(O, x - 12, -13, 24, 2.2 + l * 16, 0); p.box_(FE[2], x - 12, -14, 24, 2 + l * 16, 0); } }); } }
    p.poly('#f08a3a', [[X(0) - 3.6, 0.6], [X(0) + 3.6, 0.6], [X(0) + s, 7.4 + (q.open || 0) * 2.4]], 1); p.poly('#ffb870', [[X(0) - 2.6, 1], [X(0) + 0.4, 1], [X(0) + s, 5.4]]);
    /* earmuffs */
    if (q.muff !== -1) { const m = q.muff || 0, y = (e) => (e > 0 ? m : 0), arc = []; for (let i = 0; i <= 10; i++) { const u = -1 + i / 5; arc.push([u * 24.6 - (u > 0.4 ? m * 8.4 * (u - 0.4) / 0.6 : 0), -27.4 + u * u * 21 - (u > 0.4 ? m * 14 * (u - 0.4) / 0.6 : 0)]); } p.limb(FE[3], arc, 3, 1); p.limb(FE[4], arc.slice(1, 6), 1); for (const e of [-1, 1]) { const x = e * 25 - (e > 0 ? m * 8 : 0), Y = -3 - y(e) * 16; p.oval(FE[3], x, Y, 5.4, 8.6, 1); p.oval(FE[4], x - 1.2, Y - 1.4, 3.2, 5.6); } }
    p.pop(); p.pop();
  }
  /* the top of a street lamp. (0, 0): the middle of its glass */
  function lampHead(p, z, on) { p.push(); p.size(z); p.poly(on ? '#fff2b8' : '#53639a', [[-9, -9], [9, -9], [6, 9], [-6, 9]], 1); if (on) p.poly('#fffdf0', [[-6, -7], [5, -7], [3, 7], [-4, 7]]); else { p.poly('#8ea6dc', [[-7.6, -7], [-3, -7], [-3, 7], [-5, 7]]); p.poly('#38457a', [[3, -8], [8, -8], [5.4, 8], [3, 8]]); } p.box_('#39436e', -6, 9, 12, 3.4, 1, 1); p.poly('#39436e', [[-12, -9], [12, -9], [4, -15], [-4, -15]], 1); p.poly('#6a7cb4', [[-10, -10], [-2, -10], [-1, -14], [-4, -14]]); p.oval('#39436e', 0, -16.4, 2.2, 2.2, 1); p.pop(); }
  /* a post of the road; h: how high; on: its lamp is there and lit; off: it's there; else: nothing on it */
  function post(p, h, lamp) { p.limb('#39436e', [[0, 0], [0, -h]], 6, 1); p.limb('#7288c4', [[-1.6, -2], [-1.6, -h]], 1.4); p.box_('#39436e', -8, -5, 16, 6, 1.6, 1); p.box_('#7288c4', -7, -5, 8, 1.4, 0); p.box_('#39436e', -10, -h - 3, 20, 4, 1.4, 1); if (lamp) { p.push(); p.move(0, -h - 17); lampHead(p, 1.1, lamp > 1); p.pop(); } }

  /* ---- THINGS ---- */
  const KNIT = [['#e0605c', '#a83c44', '#ff948a'], ['#4e8ee0', '#305ca4', '#8abcff'], ['#4cb884', '#2c805c', '#8ae4b4'], ['#f0b444', '#b47c28', '#ffdc84'], ['#a878dc', '#7448a4', '#d0acff'], ['#f08cb8', '#b45c88', '#ffc0dc'], ['#58c0c4', '#348488', '#98e8ec'], ['#efe6d4', '#b8ac98', '#ffffff']];
  /* a mitten, lying: about 20 wide. z: its size; k: striped (1), with a heart (2), an oven glove (3) */
  function mitten(p, x, y, r, n, z, k) { const c = KNIT[n % 8]; p.push(); p.move(x, y); p.turn(r); p.size(z || 1); p.blob(c[0], [[-7, -4], [-6, 4], [2, 6], [8, 4], [10, 0], [8, -4], [2, -6]], 1); p.limb(c[0], [[-1, 4], [4, 8.4]], 5.4, 1); p.limb(c[0], [[-1, 3], [3.4, 7.4]], 5); p.limb(c[2], [[-3, -3], [4, -3.6]], 1.8); if (k === 1) for (const X of [-2, 3]) p.limb('#fff6e4', [[X, -5], [X + 0.6, 4.6]], 1.6); if (k === 2) { p.oval('#fff6e4', 1.6, -1.2, 1.8, 1.7); p.oval('#fff6e4', 4.4, -1.2, 1.8, 1.7); p.poly('#fff6e4', [[0, -0.6], [6, -0.6], [3, 3]]); } if (k === 3) for (const X of [-3, 1, 5]) { p.limb(c[1], [[X - 3, -4.6], [X + 3, 4.6]], 0.7); p.limb(c[1], [[X + 3, -4.6], [X - 3, 4.6]], 0.7); } p.box_('#f4ecdc', -11.4, -5, 5.4, 10, 1.6, 1); for (const Y of [-3, 0, 3]) p.box_('#c8bca4', -11, Y - 0.4, 4.6, 0.9, 0); p.pop(); }
  /* the walkie-talkie. l: how bright its small lamp is */
  function walkie(p, x, y, r, z, l) { p.push(); p.move(x, y); p.turn(r || 0); p.size(z || 1); p.limb('#2c3454', [[5, -14], [5, -27]], 2.6, 1); p.oval('#2c3454', 5, -27, 1.8, 1.8, 1); p.box_('#e8b84a', -8.4, -15, 17, 27, 3, 1); p.box_('#b8842a', 4.6, -14.4, 3.4, 26, 2); p.box_('#ffe298', -7.4, -14.2, 11, 1.8, 1); p.box_('#3c4266', -5.4, -3.4, 10.4, 12, 1.4); for (let i = 0; i < 4; i++) p.box_('#7480ac', -4, -1.8 + i * 2.7, 7.6, 1.1, 0); p.oval(mix('#6a5a2a', '#fff27a', clamp(l, 0, 1)), -2.6, -9, 2.7, 2.7, 1); if (l > 0.3) p.oval('#fffde4', -3.3, -9.8, 1, 1); p.oval('#3c4266', 3.4, -9, 1.6, 1.6, 1); p.pop(); }
  /* the index card, seen from above: w wide. n: how far he has crossed the word out (0 to 1), m: how much of KINAN is written */
  function card(p, w, n, m) {
    const h = w * 0.56, g = p.g, k = p.k, T = (s, x, y, z, c, al) => { const [X, Y] = p.at(x, y), q = p.m; g.save(); g.setTransform(g.getTransform().multiply(new DOMMatrix([q[0] / k, q[1] / k, q[2] / k, q[3] / k, X, Y]))); g.font = '700 ' + max(4, z * k).toFixed(1) + "px 'Pixelify Sans', monospace"; g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); };
    p.box_('#fbf3dc', -w / 2, -h / 2, w, h, w * 0.02, 1); p.box_('#e8b0a8', -w / 2, -h * 0.3, w, h * 0.012, 0); for (let i = 0; i < 5; i++) p.box_('#c4d4ec', -w / 2, -h * 0.15 + i * h * 0.145, w, h * 0.01, 0); p.box_('#fffbec', -w / 2 + 1, -h / 2, w - 2, h * 0.03, 0); p.poly('#e4d8b8', [[w / 2, h / 2], [w / 2 - w * 0.07, h / 2], [w / 2, h / 2 - w * 0.07]]);
    if (w * k < 60) { for (let i = 0; i < 3; i++) p.box_('#7a7088', -w * 0.42, -h * 0.2 + i * h * 0.2, w * [0.62, 0.4, 0.74][i], h * 0.06, 0); if (m >= 1) p.box_('#7a3cc8', -w * 0.42, h * 0.14, w * 0.3, h * 0.12, 0); return; }
    const z = w * 0.064, L = -w * 0.44; T('ONE COMPUTER FILE. NOT FINISHED.', L, -h * 0.385, z * 0.76, '#a05858'); T('PURPLE.', L, -h * 0.17, z, '#5a5468'); const y = h * 0.2; T('NOBODY', L, y, z, '#5a5468'); T('HAS ASKED FOR IT.', L + w * 0.27, y, z, '#5a5468');
    if (n > 0) p.limb('#3a3248', [[L - 2, y + 1.4], [L - 2 + (w * 0.25) * min(1, n * 2), y - 0.6]], w * 0.013); if (n > 0.5) p.limb('#3a3248', [[L + w * 0.24, y + 2.4], [L + w * 0.24 - w * 0.25 * (n - 0.5) * 2, y + 0.6]], w * 0.013); if (m > 0) T('KINAN'.slice(0, Math.ceil(m * 5)), L + w * 0.02, y - h * 0.15, z * 1.16, '#c03a4c');
  }

  /* ---- THE PLACE: the end of the roof, at night ---- */
  const far = (k) => F.pic('endroof' + k, 512, 120, (g) => { const q = new Pen(g, [0, 0, 512, 120]), C = [['#101c48', '#1c2c62', '#7a6a4c'], ['#0b1436', '#182554', '#b8944c']][k]; let x = -20, i = 0; while (x < 540) { const h = hash(i % 11, 40 + k), w = 44 + h % 40, top = 60 - (h >> 4) % 26 + k * 12, m = x + w / 2, r = w * 0.44; if (x > 470) break; q.poly(C[0], [[x + 3, top], [x + 3, 130], [x + w - 3, 130], [x + w - 3, top]]); q.poly(C[0], [[x - 3, top + 2], [m, top - r], [x + w + 3, top + 2]]); q.limb(C[1], [[x - 4, top + 2], [m, top - r], [x + w + 4, top + 2]], 2.4); if (h % 3) { q.box_(C[0], x + w * 0.66, top - r - 4, 8, 24, 0); q.box_(C[1], x + w * 0.66 - 1, top - r - 6, 10, 3, 0); } for (let j = 0; j < 3; j++) if (hash(i, j + k * 3) % 5 === 0) { q.box_(C[2], x + w * (0.24 + 0.3 * (j % 2)), top + 8 + j * 14, 5, 7, 0); } x += w - 1; i++; } }, true);
  const aur = () => { const A = aur.c || (aur.c = F.canvas(120, 46)), t = F.B.frame; if (aur.t != null && t - aur.t < 5 && t >= aur.t) return A[0]; aur.t = t; const g = A[1]; g.clearRect(0, 0, 120, 46); for (let i = 0; i < 2; i++) for (let x = 0; x < 120; x++) { const u = x / 120, T = t / 210 + i * 2, y = 8 + i * 9 + 5 * sin(u * 5 + T + i) + 3 * sin(u * 13 - T * 1.3), a = clamp(0.3 + 0.34 * sin(u * 8 + T * 1.6 + i * 2) + 0.2 * sin(u * 29 + T * 3), 0, 1), h = 12 + 8 * sin(u * 7 - T); if (a > 0.03) for (let q = 0; q < h; q += 2) { g.fillStyle = 'rgba(' + ['92,230,200', '130,150,255'][i] + ',' + (a * 0.6 * (1 - q / h)).toFixed(3) + ')'; g.fillRect(x, y + q, 1, 2); } } return A[0]; };
  /* V: the view { x0, y0, x1, y1, W, H, c: [x, y, z], sx, sy }. deep: draw what is under the edge, too */
  function sky(g, V, q) {
    const [cx, cy, z] = V.c, hz = V.sy(-26, 0.55), k = g.createLinearGradient(0, V.y0, 0, max(V.y0 + 60, hz)); k.addColorStop(0, '#02040f'); k.addColorStop(0.45, '#081132'); k.addColorStop(1, '#1b2f6c'); g.fillStyle = k; g.fillRect(V.x0, V.y0, V.W, V.H);
    for (let i = 0; i < 170; i++) { const x = V.x0 + ((hash(i, 61) * 7 - cx * 0.05 * z) % (V.W + 20) + V.W + 20) % (V.W + 20) - 10, y = V.y0 + (hash(i, 67) % 1000) / 1000 * V.H * 0.86 - cy * 0.05, v = hash(i, 71) % 9, tw = (F.B.frame + i * 17) % 190 < 12; g.fillStyle = v < 5 ? '#5a70b4' : v < 8 ? '#a4b8ec' : '#ffffff'; g.fillRect(Math.round(x), Math.round(y), 1, 1); if (v === 8 && !tw) { g.fillStyle = '#6a80c8'; g.fillRect(Math.round(x) - 1, Math.round(y), 3, 1); g.fillRect(Math.round(x), Math.round(y) - 1, 1, 3); g.fillStyle = '#ffffff'; g.fillRect(Math.round(x), Math.round(y), 1, 1); } }
    if (!F.B.lite) { g.globalAlpha = 0.55 * (q && q.aur != null ? q.aur : 1); g.imageSmoothingEnabled = true; g.drawImage(aur(), V.x0 - 8, hz - 178, V.W + 16, 150); g.imageSmoothingEnabled = false; g.globalAlpha = 1; }
    for (let i = 0; i < 2; i++) { const p = [0.2, 0.42][i], s = 1 + (z - 1) * p, w = Math.round(470 * s), y = Math.round(V.sy(-10, 0.55) - 74 * s + i * 6 * s), o = ((-(cx * p * s) - w * 40) % w + w) % w - w + V.x0; for (let x = o; x < V.x1; x += w) g.drawImage(far(i), 0, 0, 470, 120, Math.round(x), y, w, Math.round(120 * s)); g.fillStyle = ['#101c48', '#0b1436'][i]; g.fillRect(V.x0, y + Math.round(118 * s), V.W, V.H); }
    const m = g.createLinearGradient(0, hz - 40, 0, hz + 60); m.addColorStop(0, 'rgba(40,66,140,0)'); m.addColorStop(1, 'rgba(58,92,176,.55)'); g.fillStyle = m; g.fillRect(V.x0, hz - 40, V.W, 100); g.fillRect(V.x0, hz + 60, V.W, max(0, V.y1 - hz - 60));
  }
  const SN = ['#eef5ff', '#c9dcf8', '#9ab8ea', '#6c8ed0', '#4666ac'];
  const wob = (x) => 2.2 * sin(x * 0.021) + 1.4 * sin(x * 0.053 + 1);
  /* the snow they sit on. It ends at y = EDGE; under that is the deep. holes: [x, y, r] dents; path(P): what's drawn on it */
  const EDGE = 62;
  function snow(p, V, q) {
    const g = p.g, l = V.wx(V.x0) - 8, r = V.wx(V.x1) + 8, z = V.c[2], st = max(4, (r - l) / 60), up = [], low = [], mid = []; q = q || {};
    for (let x = l; x <= r + st; x += st) { up.push([x, -9 + wob(x)]); mid.push([x, 13 + wob(x * 1.3 + 90)]); low.push([x, EDGE + 1.6 * wob(x * 0.8 + 400)]); }
    const rev = (a) => a.slice().reverse(); { const Y = V.sy(EDGE + 20); if (q.below && Y < V.y1) { const k = g.createLinearGradient(0, Y, 0, max(Y + 50, V.y1)); k.addColorStop(0, '#0a1130'); k.addColorStop(1, '#1a1440'); g.fillStyle = k; g.fillRect(V.x0, Y, V.W, V.y1 - Y + 4); for (let i = 0; i < 50; i++) { const y = Y + 60 + (hash(i, 8) % 1000) / 1000 * (V.y1 - Y); g.fillStyle = i % 6 ? '#46589c' : '#a8b8f0'; g.fillRect(V.x0 + hash(i, 5) % V.W, Math.round(y), 1, 1); } } } roofFace(p, V, l, r); p.poly(SN[2], up.concat(rev(low))); p.poly(SN[1], up.concat(rev(mid))); p.poly(SN[0], up.concat(rev(up.map((v) => [v[0], v[1] + 2.4 + 0.8 * sin(v[0] * 0.09)]))));
    p.poly(SN[3], low.map((v) => [v[0], v[1] - 9 - 2 * sin(v[0] * 0.05)]).concat(rev(low))); p.poly(SN[0], low.map((v) => [v[0], v[1] - 11 - 2 * sin(v[0] * 0.05)]).concat(rev(low.map((v) => [v[0], v[1] - 9 - 2 * sin(v[0] * 0.05)]))));
    /* small drifts, and glints */
    for (let k = Math.floor(l / 54); k * 54 < r; k++) { const h = hash(k, 17), x = k * 54 + h % 40, y = 6 + (h >> 4) % 40; p.oval(SN[1], x, y, 13 + h % 9, 2.2); p.oval(SN[0], x - 2, y - 1, 9 + h % 7, 1.2); if ((F.B.frame + h) % 90 < 16) { const [X, Y] = p.at(x + 9, y - 3); g.fillStyle = '#ffffff'; g.fillRect(Math.round(X) - 1, Math.round(Y), 3, 1); g.fillRect(Math.round(X), Math.round(Y) - 1, 1, 3); } }
  }
  function roofFace(p, V, l, r) { p.poly('#101a40', [[l, EDGE], [r, EDGE], [r, EDGE + 34], [l, EDGE + 34]]); const z = V.c[2]; if (z < 0.4) return; for (let k = 0; k < 3; k++) for (let x = Math.floor(l / 14) * 14 + (k % 2) * 7; x < r; x += 14) p.poly(['#22336e', '#1b2a5e', '#14204c'][k], [[x + 0.6, EDGE + 3 + k * 9], [x + 13.4, EDGE + 3 + k * 9], [x + 12.6, EDGE + 11 + k * 9], [x + 1.4, EDGE + 11 + k * 9]]); for (let x = Math.floor(l / 17) * 17; x < r; x += 17) { const h = 5 + hash(x, 5) % 12; p.poly('#a8c8f8', [[x, EDGE - 1], [x + 4, EDGE - 1], [x + 2, EDGE + h]]); } p.box_('#2c4080', l, EDGE + 30, r - l, 5, 0); }

  /* the light: everything is dark but where a lamp is. L: [[x, y, radius, how much]] in the world; a: how dark */
  let DK = null; function dark(g, V, a, L, c) {
    const w = Math.ceil(V.W / 4) + 2, h = Math.ceil(V.H / 4) + 2; if (!DK || DK[0].width !== w || DK[0].height !== h) DK = F.canvas(w, h); const q = DK[1]; q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, w, h); q.fillStyle = 'rgba(' + (c || '5,8,34') + ',' + a + ')'; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-out';
    for (const l of L) { if (!(l[3] > 0)) continue; const X = (V.sx(l[0]) - V.x0) / 4, Y = (V.sy(l[1]) - V.y0) / 4, R = l[2] * V.c[2] / 4; q.globalAlpha = clamp(l[3], 0, 1); q.drawImage(softDisc(), X - R, Y - R, R * 2, R * 2); }
    g.imageSmoothingEnabled = true; g.globalAlpha = 1; g.drawImage(DK[0], V.x0, V.y0, w * 4, h * 4); g.imageSmoothingEnabled = false;
  }
  /* the same inside a picture: the lamps are given in pixels */
  const shade = (g, V, a, L, c) => dark(g, Object.assign({}, V, { c: [0, 0, 1], sx: (x) => x, sy: (y) => y }), a, L, c);
  const softDisc = () => F.pic('endsoft', 96, 96, (g) => { const k = g.createRadialGradient(48, 48, 0, 48, 48, 48); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(0.4, 'rgba(255,255,255,.72)'); k.addColorStop(0.75, 'rgba(255,255,255,.22)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 96, 96); }, true);
  const glow = (V, x, y, r, c, a) => { if (a > 0.01) F.B.glowDisc(Math.round(V.sx(x)), Math.round(V.sy(y)), r * V.c[2], c, a); };

  /* the whole picture as a view with the camera c = [x, y, near]; pen(): a pen in its world */
  function view(g, c) {
    const m = g.getTransform(), V = { x0: Math.floor(-m.e / m.a), y0: Math.floor(-m.f / m.d) }; V.W = Math.ceil(g.canvas.width / m.a) + 1; V.H = Math.ceil(g.canvas.height / m.d) + 1; V.x1 = V.x0 + V.W; V.y1 = V.y0 + V.H; V.tall = V.H > 300; V.c = c; const [cx, cy, z] = c, mx = V.x0 + V.W / 2, my = V.y0 + V.H * (V.tall ? 0.44 : document.documentElement.classList.contains('sideways') ? 0.54 : 0.5);
    V.sx = (x, p) => mx + (x - cx * (p || 1)) * (p ? 1 + (z - 1) * p : z); V.sy = (y, p) => my + (y - cy * (p || 1)) * (p ? 1 + (z - 1) * p : z); V.wx = (X) => cx + (X - mx) / z; V.wy = (Y) => cy + (Y - my) / z; V.pen = () => { const p = new Pen(g, [V.x0, V.y0, V.x1, V.y1]); p.move(V.sx(0), V.sy(0)); p.size(z); return p; }; return V;
  }

  /* ---- THEIR HOUSE, from the front ---- where the long way home ends (w20-twenty.js), and where Saturday begins (w20-turn.js). house(g, x, y, o): (x, y) is the middle of its feet; the front door is 42 to the right of that */
  const house = (function () {
    const R = F.R, line = F.line, pic = F.pic, floor = Math.floor;
    var LAP = function (c) { return c[0] === '#' ? 1.6 : 1; };
    var oval = function (g, c, cx, cy, rx, ry) { g.fillStyle = c; ry = Math.max(1, Math.round(ry)); var H = LAP(c); for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - y / ry * (y / ry)))); if (w) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, y < ry ? H : 1); } }, disc = function (g, c, x, y, r) { oval(g, c, x, y, r, r); };
    var poly = function (g, c, p) { g.fillStyle = c; var H = LAP(c), a = 1e9, b = -1e9, i, y; for (i = 0; i < p.length; i++) { a = Math.min(a, p[i][1]); b = Math.max(b, p[i][1]); } a = floor(a); for (y = a; y < b; y++) { var xs = []; for (i = 0; i < p.length; i++) { var u = p[i], v = p[(i + 1) % p.length], m = y + 0.5; if ((u[1] <= m) !== (v[1] <= m)) xs.push(u[0] + (m - u[1]) / (v[1] - u[1]) * (v[0] - u[0])); } xs.sort(function (u, v) { return u - v; }); for (i = 0; i + 1 < xs.length; i += 2) { var l = Math.round(xs[i]), r = Math.round(xs[i + 1]); if (r > l) g.fillRect(l, y, r - l, y < b - 1 ? H : 1); } } };
    var rgba = function (c, a) { return 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }).join(',') + ',' + a + ')'; };
    var glow = function (g, x, y, r, c, a) { var q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.5, rgba(c, a * 0.42)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
    /* their house, from the front; its feet at (100, 130) of the picture */
    var houseA = function () { return pic('t20house', 200, 134, function (g) { var y, x;
      R(g, '#4e8a94', 18, 62, 164, 70); for (y = 66; y < 132; y += 6) R(g, '#3f7480', 18, y, 164, 1); poly(g, '#4e8a94', [[18, 64], [100, 12], [182, 64]]); for (y = 20; y < 62; y += 6) { var w = (y - 12) * 1.58; R(g, '#3f7480', 100 - w, y, w * 2, 1); }
      for (var i = 0; i < 9; i++) { line(g, i < 3 ? '#f4f8ff' : i < 5 ? '#c4d8f6' : i < 7 ? '#7c5a6a' : '#5a3e50', 100, 3 + i, 8, 61 + i, 1); line(g, i < 3 ? '#f4f8ff' : i < 5 ? '#a8c4ec' : i < 7 ? '#6a4a5e' : '#4a3246', 100, 3 + i, 192, 61 + i, 1); }
      R(g, '#8a4a40', 146, 10, 14, 32); R(g, '#b0604c', 146, 10, 5, 32); R(g, '#f4f8ff', 144, 7, 18, 5);
      R(g, '#f4ecdc', 14, 128, 172, 4); R(g, '#f4ecdc', 18, 62, 4, 68); R(g, '#d4c8c0', 178, 62, 4, 68);
      /* the porch: its roof, its posts, the step */
      R(g, '#f4ecdc', 118, 78, 3, 52); R(g, '#f4ecdc', 163, 78, 3, 52); poly(g, '#7c5a6a', [[110, 78], [118, 68], [168, 68], [176, 78]]); R(g, '#f4f8ff', 112, 66, 60, 5); R(g, '#c4d8f6', 110, 71, 65, 2); R(g, '#f4ecdc', 110, 78, 66, 2);
      R(g, '#f4ecdc', 127, 84, 30, 46); R(g, '#c83c48', 130, 87, 24, 43); R(g, '#e8606a', 130, 87, 24, 2); R(g, '#8e2a3a', 133, 106, 18, 9); R(g, '#8e2a3a', 133, 118, 18, 8); disc(g, '#f6c445', 150, 110, 1);
      R(g, '#dce8fa', 116, 129, 54, 4);
      /* frames */ R(g, '#f4ecdc', 31, 81, 62, 36); R(g, '#f4f8ff', 29, 116, 66, 4); R(g, '#f4ecdc', 83, 30, 34, 30); R(g, '#f4f8ff', 81, 58, 38, 4);
    }); };
    /* o: { lit: 0..1 downstairs, up: 0..1 upstairs, dusk, who(g): what moves behind the big window } */
    function house(g, x, y, o) { g.drawImage(houseA(), x - 101, y - 133); var X = x - 100, Y = y - 132; if (o.tint) { g.fillStyle = o.tint; poly(g, o.tint, [[X + 8, Y + 63], [X + 100, Y + 4], [X + 192, Y + 63], [X + 184, Y + 66], [X + 184, Y + 132], [X + 16, Y + 132], [X + 16, Y + 66]]); }
      var pane = function (a, b, w, h, l, in_) { R(g, O, a, b, w, h); R(g, l > 0.5 ? '#ffd27a' : '#2a3a70', a + 1, b + 1, w - 2, h - 2); if (l > 0.5) R(g, '#ffe9b0', a + 1, b + 1, w - 2, 5); if (in_) { g.save(); g.beginPath(); g.rect(a + 1, b + 1, w - 2, h - 2); g.clip(); in_(g, a, b); g.restore(); } R(g, '#f4ecdc', a + w / 2 - 1, b, 2, h); R(g, '#f4ecdc', a, b + h * 0.45, w, 2); if (l > 0.5) glow(g, a + w / 2, b + h / 2, w, '#ffc870', 0.3 * l); };
      pane(X + 34, Y + 84, 56, 30, o.lit || 0, o.who); pane(X + 86, Y + 33, 28, 24, o.up || 0, o.upwho); R(g, O, X + 134, Y + 91, 16, 10); R(g, o.lit ? '#ffd27a' : '#2a3a70', X + 135, Y + 92, 14, 8); disc(g, '#4a3246', X + 142, Y + 82, 2); if (o.porch) { glow(g, X + 142, Y + 86, 46, '#ffd88a', 0.55); disc(g, '#fff6d0', X + 142, Y + 83, 2); } }
    return house;
  }());

  /* ---- THE MACHINE THAT RUNS A PLAYED SCENE ----
     scene(id, { rows, steps, init(S), tick(S), draw(S, p, V, g), light(S): lamps, front(S, g, V), dark, end })
     A step: { say: row or null, n: at least so many frames, cam: [x, y, near], cut: 1 (else it glides), slow, lock: 1 (nobody can press it away), do(S, k), play: 1 (the buttons belong to it: it ends when `do` returns true) }
     JUMP, KICK or a tap: the next line. What a step still had to do is done then, too, at once, so nothing gets lost.
     S.to(name, value, speed): something about a figure that goes there softly, and is read as S.v(name). */
  function scene(id, D) {
    const ROW0 = 72;
    const HK = {
      init(M) {
        const S = M.s = { st: 0, k: 0, t: 0, A: {}, c: [0, -40, 1], cv: [0, 0, 0], words: [], puffs: [], fade: 1, ff: 0, D: D, M: M, tag: null };
        S.v = (n) => (S.A[n] ? S.A[n][0] : 0); S.to = (n, v, r) => { const q = S.A[n] || (S.A[n] = [v, v, 0.02, 0]); q[1] = v; q[2] = r || 0.012; if (r === 1) { q[0] = v; q[3] = 0; } }; S.set = (n, v) => { S.A[n] = [v, v, 0.02, 0]; };
        S.note = (m, v) => { if (!S.ff) F.chime(m, v || 0.6); }; S.tone = (...a) => { if (!S.ff) F.tone(...a); }; S.word = (x, y, w, c, n, z) => { S.words.push({ x: x, y: y, w: w, c: c || '#fff6dc', n: n || 60, z: z || 12, t: 0 }); }; S.puff = (x, y, d, n) => { if (!S.ff) for (let i = 0; i < (n || 1); i++) S.puffs.push({ x: x, y: y, vx: (d || 0) * (0.22 + i * 0.06), vy: -0.06 - i * 0.02, t: -i * 5, n: 60, r: 1.2 }); };
        S.dust = (x, y, n, v) => { if (!S.ff) for (let i = 0; i < n; i++) S.puffs.push({ x: x + (hash(i, S.t) % 20 - 10), y: y, vx: (hash(i, S.t + 3) % 100 - 50) / 50 * (v || 1), vy: -(hash(i, S.t + 7) % 100) / 70 * (v || 1), g: 0.05, t: 0, n: 34, r: 1 + i % 3, s: 1 }); };
        S.go = (o) => { for (const k in o) S.to(k, Array.isArray(o[k]) ? o[k][0] : o[k], Array.isArray(o[k]) ? o[k][1] : 0); }; D.init(S);
      },
      kick() { return true; }, hall: () => 0.01, cam: () => 0,
      pre(M) {
        const S = M.s, B = F.B, P = B.P, I = B.input; while (D.steps[S.st] && S.k === 0 && D.steps[S.st].when && !D.steps[S.st].when(S)) S.st++; const R = D.steps[S.st], H = document.documentElement.classList; for (const q of B.pets()) { q.x = -900; q.vx = 0; }
        S.t++; if (S.t % 20 === 1) F.music(0); grab();
        const held = !!(I.jump || I.fireHeld || I.down || TAP.on), dir = (I.right ? 1 : 0) - (I.left ? 1 : 0), press = I.jumpBuf > 0 || I.fireBuf > 0 || TAP.hit || I.down && !S.dn; S.dn = I.down; S.kick = I.fireBuf > 0 || TAP.hit; TAP.hit = 0; S.hold = held; S.dir = dir;
        I.down = false; I.jumpBuf = 0; I.fireBuf = 0; if (I.jump && !(R && R.play)) I.jump = false; P.x = 60 * 16; P.vx = 0; P.face = 1; P.kickT = 0;
        H.toggle('spfilm', true); if (S.t < 200 && S.t % 9 === 1) { const e = document.getElementById('toast'); if (e) e.hidden = true; } H.toggle('sppress', !!(R && R.play));
        for (const n in S.A) { const q = S.A[n]; q[3] = q[3] * 0.72 + (q[1] - q[0]) * q[2]; q[0] += q[3]; if (abs(q[1] - q[0]) < 0.0004 && abs(q[3]) < 0.0004) { q[0] = q[1]; q[3] = 0; } }
        for (const w of S.words) w.t++; S.words = S.words.filter((w) => w.t < w.n); for (const w of S.puffs) { w.t++; if (w.t > 0) { w.x += w.vx; w.y += w.vy; if (w.g) w.vy += w.g; else { w.vx *= 0.97; w.r += 0.05; } } } S.puffs = S.puffs.filter((w) => w.t < w.n);
        if (!R) { over(S); return; }
        S.press = press; const k = S.k++; S.tag = null; if (k === 0) { const y = typeof R.say === 'function' ? R.say(S) : R.say; S.said = y != null; S.who = S.said ? D.rows[y][0] : ''; S.pic = R.pic || null; if (S.said) F.cue(y); if (R.cut) S.cv = [0, 0, 0]; } const fin = R.do ? R.do(S, k, press) : false; if (D.tick) D.tick(S, R, k);
        { const l = B.line(); for (const w of ['KINAN', 'GLITCHY', 'MISS TALLY', 'PIM', 'OWL']) { const on = l && S.who === w && k < 14 + l.length * 3.4; S.to('say' + w, on ? 0.25 + 0.55 * abs(sin(S.t * 0.33) * sin(S.t * 0.13 + 1)) : 0, 0.16); } }
        const c = R.cam ? (typeof R.cam === 'function' ? R.cam(S, k) : R.cam) : S.c0 || S.c; S.c0 = c; if (k === 0 && R.cut) S.c = c.slice(); const r = R.slow || 0.004; for (let i = 0; i < 3; i++) { S.cv[i] = S.cv[i] * 0.86 + (c[i] - S.c[i]) * r; S.c[i] += S.cv[i]; }
        S.fade = max(0, S.fade - (S.out ? 0 : 0.014)); if (S.out) S.fade = min(1, S.fade + (S.out === true ? 0.016 : S.out));
        const next = () => { S.st++; S.k = 0; if (B.line()) B.hushAll(); };
        if (R.play) { if (fin) next(); return; }
        if (press && !R.lock && k > (S.said ? 12 : 22)) { S.ff = 1; for (let j = k + 1; j < R.n; j++) { if (R.do) R.do(S, j, false); } S.ff = 0; next(); return; }
        if (k >= R.n && (!S.said || !B.line() || k > R.n + 700)) next();
      },
      below: () => true,
      over(M, g) {
        const S = M.s, V = view(g, S.c); S.V = V; g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = 1; const p = V.pen(); D.draw(S, p, V, g);
        for (const w of S.puffs) if (w.t > 0) { const u = 1 - w.t / w.n; g.globalAlpha = (w.s ? 0.9 : 0.34) * u; p.oval(w.s ? '#ffffff' : '#dce8ff', w.x, w.y, w.r, w.r); } g.globalAlpha = 1;
        if (D.after) D.after(S, p, V, g); const sn = [V.x0, V.x1];
        for (const w of S.words) { const X = clamp(V.sx(w.x), V.x0 + w.w.length * w.z * 0.3 + 6, V.x1 - w.w.length * w.z * 0.3 - 6), Y = max(V.y0 + 22, V.sy(w.y) - min(12, w.t * 0.5)); g.globalAlpha = clamp((w.n - w.t) / 14, 0, 1) * clamp(w.t / 4, 0.2, 1); F.text(g, w.w, X, Y, w.c, w.z); } g.globalAlpha = 1;
        if (!V.tall) { g.fillStyle = '#04050e'; g.fillRect(V.x0, V.y0, V.W, 11); g.fillRect(V.x0, V.y1 - 12, V.W, 13); } if (S.fade > 0) { g.globalAlpha = clamp(S.fade, 0, 1); g.fillStyle = S.white ? '#fffdf0' : '#03040c'; g.fillRect(V.x0 - 2, V.y0 - 2, V.W + 6, V.H + 6); g.globalAlpha = 1; }
        if (S.tag) { const T = S.tag; keyTag(g, clamp(V.sx(T[0]), V.x0 + 60, V.x1 - 60), clamp(V.sy(T[1]), V.y0 + 28, V.y1 - (V.tall ? 220 : 62)), T[2], T[3] || 'KICK', T[4], T[5]); } g.restore();
      },
      look(M) { const S = M.s; return Object.assign({ st: S.st, of: D.steps.length, k: S.k, len: D.steps[S.st] ? D.steps[S.st].n || 0 : 0, play: D.steps[S.st] ? D.steps[S.st].play || 0 : 0, tag: S.tag ? S.tag[2] : '', c: S.c.map((v) => Math.round(v * 100) / 100), over: !!S.over, name: D.steps[S.st] ? D.steps[S.st].id || '' : '' }, D.look ? D.look(S) : {}); }
    };
    /* the scene is over: on to the next one. (While index.html lets only a world's start film end like this, the goal comes to him instead) */
    function over(S) { S.over = (S.over || 0) + 1; S.fade = 1; const B = F.B; if (S.over === 2 && B.filmOver) B.filmOver(); if (S.over === 4 && B.L && !B.L.returned && B.L.goal) { B.L.goal.x = 0; B.L.goal.tx = 0; } }
    if (D.hooks) return HK; F.level(id, HK); const rows = F.AT(ROW0, D.rows), W = ROW0 + rows.length * 4 + 8, h = []; for (let c = 0; c < W; c++) h.push(192);
    KinanLevels.register({ id: 'lab-w' + id, world: 0, name: D.name, theme: 500, up: 6, song: 'space', spawn: { col: 60, row: 11 }, areas: [{ id: 'moon', name: D.name, cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, moon: { cues: ROW0, len: 30, same: false, hue: 'blue' }, talk: rows, goal: { col: W - 6, row: 11 } }] });
  }
  /* a key and what it does; down: it's being held */
  function keyTag(g, x, y, w, key, down, lamp) { const f = down ? 1 : Math.round(sin(F.B.frame / 11) * 2), kw = key.length * 6 + 8, W = w ? w.length * 6 + kw + 10 : kw + 4; x = Math.round(x); y = Math.round(y + f); const R = F.R; R(g, O, x - W / 2 - 1, y - 9, W + 2, 18); R(g, '#fff3dc', x - W / 2, y - 8, W, 16); R(g, down ? '#c43f7c' : '#ff6fae', x - W / 2 + 2, y - 6, kw, 12); if (!down) R(g, '#ffa8cc', x - W / 2 + 2, y - 6, kw, 1); F.text(g, key, x - W / 2 + 2 + kw / 2, y + 1, '#ffffff', 10, false); if (w) F.text(g, w, x + kw / 2, y + 1, O, 10, false); if (lamp) { const X = x + kw / 2 + 1; R(g, '#3c4266', X - 10, y - 2, 20, 3); R(g, O, X - 5, y - 6, 11, 11); R(g, '#59618c', X - 4, y - 5, 9, 9); R(g, '#fff6c0', X - 2, y - 3, 5, 5); } }
  /* a tap anywhere on the picture is a press, too (the buttons keep their own jobs) */
  const TAP = { on: 0, hit: 0 }; function grab() { const e = document.querySelector('.stage'); if (!e || e.__endtap) return; e.__endtap = 1; e.addEventListener('pointerdown', (v) => { const M = F.cur(); if (!M || !M.s || !M.s.D || v.target.closest('button,a,input,[data-k],[role=button],.pad,#pad')) return; TAP.on = 1; TAP.hit = 1; }); for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, () => { TAP.on = 0; }); }

  F.cast = { Pen, on, view, house, frame: (g) => { base = { g: g, m: g.getTransform() }; }, scene, ease, wrap, WHO, head, bust, human, kinan, kinHead, glitchy, small, rock, torch, tally, toque, same, owl, post, lampHead, lantern, mitten, walkie, card, board, sky, snow, dark, shade, glow, softDisc, eye, mouth, paw, reach, curve, keyTag, wob, EDGE, NAMES, SN, SK, HR, RED, GOLD, LIL, GP, CYN, PNK, NB, TB, SUIT, TOQUE, KNIT, VEST, FE };
})();
