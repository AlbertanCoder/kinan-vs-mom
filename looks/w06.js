/* THE NEW LOOK, World 6: Drumheller, the badlands: the highway at dawn, the town of dinosaurs, the hoodoos, the dig, the museum, the river ferry, the swinging
   bridge in the rain, the striped canyon, the sunset, the museum at night, the glowing cave (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w06 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, tiles } = K, OUT = '#1b1220', PI = Math.PI, hash = K.hash;

  /* ======================= a sheet of pixels to paint on: much faster than a brush for rock, bones and beasts ======================= */
  const kept = new Map();
  const pk = (c) => { if (typeof c === 'number') return c; let v = kept.get(c); if (v === undefined) { const n = parseInt(c.slice(1), 16); v = (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; kept.set(c, v); } return v; };
  const pmix = (a, b, f) => { const q = (s) => { const u = a >>> s & 255; return Math.round(u + ((b >>> s & 255) - u) * f) << s; }; return (255 << 24 | q(16) | q(8) | q(0)) >>> 0; };
  const WARM = pk('#fff4dc'), COOL = pk('#150d2a'), tone = (v, f) => (f >= 0 ? pmix(v, WARM, f) : pmix(v, COOL, -f));   /* as K.lit */
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
  const h2 = (x, y, s) => { let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const sm = (f) => f * f * (3 - 2 * f);
  /* soft noise, 0 to 1; per: it repeats after so many steps in x */
  const vn = (x, y, s, per) => { const a = Math.floor(x), b = Math.floor(y), u = sm(x - a), v = sm(y - b), m = (q) => (per ? ((q % per) + per) % per : q), p = h2(m(a), b, s), q = h2(m(a + 1), b, s), r = h2(m(a), b + 1, s), t = h2(m(a + 1), b + 1, s); return (p + (q - p) * u) * (1 - v) + (r + (t - r) * u) * v; };
  function sheet(w, h, wrap) {
    w = Math.ceil(w); h = Math.ceil(h); const d = new Uint32Array(w * h);
    const B = {
      w: w, h: h, d: d,
      px(c, x, y) { x = Math.round(x); y = Math.round(y); if (y < 0 || y >= h) return; if (wrap) x = ((x % w) + w) % w; else if (x < 0 || x >= w) return; d[y * w + x] = c; },
      get(x, y) { if (wrap) x = ((x % w) + w) % w; return x < 0 || y < 0 || x >= w || y >= h ? 0 : d[y * w + x]; },
      R(c, x, y, ww, hh) { c = pk(c); x = Math.round(x); y = Math.round(y); ww = Math.round(ww); hh = Math.round(hh); for (let q = y; q < y + hh; q++) for (let p = x; p < x + ww; p++) B.px(c, p, q); },
      row(c, x0, x1, y) { for (let p = Math.round(x0), e = Math.round(x1); p < e; p++) B.px(c, p, y); },
      poly(c, a) { c = pk(c); let y0 = 1e9, y1 = -1e9; for (let i = 1; i < a.length; i += 2) { y0 = Math.min(y0, a[i]); y1 = Math.max(y1, a[i]); } for (let y = Math.max(0, Math.floor(y0)); y < y1 && y < h; y++) { const m = y + 0.5, xs = []; for (let i = 0, n = a.length; i < n; i += 2) { const p = a[i], b = a[i + 1], q = a[(i + 2) % n], e = a[(i + 3) % n]; if ((b <= m) !== (e <= m)) xs.push(p + (m - b) / (e - b) * (q - p)); } xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) B.row(c, xs[i], xs[i + 1], y); } },
      oval(c, x, y, rx, ry) { c = pk(c); for (let q = Math.ceil(-ry); q <= ry; q++) { const s = 1 - q * q / (ry * ry || 1); if (s < 0) continue; const e = rx * Math.sqrt(s); B.row(c, x - e, x + e, y + q); } },
      disc(c, x, y, r) { B.oval(c, x, y, r, r); },
      ln(c, x0, y0, x1, y1, t) { B.limb(c, x0, y0, (t || 1) / 2, x1, y1, (t || 1) / 2); },
      /* a limb that grows thinner: a round brush pulled along a line */
      limb(c, x0, y0, r0, x1, y1, r1) { c = pk(c); const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const f = i / n, r = r0 + (r1 - r0) * f, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f; if (r <= 0.6) B.px(c, x, y); else if (r <= 1.1) { const p = Math.round(x - r), q = Math.round(y - r); B.px(c, p, q); B.px(c, p + 1, q); B.px(c, p, q + 1); B.px(c, p + 1, q + 1); } else B.oval(c, x, y, r, r); } },
      /* a bent limb through points [x, y, r], ... */
      arc(c, a) { const n = a.length; for (let i = 0; i < n - 1; i++) { const p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(n - 1, i + 2)], k = 6; let l = p1; for (let q = 1; q <= k; q++) { const t = q / k, e = (j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t), o = [e(0), e(1), p1[2] + (p2[2] - p1[2]) * t]; B.limb(c, l[0], l[1], l[2], o[0], o[1], o[2]); l = o; } } },
      /* every painted pixel: f(colour, x, y) gives the new one */
      each(f) { for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (d[i]) d[i] = f(d[i], x, y); return B; },
      haze(c, f) { c = pk(c); return B.each((v) => pmix(v, c, f)); },
      /* the light: edges that look to the light (upper left; dir -1: upper right) grow lighter, the others darker; then a dark outline */
      done(o) {
        o = o || {}; const s = d.slice(), D = o.dir || 1, L = o.lit == null ? 0.26 : o.lit, Q = o.dark == null ? 0.26 : o.dark, W2 = o.wide || 2, at = (x, y) => (wrap ? s[(y < 0 ? 0 : y >= h ? h - 1 : y) * w + ((x % w) + w) % w] : x < 0 || y < 0 || x >= w || y >= h ? 0 : s[y * w + x]);
        for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
          const v = s[i]; if (!v) continue; let k = 0; for (let q = 1; q <= W2; q++) { if (!at(x - q * D, y - q) || !at(x, y - q)) { k = L * (1 - (q - 1) / W2 * 0.6); break; } } if (!k) for (let q = 1; q <= W2 + 1; q++) { if (!at(x + q * D, y + q) || !at(x + q * D, y)) { k = -Q * (1 - (q - 1) / (W2 + 1) * 0.6); break; } } if (k) d[i] = tone(v, k);
        }
        if (o.out !== false) { const c = pk(o.out || OUT); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (!s[i] && (at(x - 1, y) || at(x + 1, y) || y > 0 && at(x, y - 1) || y < h - 1 && at(x, y + 1))) d[i] = c; }
        return B;
      },
      pic() { const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'), im = k.createImageData(w, h); new Uint32Array(im.data.buffer).set(d); k.putImageData(im, 0, 0); return c; },
      /* onto the picture; flip: seen in a mirror */
      to(P, x, y, flip) { const c = B.pic(), g = P.g, W = P.w; x = Math.round(x); y = Math.round(y); const put = (q) => { if (flip) { g.save(); g.translate(q + w, y); g.scale(-1, 1); g.drawImage(c, 0, 0); g.restore(); } else g.drawImage(c, q, y); }; put(x); if (W < 1e6 && !wrap) { if (x + w > W) put(x - W); if (x < 0) put(x + W); } return B; }
    };
    return B;
  }
  const haze = (P, w, c, a, y0, y1) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = fade(c, a); P.g.fillRect(0, y0 == null ? -400 : y0, w, (y1 == null ? 200 : y1) - (y0 == null ? -400 : y0)); P.g.restore(); };
  /* a haze that grows stronger towards the foot */
  const mist = (P, w, c, a, y0, y1) => { const g = P.g; g.save(); g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, fade(c, 0)); q.addColorStop(1, fade(c, a)); g.fillStyle = q; g.fillRect(0, y0, w, y1 - y0 + 60); g.restore(); };

  /* ======================= the badlands ======================= */
  /* the stripes: the same layers go through every hill. pal: colours; gives layer(y) -> five tones */
  function layersOf(pal, seed, a, b, hz) {
    const r = rnd(seed), T5 = pal.map((c) => { let v = pk(c); if (hz) v = pmix(v, pk(hz[0]), hz[1]); const k = hz ? 1 - hz[1] * 0.75 : 1; return [tone(v, -0.46 * k), tone(v, -0.24 * k), v, tone(v, 0.17 * k), tone(v, 0.36 * k)]; }), L = []; let last = -1;
    for (let y = 0; y < 460;) { let c = Math.floor(r(pal.length)); if (c === last) c = (c + 1) % pal.length; last = c; const n = Math.round(a + r(b - a)); for (let q = 0; q < n; q++) L[y++] = c; }
    return (y) => T5[L[((Math.round(y) % 460) + 460) % 460]];
  }
  /* one hill. kind: cone, dome, mesa, butte. o: { x: middle, y: foot, w, h, L: layers, seed, k: gullies, cap: colour of the hard rock on top, dir } */
  const SHAPE = { cone: (t) => 0.05 + 0.95 * Math.pow(t, 0.86), dome: (t) => Math.pow(1 - Math.pow(1 - t, 2.1), 0.62), mesa: (t) => (t < 0.05 ? 0.5 : 0.5 + 0.5 * Math.pow(t, 1.25)), butte: (t) => (t < 0.55 ? 0.42 + 0.1 * t : 0.475 + 0.525 * Math.pow((t - 0.55) / 0.45, 1.3)) };
  function hill(B, o) {
    const s = o.seed || Math.round(o.x), F = SHAPE[o.kind || 'cone'], D = o.dir || 1, K1 = o.k || Math.max(3, o.w / 16), cap = o.cap && pk(o.cap), ch = o.cap ? Math.max(3, Math.round(o.h * 0.07)) : 0;
    for (let j = 0; j < o.h; j++) {
      const t = (j + 0.5) / o.h, e = 1 + (vn(j * 0.21, s, 7) - 0.5) * 0.12, hl = F(t) * o.w / 2 * e, hr = F(t) * o.w / 2 * (2 - e), y = Math.round(o.y - o.h + j), top = cap && j < ch;
      for (let i = -Math.round(hl); i <= hr; i++) {
        const x = Math.round(o.x + i), u = i < 0 ? i / hl : i / hr;
        if (top) { const k = j === 0 ? 0.42 : i * D < -hl * 0.5 ? 0.16 : j >= ch - 1 ? -0.4 : (h2(x >> 2, j >> 1, s) - 0.6) * 0.3; B.px(tone(cap, k), x, y); continue; }
        const a = u * K1 * 0.5 + (vn(u * 3.2 + 9, j * 0.05, s) - 0.5) * 1.5 + 40, f = a - Math.floor(a), rib = f < 0.42 ? 0.2 : f > 0.86 ? -0.34 : -0.07;
        let L = 0.56 - u * 0.36 * D + rib * Math.min(1, 0.35 + t * 1.6) + (vn(x * 0.23, y * 0.35, s + 3) - 0.5) * 0.24; if (cap && j < ch + 3) L -= 0.3;
        L += BAY[(y & 3) * 4 + (x & 3)] * 0.1; const q = L < 0.2 ? 0 : L < 0.42 ? 1 : L < 0.68 ? 2 : L < 0.9 ? 3 : 4;
        B.px(o.L(y + Math.sin(x * 0.021 + s) * 2.4 + Math.sin(x * 0.083) * 1.1)[q], x, y);
      }
    }
  }
  /* a long wall of rock with buttresses, all along a strip. top(x): its upper edge. o: { L, w, y1, seed, step: width of a buttress, cap, dir } */
  function cliff(B, top, o) {
    const w = B.w, s = o.seed || 3, D = o.dir || 1, n = Math.round(w / (o.step || 34)), cap = o.cap && pk(o.cap);
    for (let x = 0; x < w; x++) {
      const y0 = Math.round(top(x)), a = x / w * n + (vn(x / w * n * 2, 3, s, n * 2) - 0.5) * 0.9, sl = top(x + 1) - top(x - 1);
      for (let y = Math.max(0, y0); y < o.y1; y++) {
        const j = y - y0; if (cap && j < 4) { B.px(tone(cap, j === 0 ? 0.42 : j === 3 ? -0.42 : (h2(x >> 2, y, s) - 0.6) * 0.3), x, y); continue; }
        const b = a + (vn(x / w * n, y * 0.03, s + 5, n) - 0.5) * 0.8, f = b - Math.floor(b), g = b * 3 - Math.floor(b * 3); let L = 0.5 + (0.5 - f) * 0.62 * D + (g < 0.3 ? 0.1 : g > 0.84 ? -0.2 : 0) + (vn(x * 0.21, y * 0.3, s + 9, 0) - 0.5) * 0.2; if (cap && j < 7) L -= 0.24; L -= sl * 0.04 * D;
        L += BAY[(y & 3) * 4 + (x & 3)] * 0.1; const q = L < 0.2 ? 0 : L < 0.42 ? 1 : L < 0.68 ? 2 : L < 0.9 ? 3 : 4; B.px(o.L(y + Math.sin(x / w * PI * 2 * 3) * 3 + Math.sin(x / w * PI * 2 * 11) * 1.2)[q], x, y);
      }
    }
  }
  /* a hoodoo: a soft pillar under a hard flat hat. x: middle, y: foot */
  function hoodoo(B, x, y, h, w, o) {
    o = o || {}; const s = o.seed || Math.round(x * 3 + h), D = o.dir || 1, cap = pk(o.cap || '#6e4238'), ch = Math.max(4, Math.round(w * 0.42)), cw = w * (o.brim || 0.86), st = h - ch;
    for (let j = 0; j < st; j++) {
      const t = j / st, r = w / 2 * (0.6 + 0.2 * vn(j * 0.16, 1, s) + (t > 0.62 ? Math.pow((t - 0.62) / 0.38, 1.6) * 0.75 : 0)), sh = (vn(j * 0.07, 5, s) - 0.5) * w * 0.12, yy = Math.round(y - st + j);
      for (let i = -Math.round(r); i <= r; i++) { const u = i / r, X = Math.round(x + sh + i); let L = 0.6 - u * 0.42 * D + (vn(X * 0.3, yy * 0.2, s) - 0.5) * 0.3; if (j < 4) L -= 0.36 - j * 0.07; if (h2(X >> 1, yy >> 3, s) > 0.9) L -= 0.16; L += BAY[(yy & 3) * 4 + (X & 3)] * 0.1; B.px(o.L(yy + Math.sin(X * 0.09) * 1.2)[L < 0.2 ? 0 : L < 0.42 ? 1 : L < 0.68 ? 2 : L < 0.9 ? 3 : 4], X, yy); }
    }
    const sh = (vn(0, 5, s) - 0.5) * w * 0.12;
    for (let j = 0; j < ch; j++) { const t = j / (ch - 1), r = cw / 2 * (t < 0.3 ? 0.72 + t : t > 0.75 ? 1 - (t - 0.75) * 0.8 : 1), yy = Math.round(y - h + j); for (let i = -Math.round(r); i <= r; i++) { const X = Math.round(x + sh + i), u = i / r, k = j === 0 ? 0.44 : j === 1 ? 0.24 : j >= ch - 1 ? -0.46 : j >= ch - 2 ? -0.26 : -u * 0.2 * D + (h2(X >> 1, yy >> 1, s) - 0.5) * 0.16; B.px(tone(cap, k), X, yy); } }
  }

  /* ======================= bones ======================= */
  /* a bone with a knob at each end */
  const bone = (B, c, x0, y0, x1, y1, r) => { B.limb(c, x0, y0, r * 0.75, x1, y1, r * 0.7); for (const [x, y] of [[x0, y0], [x1, y1]]) B.disc(c, x, y, r * 1.2); };
  /* a back bone through points [x, y, r], with thorns up */
  function spine(B, c, a, step, up) { const n = a.length, pts = []; for (let i = 0; i < n - 1; i++) { const p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(n - 1, i + 2)]; for (let q = 0; q < 12; q++) { const t = q / 12, e = (j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); pts.push([e(0), e(1), p1[2] + (p2[2] - p1[2]) * t]); } } pts.push(a[n - 1]); let d = 0, last = pts[0]; const out = [pts[0]]; for (const p of pts) { d += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; if (d >= step) { d = 0; out.push(p); } } B.arc(tone(pk(c), -0.22), a.map((p) => [p[0], p[1], Math.max(0.5, p[2] * 0.5)])); for (const [x, y, r] of out) { B.disc(c, x, y, Math.max(0.7, r)); if (up && r > 1.2) B.limb(c, x, y - r, r * 0.4, x - r * 0.6, y - r - up * r / 3, 0.5); } return out; }
  const ribs = (B, c, list) => { for (const [x, y, l, b] of list) B.arc(c, [[x, y, 1.2], [x + b * 0.9, y + l * 0.45, 1.1], [x + b * 0.5, y + l * 0.85, 0.9], [x + b * -0.1, y + l, 0.6]]); };
  /* a tyrant on two legs, looks right: 150 x 112 at s 1, its feet at y + 110 s */
  function trexBones(B, ox, oy, s, c, o) {
    o = o || {}; const X = (x) => ox + x * s, Y = (y) => oy + y * s, D = tone(pk(c), -0.3), R = (r) => r * s;
    const leg = (q, dx) => { bone(B, q, X(56 + dx), Y(52), X(68 + dx), Y(74), R(2.6)); bone(B, q, X(68 + dx), Y(74), X(56 + dx * 1.8), Y(92), R(2)); bone(B, q, X(56 + dx * 1.8), Y(92), X(61 + dx * 1.8), Y(105), R(1.7)); for (const [a, b] of [[10, 109], [6, 110], [-4, 109]]) B.limb(q, X(61 + dx * 1.8), Y(106), R(1.5), X(61 + dx * 1.8 + a), Y(b), R(0.7)); };
    leg(D, -9); ribs(B, D, [[X(72), Y(46), R(20), R(7)], [X(80), Y(44), R(22), R(8)], [X(88), Y(42), R(20), R(8)]]);
    spine(B, c, [[X(0), Y(34), R(0.7)], [X(20), Y(42), R(1.2)], [X(40), Y(46), R(2)], [X(60), Y(46), R(2.8)], [X(80), Y(42), R(2.7)], [X(96), Y(35), R(2.5)], [X(106), Y(24), R(2.2)], [X(114), Y(17), R(2)]], Math.max(3, R(4.4)), R(4));
    B.poly(c, [X(50), Y(46), X(64), Y(43), X(66), Y(50), X(58), Y(55), X(54), Y(64), X(50), Y(63), X(52), Y(54)]);
    ribs(B, c, [68, 74, 80, 86, 92].map((x, i) => [X(x), Y(45 - i * 1.6), R(22 - Math.abs(i - 2) * 2), R(8)])); leg(c, 0);
    bone(B, c, X(94), Y(50), X(101), Y(58), R(1.4)); bone(B, c, X(101), Y(58), X(108), Y(55), R(1)); B.px(pk(c), X(110), Y(54)); B.px(pk(c), X(110), Y(57));
    trexSkull(B, X(110), Y(2), s * 0.94, c, o.open == null ? 7 : o.open);
  }
  /* its skull, looks right: 40 x 26 at s 1; open: how wide the mouth is */
  function trexSkull(B, x, y, s, c, open, eye) {
    const X = (q) => x + q * s, Y = (q) => y + q * s, d = eye || '#2a1a34', D = tone(pk(c), -0.24); open = open == null ? 6 : open;
    B.poly(D, [X(4), Y(14), X(10), Y(15), X(37), Y(16 + open), X(38), Y(20 + open), X(30), Y(22 + open), X(10), Y(21), X(3), Y(18)]); for (let q = 14; q < 36; q += 4) B.poly(c, [X(q), Y(15.5 + open * (q - 8) / 29), X(q + 2.6), Y(15.5 + open * (q - 8) / 29), X(q + 1.4), Y(12 + open * (q - 8) / 29)]);
    B.poly(c, [X(0), Y(4), X(6), Y(0), X(16), Y(0), X(22), Y(3), X(34), Y(4), X(40), Y(8), X(40), Y(14), X(12), Y(15), X(6), Y(18), X(1), Y(14)]); for (let q = 14; q < 39; q += 3.6) B.poly(c, [X(q), Y(13.4), X(q + 2.8), Y(13.4), X(q + 1.4), Y(18)]);
    B.oval(d, X(12), Y(6), 3 * s, 3 * s); B.poly(d, [X(19), Y(7), X(27), Y(7), X(25), Y(11), X(18), Y(11)]); B.oval(d, X(5), Y(9), 1.8 * s, 3 * s); B.oval(d, X(35), Y(8), 1.6 * s, 1.2 * s); if (eye) B.R('#fff6c8', X(12), Y(5), 1, 1);
  }
  /* a long-neck on four legs, looks right: 210 x 130 at s 1 */
  function longBones(B, ox, oy, s, c) {
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, D = tone(pk(c), -0.3), R = (r) => r * s;
    const leg = (q, x, y, b) => { bone(B, q, X(x), Y(y), X(x + b), Y(102), R(3)); bone(B, q, X(x + b), Y(102), X(x + b * 0.4), Y(122), R(2.6)); B.R(q, X(x + b * 0.4 - 4), Y(123), R(11), R(4)); };
    leg(D, 74, 74, 5); leg(D, 122, 74, -4); ribs(B, D, [[X(88), Y(62), R(30), R(10)], [X(102), Y(60), R(32), R(10)], [X(114), Y(60), R(28), R(10)]]);
    spine(B, c, [[X(0), Y(104), R(0.8)], [X(24), Y(84), R(1.4)], [X(50), Y(66), R(2.4)], [X(76), Y(58), R(3.4)], [X(104), Y(57), R(3.6)], [X(128), Y(56), R(3.2)], [X(146), Y(40), R(2.8)], [X(160), Y(22), R(2.3)], [X(176), Y(10), R(2)], [X(186), Y(8), R(1.8)]], Math.max(3, R(5)), R(4));
    ribs(B, c, [82, 90, 98, 106, 114, 121].map((x, i) => [X(x), Y(60), R(33 - Math.abs(i - 2) * 3), R(10)])); B.poly(c, [X(64), Y(58), X(82), Y(54), X(84), Y(64), X(74), Y(74), X(68), Y(72)]); leg(c, 74, 70, -5); leg(c, 126, 68, 4); B.limb(c, X(128), Y(58), R(2.4), X(124), Y(74), R(2));
    B.poly(c, [X(183), Y(4), X(190), Y(1), X(198), Y(3), X(206), Y(9), X(206), Y(13), X(192), Y(14), X(185), Y(12)]); B.oval('#2a1a34', X(191), Y(6), R(2), R(2)); B.oval('#2a1a34', X(199), Y(8), R(2), R(1)); B.poly(D, [X(188), Y(14), X(204), Y(14), X(202), Y(17), X(190), Y(17)]);
  }
  /* three horns, looks right: 120 x 76 at s 1 */
  function triBones(B, ox, oy, s, c) {
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, D = tone(pk(c), -0.3), R = (r) => r * s;
    const leg = (q, x, y, b) => { bone(B, q, X(x), Y(y), X(x + b), Y(56), R(2.4)); bone(B, q, X(x + b), Y(56), X(x + b * 0.3), Y(68), R(2)); B.R(q, X(x + b * 0.3 - 3), Y(69), R(9), R(4)); };
    leg(D, 38, 40, 6); leg(D, 70, 42, -4); spine(B, c, [[X(0), Y(50), R(0.8)], [X(14), Y(38), R(1.6)], [X(34), Y(30), R(2.8)], [X(54), Y(27), R(3)], [X(72), Y(29), R(2.8)], [X(82), Y(34), R(2.6)]], Math.max(3, R(4.4)), R(3)); ribs(B, c, [44, 51, 58, 65, 71].map((x, i) => [X(x), Y(30), R(24 - Math.abs(i - 2) * 2), R(8)])); leg(c, 36, 38, -4); leg(c, 74, 40, 4); triSkull(B, X(72), Y(4), s, c);
  }
  function triSkull(B, x, y, s, c) { const X = (q) => x + q * s, Y = (q) => y + q * s, D = tone(pk(c), -0.2); B.poly(D, [X(2), Y(6), X(8), Y(0), X(18), Y(-1), X(26), Y(6), X(26), Y(26), X(14), Y(34), X(4), Y(28), X(0), Y(16)]); for (let q = 0; q < 6; q++) B.poly(c, [X([2, 0, 0, 2, 7, 13][q]), Y([4, 10, 17, 24, 29, 32][q]), X([-3, -5, -5, -3, 3, 11][q]), Y([1, 9, 18, 28, 35, 38][q]), X([5, 1, 1, 5, 11, 17][q]), Y([9, 15, 22, 28, 32, 33][q])]); B.poly(c, [X(16), Y(10), X(28), Y(8), X(40), Y(18), X(47), Y(28), X(42), Y(34), X(34), Y(30), X(22), Y(32), X(16), Y(24)]); B.poly(c, [X(22), Y(12), X(30), Y(12), X(48), Y(-6), X(26), Y(8)]); B.poly(D, [X(18), Y(10), X(24), Y(10), X(38), Y(-10), X(20), Y(5)]); B.poly(c, [X(38), Y(19), X(43), Y(22), X(46), Y(12)]); B.oval('#2a1a34', X(26), Y(17), 2.6 * s, 2.4 * s); B.oval('#2a1a34', X(39), Y(25), 1.6 * s, 1.2 * s); }
  /* a flying reptile, wings out: 120 x 60 at s 1 */
  function pteroBones(B, ox, oy, s, c) {
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, R = (r) => r * s, D = tone(pk(c), -0.26);
    bone(B, D, X(56), Y(30), X(40), Y(14), R(1.6)); bone(B, D, X(40), Y(14), X(18), Y(16), R(1.4)); B.arc(D, [[X(18), Y(16), R(1.2)], [X(8), Y(30), R(0.9)], [X(0), Y(50), R(0.6)]]); spine(B, c, [[X(40), Y(44), R(0.8)], [X(52), Y(34), R(1.8)], [X(64), Y(28), R(2)], [X(74), Y(24), R(1.6)]], Math.max(2.5, R(3.6)), R(2)); ribs(B, c, [[X(56), Y(33), R(10), R(3)], [X(60), Y(31), R(11), R(3)], [X(64), Y(30), R(9), R(3)]]);
    bone(B, c, X(62), Y(28), X(74), Y(8), R(1.8)); bone(B, c, X(74), Y(8), X(98), Y(4), R(1.5)); B.arc(c, [[X(98), Y(4), R(1.3)], [X(112), Y(14), R(1)], [X(120), Y(34), R(0.6)]]); bone(B, c, X(46), Y(40), X(36), Y(52), R(1)); bone(B, D, X(50), Y(40), X(46), Y(54), R(1));
    B.poly(c, [X(72), Y(22), X(62), Y(14), X(80), Y(19), X(104), Y(27), X(82), Y(28)]); B.oval('#2a1a34', X(79), Y(23), R(1.6), R(1.4)); B.limb(D, X(80), Y(28), R(1), X(100), Y(31), R(0.5));
  }
  /* the armoured one: 110 x 50 */
  function armourBones(B, ox, oy, s, c) { const X = (x) => ox + x * s, Y = (y) => oy + y * s, D = tone(pk(c), -0.26); for (const x of [34, 72]) { bone(B, D, X(x + 6), Y(28), X(x + 9), Y(44), 2 * s); bone(B, c, X(x), Y(28), X(x - 2), Y(44), 2.4 * s); B.R(c, X(x - 6), Y(45), 9 * s, 3 * s); } B.arc(c, [[X(4), Y(20), 3.4 * s], [X(16), Y(24), 2 * s], [X(28), Y(22), 3.4 * s]]); B.oval(c, X(3), Y(18), 5 * s, 4 * s); B.poly(D, [X(24), Y(30), X(28), Y(14), X(44), Y(5), X(66), Y(5), X(82), Y(14), X(86), Y(30)]); for (let r = 0; r < 3; r++) for (let q = 0; q < 6 - (r === 0 ? 1 : 0); q++) B.poly(c, [X(27 + q * 10 + (r ? 0 : 5)), Y(12 + r * 7), X(35 + q * 10 + (r ? 0 : 5)), Y(12 + r * 7), X(29 + q * 10 + (r ? 0 : 5)), Y(4 + r * 7)]); B.poly(c, [X(84), Y(16), X(94), Y(14), X(106), Y(22), X(106), Y(28), X(90), Y(30), X(84), Y(26)]); B.oval('#2a1a34', X(95), Y(20), 1.6 * s, 1.4 * s); }
  /* a shell rolled up like a snail */
  function shell(B, m, n, r, c, seed) { B.disc(c, m, n, r); for (let a = 0; a < 40; a++) { const f = a / 40, q = r * (1 - f * 0.93), th = f * PI * 5.4 + (seed || 0); B.disc(tone(pk(c), -0.42), m + Math.cos(th) * q * 0.9, n + Math.sin(th) * q * 0.9, Math.max(0.6, r * 0.07)); } for (let a = 0; a < 16; a++) { const th = a / 16 * PI * 2; B.ln(tone(pk(c), -0.2), m + Math.cos(th) * r * 0.7, n + Math.sin(th) * r * 0.7, m + Math.cos(th + 0.16) * r * 0.96, n + Math.sin(th + 0.16) * r * 0.96, 1); } }
  function ammonite(P, x, y, r, c, dye) { const B = sheet(r * 2 + 6, r * 2 + 6), m = r + 3; shell(B, m, m, r, c, x); if (dye) B.each(dye); B.done({ out: '#3a1c34', lit: 0.36 }).to(P, x - m, y - m); }

  /* ---- small things of the prairie ---- */
  /* an old wooden grain elevator, y: the ground */
  function elevator(B, x, y, c, s) {
    c = c || '#a8503f'; const h = s || 62, w = Math.round(h * 0.4), r = lit(c, -0.4);
    B.R(lit(c, -0.12), x + w, y - h * 0.4, w * 0.75, h * 0.4); B.poly(r, [x + w, y - h * 0.4, x + w + 2, y - h * 0.52, x + w * 1.75, y - h * 0.4]);
    B.R(c, x, y - h * 0.82, w, h * 0.82); B.poly(r, [x - 2, y - h * 0.82, x + w * 0.24, y - h * 0.94, x + w * 0.76, y - h * 0.94, x + w + 2, y - h * 0.82]); B.R(c, x + w * 0.26, y - h * 1.08, w * 0.48, h * 0.16); B.poly(r, [x + w * 0.2, y - h * 1.07, x + w * 0.5, y - h * 1.18, x + w * 0.8, y - h * 1.07]);
    for (let q = y - h * 0.78; q < y; q += 4) B.R(lit(c, -0.16), x, q, w, 1); for (let q = y - h * 0.36; q < y; q += 4) B.R(lit(c, -0.26), x + w, q, w * 0.75, 1);
    B.R('#f0dcc0', x + 3, y - h * 0.72, w - 6, 7); B.R(lit(c, -0.4), x + 5, y - h * 0.72 + 2, w - 10, 1); B.R(lit(c, -0.4), x + 5, y - h * 0.72 + 4, w - 13, 1);
    B.R('#3a2434', x + w * 0.3, y - 12, w * 0.4, 12); B.R('#ffd98a', x + w * 0.43, y - h * 1.02, 3, 4); B.R('#3a2434', x + w + 4, y - 9, 6, 9);
  }
  /* a sage bush, a tuft of dry grass: x middle, y ground */
  function sage(B, x, y, w, c, seed) { const r = rnd(seed || Math.round(x) + 7); for (let i = 0; i < w * 1.6; i++) { const a = r(PI), q = Math.sqrt(r()) * w / 2, X = x + Math.cos(a) * q, Y = y - Math.sin(a) * q * 0.72; B.ln(tone(pk(c), r(-0.35, 0.1)), x + (X - x) * 0.55, y - (y - Y) * 0.5, X, Y, 1); B.px(tone(pk(c), r() < 0.5 ? 0.3 : 0.1), X, Y); } }
  function tuft(B, x, y, h, c, seed) { const r = rnd(seed || Math.round(x) * 3 + 1); for (let i = -3; i <= 3; i++) B.ln(tone(pk(c), r(-0.25, 0.3)), x + i * 0.6, y, x + i * h * 0.16 + r(-1, 1), y - h * r(0.6, 1), 1); }
  /* a pump that nods by itself all day (its head moves: pumpHead, live) */
  function pumpBody(B, x, y, c) { B.R(lit(c, -0.4), x - 14, y - 3, 44, 3); B.poly(c, [x - 6, y - 3, x + 1, y - 28, x + 4, y - 28, x + 11, y - 3, x + 7, y - 3, x + 2, y - 20, x - 2, y - 3]); B.R(lit(c, -0.2), x - 2, y - 12, 9, 2); B.R(lit(c, -0.25), x + 16, y - 14, 14, 11); B.R(lit(c, 0.1), x + 18, y - 12, 6, 4); }
  function pumpHead(P, x, y, t, c) { const a = Math.sin(t / 46) * 0.26, X = (q) => x + 2 + Math.cos(a) * q, Y = (q) => y - 29 + Math.sin(a) * q; P.ln(OUT, X(-20), Y(-20), X(18), Y(18), 5); P.ln(c, X(-20), Y(-20), X(18), Y(18), 3); P.R(OUT, X(-26), Y(-24) - 5, 7, 14); P.R(lit(c, 0.2), X(-26) + 1, Y(-24) - 4, 5, 12); P.R(lit(c, -0.3), X(-23), Y(-23) + 8, 1, y - 2 - Y(-23) - 8); P.R(OUT, X(15), Y(17) - 3, 9, 9); P.R(lit(c, -0.1), X(16), Y(17) - 2, 7, 7); }

  /* ======================= the ground of the badlands: the stripes go on through every block ======================= */
  /* o: { pal, seed, min, max, cap: colour, capH, grass, bone: [colours of what is stuck in it] } */
  function rock(o) {
    const pal = o.pal.slice(), L = [], r = rnd(o.seed || 5); let last = -1; for (let y = 0; y < 400;) { let c = Math.floor(r(pal.length)); if (c === last) c = (c + 1) % pal.length; last = c; const n = Math.round((o.min || 5) + r((o.max || 12) - (o.min || 5))); for (let q = 0; q < n; q++) L[y++] = c; }
    const at = (y) => L[((y % 400) + 400) % 400], wave = (x) => Math.round(Math.sin(x * 0.024) * 3 + Math.sin(x * 0.071 + 1) * 1.6);
    const U = o.cap || '#e8b878', H = o.capH || 5, D = pal.map((c) => lit(c, -0.24)), G = pal.map((c) => lit(c, 0.16));
    const body = (P, tx, ty, i) => {
      for (let q = 0; q < 16; q += 4) { const w = wave(tx * 16 + q); let y = 0; while (y < 16) { const c = at(ty * 16 + y + w); let e = y + 1; while (e < 16 && at(ty * 16 + e + w) === c) e++; P.R(pal[c], q, y, 4, e - y); if (e < 16 || at(ty * 16 + e + w) !== c) P.R(D[c], q, e - 1, 4, 1); if (y > 0 || at(ty * 16 - 1 + w) !== c) P.R(G[c], q, y, 4, 1); y = e; } }
      const h = i.h, k = (x, y) => pal[at(ty * 16 + y + wave(tx * 16 + x))];
      P.R(lit(k(h % 13, h % 11 + 2), -0.3), h % 13, h % 11 + 2, 2, 1); P.R(lit(k((h * 5) % 12, (h * 3) % 12 + 2), 0.26), (h * 5) % 12, (h * 3) % 12 + 2, 2, 1);
      if (h % 4 === 1) { const x = 2 + h % 10; P.R(lit(k(x, 5), -0.38), x, 3, 1, 5); P.R(lit(k(x, 9), -0.38), x + 1, 8, 1, 4); P.R(lit(k(x, 5), 0.2), x + 1, 3, 1, 5); }
      if (h % 9 === 3) { const c = lit(k(8, 9), -0.42), x = 3 + h % 7; P.round(c, x, 8, 7, 5); P.round(lit(k(8, 9), 0.12), x + 1, 8, 5, 4); P.R(lit(k(8, 9), 0.4), x + 1, 8, 3, 1); }
      if (o.bone && !i.u && !i.l && !i.r && hash(tx * 5 + 3, ty * 3) % 5 === 0) bit(P, h, o.bone);
      if (i.l) { P.R('rgba(255,236,200,.34)', 0, 0, 1, 16); P.R('rgba(255,236,200,.14)', 1, 0, 1, 16); } if (i.r) { P.R('rgba(24,10,34,.45)', 15, 0, 1, 16); P.R('rgba(24,10,34,.2)', 14, 0, 1, 16); } if (i.d) { P.R('rgba(24,10,34,.45)', 0, 14, 16, 2); }
    };
    const inB = (x, y) => o.bury.some((q) => x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3]);
    const tile = (P, t, tx, ty, i) => {
      if (o.bury) { if (i.u && inB(tx, ty - 1)) i.u = false; if (i.d && inB(tx, ty + 1)) i.d = false; if (i.l && inB(tx - 1, ty)) i.l = false; if (i.r && inB(tx + 1, ty)) i.r = false; }
      if (t === 2) return void K.brick(P, tx, ty, i, o.brick || '#c8643c'); if (t === 7) return void K.shelf(P, tx, ty, i, o.shelf || '#a9693c', o.legs);
      body(P, tx, ty, i); if (i.u) (o.top || capTop)(P, tx, ty, i, U, H, o);
    };
    tile.body = body; return tile;
  }
  /* something big inside the rock: these blocks painted as one, so nothing is cut at the edge of a block */
  const buried = (tile, at, draw) => ({ at: at, paint(P, w, h) { const [a, b, c, e] = at; for (let y = b; y <= e; y++) for (let x = a; x <= c; x++) { P.g.save(); P.g.translate((x - a) * 16, (y - b) * 16); tile.body(P, x, y, { h: hash(x, y) % 97 }); P.g.restore(); } draw(P, w, h); } });
  /* what lies in the rock: a bone, a shell, a leaf */
  function bit(P, h, C) {
    const c = C[h % C.length], d = lit(c, -0.4); h = h % 4 === 0 ? 5 : h % 4 === 1 ? 9 : h % 4 === 2 ? 11 : 0; if (h % 13 === 5) { P.R(d, 3, 7, 10, 4); P.R(c, 4, 8, 8, 2); for (const [x, y] of [[2, 6], [2, 9], [11, 6], [11, 9]]) { P.R(d, x, y, 4, 4); P.R(c, x + 1, y, 2, 3); } }
    else if (h % 13 === 9) { P.R(d, 5, 3, 6, 11); P.R(d, 3, 5, 10, 7); P.R(d, 4, 4, 8, 9); P.R(c, 5, 4, 6, 9); P.R(c, 4, 5, 8, 7); P.R(d, 6, 5, 4, 1); P.R(d, 5, 6, 1, 4); P.R(d, 6, 10, 4, 1); P.R(d, 10, 7, 1, 3); P.R(d, 7, 7, 2, 1); P.R(d, 7, 8, 1, 1); P.R(lit(c, 0.4), 6, 4, 3, 1); P.R(d, 11, 11, 1, 1); }
    else if (h % 26 === 11) { P.ln(c, 3, 12, 12, 4); for (let q = 0; q < 4; q++) { P.R(c, 3 + q * 2, 7 - q, 2, 1); P.R(c, 6 + q * 2, 12 - q * 2, 2, 1); } }
  }
  /* sand and a hard edge on top */
  function capTop(P, tx, ty, i, U, H, o) {
    const h = i.h; P.R(lit(U, -0.55), 0, H, 16, 2); for (let q = 0; q < 16; q += 4) P.R(lit(U, -0.55), q, H, 4, 1 + hash(tx * 4 + q / 4, ty) % 3); P.R(U, 0, 0, 16, H); P.R(lit(U, -0.2), 0, H - 2, 16, 2); for (let q = 0; q < 16; q += 4) P.R(lit(U, -0.2), q, H, 4, hash(tx * 4 + q / 4, ty) % 2); P.R(lit(U, 0.55), 0, 0, 16, 1); P.R(lit(U, 0.22), 0, 1, 16, 1); P.R(lit(U, -0.32), 2 + h % 10, 3, 3, 1); P.R(lit(U, 0.4), (h * 3) % 13, 2, 2, 1);
    if (o.grass) for (let q = 0; q < 16; q += 3) { const b = hash(tx * 6 + q, ty + 5) % 7; if (b < 3) { P.R(b ? o.grass : lit(o.grass, 0.3), q + b, -2 - b, 1, 2 + b); P.R(lit(o.grass, -0.25), q + b + 1, -1, 1, 1); } }
  }
  /* the wall at the back of a hole in this ground: [first column, last column, row of the lip] ... */
  const washout = (list, pal, seed) => list.map(([a, b, y]) => ({ at: [a, y, b, 14], m: [0, 0, 0, 440], deco: true, paint(P, w, h) {
    const Q = pal.map((c) => lit(c, -0.52)), r = rnd(seed + a); for (let q = 0; q < h + 440;) { const e = 6 + Math.floor(r(8)), c = Q[Math.floor(r(Q.length))]; for (let x = 0; x < w; x += 8) { const d = Math.round(Math.sin((x + a * 16) * 0.06) * 2); P.R(c, x, q + d, 8, e + 3); P.R(lit(c, 0.1), x, q + d, 8, 1); } q += e; }
    const g = P.g, k = g.createLinearGradient(0, 0, 0, h + 30); k.addColorStop(0, 'rgba(14,8,30,.12)'); k.addColorStop(0.5, 'rgba(14,8,30,.6)'); k.addColorStop(1, 'rgba(14,8,30,.96)'); g.fillStyle = k; g.fillRect(0, 0, w, h + 440); for (const [x, s] of [[0, 0.5], [2, 0.3], [5, 0.16]]) { P.R('rgba(14,8,30,' + s + ')', x, 0, 3, h + 440); P.R('rgba(14,8,30,' + s + ')', w - x - 3, 0, 3, h + 440); }
  } }));

  /* ======================= 6-1 INTO THE VALLEY: the highway falls off the prairie, at dawn ======================= */
  const VAL = ['#8a4656', '#b4685c', '#d29a78', '#6e3c56', '#a87a80', '#c47a58'];
  function dawnSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#14153c'], [0.5, '#262058'], [0.68, '#4c3480'], [0.8, '#8c4c94'], [0.88, '#d8688a'], [0.94, '#ff9a72'], [0.985, '#ffcf86'], [1, '#ffe2a0']], 52);
    S.stars(P, 0, -400, w, 440, 150, 12); const x = Math.round(w * 0.3), g = P.g;
    g.save(); g.globalCompositeOperation = 'lighter'; for (const [a, e, v] of [[0.13, 0.03, 0.12], [0.3, 0.06, 0.16], [0.52, 0.035, 0.12], [0.78, 0.07, 0.17], [1.08, 0.03, 0.1], [1.3, 0.055, 0.15], [1.62, 0.04, 0.12], [1.9, 0.075, 0.17], [2.24, 0.03, 0.12], [2.5, 0.06, 0.15], [2.84, 0.04, 0.12]]) { const k = g.createRadialGradient(x, 128, 10, x, 128, 300); k.addColorStop(0, 'rgba(255,180,110,' + v + ')'); k.addColorStop(1, 'rgba(255,130,120,0)'); g.fillStyle = k; g.beginPath(); g.moveTo(x, 128); g.arc(x, 128, 300, a - PI - e, a - PI + e); g.fill(); } g.restore();
    P.glow('#ff9a5a', x, 128, 170, 0.6); P.glow('#ffd890', x, 128, 60, 0.7); P.disc('#ffe9b4', x, 128, 15); P.disc('#fffbe8', x - 1, 127, 12);
  }
  function dawnClouds(P, w) {
    const r = rnd(41); for (let i = 0; i < 26; i++) { const y = -190 + i * 11 + r(8), x = r(w), l = 40 + r(110), f = Math.max(0, Math.min(1, (y + 60) / 150)), c = mix('#5a3f8c', '#e87a86', f), e = mix('#8a62b4', '#ffc08a', f), h = 3 + r(4); P.oval(lit(c, -0.12), x, y, l / 2, h); P.oval(c, x - 6, y - 1, l / 2.3, h * 0.7); P.R(e, x - l * 0.36, y + h - 1, l * 0.7, 1); P.R(lit(e, 0.4), x - l * 0.22, y + h, l * 0.36, 1); P.R(c, x + l * 0.3, y - 2, l * 0.36, 2); }
  }
  function valleyFar(P, w) {
    const B = sheet(w, 132, true), L = layersOf(VAL, 9, 3, 7, ['#d07a96', 0.6]), L2 = layersOf(VAL, 9, 3, 8, ['#b0608c', 0.42]);
    cliff(B, (x) => 44 + Math.sin(x / w * PI * 4) * 6 + Math.sin(x / w * PI * 14 + 1) * 3 + (vn(x / w * 40, 2, 5, 40) - 0.5) * 8, { L: L, y1: 132, step: 26, seed: 6, cap: '#d89a86' });
    for (const [x, y, ww, h, k] of [[60, 132, 150, 66, 'mesa'], [210, 132, 120, 54, 'cone'], [330, 132, 170, 72, 'mesa'], [480, 132, 130, 60, 'cone'], [590, 132, 150, 50, 'dome'], [690, 132, 120, 70, 'cone']]) hill(B, { x: x, y: y, w: ww, h: h, kind: k, L: L2, seed: x, cap: k === 'mesa' && '#b8707c' });
    B.to(P, 0, 60); const d = '#7a3f74';   /* farms on the far rim: poplars, sheds, a windmill */
    for (const [x, k] of [[20, 0], [150, 1], [282, 0], [420, 2], [560, 1], [650, 0]]) { const y = Math.round(104 + Math.sin(x / w * PI * 4) * 6 + Math.sin(x / w * PI * 14 + 1) * 3); if (k === 0) for (let q = 0; q < 5; q++) P.oval(d, x + q * 5, y - 5, 2, 5 + q % 3); else if (k === 1) { P.R(d, x, y - 7, 13, 9); P.poly(d, [x - 1, y - 6, x + 6, y - 12, x + 14, y - 6]); P.R('#ffd98a', x + 4, y - 4, 2, 2); P.R(d, x + 17, y - 18, 1, 20); P.star(d, x + 17, y - 18, 3); } else { P.R(d, x, y - 24, 9, 26); P.R(d, x + 2, y - 28, 5, 5); P.R(d, x + 9, y - 10, 9, 12); } }
    mist(P, w, '#ffb48a', 0.5, 110, 192);
  }
  function valleyMid(P, w) {
    const B = sheet(w, 192, true), L = layersOf(VAL, 9, 4, 9, ['#a85a86', 0.2]), Lb = layersOf(VAL, 9, 4, 9, ['#b0608c', 0.36]);
    for (const [x, ww, h, k] of [[90, 260, 92, 'mesa'], [300, 180, 74, 'cone'], [520, 200, 88, 'cone'], [690, 230, 70, 'mesa'], [880, 190, 96, 'cone'], [980, 170, 66, 'dome']]) hill(B, { x: x, y: 194, w: ww, h: h, kind: k, L: Lb, seed: x + 3, cap: k === 'mesa' && '#b06c70' });
    hill(B, { x: 150, y: 194, w: 330, h: 84, kind: 'mesa', L: L, seed: 4, cap: '#c08a58', k: 18 });
    hill(B, { x: 440, y: 194, w: 300, h: 128, kind: 'dome', L: L, seed: 21, k: 11 });
    hill(B, { x: 770, y: 194, w: 250, h: 62, kind: 'mesa', L: L, seed: 33, cap: '#b87a5c', k: 14 });
    hill(B, { x: 905, y: 194, w: 150, h: 122, kind: 'cone', L: L, seed: 14 }); hill(B, { x: 978, y: 194, w: 130, h: 84, kind: 'cone', L: L, seed: 17 });
    for (const [x, h, ww] of [[602, 104, 30], [634, 78, 25], [660, 92, 27], [578, 62, 20]]) hoodoo(B, x, 194, h, ww, { L: L, seed: x, cap: '#7a4450' });
    B.to(P, 0, 0);
    /* the highway comes down in bends */
    const road = [[404, 78], [500, 86], [372, 106], [520, 124], [356, 146], [540, 168], [420, 194]]; for (let i = 0; i < road.length - 1; i++) { const [a, b] = road[i], [c, d] = road[i + 1], k = 3 + i; P.ln('#4a2c50', a, b + 1, c, d + 1, k + 2); P.ln('#6a5674', a, b, c, d, k); P.ln('#b894a0', a, b - k / 2, c, d - k / 2, 1); if (i > 1) for (let q = 0.06; q < 1; q += 0.12) P.R('#ffd27a', a + (c - a) * q, b + (d - b) * q, 3 + i / 2, 1); }
    const E = sheet(70, 84); elevator(E, 8, 82, '#a24a44', 64); E.done({ out: '#3a1f3c' }).to(P, 108, 30); const E2 = sheet(60, 60); elevator(E2, 6, 58, '#8a7a86', 42); E2.done({ out: '#3a1f3c' }).to(P, 176, 54);
    for (const [x, c] of [[62, '#7a4a62'], [84, '#a8603c']]) { P.R('#3a1f3c', x - 1, 99, 21, 12); P.R(c, x, 100, 19, 9); P.R(lit(c, 0.35), x, 100, 19, 1); for (let q = 3; q < 18; q += 4) P.R(lit(c, -0.25), x + q, 101, 1, 8); P.R('#3a1f3c', x + 3, 110, 3, 2); P.R('#3a1f3c', x + 13, 110, 3, 2); }
    const U = sheet(60, 40); pumpBody(U, 18, 39, '#5a4a7a'); U.done({ out: '#33203f' }).to(P, 742, 93);
    haze(P, w, '#8a4a92', 0.12, 0, 200); mist(P, w, '#5a2f6a', 0.34, 120, 192);
  }
  function valleyNear(P, w) {
    const D = '#3c2550', B = sheet(w, 70, true); for (let x = 0; x < w; x++) { const y = 46 + Math.round(Math.sin(x / w * PI * 6) * 3 + Math.sin(x / w * PI * 16) * 1.6); for (let q = y; q < 70; q++) B.px(q === y ? pk('#a8587a') : q < y + 3 ? pk('#6a3a68') : pk(D), x, q); }
    const r = rnd(8); for (let i = 0; i < 130; i++) tuft(B, r(w), 52 + r(12), 6 + r(9), i % 3 ? '#8a4a72' : '#d8826e', i); for (let i = 0; i < 16; i++) sage(B, r(w), 58, 16 + r(14), i % 2 ? '#5a4a78' : '#6e4a7a', i + 5); B.to(P, 0, 122);
    /* a fence of barbed wire, and the telephone line that goes with the road */
    for (let x = 8; x < w; x += 32) { P.R(OUT, x - 1, 152, 5, 32); P.R('#6a4262', x, 153, 3, 30); P.R('#d88a7a', x, 153, 1, 30); } for (const y of [158, 166, 174]) { P.R('#9a5a7a', 0, y, w, 1); for (let x = 3; x < w; x += 11) P.R('#c87a86', x, y - 1, 1, 3); }
    for (let x = 60; x < w; x += 180) { P.R(OUT, x - 2, 46, 7, 140); P.R('#523056', x - 1, 47, 5, 138); P.R('#c8707c', x - 1, 47, 1, 138); for (const y of [54, 66]) { P.R(OUT, x - 15, y - 1, 33, 5); P.R('#6a4062', x - 14, y, 31, 3); P.R('#d08080', x - 14, y, 31, 1); for (const q of [-13, -4, 5, 13]) P.R('#f0c0a0', x + q, y - 4, 2, 4); } for (const [y, q] of [[50, -13], [50, 13], [62, -13], [62, 13]]) P.hang('rgba(58,32,66,.85)', x + q, y, x + 180 + q, y, 12, 0); }
    for (const x of [330, 352, 700]) { P.disc(OUT, x, 172, 13); P.disc('#a8604e', x, 172, 12); P.disc('#d08a5a', x - 2, 170, 9); for (const q of [8, 5, 2]) { P.disc('#a8604e', x - 1, 171, q); P.disc('#c87f56', x - 1, 171, q - 1); } }
    S.sign(P, 518, 184, 'GAS 40', '#3f5a8a', { post: 20 }); haze(P, w, '#4a2a62', 0.26, 40, 200);
  }
  /* under the prairie: a dinosaur that would love to drive, and the gophers' town */
  const LAMP = '#ffb45c';
  function strataUnder(P, w, h, pal, seed, dark) {
    const B = sheet(w, h, true), L = layersOf(pal.map((c) => lit(c, dark == null ? -0.3 : dark)), seed, 9, 22); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = vn(x / 6, y / 5, seed), q = n > 0.82 ? 3 : n < 0.2 ? 1 : 2; B.d[y * w + x] = L(y + Math.round(Math.sin(x / w * PI * 4) * 4 + Math.sin(x / w * PI * 14) * 2))[q]; }
    const r = rnd(seed + 2); for (let i = 0; i < w * h / 2600; i++) { const x = r(w), y = r(h), k = 2 + r(5); B.oval(tone(B.get(Math.round(x), Math.round(y)) || pk('#444444'), -0.4), x, y + 1, k + 1, k * 0.7 + 1); B.oval(tone(B.get(Math.round(x + k + 3), Math.round(y)) || pk('#666666'), 0.14), x, y, k, k * 0.7); } B.to(P, 0, 0);
  }
  /* a lit room in the ground */
  function den(P, x, y, w, h, c, f) { P.glow(LAMP, x + w / 2, y + h / 2, w * 0.95, 0.5); P.round(OUT, x - 2, y - 2, w + 4, h + 4); P.R(OUT, x, y - 3, w, 2); P.round(lit(c, -0.2), x - 1, y - 1, w + 2, h + 2); P.fadeV(x + 1, y + 1, w - 2, h - 5, [lit(c, 0.1), lit(c, 0.34)], 4); P.R(lit(c, -0.35), x, y + h - 4, w, 4); P.R(lit(c, 0.3), x, y + h - 4, w, 1); P.R(OUT, x + (w >> 1), y, 1, 6); P.R('#fff0b8', x + (w >> 1) - 2, y + 6, 5, 4); f(x, y + h - 4, w); }
  /* a gopher at home; hat: colour of a cap */
  function gopher(P, x, y, c, hat) { P.oval(OUT, x, y - 7, 6, 8); P.oval(c, x, y - 7, 5, 7); P.oval(lit(c, 0.35), x, y - 5, 3, 4); P.disc(OUT, x, y - 14, 5); P.disc(c, x, y - 14, 4); P.R(OUT, x - 2, y - 15, 1, 2); P.R(OUT, x + 2, y - 15, 1, 2); P.R('#ff9aa8', x, y - 13, 1, 1); P.R('#ffffff', x - 1, y - 12, 3, 2); P.R(c, x - 5, y - 18, 2, 3); P.R(c, x + 4, y - 18, 2, 3); if (hat) { P.R(hat, x - 4, y - 19, 9, 3); P.R(lit(hat, -0.3), x - 5, y - 17, 12, 1); } }
  function under1(P, w, h) {
    strataUnder(P, w, h, VAL, 9);
    const T = sheet(170, 120); trexBones(T, 10, 6, 1, '#f0dcc0'); T.done({ out: '#3a1c34', lit: 0.2, dark: 0.3 }).to(P, 40, 118); P.disc(OUT, 171, 176, 11); P.disc('#7a3f5a', 171, 176, 10); P.disc('#4a2444', 171, 176, 7); P.R('#7a3f5a', 162, 175, 18, 2); P.R('#7a3f5a', 170, 176, 2, 9);   /* he would drive, if his arms could reach the wheel */
    P.ln('#2a1428', 324, 58, 362, 92, 7); P.ln('#2a1428', 380, 122, 320, 268, 7); P.ln('#2a1428', 286, 0, 286, 32, 7);
    den(P, 250, 34, 74, 40, '#a86a4a', (x, y) => { gopher(P, x + 14, y, '#c89a68', '#3f7ac0'); P.R(OUT, x + 28, y - 13, 32, 10); P.R('#d8465a', x + 29, y - 12, 30, 8); P.R('#bfe4f8', x + 43, y - 17, 9, 5); P.disc(OUT, x + 35, y - 3, 3); P.disc(OUT, x + 53, y - 3, 3); });
    den(P, 356, 84, 64, 38, '#8a5a58', (x, y) => { gopher(P, x + 46, y, '#b88858'); P.R('#5c3424', x + 8, y - 8, 20, 2); P.R('#5c3424', x + 10, y - 6, 2, 6); P.R('#5c3424', x + 24, y - 6, 2, 6); P.R('#ffd35c', x + 12, y - 12, 9, 4); });
    den(P, 262, 268, 84, 44, '#9a6248', (x, y) => { gopher(P, x + 16, y, '#d0a070'); gopher(P, x + 34, y, '#c08a58', '#d8465a'); P.R(OUT, x + 48, y - 24, 26, 18); P.R('#8ad0f0', x + 50, y - 22, 22, 14); P.disc('#ffd35c', x + 66, y - 18, 3); P.poly('#7cba6a', [x + 50, y - 8, x + 58, y - 15, x + 66, y - 8]); P.R('#5c3424', x + 60, y - 6, 2, 6); });
    for (const [x, y, k] of [[440, 210, 14], [30, 60, 10], [210, 330, 12], [450, 370, 9]]) ammonite(P, x, y, k, '#e0b890');
  }
  const LV = {};
  const road1 = rock({ bury: [[17, 7, 27, 12]], pal: ['#8a4a46', '#a8604c', '#74404a', '#c08a68', '#96584e'], seed: 7, min: 5, max: 12, cap: '#5a4c68', bone: ['#e8d0b0', '#d8b890'], brick: '#c0644a', shelf: '#a86a48', legs: '#d8b060', top: (P, tx, ty, i) => {   /* the highway itself: asphalt, a pale edge, yellow dashes */
      const h = i.h; P.R('#2c2036', 0, 6, 16, 2); P.R('#d8a878', 0, 7, 16, 1); P.R('#4e4260', 0, 0, 16, 6); P.R('#6a5c7e', 0, 1, 16, 2); P.R('#ffe0b0', 0, 0, 16, 1); P.R('#3e3450', 0, 5, 16, 1); P.R('#7a6c8e', h % 12, 2, 2, 1); if (tx % 4 < 2) P.R('#f0bc4c', tx % 4 ? 0 : 3, 3, 13, 1);
    } });
  LV['6-1'] = {
    ground: '#6e3c4e', top: '#574a66', brick: '#b8604a', sky: dawnSky, air: ['dust', '#ffd9a0', '#ffb0a0', '#ffe9c8'], foot: '#3c2550',
    layers: [{ p: 0.03, w: 760, y: -220, h: 330, paint: dawnClouds }, { p: 0.09, w: 760, y: 60, h: 132, paint: valleyFar }, { p: 0.24, w: 1040, y: 0, h: 192, paint: valleyMid, live(P, x, t, W) {
      if (x + 760 > -40 && x + 730 < W + 40) pumpHead(P, x + 760, 132, t, '#6a5a8c');
      /* the family's truck comes down the bends */
      const f = (t % 1500) / 1500, r = [[404, 78], [500, 86], [372, 106], [520, 124], [356, 146], [540, 168]], k = Math.min(4, Math.floor(f * 5)), q = f * 5 - k, a = x + r[k][0] + (r[k + 1][0] - r[k][0]) * q, b = r[k][1] + (r[k + 1][1] - r[k][1]) * q, d = k % 2 ? -1 : 1; if (a > -20 && a < W + 20) { P.R(OUT, a - 5, b - 6, 11, 6); P.R('#d8465a', a - 4, b - 5, 9, 4); P.R('#ffe9a8', a + d * 5, b - 3, 2, 2); P.g.globalAlpha = 0.35; P.R('#ffe9a8', a + (d > 0 ? 7 : -15), b - 3, 9, 2); P.g.globalAlpha = 1; }
    } }, { p: 0.5, w: 900, y: 40, h: 152, paint: valleyNear }],
    tile: road1,
    caps: ['#5e5072', '#ffe0b0', '#2c2036', 6], under: { w: 512, paint: under1 },
    dress: washout([[39, 40, 8], [60, 62, 10], [96, 98, 11], [119, 122, 12], [152, 155, 12], [166, 168, 11], [173, 176, 11], [180, 182, 12], [207, 211, 12], [229, 233, 12], [249, 253, 12], [257, 260, 12]], ['#8a4a46', '#a8604c', '#74404a', '#c08a68'], 3).concat([
      buried(road1, [17, 7, 27, 12], (P) => { const B = sheet(170, 96); trexBones(B, 6, 6, 0.76, '#efd9b4', { open: 9 }); B.done({ out: '#4a2432', lit: 0.2 }).to(P, 6, 2); }),
      { at: [68, 7, 69, 9], m: [16, 0, 16, 0], paint(P, w, h) {   /* the big green sign */
        for (const x of [2, 26]) { P.R(OUT, x - 1, 24, 6, 24); P.R('#8a8098', x, 24, 4, 24); P.R('#d8d0e0', x, 24, 1, 24); } P.R(OUT, 0, 0, 32, 27); P.R(OUT, -15, 3, 62, 24); P.R('#ffffff', -14, 4, 60, 22); P.R('#2f8a5a', -13, 5, 58, 20); P.R('#ffffff', 0, 0, 32, 5); P.R('#2f8a5a', 1, 2, 30, 4); P.text('BADLANDS', -10, 8, '#ffffff'); P.text('DOWN', -10, 16, '#d8f4e0'); P.poly('#ffffff', [28, 16, 38, 16, 33, 23]); P.R('#ffffff', 32, 9, 2, 8);
      } },
      { at: [285, 9, 287, 11], m: [22, 92, 20, 0], paint(P, w, h) {   /* the welcome sign: its base, and the dinosaur who waves */
        const B = sheet(96, 96); B.arc('#4f9a5a', [[4, 86, 1.5], [18, 74, 4], [34, 64, 10], [48, 54, 11], [58, 38, 8], [62, 26, 6]]); B.limb('#4f9a5a', 38, 66, 8, 36, 90, 5); B.limb('#458a50', 50, 62, 7, 52, 90, 5); B.poly('#4f9a5a', [44, 4, 70, 3, 88, 12, 88, 20, 66, 24, 58, 32, 46, 28]); B.poly('#3f8048', [62, 24, 86, 24, 80, 30, 62, 32]); B.limb('#4f9a5a', 58, 46, 2.5, 72, 40, 2); B.limb('#4f9a5a', 72, 40, 2, 76, 30, 2.4); for (let q = 64; q < 86; q += 4) B.poly('#ffffff', [q, 20, q + 3, 20, q + 1, 24]); B.R('#ffffff', 60, 8, 6, 6); B.R('#1b1220', 63, 10, 3, 3); for (const [x, y] of [[30, 60], [40, 52], [50, 44], [52, 34], [48, 14]]) B.disc('#3a7a48', x, y, 2.4); B.arc('#f0d890', [[56, 34, 2], [54, 50, 4], [44, 66, 4]]); B.done({}).to(P, -22, -92);
        P.R(OUT, 0, 0, 48, 5); P.R('#b8784a', 0, 0, 48, 4); P.R('#ffdca0', 0, 0, 48, 1); P.R(OUT, -20, 5, 88, 25); P.R('#e8c890', -19, 6, 86, 23); P.R('#c04a4a', -17, 8, 82, 19); P.text('WELCOME TO', 4, 9, '#ffe6b0'); P.big('DINO LAND', -3, 17, '#ffffff'); for (const x of [2, 40]) { P.R(OUT, x, 30, 7, 18); P.R('#8a5a3a', x + 1, 30, 5, 18); P.R('#c88a58', x + 1, 30, 1, 18); } P.R('#6a4a5a', 9, 30, 31, 18); P.R('#8a6a72', 9, 30, 31, 1); S.flowers(P, 10, 48, 30, ['#ffd35c', '#ff8ab0', '#ffffff'], 4);
      } }
    ])
  };

  /* ======================= 6-2 THE WORLD'S LARGEST DINOSAUR: Main Street on a summer morning ======================= */
  /* living beasts, as painted statues: c: the paint, d: its pattern */
  function rex(B, ox, oy, s, c, d, belly) {   /* 92 x 84 at s 1, looks right */
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, R = (r) => r * s, k = tone(pk(c), -0.16);
    B.arc(k, [[X(44), Y(52), R(8)], [X(50), Y(64), R(5)], [X(44), Y(74), R(3)], [X(48), Y(81), R(3)]]); B.R(k, X(44), Y(80), R(12), R(4));
    B.arc(c, [[X(0), Y(56), R(1.2)], [X(14), Y(52), R(4)], [X(30), Y(46), R(10)], [X(44), Y(38), R(13)], [X(56), Y(27), R(9)], [X(62), Y(17), R(7)]]);
    B.poly(c, [X(54), Y(4), X(64), Y(0), X(80), Y(3), X(92), Y(10), X(92), Y(17), X(74), Y(20), X(64), Y(26), X(54), Y(22)]); B.poly(k, [X(66), Y(21), X(88), Y(20), X(84), Y(26), X(68), Y(28)]); for (let q = 70; q < 90; q += 4) B.poly('#ffffff', [X(q), Y(17), X(q + 3), Y(17), X(q + 1.5), Y(21)]);
    if (belly) B.arc(belly, [[X(63), Y(30), R(3)], [X(56), Y(42), R(5)], [X(44), Y(49), R(5)]]); if (d) for (const [x, y, r] of [[14, 50, 2], [24, 44, 3], [34, 36, 3], [44, 30, 3], [40, 44, 3], [52, 20, 2], [60, 6, 2.4], [30, 52, 2]]) B.disc(d, X(x), Y(y), R(r));
    B.arc(c, [[X(34), Y(52), R(10)], [X(40), Y(64), R(6)], [X(33), Y(74), R(3.4)], [X(36), Y(81), R(3)]]); B.R(c, X(32), Y(80), R(14), R(4)); B.arc(c, [[X(60), Y(36), R(2.4)], [X(68), Y(42), R(2)], [X(73), Y(38), R(1.4)]]);
    B.R('#ffffff', X(69), Y(5), R(5), R(5)); B.R('#1b1220', X(71), Y(6), Math.max(1, R(2.4)), Math.max(1, R(3)));
  }
  function trike(B, ox, oy, s, c, d, horn) {   /* 100 x 56 */
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, R = (r) => r * s, k = tone(pk(c), -0.2);
    for (const x of [32, 60]) B.R(k, X(x), Y(36), R(9), R(20)); B.arc(c, [[X(0), Y(38), R(1.4)], [X(12), Y(30), R(5)], [X(30), Y(24), R(14)], [X(48), Y(23), R(15)], [X(62), Y(26), R(13)]]); for (const x of [22, 52]) { B.R(c, X(x), Y(34), R(11), R(22)); B.R(horn || '#f4e8d0', X(x + 1), Y(53), R(9), R(2)); }
    B.poly(d || k, [X(58), Y(8), X(66), Y(0), X(76), Y(2), X(82), Y(14), X(80), Y(30), X(68), Y(36), X(60), Y(26)]); for (const [x, y] of [[62, 6], [70, 3], [77, 8], [62, 16], [66, 27]]) B.disc(tone(pk(d || c), 0.4), X(x), Y(y), R(1.8)); B.poly(c, [X(70), Y(14), X(82), Y(12), X(94), Y(22), X(98), Y(31), X(92), Y(36), X(78), Y(36), X(70), Y(28)]);
    B.poly(horn || '#f4e8d0', [X(76), Y(15), X(82), Y(14), X(98), Y(0), X(80), Y(10)]); B.poly(horn || '#f4e8d0', [X(91), Y(22), X(95), Y(25), X(98), Y(16)]); B.R('#1b1220', X(83), Y(20), Math.max(1, R(3)), Math.max(1, R(3))); if (d) for (const [x, y, r] of [[18, 28, 2.4], [28, 18, 3], [40, 14, 3], [50, 22, 3.4], [38, 28, 3]]) B.disc(d, X(x), Y(y), R(r));
  }
  function stego(B, ox, oy, s, c, d) {   /* 104 x 60 */
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, R = (r) => r * s, k = tone(pk(c), -0.2); for (const x of [38, 66]) B.R(k, X(x), Y(40), R(8), R(20)); for (const [x, y, q] of [[18, 28, 5], [28, 20, 7], [39, 12, 9], [51, 9, 9], [63, 13, 8], [73, 21, 6], [81, 29, 4]]) B.poly(d, [X(x - q), Y(y + q), X(x), Y(y - q), X(x + q), Y(y + q)]);
    B.arc(c, [[X(4), Y(36), R(1.6)], [X(18), Y(38), R(4)], [X(36), Y(32), R(12)], [X(54), Y(28), R(14)], [X(70), Y(36), R(9)], [X(84), Y(42), R(5)], [X(96), Y(44), R(4.6)]]); B.poly('#f4e8d0', [X(6), Y(34), X(9), Y(35), X(2), Y(24)]); B.poly('#f4e8d0', [X(12), Y(34), X(15), Y(35), X(11), Y(24)]); for (const x of [30, 58]) B.R(c, X(x), Y(38), R(10), R(22)); B.R('#1b1220', X(96), Y(42), Math.max(1, R(2)), Math.max(1, R(2)));
  }
  function bronto(B, ox, oy, s, c, d) {   /* 120 x 96 */
    const X = (x) => ox + x * s, Y = (y) => oy + y * s, R = (r) => r * s, k = tone(pk(c), -0.2); for (const x of [44, 72]) B.R(k, X(x), Y(72), R(9), R(24)); B.arc(c, [[X(0), Y(80), R(1.2)], [X(18), Y(68), R(4)], [X(38), Y(60), R(12)], [X(56), Y(58), R(15)], [X(74), Y(58), R(12)], [X(88), Y(42), R(6)], [X(96), Y(22), R(4.4)], [X(102), Y(8), R(4)]]); for (const x of [34, 64]) B.R(c, X(x), Y(68), R(11), R(28)); B.oval(c, X(108), Y(7), R(8), R(5)); B.R('#1b1220', X(109), Y(4), Math.max(1, R(2)), Math.max(1, R(2))); if (d) for (const [x, y, r] of [[30, 60, 3], [42, 52, 3], [54, 50, 4], [66, 58, 3], [52, 64, 3], [86, 40, 2.4], [94, 24, 2], [76, 52, 2.4]]) B.disc(d, X(x), Y(y), R(r));
  }
  const STATUE = (P, f, w, h, x, y, a) => { P.R(OUT, x + a[0] - 1, y - 8, a[1] + 2, 9); P.R('#c8bcc4', x + a[0], y - 7, a[1], 7); P.R('#f0e6e4', x + a[0], y - 7, a[1], 1); P.R('#8a7f92', x + a[0], y - 1, a[1], 1); P.R('#e0b04a', x + a[0] + a[1] / 2 - 5, y - 5, 10, 3); const B = sheet(w + 4, h + 4); f(B); B.done({}).to(P, x - 2, y - 8 - h - 1); };
  /* a shop of the main street. o: { sign, c2: awning, goods, front: shape of its false front, up: windows upstairs } */
  function shop(P, x, y, w, h, c, o) {
    const t = y - h, D = lit(c, -0.3), tr = o.trim || '#f4ecdc'; P.R(OUT, x - 1, t, w + 2, h); P.R(c, x, t, w, h); if (o.brick) for (let q = t + 2, n = 0; q < y; q += 4, n++) for (let k = (n % 2) * 4; k < w - 2; k += 8) P.R(lit(c, (k * 7 + q) % 5 ? -0.1 : 0.12), x + k + 1, q, 6, 2); else for (let q = t + 3; q < y; q += 4) { P.R(lit(c, -0.14), x, q, w, 1); }
    P.R(lit(c, 0.24), x, t, 2, h); P.R(lit(c, -0.22), x + w - 3, t, 3, h);
    const fh = o.front === 2 ? 14 : 8; if (o.front === 1) { P.poly(OUT, [x - 3, t + 1, x + w * 0.3, t - 7, x + w * 0.5, t - 13, x + w * 0.7, t - 7, x + w + 3, t + 1]); P.poly(c, [x - 1, t, x + w * 0.3, t - 6, x + w * 0.5, t - 11, x + w * 0.7, t - 6, x + w + 1, t]); } else if (o.front === 2) { P.R(OUT, x + w * 0.2 - 1, t - fh - 1, w * 0.6 + 2, fh + 2); P.R(c, x + w * 0.2, t - fh, w * 0.6, fh + 1); P.R(tr, x + w * 0.2 - 2, t - fh - 1, w * 0.6 + 4, 2); }
    P.R(OUT, x - 4, t - 3, w + 8, 6); P.R(tr, x - 3, t - 2, w + 6, 4); P.R(lit(tr, 0.4), x - 3, t - 2, w + 6, 1); P.R(lit(tr, -0.24), x - 3, t + 1, w + 6, 1); for (let q = 0; q < w; q += 6) P.R(lit(tr, -0.3), x + q, t + 2, 3, 2);
    if (o.up) for (let q = 0; q < o.up; q++) S.pane(P, x + Math.round((q + 0.5) * w / o.up) - 6, t + 9, 11, 13, { frame: tr, curtain: q % 2 ? '#f0d0c0' : '#c8dcec', box: o.box && q % 2 === 0 ? ['#ff7a8a', '#ffd35c'] : null });
    /* the sign, the awning, the window with its goods, the door */
    const gy = y - 34, sw = o.sign.length * 6 + 8; P.R(OUT, x + w / 2 - sw / 2 - 1, gy - 15, sw + 2, 12); P.R(o.sc || D, x + w / 2 - sw / 2, gy - 14, sw, 10); P.R('#ffe0a0', x + w / 2 - sw / 2, gy - 14, sw, 1); P.big(o.sign, x + w / 2 - sw / 2 + 4, gy - 13 + 1, '#fff4dc');
    P.R(OUT, x + 3, gy + 6, w - 25, 24); P.fadeV(x + 5, gy + 8, w - 29, 20, ['#ffe9b8', '#c8e6ea'], 5); P.poly('rgba(255,255,255,.45)', [x + 8, gy + 28, x + 18, gy + 8, x + 24, gy + 8, x + 14, gy + 28]); if (o.goods) P.clip(x + 5, gy + 8, w - 29, 20, () => o.goods(x + 5, gy + 28, w - 29)); P.R(tr, x + 2, gy + 28, w - 23, 3); P.R(lit(tr, -0.3), x + 2, gy + 30, w - 23, 1); P.R(lit(c, -0.3), x + 4, gy + 31, w - 27, 3);
    P.R(OUT, x + w - 19, gy + 6, 15, 28); P.R(o.door || '#c8465a', x + w - 18, gy + 7, 13, 27); P.R('#a8dcf4', x + w - 16, gy + 10, 9, 12); P.R('#e8f8ff', x + w - 16, gy + 10, 3, 12); P.R('#ffd98a', x + w - 8, gy + 24, 2, 2);
    const A = o.c2 || '#d8465a'; P.poly(OUT, [x + 1, gy - 3, x + w - 1, gy - 3, x + w + 4, gy + 9, x - 4, gy + 9]); for (let q = 0, n = Math.round(w / 8); q < n; q++) { const a = q / n, b = (q + 1) / n; P.poly(q % 2 ? '#fff6e8' : A, [x + 2 + a * (w - 4), gy - 2, x + 2 + b * (w - 4), gy - 2, x - 3 + b * (w + 6), gy + 6, x - 3 + a * (w + 6), gy + 6]); P.R(q % 2 ? '#e0d2cc' : lit(A, -0.24), x - 3 + a * (w + 6), gy + 6, w / n + 1, 2); }
  }
  const GOODS = {
    dinos: (P) => (x, y, w) => { for (let q = 0; q * 13 < w; q++) { const c = ['#58b070', '#e0a03c', '#8a68c8', '#d86a7a'][q % 4], a = x + q * 13 + 1; P.oval(c, a + 5, y - 4, 4, 4); P.R(c, a + 8, y - 10, 3, 7); P.R(c, a + 8, y - 11, 5, 3); P.R('#1b1220', a + 11, y - 10, 1, 1); } },
    cakes: (P) => (x, y, w) => { for (let q = 0; q * 14 < w; q++) { const a = x + q * 14 + 1; P.R('#ffffff', a, y - 2, 11, 2); P.R(['#ffb0c8', '#f4dca0', '#a8dcb0'][q % 3], a + 1, y - 8, 9, 6); P.R('#ffffff', a + 1, y - 9, 9, 2); P.R('#d8465a', a + 5, y - 11, 2, 2); } },
    cones: (P) => (x, y, w) => { for (let q = 0; q * 11 < w; q++) { const a = x + q * 11 + 5; P.poly('#d8965a', [a - 3, y - 9, a + 4, y - 9, a, y - 1]); P.disc(['#ffb0c8', '#fff0d0', '#a8dcb0', '#c8a0e8'][q % 4], a, y - 11, 4); P.R('#ffffff', a - 2, y - 13, 2, 1); } },
    books: (P) => (x, y, w) => { for (let q = 0; q < w; q += 4) P.R(['#c8465a', '#3f6fc0', '#e0a03c', '#4a9a6a', '#8a58b8'][(q * 7) % 5], x + q, y - 8 - (q * 3) % 5, 3, 13); P.R('#8a5a3a', x, y - 1, w, 2); }
  };
  function townSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#1d62b8'], [0.5, '#2f86d4'], [0.75, '#5fb4ea'], [0.93, '#b4e4f6'], [1, '#e8f6ec']], 44); P.glow('#fff4c8', w * 0.16, 44, 130, 0.7); S.sun(P, Math.round(w * 0.16), 44, 12, '#fff0a8'); }
  function townClouds(P, w) { for (const [x, y, s, n] of [[90, 74, 40, 1], [300, 46, 52, 2], [480, 88, 30, 3], [640, 60, 46, 4], [200, -20, 40, 5], [560, -50, 56, 6], [60, -110, 48, 7], [380, -130, 60, 8], [700, -90, 40, 9]]) S.cloud(P, x, y, s, ['#a8cde6', '#e8f4fb', '#ffffff'], n); }
  function townFar(P, w) {
    const pal = ['#d8a890', '#e8c8a8', '#c08a80', '#f0dcc0', '#b89a98'], B = sheet(w, 122, true), L = layersOf(pal, 5, 3, 7, ['#b4dcec', 0.55]), L2 = layersOf(pal, 5, 3, 8, ['#a8d4e8', 0.38]);
    cliff(B, (x) => 46 + Math.sin(x / w * PI * 4 + 1) * 8 + Math.sin(x / w * PI * 12) * 4, { L: L, y1: 122, step: 24, seed: 11, cap: '#c8dca8' }); for (const [x, ww, h, k] of [[60, 130, 60, 'mesa'], [190, 110, 44, 'cone'], [300, 150, 66, 'mesa'], [440, 120, 52, 'dome'], [580, 160, 62, 'mesa'], [690, 100, 48, 'cone']]) hill(B, { x: x, y: 122, w: ww, h: h, kind: k, L: L2, seed: x, cap: k === 'mesa' && '#c8b48a' }); B.to(P, 0, 72);
    S.ridge(P, w, 160, [[4, 3, 0], [2, 8, 1]], '#8cc08a', 194, { rim: '#b8dc9c' }); for (let i = 0; i < 24; i++) S.tree(P, i * w / 24 + (i * 13) % 11, 166, 18 + (i * 7) % 12, ['#7ab890', '#8cc088', '#6aaa8c'][i % 3], { out: '#5a9a88', trunk: '#7a8278', seed: i });
  }
  function mainStreet(P, w) {
    P.R('#b8ccb0', 0, 172, w, 22); for (const [x, h, c, n] of [[10, 78, '#5aa858', 3], [404, 84, '#4f9e58', 5], [700, 76, '#62ae58', 7], [1066, 70, '#5aa858', 9]]) S.tree(P, x, 176, h, c, { seed: n });
    /* the water tower wears a footprint */
    for (const q of [-13, 12]) P.ln('#5a6a86', 566 + q * 0.7, 70, 566 + q * 1.4, 170, 3); P.ln('#5a6a86', 566, 70, 566, 170, 3); for (const y of [100, 134]) P.R('#5a6a86', 552, y, 30, 2); P.poly(OUT, [538, 40, 566, 20, 594, 40]); P.poly('#d8705a', [541, 39, 566, 22, 591, 39]); P.R(OUT, 540, 39, 52, 35); P.R('#e8ecf0', 541, 40, 50, 33); P.R('#ffffff', 543, 40, 6, 33); P.R('#b4c0d0', 580, 40, 11, 33); for (const [x, y, a, b] of [[566, 62, 7, 6], [556, 52, 3, 5], [566, 49, 3, 6], [576, 52, 3, 5]]) P.oval('#4a9a6a', x, y, a, b); P.R('#8a9ab0', 539, 72, 54, 3);
    shop(P, 40, 178, 86, 76, '#d8785c', { sign: 'CAFE', brick: true, c2: '#3f8ad0', goods: GOODS.cakes(P), front: 1, up: 3, door: '#3f6f9a', box: true });
    shop(P, 132, 178, 78, 62, '#f0cc7a', { sign: 'DINO TOYS', c2: '#58a868', goods: GOODS.dinos(P), front: 2, door: '#58a868', sc: '#4a7a5a' });
    shop(P, 288, 178, 92, 82, '#86b4d4', { sign: 'BONES & CO', c2: '#e08a3c', goods: GOODS.books(P), front: 1, up: 3, door: '#e8b04a', sc: '#3f5a80' });
    shop(P, 440, 178, 80, 64, '#e8a0a8', { sign: 'ICE CREAM', c2: '#e86a8a', goods: GOODS.cones(P), front: 2, door: '#ffffff', sc: '#a84a6a' });
    shop(P, 616, 178, 74, 80, '#a8c890', { sign: 'HOTEL', c2: '#a868b8', goods: GOODS.cakes(P), front: 2, up: 2, door: '#7a4a8a', sc: '#5a7a4a', box: true });
    shop(P, 868, 178, 88, 70, '#c88a6a', { sign: 'FOSSILS', brick: true, c2: '#d8465a', goods: GOODS.dinos(P), front: 1, up: 3, door: '#4a6a8a', sc: '#6a3a3a' });
    shop(P, 962, 178, 80, 60, '#f0e4c8', { sign: 'BAKERY', c2: '#e0a03c', goods: GOODS.cakes(P), front: 2, door: '#58a868', sc: '#8a5a3a' });
    /* a painted dinosaur on every corner */
    STATUE(P, (B) => trike(B, 2, 2, 0.72, '#f08ab0', '#ffd35c'), 74, 42, 214, 180, [10, 56]); STATUE(P, (B) => bronto(B, 2, 2, 0.8, '#4ab4c8', '#f4f0e0'), 96, 78, 752, 180, [18, 60]); STATUE(P, (B) => stego(B, 2, 2, 0.6, '#9a78d0', '#ffb04a'), 64, 38, 526, 182, [10, 46]);
    S.car(P, 400, 184, '#e8b03c', { w: 54 }); S.car(P, 694, 184, '#d8465a', { w: 56 }); for (const x of [30, 208, 384, 606, 852]) { S.lamp(P, x, 182, 52, false, '#4a5a78'); P.disc('#4a9a4a', x - 8, 142, 5); P.disc('#4a9a4a', x + 8, 142, 5); for (const [a, b] of [[-10, 141], [-7, 144], [-9, 145], [7, 141], [10, 143], [6, 145]]) P.R(['#ff7a9a', '#ffd35c', '#ffffff'][(x + a + 20) % 3], x + a, b, 2, 2); }
    S.bunting(P, 208, 128, 384, 128, 12, ['#d8465a', '#e0a03c', '#4a9a6a', '#3f8ad0']); haze(P, w, '#c4e8f4', 0.24, -20, 200);
  }
  function townNear(P, w) {
    P.R('#7aa86a', 0, 180, w, 14); P.R('#a0cc84', 0, 180, w, 1); for (const [x, b, c] of [[60, 44, '#ff8ab0'], [180, 36, null], [330, 52, '#ffd35c'], [520, 40, '#ffffff'], [690, 48, null], [820, 42, '#ff9a5a']]) S.bush(P, x, 190, b, '#4f9a50', { bloom: c });
    const bench = (x) => { P.R(OUT, x - 1, 167, 44, 5); P.R('#b87a4a', x, 168, 42, 3); P.R(OUT, x - 1, 174, 44, 5); P.R('#c88a54', x, 175, 42, 3); P.R('#f0c08a', x, 175, 42, 1); for (const q of [4, 34]) { P.R(OUT, x + q, 166, 4, 24); P.R('#4a5a78', x + q + 1, 167, 2, 22); } }; bench(110); bench(590);
    P.R(OUT, 251, 170, 12, 20); P.R(OUT, 248, 175, 18, 5); P.R('#e04a4a', 252, 171, 10, 18); P.R('#ff8a7a', 252, 171, 2, 18); P.R('#c03a40', 249, 176, 16, 3); P.R('#ffd98a', 255, 168, 4, 2);
    { const B = sheet(80, 74); rex(B, 2, 2, 0.8, '#4a9a50', '#66b862'); B.done({ out: '#1f4a34' }).to(P, 400, 118); P.R(OUT, 412, 186, 50, 6); P.R('#c8784a', 413, 187, 48, 5); }   /* a hedge cut like a tyrant */
    for (const x of [30, 470, 760]) { P.R(OUT, x - 9, 178, 24, 13); P.R('#c8bcc4', x - 8, 179, 22, 12); P.R('#f0e6e4', x - 8, 179, 22, 1); S.flowers(P, x - 6, 180, 19, ['#ff7a9a', '#ffd35c', '#ffffff', '#c890f0'], x); }
    S.grass(P, 0, 192, w, '#6ab84e', 5); haze(P, w, '#5a9ab0', 0.16, 60, 200);
  }
  /* ---- the biggest one: 57 blocks long, painted over the blocks he climbs ---- */
  const RX = 2816, RT = -24; let rexPic = null;
  function bigRex() {
    if (rexPic) return rexPic; const B = sheet(960, 264), X = (x) => x - RX, Y = (y) => y - RT, C = '#5a9e4c', D = '#3f7a42', Q = '#79b85a', C3 = pk('#e8d49a');
    /* the whole body under the line he walks on */
    B.poly(C, [X(2848), Y(192), X(2912), Y(160), X(3056), Y(160), X(3120), Y(128), X(3344), Y(128), X(3376), Y(96), X(3616), Y(96), X(3712), Y(192), X(3712), Y(198), X(2848), Y(198)]);
    /* skin: rows of scales, darker below */
    B.each((v, x, y) => { const a = (x + ((y >> 2) & 1) * 3) % 6, k = vn(x * 0.05, y * 0.07, 3); let c = y & 3 ? v : a < 4 ? pk('#4c8c46') : v; if (k > 0.66) c = pmix(c, pk(Q), 0.5); else if (k < 0.3) c = pmix(c, pk(D), 0.45); return tone(c, y > 170 ? -(y - 170) / 160 : 0); });
    for (const [x, y, l] of [[2930, 160, 14], [2962, 160, 16], [2996, 160, 18], [3030, 160, 20], [3068, 154, 22], [3104, 136, 26], [3140, 128, 30], [3176, 128, 32], [3296, 128, 30], [3330, 128, 26]]) B.poly(D, [X(x - 9), Y(y), X(x + 9), Y(y), X(x + 5), Y(y + l * 0.7), X(x + 1), Y(y + l + 6), X(x - 4), Y(y + l * 0.7)]);
    /* throat, chest and belly in plates of cream */
    B.poly(C3, [X(3466), Y(128), X(3600), Y(112), X(3632), Y(112), X(3700), Y(180), X(3712), Y(198), X(3500), Y(198), X(3462), Y(160)]); for (let y = 118; y < 198; y += 9) for (let x = 3440; x < 3716; x++) { const yy = Math.round(y + Math.sin((x - 3440) / 60) * 4), q = B.get(X(x), Y(yy)); if (q === C3) { B.px(pk('#b89a68'), X(x), Y(yy)); B.px(pk('#fff0c4'), X(x), Y(yy) + 1); } }
    /* the great back leg and its foot, the little arm that cannot reach the button */
    const leg = sheet(180, 140); leg.arc(C, [[70, 44, 44], [84, 74, 28], [70, 98, 15], [78, 112, 13]]); leg.poly(C, [62, 104, 108, 104, 134, 122, 132, 130, 58, 130]); for (const x of [96, 112, 127]) leg.poly('#f4ecd0', [x, 120, x + 9, 126, x + 7, 131, x - 3, 131]); leg.each((v, x, y) => (v === pk('#f4ecd0') ? v : vn(x * 0.06, y * 0.08, 8) > 0.62 ? pmix(v, pk(Q), 0.55) : (y & 3) === 0 && (x + ((y >> 2) & 1) * 3) % 6 < 4 ? pk('#4c8c46') : v)); for (const [x, y] of [[40, 26], [56, 40], [84, 30], [70, 62], [96, 56]]) leg.oval(D, x, y, 9, 4); leg.done({ wide: 5, lit: 0.3, dark: 0.4, out: '#1f3a2c' }); for (let y = 0; y < 140; y++) for (let x = 0; x < 180; x++) { const v = leg.d[y * 180 + x]; if (v) B.px(v, X(3052) + x, Y(66) + y); }
    const arm = sheet(70, 60); arm.arc(C, [[10, 8, 9], [26, 22, 7], [44, 20, 5]]); for (const [x, y] of [[50, 16], [50, 23]]) arm.poly('#f4ecd0', [x - 3, y - 2, x + 12, y + 2, x - 3, y + 4]); arm.done({ wide: 3, out: '#1f3a2c' }); for (let y = 0; y < 60; y++) for (let x = 0; x < 70; x++) { const v = arm.d[y * 70 + x]; if (v) B.px(v, X(3508) + x, Y(134) + y); }
    /* little round windows: there are stairs inside; and the door */
    for (const [x, y] of [[3228 - 26, 170], [3420, 124], [3450, 142], [3396, 152], [3306, 172], [3360, 172]]) { B.disc('#2a2438', X(x), Y(y), 7); B.disc('#d8c8a0', X(x), Y(y), 6); B.disc('#ffcf72', X(x), Y(y), 4.4); B.R('#fff0b8', X(x) - 3, Y(y) - 3, 3, 2); B.R('#a86a3c', X(x) - 4, Y(y) + 2, 4, 1); B.R('#a86a3c', X(x), Y(y), 4, 1); }
    /* its foot stands on a block of stone with grass round it */
    for (let y = 198; y < 240; y++) for (let x = 2848; x < 3712; x++) { const r = (y - 198) >> 3, a = (x + (r & 1) * 14) % 28; B.px(y < 200 ? pk('#f0e8dc') : a === 0 || (y - 198) % 8 === 7 ? pk('#7a7284') : (y - 198) % 8 === 0 ? pk('#c4bac0') : pk('#a89ea8'), X(x), Y(y)); }
    /* the head: flat on top, where he walks; brow, eye, nostril, teeth */
    B.poly(C, [X(3376), Y(32), X(3568), Y(32), X(3572), Y(44), X(3568), Y(64), X(3376), Y(64)]); for (let y = 32; y < 64; y++) for (let x = 3376; x < 3572; x++) { const v = B.get(X(x), Y(y)); if (!v) continue; const k = vn(x * 0.05, y * 0.09, 5); let c = (y & 3) === 0 && (x + ((y >> 2) & 1) * 3) % 6 < 4 ? pk('#4c8c46') : v; if (k > 0.62) c = pmix(c, pk(Q), 0.5); B.px(c, X(x), Y(y)); }
    for (const x of [3390, 3412, 3474, 3500]) B.poly(D, [X(x - 7), Y(32), X(x + 7), Y(32), X(x + 2), Y(46), X(x - 2), Y(46)]); B.oval('#1f3a2c', X(3444), Y(46), 13, 9); B.oval('#ffd65c', X(3445), Y(47), 10, 7); B.oval('#fff2b0', X(3442), Y(45), 5, 3); B.oval('#1b1220', X(3448), Y(47), 3, 6); B.R('#ffffff', X(3446), Y(43), 2, 2); B.poly('#3f7a42', [X(3428), Y(40), X(3460), Y(36), X(3462), Y(41), X(3430), Y(44)]); B.oval('#24482e', X(3556), Y(46), 5, 3);
    B.poly('#c8586a', [X(3380), Y(60), X(3568), Y(60), X(3568), Y(66), X(3380), Y(66)]); B.R('#8a3450', X(3380), Y(64), 188, 2);
    for (const c of [214, 216, 218, 220, 222]) { const x = c * 16; B.poly('#cbbd9a', [X(x), Y(64), X(x + 16), Y(64), X(x + 13), Y(74), X(x + 8), Y(80), X(x + 3), Y(74)]); B.poly('#fff6dc', [X(x + 1), Y(64), X(x + 11), Y(64), X(x + 9), Y(73), X(x + 6), Y(78), X(x + 3), Y(72)]); }
    rexPic = B.done({ wide: 4, lit: 0.34, dark: 0.3, out: '#1f3a2c' }).pic(); return rexPic;
  }
  const rexBit = (at, m, deco, more) => ({ at: at, m: m, deco: deco, paint(P, w, h) { const x = at[0] * 16, y = at[1] * 16; P.g.save(); P.g.beginPath(); P.g.rect(-m[0], -m[1], w + m[0] + m[2], h + m[1] + m[3]); P.g.clip(); P.g.drawImage(bigRex(), RX - x, RT - y); P.g.restore(); if (more) more(P, w, h); } });
  /* steps and walls of cut sandstone, sidewalk on top */
  const walk = tiles.street({ road: '#7a6a72', base: '#8a6a58', kerb: '#d8d0cc', brick: '#c86a44', shelf: '#b0744a', legs: '#7a8aa8' }), cut2 = tiles.stone({ stone: '#c08a68', top: '#ece0d0', brick: '#c86a44', shelf: '#b0744a', legs: '#7a8aa8' });
  const inRex = (tx) => tx >= 178 && tx <= 233;
  function town2(P, t, tx, ty, i) {
    if (t === 7 && tx === 223) { P.R('#1f3a2c', 0, 0, 14, 10); P.R('#5a9e4c', 0, 1, 13, 8); P.R('#a8d878', 0, 1, 13, 1); P.R('#3f7a42', 0, 7, 13, 2); P.R('#24482e', 7, 3, 4, 3); return; }
    if (t !== 1 || ty < 12 && !inRex(tx)) return void cut2(P, t, tx, ty, i); if (inRex(tx)) return; walk(P, t, tx, ty, i);
    if (i.u) { P.R('#8a8288', 0, 6, 16, 1); if (i.l || i.r) { const x = i.l ? 0 : 15, d = i.l ? 1 : -1; P.ln('#5a4a52', x, 1, x + d * 5, 3); P.ln('#5a4a52', x + d * 5, 3, x + d * 8, 2); P.ln('#5a4a52', x + d * 4, 3, x + d * 7, 8); } }   /* cracks where the big foot came down */
    else if (i.h % 9 === 4) bit(P, i.h, ['#e8d4b0']);
  }
  function under2(P, w, h) {
    strataUnder(P, w, h, ['#7a5a4a', '#8f6a50', '#6a4c48', '#a07a5c', '#5e4450'], 12, -0.2);
    const T = sheet(230, 140); longBones(T, 8, 4, 1.02, '#f0e0c0'); T.done({ out: '#33202c' }).to(P, 200, 170); P.R(OUT, 412, 150, 40, 24); P.R('#f4ecd8', 413, 151, 38, 22); P.text('STILL', 422, 154, '#a84a3a'); P.text('HERE', 424, 163, '#a84a3a'); P.R('#8a5a3a', 431, 174, 3, 20);
    P.R(OUT, 0, 22, w, 9); P.R('#7a8a9a', 0, 23, w, 7); P.R('#c4d2dc', 0, 24, w, 1); for (let x = 30; x < w; x += 84) { P.R(OUT, x, 19, 9, 15); P.R('#94a4b4', x + 1, 20, 7, 13); }
    den(P, 30, 60, 120, 60, '#a8784e', (x, y) => { for (let q = 0; q < 4; q++) for (let k = 0; k < 2 - (q > 2 ? 1 : 0); k++) { const X = x + 8 + q * 26, Y = y - 16 - k * 16; P.box('#c8965a', X, Y, 22, 15, OUT); P.R('#8a5a34', X, Y + 7, 22, 1); P.R('#58b070', X + 6, Y - 4 + 1, 4, 4); P.R('#58b070', X + 9, Y - 6, 3, 4); } P.text('SPARE TAILS', x + 38, y - 44, '#fff0c8'); });
    den(P, 330, 50, 76, 46, '#7a6a72', (x, y) => { for (const q of [16, 36]) { P.oval(OUT, x + q, y - 8, 8, 9); P.oval('#8a8494', x + q, y - 8, 7, 8); P.disc(OUT, x + q, y - 18, 6); P.disc('#a8a2b0', x + q, y - 18, 5); P.R('#2a2438', x + q - 4, y - 20, 3, 3); P.R('#2a2438', x + q + 2, y - 20, 3, 3); P.R('#ffffff', x + q - 3, y - 19, 1, 1); P.R('#ffffff', x + q + 3, y - 19, 1, 1); } P.box('#c8643c', x + 48, y - 10, 18, 10, OUT); for (let q = 0; q < 4; q++) { P.R('#fff0e0', x + 50 + q * 4, y - 17, 2, 8); P.R('#ffb84a', x + 50 + q * 4, y - 20, 2, 2); } });   /* the raccoons count what they borrowed */
    for (const [x, y, k] of [[60, 200, 13], [150, 300, 10], [440, 350, 12], [90, 370, 15]]) ammonite(P, x, y, k, '#d8b890');
  }
  LV['6-2'] = {
    ground: '#8a6a58', top: '#ece0d0', brick: '#c86a44', sky: townSky, air: ['petal', '#ffffff', '#ffe08a', '#ffd1e4'], foot: '#7aa86a',
    layers: [{ p: 0.03, w: 760, y: -220, h: 330, paint: townClouds }, { p: 0.1, w: 740, y: 70, h: 124, paint: townFar }, { p: 0.27, w: 1100, y: 10, h: 184, paint: mainStreet }, { p: 0.52, w: 860, y: 110, h: 84, paint: townNear }],
    tile: town2, caps: (tx) => (inRex(tx) ? ['#79b85a', '#cfe89a', '#2c5a38', 5] : ['#ece0d0', '#ffffff', '#7a5a52', 5]), under: { w: 512, paint: under2 },
    dress: washout([[33, 35, 12], [58, 60, 12], [73, 75, 11], [89, 91, 12], [117, 120, 9], [147, 150, 9], [166, 169, 12], [236, 240, 12], [246, 250, 12], [258, 262, 12], [274, 277, 12]], ['#8a6a58', '#a07a60', '#6e5250', '#b08a68'], 9).concat([
      rexBit([211, 3, 222, 6], [44, 20, 6, 0], true, (P, w) => {   /* the inside of the mouth, behind him */
        P.R('#5a2038', 0, 14, w, 34); P.R('#7a2c46', 0, 14, w, 5); for (let q = 6; q < w; q += 14) P.R('#6a2640', q, 22, 5, 26); P.R('#451830', 0, 42, w, 6); for (let q = 0; q < 6; q++) P.oval('#8a3450', 20 + q * 32, 48, 15, 4);
        P.poly('#1f3a2c', [-43, 48, -42, 16, -30, -2, -12, -16, 1, -17, 1, 48]); P.poly('#5a9e4c', [-41, 48, -40, 17, -28, 0, -11, -14, 1, -15, 1, 48]); P.poly('#79b85a', [-40, 30, -39, 18, -28, 1, -11, -13, 1, -14, 1, -10, -10, -9, -24, 3, -34, 18, -36, 32]); P.poly('#c8586a', [-6, 48, -4, 20, 1, 14, 1, 48]); for (const [x, y] of [[-26, 16], [-18, 28], [-30, 34], [-14, 6]]) P.oval('#3f7a42', x, y, 5, 3);
      }),
      rexBit([201, 8, 204, 14], [0, 0, 0, 0], true, (P, w, h) => {   /* the hole in its back: the frame and the stairs inside */
        P.fadeV(0, 0, w, h, ['#6a4a4a', '#3c2840', '#1f1630'], 8); P.glow('#ffcf72', 32, 30, 40, 0.6); for (const x of [6, 30, 54]) { P.R('#8a7a86', x, 0, 3, h); P.R('#c0b0b4', x, 0, 1, h); } for (let y = 12; y < h; y += 26) { P.R('#8a7a86', 0, y, w, 2); P.ln('#7a6a78', 6, y, 54, y + 26, 1); } P.R('rgba(20,10,30,.5)', 0, 0, 5, h); P.R('rgba(20,10,30,.5)', w - 5, 0, 5, h);
      }),
      rexBit([178, 8, 200, 14], [6, 0, 0, 0]), rexBit([205, 6, 233, 14], [0, 0, 4, 0], false, (P) => { P.R('#ff9aa8', 96, 0, 240, 1); P.R('#e87a8a', 96, 1, 240, 4); P.R('#b04a62', 96, 5, 240, 2); P.R('#1f3a2c', 96, 7, 240, 1); for (let q = 104; q < 330; q += 22) P.R('#ffc4c8', q, 2, 8, 1); }), rexBit([211, 2, 222, 4], [0, 6, 6, 4]),
      { at: [20, 10, 21, 11], m: [16, 26, 22, 0], paint(P, w, h) {   /* a long-neck to ride on, by the visitor centre */
        const B = sheet(74, 60); B.arc('#e8a03c', [[2, 46, 1.4], [10, 42, 3], [20, 38, 9], [40, 38, 9], [50, 30, 6], [55, 16, 4], [58, 8, 4]]); B.R('#e8a03c', 17, 27, 32, 22); for (const x of [18, 39]) B.R('#d08a30', x, 44, 9, 14); B.oval('#e8a03c', 63, 7, 7, 4); B.R('#1b1220', 64, 4, 2, 2); for (const [x, y, r] of [[22, 46, 2.4], [31, 38, 3], [41, 45, 2.4], [52, 24, 2], [56, 14, 1.6], [12, 42, 1.6]]) B.disc('#fff0d0', x, y, r); B.done({}).to(P, -17, -27); P.R(OUT, 0, 0, 32, 1); P.R('#d8465a', 0, 0, 32, 6); P.R('#ffc4c0', 0, 0, 32, 1); P.R('#ffe08a', 0, 5, 32, 1); P.R(OUT, 0, 6, 32, 1); for (let q = 3; q < 32; q += 6) P.R('#ffe08a', q, 2, 2, 2); P.R('#c8bcc4', 0, 29, 32, 3); P.R('#f0e6e4', 0, 29, 32, 1);
      } },
      { at: [98, 10, 99, 11], m: [16, 14, 32, 0], paint(P, w, h) {   /* the triceratops by the flag */
        const B = sheet(84, 48); B.arc('#5a9ad8', [[2, 30, 1.4], [10, 26, 4], [20, 26, 9]]); B.R('#5a9ad8', 16, 15, 33, 24); for (const x of [18, 38]) B.R('#4a84c0', x, 34, 10, 12); trikeHead(B, 44, 2, 0.86, '#5a9ad8', '#f0a0c0'); for (const [x, y, r] of [[22, 30, 2.4], [32, 26, 3], [41, 32, 2.4]]) B.disc('#fff0d0', x, y, r); B.done({}).to(P, -17, -15); P.R('#8a58b8', 0, 0, 32, 6); P.R('#e0c0f4', 0, 0, 32, 1); P.R('#ffe08a', 0, 5, 32, 1); P.R(OUT, 0, 6, 32, 1); for (let q = 3; q < 32; q += 6) P.R('#ffe08a', q, 2, 2, 2); P.R('#c8bcc4', 0, 29, 32, 3); P.R('#f0e6e4', 0, 29, 32, 1);
      } },
      front2([10, 10, 14, 11], '#e8c890', 'VISITORS', '#3f8ad0'), front2([43, 10, 47, 11], '#d8a0a0', 'MAPS', '#e08a3c'), front2([285, 10, 290, 11], '#a8c8b0', 'GIFT SHOP', '#d8465a'),
      shopFront([140, 8, 146, 11], '#e8b878', 'SOUVENIRS', '#58a868'), shopFront([151, 8, 154, 11], '#9ab8d8', 'HATS', '#d8465a'), shopFront([113, 9, 116, 11], '#d8908a', 'MUSIC', '#8a58b8'), shopFront([121, 9, 124, 11], '#a8c890', 'FISH', '#3f8ad0'),
      { at: [144, 4, 146, 4], m: [6, 20, 6, 48], paint(P, w) {   /* the shop's sign: a dinosaur over the roof */
        for (const x of [6, 38]) { P.R(OUT, x - 1, 8, 5, 56); P.R('#7a8aa8', x, 8, 3, 56); P.R('#c4d2e4', x, 8, 1, 56); } const B = sheet(60, 40); B.arc('#58b070', [[2, 28, 1.4], [10, 24, 4], [22, 26, 7], [38, 26, 7], [48, 18, 4.6], [51, 8, 4]]); B.oval('#58b070', 55, 7, 5, 4); B.R('#1b1220', 56, 5, 2, 2); for (const x of [16, 34]) B.R('#4a9a60', x, 28, 6, 10); B.done({}).to(P, -6, -8); P.R(OUT, 0, 0, w, 8); P.R('#ffd35c', 0, 1, w, 6); P.R('#fff2b8', 0, 1, w, 1); P.R('#d89a3c', 0, 6, w, 1); for (let q = 3; q < w; q += 7) { P.R('#d8465a', q, 3, 3, 2); }
      } }
    ])
  };
  function trikeHead(B, ox, oy, s, c, d) { const X = (x) => ox + (x - 58) * s, Y = (y) => oy + y * s; B.poly(d, [X(58), Y(8), X(66), Y(0), X(76), Y(2), X(82), Y(14), X(80), Y(30), X(68), Y(36), X(60), Y(26)]); for (const [x, y] of [[62, 6], [70, 3], [77, 8], [62, 16], [66, 27]]) B.disc(tone(pk(d), 0.4), X(x), Y(y), 1.6 * s); B.poly(c, [X(70), Y(14), X(82), Y(12), X(94), Y(22), X(98), Y(31), X(92), Y(36), X(78), Y(36), X(70), Y(28)]); B.poly('#fff4dc', [X(76), Y(15), X(82), Y(14), X(98), Y(0), X(80), Y(10)]); B.poly('#fff4dc', [X(91), Y(22), X(95), Y(25), X(98), Y(16)]); B.R('#1b1220', X(83), Y(20), 2, 3); }
  /* a low front between two flights of steps (two blocks high) */
  function front2(at, c, word, aw) { return { at: at, paint(P, w, h) { P.R(c, 0, 0, w, h); for (let y = 8; y < h; y += 4) P.R(lit(c, -0.14), 0, y, w, 1); P.R(OUT, 0, 7, w, 1); P.R('#ece0d0', 0, 0, w, 6); P.R('#ffffff', 0, 0, w, 1); P.R('#a89a90', 0, 5, w, 2); const k = word.length * 4 + 5, x = Math.round(w / 2 - k / 2); P.R(OUT, x - 1, 8, k + 2, 9); P.R(lit(aw, -0.35), x, 9, k, 7); P.text(word, x + 3, 10, '#fff4dc'); for (const q of [4, w - 20]) { P.R(OUT, q, 11, 16, 14); P.fadeV(q + 1, 12, 14, 12, ['#ffe9b8', '#a8d8ea'], 4); P.R('#ffffff', q + 7, 12, 1, 12); for (let e = 0; e < 16; e += 4) P.R((e >> 2) % 2 ? '#fff6e8' : aw, q + e, 9, 4, 4); } P.R(OUT, w / 2 - 7, 18, 14, 14); P.R(lit(aw, -0.1), w / 2 - 6, 19, 12, 13); P.R('#a8dcf4', w / 2 - 4, 21, 8, 5); P.R('#ffd98a', w / 2 + 3, 27, 1, 2); P.R(lit(c, -0.4), 0, h - 2, w, 2); } }; }
  /* a whole shop: its roof is where he stands */
  function shopFront(at, c, word, aw) { return { at: at, m: [2, 0, 2, 0], paint(P, w, h) {
    P.R(OUT, -1, 0, w + 2, h); P.R(c, 0, 0, w, h); for (let y = 9; y < h; y += 4) P.R(lit(c, -0.13), 0, y, w, 1); P.R(lit(c, 0.25), 0, 7, 1, h); P.R(lit(c, -0.25), w - 2, 7, 2, h); P.R(OUT, -2, 0, w + 4, 8); P.R('#ece0d0', -2, 0, w + 4, 6); P.R('#ffffff', -2, 0, w + 4, 1); P.R('#a89a90', -2, 5, w + 4, 1); for (let q = 1; q < w; q += 6) P.R('#b8a898', q, 7, 3, 2);
    const k = word.length * 6 + 7, x = Math.round(w / 2 - k / 2), a = h - 30; P.R(OUT, x - 1, 10, k + 2, 12); P.R(lit(aw, -0.4), x, 11, k, 10); P.big(word, x + 4, 12, '#ffe9b0'); P.R(OUT, 4, a, w - 26, 24); P.fadeV(6, a + 2, w - 30, 20, ['#ffe9b8', '#b0dcea'], 5); P.clip(6, a + 2, w - 30, 20, () => (word === 'HATS' ? GOODS.cones(P) : word === 'MUSIC' ? GOODS.books(P) : GOODS.dinos(P))(6, a + 22, w - 30)); P.R('#f4ecdc', 3, a + 22, w - 24, 2); P.R(OUT, w - 19, a, 15, 31); P.R(aw, w - 18, a + 1, 13, 30); P.R('#a8dcf4', w - 16, a + 4, 9, 11); P.R('#ffd98a', w - 8, a + 17, 2, 2);
    for (let q = 0; q < w; q += 8) { P.R((q >> 3) % 2 ? '#fff6e8' : aw, q, a - 5, 8, 7); P.R(lit((q >> 3) % 2 ? '#fff6e8' : aw, -0.24), q, a + 2, 8, 2); } P.R(OUT, 0, a - 6, w, 1); P.R(OUT, 0, a + 4, w, 1); P.R(lit(c, -0.45), 0, h - 2, w, 2);
  } }; }
  return LV;
};
