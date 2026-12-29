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
      for (let q = Math.max(x0 - 5, X0 - 1); q < Math.min(x1 + 5, X0 + CW * T + 1); q++) { const top = Math.round(f.r * T + 5 - (m - x0 + 5 - Math.abs(q - m)) * 0.55), X = q - X0; R(g, p[1], X, top, 1, f.r * T + 5 - top); for (let k = f.r * T; k > top; k -= 5) R(g, p[2], X, k, 1, 1); R(g, SNOW[2], X, top - 2, 1, 5); R(g, SNOW[0], X, top - 2, 1, 2); if (Math.abs(q - m) < 9) { const w = Math.round(Math.sqrt(81 - (q - m) * (q - m))); R(g, p[6], X, f.r * T - 12 - w, 1, w * 2); if (w > 4) R(g, '#ffd070', X, f.r * T - 10 - w, 1, w * 2 - 4); } }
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
  function cue(k, again) { const M = cur(), t = B.L.talk && B.L.talk.find((q) => q.cue === k || Math.round(q.x / T) === M.cues + 4 * k); if (!t || M.said[k] && !again) return false; M.said[k] = 1; t.cue = k; t.x = B.P.x - 1; t.done = false; return true; }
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
    const g = M.mg, E = Y.e || (Y.e = []); g.fillStyle = '#fff'; for (let i = 0; i * 4 < M.mask.height; i++) { const y = i * 4 * Q - M.mu * T, d = clamp(Math.abs(y - B.camY - 110), 0, 225), v = hash(i, 9) % 36, l = E[i] == null ? Y.x0 + v : E[i], r = Math.min(Y.x1 - v, x1 - 230 + Math.sqrt(52900 - d * d)); if (r > l) { g.fillRect(l / Q - 1, i * 4, (r - l) / Q + 1, 4); E[i] = r; } }
    unfresh(M, x0 - 99, -9999, x1 + 99, 9999); for (let c = Math.floor(x0 / T); c <= Math.floor((x1 - 1) / T); c++) for (let r = -M.up; r < ROWS + LOW; r++) mark(M, c, r); for (const o of M.finds) if (!o.lit && o.x < x1 && o.x > x0 - 60) found(M, o, null);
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
    if (k != null) { const big = M.slamAt === M.t - 1 || M.slamAt === M.t; P.vy = big ? -10 : B.input.jump ? -8.4 : -6.8; M.safe = { x: k * T + 3, y: r * T - P.h }; P.onGround = false; P.slam = null; P.cuttable = false; P.springy = true; P.coyote = 0; M.boing = { x: k * T + 8, y: r * T, t: 12 }; tone(big ? 220 : 300, 0.2, 'triangle', 0.08, big ? 880 : 640); B.dust(P.x + 5, r * T, 5, 'rgba(240,248,255,.9)'); M.stats.boing = (M.stats.boing || 0) + 1; }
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

  /* ---- THE WHOLE PICTURE: picture(M) stops him, and the camera goes back and back until all of the level is in it: a small street in colour in an enormous dark, and he made it ---- */
  function photo(M) {
    const F = M.ph || (M.ph = { n: 0, k: 0.5 }), N = Math.ceil((M.len + 24) / CW); if (F.n >= N) return true;
    if (!F.c) { [F.c, F.g] = canvas((M.len + 24) * T * F.k, (M.up + ROWS + 9) * T * F.k); F.g.imageSmoothingEnabled = true; }
    const n = F.n++, w = CW * T, h = (M.up + ROWS + 9) * T, [c, g] = canvas(w, h), A = air(), G = F.g, x = n * w; g.translate(0, M.up * T); const k = g.createLinearGradient(0, -60, 0, 230); [A.sky[1], mix(A.sky[1], A.sky[2], 0.5), A.sky[2], A.sky[2], A.sky[1]].forEach((q, i) => k.addColorStop([0, 0.25, 0.52, 0.8, 1][i], q)); g.fillStyle = k; g.fillRect(0, -M.up * T, w, h); for (const o of M.finds) if (o.lit) thingDraw(M, g, o, x, false, true); g.drawImage(piece(M, n, false), 0, -M.up * T);
    g.globalCompositeOperation = 'destination-in'; g.imageSmoothingEnabled = true; g.drawImage(M.mask, x / Q, (M.mu - M.up) * T / Q, w / Q, h / Q, 0, -M.up * T, w, h);
    { const f = g.createLinearGradient(0, -M.up * T, 0, (ROWS + 9) * T); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.16, '#000'); f.addColorStop(0.74, '#000'); f.addColorStop(0.98, 'rgba(0,0,0,0)'); g.fillStyle = f; g.fillRect(0, -M.up * T, w, h); }
    G.drawImage(piece(M, n, true), 0, 0, w, h, x * F.k, 0, w * F.k, h * F.k); G.drawImage(c, 0, 0, w, h, x * F.k, 0, w * F.k, h * F.k); return F.n >= N;
  }
  function picture(M, secs) { if (M.pan) return; M.ph = null; const P = B.P; M.pan = { t: 0, hold: Math.round((secs || 2.6) * 60), x: P.x, y: P.y, z: 0, ph: 0 }; B.AudioSys && tone(262, 2.4, 'triangle', 0.05, 523); }
  function panTick(M) {
    const F = M.pan, P = B.P; if (!F) return; P.x = F.x; P.y = F.y; P.vx = P.vy = 0; F.t++; if (!F.ok) { F.ok = photo(M); if (F.ok) F.t = 0; return; }
    const I = B.input, press = I.jump || I.right || I.left; if (F.t > 150 && press && F.t < 100 + F.hold) F.t = 100 + F.hold; const a = clamp(F.t / 100, 0, 1), b = clamp((F.t - 100 - F.hold) / 46, 0, 1), e = (u) => u * u * (3 - 2 * u); F.z = e(a) * (1 - e(b)); if (b >= 1) { M.pan = null; M.ph = null; }
  }
  function panDraw(M, g) {
    const F = M.pan; if (!F || !F.ok || F.z <= 0) return; const [sL, sR] = B.seen || [0, B.W], W = sR - sL, y0 = Math.round(B.camY) - B.VT, h = B.H + B.VT, c = M.ph.c, z1 = Math.min(W * 0.94 / (M.len * T + 60), 0.5), z = Math.pow(z1, F.z), X = B.camX + B.W / 2, Y = B.camY + 120, fx = X + (M.len * T / 2 - X) * F.z * (1 - (1 - F.z) * 0.5), fy = Y + (90 - Y) * F.z, mx = B.W / 2 + ((sL + sR) / 2 - B.W / 2) * F.z, my = Math.round(B.camY) + 120;
    g.globalAlpha = clamp(F.z * 6, 0, 1); const k = g.createLinearGradient(0, y0, 0, y0 + h); k.addColorStop(0, '#010208'); k.addColorStop(1, '#070b1e'); g.fillStyle = k; g.fillRect(0, y0, B.W, h); for (let i = 0; i < 2; i++) for (let x = 0; x < B.W; x += 512) for (let y = y0; y < y0 + h; y += 300) g.drawImage(starPic(i), x, y);
    g.imageSmoothingEnabled = true; if (!B.lite) { g.globalAlpha = 0.9 * F.z; g.drawImage(curtains(M), -8, my - 118, B.W + 16, 120); } g.globalAlpha = clamp(F.z * 6, 0, 1); g.drawImage(c, mx - fx * z, my - (fy + M.up * T) * z, c.width / M.ph.k * z, c.height / M.ph.k * z); g.imageSmoothingEnabled = false;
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
    if (M.run.over) M.run.over(M, g, ox);
    if (M.lift || M.owlOff) { const F = M.lift, q = M.owlOff, x = F ? P.x + 5 : q.x + q.t * 2.6, y = F ? P.y - 15 : q.y - q.t * 1.8, c = owlPic((B.frame >> 2) % 2 ? 'fly0' : 'fly1', 0); g.drawImage(c, Math.round(x - ox - c.width / 2), Math.round(y - c.height / 2)); }
    /* it snows, softly */
    if (!B.lite && !M.nosnow) for (let i = 0; i < 46; i++) { const z = 0.5 + (i % 4) * 0.25, w = B.W + 40, hh = B.H + B.VT + 20, x = (((hash(i, 91) % w) + Math.sin(B.frame / 50 + i) * 8 - ox * z * 0.6 + B.frame * 0.1 * z) % w + w) % w - 20, y = cy - B.VT - 10 + (((hash(i, 93) % hh) + B.frame * (0.35 + z * 0.3) - cy * 0.4) % hh + hh) % hh, on = lit(x + ox, y); g.globalAlpha = on ? 0.9 : 0.3; R(g, on ? '#ffffff' : '#8fa4dc', x, y, z > 1 ? 2 : 1, z > 1 ? 2 : 1); } g.globalAlpha = 1;
    const S = M.same; if (M.canStay && S && S.met && P.onGround && !P.dead && !B.L.cleared && !M.lift) { const nr = beside(M); if (S.stay ? (nr && M.idle > 6 || M.call && M.idle > 4 || M.idle > 200) : nr && M.idle > 10 && tagHere(M)) keyTag(g, (S.stay && !nr ? P.x + 5 : S.x + S.shx) - ox, (S.stay && !nr ? P.y : S.f - 18) - 24, S.stay ? 'COME' : 'STAY'); }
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
