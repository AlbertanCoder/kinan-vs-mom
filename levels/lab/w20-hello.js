/* ============================================================================
   THE CAST OF THE ENDING (F.cast): the people of the last scenes, drawn big enough to act, and the small machine that runs a played scene.
   It lives in this file; w20-wait.js (and any other scene of the ending) uses it, too, and fetches this file if nobody has.
   PEN: shapes in the units of a figure, moved, turned and scaled, filled line by line, so that every edge is a hard pixel edge at any size, with a dark line round them.
   Every head can turn: `a` is where it looks (0: at us, 1.57: to the right, 3.14: away from us, -1.57: to the left). One world unit is one pixel at z = 1; the ground is y = 0, up is minus.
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

  /* ---- KINAN ---- */
  const SK = ['#dca27a', '#c4855f', '#a5694a', '#f0c09a'], HR = ['#2c1b13', '#4c301e', '#6e482c'], RED = ['#cc4450', '#9a2c3c', '#e8707a'], GOLD = '#f4c44a', JEAN = ['#46689e', '#2f4a78', '#6488be'], LIL = ['#8656cc', '#6238a0', '#b48cf0', '#f0e4d0'];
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
  /* his head. (0, 0): the middle of it; it hangs on a neck 12 below. q: a, lx, ly, lid, joy, brow (1: worried), up (brows), smile, open, wet, tear, lamp (1: on his head, 2: on) */
  function kinHead(p, q) {
    const a = wrap(q.a || 0), s = sin(a), c = cos(a), X = (f, r) => (r || 12) * sin(a + f), V = (f) => cos(a + f);
    p.blob(HR[0], [[-15 - s, -6], [-12.6 - s, -15], [-5 - s, -19.5], [5 - s, -19.5], [12.6 - s, -15], [15 - s, -6], [15.6 - s, 4], [13 - s, 11.5], [6 - s, 12.5], [-6 - s, 12.5], [-13 - s, 11.5], [-15.6 - s, 4]], 1);
    const lo = max(-PI / 2, a - 1.2), hi = min(PI / 2, a + 1.2);
    if (hi > lo + 0.1) {
      const l = 12 * sin(lo), r = 12 * sin(hi), L = lo > -PI / 2 + 0.05, Rr = hi < PI / 2 - 0.05, pr = clamp((abs(s) - 0.55) / 0.45, 0, 1), d = s < 0 ? -1 : 1, face = [[l, -11], [r, -11], [r + (Rr ? 0 : 0.2), 3], [r - (Rr ? 0.5 : 2), 8], [r - (Rr ? 2 : 4.6), 10.6], [l + (L ? 2 : 4.6), 10.6], [l + (L ? 0.5 : 2), 8], [l - (L ? 0 : 0.2), 3]];
      if (pr > 0) { p.oval(SK[0], 12 * s + d * pr * 1.5, 2.2, 2.6, 2, 1); p.oval(SK[0], 10.6 * s + d * pr * 0.6, 7.6, 2.6, 2.6, 1); }
      const f = p.poly(SK[0], face, 1); if (pr > 0) { p.oval(SK[0], 12 * s + d * pr * 1.2, 2.2, 2.4, 1.8); p.oval(SK[0], 10.4 * s, 7.6, 2.4, 2.4); }
      p.within(f, () => { p.poly(SK[1], [[X(1.0), -11], [X(1.0) + 14, -11], [X(1.0) + 14, 12], [X(0.7), 12], [X(0.95), 4]]); p.box_(SK[1], -14, 9, 28, 3, 0); p.box_('rgba(90,40,40,.28)', -14, -11, 28, 5.4, 0); for (const e of [-1, 1]) if (V(e * 0.8) > 0.2) p.oval('#e08a72', X(e * 0.8, 11.4), 4, 2.6 * V(e * 0.8), 1.4); });
      for (const e of [-1, 1]) { const v = V(e * 0.5); if (v < 0.22) continue; const x = X(e * 0.5, 11.8), w = 5.6 * Math.pow(v, 0.75), y = -1.1; eye(p, x, y, w, 6, q, SK[0]); if (q.tear > 0 && (e > 0 ? 1 : q.tear2) && q.joy < 0.9) { const u = q.tear % 1, Y = y + 3.4 + u * 7.4; p.within(f, () => p.box_('rgba(190,230,255,.75)', x - 0.45, y + 3, 0.9, u * 7.4, 0)); p.oval('#c4e8ff', x, Y, 0.95, 1.25); p.oval('#ffffff', x - 0.25, Y - 0.35, 0.35, 0.35); }
        const br = q.brow || 0, b0 = -5.9 - (q.up || 0) * 1.5; p.limb(HR[0], [[x - e * w * 0.5, b0 - max(0, br) * 1.7 - min(0, br) * 1.4], [x + e * w * 0.52, b0 + max(0, br) * 0.6]], 1.35); }
      if (pr < 0.7) p.oval(SK[2], X(0, 12), 2.6, 1.1, 0.7); { const mv = max(0.42, V(0)); if (V(0) > 0.12) mouth(p, X(0, 10.6), 6.1, 6.6 * mv, q, '#7c3c30'); }
    }
    /* the hair in front: from the crown down to a fringe over his eyes, and longer at the sides */
    const N = 26, hair = [], low = (f) => { f = abs(wrap(f)); return f < 0.98 ? -6.2 + 1.5 * sin(f * 11 + 0.6) : f < 1.28 ? -6 + (f - 0.98) / 0.3 * 13.5 : 11.4 - min(2, abs(2 - f)); };
    for (let i = 0; i <= N; i++) { const t = -PI / 2 + PI * i / N; hair.push([14.4 * sin(t) - s * 0.6, low(t - a)]); } for (let i = N; i >= 0; i--) { const t = -PI / 2 + PI * i / N; hair.push([(14.6 + 0.4 * cos(t * 2)) * sin(t) - s * 0.8, -4 - 15 * Math.pow(max(0, cos(t)), 0.55)]); }
    const h = p.poly(HR[0], hair); p.within(h, () => { p.blob(HR[1], [[-12 - s, -8], [-8 - s, -15.5], [0 - s, -17.6], [6 - s, -16], [2 - s, -13], [-4 - s, -10.5], [-8 - s, -5], [-11.5 - s, 4], [-13 - s, 0]]); p.limb(HR[2], [[-8.6 - s, -11.5], [-5 - s, -14.6], [0 - s, -15.6]], 1); for (const f of [-2.7, -2.1, 2.1, 2.7, 3.14]) if (cos(a + f) > 0.1) p.limb(HR[1], [[13 * sin(a + f), -8], [13.6 * sin(a + f), 2], [13 * sin(a + f), 9]], 1); });
    for (const e of [-1, 1]) if (V(e * 1.42) > 0.05 && V(e * 1.42) < 0.98) { const x = X(e * 1.42, 12.6); p.oval(SK[0], x, 0.4, 2 * max(0.4, V(e * 1.42)) + 0.5, 3, 1); p.oval(SK[1], x, 0.8, 1, 1.6); }
    if (q.lamp) { const y = (t) => -9.4 - 1.6 * cos(t), b = []; for (let i = 0; i <= 12; i++) { const t = -PI / 2 + PI * i / 12; b.push([14.8 * sin(t) - s * 0.7, y(t)]); } p.limb('#3c4266', b, 2.2, 1); p.limb('#7480ac', b.slice(0, 6), 0.7); if (c > -0.2) { const x = X(0, 13.6); p.box_('#59618c', x - 3.4 * max(0.6, c), -14.2, 6.8 * max(0.6, c), 6.6, 1.6, 1); p.oval(q.lamp > 1 ? '#fffbe0' : '#aab6d8', x, -10.9, 2.3 * max(0.6, c), 2.3, 1); if (q.lamp < 2) p.oval('#e8f0ff', x - 0.7, -11.6, 0.7, 0.7); } }
  }
  /* a hand at the end of an arm; n: how many fingers show */
  function paw(p, x, y, r, c, o) { p.oval(c[0], x, y, r, r * 0.95, 1); p.oval(c[3] || c[0], x - r * 0.25, y - r * 0.3, r * 0.45, r * 0.4); if (o) p.oval(c[0], x + o * r * 0.7, y - r * 0.75, r * 0.42, r * 0.5, 1); }
  /* all of him. (0, 0): the snow under him. pose: 'sit' (cross-legged), 'stand', 'walk' and 'run' (w: where he is in his step), 'fall' (on his back). b: where his body faces; hL, hR: where his hands are */
  function kinan(p, q) {
    const b = wrap(q.b == null ? (q.a || 0) * 0.7 : q.b), s = sin(b), c = cos(b), d = s < 0 ? -1 : 1, pose = q.pose || 'stand', sit = pose === 'sit', B = F.B.frame, w = q.w || 0, br = sin((q.t == null ? B : q.t) / 26) * 0.5, run = pose === 'run', go = run || pose === 'walk', bob = go ? abs(sin(w)) * (run ? 3.4 : 1.4) : 0, sh = (q.sad || 0) * 2.2;
    p.push(); if (pose === 'fall') { p.move(0, -9); p.turn(-1.35 * (q.fd || 1)); p.move(0, 22); }
    const hip = sit ? -8 : -19 - bob; if (run) { p.move(0, hip); p.turn(0.2 * d); p.move(0, -hip); }
    const top = hip - 25 + sh - br * 0.6, arm = (sx, to, near, bend) => { const S0 = [sx, top + 5.4], t = to || [sx + d * 2, hip - 2], j = reach(S0, t, 11.4, bend), h = j[2], u = Math.hypot(h[0] - j[1][0], h[1] - j[1][1]) || 1, e = [(h[0] - j[1][0]) / u, (h[1] - j[1][1]) / u]; p.limb(near ? RED[0] : RED[1], j, [9.4, 8.4, 7.6], 1); if (near) p.limb(RED[2], [[S0[0] - 1.6, S0[1] - 0.6], [j[1][0] - 1.8, j[1][1] - 0.8]], 1.5); p.limb(GOLD, [[h[0] - e[0] * 0.6, h[1] - e[1] * 0.6], [h[0] + e[0] * 0.8, h[1] + e[1] * 0.8]], 7.8, 1); const X = h[0] + e[0] * 4, Y = h[1] + e[1] * 4; if (q.mit && near) { p.oval('#9a52e0', X, Y, 4.8, 4.6, 1); } else paw(p, X, Y, 3.9, SK, 0); };
    /* a leg */
    const leg = (x, f, near) => { const st = go ? sin(w + f) * (run ? 13 : 7) * d : 0, up = go ? max(0, cos(w + f)) * (run ? 9 : 3) : 0; const k = [x + st * 0.4 + d * (go ? up * 0.5 : 0), hip * 0.5 - up * 0.5], ft = [x + st, -3.4 - up]; p.limb(near ? JEAN[0] : JEAN[1], [[x * 0.8, hip - 1], k, ft], [10, 9, 8], 1); p.blob('#7a4a34', [[ft[0] - 4.4, ft[1] - 3], [ft[0] + 4, ft[1] - 3], [ft[0] + 4.4 + max(0, s) * 3, ft[1] + 1], [ft[0] + 4 + max(0, s) * 3, ft[1] + 3.6], [ft[0] - 4 + min(0, s) * 3, ft[1] + 3.6], [ft[0] - 4.4 + min(0, s) * 3, ft[1] + 1]], 1); p.box_('#f0e8dc', ft[0] - 4.4, ft[1] - 4.6, 8.8, 2.2, 1); };
    if (sit) { /* one leg under the other */
      p.limb(JEAN[1], [[8, -6], [16 + s * 3, -5], [3, -3.4]], [11, 9, 8], 1); p.limb(JEAN[0], [[-8, -6], [-17 + s * 4, -5], [-2 + s * 4, -2.6]], [11, 9.4, 8], 1); p.limb(JEAN[2], [[-10, -8.4], [-16 + s * 4, -7.4]], 1.8); for (const e of [[7, '#63392a'], [-6 + s * 6, '#7a4a34']]) { p.blob(e[1], [[e[0] - 6, -5], [e[0] + 5, -5.4], [e[0] + 6.4, -1.6], [e[0] + 3, 0.6], [e[0] - 6.6, 0.4], [e[0] - 7.4, -2.4]], 1); } }
    else if (pose === 'fall') { for (const e of [-1, 1]) { const k = sin((q.t || B) / 5 + e) * 2.4 * (q.kick || 0); p.limb(e > 0 ? JEAN[0] : JEAN[1], [[e * 4, hip], [e * 6 - 9, hip + 8], [e * 6 - 17 + k, hip + 3 - k]], [10, 9, 8], 1); p.oval('#7a4a34', e * 6 - 21 + k, hip + 1 - k, 5.4, 4.6, 1); } }
    else { leg(-5.4 * max(0.45, abs(c)), 0, d > 0 ? 0 : 1); leg(5.4 * max(0.45, abs(c)), PI, d > 0 ? 1 : 0); }
    const ln = q.lean || 0; let hL = q.hL, hR = q.hR; if (ln) { const un = (h) => { if (!h) return h; const x = h[0], y = h[1] - hip, k = cos(-ln), z = sin(-ln); return [x * k - y * z, x * z + y * k + hip]; }; hL = un(hL); hR = un(hR); p.move(0, hip); p.turn(ln); p.move(0, -hip); }
    const ws = 12.6 - 1.8 * abs(s), fx = 11 * s, far = d > 0 ? 1 : -1;   /* the arm on the far side first */
    const sL = -10.4 * max(0.36, abs(c)) - (d > 0 ? 0 : 1), sR = 10.4 * max(0.36, abs(c)) + (d > 0 ? 1 : 0), swing = (f) => (go ? [sin(w + f) * (run ? 15 : 7) * d + (run ? d * 3 : 0), hip - 3 - (run ? 6 : 0)] : null);
    const A1 = () => arm(sL, hL || (swing(PI) ? [sL + swing(PI)[0], swing(PI)[1]] : [sL - 1.6, hip + 1]), d > 0 || c > 0.75, q.eL == null ? 1 : q.eL), A2 = () => arm(sR, hR || (swing(0) ? [sR + swing(0)[0], swing(0)[1]] : [sR + 1.6, hip + 1]), d <= 0 || c > 0.75, q.eR == null ? -1 : q.eR), under = c < 0 ? 1 : 0;
    if (q.under || under) { A1(); A2(); } else if (far > 0) { if (abs(c) < 0.75) A2(); } else if (abs(c) < 0.75) A1();
    p.oval(SK[1], s * 1.5, top - 1, 4.6, 5, 1);
    const t = p.blob(RED[0], [[-ws + 2.4, top + 1.6], [-5, top - 1], [5, top - 1], [ws - 2.4, top + 1.6], [ws, top + 8], [ws - 0.6, hip + 1], [ws - 1.6, hip + 4], [-ws + 1.6, hip + 4], [-ws + 0.6, hip + 1], [-ws, top + 8]], 1);
    p.within(t, () => { p.box_(RED[1], ws * 0.42, top - 4, 30, 60, 0); p.box_(RED[1], -20, hip - 1.6, 40, 2, 0); p.limb(RED[2], [[-ws + 2.6, top + 4], [-ws + 2, hip - 4]], 2.2); if (c > 0.1) { const W = 5.4 * Math.pow(c, 0.7); p.poly('#f4f0e6', [[fx - W, top - 4], [fx + W, top - 4], [fx + W * 0.4, hip - 5], [fx - W * 0.4, hip - 5]]); p.limb(GOLD, [[fx - W, top - 3], [fx - W * 0.4, hip - 5]], 2); p.limb(GOLD, [[fx + W, top - 3], [fx + W * 0.4, hip - 5]], 2); p.limb(RED[1], [[fx, hip - 5], [fx, hip + 6]], 1); } else p.limb(GOLD, [[-20, top + 9], [20, top + 9]], 2.4); });
    if (q.tied) { const y = hip - 1; p.limb(LIL[0], [[-ws + 1, y], [0, y + 1.6], [ws - 1, y]], 5.4, 1); p.limb(LIL[2], [[-ws + 1.6, y - 1.6], [0, y], [2, y]], 1.4); const kx = clamp(fx * 0.8, -8, 8); if (c > -0.1) { p.limb(LIL[1], [[kx, y + 1], [kx - 4.6, y + 9]], 4.6, 1); p.limb(LIL[0], [[kx, y + 1], [kx + 4.8, y + 8.4]], 4.6, 1); p.oval(LIL[2], kx, y + 1.6, 3.4, 3, 1); } else p.blob(LIL[0], [[-10, y + 1], [10, y + 1], [11, y + 12], [-11, y + 12]], 1); }
    if (!(q.under || under)) { if (abs(c) >= 0.75) { A1(); A2(); } else if (far > 0) A1(); else A2(); }
    p.push(); p.move(s * 1.4 + (q.nx || 0), top - 13 + (q.ny || 0) + sh * 0.5); p.turn((q.tilt || 0) - ln * 0.7); kinHead(p, q); p.pop(); p.pop();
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
    if (jit) for (const e of [[-1.6, CYN], [1.6, PNK]]) p.box_(e[1], -W + e[0], top, W * 2, H, 5);
    const b = p.box_(GP[0], -W, top, W * 2, H, 5.4, 1);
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

  /* ---- THE CLASS: nineteen of the same, in snowsuits and orange vests ---- */
  const NAMES = ['PIM', 'OTTO', 'LUMI', 'BEA', 'TOVE', 'MO', 'FINN', 'IDA', 'KIT', 'UMA', 'LARS', 'ZOE', 'BO', 'WILLA', 'ABE', 'NEL', 'SUNNY', 'TIK', 'RUE'], SUIT = ['#d8587c', '#4a90c8', '#58a878', '#c88a3a', '#9068c0', '#3c9ca8', '#c86a4a'], NB = ['#2e4688', '#203468', '#4a68b4', '#a8e0ff'];
  /* q: i, a, pose: 'sleep' | 'sit' | 'stand', lid, lx, ly, smile, open, hL, hR, w, tilt, torch (Pim's flashlight on its string) */
  function small(p, q) {
    const i = q.i || 0, pim = i === 0, a = q.a || 0, s = sin(a), c = cos(a), C = SUIT[i % 7], D = mix(C, '#1a1440', 0.4), L = mix(C, '#ffffff', 0.35), sit = q.pose !== 'stand', sl = q.pose === 'sleep', t = q.t == null ? F.B.frame : q.t, br = sin(t / 32 + i * 1.7) * (sl ? 0.9 : 0.4), z = pim ? 0.88 : 0.96 + (i * 7 % 5) * 0.03, leg = sit ? 4 : 7;
    p.push(); p.size(z); if (q.tilt) p.turn(q.tilt); const bob = q.w ? abs(sin(q.w)) * 1.4 : 0; if (bob) p.move(0, -bob);
    if (sit) for (const e of [-1, 1]) { p.limb(D, [[e * 4, -4], [e * 6 + s * 3, -2.6]], 6, 1); p.oval('#e87a30', e * 7 + s * 3, -2.2, 3.4, 2.8, 1); p.oval('#ffb060', e * 7 + s * 3 - 1, -3.2, 1.2, 0.8); } else for (const e of [-1, 1]) { const u = q.w ? sin(q.w + (e > 0 ? PI : 0)) * 3 : 0; p.limb(D, [[e * 3.6, -7], [e * 3.6 + u, -2.6]], 6, 1); p.blob('#e87a30', [[e * 3.6 + u - 3, -3.6], [e * 3.6 + u + 3, -3.6], [e * 3.6 + u + 3.4 + s, 0], [e * 3.6 + u - 3.4 + s, 0]], 1); }
    const top = -leg - 14 - br * 0.5, arm = (e, to) => { const S0 = [e * 7.4 * max(0.6, abs(c)), top + 5], j = reach(S0, to || [e * 9, top + 12], 5.4, e); p.limb(C, j, [5.4, 5, 4.6], 1); p.oval('#f4ecdc', j[2][0], j[2][1], 2.7, 2.7, 1); };
    if (c < 0.2) { arm(-1, q.hL); arm(1, q.hR); }
    const b = p.blob(C, [[-6, top + 1], [6, top + 1], [8.8, top + 7], [8.6, -leg], [6, -leg + 2.4], [-6, -leg + 2.4], [-8.6, -leg], [-8.8, top + 7]], 1); p.within(b, () => { p.box_(D, 4.4, top - 2, 9, 30, 0); p.box_('#f08a3c', -12, top + 2.4, 24, 10, 0); p.box_('#c4622a', 4.4, top + 2.4, 12, 10, 0); p.box_('#ffe98a', -12, top + 9.4, 24, 1.7, 0); p.box_('#ffe98a', -5.4 + s * 5, top, 1.6, 11, 0); p.box_('#ffe98a', 4 + s * 5, top, 1.6, 11, 0); p.box_(L, -9, top + 12.6, 2, 6, 0); if (c > 0.3 && p.k > 1.7) { p.box_('#fff6e0', s * 6 - 4.4, top + 4.4, 8.8, 4, 0.6); } });
    if (c > 0.55 && p.k > 1.7) { const [X, Y] = p.at(s * 6, top + 6.6); F.text(p.g, NAMES[i], X, Y, '#5a3020', max(5, Math.round(3.4 * p.k)), false); }
    if (c >= 0.2) { arm(-1, q.hL); arm(1, q.hR); }
    if (pim && q.torch) { p.limb('#e8d8b0', [[-3, top + 2], [-4, top + 9]], 0.8); p.limb('#59618c', [[-4, top + 9], [-4 + s, top + 13]], 3, 1); p.oval(q.torch > 1 ? '#fff6c0' : '#aab6d8', -4 + s, top + 14, 1.7, 1.3); }
    p.push(); p.move(s * 1.4, top - 7.4 + (sl ? 1.4 + br * 0.6 : 0)); if (sl || q.nod) p.turn((q.nod || 0) + (sl ? (i % 2 ? 0.34 : -0.3) : 0));
    const h = p.oval(NB[0], 0, 0, 9.6, 8.8, 1); p.within(h, () => { p.oval(NB[1], 6, 4, 9, 9); p.oval(NB[0], -2.4, -1.6, 9, 8.6); if (c > -0.2) for (const f of [[-0.95, 3.4], [-0.8, 5], [-0.16, 3.4], [0.16, 3.8], [0.8, 4.6], [0.95, 3]]) { const v = cos(a + f[0]); if (v > 0.2) p.oval(NB[3], 9.6 * sin(a + f[0]), f[1], 0.62, 0.62); } });
    if (c > -0.2) { for (const e of [-1, 1]) { const v = cos(a + e * 0.44); if (v > 0.25) eye(p, 9.4 * sin(a + e * 0.44), 0.9, 4.7 * v, 5.2, Object.assign({ iris: '#1c2c5c' }, q, sl ? { lid: 1, joy: 0 } : null), NB[0]); } if (c > 0.15) mouth(p, 9 * s, 6, 3.8 * c, Object.assign({ smile: 0.3 }, q), '#101c40'); }
    /* the toque: a cuff, a cap and a pompom. Hers comes down to her eyes */
    const ty = pim ? -3 : -5, tw = pim ? 11.4 : 9.8, cc = pim ? '#58c0c4' : SUIT[(i + 3) % 7]; p.blob(cc, [[-tw + 0.6, ty], [-tw + 1.6, ty - 6], [-3, ty - 10.4], [4, ty - 10.2], [tw - 1.6, ty - 6], [tw - 0.6, ty]], 1); p.limb(mix(cc, '#ffffff', 0.4), [[-tw + 3, ty - 4], [-3.4, ty - 8.4]], 1.6); p.limb('#f4ecdc', [[-tw + 0.8, ty - 0.4], [0, ty + 0.9], [tw - 0.8, ty - 0.4]], 3.4, 1); p.oval('#fffaf0', s * -1 + (pim ? 1.6 : 0), ty - 11, 2.9, 2.7, 1); p.pop(); p.pop();
  }

  /* ---- MISS TALLY: as big as a hill, and very kind ---- */
  const TB = ['#29417f', '#1b2d5e', '#3b58a0', '#9fdcff'];
  /* q: up (0: asleep, a hill with snow on it; 1: sitting up), a (-0.6 to 0.6), lid, lx, ly, smile, open, joy, brow, hL, hR, lamp (how much is in her lantern), board, breath */
  function tally(p, q) {
    const u = q.up == null ? 1 : q.up, t = q.t == null ? F.B.frame : q.t, br = sin(t / 58) * (u < 0.5 ? 5 : 1.6), H = 128 + u * 92 + br, W = 172 - u * 22 - br * 0.6, a = q.a || 0, s = sin(a), hx = s * 20;
    const arm = (e, to, near) => { const S0 = [e * (W - 34), -H * 0.42], j = reach(S0, to, 62, to[1] < S0[1] ? e : -e); p.limb(TB[0], j, [46, 42, 36], 1); p.limb(TB[2], [[j[0][0] - 8, j[0][1] - 10], [j[1][0] - 8, j[1][1] - 9], [j[2][0] - 6, j[2][1] - 8]], 5); const [X, Y] = j[2]; for (let i = 0; i < 3; i++) p.oval(TB[0], X + (i - 1) * 13 + e * 2, Y - 13 + (i === 1 ? -3 : 1), 8, 10, 1); p.oval(TB[0], X, Y, 22, 19, 1); p.oval(TB[2], X - 6, Y - 6, 10, 7); };
    if (q.hL && q.back) arm(-1, q.hL); if (q.hR && q.back) arm(1, q.hR);
    const pts = [[-W, 2], [-W * 0.98, -H * 0.3], [-W * 0.8 + hx * 0.2, -H * 0.62], [-W * 0.52 + hx * 0.7, -H * 0.9], [hx, -H], [W * 0.52 + hx * 0.7, -H * 0.9], [W * 0.8 + hx * 0.2, -H * 0.62], [W * 0.98, -H * 0.3], [W, 2]], b = p.poly(TB[0], curve(pts, 7), 1);
    p.within(b, () => {
      p.blob(TB[1], [[W * 0.45, -H * 1.1], [W * 1.4, -H], [W * 1.4, 30], [W * 0.3, 30], [W * 0.62, -H * 0.4]]); p.blob(TB[2], [[-W * 0.9, -H * 0.3], [-W * 0.6 + hx * 0.4, -H * 0.76], [-W * 0.18 + hx, -H * 0.97], [-W * 0.4 + hx * 0.6, -H * 0.74], [-W * 0.74, -H * 0.3]]);
      /* the orange vest, with its stripes */
      const v = H * (0.5 - u * 0.08); const vs = p.poly('#f08a3c', curve([[-W * 1.1, 20], [-W * 1.1, -v * 0.8], [-W * 0.6, -v * 1.08], [0, -v * (1.02 - u * 0.2)], [W * 0.6, -v * 1.08], [W * 1.1, -v * 0.8], [W * 1.1, 20]], 6)); p.within(vs, () => p.blob('#c4622a', [[W * 0.5, -v * 1.4], [W * 1.4, -v * 1.4], [W * 1.4, 30], [W * 0.36, 30], [W * 0.62, -v * 0.4]])); for (const e of [-1, 1]) p.limb('#ffe98a', [[e * W * 0.5, -v * 1.12], [e * W * 0.44, 10]], 8); p.limb('#ffe98a', [[-W * 1.1, -v * 0.32], [0, -v * 0.22], [W * 1.1, -v * 0.32]], 9); p.limb('#fffbe0', [[-W * 1.1, -v * 0.32 - 2], [0, -v * 0.22 - 2], [W * 0.4, -v * 0.25 - 2]], 2); if (u > 0.5) p.limb('#c4622a', [[hx * 0.4, -v * 0.86], [0, 10]], 3);
      /* freckles: they glow a little */
      for (let i = 0; i < 46; i++) { const x = (hash(i, 71) % 200 - 100) / 100 * W * 0.86, y = -H * (0.52 + (hash(i, 73) % 100) / 230); if (u > 0.4 && abs(x - hx * 2) < 74 && y > -H * 0.9 + 12) continue; const g = 0.5 + 0.5 * sin(t / 40 + i * 1.9); p.oval(mix(TB[2], TB[3], 0.3 + 0.6 * g), x, y, 1.7 + i % 3 * 0.5, 1.7 + i % 3 * 0.5); }
    });
    if (u > 0.35) {
      const f = ease(0.42, 0.85, u), y = -H * 0.66, X = (k, r) => hx * 1.5 + (r || 78) * sin(a + k); p.push(); p.move(0, y * (1 - f) * 0.2);
      for (const e of [-1, 1]) { const v = cos(a + e * 0.42), x = X(e * 0.42), w = 27 * v, h = 31 * f; if (f > 0.1) eye(p, x, y - 8, w, max(4, h), Object.assign({ iris: '#3a68b0' }, q, { lid: max(q.lid || 0, 1 - f * 1.1) }), TB[0]); if (f > 0.3) p.limb('#16244c', [[x - e * w * 0.46, y - 30 - (q.brow || 0) * 7 - (q.raise || 0) * 6], [x, y - 33 - (q.brow || 0) * 2 - (q.raise || 0) * 7], [x + e * w * 0.52, y - 28 - (q.raise || 0) * 6]], 4.4); p.oval('#c87aa8', X(e * 0.72, 80), y + 18, 11 * cos(a + e * 0.72), 6); }
      for (const k of [[-0.62, 10], [-0.5, 17], [-0.36, 11], [-0.22, 18], [0.22, 18], [0.36, 11], [0.5, 17], [0.62, 10], [0, 4]]) p.oval(TB[3], X(k[0], 80), y + k[1], 2.3, 2.3); p.oval(TB[1], X(0, 82), y + 10, 5, 3.4); mouth(p, X(0, 80), y + 27, 40, Object.assign({ smile: 0.6 }, q), '#101c40'); p.pop();
      /* the whistle */
      p.limb('#ffe98a', [[-34 + hx * 0.5, -H * 0.4], [-6, -H * 0.2], [26 + hx * 0.4, -H * 0.4]], 1.8); p.box_('#cfd8ea', -13, -H * 0.2, 14, 8, 3, 1); p.oval('#cfd8ea', 0, -H * 0.2 + 6, 6, 6, 1); p.oval('#59618c', 0, -H * 0.2 + 6, 2, 2);
    }
    /* the snow that lay on her: when she sits up it slides off */
    const sn = clamp(1 - u * 1.5, 0, 1); if (sn > 0) { const d = (1 - sn) * 70; p.blob('#c0d8f8', [[-W * 0.7 - d, -H * 0.72 + d], [-W * 0.36 - d * 0.5, -H * 0.99 + d * 0.5], [0, -H * 1.045 + d * 0.3], [W * 0.36 + d * 0.5, -H * 0.99 + d * 0.5], [W * 0.7 + d, -H * 0.72 + d], [W * 0.5, -H * 0.8 + d * 0.8], [W * 0.25, -H * 0.8 + d * 0.8], [0, -H * 0.88 + d * 0.6], [-W * 0.25, -H * 0.8 + d * 0.8], [-W * 0.5, -H * 0.8 + d * 0.8]], 1); p.blob('#f4f9ff', [[-W * 0.62 - d, -H * 0.79 + d], [-W * 0.34 - d * 0.5, -H + d * 0.5], [0, -H * 1.045 + d * 0.3], [W * 0.3 + d * 0.5, -H * 1.01 + d * 0.5], [W * 0.1, -H * 0.95 + d * 0.4], [-W * 0.3, -H * 0.88 + d * 0.7]]); }
    if (q.hL && !q.back) { if (q.board) board(p, q.hL[0] - 6, q.hL[1] - 24, 1, q); arm(-1, q.hL); } if (q.hR && !q.back) { arm(1, q.hR); if (q.lamp != null) lantern(p, q.hR[0], q.hR[1] + 6, 1.5, q.lamp); }
    return H;
  }
  /* her clipboard */
  function board(p, x, y, z) { p.push(); p.move(x, y); p.turn(-0.12); p.size(z); p.box_('#a8743c', -24, -32, 48, 62, 3, 1); p.box_('#fbf4e0', -20, -26, 40, 53, 1); p.box_('#aab6d8', -9, -36, 18, 8, 2, 1); for (let i = 0; i < 5; i++) { p.box_('#8898b8', -15, -18 + i * 9, 22, 2, 0); p.limb('#58a878', [[11, -17 + i * 9], [13, -15 + i * 9], [17, -21 + i * 9]], 1.6); } p.pop(); }
  /* the lantern: f, how much light is left in it */
  function lantern(p, x, y, z, f) { p.push(); p.move(x, y); p.size(z); p.limb('#8894b4', [[-7, 6], [-6, -3], [0, -6], [6, -3], [7, 6]], 1.6, 1); p.box_('#59618c', -9, 5, 18, 4, 1.4, 1); p.box_(f > 0.02 ? mix('#3c3a5c', '#ffd870', 0.25 + 0.5 * f) : '#2a3258', -8, 9, 16, 19, 2, 1); if (f > 0.01) { const k = 0.45 + f * 0.9, w = sin(F.B.frame / 5) * 0.6; p.blob('#ffb03c', [[0, 24], [-4 * k, 21], [-3 * k + w, 21 - 6 * k], [w, 21 - 12 * k], [3 * k + w, 21 - 6 * k], [4 * k, 21]]); p.blob('#fff6c0', [[0, 24], [-2 * k, 21.5], [w * 0.6, 21 - 6 * k], [2 * k, 21.5]]); } p.limb('#8894b4', [[-8, 9], [-8, 28]], 1.2); p.limb('#8894b4', [[8, 9], [8, 28]], 1.2); p.box_('#59618c', -10, 27, 20, 4, 1.4, 1); p.pop(); }

  /* ---- SAME ---- */
  /* q: f (which way he looks), lean, up, t, wide (his eyes), w (his wheels turn) */
  function same(p, q) {
    const d = q.f < 0 ? -1 : 1, y = -(q.up || 0), t = q.t == null ? F.B.frame : q.t; p.push(); p.move(0, y); if (q.lean) p.turn(q.lean);
    for (const x of [-11, 0, 11]) { p.oval('#5c5c74', x, -4.4, 5, 5, 1); p.oval('#c9c5cf', x, -4.4, 2, 2); const a = (q.w || 0) + x; p.oval('#8a8aa4', x + cos(a) * 3, -4.4 + sin(a) * 3, 0.9, 0.9); }
    p.limb('#5c6890', [[-d * 11, -25], [-d * 12 + sin(t / 20) * 0.6, -33], [-d * 15 + sin(t / 14) * 1.6, -39]], 1.5, 1); p.oval('#8fe8ff', -d * 15 + sin(t / 14) * 1.6, -40, 2.4, 2.4, 1);
    const b = p.box_('#eef3f8', -17, -26, 34, 19, 3.4, 1); p.within(b, () => { p.box_('#ffffff', -17, -26, 34, 3, 0); p.box_('#b8c4d6', 10, -24, 9, 20, 0); p.box_('#f08a3a', -17, -11.6, 34, 3, 0); p.box_('#c8641c', 10, -11.6, 9, 3, 0); p.box_('#b8c4d6', -17, -9, 34, 4, 0); });
    p.limb('#3f78c8', [[-17, -11.4], [0, -10], [17, -11.4]], 5, 1); p.limb('#78a8ec', [[-16, -12.6], [0, -11.4], [4, -11.4]], 1.4); p.limb('#3f78c8', [[-d * 15, -10], [-d * 18 + sin(t / 18), -3]], 4.4, 1);
    const bl = q.blink !== 0 && t % 170 < 6; for (const e of [-6.6, 6.6]) { const x = e + d * 4, r = 6 * (q.wide ? 1.08 : 1); p.oval('#fff6c0', x, -19, r, r, 1); if (bl) { p.oval('#d8dfea', x, -19, r, r); p.limb(O, [[x - 4, -18], [x + 4, -18]], 1.2); } else { p.oval('#ffffff', x - 1.4, -21, 2.6, 2); const X = x + clamp(q.lx == null ? d : q.lx, -1, 1) * 2.2, Y = -19 + (q.ly || 0) * 2.2; p.oval(O, X, Y, 2.1, 3); p.oval('#ffffff', X - 0.6, Y - 1.2, 0.8, 0.8); } }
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
    { const m = q.muff || 0, y = (e) => (e > 0 ? m : 0), arc = []; for (let i = 0; i <= 10; i++) { const u = -1 + i / 5; arc.push([u * 24.6 + (u > 0.6 ? m * 5 * (u - 0.6) / 0.4 : 0), -27.4 + u * u * 21 - (u > 0.5 ? m * 9 * (u - 0.5) * 2 : 0)]); } p.limb(FE[3], arc, 3, 1); p.limb(FE[4], arc.slice(1, 6), 1); for (const e of [-1, 1]) { const x = e * 25 + (e > 0 ? m * 6 : 0), Y = -3 - y(e) * 14; p.oval(FE[3], x, Y, 5.4, 8.6, 1); p.oval(FE[4], x - 1.2, Y - 1.4, 3.2, 5.6); } }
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
        I.left = I.right = I.down = false; I.jumpBuf = 0; I.fireBuf = 0; if (I.jump && !(R && R.play)) I.jump = false; P.x = 60 * 16; P.vx = 0; P.face = 1; P.kickT = 0;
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
        const S = M.s, m = g.getTransform(), V = { x0: Math.floor(-m.e / m.a), y0: Math.floor(-m.f / m.d) }; V.W = Math.ceil(g.canvas.width / m.a) + 1; V.H = Math.ceil(g.canvas.height / m.d) + 1; V.x1 = V.x0 + V.W; V.y1 = V.y0 + V.H; V.tall = V.H > 300; V.c = S.c; const [cx, cy, z] = S.c, mx = V.x0 + V.W / 2, my = V.y0 + V.H * (V.tall ? 0.44 : document.documentElement.classList.contains('sideways') ? 0.54 : 0.5);
        V.sx = (x, p) => mx + (x - cx * (p || 1)) * (p ? 1 + (z - 1) * p : z); V.sy = (y, p) => my + (y - cy * (p || 1)) * (p ? 1 + (z - 1) * p : z); V.wx = (X) => cx + (X - mx) / z; V.wy = (Y) => cy + (Y - my) / z; S.V = V;
        g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = 1; const p = new Pen(g, [V.x0, V.y0, V.x1, V.y1]); p.move(V.sx(0), V.sy(0)); p.size(z); D.draw(S, p, V, g);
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

  F.cast = { Pen, scene, ease, wrap, kinan, kinHead, glitchy, small, tally, same, owl, post, lampHead, lantern, mitten, walkie, card, board, sky, snow, dark, shade, glow, softDisc, eye, mouth, paw, reach, curve, keyTag, wob, EDGE, NAMES, SN, SK, HR, RED, GOLD, LIL, GP, CYN, PNK, NB, TB, SUIT, KNIT, FE };
})();
/* ============================================================================
   THE ENDING, 1 to 3: THE END OF THE ROPE. THE EASIEST JOKE THERE IS. ONE LEFT (a played scene; it follows the castle of World 20)
   A small purple back. He takes the mittens off, one at a time; the messages come out; the card goes across the snow; a joke that one of them can't finish. And then somebody has sat up.
   The people and the machine that runs it are above (F.cast). The next part is w20-wait.js.
   ============================================================================ */
