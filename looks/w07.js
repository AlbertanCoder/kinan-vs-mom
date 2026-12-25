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
  function wood(P, set, line, step, seed, o) { o = o || {}; const r = rnd(seed); for (let x = o.from || 0; x < (o.to || P.w); x += step * r(0.55, 1.45)) { if (o.skip && o.skip(x)) continue; const c = set[Math.floor(r(set.length))], y = typeof line === 'function' ? line(x) : line; stamp(P, c, x - c.width / 2, y - c.height + 3 + r(o.dip || 3)); } }
  /* a slope full of trees seen from far away: only their tips, row behind row. top: x => y; c: [dark, middle, light] */
  function thicket(P, x0, x1, top, bottom, c, seed, o) { o = o || {}; const C = c.map((q) => ink(q)), y0 = o.y0 || 0, B = o.b || 6, A = o.a || 7; stamp(P, dots(x1 - x0, bottom - y0, (x, y) => { const X = x + x0, Y = y + y0, q = Y - top(X); if (q < 0) return 0; const big = soft2(X / 34, Y / 13, 9999, seed + 5), j = (dice(Math.floor(X / A), seed + 70) * B) | 0, r = Math.floor((Y + j) / B), s = (dice(r, seed) * A) | 0, a = (X + s) % A, b = (Y + j) % B, k = dice(Math.floor((X + s) / A), r + seed); return k < 0.18 ? C[big > 0.55 ? 1 : 0] : C[Math.abs(a - (A >> 1)) * 1.6 <= b + (k > 0.7 ? 1 : 0) ? (a < A >> 1 && big > 0.46 ? 2 : big > 0.36 ? 1 : 0) : 0]; }), x0, y0); }
  /* mist: wisps on whole pixels. y0..y0+h, thickest at `at` */
  function mist(P, y0, h, c, a, seed, o) { o = o || {}; const w = P.w, n = Math.round(w / (o.long || 46)), at = o.at == null ? 0.5 : o.at, A = [0, 0.25, 0.5, 0.75, 1].map((q) => (q ? ink(c, a * q) : 0)); stamp(P, dots(w, h, (x, y) => { const f = y / h, e = f < at ? f / at : (1 - f) / (1 - at || 1), v = soft2(x / w * n, y / (o.tall || 9), n, seed) * 0.65 + soft2(x / w * n * 3, y / 4, n * 3, seed + 7) * 0.35; return A[clamp(Math.floor((v * 0.9 + e * 1.15 - 0.72 + (bay(x, y) - 0.5) * 0.16) * 5), 0, 4)]; }), 0, y0); }
  /* a heavy sky: rolling cloud, lit from one side. cols: dark to light; f(y 0..1) -> how much cloud there is (0..1) */
  function rolls(P, y0, h, cols, cover, seed, o) {
    o = o || {}; const w = P.w, n = Math.round(w / (o.size || 64)), C = cols.map((c) => ink(c)), k = C.length, sy = o.flat || 26, F = (x, y) => soft2(x / w * n, y / sy, n, seed) * 0.6 + soft2(x / w * n * 2, y / sy * 2, n * 2, seed + 3) * 0.28 + soft2(x / w * n * 5, y / sy * 4.4, n * 5, seed + 6) * 0.12, lx = o.lx == null ? -4 : o.lx, ly = o.ly == null ? -5 : o.ly;
    const W1 = w, buf = new Float32Array(w * (h + 12)); for (let y = 0; y < h + 12; y += 2) for (let x = 0; x < W1; x += 2) { const v = F(x, y - 6); buf[y * w + x] = v; if (x + 1 < w) buf[y * w + x + 1] = v; if (y + 1 < h + 12) { buf[(y + 1) * w + x] = v; if (x + 1 < w) buf[(y + 1) * w + x + 1] = v; } }
    stamp(P, dots(w, h, (x, y) => { const v = buf[(y + 6) * w + x], c = cover(y / h); if (v < 1 - c + (bay(x, y) - 0.5) * 0.05) return 0; const g = v - buf[(clamp(y + 6 + ly, 0, h + 11)) * w + mod(x + lx, w)]; return C[clamp(Math.floor((0.42 + g * (o.gain || 3.4) + (o.lift ? o.lift(y / h) : 0) + (bay(x, y) - 0.5) * (o.lace == null ? 0.08 : o.lace)) * k), 0, k - 1)]; }), 0, y0);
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
    rolls(P, -320, 420, ['#26404f', '#365666', '#4c707e', '#6d9098', '#9db3ac', '#ead9ac', '#fff0c4'], (f) => (f < 0.62 ? 1.1 : f < 0.8 ? 1.1 - (f - 0.62) * 3.2 : Math.max(0, 0.52 - (f - 0.8) * 2.7)), 11, { size: 120, flat: 40, lx: -4, ly: 7, gain: 2.6, lift: (f) => f * 0.36 - 0.2 });
  }
  function passPeaks(P, w) {
    range(P, 24, 170, { pk: [[40, 104, 120], [128, 150, 150], [226, 92, 110], [392, 118, 130], [470, 162, 150], [570, 112, 140], [664, 128, 120]], lit: ['#8fa3a4', '#7f959a', '#6c858e'], sh: ['#5b7886', '#516d7c', '#476172'], snow: ['#fff4d8', '#a9bfca'], line: 84, tree: 54, wood: ['#3d5f68', '#486c70', '#587e7c'], haze: ['#f0d9a8', 0.0, 0.62], seed: 3 });
    mist(P, 128, 66, '#fbe9c0', 0.75, 5, { at: 0.8 });
  }
  function passHills(P, w) {
    /* the coast far down in the gap: glass towers in the sun, and rain on one spot only */
    const bx = 392; P.glow('#fff3c8', bx, 100, 96, 0.55); P.fadeV(bx - 120, 104, 240, 40, ['#f4dfae', '#d5d8bc', '#b4ccc4']); const r = rnd(8); for (let x = -70; x < 66; x += 5 + r(4)) { const hh = 14 + r(38) * (1 - Math.abs(x) / 96), b = 4 + r(4); P.R(r() < 0.5 ? '#6f929c' : '#86a3a6', bx + x, 112 - hh, b, hh + 12); P.R('#fff0c4', bx + x, 112 - hh, 1, hh); P.R('#587c88', bx + x + b - 1, 112 - hh, 1, hh + 12); if (r() < 0.6) for (let q = 4; q < hh; q += 4) P.R('#c8d4c4', bx + x + 2, 112 - hh + q, Math.max(1, b - 4), 1); }
    S.cloud(P, bx + 26, 58, 20, ['#5a7280', '#7690a0', '#a2b6bc'], 4); for (let k = 0; k < 10; k++) P.ln('rgba(88,118,134,.7)', bx + 11 + k * 3.4, 60 + (k * 5) % 7, bx + 9 + k * 3.4, 88 + (k * 7) % 9); P.R('#3f5462', bx + 20, 51, 2, 2); P.R('#3f5462', bx + 30, 51, 2, 2); P.R('#3f5462', bx + 24, 55, 5, 1);
    const top = range(P, 74, 122, { min: 78, pk: [[24, 118, 120], [150, 104, 110], [236, 90, 70], [548, 112, 100], [640, 96, 90]], lit: ['#4f7a74', '#467069', '#3d655f'], sh: ['#355a59', '#2e5152', '#28494c'], tree: 200, wood: ['#28504f', '#326059', '#477a69'], haze: ['#d9d4ae', 0.1, 0.5], seed: 12, rim: '#6f9a84' });
    wood(P, firs('p1s', [13, 16, 19, 22, 17], ['#234a4b', '#2d5a55', '#3f7466', '#6f9f82'], { layer: 5 }), (x) => top(x) + 4, 7, 21, { dip: 2, skip: (x) => x > 306 && x < 470 }); hazeV(P, '#e8dcb2', 74, 122, 0.12, 0.42);
    mist(P, 116, 60, '#f0e4c0', 0.6, 31, { at: 0.62 }); mist(P, 84, 40, '#e8e2c8', 0.45, 37, { at: 0.5, long: 70 });
  }
  function passRoad(P, w) {
    /* the slope the road is cut into */
    const face = rockTex('pass', ['#233a45', '#30505a', '#41636c', '#587b80', '#7e9c96'], { seed: 9, n: 74, sy: 0.7 });
    const open = (x) => Math.max(0, 1 - Math.abs(x - 420) / 130, 1 - Math.abs(x - 735) / 90, 1 - Math.abs(x - 20) / 60), back = (x) => roadY(x) - 22 - soft(x / 49, 20, 4) * 40 * (1 - open(x));
    wood(P, firs('p1m', [44, 56, 66, 50, 38], PASS, {}), (x) => back(x) + 10, 13, 3, { dip: 8, skip: (x) => open(x) > 0.25 }); wood(P, firs('p1k', [22, 28, 18, 25], PASS, {}), (x) => back(x) + 8, 9, 33, { dip: 6, skip: (x) => open(x) <= 0.25 });
    for (let x = 0; x < w; x += 2) { const t = Math.round(back(x)); P.R('#244a48', x, t, 2, 192 - t); }
    wood(P, firs('p1m'), (x) => roadY(x) - 12 + soft(x / 20, 49, 8) * 12, 13, 5, { dip: 6, skip: (x) => open(x) > 0.1 || (x > 296 && x < 358) }); wood(P, firs('p1k'), (x) => roadY(x) - 6 + soft(x / 20, 49, 8) * 10, 9, 55, { dip: 4, skip: (x) => open(x) <= 0.1 || (x > 296 && x < 358) });
    /* rock walls where the road was blasted out */
    const cutWall = (a, b, hh) => { for (let x = a; x < b; x++) { const e = Math.min(1, Math.min(x - a, b - x) / 16), y = roadY(x), h = Math.round(hh * Math.sqrt(e) * (0.8 + soft(x / 6, 200, 3) * 0.35)); P.g.drawImage(face, mod(x, 256), 40, 1, h, x, y - h, 1, h); P.R('#94b09c', x, y - h, 1, 1); if ((x * 7) % 5 < 2) P.R('#6e9a7a', x, y - h - 1, 1, 2); } };
    cutWall(20, 196, 62); cutWall(452, 600, 34); cutWall(780, 960, 50);
    /* a waterfall coming down to the viaduct */
    P.poly('#1b3a40', [312, 40, 344, 40, 352, 192, 300, 192]); for (let y = 44; y < 192; y += 1) { const c = 328 + (y > 84 ? 4 : 0) + (y > 118 ? -3 : 0), ww = 8 + (y - 44) / 14; P.R('#8fb8c0', c - ww / 2, y, ww, 1); for (let q = 0; q < ww; q += 2) if (dice(q + (y > 84 ? 9 : 0), Math.floor((y + q * 5) / 9)) > 0.42) P.R('#e4f4f0', c - ww / 2 + q, y, 1, 1); } mist(P, 150, 42, '#dcebe4', 0.5, 71, { at: 0.8 });
    /* below the road: the trees go on down */
    thicket(P, 0, w, (x) => (x > 250 && x < 414 ? 999 : roadY(x) + 8), 192, ['#1a3a3f', '#214648', '#2a5450'], 5, { y0: 100, a: 9, b: 8 });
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
  const passRock = () => rockTex('passg', ['#1f2f3b', '#2c4250', '#3d5663', '#526e78', '#739195'], { seed: 21, n: 58 });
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
    roadSign(13, 9, 62, ['OCEAN', 'STRAIGHT DOWN'], '#2c7a52'), post(24, 9, 'curve'), post(33, 11, 'drops'), post(56, 11, 'moose'), post(90, 11, 'drops'), post(108, 11, '!'), post(169, 10, 'rocks'), roadSign(196, 10, 54, ['RUNAWAY', 'TRUCKS: WHEE'], '#c8583a'), post(221, 11, 'curve'), post(258, 11, 'drops')
  ];

  /* =====================================================================================================================
     7-2 THE SEAWALL: high noon, blue on blue. The Pacific for the first time, and one little cloud that moves whenever they move
     ===================================================================================================================== */
  const NORTH = ['#1f5a58', '#2c7466', '#3f9270', '#8ccb8a'];
  function sky2(P, w) { P.fadeV(0, -400, w, 592, [[0, '#1552a8'], [0.5, '#2f86d8'], [0.72, '#6bbcf0'], [0.86, '#b4e4f6'], [1, '#e6f8f4']], 40); S.sun(P, w * 0.78, 38, 13, '#fff0b8'); P.glow('#ffffff', w * 0.78, 38, 120, 0.4); }
  function seaClouds(P, w) {
    const C = ['#a8d0ee', '#e4f3fc', '#ffffff']; for (const [x, y, s, k] of [[90, 52, 44, 2], [330, 30, 62, 5], [520, 66, 34, 3], [640, 18, 40, 8], [200, -40, 58, 6], [470, -80, 66, 9], [60, -130, 50, 11], [620, -170, 60, 12], [300, -220, 48, 14]]) S.cloud(P, x, y, s, C, k);
    S.streaks(P, w, -20, 60, 'rgba(255,255,255,.35)', 9, 4); gulls(P, [[140, 84], [152, 78], [410, 90], [560, 40], [574, 46]], '#ffffff');
  }
  function acrossWater(P, w) {   /* the mountains over there, the houses on their feet, the green bridge, ships waiting for their turn */
    const top = range(P, 34, 96, { pk: [[60, 62, 110], [168, 88, 120], [290, 66, 100], [396, 94, 130], [520, 70, 110], [640, 82, 120]], lit: ['#9cc4e0', '#8ab6d6', '#7aa8cc'], sh: ['#6796c0', '#5c8ab6', '#527eac'], snow: ['#ffffff', '#c4dcf0'], line: 54, tree: 38, wood: ['#4e8aa0', '#5c9aa6', '#74b0ae'], haze: ['#c8eaf4', 0.05, 0.5], seed: 7 });
    range(P, 82, 48, { pk: [[20, 26, 130], [230, 36, 160], [440, 24, 130], [600, 34, 140]], lit: ['#4f9a86', '#489080', '#428678'], sh: ['#3a7a72', '#34706c', '#2e6664'], tree: 60, wood: ['#357a74', '#418c7e', '#5fa88c'], haze: ['#b4e4ea', 0.05, 0.35], seed: 17, rim: '#7cc49a', min: 14 });
    const r = rnd(12); for (let i = 0; i < 90; i++) { const x = r(w), y = 112 + r(12); P.R(['#ffffff', '#ffe8c8', '#f4c8b0', '#dfe8f0'][i % 4], x, y, 2, 2); if (i % 3 === 0) P.R('#d87a5a', x, y - 1, 2, 1); }
    sea(P, 0, 125, w, 69, ['#8edcea', '#48b4d8', '#1f8cc4', '#1673ae'], '#ffffff', 5, { thin: 60 }); glints(P, w * 0.62, 126, 60, '#ffffff', 46, 9, 110);
    /* the hanging bridge, small and green */
    { const x = 404, G = '#2f9a6a', D = '#1f6e54'; P.R(D, x - 84, 113, 168, 3); P.R('#8ae0a8', x - 84, 113, 168, 1); for (const q of [-46, 46]) { P.R(D, x + q - 2, 84, 5, 42); P.R(G, x + q - 2, 84, 3, 42); P.R('#a8f0c0', x + q - 2, 84, 1, 42); P.R(G, x + q - 3, 84, 7, 2); P.R(G, x + q - 2, 96, 5, 2); } P.hang(G, x - 46, 86, x + 46, 86, 24, 5, (a, b) => P.R('rgba(47,154,106,.7)', a, b, 1, 113 - b)); P.hang(G, x - 90, 112, x - 46, 86, 5, 5, (a, b) => P.R('rgba(47,154,106,.7)', a, b, 1, 113 - b)); P.hang(G, x + 46, 86, x + 90, 112, 5, 5, (a, b) => P.R('rgba(47,154,106,.7)', a, b, 1, 113 - b)); }
    /* freighters at anchor */
    for (const [x, y, c, l] of [[96, 140, '#c8483c', 66], [250, 134, '#2b3f63', 52], [590, 143, '#3f7a56', 74]]) { P.poly(OUT, [x - 1, y - 11, x + l + 2, y - 11, x + l - 4, y + 1, x + 4, y + 1]); P.poly(c, [x, y - 10, x + l, y - 10, x + l - 5, y, x + 4, y]); P.R(lit(c, 0.35), x + 1, y - 10, l - 2, 1); P.R('#8a3a34', x + 4, y - 2, l - 10, 2); P.R(OUT, x + 3, y - 25, 13, 14); P.R('#f4f4ec', x + 4, y - 24, 11, 13); P.R('#4a6a88', x + 5, y - 21, 9, 2); P.R('#f0a040', x + 6, y - 29, 5, 5); for (let q = 20; q < l - 8; q += 9) { P.R(OUT, x + q - 1, y - 18, 9, 7); P.R(['#e8a03c', '#4a9ac0', '#d8584a', '#6ab07a'][(q / 9 | 0) % 4], x + q, y - 17, 7, 6); } P.R('rgba(255,255,255,.65)', x + 2, y, l - 4, 1); P.R('rgba(20,60,110,.35)', x + 4, y + 1, l - 8, 2); }
    hazeV(P, '#d0f0f6', 34, 160, 0.05, 0.12);
  }
  function acrossLive(P, x, t, W, lite) {   /* sails out on the bay */
    for (const [a, c, s, v] of [[180, '#f0584a', 1, 0.05], [330, '#ffffff', 1.3, -0.035], [520, '#f6c04a', 0.9, 0.04], [30, '#7ad0a8', 1.1, 0.03]]) { const X = x + mod(a + t * v, 700), y = 150 + a % 13 + Math.round(Math.sin(t / 40 + a) * 0.8), h = Math.round(17 * s); P.poly(c, [X, y - h, X, y - 3, X + h * 0.62, y - 3]); P.poly('#ffffff', [X - 1, y - h + 3, X - 1, y - 3, X - h * 0.42, y - 3]); P.R('#26405e', X - 7, y - 2, 15, 3); P.R('#ffffff', X - 7, y - 2, 15, 1); P.R('rgba(255,255,255,.5)', X - 9, y + 1, 19, 1); }
  }
  /* the one little cloud: always over the same spot of the picture */
  function cloudLive(P, x, t, W, lite) {
    if (x < 0 && x + 4000 < W) return; const X = Math.round(W * 0.3 + Math.sin(t / 160) * 5), y = 74; P.g.globalAlpha = 0.5; for (let k = 0; k < (lite ? 5 : 12); k++) P.R('#4f86b0', X - 15 + k * 3, y + 4 + (t * 1.3 + k * 23) % 58, 1, 5); P.g.globalAlpha = 1;
    P.disc('#5f7c98', X - 11, y - 3, 8); P.disc('#5f7c98', X + 1, y - 7, 11); P.disc('#5f7c98', X + 13, y - 2, 8); P.R('#5f7c98', X - 17, y - 2, 36, 6); P.disc('#8aa6be', X - 12, y - 5, 6); P.disc('#8aa6be', X, y - 9, 9); P.disc('#8aa6be', X + 12, y - 4, 6); P.disc('#c4d6e2', X - 3, y - 12, 5); P.R('#22364e', X - 5, y - 6, 2, 3); P.R('#22364e', X + 5, y - 6, 2, 3); P.R('#22364e', X - 1, y, 4, 1); P.R('#22364e', X - 2, y + 1, 1, 1); P.R('#22364e', X + 3, y + 1, 1, 1);
  }
  const seaRock = (P, x, y, w, h, seed) => { const T = rockTex('searock', ['#27324a', '#3a4860', '#54647a', '#76889a', '#a4b4bc'], { seed: 14, n: 90 }), r = rnd(seed), top = []; for (let q = 0; q < w; q++) { const f = q / (w - 1) * 2 - 1, e = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(f), 2.6)), 0.6); top.push(Math.round(h * e * (0.82 + soft(q / 7, 99, seed) * 0.3))); } for (let q = 0; q < w; q++) { if (top[q] < 1) continue; P.R(OUT, x + q, y - top[q] - 1, 1, 2); P.g.drawImage(T, (q + seed * 40) % 256, 30, 1, top[q], x + q, y - top[q], 1, top[q]); if (q > 0 && top[q] > top[q - 1]) P.R('#d8e4e0', x + q, y - top[q], 1, 2); } P.R('rgba(30,30,60,.25)', x + w * 0.62, y - h * 0.6, w * 0.34, h * 0.6); P.R('#3f6a5a', x + 2, y - 6, w - 4, 3); for (let i = 0; i < w / 3; i++) P.R(i % 2 ? '#5f9a6a' : '#e8ecd8', x + 3 + r(w - 6), y - 8 + r(5), 2, 1); P.R('#ffffff', x - 2, y - 1, w + 4, 2); return top; };
  function shorePlaces(P, w) {   /* the points and beaches of the park: each with its own thing on it */
    const land = (a, b, hh, seed) => { const top = (x) => { const f = (x - a) / (b - a), e = Math.min(1, Math.min(f, 1 - f) * 7); return 172 - Math.round((hh + soft(x / 26, 60, seed) * 13) * Math.sqrt(Math.max(0, e))); }; const T = rockTex('searock', ['#27324a', '#3a4860', '#54647a', '#76889a', '#a4b4bc'], { seed: 14, n: 90 }); for (let x = a; x < b; x++) { const y = top(x); if (y >= 172) continue; P.g.drawImage(T, mod(x, 256), 60, 1, 174 - y, x, y, 1, 174 - y); P.R(OUT, x, y - 1, 1, 1); P.R('#7ac86a', x, y, 1, 2); P.R('#c8f09a', x, y, 1, 1); P.R('#4a9a5c', x, y + 2, 1, 1 + (x * 7) % 3); } P.R('#ffffff', a, 172, b - a, 2); return top; };
    /* one: the point with the lighthouse */
    { const t = land(20, 214, 22, 3); wood(P, firs('s2', [46, 58, 40, 66, 52], NORTH, {}), (x) => t(x) + 4, 13, 4, { from: 24, to: 110, dip: 3 }); S.bush(P, 118, t(118) + 3, 24, '#4aa05a'); const x = 156, y = t(156) + 2; P.poly(OUT, [x - 12, y, x - 7, y - 66, x + 8, y - 66, x + 13, y]); P.poly('#fbf6ea', [x - 11, y, x - 6, y - 65, x + 7, y - 65, x + 12, y]); for (const [a, b] of [[14, 13], [42, 13]]) P.poly('#e2493c', [x - 11 + 5 * (a / 65), y - a, x - 11 + 5 * ((a + b) / 65), y - a - b, x + 12 - 5 * ((a + b) / 65), y - a - b, x + 12 - 5 * (a / 65), y - a]); P.poly('rgba(40,50,110,.22)', [x + 3, y, x + 2, y - 65, x + 7, y - 65, x + 12, y]); P.R(OUT, x - 11, y - 70, 24, 5); P.R('#e2493c', x - 10, y - 69, 22, 3); P.R(OUT, x - 7, y - 82, 16, 13); P.R('#ffe9a0', x - 6, y - 81, 14, 12); P.R('#ffffff', x - 4, y - 80, 3, 10); P.R(OUT, x - 1, y - 82, 1, 13); P.R(OUT, x + 4, y - 82, 1, 13); P.poly(OUT, [x - 9, y - 81, x + 1, y - 92, x + 11, y - 81]); P.poly('#e2493c', [x - 7, y - 82, x + 1, y - 90, x + 9, y - 82]); P.R(OUT, x - 3, y - 13, 8, 13); P.R('#8a5a3c', x - 2, y - 12, 6, 12); P.R(OUT, x - 2, y - 38, 5, 7); P.R('#5aa8d8', x - 1, y - 37, 3, 5); P.glow('#fff2b0', x + 1, y - 75, 34, 0.5);
      P.R(OUT, x + 18, y - 19, 28, 19); P.R('#fbf6ea', x + 19, y - 18, 26, 18); P.poly(OUT, [x + 15, y - 17, x + 23, y - 28, x + 41, y - 28, x + 49, y - 17]); P.poly('#e2493c', [x + 17, y - 18, x + 24, y - 27, x + 40, y - 27, x + 47, y - 18]); P.R('#5aa8d8', x + 24, y - 13, 6, 6); P.R('#5aa8d8', x + 35, y - 13, 6, 6); }
    /* two: the sea stack with its one tree */
    { const x = 288; seaRock(P, x, 172, 46, 62, 6); const t = [[x + 22, 112], [x + 19, 100], [x + 25, 88]]; P.ln(OUT, x + 22, 113, x + 27, 84, 4); P.ln('#7a4a34', x + 22, 113, x + 27, 84, 2); for (const [a, b, r] of [[x + 20, 99, 9], [x + 34, 92, 10], [x + 25, 84, 10], [x + 40, 86, 7]]) { P.oval(OUT, a, b, r + 1, r * 0.5 + 1); P.oval('#2c7466', a, b, r, r * 0.5); P.oval('#4fa878', a - 2, b - 1, r * 0.7, r * 0.3); } seaRock(P, x + 52, 173, 24, 13, 9); seaRock(P, x - 22, 173, 18, 9, 11); /* an eagle has the best seat */ P.R(OUT, x + 8, 109, 5, 8); P.R('#5a4038', x + 9, 111, 3, 5); P.R('#ffffff', x + 9, 108, 4, 3); P.R('#f6b93a', x + 13, 109, 2, 1); }
    /* three: the beach: logs to lean on, a guard's chair, ice cream */
    { const a = 400, b = 640; for (let x = a; x < b; x++) { const f = (x - a) / (b - a), e = Math.sqrt(Math.max(0, Math.min(1, Math.min(f, 1 - f) * 5))), y = Math.round(173 - 15 * e); P.R('#f6dca0', x, y, 1, 173 - y); P.R('#fff2c8', x, y, 1, 1); P.R('#e0b878', x, 170, 1, 3); } P.R('#ffffff', a, 172, b - a, 2); wood(P, firs('s2b', [30, 38, 26, 44], NORTH, {}), 161, 9, 12, { from: 410, to: 632, dip: 3 }); for (let i = 0; i < 9; i++) S.tree(P, 418 + i * 25, 162, 22 + (i * 7) % 10, i % 3 ? '#5fb45a' : '#8ac85c', { seed: i, out: '#1f4a44' });
      const log = (x, y, l) => { P.round(OUT, x - 1, y - 7, l + 2, 8); P.R('#b89878', x, y - 6, l, 6); P.R('#e8d2b0', x, y - 6, l, 2); P.R('#8a6a58', x, y - 1, l, 1); P.disc('#d8b890', x + l - 2, y - 3, 3); P.R('#8a6a58', x + l - 3, y - 4, 2, 2); }; log(424, 168, 40); log(478, 171, 34); log(590, 169, 36);
      P.ln(OUT, 536, 171, 541, 142, 3); P.ln(OUT, 556, 171, 551, 142, 3); P.ln('#f4f0e4', 536, 171, 541, 142, 1); P.ln('#f4f0e4', 556, 171, 551, 142, 1); P.R(OUT, 536, 140, 21, 5); P.R('#e2493c', 537, 141, 19, 3); P.R(OUT, 551, 124, 5, 18); P.R('#e2493c', 552, 125, 3, 16); P.poly(OUT, [528, 124, 546, 112, 566, 124]); P.poly('#ffd24a', [531, 123, 546, 114, 563, 123]); P.poly('#ffffff', [541, 123, 546, 114, 552, 123]); P.R('#f4f0e4', 546, 122, 1, 18);
      P.R(OUT, 571, 146, 28, 20); P.R('#fff4f0', 572, 147, 26, 18); P.R('#f08ab0', 572, 158, 26, 7); P.disc(OUT, 577, 168, 4); P.disc(OUT, 593, 168, 4); P.disc('#c8d0d8', 577, 168, 2); P.disc('#c8d0d8', 593, 168, 2); for (let q = 0; q < 34; q += 6) { P.R(q % 12 ? '#ffffff' : '#4ab8a8', 568 + q, 134, 6, 5); P.R(q % 12 ? '#dfe8f0' : '#3a9a8c', 568 + q, 138, 6, 2); } P.R(OUT, 567, 133, 36, 1); P.R('#8a94a0', 584, 139, 1, 8); P.poly('#e0a860', [588, 153, 592, 153, 590, 158]); P.disc('#ffd0e0', 590, 151, 2); }
    /* four: rowing boats at a float, a ring, and a seal who does not care */
    { P.R(OUT, 690, 163, 78, 7); P.R('#c89a6c', 691, 164, 76, 5); P.R('#f0d0a0', 691, 164, 76, 1); for (let q = 700; q < 766; q += 11) P.R('#8a6248', q, 165, 1, 4); for (const q of [694, 762]) { P.R(OUT, q - 1, 150, 5, 26); P.R('#8a6248', q, 151, 3, 25); P.R('#f4f0e4', q, 151, 3, 3); } P.poly(OUT, [708, 154, 744, 154, 738, 164, 714, 164]); P.poly('#3a9ad0', [710, 155, 742, 155, 737, 163, 715, 163]); P.R('#ffffff', 710, 155, 32, 2); P.oval(OUT, 790, 169, 15, 5); P.oval('#6a7480', 790, 168, 14, 5); P.oval('#a8b4b8', 786, 166, 8, 2); P.disc(OUT, 803, 162, 6); P.disc('#76828c', 803, 162, 5); P.R(OUT, 805, 160, 2, 2); P.R(OUT, 808, 163, 2, 1); P.R('#c8d4d8', 803, 164, 3, 1); seaRock(P, 774, 174, 36, 6, 21); }
    /* five: the woods come down to the sea; a heron waits */
    { const t = land(830, 990, 26, 8); wood(P, firs('s2', []), (x) => t(x) + 5, 11, 9, { from: 838, to: 984, dip: 4 }); wood(P, firs('s2b'), (x) => t(x) + 8, 14, 19, { from: 844, to: 980, dip: 4 }); const x = 818; P.R(OUT, x, 158, 1, 16); P.R(OUT, x + 3, 158, 1, 16); P.oval('#7a94b4', x + 2, 153, 6, 5); P.R('#a8c0d8', x - 3, 150, 6, 2); P.ln('#a8c0d8', x + 6, 151, x + 8, 140, 2); P.R('#26405e', x + 6, 138, 3, 2); P.R('#f6b93a', x + 9, 139, 6, 1); }
    /* swimmers' float, buoys */
    for (const [x, c] of [[250, '#e2493c'], [372, '#ffd24a'], [660, '#e2493c']]) { P.R(OUT, x - 3, 163, 7, 9); P.R(c, x - 2, 164, 5, 7); P.R('#ffffff', x - 2, 167, 5, 2); P.R('#ffffff', x - 5, 171, 12, 1); }
    hazeV(P, '#cdeef6', 40, 140, 0.18, 0.08);
  }
  function seawallNear(P, w) {   /* close by: only the water against the wall, grass and a rope on posts. It stays quiet */
    P.fadeV(0, 172, w, 24, ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'], 1); const r = rnd(31); for (let y = 173; y < 194; y += 1) P.R(mix('#2a92c8', '#1a6ca4', (y - 173) / 20), 0, y, w, 1); for (let i = 0; i < 120; i++) { const y = 174 + r(18); P.R(fade('#c8f4f8', 0.25 + r(0.4)), r(w), y, 6 + r(18), 1); } for (let x = 0; x < w; x += 3) P.R('#c8f0f6', x, 172 + Math.round(Math.sin(x / w * PI * 2 * 14) * 0.7), 3, 1);
    for (let x = 14; x < w; x += 64) { P.R(OUT, x - 3, 164, 9, 30); P.R('#8294a4', x - 2, 165, 7, 29); P.R('#c4d4d8', x - 2, 165, 2, 29); P.R('#5c6e84', x + 3, 165, 2, 29); P.R(OUT, x - 4, 162, 11, 4); P.R('#d4e0de', x - 3, 162, 9, 3); P.hang('#5c6e84', x + 6, 171, x + 60, 171, 7); P.hang('#c4d4d8', x + 6, 170, x + 60, 170, 7); }
  }
  const SEA = { sand: [[0, 7], [32, 44], [84, 97], [166, 188]], rock: [[60, 63], [67, 70], [115, 117], [121, 124], [174, 178], [198, 200], [224, 227], [233, 236]] }, inside = (L, x) => L.some(([a, b]) => x >= a && x <= b);
  const wallStone = () => rockTex('wall', ['#3a4258', '#5f6a80', '#7f8b9c', '#a0acb6', '#c8d0d0'], { seed: 33, n: 90, sx: 0.8, sy: 1.7 });
  const seaStone = () => rockTex('stackg', ['#202a42', '#33425c', '#4a5c74', '#677c8e', '#94a8ae'], { seed: 44, n: 50, sy: 0.9 });
  function seaTile(P, t, tx, ty, i) {
    const h = i.h;
    if (t === 2) { P.R(OUT, 0, 0, 16, 16); P.R('#f4e6c8', 1, 1, 14, 14); P.R('#ffffff', 1, 1, 14, 1); P.R('#d8b888', 1, 13, 14, 2); P.R('#c89868', 15 - 14, 7, 14, 1); P.disc('#e88a6a', 8, 8, 4); for (const [a, b] of [[8, 3], [4, 6], [12, 6], [5, 12], [11, 12]]) P.R('#e88a6a', a - 1, b, 2, 2); P.disc('#ffc0a0', 7, 7, 2); return; }   /* a sea star set in a tile */
    if (t === 7) { P.R(OUT, -1, 0, 18, 8); P.R('#e2493c', 0, 1, 16, 6); P.R('#ffb0a0', 0, 1, 16, 1); P.R('#ffffff', 0, 4, 16, 2); P.R('#a83434', 0, 6, 16, 1); return; }
    const sand = inside(SEA.sand, tx), rock = inside(SEA.rock, tx);
    if (rock) {
      cut(P, seaStone(), tx, ty); sides(P, i, '#3f5068'); if (ty >= 11) { const g = ty - 10; P.R('rgba(20,60,90,' + Math.min(0.4, g * 0.09) + ')', 0, 0, 16, 16); if (h % 3 === 0) { P.R('#e8ecdc', h % 12, 3 + h % 8, 2, 2); P.R('#e8ecdc', (h * 3) % 12, 8 + h % 5, 2, 2); P.R('#33425c', h % 12, 4 + h % 8, 1, 1); } if (h % 7 === 2) { P.R('#3f8a5c', 3 + h % 8, 0, 3, 12); P.R('#6ab87a', 3 + h % 8, 0, 1, 10); } if (h % 13 === 5) { const c = h % 2 ? '#f08a3c' : '#c86ac0'; P.R(c, 6, 4, 2, 8); P.R(c, 3, 7, 8, 2); P.R(c, 4, 10, 2, 2); P.R(c, 9, 10, 2, 2); P.R(lit(c, 0.4), 6, 6, 2, 2); } }
      if (i.u) { turf(P, tx, ty, '#6fb85c', { h: 4 }); P.R('#e8f8c0', 2 + h % 8, 0, 4, 1); if (i.l) P.hole(-1, -2, 2, 4); if (i.r) P.hole(15, -2, 3, 4); } return;
    }
    if (sand && ty >= 11) { const C = '#e6be80'; P.R(C, 0, 0, 16, 16); const a = [0, 1, 2, 2, 1, 0, 0, 0][(tx + ty * 3) & 7]; P.R(lit(C, -0.1), 0, 6 + a, 16, 2); P.R(lit(C, 0.18), 0, 8 + a, 16, 1); if (h % 4 === 0) { P.round('#8a7a74', 3 + h % 7, 9, 6, 4); P.R('#c4b4a4', 4 + h % 7, 9, 3, 1); } if (h % 6 === 1) { P.disc('#fff4e4', 9, 7, 2); P.R('#e8a08a', 8, 7, 3, 1); } sides(P, i, '#c89a64'); if (i.u) { P.R('#b88a58', 0, 5, 16, 1); P.R('#fbe2a8', 0, 0, 16, 5); P.R('#fffbe4', 0, 0, 16, 1); P.R('#e8c488', 2 + h % 9, 3, 5, 1); if (h % 5 === 2) { P.poly('#fff4e4', [5, 0, 8, -4, 11, 0]); P.R('#f0a088', 7, -2, 1, 2); P.R('#f0a088', 9, -2, 1, 2); } } return; }
    cut(P, wallStone(), tx, ty); sides(P, i, '#7a869a'); if (ty >= 13) P.R('rgba(30,70,90,.28)', 0, 0, 16, 16); if (ty >= 13 && h % 3 === 0) { P.R('#5f9a6a', h % 10, 2 + h % 9, 6, 2); P.R('#94c884', h % 10, 2 + h % 9, 4, 1); } if (h % 17 === 3 && !i.u) { P.R(OUT, 4, 4, 8, 8); P.R('#2a3448', 5, 5, 6, 6); P.R('#6fc8e8', 6, 9, 4, 5); P.R('#d8f4fc', 6, 9, 1, 5); }
    if (i.u) { P.R('#4a5468', 0, 6, 16, 2); P.R('#dfe0d4', 0, 0, 16, 6); P.R('#ffffff', 0, 0, 16, 1); P.R('#c4c8c4', 0, 4, 16, 2); if (tx % 2 === 0) P.R('#8a92a0', 0, 1, 1, 5); P.R('#f0f0e4', 3 + h % 9, 2, 4, 1); if (tx % 4 < 2) P.R('#6ab0d8', 0, 3, 16, 1); }
  }
  const seaCaps = (tx, ty) => (inside(SEA.sand, tx) && ty >= 12 ? ['#fbe2a8', '#fffbe4', '#b88a58', 5] : ['#dfe0d4', '#ffffff', '#6a7488', 6]);
  function underSea(P, w) {   /* under the waves: kelp, a card game, somebody's phone, an octopus at home */
    P.fadeV(0, 0, w, 420, ['#1f7aa8', '#155c8c', '#0e4270', '#0a2c54'], 30); const r = rnd(7); for (let i = 0; i < 16; i++) { const x = r(w); P.poly('rgba(180,240,255,.05)', [x, 0, x + 26, 0, x - 30, 260, x - 76, 260]); }
    for (let x = 0; x < w; x += 2) { const h = 60 + soft(x / 40, w / 40, 5) * 90; P.R('#12395c', x, 420 - h, 2, h); if (x % 6 < 4) P.R('#1f5478', x, 420 - h, 2, 1); } for (const [x, h] of [[40, 210], [70, 150], [210, 240], [236, 170], [420, 230], [452, 160], [500, 120]]) for (let y = 0; y < h; y += 2) { const X = x + Math.sin(y / 17 + x) * 5; P.R('#2f7a5c', X, 420 - y, 3, 2); P.R('#5fae74', X, 420 - y, 1, 2); if (y % 12 === 0) { const s = y % 24 ? 1 : -1; P.poly('#3f9468', [X + 1, 420 - y, X + s * 14, 415 - y, X + s * 12, 420 - y]); } }
    { const x = 118, y = 118; P.oval(OUT, x, y, 25, 21); P.oval('#e86a8a', x, y, 24, 20); P.oval('#ffa0b4', x - 6, y - 7, 11, 8); for (let k = 0; k < 7; k++) { const a = -18 + k * 6; for (let q = 0; q < 34; q++) { const X = x + a + a * q / 26 + Math.sin(q / 5 + k) * 3; P.R(OUT, X - 1, y + 14 + q, 6, 1); P.R(q % 6 < 1 ? '#ffd0dc' : '#e86a8a', X, y + 14 + q, 4, 1); } } P.disc('#ffffff', x - 8, y + 1, 5); P.disc('#ffffff', x + 8, y + 1, 5); P.disc(OUT, x - 7, y + 2, 2); P.disc(OUT, x + 9, y + 2, 2); P.R(OUT, x - 3, y + 11, 8, 1); P.R(OUT, x - 20, y - 24, 40, 5); P.R('#3a4a7a', x - 19, y - 23, 38, 3); P.R(OUT, x - 11, y - 34, 22, 12); P.R('#3a4a7a', x - 10, y - 33, 20, 11); P.R('#ffd24a', x - 10, y - 25, 20, 2); }
    { const x = 296, y = 220; P.R('#8a6a50', x - 22, y, 46, 5); P.R(OUT, x - 23, y + 5, 48, 1); P.R('#6a4c40', x - 16, y + 5, 4, 22); P.R('#6a4c40', x + 14, y + 5, 4, 22); for (const [a, c] of [[-36, '#f0683c'], [38, '#3f9ad8']]) { P.oval(OUT, x + a, y + 8, 14, 9); P.oval(c, x + a, y + 8, 13, 8); P.oval(lit(c, 0.35), x + a - 3, y + 5, 7, 3); P.R(OUT, x + a - 5, y - 6, 1, 6); P.R(OUT, x + a + 5, y - 6, 1, 6); P.R('#ffffff', x + a - 6, y - 8, 3, 3); P.R('#ffffff', x + a + 4, y - 8, 3, 3); P.R(OUT, x + a - 5, y - 7, 1, 1); P.R(OUT, x + a + 5, y - 7, 1, 1); const s = a < 0 ? 1 : -1; P.disc(OUT, x + a + s * 17, y - 1, 5); P.disc(c, x + a + s * 17, y - 1, 4); for (let k = 0; k < 3; k++) { P.R(OUT, x + a + s * 20 + k * 4 * s, y - 13, 6, 9); P.R('#fff8ea', x + a + s * 20 + k * 4 * s + 1, y - 12, 4, 7); P.R(k % 2 ? OUT : '#e2493c', x + a + s * 20 + k * 4 * s + 2, y - 10, 2, 2); } } bub(P, x + 34, y - 30, 'GO FISH'); }
    { const x = 176, y = 330; P.round(OUT, x, y, 22, 34); P.round('#26405e', x + 1, y + 1, 20, 32); P.R('#a8f0ff', x + 3, y + 5, 16, 22); P.text('MOM', x + 5, y + 9, '#26405e'); P.text('?', x + 9, y + 17, '#e2493c'); P.glow('#a8f0ff', x + 11, y + 16, 40, 0.45); }
    for (const [x, y, c, s] of [[380, 80, '#ffb03c', 1], [398, 92, '#ffb03c', 1], [410, 74, '#ffb03c', 1], [30, 60, '#8ae0d0', -1], [16, 72, '#8ae0d0', -1], [470, 290, '#f08ab0', 1], [350, 340, '#ffd24a', -1]]) { P.oval(OUT, x, y, 9, 6); P.oval(c, x, y, 8, 5); P.oval(lit(c, 0.4), x - 1, y - 2, 5, 2); P.poly(c, [x - s * 7, y, x - s * 14, y - 5, x - s * 14, y + 5]); P.R(OUT, x + s * 4, y - 2, 2, 2); } for (let i = 0; i < 60; i++) P.R('rgba(200,245,255,.5)', r(w), r(400), 1 + (i % 3 === 0), 1 + (i % 3 === 0));
  }
  const dress72 = [
    { at: [89, 7, 95, 7], m: [8, 16, 8, 12], paint(P, w) { const T = seaStone(); for (let x = -6; x < w + 6; x++) { const e = Math.min(1, (x + 7) / 14, (w + 7 - x) / 14), b = 16 + Math.round(9 * e * (0.5 + soft(x / 9, 60, 3))), a = x < 0 || x >= w ? 3 : 0; P.g.drawImage(T, mod(x + 60, 256), 20, 1, b - a, x, a, 1, b - a); P.R(OUT, x, b, 1, 1); P.R('rgba(20,20,50,.35)', x, b - 6, 1, 6); } P.R(OUT, -7, 3, 1, 14); P.R(OUT, w + 6, 3, 1, 14); for (let x = 0; x < w; x += 16) { P.g.save(); P.g.translate(x, 0); turf(P, x / 16, 3, '#6fb85c'); P.g.restore(); } for (const [x, h] of [[14, 9], [58, 13], [88, 8]]) { P.R('#4a9a5c', x, 6, 2, h + 8); P.R('#8ad07a', x, 6, 1, h); } S.bush(P, 26, 2, 16, '#4aa05a'); S.bush(P, 84, 2, 12, '#6fb85c', { bloom: '#ffd0e0' }); } },
    { at: [199, 6, 199, 6], m: [40, 30, 40, 34], paint(P) {   /* the one tree on the rock: its strong branch is the step */
      P.ln(OUT, 4, 50, 11, -14, 8); P.ln('#7a4a34', 4, 50, 11, -14, 6); P.ln('#b87a50', 2, 50, 9, -14, 1); P.ln(OUT, 8, 26, -20, 14, 3); P.ln('#7a4a34', 8, 26, -20, 14, 1); P.ln(OUT, 9, 12, 32, 2, 3); P.ln('#7a4a34', 9, 12, 32, 2, 1);
      const pad = (x, y, a, b) => { P.oval(OUT, x, y, a + 1, b + 1); P.oval('#1f6458', x, y, a, b); P.oval('#36907a', x - 2, y - 1, a * 0.8, b * 0.6); P.oval('#74c890', x - 4, y - b * 0.45, a * 0.5, b * 0.3); for (let k = -a; k < a; k += 3) P.R('#1f6458', x + k, y + b * 0.5, 2, 3); }; pad(-22, 12, 15, 6); pad(34, 2, 15, 6); pad(16, -17, 18, 8); pad(-6, -8, 12, 6);
      P.R(OUT, -1, 0, 18, 8); P.R('#36907a', 0, 0, 16, 7); P.R('#c8f0a8', 0, 0, 16, 1); P.R('#74c890', 0, 1, 16, 2); P.R('#1f6458', 0, 5, 16, 2); for (let q = 0; q < 16; q += 3) P.R('#1f6458', q, 7, 2, 2 + q % 4);
    } },
    { at: [261, 4, 263, 10], m: [14, 34, 14, 0], paint(P, w, h) {   /* the lighthouse: its balcony and its lamp room are the two shelves */
      P.poly(OUT, [0, h, 5, 14, w - 5, 14, w, h]); P.poly('#fbf6ea', [1, h, 6, 14, w - 6, 14, w - 1, h]); for (const [a, b] of [[30, 46], [78, 96]]) { const e = (y) => 1 + 5 * (h - y) / (h - 14); P.poly('#e2493c', [e(a), a, w - e(a), a, w - e(b), b, e(b), b]); P.R('#ff8a74', e(a) + 1, a, 4, b - a); } P.poly('rgba(40,50,110,.20)', [w * 0.62, 14, w - 6, 14, w - 1, h, w * 0.66, h]); P.R(OUT, 18, h - 22, 13, 22); P.oval(OUT, 24.5, h - 22, 6.5, 5); P.R('#3a7ab0', 19, h - 21, 11, 21); P.R('#ffd24a', 27, h - 11, 2, 2); for (const y of [64]) { P.R(OUT, 20, y - 2, 9, 11); P.R('#8ad4f4', 21, y - 1, 7, 9); P.R('#ffffff', 21, y - 1, 2, 9); }
      P.R(OUT, 9, -14, w - 18, 15); P.R('#fff0a8', 10, -13, w - 20, 13); P.R('#ffffff', 14, -12, 4, 12); for (const x of [18, 29]) P.R(OUT, x, -13, 1, 13); P.poly(OUT, [5, -13, w / 2, -31, w - 5, -13]); P.poly('#e2493c', [8, -14, w / 2, -29, w - 8, -14]); P.poly('#ff8a74', [8, -14, w / 2, -29, w / 2 - 6, -14]); P.R(OUT, w / 2 - 1, -34, 2, 5); P.glow('#fff2b0', w / 2, -6, 46, 0.7);
      P.R(OUT, -3, 0, w + 6, 8); P.R('#e2493c', -2, 0, w + 4, 6); P.R('#ffe0d0', -2, 0, w + 4, 1); P.R('#a83434', -2, 5, w + 4, 2); P.R(OUT, -8, 48, w + 16, 8); P.R('#f4f0e4', -7, 48, w + 14, 6); P.R('#ffffff', -7, 48, w + 14, 1); P.R('#a8b0c0', -7, 53, w + 14, 2); for (const s of [-3, w - 3]) { P.R(OUT, s, 56, 6, 6); } for (let x = -7; x < w + 7; x += 7) P.R('#3a4a68', x, 38, 1, 10); P.R('#3a4a68', -8, 37, w + 16, 1);
    } },
    { at: [9, 10, 9, 10], m: [2, 40, 30, 0], deco: true, paint(P) { board(P, 0, -30, 40, 17, '#3a7ab0', { in: '#d8f0ff' }); P.text('BIG', 14, -26, '#ffffff'); P.text('OCEAN', 10, -20, '#ffffff'); P.R(OUT, 5, -12, 4, 28); P.R('#d8e0e0', 6, -12, 2, 28); P.R(OUT, 31, -12, 4, 28); P.R('#d8e0e0', 32, -12, 2, 28); } },
    { at: [25, 10, 27, 10], m: [4, 26, 4, 0], deco: true, paint(P, w) { P.R(OUT, 2, 2, w - 4, 5); P.R('#c88a5c', 3, 3, w - 6, 3); P.R('#f0c090', 3, 3, w - 6, 1); P.R(OUT, 2, -9, w - 4, 5); P.R('#c88a5c', 3, -8, w - 6, 3); P.R('#f0c090', 3, -8, w - 6, 1); for (const x of [6, w - 10]) { P.R(OUT, x - 1, -9, 5, 25); P.R('#3a4a68', x, -8, 3, 24); } } },
    { at: [270, 9, 275, 10], m: [6, 60, 6, 0], deco: true, paint(P, w, h) {   /* the way into the park: an arch of driftwood */
      for (const x of [4, w - 14]) { P.poly(OUT, [x - 2, h, x + 1, -34, x + 11, -34, x + 13, h]); P.poly('#b89878', [x - 1, h, x + 2, -33, x + 10, -33, x + 12, h]); P.poly('#e8d2b0', [x - 1, h, x + 2, -33, x + 5, -33, x + 4, h]); for (let y = -24; y < h - 6; y += 13) P.R('#8a6a58', x + 5, y, 3, 5); } P.poly(OUT, [-6, -30, w * 0.5, -47, w + 6, -30, w + 6, -22, w * 0.5, -36, -6, -22]); P.poly('#c8a884', [-5, -29, w * 0.5, -45, w + 5, -29, w + 5, -24, w * 0.5, -38, -5, -24]); P.poly('#f0dcb8', [-5, -29, w * 0.5, -45, w + 5, -29, w + 5, -28, w * 0.5, -43, -5, -28]); board(P, w / 2 - 28, -30, 56, 13, '#2f7a54', { in: '#dff0c8' }); words(P, 'BIG TREES', w / 2, -26, '#f4ffe0'); P.R(OUT, w / 2 - 20, -36, 1, 6); P.R(OUT, w / 2 + 20, -36, 1, 6);
    } }
  ];

  return {
    '7-1': {
      ground: '#3a5260', top: '#59656f', brick: '#c86a3c', sky: sky1, air: ['rain', '#cfe4e8'],
      layers: [{ p: 0.02, w: 720, y: -320, h: 420, foot: false, paint: passClouds }, { p: 0.05, w: 720, y: 24, h: 170, paint: passPeaks }, { p: 0.12, w: 700, y: 60, h: 136, paint: passHills }, { p: 0.27, w: ROADW, y: 10, h: 184, paint: passRoad, live: passLive }, { p: 0.52, w: 960, y: 104, h: 90, paint: passNear }],
      tile: passTile, caps: ['#59656f', '#e4eeee', '#1d2630', 6], under: { w: 512, paint: underPass }, dress: dress71, spring: ['#f07a34', '#fff4e0', '#4a6a78'],
      shafts: [{ p: 0.04, w: 720, list: [[190, 0, 190, 26, 70, '#ffe0a0', 0.16], [250, 0, 180, 16, 40, '#ffe0a0', 0.13], [120, 0, 190, 20, 96, '#ffe0a0', 0.1], [320, 0, 170, 22, -10, '#ffe0a0', 0.1]] }]
    },
    '7-2': {
      ground: '#5f7488', top: '#dfe0d4', brick: '#e6be80', sky: sky2, air: ['dust', '#ffffff', '#e8fbff', '#ffffff'],
      layers: [{ p: 0.02, w: 720, y: -290, h: 400, foot: false, paint: seaClouds }, { p: 0.05, w: 700, y: 30, h: 164, paint: acrossWater, live: acrossLive }, { p: 0.0001, w: 4000, live: cloudLive }, { p: 0.24, w: 1010, y: 30, h: 146, foot: false, paint: shorePlaces }, { p: 0.5, w: 960, y: 160, h: 34, paint: seawallNear }],
      tile: seaTile, caps: seaCaps, under: { w: 540, paint: underSea }, dress: dress72, spring: ['#ffd24a', '#ffffff', '#3a7ab0'], pit: { c: ['#0e4270', '#1f7aa8', '#4ab8d8', '#e8fcff'] },
      shafts: [{ p: 0.03, w: 900, list: [[330, 0, 180, 30, -80, '#ffffff', 0.14], [400, 0, 190, 18, -60, '#fff6d0', 0.12]] }]
    },
    /*END*/
  };
};
