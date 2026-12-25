/* THE NEW LOOK OF WORLD 11: inside the console Shad built (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w11 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, tiles, hash } = K, OUT = '#1b1220', PI = Math.PI, LOOKS = {};
  const mod = (a, n) => ((a % n) + n) % n;

  /* a brush of our own for small pictures made once (frames of a gear, a swirl): the same names as P */
  const pen = (g) => {
    const Q = { g: g, R(c, x, y, w, h) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w > 0 && h > 0) { g.fillStyle = c; g.fillRect(x, y, w, h); } },
      poly(c, a) { let y0 = 1e9, y1 = -1e9; for (let i = 1; i < a.length; i += 2) { y0 = Math.min(y0, a[i]); y1 = Math.max(y1, a[i]); } for (let y = Math.floor(y0); y < y1; y++) { const m = y + 0.5, xs = []; for (let i = 0, n = a.length; i < n; i += 2) { const p = a[i], q = a[i + 1], r = a[(i + 2) % n], s = a[(i + 3) % n]; if ((q <= m) !== (s <= m)) xs.push(p + (m - q) / (s - q) * (r - p)); } xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) { const p = Math.round(xs[i]), q = Math.round(xs[i + 1]); if (q > p) Q.R(c, p, y, q - p, 1); } } },
      oval(c, x, y, rx, ry) { for (let q = Math.ceil(-ry); q <= ry; q++) { const s = 1 - q * q / (ry * ry || 1); if (s < 0) continue; const h = Math.round(rx * Math.sqrt(s)); if (h > 0) Q.R(c, x - h, y + q, h * 2, 1); } },
      disc(c, x, y, r) { Q.oval(c, x, y, r, r); },
      ln(c, x0, y0, x1, y1, w) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); w = w || 1; for (let i = 0; i <= n; i++) Q.R(c, x0 + (x1 - x0) * i / n - (w > 1 ? w / 2 : 0), y0 + (y1 - y0) * i / n - (w > 1 ? w / 2 : 0), w, w); } };
    return Q;
  };
  /* n frames, w x h each, painted the first time they are asked for */
  const frames = (n, w, h, paint) => { let L = null; return (k) => { if (!L) L = Array.from({ length: n }, (_, i) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(pen(c.getContext('2d')), i); return c; }); return L[mod(k | 0, n)]; }; };

  /* over all that is painted on this strip already: the air between him and it */
  const haze = (P, c, y, h) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = c; P.g.fillRect(-9, y, P.w + 18, h); P.g.restore(); };
  const hazeV = (P, c0, c1, y0, y1) => { const g = P.g, k = g.createLinearGradient(0, y0, 0, y1); k.addColorStop(0, c0); k.addColorStop(1, c1); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = k; g.fillRect(-9, y0, P.w + 18, y1 - y0); g.restore(); };
  const alpha = (P, a, f) => { const q = P.g.globalAlpha; P.g.globalAlpha = q * a; f(); P.g.globalAlpha = q; };
  /* the same painting, upside down: y -> 192 - y */
  const flipped = (P, f, m) => { P.g.save(); P.g.translate(0, m == null ? 192 : m); P.g.scale(1, -1); f(); P.g.restore(); };
  /* a picture written in letters; pal: letter -> colour; k: how large a dot is; o.flip: mirrored */
  const spr = (P, x, y, rows, pal, k, o) => { k = k || 1; o = o || {}; rows.forEach((s, r) => { for (let q = 0; q < s.length; q++) { const c = pal[s[q]]; if (!c) continue; let n = 1; while (s[q + n] === s[q]) n++; P.R(c, o.flip ? x + (s.length - q - n) * k : x + q * k, y + (o.up ? rows.length - 1 - r : r) * k, n * k, k); q += n - 1; } }); };
  /* a ring of whole pixels, w thick */
  const ring = (P, c, x, y, rx, ry, w) => { const ry2 = ry == null ? rx : ry, a = rx - w, b = ry2 - w; for (let q = Math.ceil(-ry2); q <= ry2; q++) { const s = 1 - q * q / (ry2 * ry2); if (s < 0) continue; const h = Math.round(rx * Math.sqrt(s)), z = 1 - q * q / (b * b || 1), i = z > 0 && Math.abs(q) < b ? Math.round(a * Math.sqrt(z)) : 0; if (i > 0) { P.R(c, x - h, y + q, h - i, 1); P.R(c, x + i, y + q, h - i, 1); } else P.R(c, x - h, y + q, h * 2, 1); } };
  /* pipes: a round metal tube, lit from above (or from the left) */
  const pipeH = (P, x, y, w, h, c, j) => { P.R(OUT, x, y - 1, w, h + 2); P.R(lit(c, -0.32), x, y, w, h); P.R(c, x, y, w, Math.ceil(h * 0.68)); P.R(lit(c, 0.42), x, y + Math.max(1, Math.round(h * 0.18)), w, Math.max(1, Math.round(h * 0.16))); P.R(lit(c, 0.12), x, y, w, 1); if (j) for (let q = j / 2; q < w; q += j) { P.R(OUT, x + q - 3, y - 2, 7, h + 4); P.R(lit(c, 0.1), x + q - 2, y - 1, 5, h + 2); P.R(lit(c, 0.5), x + q - 2, y, 5, 1); P.R(lit(c, -0.35), x + q - 2, y + h, 5, 1); } };
  const pipeV = (P, x, y, w, h, c, j) => { P.R(OUT, x - 1, y, w + 2, h); P.R(lit(c, -0.32), x, y, w, h); P.R(c, x, y, Math.ceil(w * 0.68), h); P.R(lit(c, 0.42), x + Math.max(1, Math.round(w * 0.18)), y, Math.max(1, Math.round(w * 0.16)), h); P.R(lit(c, 0.12), x, y, 1, h); if (j) for (let q = j / 2; q < h; q += j) { P.R(OUT, x - 2, y + q - 3, w + 4, 7); P.R(lit(c, 0.1), x - 1, y + q - 2, w + 2, 5); P.R(lit(c, 0.5), x - 1, y + q - 2, w + 2, 1); P.R(lit(c, -0.35), x - 1, y + q + 2, w + 2, 1); } };
  /* a plate of metal with a light and a dark edge and four rivets */
  const plate = (P, x, y, w, h, c, o) => { o = o || {}; if (o.out !== false) P.R(o.out || OUT, x - 1, y - 1, w + 2, h + 2); P.R(c, x, y, w, h); P.R(lit(c, 0.32), x, y, w, 1); P.R(lit(c, 0.16), x, y, 1, h); P.R(lit(c, -0.3), x, y + h - 1, w, 1); P.R(lit(c, -0.22), x + w - 1, y, 1, h); if (o.rivet !== false && w > 11 && h > 9) for (const [a, b] of [[2, 2], [w - 4, 2], [2, h - 4], [w - 4, h - 4]]) { P.R(lit(c, -0.4), x + a, y + b + 1, 2, 1); P.R(lit(c, 0.5), x + a, y + b, 1, 1); } };
  /* a computer chip lying flat: legs, a dark body, a notch, a line of print */
  const chipIC = (P, x, y, w, h, s, o) => { o = o || {}; const B = o.c || '#232838', G = o.leg || '#e2bb52'; for (let q = 4; q < w - 4; q += 6) { P.R(lit(G, -0.55), x + q - 1, y - 5, 4, h + 10); P.R(G, x + q, y - 4, 2, h + 8); P.R(lit(G, 0.45), x + q, y - 4, 1, 3); } P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(B, x, y, w, h); P.R(lit(B, 0.26), x, y, w, 1); P.R(lit(B, 0.14), x, y, 1, h); P.R(lit(B, -0.4), x, y + h - 2, w, 2); P.R(lit(B, 0.07), x + 3, y + 3, w - 6, h - 8); P.oval(lit(B, -0.45), x + 1, y + h / 2, 3, 3); if (s) P.text(s, x + 8, y + h / 2 - 3, o.ink || '#8f98b4'); };
  /* a can standing on a board */
  const cap = (P, x, y, w, h, c) => { P.R(OUT, x - 1, y - h, w + 2, h); P.oval(OUT, x + w / 2, y - h, w / 2 + 1, 3); P.R(c, x, y - h, w, h - 1); P.R(lit(c, 0.34), x + 1, y - h, Math.max(1, w * 0.2), h - 1); P.R(lit(c, -0.34), x + w - Math.max(2, w * 0.26), y - h, Math.max(2, w * 0.26), h - 1); P.R(lit(c, 0.62), x + w * 0.52, y - h + 3, Math.max(1, w * 0.12), h - 5); P.oval('#aab4c8', x + w / 2, y - h, w / 2, 2); P.R('#e8eef8', x + 2, y - h - 1, w * 0.5, 1); P.R('#6a7488', x + w / 2 - 2, y - h, 4, 1); };
  /* a save disk, s dots wide (16 by 16 dots) */
  const DISK = ['.oooooooooooooo.', 'occmmmmmmmmccco.', 'occmmmmddmmccLco', 'occmmmmddmmcccco', 'occmmmmddmmcccco', 'occmmmmmmmmcccco', 'occcccccccccccco', 'occcccccccccccco', 'ocwwwwwwwwwwwwco', 'ocwwwwwwwwwwwwco', 'ocwllllllllllwco', 'ocwwwwwwwwwwwwco', 'ocwlllllllwwwwco', 'ocwwwwwwwwwwwwco', 'ocwwwwwwwwwwwwco', 'oooooooooooooooo'];
  const disk = (P, x, y, c, k) => spr(P, x, y, DISK, { o: OUT, c: c, L: lit(c, 0.5), m: '#c8d0de', d: '#3a4258', w: '#f6f1e4', l: '#a8a2b4' }, k || 1);
  /* the arrow of a computer mouse */
  const ARROW = ['o..........', 'oo.........', 'owo........', 'owwo.......', 'owwwo......', 'owwwwo.....', 'owwwwwo....', 'owwwwwwo...', 'owwwwwwwo..', 'owwwwwwwwo.', 'owwwwwooooo', 'owwowwo....', 'owo.owwo...', 'oo..owwo...', 'o....owwo..', '.....owwo..', '......oo...'];
  const arrow = (P, x, y, k, c) => spr(P, x, y, ARROW, { o: OUT, w: c || '#ffffff' }, k || 1);
  /* the look of a picture that is missing: black and magenta squares */
  const missing = (P, x, y, w, h, k, a, b) => { k = k || 8; for (let q = 0; q < h; q += k) for (let p = 0; p < w; p += k) P.R(((p + q) / k) % 2 ? (a || '#e23fd0') : (b || '#2a1238'), x + p, y + q, Math.min(k, w - p), Math.min(k, h - q)); };
  /* a dashed line round something */
  const dashed = (P, c, x, y, w, h, n) => { n = n || 4; for (let q = 0; q < w; q += n * 2) { P.R(c, x + q, y, Math.min(n, w - q), 1); P.R(c, x + q, y + h - 1, Math.min(n, w - q), 1); } for (let q = 0; q < h; q += n * 2) { P.R(c, x, y + q, 1, Math.min(n, h - q)); P.R(c, x + w - 1, y + q, 1, Math.min(n, h - q)); } };
  /* small sticky note, a word on it */
  const note = (P, x, y, s, c) => { const w = s.length * 4 + 5; P.R('rgba(12,8,30,.3)', x + 1, y + 2, w, 11); P.R(c || '#ffe06a', x, y, w, 11); P.R(lit(c || '#ffe06a', 0.4), x, y, w, 2); P.R(lit(c || '#ffe06a', -0.2), x + w - 3, y + 8, 3, 3); P.text(s, x + 3, y + 4, '#5a4420'); };
  /* the inside of a nook behind a kick board: x0..x1, from y0 to its floor h */
  const nook = (P, x0, x1, y0, h, a, b, gl) => { P.R(OUT, x0 - 1, y0 - 1, x1 - x0 + 2, h - y0 + 1); P.fadeV(x0, y0, x1 - x0, h - y0, [a, b], 4); P.R('rgba(12,8,30,.45)', x0, y0, x1 - x0, 3); P.R('rgba(255,230,180,.3)', x0, h - 1, x1 - x0, 1); if (gl) P.glow(gl, (x0 + x1) / 2, h - 5, 28, 0.5); };
  /* somebody small lives in the ground: a lit room with an outline; what(P, x, floor) furnishes it */
  const den = (P, x, y, w, h, frame, wall, what, gl) => { P.R(OUT, x - 4, y - 4, w + 8, h + 8); P.R(frame, x - 3, y - 3, w + 6, h + 6); P.R(lit(frame, 0.35), x - 3, y - 3, w + 6, 1); P.R(lit(frame, -0.35), x - 3, y + h + 2, w + 6, 1); P.fadeV(x, y, w, h, [lit(wall, -0.4), wall], 6); P.R(lit(wall, -0.62), x, y + h - 5, w, 5); P.R(lit(wall, 0.25), x, y + h - 5, w, 1); what(x, y + h - 5); if (gl !== false) P.glow(gl || '#ffb45c', x + w / 2, y + h * 0.5, Math.max(w, h) * 0.75, 0.35); };
  /* a round toy helper: body, one big eye. c: its colour */
  const bot = (P, x, y, c, o) => { o = o || {}; P.R('rgba(12,8,30,.35)', x - 9, y - 1, 19, 2); P.R(OUT, x - 8, y - 6, 5, 6); P.R(OUT, x + 4, y - 6, 5, 6); P.R('#8a92a8', x - 7, y - 5, 3, 3); P.R('#8a92a8', x + 5, y - 5, 3, 3); P.R(OUT, x - 9, y - 18, 19, 13); P.R(c, x - 8, y - 17, 17, 11); P.R(lit(c, 0.4), x - 8, y - 17, 17, 1); P.R(lit(c, 0.2), x - 8, y - 16, 2, 9); P.R(lit(c, -0.3), x + 6, y - 16, 3, 10); P.R('#fff0d8', x - 4, y - 14, 9, 5); P.R(lit(c, -0.4), x - 3, y - 12, 7, 1); P.oval(OUT, x + 0.5, y - 19, 9, 9); P.R(OUT, x - 9, y - 20, 19, 3); P.oval('#e8eef6', x + 0.5, y - 19, 8, 8); P.R('#b8c4d4', x + 4, y - 24, 4, 6); P.R('#ffffff', x - 5, y - 25, 4, 1); P.R(OUT, x - 5, y - 23, 11, 6); P.R(o.eye || '#2ae0c8', x - 4, y - 22, 9, 4); P.R('#ffffff', x - 3, y - 22, 3, 2); P.R(OUT, x, y - 32, 1, 5); P.R(c, x - 1, y - 34, 3, 3); };
  /* turned half round: what is written on it stands on its head */
  const headDown = (P, w, h, f) => { P.g.save(); P.g.translate(w, h); P.g.scale(-1, -1); f(); P.g.restore(); };
  /* a cloud with puffs all round (nothing on it looks like a floor). C: [shade, body, light]; o: { flat: how high it is, lx, ly: where the light comes from } */
  const puffs = (P, x, y, s, C, seed, o) => {
    o = o || {}; const r = rnd((seed || 1) * 131 + 7), n = Math.max(6, Math.round(s / 4)), L = [], fl = o.flat || 0.34, lx = o.lx == null ? -0.35 : o.lx, ly = o.ly == null ? -0.5 : o.ly;
    for (let i = 0; i < n; i++) { const f = (i + 0.5) / n * 2 - 1, e = Math.sqrt(1 - f * f * 0.92); L.push([x + f * s, y + r(-0.5, 0.45) * s * fl * e, s * (0.13 + 0.17 * e) * r(0.8, 1.15)]); } for (let i = 0; i < 4; i++) L.push([x + r(-0.45, 0.45) * s, y - s * fl * 0.5 * r(0.4, 1), s * 0.27 * r(0.8, 1.1)]);
    for (const [a, b, q] of L) P.disc(C[0], a, b, q); for (const [a, b, q] of L) P.disc(C[1], a + lx * q * 0.22, b + ly * q * 0.24, q * 0.88);
    for (const [a, b, q] of L) if (q > s * 0.15) { P.disc(C[2], a + lx * q * 0.42, b + ly * q * 0.5, q * 0.56); P.disc(C[1], a + lx * q * 0.16, b + ly * q * 0.2, q * 0.56); }
  };

  /* ======================= 11-1 THE WRONG-WAY PORTAL: a street at sundown that hangs from the top; the sky lies at the bottom ======================= */
  { const EARTH = '#4a2c6c', GRASS = '#35dcb4';
    const sky = (P, w) => {
      P.fadeV(0, -400, w, 592, [[0, '#ffb06a'], [0.68, '#ffb06a'], [0.725, '#ff9468'], [0.785, '#ee5f86'], [0.85, '#a03c98'], [0.92, '#54308c'], [1, '#2a1f62']], 46);
      const x = Math.round(w * 0.62); P.glow('#ffd88a', x, 40, 190, 0.6); P.glow('#fff0c0', x, 40, 70, 0.5); P.disc('#ffe9b0', x, 40, 19); P.disc('#fff8e0', x, 40, 16);
      for (const y of [44, 49, 54]) P.R('rgba(255,150,110,.55)', x - 20, y, 40, y > 50 ? 2 : 1);
      P.g.save(); P.g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 11; k++) { const a = 0.12 + k * 0.27; P.g.fillStyle = 'rgba(255,190,130,.055)'; P.g.beginPath(); P.g.moveTo(x, 40); P.g.lineTo(x + Math.cos(a) * 700, 40 + Math.sin(a) * 700); P.g.lineTo(x + Math.cos(a + 0.11) * 700, 40 + Math.sin(a + 0.11) * 700); P.g.fill(); } P.g.restore();
      flipped(P, () => S.stars(P, 0, 0, w, 90, 70, 5, '#ffe6ff'), 192);
    };
    /* clouds with their flat foot on top, lit by the sun that hangs up there */
    const clouds = (P) => { const C = ['#c65c98', '#e8849c', '#ffc09a'], D = ['#7c449c', '#9858a6', '#d07cae'], o = { lx: 0.1, ly: -0.75, flat: 0.26 }; puffs(P, 96, 84, 36, C, 1, o); puffs(P, 300, 70, 46, C, 2, o); puffs(P, 560, 80, 38, C, 4, o); puffs(P, 780, 72, 42, C, 9, o); puffs(P, 200, 124, 40, D, 5, o); puffs(P, 446, 130, 50, D, 6, o); puffs(P, 680, 122, 42, D, 7, o); };
    /* far off: hills and a small town, all hanging */
    const far = (P, w) => { flipped(P, () => { S.ridge(P, w, 140, [[12, 2, 0.6], [6, 5, 1.2], [2, 13, 0]], '#c8627e', 200, { rim: '#ffb890' }); S.skyline(P, w, 146, 14, 48, '#a84c80', { seed: 12, lit: '#ffd890', how: 0.4, rim: '#e88a90' }); S.ridge(P, w, 128, [[5, 3, 2], [3, 7, 0.4]], '#8a4080', 200, { rim: '#d4708c' }); for (let i = 0; i < 26; i++) S.pine(P, 14 + i * 35 + (i * 11) % 13, 134, 14 + (i * 7) % 12, '#7a4488', { out: '#6a3878' }); }, 192); hazeV(P, 'rgba(255,170,120,.3)', 'rgba(255,170,120,0)', 30, 110); };

    /* what is inside the earth overhead: everything in it stands on its head too */
    const F = 168;   /* the street's level, in the picture before it is turned over */
    const soil = (P, w) => {
      const r = rnd(21), top = 460; P.fadeV(0, F, w, top - F, ['#6a3c80', '#543070', '#3e2460', '#2c1a4e'], 16);
      for (let i = 0; i < 520; i++) { const x = Math.floor(r(w / 4)) * 4, y = F + 10 + Math.floor(r((top - F - 14) / 4)) * 4, k = r(); P.R(k < 0.45 ? 'rgba(255,190,255,.07)' : k < 0.93 ? 'rgba(20,6,50,.2)' : k < 0.97 ? 'rgba(60,230,200,.5)' : 'rgba(255,90,210,.5)', x, y, k < 0.93 ? 8 : 4, 4); }
      for (let i = 0; i < 46; i++) { const x = r(w), y = F + 16 + r(270), a = 5 + r(9), c = lit('#7a5494', r(-0.25, 0.15)); P.oval(lit(c, -0.55), x, y, a + 1, a * 0.6 + 1); P.oval(c, x, y, a, a * 0.6); P.oval(lit(c, 0.2), x - a * 0.2, y + a * 0.2, a * 0.5, a * 0.24); }
      /* roots, growing up into the earth */
      for (const [x, n, l] of [[142, 5, 44], [410, 6, 58], [676, 7, 70], [958, 4, 40]]) for (let i = 0; i < n; i++) { const f = (i + 0.5) / n * 2 - 1; let X = x + f * 5, Y = F + 4; for (let q = 0; q < l * (1.1 - Math.abs(f) * 0.4); q++) { X += f * 0.8 + Math.sin(q * 0.3 + i) * 0.5; Y++; P.R(q < 14 ? '#b87c8c' : '#8e5c84', X, Y, q < 14 ? 3 : 2, 1); } }
      /* the pipes and cables of the street */
      pipeH(P, 0, F + 74, w, 8, '#8a6ab0', 130); for (let x = 0; x < w; x += 6) { P.R('#38dcc0', x, F + 100, 4, 1); P.R('#e85ac8', x + 2, F + 106, 4, 1); }
      for (const [x, y, l] of [[90, 82, 30], [520, 82, 42], [860, 82, 24]]) pipeV(P, x, F + y, 6, l, '#8a6ab0', 0);
      /* dens: somebody lives everywhere; a clock, a bed, a bath. Their floors are up here with us */
      den(P, 200, F + 124, 92, 44, '#8a5a7c', '#c87a62', (x, y) => { P.box('#e8c8d8', x + 6, y - 15, 38, 9, OUT); P.R('#5a8ae0', x + 14, y - 14, 30, 8); P.R('#ffffff', x + 7, y - 18, 9, 5); P.oval('#6a4a3c', x + 21, y - 17, 6, 4); P.R(OUT, x + 24, y - 18, 2, 1); P.box('#a8704a', x + 60, y - 13, 16, 12, OUT); P.R('#ffe6a0', x + 65, y - 24, 6, 8); P.R('#c89a4a', x + 67, y - 16, 2, 3); P.box('#5a4a90', x + 50, y - 33, 13, 13, OUT); P.R('#fff0c8', x + 52, y - 31, 9, 9); P.R(OUT, x + 56, y - 30, 1, 5); P.R(OUT, x + 56, y - 26, 3, 1); });
      den(P, 560, F + 140, 78, 40, '#6a5a98', '#5a9aa8', (x, y) => { P.R(OUT, x + 9, y - 15, 42, 14); P.R('#f4ecf4', x + 10, y - 14, 40, 11); P.R('#c4b8d4', x + 10, y - 5, 40, 2); P.R('#ffffff', x + 8, y - 16, 44, 3); for (let q = 0; q < 6; q++) P.disc('#e8f8ff', x + 14 + q * 6, y - 17 - (q % 2) * 2, 3); P.oval('#f0d060', x + 30, y - 20, 5, 4); P.R('#f0904a', x + 35, y - 21, 3, 2); P.R(OUT, x + 31, y - 22, 1, 1); P.R('#b8c4d4', x + 57, y - 26, 2, 24); P.R('#b8c4d4', x + 51, y - 27, 8, 2); }, '#8ae0ff');
      den(P, 820, F + 118, 84, 42, '#7a5a80', '#8a4a7a', (x, y) => { P.box('#4a4a70', x + 8, y - 25, 30, 20, OUT); P.fadeV(x + 11, y - 23, 24, 15, ['#58d8e8', '#2a6a9a'], 4); P.R('#ffe06a', x + 20, y - 17, 4, 4); P.box('#b8506a', x + 50, y - 16, 22, 11, OUT); P.R(lit('#b8506a', 0.2), x + 50, y - 24, 6, 9); bot(P, x + 62, y - 9, '#e8a03c'); }, '#6ae0ff');
      den(P, 20, F + 196, 76, 40, '#8a5a7c', '#7a5aa8', (x, y) => { for (let q = 0; q < 3; q++) disk(P, x + 5 + q * 19, y - 16 - (q === 1 ? 10 : 0), ['#e8465a', '#3f8ad0', '#f0b83c'][q]); P.box('#8a5a3c', x + 22, y - 10, 20, 9, OUT); });
      den(P, 420, F + 210, 88, 40, '#6a5a98', '#b8607a', (x, y) => { P.poly(OUT, [x + 10, y, x + 26, y - 26, x + 42, y]); P.poly('#e8c04a', [x + 12, y, x + 26, y - 24, x + 40, y]); P.poly('#5a2a4a', [x + 22, y, x + 26, y - 13, x + 30, y]); P.glow('#ffd87a', x + 26, y - 4, 18, 0.7); P.disc('#e8465a', x + 60, y - 6, 5); P.R('#ffffff', x + 56, y - 7, 9, 2); });
      den(P, 700, F + 216, 80, 40, '#8a5a7c', '#4a8a7a', (x, y) => { P.box('#6a4a3a', x + 6, y - 24, 26, 23, OUT); for (let q = 0; q < 6; q++) P.R(['#e8465a', '#f0b83c', '#4a9ae0', '#8a5ac8', '#4ac080', '#f0f0e0'][q], x + 8 + q * 4, y - 13, 3, 9); for (let q = 0; q < 5; q++) P.R(['#4ac080', '#e8465a', '#f0f0e0', '#f0b83c', '#4a9ae0'][q], x + 9 + q * 4, y - 22, 3, 7); P.box('#d8a050', x + 44, y - 12, 26, 11, OUT); P.R('#5ae0c0', x + 48, y - 20, 6, 7); });
    };
    /* the street itself */
    const wire = (P, x, y, w, h, c) => { dashed(P, c, x, y - h, w, h, 3); for (let q = 0; q <= w / 2; q += 3) { P.R(c, x + q, y - h - q * 0.6, 2, 1); P.R(c, x + w - q, y - h - q * 0.6, 2, 1); } dashed(P, c, x + 12, y - h + 12, 14, 14, 2); dashed(P, c, x + w - 26, y - h + 12, 14, 14, 2); dashed(P, c, x + w / 2 - 8, y - 26, 16, 26, 2); };
    const street = (P, w) => flipped(P, () => {
      soil(P, w);
      /* house, tree, lamp, house ... the way they would stand if this world had read the instructions */
      S.house(P, 26, F, 84, 46, '#c890c0', { roof: '#4a6ab0', door: '#f0b84a', lit: true, trim: '#fff0e0', at: 0.42 });
      S.tree(P, 142, F, 68, '#3fb890', { seed: 3, trunk: '#8a5060', fruit: '#ff8ab0' });
      S.fence(P, 112, F, 82, 17, '#f0d4dc', {});
      S.lamp(P, 204, F, 46, true, '#4a3a70');
      S.house(P, 232, F, 70, 54, '#f0c8a0', { roof: '#a84a70', door: '#3f8a90', lit: true, half: true, trim: '#fff4e4', at: 0.42, bed: ['#ff6a90', '#ffe06a'] });
      /* the wash hangs the right way down, which is wrong here */
      P.R(OUT, 318, F - 42, 4, 42); P.R('#a87078', 319, F - 41, 2, 41); P.R(OUT, 386, F - 42, 4, 42); P.R('#a87078', 387, F - 41, 2, 41); P.hang('#fff0f4', 320, F - 38, 388, F - 38, -3, 0);
      for (const [x, c, k] of [[328, '#5ab0e8', 0], [344, '#ffe06a', 1], [358, '#ff7a90', 2], [374, '#8ae0b0', 0]]) { P.R(OUT, x - 1, F - 57, 13, 18); if (k === 1) { P.R(c, x, F - 56, 4, 16); P.R(c, x + 7, F - 56, 4, 16); P.R(c, x, F - 45, 11, 5); } else { P.R(c, x, F - 56, 11, 16); P.R(lit(c, 0.3), x, F - 56, 11, 2); P.R(lit(c, -0.25), x + 9, F - 56, 2, 16); if (k === 2) P.R('#ffffff', x + 3, F - 50, 5, 4); } }
      S.tree(P, 412, F, 82, '#48a8a0', { seed: 8, trunk: '#8a5060' });
      P.ln('#e8c8d8', 398, F - 48, 398, F - 18); P.ln('#e8c8d8', 408, F - 48, 408, F - 18); P.R(OUT, 394, F - 19, 18, 4); P.R('#e8a03c', 395, F - 18, 16, 2);
      S.car(P, 440, F - 1, '#f0b83c', { w: 62, on: true });
      S.lamp(P, 520, F, 46, true, '#4a3a70');
      /* the house he never finished: some wall, some wire, and squares where the paint is missing */
      P.R(OUT, 545, F - 50, 46, 50); P.R('#9a86d8', 546, F - 49, 44, 49); for (let q = 5; q < 49; q += 5) P.R('#8470c4', 546, F - q, 44, 1); missing(P, 562, F - 49, 28, 24, 6, '#f04ad0', '#2a1238'); S.pane(P, 551, F - 40, 12, 16, { lit: true, frame: '#fff0e0' }); wire(P, 590, F, 46, 50, '#8affe8'); dashed(P, '#8affe8', 546, F - 72, 90, 22, 3); P.R(OUT, 571, F - 24, 18, 24); P.R('#e8465a', 573, F - 22, 14, 22); P.R('#ffd98a', 583, F - 12, 2, 2);
      S.fence(P, 640, F, 30, 17, '#f0d4dc', {});
      /* the big tree with the tree house */
      S.tree(P, 690, F, 96, '#36b088', { seed: 5, trunk: '#8a5060', fruit: '#ffe08a' }); P.R(OUT, 668, F - 62, 40, 27); P.box('#d89a5c', 669, F - 61, 38, 25); for (let q = 6; q < 25; q += 6) P.R('#a86a44', 669, F - 61 + q, 38, 1); P.poly(OUT, [662, F - 61, 688, F - 80, 714, F - 61]); P.poly('#e8566a', [665, F - 62, 688, F - 78, 711, F - 62]); P.R(OUT, 675, F - 55, 11, 12); P.R('#ffe6a0', 676, F - 54, 9, 10); P.glow('#ffc46a', 680, F - 49, 26, 0.7); P.R(OUT, 692, F - 54, 11, 18); P.R('#7a4a3a', 693, F - 53, 9, 17); for (let q = 0; q < 34; q += 5) P.R('#e8c8a0', 712, F - 34 + q, 9, 2); P.R('#c89a78', 712, F - 36, 1, 36); P.R('#c89a78', 720, F - 36, 1, 36);
      S.bush(P, 742, F, 34, '#3aa890', { bloom: '#ffb0d0' });
      S.house(P, 772, F, 88, 62, '#90a8e0', { roof: '#7a4a98', door: '#e8566a', lit: true, trim: '#fff0e0', at: 0.42 });
      S.lamp(P, 884, F, 46, true, '#4a3a70');
      /* the bus stop: he missed the bus, it is still waiting */
      P.R(OUT, 902, F - 32, 42, 32); P.R('#5a78c8', 903, F - 31, 40, 4); P.fadeV(905, F - 26, 36, 26, ['#ffd0b0', '#b0709c'], 5); P.R(OUT, 922, F - 26, 2, 26); P.R('#a86a44', 907, F - 9, 32, 3); P.R('#7a4a3a', 909, F - 6, 2, 6); P.R('#7a4a3a', 935, F - 6, 2, 6);
      S.tree(P, 968, F, 64, '#48b090', { seed: 11, trunk: '#8a5060', fruit: '#ff8ab0' }); S.fence(P, 990, F, 40, 17, '#f0d4dc', {}); S.bush(P, 1016, F, 26, '#3aa890', {});
      /* the cat does not mind */
      for (const [x, y] of [[262, F - 84]]) { P.R(OUT, x, y - 9, 11, 10); P.R(OUT, x + 7, y - 16, 10, 9); P.R(OUT, x + 7, y - 19, 3, 3); P.R(OUT, x + 14, y - 19, 3, 3); P.R('#ffe06a', x + 9, y - 13, 2, 2); P.R('#ffe06a', x + 13, y - 13, 2, 2); P.ln(OUT, x, y - 3, x - 6, y - 11, 2); }
      /* road and grass: the edge of the world overhead */
      P.R(OUT, 0, F - 1, w, 1); P.R('#3ec0a0', 0, F, w, 4); P.R('#8affd8', 0, F, w, 1); P.R('#1f7a74', 0, F + 4, w, 2); const r = rnd(4); for (let x = 0; x < w; x += 3) { const h = 1 + Math.floor(r(4)); P.R(x % 2 ? '#3ec0a0' : '#66e8c0', x, F - h, 2, h); if (r() < 0.5) P.R('#1f7a74', x, F + 6, 3, 1 + r(3)); }
    });
    const streetLit = (P, w) => { street(P, w); hazeV(P, 'rgba(255,140,100,.30)', 'rgba(150,60,150,.30)', 24, 120); };
    /* close by: the land that is only half made, a mesh of wire over it, cables */
    const mesh = (P, w) => {
      const top = S.ridge(P, w, 166, [[7, 2, 0.4], [4, 5, 1.6]], '#37257a', 192, { fade: '#241a5a' }); for (let x = 0; x < w; x++) P.R('#6a4cc0', x, top(x), 1, 1);
      for (let k = 1; k < 5; k++) for (let x = 0; x < w; x += 2) P.R('rgba(120,90,220,.35)', x, top(x) + k * k * 1.6 + k * 2, 1, 1); for (let x = 0; x < w; x += 20) { const y = top(x); P.ln('rgba(120,90,220,.32)', x, y, x + (x % 40 ? 3 : -3), 192); }
      for (const [x, s] of [[120, 'UP?'], [520, 'WRONG WAY']]) { const q = top(x); S.sign(P, x, q + 6, s, '#5a3a9c', { post: 14, wood: '#4a3080', ink: '#c0a8f0' }); }
    };
    /* things that came loose from the other worlds and drift about */
    const BIT = {
      duck: ['...oooo....', '..oyyyyo...', '..oyywyoo..', '..oyyyrrro.', 'oo.oyyoo...', 'oyooyyyyo..', 'oyyyyyyyyo.', 'oyyyyyyyyo.', '.oyyyyyyo..', '..oooooo...'],
      clock: ['.oo.....oo.', 'orro.o.orro', 'oro.orro.ro', '..owwwwwo..', '.owwwowwwo.', '.owwwowwwo.', '.owwwooowo.', '.owwwwwwwo.', '..owwwwwo..', '...ooooo...', '..oo...oo..'],
      brolly: ['......o......', '....ooooo....', '..oorrwrroo..', '.orrrwwwrrro.', 'orrrwwwwwrrro', 'oo.oo.o.oo.oo', '......o......', '......o......', '......o......', '......o..o...', '......oooo...'],
      chair: ['oo.......', 'obo......', 'obo......', 'obo......', 'obo......', 'obooooooo', 'obrrrrrro', 'oboooooobo'.slice(0, 9), 'obo...obo', 'obo...obo', 'ooo...ooo'],
      boot: ['.ooooo....', '.orrro....', '.orrro....', '.orrwo....', '.orrroo...', '.orrrrroo.', 'oorrrrrrro', 'owwwwwwwwo', 'oooooooooo']
    };
    const loose = { p: 0.34, w: 780, y: 0, h: 192, live(P, x, t, W, lite) {
      const L = [['brolly', 40, 118, 2], ['clock', 190, 98, 2], ['chair', 330, 124, 2], ['duck', 480, 100, 2], ['boot', 640, 120, 2]], PAL = { o: '#4a2a70', r: '#c86494', w: '#d8b0d0', b: '#a8648c', y: '#d8a07c' }, G = { o: '#4ac8c8', r: '#4ac8c8', w: '#4ac8c8', b: '#4ac8c8', y: '#4ac8c8' };
      L.forEach(([k, a, b, s], n) => { const X = Math.round(x + a + Math.sin(t / 90 + n * 2) * 5), Y = Math.round(b + Math.sin(t / 50 + n * 1.7) * 4); if (X < -40 || X > W + 10) return; if (!lite) { P.g.globalAlpha = 0.18; spr(P, X - 4 - (t >> 5) % 3, Y, BIT[k], G, s, { up: true }); } P.g.globalAlpha = 0.62; spr(P, X, Y, BIT[k], PAL, s, { up: true }); P.g.globalAlpha = 1; });
    } };
    /* the wrong-way portal, far away in the evening: it turns the wrong way round too */
    const whirl = frames(20, 84, 116, (Q, k) => { for (let q = -57; q <= 57; q++) for (let p = -41; p <= 41; p++) { const u = p / 40, v = q / 56, d = Math.sqrt(u * u + v * v); if (d > 1) continue; const a = Math.atan2(v, u), f = Math.sin(a * 2 - Math.pow(d, 0.6) * 9 - k / 20 * PI * 2); let c; if (d > 0.95) c = '#ffd8b8'; else if (d > 0.88) c = '#f478b8'; else if (d > 0.84) c = '#5a2a8c'; else { c = mix('#1c1250', '#3a2a90', 1 - d); if (f > 0.86) c = '#c8fff4'; else if (f > 0.6) c = mix('#46d8d0', '#3a2a90', d * 0.5); else if (f > 0.3) c = mix('#3a5ab8', '#2a1c6c', d * 0.6); if (d < 0.12) c = '#ffffff'; else if (d < 0.2) c = '#8af4e4'; } Q.R(c, 42 + p, 58 + q, 1, 1); } });
    const portal = { p: 0.05, w: 1500, y: 0, h: 192, live(P, x, t, W, lite) { const X = Math.round(x + 92), Y = 112; if (X < -110 || X > W + 110) return; if (!lite) P.glow('#ff8ac0', X, Y, 100, 0.42, 116); P.g.drawImage(whirl(t >> 3), X - 42, Y - 58); for (let i = 0; i < (lite ? 5 : 14); i++) { const a = t / 70 + i * 0.9, r = 46 + mod(i * 17 - t * 0.3, 30); P.R(i % 3 ? '#8affe8' : '#ffd0e8', X + Math.cos(a) * r, Y + Math.sin(a) * r * 1.35, 2, 2); } } };
    /* the picture tears now and then */
    const tear = { p: 0, w: 4000, y: 0, h: 192, live(P, x, t, W, lite) { const k = t % 170; if (k > 9) return; const y = 56 + (Math.floor(t / 170) * 53) % 90; P.R('rgba(56,224,208,.35)', 0, y, W, 4); P.R('rgba(240,74,208,.5)', (k * 13) % 60, y + 5, W * 0.7, 2); P.R('rgba(255,255,255,.35)', W * 0.3, y + 1, W * 0.24, 1); } };

    const ground = (P, tx, ty, i) => {
      const h = i.h; P.R(EARTH, 0, 0, 16, 16); for (let k = 0; k < 4; k++) { const v = hash(tx * 4 + k, ty * 3 + 1) % 11; if (v < 7) P.R(v < 3 ? lit(EARTH, 0.09) : lit(EARTH, -0.14), (k % 2) * 8, (k >> 1) * 8, 8, 8); }
      if (h % 5 === 0) { P.R('#6a4690', 3 + h % 6, 5 + h % 5, 6, 4); P.R('#8a64b0', 3 + h % 6, 5 + h % 5, 6, 1); P.R('#2c1846', 3 + h % 6, 9 + h % 5, 6, 1); } if (h % 7 === 2) { P.R('#2a9a94', 0, 10, 9, 1); P.R('#2a9a94', 8, 10, 1, 5); P.R('#5af0d8', 7, 14, 3, 2); } if (h % 11 === 4) P.R('#e84ac0', 4 + h % 8, 11, 2, 2); if (h % 13 === 6) { P.R('#5af0d8', 10, 6, 2, 2); }
      if (i.l) { P.R(lit(EARTH, 0.32), 0, 0, 1, 16); P.R(lit(EARTH, 0.14), 1, 0, 1, 16); } if (i.r) { P.R(lit(EARTH, -0.5), 15, 0, 1, 16); P.R(lit(EARTH, -0.25), 14, 0, 1, 16); } if (i.d) { P.R(lit(EARTH, -0.5), 0, 14, 16, 2); if (h % 2) P.R(EARTH, 3 + h % 9, 16, 2, 2); }
      if (i.u) { P.R('#170f3a', 0, 6, 16, 1); for (let q = 0; q < 16; q += 2) { const k = hash(tx * 8 + q / 2, ty) % 5; P.R('#170f3a', q, 7, 2, k); P.R('#147a74', q, 5, 2, 1 + k); } P.R('#1fa890', 0, 3, 16, 3); P.R(GRASS, 0, 1, 16, 3); P.R('#c8fff0', 0, 0, 16, 1); P.R('#7af4d4', 0, 1, 16, 1); for (let q = 0; q < 16; q += 4) { const b = hash(tx * 4 + q / 4, ty + 9) % 4; if (b < 2) { P.R(b ? '#7af4d4' : GRASS, q + b, -2, 2, 2); } } }
    };
    const under = (P, w) => { const r = rnd(33); P.fadeV(0, 0, w, 420, ['#4a2c6c', '#3c2460', '#5a3070', '#a04a80', '#f07a78', '#ffb47a'], 26);
      /* the earth is thin here: it ends in points, and under it lies the sky that should be on top */
      const e = (x) => 96 + Math.round((Math.sin(x / w * PI * 6) * 16 + Math.sin(x / w * PI * 14 + 1) * 9 + ((x >> 3) % 3) * 5) / 4) * 4; for (let x = 0; x < w; x += 4) { const y = e(x); P.fadeV(x, 0, 4, y, ['#4a2c6c', '#3c2460', '#2e1c54'], 6); P.R(OUT, x, y, 4, 2); P.R('#7a4a94', x, y - 2, 4, 2); }
      for (let i = 0; i < 160; i++) { const x = Math.floor(r(w / 4)) * 4, y = Math.floor(r(22)) * 4; P.R(r() < 0.5 ? 'rgba(255,190,255,.08)' : 'rgba(20,6,50,.24)', x, y, 8, 4); } for (let i = 0; i < 24; i++) { const x = r(w), y = 8 + r(66); P.R('#2a9a94', x, y, 10 + r(20), 1); P.R('#5af0d8', x, y - 1, 3, 3); }
      den(P, 60, 24, 84, 42, '#8a5a7c', '#c87a62', (x, y) => { P.box('#8a5a3c', x + 5, y - 15, 30, 14, OUT); P.R('#ffe6a0', x + 9, y - 27, 7, 9); P.R('#c89a4a', x + 11, y - 18, 3, 3); P.box('#3a3a60', x + 20, y - 26, 13, 10, OUT); P.R('#58d8e8', x + 22, y - 24, 9, 6); bot(P, x + 58, y, '#e8566a'); });
      den(P, 380, 34, 78, 38, '#6a5a98', '#5a7ab0', (x, y) => { for (let q = 0; q < 3; q++) disk(P, x + 6 + q * 21, y - 17, ['#e8465a', '#f0b83c', '#4ac080'][q]); });
      const C = ['#c0609c', '#f0909c', '#ffd0a0']; puffs(P, 90, 168, 40, C, 3); puffs(P, 400, 156, 50, C, 4); puffs(P, 250, 236, 42, C, 6); puffs(P, 540, 226, 44, C, 7); puffs(P, 120, 310, 50, C, 8); puffs(P, 420, 330, 46, C, 9); for (const [x, y] of [[180, 210], [200, 220], [166, 224], [360, 300], [380, 292]]) { P.R('#6a2a5a', x - 5, y + 1, 4, 1); P.R('#6a2a5a', x - 1, y, 2, 1); P.R('#6a2a5a', x + 1, y + 1, 4, 1); }
    };
    /* real things of the level */
    const box = (P, w, h) => {   /* a moving box, the wrong way up and proud of it */
      P.R(OUT, 0, 0, w, h); P.R('#c88a50', 1, 1, w - 2, h - 2); P.R('#f0bc78', 1, 1, w - 2, 2); P.R('#a86c3c', 1, h - 4, w - 2, 3); P.R('#e8b070', 1, 3, 2, h - 7); P.R('#a86c3c', w - 4, 3, 3, h - 7); P.R('#e8d0a0', w / 2 - 3, 1, 6, h - 2); P.R('#c8a878', w / 2 + 2, 1, 1, h - 2); P.R('#8a5230', 1, 9, w - 2, 1);
      headDown(P, w, h, () => { for (const x of [7, 25]) { P.poly('#7a3a2a', [x - 5, 12, x, 6, x + 5, 12]); P.R('#7a3a2a', x - 1, 12, 3, 4); } P.text('TOP', 3, 18, '#7a3a2a'); });
    };
    const cart = (word, c, d) => (P, w, h) => {   /* a game cartridge on its head; its slot is the nook */
      P.R(OUT, 0, 0, w, h); P.R(c, 1, 1, w - 2, h - 1); P.R(lit(c, 0.45), 1, 1, w - 2, 2); P.R(lit(c, 0.2), 1, 3, 2, h - 3); P.R(lit(c, -0.3), w - 3, 3, 2, h - 3); for (let q = 4; q < 14; q += 3) { P.R(lit(c, -0.35), q, 5, 1, 9); P.R(lit(c, -0.35), w - q - 1, 5, 1, 9); }
      P.R(OUT, 16, 3, w - 32, 12); P.R(d, 17, 4, w - 34, 10); P.R(lit(d, 0.4), 17, 13, w - 34, 1); headDown(P, w, 18, () => P.big(word, Math.round(w / 2 - word.length * 3), 5, '#fff6e0'));
      nook(P, 16, w - 16, 16, h, '#231440', '#6a3a78', '#ff8ad0'); for (let q = 20; q < w - 18; q += 5) { P.R('#c8963a', q, 17, 2, 3); P.R('#ffe08a', q, 17, 1, 3); } P.R(lit(c, -0.15), w - 15, 16, 13, h - 16);
    };
    const key = (s, c) => (P, w, h) => {   /* a key of a keyboard; its arrow is not to be trusted */
      P.R(OUT, 0, 0, w, h); P.R(lit(c, -0.35), 1, 1, w - 2, h - 2); P.R(c, 1, 1, w - 2, h - 5); P.R(lit(c, 0.7), 1, 1, w - 2, 1); P.R(lit(c, 0.3), 3, 3, w - 6, h - 9); P.R(lit(c, -0.2), 2, h - 5, w - 4, 1);
      const a = (x, f) => { for (let q = 0; q < 4; q++) P.R('#4a2a6a', x + (f > 0 ? q : 3 - q), 3 + q, 1, 8 - q * 2 - 1); }; if (s === '<') a(5, -1); else if (s === '>') a(7, 1); else { a(6, 1); P.R('#4a2a6a', 16, 5, w - 32, 3); a(w - 10, -1); }
    };
    const lost = (P, w, h) => {   /* a block whose picture went missing */
      P.R(OUT, 0, 0, w, h); missing(P, 1, 1, w - 2, h - 2, 8, '#f04ad0', '#34164a'); P.R('#ffd0f4', 1, 1, w - 2, 1); P.R('rgba(255,255,255,.25)', 1, 2, w - 2, 1); P.R('#1c0a2a', 1, h - 3, w - 2, 2); P.R('#5af0e0', 5, 11, 15, 2); P.R('#5af0e0', 26, 21, 17, 2); P.R('#ffffff', 9, 11, 5, 1);
    };
    const shelf = (P, tx, ty, i) => {   /* a strip of circuit board floats here */
      const a = i.l ? 0 : -1, b = 16 - a + (i.r ? 0 : 1); P.R(OUT, a, 0, b, 9); P.R('#2f9a68', 0, 1, 16, 5); P.R('#a8f4c0', 0, 1, 16, 1); P.R('#4ac08a', 0, 2, 16, 1); P.R('#e8c04a', 1, 4, 9, 1); P.R('#e8c04a', 10, 4, 1, 2); P.R('#1c5a48', 0, 6, 16, 2); for (let q = 2; q < 15; q += 4) P.R('#e8c04a', q, 6, 2, 2); if (tx % 2) { P.R('#1e2434', 11, 2, 4, 3); } if (i.l) P.R(OUT, 0, 0, 1, 9); if (i.r) P.R(OUT, 15, 0, 1, 9);
    };
    LOOKS['11-1'] = { ground: '#4a2c6c', top: '#35dcb4', brick: '#c84ab0', sky, foot: '#241a5a',
      layers: [{ p: 0.03, w: 860, y: 40, h: 152, paint: clouds, foot: false }, portal, { p: 0.09, w: 900, y: -20, h: 160, paint: far, foot: false }, { p: 0.26, w: 1040, y: -264, h: 400, paint: streetLit, over: '#2c1a4e', foot: false }, tear, loose, { p: 0.5, w: 800, y: 140, h: 52, paint: mesh }],
      tile(P, t, tx, ty, i) { if (t === 2) return void K.brick(P, tx, ty, i, '#d852b4'); if (t === 7) return void shelf(P, tx, ty, i); ground(P, tx, ty, i); }, caps: [GRASS, '#c8fff0', '#147a74', 5], under: { w: 620, paint: under }, air: ['petal', '#8affe8', '#ffb0e0', '#fff0d0'], skins: false, spring: ['#f04ad0', '#fff0fa', '#5a4ac0'],
      dress: [{ at: [14, 10, 15, 11], paint: box }, { at: [66, 10, 70, 11], paint: cart('KINAN', '#8a8ac8', '#e8566a') }, { at: [199, 10, 203, 11], paint: cart('GLITCH', '#7ab8b0', '#5a48b8') }, { at: [120, 11, 120, 11], paint: key('<', '#f4ead8') }, { at: [123, 11, 123, 11], paint: key('>', '#f4ead8') }, { at: [130, 9, 132, 9], paint: key('=', '#ffc85a') }, { at: [135, 7, 137, 7], paint: key('=', '#ff9ab8') }, { at: [183, 8, 185, 9], paint: lost }] };
  }
  return LOOKS;
};