(function () {
  'use strict';
  const F = window.KV_DARK, C = F.cast, { ease } = C, O = F.O, clamp = F.clamp, hash = F.hash, sin = Math.sin, cos = Math.cos, PI = Math.PI, abs = Math.abs, B = () => F.B;
  /* ---- WHAT HE SENT. Every flag of Worlds 18 to 20 had three buttons: a joke, what it's like here, or sorry. The first one is always the same */
  const YELLOW = {
    joke: ['I found one sock. It says the other one\'s still looking.', 'Knock knock. Who\'s there? Mitten. Mitten who? Mitten you a lot.', 'I got hit by a couch. I took it sitting down.', 'Dad found all forty-seven sockets. We have to call them by their names now.', 'This book\'s forty years late. It says a dog ate the library.', '...I haven\'t got one right now.', 'I climbed up a million keys. The door was open.', 'It\'s so dark that I said sorry to a chimney. It was very nice about it.', 'Knock knock. ...The owl just said shhh. It\'s a very long joke.'],
    here: ['There are eleven couches here, and not one TV.', 'Everybody loses mittens. Even the ones on strings.', 'Was that you laughing?', 'Dad says it\'s the dust. There\'s no dust.', 'The books in here are ticklish.', 'It\'s really quiet.', 'I can see your nest from here. It looks warm.', 'There\'s snow. There are footprints. I hope that one of them\'s you.', 'They won\'t tell me what they\'re hiding. I know how that is.'],
    sorry: ['Sorry I put my toque over the globe.', 'Sorry I didn\'t come and look with you.', 'I should\'ve asked who was sad.', 'Nobody took you. You went to help. I should\'ve been proud.', 'I should\'ve asked you. I never asked you anything.', 'Please listen to a yellow one. Just one. Please.', 'You had my name up. I saw it.', 'I\'m nearly there. You don\'t have to do anything.', 'I\'m coming anyway. Even if it\'s no.']
  }, KINDS = ['joke', 'here', 'sorry'];
  const V1 = 'KINAN\'S VOICE', DV = 'DAD\'S VOICE', rows = [], row = {}, add = (id, who, w, s) => { row[id] = rows.length; rows.push([who, w, s]); };
  add('hi', 'KINAN', 'Hi.', 0.9); add('sad', 'KINAN', 'You said that somebody was sad. And you were right.', 3); add('yellow', 'KINAN', '...You didn\'t listen to the yellow ones.', 2.6);
  add('m1', V1, 'That was me. In the song. Glitchy, I didn\'t mean it.', 3); add('m2', V1, 'You DID answer. I just couldn\'t hear you.', 2.6);
  add('jokes1', 'GLITCHY', 'All jokes. No sorry.', 1.8); add('jokes2', 'KINAN', 'I know. I wanted to say that one with a face.', 2.8); add('none1', 'GLITCHY', 'No jokes?', 1.4); add('none2', 'KINAN', 'I didn\'t feel very funny.', 2); add('one1', 'GLITCHY', 'Only one?', 1.4); add('one2', 'KINAN', 'I kept starting.', 1.8);
  add('late', 'GLITCHY', '...Yes came late?', 1.8); add('hum', 'KINAN', 'Same was on the button. It only hummed.', 2.6); add('need', 'KINAN', 'I do need you.', 1.5); add('sorry', 'KINAN', 'I\'m sorry.', 1.4);
  add('joke1', 'KINAN', 'I\'ve got a joke.', 1.3); add('joke2', 'KINAN', 'Why did the cookie go to the...', 2); add('joke3', 'KINAN', 'Why did the cookie go to the...', 2.2); add('cant', 'KINAN', '...I can\'t.', 1.8); add('doctor', 'GLITCHY', '...To the doctor.', 2); add('crummy', 'GLITCHY', 'Because it felt crummy.', 2.2); add('me', 'GLITCHY', 'Crummy. Me.', 1.6); add('metoo', 'KINAN', 'Me too.', 1.3);
  add('bye', 'GLITCHY', 'You knocked. I thought: goodbye knocks.', 2.6); add('hello', 'KINAN', 'They were HELLO knocks! They\'re the same knocks!', 2.6); add('more', 'GLITCHY', '...We need more knocks.', 2);
  add('d1', DV, 'Hey, little buddy! Why did the snowman... hoo...', 2.8); add('d2', DV, '...why did the snowman go to the... hee hee...', 2.6); add('d3', DV, 'I can\'t... I CAN\'T...', 2); add('what', 'GLITCHY', 'To the what?', 1.2); add('never', 'KINAN', 'He never SAYS! He never gets to the END!', 2.4);
  for (const k of KINDS) YELLOW[k].forEach((w, i) => add('y' + k + i, V1, w));
  /* the player's own messages: index.html would hand them over as F.B.yellow() = [['joke', 2], ['sorry', 4], ...] (kind, number of the flag, from 0). It doesn't yet: then it's one of each */
  function picks() {
    let q = null; try { q = F.B.yellow ? F.B.yellow() : null; } catch (e) { q = null; } if (Array.isArray(q)) q = q.filter((v) => Array.isArray(v) && YELLOW[v[0]] && YELLOW[v[0]][v[1]]); else return { all: 10, p: [['joke', 0], ['here', 7], ['sorry', 1]], kind: 'mix' };
    const by = {}, p = []; for (const k of KINDS) by[k] = q.filter((v) => v[0] === k); for (const k of KINDS) if (by[k].length) p.push(by[k].pop()); for (const k of ['sorry', 'here', 'joke']) while (p.length < 3 && by[k].length) p.push(by[k].pop()); p.sort((a, b) => KINDS.indexOf(a[0]) - KINDS.indexOf(b[0]));
    return { all: q.length + 1, p: p, kind: !q.length ? 'one' : q.every((v) => v[0] === 'joke') ? 'jokes' : q.every((v) => v[0] !== 'joke') ? 'none' : 'mix' };
  }

  /* ---- WHERE THEY ARE. Glitchy sits at 0. On his left Pim, and then the rope with everybody on it. On his right the mittens, and further on Kinan */
  const KX = 76, PILE = 40, seat = (i) => (i ? -58 - 27 * (i - 1) : -30), sy = (i) => (i ? 5 + (i % 2) * 8 : 3);
  /* the pile: x, y, turn, which, size, pattern. The last one is on top */
  const HEAP = [[-9, 5, 0.3, 0, 1.1, 0], [8, 6, 2.8, 1, 1.1, 1], [-1, 8, -0.3, 6, 1, 2], [-12, 0, 1, 4, 1, 0], [11, 1, 2.2, 3, 1.35, 3], [-3, 1, 0.2, 5, 0.95, 1], [4, -3, 3.4, 2, 1.1, 0], [-7, -4, 0.7, 7, 1, 1], [1, -8, -0.2, 0, 0.55, 2], [5, -9, 2.7, 1, 1, 0], [-1, -13, 0.4, 4, 1.05, 2]];
  const gliOpt = (S) => { const v = S.v, t = S.v('sayGLITCHY'); return { a: v('gA'), ears: [v('gE') + v('gE1'), v('gE') + v('gE2')], sad: v('gS'), lid: v('gLid'), lx: v('gLx'), ly: v('gLy'), smile: v('gSm'), open: Math.max(t, v('gO')), joy: v('gJ'), tall: v('gT'), glitch: v('gG'), wet: v('gW'), tilt: v('gR'), sway: v('gSw'), n: v('gN'), hL: [-15 - 1 * v('gH'), -8 - 4 * v('gH')], hR: v('gHx') > 0.01 ? [14 + v('gHx'), -7 + v('gHy')] : [15, -5], up: v('gUp') }; };
  const kinOpt = (S) => { const v = S.v, t = v('sayKINAN'); return { pose: S.kp || 'sit', a: v('kA'), b: v('kB'), lean: v('kLn'), lx: v('kLx'), ly: v('kLy'), lid: v('kLid'), brow: v('kBr'), up: v('kUp'), smile: v('kSm'), open: Math.max(t, v('kO')), wet: v('kW'), joy: v('kJ'), tilt: v('kR'), sad: v('kS'), wob: v('kWob'), tear: S.tear || 0, tied: 1, lamp: 1, hL: S.hL, hR: S.hR, w: S.kw }; };
  const kinAt = (S) => [S.v('kX'), 6];
  /* a glove that is under way: from the heap over to a neat row on Kinan's other side */
  const laid = (j) => [KX + 26 + (j % 4) * 12, 8 + (j >> 2) * 9 + (j % 4) * 1.2, -0.2 + (j % 3) * 0.2];
  function glovePos(S, i) { const n = HEAP.length - 1 - i, h = HEAP[i], q = S.gone[n]; if (q == null) return [PILE + h[0], 4 + h[1], h[2]]; const u = ease(0, 26, S.t - q), L = laid(n); return [PILE + h[0] + (L[0] - PILE - h[0]) * u, 4 + h[1] + (L[1] - 4 - h[1]) * u - sin(u * PI) * 24, h[2] + (L[2] - h[2]) * u]; }
  function people(S, p, V) {
    /* the hill: it breathes */
    const near = S.c[2] < 1.7; if (near) { p.push(); p.move(-230, -4); C.tally(p, { up: 0 }); p.pop(); }
    C.snow(p, V, { below: 1 });
    if (S.track) for (let x = seat(18) - 30; x < S.track - 6; x += 9) { const o = Math.round(x / 9) % 2; p.oval('#8fb0e6', x, 27 + o * 4, 2.6, 1.2); }
    /* the rope, from hand to hand */
    const r = []; for (let i = 18; i >= 0; i--) { r.push([seat(i) - 11, sy(i) - 5], [seat(i), sy(i) - 3.4], [seat(i) + 11, sy(i) - 5]); } r.push([-14, -2], [6, 1]); if (V.wx(V.x0) < 10) { p.limb('#8a6a44', r, 2.6, 1); p.limb('#d8b47c', r.map((q) => [q[0], q[1] - 0.5]), 1.1); }
    for (let i = 18; i >= 0; i--) { const x = seat(i); if (V.sx(x) < V.x0 - 40 * V.c[2] || V.sx(x) > V.x1 + 40 * V.c[2]) continue; const w = S.woke[i], u = w == null ? 0 : ease(0, 26, S.t - w), up = u > 0.02; p.push(); p.move(x, sy(i)); p.oval('rgba(40,70,140,.45)', 0, 0.6, 12, 2.4); if (up && u < 1) p.move(0, -sin(u * PI) * 4); C.small(p, { i: i, pose: up ? 'sit' : 'sleep', a: up ? 0.6 * u : 0.2, lx: 0.6, lid: up ? 1 - u : 1, open: up ? 0.25 : 0, smile: up ? 0.1 : 0.35, hR: i ? null : [15.5, -11], hL: null, tilt: i || up ? 0 : 0.12, torch: 1 }); p.pop(); }
  }
  function draw(S, p, V, g) {
    if (S.pic && PIC[S.pic]) { PIC[S.pic](S, p, V, g); return; }
    C.sky(g, V); people(S, p, V); const k = kinAt(S), gl = gliOpt(S), kO = kinOpt(S), z = V.c[2];
    p.oval('rgba(40,70,140,.5)', 0, 1, 17, 3); if (!S.fell) { p.push(); C.glitchy(p, gl); p.pop(); }
    /* the walkie-talkie, and the heap that he has put on top of it */
    if (S.wk !== 0) { const sh = S.v('shake'); C.walkie(p, PILE + sin(S.t * 1.7) * sh * 1.4, 9 - abs(sin(S.t * 0.8)) * sh * 2, 1.2 + sin(S.t * 1.3) * sh * 0.16, 0.86, S.lampOn()); }
    HEAP.forEach((h, i) => { const n = HEAP.length - 1 - i, q = S.gone[n]; if (q != null && S.t - q < 26) return; const L = glovePos(S, i); C.mitten(p, L[0], L[1], L[2], h[3], h[4], h[5]); });
    if (S.card != null) { p.push(); p.move(S.card, 17); if (S.card < 62) p.limb('#8fb0e6', [[S.card + 7, 0.4], [Math.max(S.card + 7, 62), 0.4]], 5.4); p.size(1, 0.55); p.turn(-0.06 + S.v('cardR')); C.card(p, 19, 1, 1); p.pop(); }
    p.push(); p.move(k[0], k[1]); if (S.kp !== 'fall') p.oval('rgba(40,70,140,.5)', 0, 1, 21, 3.4); C.kinan(p, kO); p.pop();
    HEAP.forEach((h, i) => { const n = HEAP.length - 1 - i, q = S.gone[n]; if (q == null || S.t - q >= 26) return; const L = glovePos(S, i); C.mitten(p, L[0], L[1], L[2], h[3], h[4], h[5]); });
    /* the yellow ones: small lights that wait their turn */
    if (S.flies) S.flies.forEach((f, i) => { if (f.a <= 0) return; const a = -PI * (0.12 + 0.76 * (i + 0.5) / S.flies.length), x = PILE + cos(a) * 26 * f.u, y = 6 + sin(a) * 30 * f.u + sin(S.t / 22 + i) * 1.2; f.x = x; f.y = y; p.oval('#ffd23c', x, y, 1.7, 1.7, '#7a5a14'); p.oval('#fffbe0', x - 0.4, y - 0.4, 0.8, 0.8); });
  }
  const night = (S, V, g, a, L) => C.dark(g, V, a, L);
  function after(S, p, V, g) {
    if (S.pic) { if (PIC[S.pic].after) PIC[S.pic].after(S, p, V, g); return; }
    const l = S.lampOn(), open = clamp(Object.keys(S.gone).length / HEAP.length, 0, 1), k = kinAt(S), z = V.c[2];
    night(S, V, g, 0.5 - S.v('light') * 0.18, [[4, -16, 80, 0.66 + 0.2 * S.v('light')], [k[0], -36, 90, 0.74 + 0.16 * S.v('light')], [PILE, 2, 40 + open * 60, l * (0.3 + 0.6 * open)], [-230, -60, 230, S.v('dawn') * 0.6], [-480, -30, 160, S.v('dawn') * 0.6]].concat(S.woke.map((w, i) => [seat(i), -14, 42, w == null ? 0 : 0.5])));
    C.glow(V, PILE, 6, 26 + open * 26, 'rgba(255,214,80,.9)', l * (0.35 + 0.4 * open)); if (S.flies) S.flies.forEach((f) => { if (f.a > 0 && f.x != null) C.glow(V, f.x, f.y, 9, 'rgba(255,220,90,.9)', 0.6 * f.a); });
    if (S.wave > 0) for (let i = 0; i < 3; i++) { const u = ((S.t + i * 26) % 78) / 78, r = 8 + u * 40; g.globalAlpha = (1 - u) * 0.8 * S.wave; g.strokeStyle = '#ffe27a'; g.lineWidth = Math.max(1, z * 0.5); g.beginPath(); g.ellipse(V.sx(PILE), V.sy(4), r * z, r * z * 0.72, 0, PI * 1.08, PI * 1.92); g.stroke(); g.globalAlpha = 1; }
  }
  /* ---- PICTURES OF THEIR OWN ---- */
  const full = (V, g, c0, c1) => { const k = g.createLinearGradient(0, V.y0, 0, V.y1); k.addColorStop(0, c0); k.addColorStop(1, c1); g.fillStyle = k; g.fillRect(V.x0, V.y0, V.W, V.H); };
  /* inside a picture the pen starts in its middle, and one unit is one pixel */
  const mid = (S, V, f, z) => { const p = new C.Pen(V.g || S.g, [V.x0, V.y0, V.x1, V.y1]); p.move(V.x0 + V.W / 2, V.y0 + V.H * (V.tall ? 0.42 : 0.5)); if (z) p.size(z); f(p); return p; };
  const PIC = {
    /* the first yellow one: how it was, on the ceiling, in front of everybody */
    mic(S, p0, V, g) {
      S.g = g; full(V, g, '#04060f', '#1a1408'); const t = S.pt, cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.4 : 0.44), z = 1 + t * 0.0007; mid(S, V, (p) => {
        p.move(0, -14); p.size(z); const c = p.oval('#33205c', 0, 0, 92, 84, '#ffd23c'); p.within(c, () => { p.oval('#4c307c', 0, 30, 100, 60); for (let i = 0; i < 9; i++) { p.limb('#6a4aa4', [[-100 + i * 25, -90], [-60 + i * 15, 90]], 1.4); }
          p.push(); p.move(-18, -78); p.size(1.35, -1.35); C.kinan(p, { pose: 'stand', a: 0.5, b: 0.4, brow: 0.8, lid: 0.12, lx: 0.4, ly: 0.2, wet: 0.5, open: B().line() ? 0.2 + 0.3 * abs(sin(S.t * 0.3)) : 0, smile: -0.3, hR: [15, -34], tied: 0 }); p.pop();
          p.limb('#8b98ac', [[20, -80], [14, -34]], 3, 1); p.oval('#c9d4dc', 13, -30, 6, 6, 1); p.oval('#ffffff', 11, -32, 1.8, 1.8); p.box_('#1c1038', -100, -92, 200, 14, 0);
          for (let i = 0; i < 11; i++) { const x = -84 + i * 17, y = 66 - abs(i - 5) * 3 + (i % 2) * 7; p.oval(['#5c4a94', '#6e4a88', '#4a4a94'][i % 3], x, y, 11, 11, 1); for (const e of [-1, 1]) { p.oval('#ffffff', x + e * 4, y - 3, 2.6, 3); p.oval(O, x + e * 4, y - 4, 1.2, 1.6); } } p.box_('rgba(255,200,40,.2)', -100, -100, 200, 200, 0); if (S.t % 47 < 3) p.box_('rgba(255,240,160,.35)', -100, -60 + S.t * 3 % 100, 200, 5, 0); });
        for (let i = 0; i < 26; i++) { const a = i * 0.2417 + S.t / 90; p.oval(i % 3 ? '#ffd23c' : '#fff2a8', cos(a) * 97, sin(a) * 89, 2, 2); } });
      B().glowDisc(cx, cy, 150, 'rgba(255,205,70,.8)', 0.24);
    },
    /* the card, on his knee: one word crossed out, and one written over it */
    card(S, p0, V, g) {
      S.g = g; full(V, g, '#1c2f5c', '#0c1636'); const t = S.pt, n = ease(66, 126, t), m = clamp((t - 150) / 105, 0, 1); mid(S, V, (p) => {
        p.move(0, -2); p.size(1 + ease(40, 280, t) * 0.12); p.blob('#46689e', [[-190, 60], [-120, 10], [-40, 26], [60, 14], [170, 22], [220, 90], [200, 180], [-200, 180]], 1); p.blob('#6488be', [[-170, 62], [-110, 22], [-50, 34], [-90, 60]]);
        p.push(); p.move(0, -16 + (1 - ease(0, 24, t)) * 120); p.turn(-0.045); C.card(p, 236, n, m); p.pop();
        /* the hand that holds it, and the hand with the stub of pencil */
        p.push(); p.move(0, (1 - ease(0, 24, t)) * 120); hand(p, -122, 58, 2.3, 0.5, -1); p.pop(); const w = t < 60 ? 0 : t < 130 ? n : 1, tx = t < 132 ? -104 + (n < 0.5 ? n * 2 : 2 - n * 2) * 58 : -100 + m * 60, ty = t < 132 ? 28 + sin(t * 0.8) * 1 : 13 + sin(t * 0.75) * 4 * (m < 1 && t > 148 ? 1 : 0), off = (1 - ease(34, 62, t)) + ease(268, 300, t);
        p.push(); p.move(tx + off * 150, ty + off * 110); p.limb('#f0b444', [[5, -6], [26, -30]], 8, 1); p.limb('#ffdc84', [[4, -9], [23, -31]], 2); p.limb('#f0a0b8', [[26, -30], [29, -33.4]], 8, 1); p.poly('#f4dcb4', [[1, 0], [1.4, -7.6], [8.4, -2]], 1); p.poly('#3a3248', [[0, 1], [0.8, -2.8], [4, -0.4]]); p.push(); p.move(30, 8); hand(p, 0, 0, 2.3, -0.9, 1); p.pop(); p.pop(); });
      B().glowDisc(V.x0 + V.W / 2, V.y0 + V.H * 0.44, 170, 'rgba(255,220,120,.7)', 0.16);
    },
    /* on the snow: KINAN HAS ASKED FOR IT. A small purple hand comes, and it takes its time */
    takes(S, p0, V, g) {
      S.g = g; full(V, g, '#b4ccf2', '#7c9cdc'); const t = S.pt; mid(S, V, (p) => {
        for (let i = 0; i < 26; i++) p.oval(i % 2 ? '#cfe0fa' : '#a4c0ee', hash(i, 3) % 600 - 300, hash(i, 9) % 560 - 280, 26 + hash(i, 5) % 30, 4); p.blob('#8fb0e6', [[96, -46], [340, -60], [340, 86], [96, 64], [84, 10]]); p.blob('#a8c4f0', [[104, -36], [340, -48], [340, 66], [104, 50], [94, 8]]);
        const u = ease(150, 196, t), pull = ease(236, 300, t), x = -30 - pull * 330, y = 4 + pull * 26; p.push(); p.move(x, y); p.turn(-0.05 - pull * 0.3); p.push(); p.move(3, 5); p.box_('rgba(50,80,150,.45)', -108, -61, 216, 122, 3); p.pop(); C.card(p, 216, 1, 1); p.pop();
        const hx = -330 + u * 196 - (t > 100 && t < 130 ? 0 : 0) + (ease(60, 86, t) - ease(104, 122, t)) * 70 - pull * 330, hy = 58 + pull * 26, cl = ease(206, 230, t); p.limb(C.GP[1], [[hx - 190, hy + 46], [hx - 60, hy + 16], [hx - 10, hy]], [54, 50, 46], 1); p.limb(C.GP[0], [[hx - 190, hy + 40], [hx - 60, hy + 10], [hx - 10, hy - 4]], 38); p.oval(C.GP[0], hx, hy, 33, 31, 1); p.oval(C.GP[2], hx - 9, hy - 12, 14, 9);
        for (let i = 0; i < 3; i++) { const fy = hy - 18 + i * 17; p.limb(C.GP[0], [[hx + 14, fy], [hx + 40 - cl * 6, fy - 1 + i]], 15, 1); p.limb(C.GP[2], [[hx + 16, fy - 4], [hx + 34 - cl * 6, fy - 5 + i]], 3); } p.limb(C.GP[0], [[hx - 2, hy + 22], [hx + 18, hy + 40 - cl * 10]], 14, 1); });
      C.dark(g, V, 0.4, []); B().glowDisc(V.x0 + V.W / 2 - 20, V.y0 + V.H * 0.44, 190, 'rgba(255,222,120,.8)', 0.28);
    },
    /* two heads on one walkie-talkie */
    two(S, p0, V, g) {
      S.g = g; C.sky(g, Object.assign({}, V, { c: [0, -50, 2] })); const t = S.pt, d = S.v('dadShake'), l = S.lampOn(); mid(S, V, (p) => {
        p.blob('#c9dcf8', [[-420, 96], [-200, 74], [0, 86], [220, 70], [420, 92], [420, 700], [-420, 700]]); p.blob('#eef5ff', [[-420, 98], [-200, 78], [0, 90], [220, 75], [420, 96], [420, 110], [-420, 112]]);
        const gig = S.v('gig'), b = abs(sin(S.t * 0.42)) * gig * 5; p.push(); p.move(98, 178 + b * 0.8); p.size(3.9); C.kinan(p, Object.assign(kinOpt(S), { pose: 'sit', hL: [-18, -16], hR: [14, -10] })); p.pop();
        p.push(); p.move(-86, 128 + abs(sin(S.t * 0.42 + 1)) * gig * 5); p.size(5); const q = gliOpt(S); q.hR = [15, -10]; q.hL = [-15, -6]; C.glitchy(p, q); p.pop();
        C.walkie(p, 6 + sin(S.t * 1.9) * d * 3, 72 - abs(sin(S.t * 0.9)) * d * 3, 0.05 + sin(S.t * 1.4) * d * 0.13, 2.7, l); });
      const cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.42 : 0.5); C.shade(g, V, 0.5, [[cx, cy + 10, 250, 0.35 + 0.6 * l]]); const D = [[cx + 8, cy + 44, 170, 0.9 * (0.3 + l)]]; for (const q of D) B().glowDisc(q[0], q[1], q[2], 'rgba(255,220,100,.8)', 0.34 * q[3]);
      if (S.wave > 0) for (let i = 0; i < 3; i++) { const u = ((S.t + i * 20) % 60) / 60; g.globalAlpha = (1 - u) * 0.8; g.strokeStyle = '#ffe27a'; g.lineWidth = 2; g.beginPath(); g.arc(cx + 10, cy + 66, 30 + u * 70, PI * 1.15, PI * 1.85); g.stroke(); g.globalAlpha = 1; }
    },
    /* on their backs, seen from the sky */
    stars(S, p0, V, g) {
      S.g = g; full(V, g, '#b4cef6', '#8cb0ee'); const t = S.pt; mid(S, V, (p) => {
        p.turn(0.12 - t * 0.0004); p.size(1.2 - ease(0, 420, t) * 0.2); for (let i = 0; i < 44; i++) p.oval(i % 2 ? '#c4d8f8' : '#98b6ea', hash(i, 3) % 760 - 380, hash(i, 9) % 760 - 380, 20 + hash(i, 5) % 36, 4 + i % 3);
        /* two dents in the snow, and they in them: heads together */
        const L = S.v('laugh'), h = S.t / 5; p.push(); p.move(140, 76); p.turn(-0.95); p.blob('#7f9fdc', [[-46, -34], [-62, -90], [-30, -96], [-34, -150], [0, -172], [34, -150], [30, -96], [62, -90], [46, -34], [30, 14], [-30, 14]]); p.move(sin(h * 1.3) * L * 1.5, sin(h) * L * 2); p.size(2.35); const k = kinOpt(S); Object.assign(k, { pose: 'stand', b: 0.05, lean: 0, hL: [-25, -38 + sin(h) * L * 2], hR: [25, -31 - sin(h) * L * 2] }); C.kinan(p, k); p.pop();
        p.push(); p.move(-138, 56); p.turn(0.9); p.blob('#7f9fdc', [[-46, -4], [-66, -52], [-44, -84], [0, -100], [44, -84], [66, -52], [46, -4], [0, 10]]); p.move(sin(h * 1.2) * L * 1.5, sin(h + 1) * L * 2); p.size(2.5); const q = gliOpt(S); Object.assign(q, { stand: 1, hL: [-24, -24 + sin(h) * L * 3], hR: [23, -17 - sin(h) * L * 3], tilt: 0 }); C.glitchy(p, q); p.pop(); C.walkie(p, -6, 84, 1.1, 1.15, S.lampOn()); });
      const l = S.lampOn(); { const cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.42 : 0.5); C.shade(g, V, 0.4, [[cx, cy + 10, 260, 0.4 + 0.5 * l]]); } B().glowDisc(V.x0 + V.W / 2 - 8, V.y0 + V.H * (V.tall ? 0.42 : 0.5) + 78, 100, 'rgba(255,220,100,.8)', 0.5 * l);
    }
  };
  /* a big hand of his: s: which way the arm goes */
  function hand(p, x, y, z, r, s) { const K = C.SK, D = C.RED; p.push(); p.move(x, y); p.size(z * s, z); p.turn(r * s); p.limb(D[0], [[16, 26], [40, 70]], 34, 1); p.limb(D[2], [[8, 28], [28, 70]], 4); p.limb(C.GOLD, [[8, 20], [22, 13]], 8, 1); p.blob(K[0], [[-8, -6], [4, -10], [14, -2], [17, 10], [8, 18], [-6, 14], [-12, 4]], 1); p.oval(K[3], 0, -2, 6, 4); for (let i = 0; i < 3; i++) { p.limb(K[0], [[-3 + i * 2, -5 + i * 6], [-14 + i * 2, -7 + i * 6]], 6, 1); p.limb(K[3], [[-4 + i * 2, -6.4 + i * 6], [-12 + i * 2, -8.2 + i * 6]], 1.4); } p.pop(); }

  /* ---- THE PLAY ---- */
  const TWO = [38, -20, 2.35], WIDE = [-128, -44, 0.76], GB = [6, -18, 5.4], KF = [56, -39, 4.7], PL = [46, -10, 3.3];
  const START = { gA: PI, gE: 0.12, gS: 0.9, gLid: 0.35, gLy: 0.5, gH: 1, kX: -150, kA: 1.1, kB: 1.1, kLid: 0.1, kBr: 0.5, kW: 0, light: 0 };
  /* the lamp in the heap: on, off, and a bit like somebody who's knocking */
  const blink = (t) => { const u = t % 96; return u < 10 || u > 20 && u < 30 || u > 40 && u < 50 || u > 66 && u < 84 ? 1 : 0.12; };
  const take = (S) => { const n = S.took++; S.gone[n] = S.t; S.grabT = S.t; S.tone(150 - n * 3, 0.12, 'sine', 0.05, 110); S.note([55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79][n], 0.34); F.B.haptic(6); S.to('gE1', n === 4 ? 0.5 : n > 7 ? 0.25 : 0, 0.05); if (n === 4) S.back1 = 60; };
  const say = (id) => row[id], laughs = ['HA!', 'HA HA!', 'HEE HEE!', 'HA HA HA!', 'BEEP HA!', 'HOO!'];
  const steps = [
    /* he comes along the rope, on tiptoe. The player can walk him there; if nobody does, he goes by himself */
    { id: 'walk', play: 1, cut: 1, cam: (S) => [Math.min(-20, S.v('kX') * 0.6 - 20), -44, 0.76 + ease(-60, 76, S.v('kX')) * 0.5], slow: 0.006, do(S, k) {
      if (k === 0) { S.kp = 'walk'; S.track = -150; } const x = S.v('kX'), d = S.dir, auto = k > 150 && !S.moved || k > 700; if (d) S.moved = 1; let v = d > 0 ? 0.92 : d < 0 && x > -170 ? -0.7 : auto || S.moved && (S.still = d ? 0 : (S.still || 0) + 1) > 170 ? 0.8 : 0; v *= clamp(k / 30, 0, 1); S.set('kX', Math.min(KX, x + v)); S.track = Math.max(S.track, x); if (v) { S.kw = (S.kw || 0) + v * 0.15; const f = Math.floor(S.kw / PI); if (f !== S.ft) { S.ft = f; S.tone(210 + f % 2 * 24, 0.05, 'sine', 0.025, 140); } S.go({ kA: [v > 0 ? 1.1 : -1.1, 0.05], kB: [v > 0 ? 1.2 : -1.2, 0.05] }); } S.kp = v ? 'walk' : 'stand'; if (!v) S.go({ kA: [0.8, 0.02], kB: [0.7, 0.02] });
      if (k > 50 && !v && x < KX - 4) S.tag = [x, -96, 'GO TO HIM', '\u2192']; if (x >= KX - 0.5) { S.kp = 'stand'; return true; } } },
    { id: 'sit', n: 84, cam: TWO, slow: 0.0026, do(S, k) { if (k === 0) { S.sent = picks(); S.go({ kA: [-1, 0.012], kB: [-0.5, 0.02], kLy: 0.3, kLx: -0.4 }); } if (k === 34) { S.kp = 'sit'; S.dust(KX, 4, 12, 0.8); S.tone(120, 0.16, 'sine', 0.06, 70); S.go({ kS: [0.4, 0.05], kB: [-0.7, 0.05] }); } } },
    { id: 'hi', say: say('hi'), n: 70, cam: TWO, do(S, k) { if (k === 0) S.go({ kLx: [-0.8, 0.04], kLy: [0, 0.04], kUp: [0.6, 0.04], kSm: [0.15, 0.03] }); } },
    { id: 'nothing', n: 120, cam: GB, cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kUp: 0, kSm: 0 }); if (k === 46) S.to('gE2', 0.22, 0.09); if (k === 58) S.to('gE2', 0, 0.03); } },
    { id: 'sad', say: say('sad'), n: 130, cam: KF, cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kA: [-0.75, 1], kLx: -0.7, kBr: [1, 0.03], kLy: [0.1, 0.03] }); if (k === 90) S.go({ kLy: [0.8, 0.02], kLx: [-0.1, 0.02], kLid: [0.3, 0.02] }); } },
    { id: 'yellow', say: say('yellow'), n: 110, cam: TWO, cut: 1, slow: 0.0014, do(S, k) { if (k === 0) S.go({ kLy: [0.8, 0.03], kLx: [-0.6, 0.03], kLid: 0.15 }); if (k === 70) S.go({ kLy: [0, 0.03], kLx: -0.8 }); } },
    { id: 'shake', n: 104, cam: GB, cut: 1, do(S, k) { S.set('gA', PI + sin(clamp((k - 14) / 56, 0, 1) * PI * 4) * 0.36 * (1 - clamp((k - 14) / 90, 0, 1))); S.set('gSw', -cos(clamp((k - 14) / 56, 0, 1) * PI * 4) * 0.24 * ease(8, 20, k) * (1 - ease(60, 90, k))); if (k === 103) S.set('gSw', 0); } },
    /* one at a time, very gently */
    { id: 'mittens', play: 1, cam: (S) => [PL[0], PL[1], 3.1 + S.took * 0.05], cut: 1, slow: 0.004, do(S, k, press) {
      if (k === 0) S.go({ kA: [-0.95, 1], kLn: [-0.22, 0.02], kLy: [0.8, 0.05], kLx: -0.5, kLid: 0.2, kBr: 0.5 }); const N = HEAP.length, rest = S.t - (S.grabT || -99), idle = S.took ? 210 : 420; S.wait = press ? 0 : (S.wait || 0) + 1;
      if (S.took < N && k > 24 && rest > 20 && (press || S.want || S.wait > idle)) { S.want = 0; if (S.wait > idle) S.wait = idle - 70; take(S); } else if (press && rest <= 20) S.want = 1; if (S.back1 > 0) S.back1--;
      /* his hand: to the next one, up with it, over, and back */
      const i = N - S.took, u = rest < 26 ? 1 : 0, g = u ? glovePos(S, i) : S.took < N ? glovePos(S, i - 1) : [KX - 20, 0]; const w = S.hand || (S.hand = [KX - 14, -6]); const f = u ? 0.5 : 0.16; w[0] += (g[0] - w[0]) * f; w[1] += (g[1] - 3 - w[1]) * f; S.hL = [w[0] - KX, w[1] - 6]; S.to('kLn', u ? -0.22 + 0.3 * ease(6, 26, rest) : S.took < N ? -0.4 : -0.1, 0.05); S.to('kLy', S.took === 5 && rest < 60 ? 0 : 0.8, 0.05);
      if (S.took < N && rest > 26 && k > 40) S.tag = [PILE + HEAP[i - 1][0], HEAP[i - 1][1] - 22, S.took ? '' : 'GENTLY']; if (S.took >= N && rest > 74) { S.hL = null; return true; } } },
    { id: 'found', n: 84, cam: [22, -9, 3.9], slow: 0.006, do(S, k) { if (k === 0) { S.hL = null; S.go({ kLn: [0, 0.02], gE1: 0 }); S.flies = Array.from({ length: S.sent.all }, () => ({ a: 0, u: 0 })); S.note(67, 0.5); } S.flies.forEach((f, i) => { f.a = ease(14 + i * 5, 30 + i * 5, k); f.u = f.a; }); if (k % 5 === 0 && k > 14 && k < 14 + S.flies.length * 5) S.note(72 + [0, 2, 4, 7, 9][(k / 5 | 0) % 5], 0.2); } },
    { id: 'm1', say: say('m1'), n: 170, pic: 'mic', do(S, k) { if (k === 0) { S.wave = 1; S.pt = 0; } } },
    { id: 'm2', say: say('m2'), n: 150, cam: [20, -13, 3.4], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.played(); } if (k === 50) S.go({ gE: [0.34, 0.02], gS: [0.7, 0.01], gG: [0.7, 0.2] }); if (k === 74) S.to('gG', 0, 0.2); } },
    ...[0, 1, 2].map((n) => ({ id: 'p' + n, when: (S) => !!S.sent.p[n], say: (S) => row['y' + S.sent.p[n].join('')], n: 150, cut: 1, slow: 0.0012, cam: (S) => ({ joke: [6, -24, 4.8], here: TWO, sorry: [10, -17, 4.2] })[S.sent.p[n][0]], do(S, k) {
      const kd = S.sent.p[n][0]; if (k === 0) { S.wave = 1; S.go({ kLy: [0.3, 0.02], kLx: -0.8, kLid: 0.1 }); } if (k === 24) S.played();
      if (kd === 'joke') { if (k === 74) { S.go({ gE: [1.05, 0.12] }); S.tone(880, 0.06, 'sine', 0.03, 1320); } if (k === 118) S.go({ gE: [0.5, 0.02] }); } if (kd === 'here' && k === 60) S.go({ gA: [PI - 0.62, 0.006], gE: [0.45, 0.02] }); if (kd === 'sorry') { if (k === 66) { S.go({ gS: [-0.2, 0.006], gE: [0.3, 0.01], gG: [1, 0.2] }); } if (k === 92) { S.to('gG', 0, 0.2); S.puff(-2, -34, -0.6, 3); } } if (k === 130) S.go({ gA: [[PI - 0.3, PI - 0.9, PI - 1.35][n], 0.006] }); } })),
    { id: 'wink', n: 150, cam: TWO, cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.wave = 0; S.go({ gA: [1.42, 0.004], gLy: 0.2, gLx: -0.2, gLid: 0.3, gE: 0.35, kLy: 0.1 }); } const L = S.flies.filter((f) => f.a > 0.01), n = 24 + 10 * (S.fw || 0); if (k > n && L.length > (S.one ? 0 : 0)) { const f = L[L.length - 1]; f.a = Math.max(0, f.a - 0.25); if (f.a === 0) { S.fw = (S.fw || 0) + 1; S.note(84 - S.fw * 2, 0.16); } } } },
    /* he's counted them */
    { id: 'count', when: (S) => S.sent.kind === 'mix', n: 170, cam: [12, -24, 4.3], cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ gA: [1.05, 1], gHx: [9, 0.03], gHy: [-16, 0.03], gLy: [-0.1, 0.03], gLx: 0.3 }); for (let i = 1; i < 5; i++) if (k === 26 + i * 20) { S.to('gN', i, 0.08); S.note([67, 69, 72, 76][i - 1], 0.35); } if (k === 140) S.go({ gLx: [0.7, 0.05] }); } },
    { id: 'nod', when: (S) => S.sent.kind === 'mix', n: 80, cam: [40, -27, 2.9], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kA: [-0.8, 1], kLy: 0, kLx: -0.8, kBr: 0.6 }); if (k === 24) S.go({ kLy: [0.6, 0.06], kR: [0.05, 0.05], kSm: [0.25, 0.03] }); if (k === 44) S.go({ kLy: [0, 0.06], kR: [0, 0.05] }); } },
    ...['jokes', 'none', 'one'].flatMap((w) => [{ id: w + 1, when: (S) => S.sent.kind === w, say: say(w + 1), n: 90, cam: [12, -22, 4.3], cut: 1, do(S, k) { if (k === 0) S.go({ gA: [1.05, 1], gLx: 0.5 }); } }, { id: w + 2, when: (S) => S.sent.kind === w, say: say(w + 2), n: 110, cam: KF, cut: 1, do(S, k) { if (k === 0) S.go({ kA: [-0.7, 1], kLy: [0.4, 0.03], kSm: [w === 'one' ? 0 : 0.2, 0.03] }); } }]),
    { id: 'late', say: say('late'), n: 110, cam: [14, -19, 4.6], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ gN: [0, 0.05], gHx: [0, 0.03], gHy: [0, 0.03], gA: [1.12, 0.02], gLy: [0.7, 0.03], gLid: [0.42, 0.02], gE: 0.2, gLx: 0, kSm: 0 }); if (k === 60) S.go({ gLy: [-0.1, 0.03], gLx: [0.8, 0.03] }); } },
    { id: 'hum', say: say('hum'), n: 130, cam: TWO, cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ kA: [-0.7, 1], kLx: -0.8, kLy: 0, kBr: 1 }); if (k === 76) S.go({ kA: [-0.25, 0.01], kLy: [1, 0.02], kLx: 0, kLid: [0.35, 0.02], kR: [-0.08, 0.01], kS: [0.9, 0.01], kW: [0.6, 0.01] }); } },
    { id: 'need', say: say('need'), n: 90, cam: [62, -40, 5], cut: 1, slow: 0.0014, do(S, k) { if (k === 0) S.go({ kA: [-0.62, 0.02], kLx: [-0.8, 0.03], kLy: [0, 0.03], kLid: [0.08, 0.03], kR: 0, kW: 0.8, kSm: -0.1 }); } },
    { id: 'sorry', say: say('sorry'), n: 110, cam: [66, -41, 5.8], slow: 0.0014, do(S, k) { if (k === 0) S.go({ kSm: [-0.25, 0.02] }); if (k === 40) S.go({ kLy: [0.5, 0.02], kLid: [0.2, 0.02] }); } },
    { id: 'pocket', n: 90, cam: [70, -30, 3.4], cut: 1, do(S, k) { if (k === 0) { S.go({ kA: [-0.4, 0.02], kLy: [0.9, 0.03], kR: 0, kLx: 0 }); } const u = ease(6, 34, k), w = ease(46, 74, k); S.hR = [12 - 4 * u - 12 * w, -7 + 3 * u - 12 * w]; S.crd = k > 40; } },
    { id: 'write', n: 296, pic: 'card', do(S, k) { if (k === 0) S.pt = 0; if (k > 66 && k < 126 && k % 7 === 0) S.tone(900 + hash(k, 1) % 300, 0.04, 'triangle', 0.018); if (k > 150 && k < 256 && k % 9 === 0) S.tone(700 + hash(k, 2) % 400, 0.05, 'triangle', 0.02); if (k === 258) S.note(76, 0.4); } },
    /* across the snow, a bit at a time */
    { id: 'push', play: 1, cam: (S) => [Math.min(44, 26 + (S.card || 56) * 0.3), -14, 2.75], cut: 1, slow: 0.006, do(S, k, press) {
      if (k === 0) { S.card = S.to_ = 58; S.hR = null; S.crd = 0; S.go({ kA: [-0.95, 1], kLy: [0.7, 0.05], kLx: -0.7, kLn: [-0.2, 0.03], gA: [1.42, 1], gLx: 0.2, gLy: 0.5, gLid: 0.3 }); } S.wait = press || S.dir < 0 ? 0 : (S.wait || 0) + 1; const end = 21;
      if (S.to_ > end && k > 20) { if (press && abs(S.to_ - S.card) < 3 || S.wait > 300) { S.to_ = Math.max(end, S.to_ - 6.4); S.pushN = (S.pushN || 0) + 1; if (S.wait > 300) S.wait = 210; S.tone(300, 0.22, 'sine', 0.035, 210); S.note([60, 62, 64, 65, 67, 69][Math.min(5, S.pushN - 1)], 0.26); S.dust(S.card - 9, 18, 3, 0.4); if (S.pushN === 3) S.go({ gLx: [0.75, 0.06], gLid: [0.12, 0.05] }); if (S.pushN === 5) S.go({ gE: [0.6, 0.05] }); } else if (S.dir < 0) S.to_ = Math.max(end, S.to_ - 0.2); }
      S.card += (S.to_ - S.card) * 0.12; S.go({ kLn: [-0.16 - (58 - S.card) * 0.0235, 0.06] }); S.hL = [S.card + 9 - KX, 10]; if (k > 30 && S.to_ > end) S.tag = [S.card, -14, S.pushN > 1 ? '' : 'PUSH IT']; if (S.card < end + 0.4) { S.dn2 = (S.dn2 || 0) + 1; if (S.dn2 > 20) { S.hL = null; return true; } } } },
    { id: 'back', n: 120, cam: TWO, slow: 0.003, do(S, k) { if (k === 0) S.go({ kLn: [0, 0.008], kLx: -0.8, kLy: [0.2, 0.02], kS: 0.5 }); if (k === 60) S.go({ gLy: [0.8, 0.02], gLx: 0.6 }); if (k === 110) S.go({ gE: [0.2, 0.02] }); } },
    { id: 'takes', n: 304, lock: 1, pic: 'takes', do(S, k) { if (k === 0) S.pt = 0; if (k === 150) S.tone(220, 0.1, 'sine', 0.03, 180); if (k === 226) S.tone(520, 0.06, 'triangle', 0.03, 380); } },
    /* a long time before anything else happens */
    { id: 'long', n: 210, cam: [30, -22, 2], cut: 1, slow: 0.0007, do(S, k) { if (k === 0) { S.card = null; S.held = 1; S.go({ gA: [2.5, 1], gE: [0.15, 1], gS: 0.4, kLy: 0.1, kLx: -0.9, kA: [-1, 1], kLid: 0.1 }); } if (k === 120) S.go({ kLy: [0.7, 0.02] }); if (k === 170) S.go({ kLy: [0, 0.02] }); } },
    /* ---- the easiest joke there is ---- */
    { id: 'joke1', say: say('joke1'), n: 76, cam: [44, -30, 3.1], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kA: [-0.7, 1], kBr: [0.7, 0.04], kSm: [0.45, 0.04], kUp: [0.6, 0.04], kLy: 0, kLx: -0.7, kW: 0.4, kS: 0 }); } },
    { id: 'joke2', say: say('joke2'), n: 120, cam: [50, -34, 3.7], slow: 0.002, do(S, k) { if (k === 100) S.go({ kSm: [0.1, 0.03] }); } },
    { id: 'joke3', say: say('joke3'), n: 140, cam: [64, -41, 5.4], cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ kA: [-0.6, 1], kUp: 0, kBr: [1.2, 0.02], kW: [1, 0.02], kSm: [0.05, 0.03] }); if (k === 80) S.go({ kWob: [0.5, 0.05], kSm: [-0.5, 0.02] }); } },
    { id: 'cant', say: say('cant'), n: 120, cam: [66, -42, 6], slow: 0.001, do(S, k) { if (k === 0) { S.go({ kLid: [0.3, 0.03], kLy: [0.6, 0.02] }); } if (k > 20) S.tear = ease(20, 110, k) * 0.99; if (k === 70) S.go({ kA: [0.2, 0.006], kLid: [0.6, 0.02], kR: [0.06, 0.02] }); } },
    /* it's quiet. There's no button here */
    { id: 'quiet', n: 240, lock: 1, cam: [-40, -46, 0.94], cut: 1, slow: 0.0005, do(S, k) { if (k === 0) { S.tear = 0; S.go({ kA: [0.5, 1], kLy: 1, kS: 1.2, kWob: 0, kLid: [0.9, 1], gE: [0.2, 0.02] }); } } },
    { id: 'quiet2', n: 100, lock: 1, cam: [14, -20, 4.4], cut: 1, slow: 0.0006, do(S, k) { if (k === 0) S.go({ gA: [1.9, 1] }); if (k === 24) S.go({ gA: [1.25, 0.004], gLy: [0.6, 0.02], gLx: 0.2, gLid: 0.3 }); } },
    { id: 'doctor', say: say('doctor'), n: 130, cam: [14, -20, 4.6], slow: 0.001, do(S, k) { if (k === 0) S.go({ gE: [0.3, 0.03] }); if (k === 60) S.go({ gLx: [0.8, 0.02], gLy: [0, 0.02] }); } },
    { id: 'hears', n: 64, cam: [62, -41, 5.2], cut: 1, do(S, k) { if (k === 0) S.go({ kA: [0.3, 1], kLid: [0.9, 1] }); if (k === 12) S.go({ kLid: [0, 0.08], kLy: [0.2, 0.05], kUp: [1, 0.05] }); if (k === 30) S.go({ kA: [-0.7, 0.03], kLx: [-0.8, 0.05], kLy: [0, 0.05], kR: 0, kS: 0 }); } },
    /* he turns all the way round */
    { id: 'round', n: 150, lock: 1, cam: [26, -21, 2.9], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.go({ gA: [0.42, 0.0045], gE: [0.62, 0.006], gS: [0, 0.01], gLid: [0.08, 0.01], gLx: [0.8, 0.01], gLy: 0 }); S.to('light', 1, 0.003); } for (const [f, m] of [[20, 60], [44, 64], [68, 67], [98, 72]]) if (k === f) S.note(m, 0.5); if (k === 40) S.dust(0, 2, 6, 0.4); } },
    { id: 'crummy', say: say('crummy'), n: 120, cam: [6, -20, 5], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ gA: [0.42, 1], gSm: [0.1, 0.02] }); } },
    { id: 'gaze', n: 130, cam: [38, -24, 2.6], cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ kA: [-0.8, 1], kSm: [0.1, 0.02], kLid: 0, kUp: 0, kBr: 0.6 }); if (k === 50) S.go({ gE: [0.75, 0.02], kSm: [0.3, 0.01] }); } },
    { id: 'me', say: say('me'), n: 96, cam: [6, -20, 5], cut: 1, do(S, k) { if (k === 0) S.go({ gLy: [0.6, 0.03], gLid: 0.25 }); if (k === 60) S.go({ gLy: [0, 0.03] }); } },
    { id: 'metoo', say: say('metoo'), n: 90, cam: [40, -28, 3], cut: 1, do(S, k) { if (k === 0) S.go({ kSm: [0.35, 0.03], kW: 0.6 }); } },
    { id: 'bye', say: say('bye'), n: 140, cam: [6, -20, 4.6], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ gHx: [4, 0.05], gHy: [-14, 0.05], gLx: 0.8, gLid: 0.12, gLy: 0 }); if (k > 14 && k < 60 && [16, 24, 32, 48].includes(k)) { S.to('gHy', -17, 0.4); S.tone(300, 0.05, 'triangle', 0.06, 200); S.word(24, -34, 'knock', '#c79cff', 30, 10); } if ([19, 27, 35, 51].includes(k)) S.to('gHy', -12, 0.3); if (k === 90) S.go({ gE: [0.3, 0.04], gLy: 0.5, gHx: [0, 0.03], gHy: 0 }); } },
    { id: 'hello', say: say('hello'), n: 140, cam: [46, -27, 2.7], cut: 1, do(S, k) { if (k === 0) { S.go({ kUp: [1.4, 0.1], kBr: 0.2, kSm: [0.4, 0.06], kA: [-0.55, 0.05], gLy: 0, gLid: 0 }); } const u = ease(4, 16, k), w = sin(k * 0.3) * 3 * (1 - ease(70, 120, k)); S.hL = [-15 - 7 * u, -8 - 24 * u + w]; S.hR = [14 + 8 * u, -8 - 25 * u - w]; if (k === 70) S.go({ gE: [1, 0.06], gLid: 0 }); if (k === 139) S.hL = S.hR = null; } },
    { id: 'more', say: say('more'), n: 120, cam: [6, -20, 5], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.hL = S.hR = null; S.go({ gE: [0.8, 0.03], gSm: [0.6, 0.02], gLx: 0.8 }); } if (k === 70) S.go({ gJ: [0.3, 0.02] }); } },
    /* ---- one left ---- */
    { id: 'one', n: 110, cam: [40, -4, 5], cut: 1, do(S, k) { if (k === 0) { S.one = 1; S.go({ shake: [1, 0.05], gJ: 0, kUp: 0 }); S.flies = null; } if (k % 12 === 0) S.tone(200 + k % 24 * 4, 0.05, 'square', 0.02); } },
    { id: 'd1', say: say('d1'), n: 150, pic: 'two', do(S, k) { if (k === 0) { S.pt = 0; S.wave = 1; S.go({ dadShake: [0.4, 0.05], kA: [-0.42, 1], kB: [-0.2, 1], kLx: -0.3, kLy: [0.95, 1], kBr: 0, kSm: 0.1, kW: 0.3, kR: [-0.12, 1], gA: [0.55, 1], gLy: [0.8, 1], gLx: 0.6, gLid: 0, gSm: 0.1, gE: 0.7 }); } } },
    { id: 'd2', say: say('d2'), n: 140, pic: 'two', do(S, k) { if (k === 0) S.go({ dadShake: [0.8, 0.05], kSm: [0.5, 0.02], gSm: [0.5, 0.02] }); if (k === 90) S.go({ kLx: [-1, 0.05], kLy: [0.1, 0.05], gLx: 1, gLy: 0 }); } },
    { id: 'd3', say: say('d3'), n: 110, pic: 'two', do(S, k) { if (k === 0) S.go({ dadShake: [1.4, 0.1], kSm: 0.8, gSm: 0.8, kJ: [0.3, 0.03], kLy: 0.6, gLy: 0.6, gig: [0.3, 0.02] }); } },
    { id: 'what', say: say('what'), n: 70, pic: 'two', do(S, k) { if (k === 0) { S.wave = 0; S.go({ gLy: [-0.1, 0.06], gLx: 1, gE: [1.1, 0.08], dadShake: 0.2 }); } } },
    { id: 'never', say: say('never'), n: 110, pic: 'two', do(S, k) { if (k === 0) S.go({ kLy: [-0.1, 0.06], kUp: [1.2, 0.06], kA: [-0.6, 0.05], gig: [0.7, 0.05], kJ: 0.2 }); } },
    /* they can't stop. Every press is one more */
    { id: 'laugh', play: 1, cam: [38, -24, 2.6], cut: 1, slow: 0.004, do(S, k, press) {
      if (k === 0) { S.go({ gig: [0, 1], kA: [-0.7, 1], kB: [-0.6, 1], kR: 0, kJ: [1, 0.1], gJ: [1, 0.1], kO: 0.6, gO: 0.6, kSm: 1, gSm: 1, shake: 0.3, gA: [0.42, 1], kLy: 0, gLy: 0 }); S.ha = 0; S.wait = 0; } S.wait = press ? 0 : S.wait + 1; const q = S.haT == null ? 99 : S.t - S.haT, a = 0.3 + S.ha * 0.18;
      if (k > 10 && q > 9 && (press || S.wait > (S.ha ? 50 : 150))) { if (!press) S.wait = 10; S.haT = S.t; const i = S.ha++; S.word(i % 2 ? 4 : KX, i % 2 ? -52 - i * 2 : -78, laughs[i % 6], i % 2 ? '#d9b4ff' : '#ffe27a', 46, 11 + i); for (let j = 0; j < 3; j++) S.tone((i % 2 ? 620 : 400) + i * 26 - j * 40, 0.07, 'triangle', 0.05); F.B.haptic(8); }
      S.set('kR', sin(S.t * 0.5) * 0.08 * a); S.set('gR', sin(S.t * 0.55 + 1) * 0.12 * a); S.set('kLn', -0.05 + sin(S.t * 0.45) * 0.08 * a + ease(4, 6, S.ha) * 0.3); S.set('kO', 0.45 + 0.4 * abs(sin(S.t * 0.4))); S.set('gO', 0.45 + 0.4 * abs(sin(S.t * 0.43 + 1))); S.set('gUp', abs(sin(S.t * 0.4)) * 2.4 * a);
      if (S.ha < 6 && k > 20) S.tag = [38, -92, S.ha ? '' : 'LAUGH']; return S.ha >= 6 && q > 18; } },
    { id: 'over', n: 34, lock: 1, cam: [38, -24, 2.6], do(S, k) { if (k === 0) { S.go({ gUp: 0 }); } S.set('kLn', 0.25 + ease(0, 22, k) * 1.2); S.set('gR', -ease(0, 22, k) * 1.3); if (k === 18) { S.dust(KX + 24, 4, 26, 2); S.dust(-20, 4, 20, 2); S.tone(90, 0.3, 'sine', 0.12, 50); F.B.shake(4); S.word(38, -60, 'FLUMP.', '#eef5ff', 40, 16); } } },
    { id: 'stars', n: 200, pic: 'stars', do(S, k) { if (k === 0) { S.pt = 0; S.go({ kLn: [0, 1], gR: [0, 1], kR: [0, 1], kB: [0, 1], laugh: [1, 1], kA: [-0.15, 1], gA: [0.1, 1], shake: 0 }); S.laughing = 1; } if (k % 26 === 4 && k < 150) S.word2 = 1; if (k === 150) { S.go({ laugh: [0, 0.01] }); } if (k === 196) S.laughing = 0; } },
    { id: 'out', n: 150, lock: 1, pic: 'stars', do(S, k) { if (k === 0) { S.laughing = 0; S.go({ kO: [0, 0.05], gO: [0, 0.05], kJ: [0, 0.03], gJ: [0, 0.03], kSm: 0.4, gSm: 0.4, kLy: [-0.3, 1], gLy: [-0.3, 1], kLx: 0, gLx: 0, kLid: 0, gLid: 0 }); } if (k === 16) S.lampF = 'last'; if (k === 48) { S.lampF = 'dead'; S.tone(500, 0.5, 'sine', 0.05, 120); } if (k === 104) S.go({ kLx: [-0.9, 0.1], gLx: [-0.9, 0.1], kUp: [1, 0.1] }); } },
    /* nineteen people have sat up */
    { id: 'pim', n: 70, lock: 1, cam: [-30, -20, 5], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.fell = 0; S.kp = 'sit'; S.kX = 0; S.go({ gA: [-1.1, 1], kA: [-1.1, 1], kB: [-0.7, 1], kO: 0, gE: 1, gH: 0, kJ: 0, dawn: [1, 0.004] }); } if (k === 22) { S.woke[0] = S.t; S.note(67, 0.5); } } },
    { id: 'nineteen', n: 330, lock: 1, cam: [-262, -54, 0.73], slow: 0.0022, do(S, k) { for (let i = 1; i < 19; i++) if (k === 26 + i * 8 && S.woke[i] == null) { S.woke[i] = S.t; S.note([64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 72][i - 1], 0.34); } } },
    { id: 'end', n: 100, lock: 1, do(S, k) { S.out = 0.012; } }
  ];
  C.scene('20-hello', { name: 'THE END OF THE ROPE', rows: rows, steps: steps, draw: draw, after: after,
    init(S) {
      for (const n in START) S.set(n, START[n]); S.gone = {}; S.took = 0; S.woke = Array(19).fill(null); S.kp = 'walk'; S.sent = picks(); S.lampF = ''; S.pt = 0;
      S.lampOn = () => (S.lampF === 'dead' ? 0 : S.lampF === 'last' ? (S.t % 14 < 8 ? 1 : 0) : S.wave > 0 ? 0.75 + 0.25 * sin(S.t / 3) : S.took >= HEAP.length ? 0.4 + 0.6 * blink(S.t) : blink(S.t) * (0.55 + S.took / HEAP.length * 0.45)); S.played = () => { const L = S.flies ? S.flies.filter((f) => f.a > 0.01) : []; if (L.length) L[0].a = 0; };
    },
    tick(S, R, k) {
      S.pt++; if (S.pic) return; const kh = [S.v('kX') + S.v('kLn') * 34 + 12 * sin(S.v('kA')), -42], c = S.t % 170; if (c === 20 || c === 26) S.puff(kh[0], kh[1], S.v('kA') < 0 ? -1 : 1, 2); if (S.t % 210 === 90) S.puff(14 * sin(S.v('gA')), -13, sin(S.v('gA')), 2); if (S.laughing || R.id === 'laugh') if (S.t % 16 === 0) S.puff(kh[0], kh[1], -1, 2);
    },
    look: (S) => ({ took: S.took, card: S.card == null ? null : Math.round(S.card), ha: S.ha || 0, kx: Math.round(S.v('kX')), kind: S.sent.kind })
  });
})();
