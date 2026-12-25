/* THE NEW LOOK, World 7: British Columbia. The rainy pass, the seawall at noon, the big-tree forest, the green bridge in the wind, the canyon at dawn, the island market in a sun shower,
   the science dome, the train at dusk, the ski mountain at night, the storm over the white sails, the golden fjord (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w07 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, hash, mod } = K, OUT = '#1b1220', PI = Math.PI;

  /* ============ pixels: a picture made dot by dot, once ============ */
  const newCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  const packed = new Map(), ink = (c, a) => { const k = a == null ? c : c + a; let v = packed.get(k); if (v === undefined) { const n = parseInt(c.slice(1), 16); v = ((Math.round((a == null ? 1 : a) * 255) << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0; packed.set(k, v); } return v; };
  const dots = (w, h, f) => { const c = newCanvas(w, h), k = c.getContext('2d'), im = k.createImageData(w, h), d = new Uint32Array(im.data.buffer); let i = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[i++] = f(x, y); k.putImageData(im, 0, 0); return c; };
  /* puts a ready picture on a strip; what sticks out on the right comes in again on the left */
  const stamp = (P, c, x, y) => { x = Math.round(x); y = Math.round(y); P.g.drawImage(c, x, y); if (P.w < 1e8) { if (x + c.width > P.w) P.g.drawImage(c, x - P.w, y); if (x < 0) P.g.drawImage(c, x + P.w, y); } };
  const flip = (c) => { const o = newCanvas(c.width, c.height), g = o.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return o; };
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16), bay = (x, y) => BAY[(y & 3) * 4 + (x & 3)];
  const DICE = (() => { const r = rnd(77123); return Float32Array.from({ length: 4096 }, () => r()); })();
  const dice = (a, b) => DICE[(Math.imul(a, 374761393) + Math.imul(b, 668265263) >>> 9) & 4095];
  /* soft noise 0..1 that comes round after n cells */
  const soft = (x, n, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = dice(((i % n) + n) % n, s), b = dice((((i + 1) % n) + n) % n, s); return a + (b - a) * u; };
  const soft2 = (x, y, n, s) => { const j = Math.floor(y), f = y - j, u = f * f * (3 - 2 * f), a = soft(x, n, s + j * 131), b = soft(x, n, s + (j + 1) * 131); return a + (b - a) * u; };
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  /* a table of colours: tone t of n, row y of h, taken towards the haze */
  const tones = (cols, h, hz) => cols.map((c) => { const o = new Uint32Array(h); for (let y = 0; y < h; y++) { const q = hz ? hz[1] + (hz[2] - hz[1]) * y / h : 0; o[y] = ink(hz ? mix(c, hz[0], Math.round(clamp(q, 0, 1) * 24) / 24) : c); } return o; });
  const haze = (P, c, y, h) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = c; P.g.fillRect(0, y, P.w, h); P.g.restore(); };
  const hazeV = (P, c, y, h, a0, a1) => { const G = P.g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, fade(c, a0)); G.addColorStop(1, fade(c, a1)); P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = G; P.g.fillRect(0, y, P.w, h); P.g.restore(); };

  /* ============ mountains: faces in light and in shade, gullies, snow, a forest at the foot ============ */
  /* o: { pk: [[x, height, half width]], lit: [3 tones], sh: [3 tones], snow: [lit, shade], line: how high the snow begins, haze: [colour, top, foot], wood: [dark, middle, light], tree: how high the wood goes, seed } */
  function range(P, y0, h, o) {
    const w = P.w, sd = o.seed || 1, top = new Int16Array(w), own = new Float32Array(w), hi = new Float32Array(w);
    for (let x = 0; x < w; x++) { let b = -1e9, d0 = 0, H0 = 1; for (const [px, H, W] of o.pk) { let d = x - px; if (d > w / 2) d -= w; if (d < -w / 2) d += w; const f = Math.abs(d) / W, v = H * (1 - Math.pow(f, 0.86)) - (f > 1 ? (f - 1) * 30 : 0); if (v > b) { b = v; d0 = d; H0 = H; } }
      b += (soft(x / 7, Math.round(w / 7), sd) - 0.5) * 11 + (soft(x / 2.5, Math.round(w / 2.5), sd + 5) - 0.5) * 5; top[x] = Math.round(h - Math.max(b, o.min || 6)); own[x] = d0; hi[x] = H0; }
    const T = tones([...o.lit, ...o.sh, ...(o.snow || ['#ffffff', '#c0d0e8']), ...(o.wood || ['#000000', '#000000', '#000000']), o.rim || lit(o.lit[2], 0.3)], h, o.haze), line = o.line == null ? 1e9 : o.line, tree = o.tree == null ? -1e9 : o.tree, nw = Math.round(w / 13);
    stamp(P, dots(w, h, (x, y) => {
      const q = y - top[x]; if (q < 0) return 0; const alt = h - y;
      if (alt < tree + (soft(x / 13, nw, sd + 9) - 0.5) * 34) { const r = Math.floor(y / 5), a = (x + (r * 7) % 5 + ((dice(r, sd) * 5) | 0)) % 5, b = y % 5, k = dice(Math.floor((x + (r * 7) % 5) / 5), r + sd); return T[8 + (Math.abs(a - 2) * 2 <= b ? (a < 2 && k > 0.35 ? 2 : 1) : 0)][y]; }
      const bend = (soft(y / 8, 999, sd + ((own[x] > 0 ? 1 : 0) + Math.round(hi[x]))) - 0.5) * 26 * Math.min(1, q / 26) + (soft(y / 3, 999, sd + 3) - 0.5) * 6, s = own[x] < bend - q * 0.06, u = s ? x + y * 0.75 : x - y * 0.75, g = soft2(u / 10, y / 34, 9999, sd + (s ? 20 : 40)), g2 = soft2(u / 4, y / 12, 9999, sd + 60);
      const v = (g * 0.72 + g2 * 0.28) + (bay(x, y) - 0.5) * 0.12, L = s ? (v > 0.66 ? false : true) : v > 0.72;
      if (alt > line + (soft(x / 6, Math.round(w / 6), sd + 11) - 0.5) * 34 + (0.5 - g) * 46) return T[L ? 6 : 7][y];
      if (q < 1 && o.rim !== false) return T[11][y]; return T[(L ? 0 : 3) + (v < 0.36 ? 2 : v < 0.56 ? 1 : 0)][y];
    }), 0, y0);
    return (x) => y0 + top[mod(Math.round(x), w)];
  }
  /* a fir as a ready picture. c: [dark, shade, middle, light]; o: { snow, bare: how much trunk shows, droop, thin } */
  function fir(h, seed, c, o) {
    o = o || {}; const W = Math.round(h * (o.wide || 0.42)) | 1, m = W >> 1, r = rnd(seed * 977 + h), n = Math.max(4, Math.round(h / (o.layer || 9))), C = c.map((q) => ink(q)), tr = ink(o.trunk || '#4a3230'), trl = ink(lit(o.trunk || '#4a3230', 0.25)), sn = o.snow && ink(o.snow), sn2 = o.snow && ink(mix(o.snow, c[1], 0.35)), bare = Math.round(h * (o.bare == null ? 0.08 : o.bare)), H = h - bare, LH = H / n, L = [];
    for (let k = 0; k <= n; k++) L.push([r(0.78, 1.16), r(0.78, 1.16), r()]);
    return dots(W, h, (x, y) => {
      const d = x - m; const k = Math.min(n - 1, Math.floor(y / LH)), f = (y - k * LH) / LH, t = (k + 0.4) / n, e = (d < 0 ? L[k][0] : L[k][1]) * (0.1 + 0.9 * Math.pow(t, 0.85)) * m, up = 0.34 + 0.66 * f, ad = Math.abs(d) + (dice(x, y + seed) - 0.5) * 1.4;
      if (y < H && ad <= e * up + 0.3) { const q = ad / Math.max(1, e * up); if (f > 0.84 && dice(x * 3, k + seed) < 0.42) return y + 1 < H || ad < m * 0.7 ? C[0] : 0; if (sn && f < 0.52 && d < e * 0.75 && dice(x, k * 9 + seed) < 0.86 - f * 0.7) return d > 0 ? sn2 : sn; if (d < 0) return f < 0.4 && q > 0.45 ? C[3] : f < 0.62 ? C[2] : C[1]; return q > 0.72 || f > 0.6 ? C[0] : C[1]; }
      const tw = Math.max(1, Math.round(h * 0.022)); if (y > h * 0.3 && Math.abs(d) <= tw) return d < 0 ? trl : tr; return 0;
    });
  }
  const FIRS = {}, firs = (key, hs, c, o) => FIRS[key] || (FIRS[key] = hs.map((h, i) => fir(h, i * 5 + 3, c, o)));
  /* a row of firs along a line; line: number or x => y */
  function wood(P, set, line, step, seed, o) { o = o || {}; const r = rnd(seed); for (let x = o.from || 0; x < (o.to || P.w); x += step * r(0.55, 1.45)) { const c = set[Math.floor(r(set.length))], y = typeof line === 'function' ? line(x) : line; stamp(P, c, x - c.width / 2, y - c.height + 3 + r(o.dip || 3)); } }
  /* mist: wisps on whole pixels. y0..y0+h, thickest at `at` */
  function mist(P, y0, h, c, a, seed, o) { o = o || {}; const w = P.w, n = Math.round(w / (o.long || 46)), at = o.at == null ? 0.5 : o.at, A = [0, 0.25, 0.5, 0.75, 1].map((q) => (q ? ink(c, a * q) : 0)); stamp(P, dots(w, h, (x, y) => { const f = y / h, e = f < at ? f / at : (1 - f) / (1 - at || 1), v = soft2(x / w * n, y / (o.tall || 9), n, seed) * 0.65 + soft2(x / w * n * 3, y / 4, n * 3, seed + 7) * 0.35; return A[clamp(Math.floor((v * 0.9 + e * 1.15 - 0.72 + (bay(x, y) - 0.5) * 0.16) * 5), 0, 4)]; }), 0, y0); }
  /* a heavy sky: rolling cloud, lit from one side. cols: dark to light; f(y 0..1) -> how much cloud there is (0..1) */
  function rolls(P, y0, h, cols, cover, seed, o) {
    o = o || {}; const w = P.w, n = Math.round(w / (o.size || 64)), C = cols.map((c) => ink(c)), k = C.length, sy = o.flat || 26, F = (x, y) => soft2(x / w * n, y / sy, n, seed) * 0.52 + soft2(x / w * n * 2, y / sy * 2.1, n * 2, seed + 3) * 0.27 + soft2(x / w * n * 5, y / sy * 4.4, n * 5, seed + 6) * 0.21, lx = o.lx == null ? -4 : o.lx, ly = o.ly == null ? -5 : o.ly;
    const W1 = w, buf = new Float32Array(w * (h + 12)); for (let y = 0; y < h + 12; y += 2) for (let x = 0; x < W1; x += 2) { const v = F(x, y - 6); buf[y * w + x] = v; if (x + 1 < w) buf[y * w + x + 1] = v; if (y + 1 < h + 12) { buf[(y + 1) * w + x] = v; if (x + 1 < w) buf[(y + 1) * w + x + 1] = v; } }
    stamp(P, dots(w, h, (x, y) => { const v = buf[(y + 6) * w + x], c = cover(y / h); if (v < 1 - c + (bay(x, y) - 0.5) * 0.05) return 0; const g = v - buf[(clamp(y + 6 + ly, 0, h + 11)) * w + mod(x + lx, w)]; return C[clamp(Math.floor((0.42 + g * 4.2 + (o.lift ? o.lift(y / h) : 0) + (bay(x, y) - 0.5) * 0.16) * k), 0, k - 1)]; }), 0, y0);
  }
  /* water seen from the shore: darker near, crests of light, longer the nearer */
  function sea(P, x, y, w, h, stops, spark, seed, o) { o = o || {}; P.fadeV(x, y, w, h, stops, o.tones); const r = rnd(seed), d = lit(stops[stops.length - 1], -0.22); for (let i = 0; i < w * h / (o.thin || 70); i++) { const f = r(), Y = y + 1 + Math.floor(f * f * (h - 1)), g = (Y - y) / h, l = 2 + r(5) + g * 12; P.R(i % 3 ? fade(spark, 0.14 + g * 0.2) : fade(d, 0.35), x + r(w), Y, l, 1); if (i % 7 === 0) P.R(fade(spark, 0.6), x + r(w), Y, l * 0.4, 1); } }
  /* the light of the sun on water: a path of glints under it */
  const glints = (P, x, y, h, c, spread, seed, n) => { const r = rnd(seed); for (let i = 0; i < (n || 90); i++) { const f = r(), Y = y + f * h, s = spread * (0.25 + f), X = x + (r() + r() - 1) * s; P.R(fade(c, 0.5 + r(0.5)), X, Y, 2 + r(7) * (0.5 + f), 1); } };
  /* ---------- rock and ground as one big texture: a level's blocks are cut from it, so no two are alike ---------- */
  const TEX = {}, tex = (key, w, h, paint) => TEX[key] || (TEX[key] = (() => { const c = paint.length < 2 ? paint(w) : dots(w, h, paint); return c; })());
  /* granite: big faces with cracks between them. c: [crack, dark, shade, middle, light] */
  function rockTex(key, c, o) {
    return TEX[key] || (TEX[key] = (() => {
      o = o || {}; const w = o.w || 256, h = 256, r = rnd(o.seed || 5), n = o.n || 62, pts = [], C = c.map((q) => ink(q)), sx = o.sx || 1, sy = o.sy || 1.5; for (let i = 0; i < n; i++) pts.push([r(w), r(h), r(), r(-1, 1), r(-1, 1)]);
      return dots(w, h, (x, y) => { let a = 1e9, b = 1e9, k = 0; const jx = (soft2(x / 9, y / 9, Math.round(w / 9), 3) - 0.5) * 9, jy = (soft2(x / 9, y / 9, Math.round(w / 9), 8) - 0.5) * 7;
        for (let i = 0; i < n; i++) { let dx = Math.abs(x + jx - pts[i][0]), dy = Math.abs(y + jy - pts[i][1]); if (dx > w / 2) dx = w - dx; if (dy > h / 2) dy = h - dy; const d = dx * dx * sx + dy * dy * sy; if (d < a) { b = a; a = d; k = i; } else if (d < b) b = d; }
        const e = Math.sqrt(b) - Math.sqrt(a), p = pts[k]; if (e < 1.1) return C[0]; let dx = x - p[0], dy = y - p[1]; if (dx > w / 2) dx -= w; if (dx < -w / 2) dx += w; if (dy > h / 2) dy -= h; if (dy < -h / 2) dy += h;
        const v = 0.5 + p[2] * 0.3 - 0.15 - dx * 0.006 - dy * 0.014 + (soft2(x / 5, y / 3, Math.round(w / 5), 21) - 0.5) * 0.3 + (e < 2.6 && dy < 0 ? 0.2 : 0) - (e < 2.6 && dy > 0 ? 0.22 : 0) + (bay(x, y) - 0.5) * 0.12; return C[v < 0.3 ? 1 : v < 0.52 ? 2 : v < 0.76 ? 3 : 4]; });
    })());
  }
  /* cuts block tx, ty out of a texture */
  const cut = (P, c, tx, ty) => P.g.drawImage(c, mod(tx * 16, c.width), mod(ty * 16, c.height), 16, 16, 0, 0, 16, 16);
  /* the open sides of a block of rock or earth */
  const sides = (P, i, c) => { if (i.l) { P.R(lit(c, 0.38), 0, 0, 1, 16); P.R(lit(c, 0.16), 1, 0, 1, 16); } if (i.r) { P.R(OUT, 15, 0, 1, 16); P.R(lit(c, -0.4), 13, 0, 2, 16); } if (i.d) { P.R(lit(c, -0.5), 0, 13, 16, 3); P.R(OUT, 0, 15, 16, 1); } };
  /* a top of grass or moss, hanging over the edge */
  function turf(P, tx, ty, c, o) {
    o = o || {}; const D = lit(c, -0.5), M = lit(c, -0.2), L = lit(c, 0.38), hgt = o.h || 5; P.R(D, 0, hgt, 16, 2); for (let q = 0; q < 16; q += 2) { const a = hash(tx * 8 + q / 2, ty) % 5; P.R(D, q, hgt + 1, 2, 1 + a); P.R(M, q, hgt - 2, 2, 2 + a); }
    P.R(c, 0, 1, 16, hgt - 2); P.R(lit(c, 0.18), 0, 1, 16, 1); P.R(L, 0, 0, 16, 1); for (let q = 0; q < 16; q += 3) { const b = hash(tx * 6 + q, ty + 5) % 5; if (b < 3 && !o.short) { P.R(b ? c : L, q + b, -1 - b, 1, 2 + b); P.R(M, q + b + 1, -1, 1, 2); } }
  }
  /* a wooden shelf, a steel one: what he may jump through */
  const NEVER = 0;
  /* text on a board with an outline */
  const board = (P, x, y, w, h, c, o) => { o = o || {}; P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(c, x, y, w, h); P.R(lit(c, 0.35), x, y, w, 1); P.R(lit(c, 0.16), x, y, 1, h); P.R(lit(c, -0.3), x, y + h - 1, w, 1); P.R(lit(c, -0.2), x + w - 1, y, 1, h); if (o.in) { P.R(o.in, x + 2, y + 2, w - 4, 1); P.R(o.in, x + 2, y + h - 3, w - 4, 1); P.R(o.in, x + 2, y + 2, 1, h - 4); P.R(o.in, x + w - 3, y + 2, 1, h - 4); } };
  const words = (P, s, cx, y, c, big, k) => { const n = (big ? 6 : 4) * (k || 1); (big ? P.big : P.text)(s, Math.round(cx - (String(s).length * n - 1) / 2), y, c, k); };
  /* gulls far away */
  const gulls = (P, list, c) => { for (const [x, y] of list) { P.R(c, x, y, 2, 1); P.R(c, x + 2, y + 1, 1, 1); P.R(c, x + 3, y, 2, 1); P.R(c, x - 1, y - 1, 1, 1); P.R(c, x + 5, y - 1, 1, 1); } };
  /* a small animal, seen from the side, for the rooms under the ground and the far edges of the picture */
  function bear(P, x, y, c, o) { o = o || {}; const D = lit(c, -0.4), L = lit(c, 0.22), M = lit(c, 0.42); if (o.sleep) { P.oval(OUT, x, y - 9, 17, 10); P.oval(c, x, y - 9, 16, 9); P.oval(L, x - 3, y - 12, 10, 4); P.disc(OUT, x + 13, y - 7, 7); P.disc(c, x + 13, y - 7, 6); P.oval(M, x + 17, y - 4, 4, 3); P.R(OUT, x + 19, y - 6, 2, 2); P.R(OUT, x + 12, y - 8, 3, 1); P.disc(D, x + 9, y - 13, 2); P.disc(D, x + 16, y - 13, 2); P.R(D, x - 8, y - 2, 14, 2); return; } P.oval(OUT, x, y - 11, 9, 11); P.oval(c, x, y - 11, 8, 10); P.oval(M, x, y - 9, 5, 7); P.disc(OUT, x, y - 25, 8); P.disc(c, x, y - 25, 7); P.disc(OUT, x - 6, y - 31, 3); P.disc(OUT, x + 6, y - 31, 3); P.disc(D, x - 6, y - 31, 2); P.disc(D, x + 6, y - 31, 2); P.disc(M, x, y - 22, 3); P.R(OUT, x - 1, y - 24, 3, 2); P.R(OUT, x - 4, y - 27, 1, 2); P.R(OUT, x + 4, y - 27, 1, 2); }
  /* a small lit room in the ground. in(P): its things */
  const den = (P, x, y, w, h, wall, inside, o) => { o = o || {}; P.round(OUT, x - 3, y - 3, w + 6, h + 6); P.round(o.rim || lit(wall, -0.3), x - 2, y - 2, w + 4, h + 4); P.fadeV(x, y, w, h, [lit(wall, -0.18), wall, lit(wall, 0.1)], 6); P.R(o.floor || '#7a5238', x, y + h - 4, w, 4); P.R(lit(o.floor || '#7a5238', 0.35), x, y + h - 4, w, 1); inside(); const L = o.lamp || [x + w / 2, y + 8]; P.R(OUT, L[0], y, 1, L[1] - y); P.R(OUT, L[0] - 3, L[1], 7, 3); P.R('#ffe9a8', L[0] - 2, L[1] + 2, 5, 2); P.glow('#ffb860', L[0], L[1] + 6, Math.max(w, h) * 0.8, 0.5); };
  const bub = (P, x, y, s, o) => { const w = String(s).length * 4 + 5; P.R(OUT, x - 1, y - 1, w + 2, 11); P.R('#fff8ea', x, y, w, 9); P.R('#fff8ea', x + 4, y + 9, 3, 2); P.text(s, x + 3, y + 2, '#4a3450'); };

  /* =====================================================================================================================
     7-1 THE MOUNTAIN HIGHWAY: a wet morning at the top of the pass. The sun finds one gap in the rain clouds, right over the coast
     ===================================================================================================================== */
  const ROADW = 980, roadY = (x) => Math.round(121 + Math.sin(x / ROADW * PI * 2 * 2 + 0.6) * 9 + Math.sin(x / ROADW * PI * 2 * 3) * 5);
  const PASS = ['#132e38', '#1c4448', '#2b5f58', '#5a9478'];
  const diamond = (P, x, y, h, what, c) => { c = c || '#f6b93a'; P.R(OUT, x - 2, y - h, 5, h); P.R('#8a94a0', x - 1, y - h, 3, h); P.R('#c8d0d8', x - 1, y - h, 1, h); const t = y - h - 4; P.poly(OUT, [x + 0.5, t - 15, x + 15, t, x + 0.5, t + 15, x - 14, t]); P.poly(c, [x + 0.5, t - 13, x + 13, t, x + 0.5, t + 13, x - 12, t]); P.poly(lit(c, 0.3), [x + 0.5, t - 13, x + 0.5, t - 11, x - 10, t, x - 12, t]); const D = '#2a2230';
    if (what === 'curve') { P.R(D, x - 1, t + 1, 2, 6); P.R(D, x, t - 1, 4, 2); P.R(D, x + 3, t - 5, 2, 5); P.R(D, x + 1, t - 6, 6, 1); P.R(D, x + 2, t - 7, 4, 1); P.R(D, x + 3, t - 8, 2, 1); } else if (what === 'rocks') { P.poly(D, [x - 7, t + 5, x - 7, t - 4, x - 3, t - 1, x + 1, t + 5]); P.R(D, x + 2, t - 5, 3, 3); P.R(D, x + 5, t, 2, 2); P.R(D, x + 3, t + 3, 3, 2); P.R(D, x - 1, t - 7, 2, 2); } else if (what === 'drops') { for (const [a, b] of [[-5, -2], [0, -6], [4, 0], [-1, 2]]) { P.R(D, x + a, t + b, 1, 1); P.R(D, x + a - 1, t + b + 1, 3, 2); } } else if (what === 'moose') { P.R(D, x - 6, t - 1, 10, 4); P.R(D, x - 6, t + 3, 1, 4); P.R(D, x - 3, t + 3, 1, 4); P.R(D, x + 1, t + 3, 1, 4); P.R(D, x + 3, t + 3, 1, 4); P.R(D, x + 3, t - 5, 4, 4); P.R(D, x + 1, t - 8, 1, 4); P.R(D, x + 6, t - 8, 1, 4); P.R(D, x + 1, t - 6, 6, 1); } else { P.R(D, x - 1, t - 7, 3, 8); P.R(D, x - 1, t + 3, 3, 3); } };
  function sky1(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#1c3348'], [0.42, '#3b6074'], [0.64, '#7ba0a6'], [0.78, '#bccbbb'], [0.87, '#f8e2a6'], [1, '#f2c588']], 44);
    P.glow('#ffe6a4', w * 0.36, 92, 170, 0.75); P.glow('#fff6da', w * 0.36, 92, 70, 0.7); P.disc('#fffbe8', w * 0.36, 92, 12);
  }
  function passClouds(P, w) {
    rolls(P, -320, 420, ['#26404f', '#365666', '#4c707e', '#6d9098', '#9db3ac', '#ead9ac', '#fff0c4'], (f) => (f < 0.62 ? 1.1 : f < 0.8 ? 1.1 - (f - 0.62) * 3.2 : Math.max(0, 0.52 - (f - 0.8) * 2.7)), 11, { size: 90, flat: 24, lx: -3, ly: 5, lift: (f) => f * 0.32 - 0.16 });
  }
  function passPeaks(P, w) {
    range(P, 24, 170, { pk: [[40, 104, 120], [128, 150, 150], [226, 92, 110], [392, 118, 130], [470, 162, 150], [570, 112, 140], [664, 128, 120]], lit: ['#8fa3a4', '#7f959a', '#6c858e'], sh: ['#5b7886', '#516d7c', '#476172'], snow: ['#fff4d8', '#a9bfca'], line: 84, tree: 54, wood: ['#3d5f68', '#486c70', '#587e7c'], haze: ['#f0d9a8', 0.0, 0.62], seed: 3 });
    /* the coast far down in the gap: glass towers in the sun, and rain on one spot only */
    const bx = 306; P.R('#f7e2ae', bx - 74, 150, 150, 44); P.glow('#fff0c0', bx, 150, 80, 0.5); P.fadeV(bx - 74, 158, 150, 36, ['#f3dca8', '#cfd0b4', '#a9c0b8']); const r = rnd(8); for (let x = -62; x < 58; x += 6 + r(4)) { const h = 10 + r(20) * (1 - Math.abs(x) / 90), b = 4 + r(3); P.R(r() < 0.5 ? '#93a9a8' : '#a4b4ac', bx + x, 161 - h, b, h); P.R('#fff2cc', bx + x, 161 - h, 1, h); }
    P.R('#7f9a9c', bx - 74, 160, 150, 2);
    S.cloud(P, bx + 18, 118, 21, ['#5a7280', '#7690a0', '#a2b6bc'], 4); for (let k = 0; k < 9; k++) P.ln('rgba(88,118,134,.75)', bx + 4 + k * 4, 120 + (k * 5) % 7, bx + 2 + k * 4, 140 + (k * 7) % 9); P.R('#4a6070', bx + 10, 112, 2, 2); P.R('#4a6070', bx + 21, 112, 2, 2); P.R('#4a6070', bx + 14, 116, 5, 1);
    mist(P, 128, 66, '#fbe9c0', 0.75, 5, { at: 0.8 });
  }
  function passHills(P, w) {
    const top = range(P, 74, 122, { pk: [[30, 84, 150], [178, 60, 120], [330, 96, 170], [500, 66, 130], [640, 88, 140]], lit: ['#4f7a74', '#467069', '#3d655f'], sh: ['#355a59', '#2e5152', '#28494c'], tree: 200, wood: ['#28504f', '#326059', '#477a69'], haze: ['#d9d4ae', 0.1, 0.5], seed: 12, rim: '#6f9a84' });
    wood(P, firs('p1s', [13, 16, 19, 22, 17], ['#234a4b', '#2d5a55', '#3f7466', '#6f9f82'], { layer: 5 }), (x) => top(x) + 4, 7, 21, { dip: 2 }); hazeV(P, '#e8dcb2', 74, 122, 0.12, 0.42);
    mist(P, 116, 60, '#f0e4c0', 0.6, 31, { at: 0.62 }); mist(P, 84, 40, '#e8e2c8', 0.45, 37, { at: 0.5, long: 70 });
  }
  function passRoad(P, w) {
    /* the slope the road is cut into */
    const face = rockTex('pass', ['#233a45', '#30505a', '#41636c', '#587b80', '#7e9c96'], { seed: 9, n: 74, sy: 0.7 });
    const back = (x) => roadY(x) - 26 - soft(x / 49, 20, 4) * 46;
    wood(P, firs('p1m', [44, 56, 66, 50, 38], PASS, {}), (x) => back(x) + 10, 13, 3, { dip: 8 });
    for (let x = 0; x < w; x += 2) { const t = Math.round(back(x)); P.R('#244a48', x, t, 2, 192 - t); }
    wood(P, firs('p1m'), (x) => roadY(x) - 14 + soft(x / 20, 49, 8) * 12, 11, 5, { dip: 6 });
    /* rock walls where the road was blasted out */
    const cutWall = (a, b, hh) => { for (let x = a; x < b; x++) { const e = Math.min(1, Math.min(x - a, b - x) / 16), y = roadY(x), h = Math.round(hh * Math.sqrt(e) * (0.8 + soft(x / 6, 200, 3) * 0.35)); P.g.drawImage(face, mod(x, 256), 40, 1, h, x, y - h, 1, h); P.R('#94b09c', x, y - h, 1, 1); if ((x * 7) % 5 < 2) P.R('#6e9a7a', x, y - h - 1, 1, 2); } };
    cutWall(20, 196, 62); cutWall(452, 600, 34); cutWall(780, 960, 50);
    /* a waterfall coming down to the viaduct */
    P.poly('#1b3a40', [312, 40, 344, 40, 352, 192, 300, 192]); for (let y = 44; y < 192; y += 1) { const c = 328 + Math.sin(y / 13) * 3, ww = 7 + (y - 44) / 16; P.R('#a8ccd0', c - ww / 2, y, ww, 1); if (y % 3) P.R('#e8f6f2', c - ww / 2 + 1 + (y * 5) % 4, y, 2 + (y % 3), 1); } mist(P, 150, 42, '#dcebe4', 0.5, 71, { at: 0.8 });
    /* below the road: the trees go on down */
    for (let x = 0; x < w; x += 2) { if (x > 250 && x < 420) continue; P.R('#1d4144', x, roadY(x) + 8, 2, 192 - roadY(x) - 8); }
    /* the viaduct over the ravine */
    for (const x of [262, 296, 330, 364, 398]) { const y = roadY(x) + 8; P.R(OUT, x - 5, y, 10, 192 - y); P.R('#7d8f94', x - 4, y, 8, 192 - y); P.R('#b2bfba', x - 4, y, 2, 192 - y); P.R('#566a74', x + 2, y, 2, 192 - y); } for (let k = 0; k < 4; k++) { const x = 262 + k * 34; for (let q = 0; q < 34; q++) { const a = Math.round(15 * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((q - 17) / 13, 2))))) + (Math.abs(q - 17) > 13 ? 0 : 0); const y = roadY(x + q) + 8; P.R('#6c8088', x + q, y, 1, Math.min(13, a) + 3); P.R('#4c606c', x + q, y + Math.min(13, a) + 2, 1, 1); } }
    /* the road itself: wet asphalt, a yellow line, a wall with reflectors */
    for (let x = 0; x < w; x++) { const y = roadY(x); P.R(OUT, x, y - 1, 1, 11); P.R('#717f89', x, y, 1, 5); P.R('#9fb0b4', x, y, 1, 1); if (x % 14 < 8) P.R('#f2c64a', x, y + 2, 1, 1); P.R('#a9b4b2', x, y + 5, 1, 3); P.R('#dfe2d4', x, y + 5, 1, 1); if (x % 18 === 5) P.R('#f08a4a', x, y + 6, 2, 1); P.R('#5c6c76', x, y + 8, 1, 1); }
    /* a tunnel mouth, lamps on */
    const tun = (x, ww) => { const y = roadY(x + ww / 2) + 6, h = 40; P.R(OUT, x - 5, y - h - 5, ww + 10, h + 5); P.R('#8d9c9c', x - 4, y - h - 4, ww + 8, h + 4); P.R('#c4ccc0', x - 4, y - h - 4, ww + 8, 2); for (let q = 0; q < ww + 6; q += 8) P.R('#66787e', x - 4 + q, y - h - 4, 1, 9); P.oval(OUT, x + ww / 2, y - h * 0.52, ww / 2 + 1, h * 0.36 + 1); P.R(OUT, x - 1, y - h * 0.52, ww + 2, h * 0.52); P.oval('#141d2a', x + ww / 2, y - h * 0.52, ww / 2, h * 0.36); P.R('#141d2a', x, y - h * 0.52, ww, h * 0.52); for (let k = 0; k < 4; k++) { P.R('#ffc864', x + 7 + k * (ww - 14) / 3, y - h * 0.64 + (k % 2), 3, 2); P.glow('#ffb04a', x + 8 + k * (ww - 14) / 3, y - h * 0.6, 13, 0.6); } P.R('#46565e', x, y - 5, ww, 5); P.R('#f2c64a', x + 5, y - 3, 6, 1); P.R('#f2c64a', x + 20, y - 3, 6, 1); };
    tun(78, 46);
    /* an avalanche gallery: a roof on columns */
    { const a = 806, b = 930; for (let x = a; x < b; x++) { const y = roadY(x); P.R(OUT, x, y - 31, 1, 31); P.R('#1c2a36', x, y - 22, 1, 22); P.R('#8b9a9c', x, y - 30, 1, 7); P.R('#cad0c2', x, y - 30, 1, 1); P.R('#5e6f78', x, y - 24, 1, 1); if (x % 26 === 0) { P.R('#ffcf70', x + 9, y - 20, 4, 2); P.glow('#ffb04a', x + 11, y - 17, 15, 0.6); } } for (let x = a; x < b; x += 15) { const y = roadY(x); P.R(OUT, x - 1, y - 24, 7, 25); P.R('#93a2a2', x, y - 23, 5, 23); P.R('#cdd3c6', x, y - 23, 1, 23); } }
    /* a pie stop with a tall sign, and two trucks in the yard */
    { const x = 634, y = roadY(690) + 1; P.R('#59686e', x - 6, y - 1, 142, 9); P.R('#9fb0b0', x - 6, y - 1, 142, 1); P.R(OUT, x + 7, y - 27, 66, 27); P.R('#a8584a', x + 8, y - 26, 64, 26); for (let q = 4; q < 26; q += 4) P.R('#8a4440', x + 8, y - 26 + q, 64, 1); P.poly(OUT, [x + 2, y - 26, x + 10, y - 39, x + 70, y - 39, x + 78, y - 26]); P.poly('#4d6470', [x + 4, y - 27, x + 11, y - 38, x + 69, y - 38, x + 76, y - 27]); P.R('#8fa6a8', x + 11, y - 38, 58, 1); for (const q of [12, 27, 56]) { P.R(OUT, x + q - 1, y - 21, 13, 13); P.fadeV(x + q, y - 20, 11, 11, ['#ffeaa6', '#ffb45c'], 4); P.R('#a8584a', x + q + 5, y - 20, 1, 11); P.glow('#ffb45c', x + q + 5, y - 14, 20, 0.5); } P.R(OUT, x + 42, y - 21, 11, 21); P.R('#3f7a86', x + 43, y - 20, 9, 20); P.R('#ffe9a8', x + 45, y - 18, 5, 7);
      P.R(OUT, x + 88, y - 62, 5, 62); P.R('#8a94a0', x + 89, y - 62, 3, 62); board(P, x + 74, y - 76, 33, 18, '#e8593e'); P.big('PIE', x + 80, y - 71, '#fff2cc', 1, true); P.glow('#ff9a5a', x + 90, y - 66, 26, 0.45); }
    /* hairpin arrows */
    for (const x of [470, 488, 506]) { const y = roadY(x); P.R('#5a666e', x + 5, y - 6, 2, 7); P.R(OUT, x, y - 18, 12, 13); P.R('#f6b93a', x + 1, y - 17, 10, 11); for (let q = 0; q < 5; q++) P.R('#2a2230', x + 3 + (q < 3 ? q : 4 - q), y - 16 + q * 2, 3, 2); }
    wood(P, firs('p1f', [40, 52, 30, 46], ['#0f2730', '#17393e', '#245048', '#4a7f68'], {}), (x) => (x > 244 && x < 424 ? 260 : 196 + soft(x / 40, 25, 9) * 16), 12, 8, { dip: 8 });
    hazeV(P, '#dcdcc0', 40, 156, 0.02, 0.3); mist(P, 146, 48, '#d9e2d6', 0.7, 43, { at: 0.85 });
  }
  function passLive(P, x, t) {   /* what drives there: a log truck, a red car, the tour bus that everybody is after */
    for (let k = 0; k < 3; k++) {
      const q = mod((k === 1 ? -0.62 : 0.5) * t + k * 337, ROADW); if ((q > 66 && q < 126) || (q > 796 && q < 934)) continue; const X = Math.round(x + q), y = roadY(q) + (k === 1 ? 1 : 3), d = k === 1 ? -1 : 1;
      if (k === 0) { P.R(OUT, X - 21, y - 10, 28, 9); P.R('#a8704a', X - 20, y - 9, 20, 6); P.R('#d8a070', X - 20, y - 9, 20, 1); P.R('#7a4a34', X - 20, y - 6, 20, 1); P.R('#d8503e', X + 1, y - 10, 6, 8); P.R('#cfe8f0', X + 3, y - 8, 3, 3); }
      else if (k === 1) { P.R(OUT, X - 7, y - 7, 15, 6); P.R('#e8c04a', X - 6, y - 5, 13, 3); P.R('#e8c04a', X - 3, y - 7, 7, 2); P.R('#cfe8f0', X - 2, y - 6, 5, 1); }
      else { P.R(OUT, X - 15, y - 12, 27, 11); P.R('#8a5ac8', X - 14, y - 11, 25, 9); P.R('#c8a8f0', X - 14, y - 11, 25, 1); for (let u = 0; u < 5; u++) P.R('#ffe9a8', X - 12 + u * 5, y - 9, 3, 3); }
      for (const u of k === 1 ? [-4, 5] : [-16, -9, 4]) { P.R(OUT, X + u - 1, y - 2, 4, 3); } P.R('#fff2c0', X + (d > 0 ? (k ? 11 : 7) : -8), y - 5, 2, 2); P.g.globalAlpha = 0.25; P.R('#fff2c0', X + (d > 0 ? 12 : -17), y - 5, 9, 3); P.g.globalAlpha = 1;
    }
  }
  function passNear(P, w) {
    const r = rnd(5); wood(P, firs('p1n', [62, 48, 74, 40], ['#0c1f2a', '#122d36', '#1b413f', '#356457'], {}), 200, 86, 14, { dip: 10 });
    for (let x = 0; x < w; x += 2) { const h = 12 + soft(x / 24, 40, 6) * 9; P.R('#17343a', x, 192 - h, 2, h); if (x % 6 < 3) P.R('#2c5650', x, 192 - h, 2, 1); }
    for (let i = 0; i < 26; i++) { const x = r(w), s = 8 + r(8); for (let q = -3; q <= 3; q++) P.hang('#2f5f54', x, 184, x + q * s * 0.36, 184 - s + Math.abs(q) * 2, -2); }
    /* the guard rail: a long steel wave on posts */
    for (let x = 6; x < w; x += 40) { P.R(OUT, x - 1, 166, 6, 26); P.R('#4c5f68', x, 167, 4, 25); P.R('#74888c', x, 167, 1, 25); } P.R(OUT, 0, 168, w, 9); P.R('#5d727a', 0, 169, w, 7); P.R('#8ea2a4', 0, 169, w, 1); P.R('#46585f', 0, 172, w, 1); P.R('#7a9094', 0, 173, w, 1); for (let x = 26; x < w; x += 40) { P.R('#e88a48', x, 171, 3, 3); }
    haze(P, 'rgba(120,150,150,.14)', 100, 100);
  }
  const passRock = () => rockTex('passg', ['#1f2f3b', '#2c4250', '#3d5663', '#526e78', '#7391957'.slice(0, 7)], { seed: 21, n: 58 });
  const asphalt = (P, tx, i) => { P.R('#1d2630', 0, 6, 16, 2); P.R('#515d6a', 0, 0, 16, 6); P.R('#667480', 0, 1, 16, 2); P.R('#e4eeee', 0, 0, 16, 1); if (tx % 3 < 2) { P.R('#ffcb45', 0, 3, 16, 2); P.R('#fff0a8', 0, 3, 16, 1); } P.R('#8fa0a8', 2 + (i.h * 5) % 9, 1, 4, 1); for (let q = 0; q < 16; q += 3) P.R(q % 2 ? '#8a98a0' : '#5f707a', q + i.h % 2, 7 + (i.h + q) % 3, 2, 1); if (i.l) { P.R(OUT, 0, 0, 1, 8); P.R('#8a98a0', 1, 1, 1, 5); } if (i.r) P.R(OUT, 15, 0, 1, 8); };
  function passTile(P, t, tx, ty, i) {
    if (t === 2) { P.R(OUT, 0, 0, 16, 16); P.R('#f4f0e4', 1, 1, 14, 14); for (const q of [-8, 0, 8]) P.poly('#f07a34', [Math.max(1, q + 6), 1, Math.min(15, q + 12), 1, Math.max(1, Math.min(15, q + 4)), 15, Math.max(1, q - 2), 15]); P.R('#ffffff', 1, 1, 14, 1); P.R('#a84a28', 1, 13, 14, 2); P.R(OUT, 2, 3, 2, 2); P.R(OUT, 12, 3, 2, 2); return; }
    if (t === 7) { P.R(OUT, -1, 0, 18, 10); P.R('#6a838a', 0, 1, 16, 8); P.R('#7ab268', 0, 1, 16, 2); P.R('#c2e6a0', 0, 0, 16, 1); P.R('#4c646e', 0, 6, 16, 3); P.R('#92a8a8', 3 + i.h % 7, 4, 5, 1); if (!i.l) P.R('#2b424c', 0, 4, 1, 6); for (let q = 1; q < 16; q += 4) P.R('#5a9250', q, 2, 2, 1 + (i.h + q) % 3); if (i.l || i.r) { P.poly(OUT, i.l ? [0, 9, 16, 9, 12, 16, 4, 13] : [0, 9, 16, 9, 12, 13, 2, 15]); P.poly('#4c646e', i.l ? [1, 9, 15, 9, 11, 14, 5, 12] : [1, 9, 15, 9, 11, 12, 3, 14]); } return; }
    cut(P, passRock(), tx, ty); if ((i.h % 23) === 4 && !i.u) { P.R('rgba(20,14,30,.5)', 7, 0, 2, 16); P.R('#8fa6a8', 9, 0, 1, 16); } if (i.h % 9 === 2 && !i.u) { P.R('#4f8a5c', 3 + i.h % 6, 11, 6, 2); P.R('#7ab268', 4 + i.h % 6, 11, 3, 1); } sides(P, i, '#4a6570'); if (i.u) asphalt(P, tx, i);
  }
  /* the inside of the rock: what a road crew never finds */
  function underPass(P, w) {
    const T = passRock(); for (let x = 0; x < w; x += 256) for (let y = 0; y < 420; y += 256) P.g.drawImage(T, x, y); P.R('rgba(16,20,40,.22)', 0, 0, w, 420);
    for (let q = 0; q < 3; q++) { const y = 60 + q * 130; for (let x = 0; x < w; x += 2) { const a = y + Math.sin(x / w * PI * 2 * 2 + q) * 9; P.R('#223544', x, a, 2, 6); P.R('#8fb0b0', x, a, 2, 1); } }
    den(P, 40, 92, 120, 46, '#5c4a4a', () => { P.R('#8a94a0', 40, 131, 120, 2); for (let x = 42; x < 160; x += 8) P.R('#5a3c30', x, 133, 5, 2); P.R(OUT, 62, 108, 44, 23); P.R('#e0a03c', 63, 109, 42, 21); P.R('#ffd98a', 63, 109, 42, 2); P.R('#2a2230', 66, 113, 15, 9); P.disc(OUT, 73, 131, 5); P.disc(OUT, 95, 131, 5); P.poly('#c8d0d8', [106, 116, 122, 121, 106, 128]); P.text('DRILL', 84, 116, '#4a2a20'); bub(P, 118, 100, 'LEFT!'); }, { lamp: [50, 100] });
    den(P, 232, 34, 86, 44, '#4a5a6a', () => { P.oval('#2a3444', 270, 74, 34, 8); bear(P, 266, 74, '#8a5c40', { sleep: true }); bub(P, 288, 44, 'ZZZ'); }, { lamp: [246, 44] });
    { const x = 372, y = 150; P.oval(OUT, x, y, 58, 34); P.oval('#1d2c46', x, y, 56, 32); for (const [a, h, c] of [[-40, 18, '#9a7ae8'], [-28, 30, '#6fd0f0'], [-12, 22, '#f09ad0'], [6, 34, '#8ae8d8'], [22, 24, '#9a7ae8'], [38, 16, '#ffd98a']]) { P.poly(OUT, [x + a - 6, y + 28, x + a, y + 26 - h, x + a + 6, y + 28]); P.poly(c, [x + a - 5, y + 28, x + a, y + 28 - h, x + a + 1, y + 28]); P.poly(lit(c, -0.3), [x + a + 1, y + 28, x + a, y + 28 - h, x + a + 5, y + 28]); P.R('#ffffff', x + a - 1, y + 32 - h, 1, 5); P.glow(c, x + a, y + 16, 26, 0.35); } }
    den(P, 96, 236, 100, 48, '#6a4a58', () => { P.R('#c86a4a', 104, 258, 28, 22); P.R('#f0a070', 104, 258, 28, 2); P.R('#ffe9a8', 109, 264, 18, 9); P.R(OUT, 146, 262, 30, 18); P.R('#4a86a0', 147, 263, 28, 14); P.R('#a8e0e8', 149, 265, 14, 8); P.text('MOLE FM', 150, 246, '#ffe9a8'); P.disc(OUT, 138, 270, 6); P.disc('#6a5a6a', 138, 270, 5); P.R('#f0b0b0', 137, 270, 3, 2); P.R('#ffd040', 132, 262, 12, 3); }, {});
    den(P, 300, 300, 130, 44, '#3f5a5a', () => { for (let k = 0; k < 5; k++) { P.R(OUT, 308 + k * 24, 318, 18, 22); P.R(['#c8584a', '#e0a83c', '#4a8ab0', '#6aa05a', '#a87ac8'][k], 309 + k * 24, 319, 16, 20); P.R('#fff2d0', 312 + k * 24, 324, 10, 6); } P.text('LOST UMBRELLAS', 326, 306, '#ffe9a8'); }, {});
    const r = rnd(3); for (let i = 0; i < 24; i++) { const x = r(w), y = r(400); P.oval('#1f2f3b', x, y, 5, 4); P.oval('#d0c4a8', x, y, 4, 3); P.R('#8a8070', x - 2, y, 4, 1); P.R('#8a8070', x, y - 2, 1, 4); }
  }
  /* a tunnel cut open: the rock above it, the lamps and the wet wall behind the road. n: its lamp-side joke */
  const tunnel = (c0, r0, c1, r1, say) => ({ at: [c0, r0, c1, r1], m: [6, 46, 6, 64], paint(P, w, h) {
    const T = passRock(); wood({ w: 1e9, g: P.g }, firs('p1t', [26, 34, 22, 40, 30], PASS, {}), 3, 17, c0, { from: 8, to: w - 6, dip: 1 });
    P.R('#16202c', 0, h, w, 64); P.fadeV(4, h + 4, w - 8, 60, ['#26323f', '#34424e', '#3d4d58'], 5); for (let x = 12; x < w - 6; x += 24) { P.R('#1d2833', x, h + 4, 5, 60); P.R('#51626c', x, h + 4, 1, 60); } for (let i = 0; i < w / 6; i++) P.R('rgba(150,180,190,.16)', hash(i, c0) % (w - 8) + 4, h + 10 + hash(i, 5) % 44, 1, 4 + i % 7);
    P.R('#c9a24a', 4, h + 46, w - 8, 2); P.R('#8a6a3a', 4, h + 48, w - 8, 1);
    for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) P.g.drawImage(T, mod(c0 * 16 + x, 256), mod(r0 * 16 + y, 256), 16, 16, x, y, 16, 16);
    P.R('rgba(255,240,210,.10)', 0, 0, w, h * 0.4); P.R('rgba(10,12,34,.22)', 0, h * 0.6, w, h * 0.4); for (let x = 0; x < w; x += 16) { P.g.save(); P.g.translate(x, 0); turf(P, c0 + x / 16, r0, '#5aa058'); P.g.restore(); }
    for (let i = 0; i < w / 40; i++) { const x = 10 + hash(i, c0 + 3) % (w - 20); P.R('#4c8a58', x, 6, 2, 10 + i * 7 % 20); P.R('#7ab268', x, 6, 1, 6); }
    P.R(OUT, -1, 0, 1, h); P.R(OUT, w, 0, 1, h); P.R('#8fa8a8', 0, 6, 1, h - 6); P.R('#26333f', w - 2, 6, 2, h - 6);
    P.R(OUT, -5, h - 9, w + 10, 10); P.R('#8d9a9e', -4, h - 8, w + 8, 8); P.R('#c8d0c8', -4, h - 8, w + 8, 1); P.R('#5c6a72', -4, h - 2, w + 8, 2); for (let x = 4; x < w; x += 14) P.R('#66757c', x, h - 8, 1, 7);
    for (let x = 20; x < w - 8; x += 48) { P.R(OUT, x - 1, h, 14, 4); P.R('#ffe2a0', x, h, 12, 3); P.glow('#ffb450', x + 6, h + 6, 44, 0.85); P.glow('#ffd890', x + 6, h + 2, 16, 0.7); P.poly('rgba(255,200,110,.10)', [x, h + 3, x + 12, h + 3, x + 30, h + 64, x - 18, h + 64]); }
    if (say) { const x = Math.round(w / 2) - 34; board(P, x, h + 13, String(say).length * 4 + 9, 13, '#2f7a54', { in: '#dff0d8' }); P.text(say, x + 5, h + 17, '#f0ffe8'); }
    P.g.save(); const G = P.g.createLinearGradient(0, 0, w, 0); G.addColorStop(0, 'rgba(210,225,215,.42)'); G.addColorStop(Math.min(0.4, 40 / w), 'rgba(210,225,215,0)'); G.addColorStop(Math.max(0.6, 1 - 40 / w), 'rgba(210,225,215,0)'); G.addColorStop(1, 'rgba(210,225,215,.42)'); P.g.fillStyle = G; P.g.fillRect(0, h + 1, w, 63); P.g.restore();
  } });
  const post = (c, r, what, h, col) => ({ at: [c, r, c, r], m: [16, 60, 16, 0], deco: true, paint(P) { diamond(P, 8, 16, h || 24, what, col); } });
  const roadSign = (c, r, ww, lines, col) => ({ at: [c, r, c, r], m: [2, 70, ww, 0], deco: true, paint(P) { const n = lines.length, h = 8 + n * 9; P.R(OUT, 6, 16 - 34, 4, 34); P.R('#8a94a0', 7, 16 - 34, 2, 34); P.R(OUT, ww - 10, 16 - 34, 4, 34); P.R('#8a94a0', ww - 9, 16 - 34, 2, 34); board(P, 0, 16 - 34 - h, ww, h, col || '#2c7a52', { in: '#e0f2d8' }); lines.forEach((s, k) => P.text(s, 7, 16 - 34 - h + 6 + k * 9, '#f4ffec')); } });
  const dress71 = [
    tunnel(37, 4, 45, 7, 'NO SINGING'), tunnel(113, 4, 130, 7, 'ECHO ECHO ECHO'), tunnel(224, 4, 238, 7, 'STILL A TUNNEL'),
    { at: [264, 5, 270, 5], m: [10, 14, 10, 98], paint(P, w) { for (const x of [6, w - 18]) { P.R(OUT, x - 1, 16, 14, 98); P.R('#6d7f88', x, 16, 12, 98); P.R('#94a4a8', x, 16, 3, 98); P.R('#4a5c68', x + 9, 16, 3, 98); P.R('#4a5c68', x, 60, 12, 1); } P.R(OUT, -9, 0, w + 18, 17); P.R('#93a0a2', -8, 0, w + 16, 15); P.R('#e6ebe2', -8, 0, w + 16, 2); P.R('#5c6a72', -8, 11, w + 16, 4); for (let x = -2; x < w; x += 18) P.R('#707e84', x, 3, 1, 8); for (let x = -8; x < w + 8; x += 12) { P.R('#7d8c92', x, -11, 2, 11); } P.R('#a9b6b4', -8, -12, w + 16, 2); P.R('#a9b6b4', -8, -7, w + 16, 1); board(P, 24, 18, 66, 22, '#2c7a52', { in: '#e0f2d8' }); P.text('OCEAN 7 KM', 31, 23, '#f4ffec'); P.text('HILLS: BEHIND', 31, 30, '#f4ffec'); } },
    { at: [283, 7, 289, 9], m: [2, 6, 2, 34], paint(P, w, h) {   /* the city limits: the board to kick stands in the door of its little hut */
      for (const x of [5, w - 12]) { P.R(OUT, x - 1, h, 9, 32); P.R('#8a5a3c', x, h, 7, 32); P.R('#c08a58', x, h, 2, 32); P.R('#5a3a2c', x + 5, h, 2, 32); }
      P.R('#5a3a34', 14, 16, 36, 17); P.R('#3f2a2c', 16, 16, 34, 16); P.R('#7a4c3c', 16, 30, 34, 2);
      const beam = (x, y, ww, hh) => { P.R(OUT, x - 1, y, ww + 2, hh + 1); P.R('#a06a44', x, y, ww, hh); P.R('#f0c890', x, y, ww, 2); P.R('#7a4c34', x, y + hh - 3, ww, 3); for (let q = 6; q < ww - 4; q += 13) P.R('#8a5838', x + q, y + 5, 7, 1); };
      beam(0, 0, 64, 16); beam(0, 16, 16, 16); beam(0, 32, w, 16); words(P, 'RAIN CITY', 33, 5, '#fff2c8'); P.R('#2f6a5a', 2, 35, w - 4, 10); words(P, 'WELCOME. BRING A HAT', w / 2, 37, '#f4ffe0'); P.R(OUT, 6, 20, 5, 7); P.R('#6fc0e8', 7, 21, 3, 5);
    } },
    roadSign(5, 7, 62, ['OCEAN', 'STRAIGHT DOWN'], '#2c7a52'), post(24, 9, 'curve'), post(33, 11, 'drops'), post(56, 11, 'moose'), post(90, 11, 'drops'), post(108, 11, '!'), post(169, 10, 'rocks'), roadSign(196, 10, 54, ['RUNAWAY', 'TRUCKS: WHEE'], '#c8583a'), post(221, 11, 'curve'), post(258, 11, 'drops')
  ];

  return {
    '7-1': {
      ground: '#3a5260', top: '#59656f', brick: '#c86a3c', sky: sky1, air: ['rain', '#cfe4e8'],
      layers: [{ p: 0.02, w: 720, y: -320, h: 420, foot: false, paint: passClouds }, { p: 0.05, w: 720, y: 24, h: 170, paint: passPeaks }, { p: 0.12, w: 700, y: 60, h: 136, paint: passHills }, { p: 0.27, w: ROADW, y: 10, h: 184, paint: passRoad, live: passLive }, { p: 0.52, w: 960, y: 104, h: 90, paint: passNear }],
      tile: passTile, caps: ['#59656f', '#e4eeee', '#1d2630', 6], under: { w: 512, paint: underPass }, dress: dress71, spring: ['#f07a34', '#fff4e0', '#4a6a78'],
      shafts: [{ p: 0.04, w: 720, list: [[190, 0, 190, 26, 70, '#ffe6a8', 0.3], [250, 0, 180, 16, 40, '#ffe6a8', 0.26], [120, 0, 190, 20, 96, '#ffe6a8', 0.2], [320, 0, 170, 22, -10, '#ffe6a8', 0.2]] }]
    },
    /*END*/
  };
};
