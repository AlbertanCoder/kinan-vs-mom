/* PAPER 3D, The Last Lap (2026-12-26): the car under the tarp, who races against it, and the three places of chapter 1.
   Asked for only when the story of Family Kart opens. Looks only: the rules are in kart/lap.js. x runs forwards, y up, z to the side. */
window.KV_PAPER_LAP = function (K, W, R, P) {
'use strict';
const { T, G, Batch, V, seed, paper, lit, glow, canvas, texOf, CREAM, INK, PI, TAU, clamp, lerp, ss } = K, { pick, single, deco } = W;
const RED = '#e8364b', GOLD = '#f6c445', DARK = '#26232d', STEEL = '#c3c9d3', CHROME = '#e6ebf2', GREY = '#8d94a0', GLASS = '#2a3a58', GLASS2 = '#4a6a9c', RUST = '#a8562c', RUST2 = '#c4733a', PRIMER = '#8f939a';
const shade = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => clamp(Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k), 0, 255); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join(''); };
const lying = (b, x, y, z, f) => { b.at(x, y, z, 0, 1, 0, -PI / 2); f(b); b.up(); };
const disc = (b, x, y, z, r, d, c, top, n = 14) => { b.at(x, y, z, 0, 1, 0, -PI / 2).tube(0, 0, 0, r, r, d, n, c, top || c).up(); };   /* a round lamp that looks forwards */
const bdisc = (b, x, y, z, r, d, c, top, n = 14) => { b.at(x, y, z, 0, 1, 0, PI / 2).tube(0, 0, 0, r, r, d, n, c, top || c).up(); };   /* and one that looks back */

/* ============================================================
   THE CAR. A long nose, a short tail, a back that slopes down, round lamps. Our own drawing, folded from about fifty pieces of card. Its nose and
   its tail lights are pieces of their own (NOSE, TAIL): the real one's year is not known yet, and then only these two change.
   cfg: { paint, stripe, rust 0..1, wheels: 'odd' 'steel' 'rally' 'slick', hood: 0 a door tied on with rope, 1 its own, 2 with a scoop, lamps: 1 or 2,
          chrome: bumpers and grille, pipes 0..3, wing 0..3, wide: broad fenders, glow: lamps on }
   ============================================================ */
const BODY = [ /* x, low y, low z, crease y, crease z, shoulder y, shoulder z, how much higher the middle is */
  [25.2, 5.2, 7.9, 7.1, 8.7, 9.0, 8.0, 0.25], [23.6, 3.9, 8.5, 7.1, 9.4, 9.5, 8.5, 0.45], [19.5, 3.3, 8.8, 7.2, 9.9, 9.95, 8.8, 0.75], [14.5, 3.1, 8.9, 7.3, 10.05, 10.2, 8.9, 0.85], [9, 2.9, 8.8, 7.2, 9.75, 10.2, 8.7, 0.7],
  [3, 2.8, 8.6, 7.0, 9.45, 10.05, 8.6, 0.2], [-3, 2.8, 8.6, 7.1, 9.55, 10.2, 8.6, 0.2], [-8.4, 3.0, 8.8, 7.5, 10.1, 10.85, 8.9, 0.2], [-13, 3.3, 8.9, 7.8, 10.35, 11.25, 9.0, 0.2], [-18, 3.8, 8.7, 7.8, 10.0, 11.2, 8.7, 0.25], [-22, 4.7, 8.2, 7.7, 9.2, 10.95, 8.1, 0.3], [-23.4, 5.4, 7.8, 7.7, 8.6, 10.6, 7.6, 0.3]];
function car(b, c) {
  const main = c.paint || PRIMER, low = shade(main, 0.8), top = shade(main, 1.12), deep = shade(main, 0.62), r = seed(11), rusty = c.rust || 0, W1 = c.wide ? 0.55 : 0; b.grain(1.3, c.paint ? 0.03 : 0.07);
  const ring = (q) => [[q[1], q[2]], [q[3], q[4] + W1 * (Math.abs(q[0] - 14.5) < 6 || Math.abs(q[0] + 13) < 6 ? 1 : 0.2)], [q[5], q[6]], [q[5] + q[7] * 0.8, q[6] * 0.52], [q[5] + q[7], 0]], col = [low, main, top, top];
  const L = BODY.map(ring);
  const patch = (i, j) => rusty > 0 && r() < rusty * (j === 0 ? 0.62 : j === 1 ? 0.3 : 0.16) ? (r() < 0.5 ? RUST : RUST2) : 0;
  b.flat = 1;
  for (let i = 0; i < BODY.length - 1; i++) for (let j = 0; j < 4; j++) {
    const x0 = BODY[i][0], x1 = BODY[i + 1][0], A = L[i][j], B = L[i][j + 1], C = L[i + 1][j + 1], D = L[i + 1][j]; if (j >= 2 && i >= 5 && i <= 7) continue;   /* (the cabin stands there) */
    for (const s of [1, -1]) { const q = patch(i, j) || col[j], P4 = [[x1, D[0], s * D[1]], [x0, A[0], s * A[1]], [x0, B[0], s * B[1]], [x1, C[0], s * C[1]]]; if (s > 0) b.quad(P4[0], P4[1], P4[2], P4[3], q); else b.quad(P4[1], P4[0], P4[3], P4[2], q); }
  }
  /* closed at the nose and the tail, and the floor */
  for (const [i, s] of [[0, 1], [BODY.length - 1, -1]]) { const x = BODY[i][0], q = L[i]; for (let j = 0; j < 4; j++) { const a = q[j], e = q[j + 1]; if (s > 0) b.quad([x, a[0], a[1]], [x, a[0], -a[1]], [x, e[0], -e[1]], [x, e[0], e[1]], j ? low : deep); else b.quad([x, a[0], -a[1]], [x, a[0], a[1]], [x, e[0], e[1]], [x, e[0], -e[1]], j ? low : deep); } }
  b.flat = 0; b.thin = 1; b.box(0, 2.9, 0, 44, 0.8, 15, DARK);
  /* the line along its side, and the scoop behind the door: this is how you know it from far away */
  for (const s of [-1, 1]) {
    const line = (x0, y0, x1, y1, z0, z1, h, k) => { const a = [x0, y0, s * z0], e = [x1, y1, s * z1]; if (s > 0) b.quad(e, a, [a[0], a[1] + h, a[2] - 0.1 * s], [e[0], e[1] + h, e[2] - 0.1 * s], k); else b.quad(a, e, [e[0], e[1] + h, e[2] - 0.1 * s], [a[0], a[1] + h, a[2] - 0.1 * s], k); };
    line(21, 7.3, 9, 7.35, 9.95, 9.93 + W1 * 0.2, 0.42, deep); line(9, 7.35, -5.6, 7.3, 9.93, 9.85, 0.42, deep); line(-5.6, 7.3, -8.2, 9.5, 9.86, 9.75, 0.42, deep);
    b.at(-8.3, 5.7, s * 9.9, 0, 1, s * -0.05, -0.18).box(0, 0, 0, 1.1, 3.4, 1.1, DARK).box(0.9, -0.2, 0, 0.7, 3.8, 1.3, main).up();
    b.box(4.7, 3.6, s * 9.42, 0.24, 6, 0.3, deep).box(-5.5, 3.8, s * 9.62, 0.24, 6, 0.3, deep).box(-3.6, 8.1, s * 9.55, 2, 0.5, 0.5, c.chrome ? CHROME : GREY);
    /* the dark round the wheels, with a lip of its own colour */
    for (const [x, rr2] of [[14.6, 6.1], [-13.2, 6.3]]) { const N = 9; b.flat = 1; for (let k = 0; k < N; k++) { const a = -0.12 + k / N * (PI + 0.24), e = -0.12 + (k + 1) / N * (PI + 0.24), z = s * (10.12 + W1), p = (t, q, d = 0) => [x + Math.cos(t) * q, Math.max(2.4, 4.7 + Math.sin(t) * q), z + d * s], Q = (a1, a2, a3, a4, cc) => (s > 0 ? b.quad(a1, a2, a3, a4, cc) : b.quad(a2, a1, a4, a3, cc)); Q(p(e, 0), p(a, 0), p(a, rr2 - 0.7), p(e, rr2 - 0.7), '#15121b'); Q(p(e, rr2 - 0.7, 0.45), p(a, rr2 - 0.7, 0.45), p(a, rr2 + 0.2, 0.3), p(e, rr2 + 0.2, 0.3), rusty > 0.3 && k % 3 === 1 ? RUST : low); } b.flat = 0; }
    if (c.pipes > 1) lying(b, -7, 3, s * 10.1, (q) => q.tube(0, 0, 0, 0.75, 0.75, 13, 7, CHROME, INK));
  }
  /* the cabin: glass all round, a roof, and the long slope down to the tail */
  const F0 = [7.8, 10.7, 7.9], F1 = [1.6, 15.2, 6.3], RR = [-6.2, 15.5, 6.2], TL = [-21.4, 11.35, 7.0], SB = [-9.4, 11.0, 8.5], m = (a, e, t) => a.map((v, i) => v + (e[i] - v) * t), n = (a) => [a[0], a[1], -a[2]], roof = c.stripe && c.paint ? top : top;
  b.flat = 1; b.thin = 0; b.quad(F0, n(F0), n(F1), F1, GLASS); b.quad(F1, n(F1), n(RR), RR, roof);
  { b.quad(RR, n(RR), n(TL), TL, top); b.thin = 1; const g0 = m(RR, TL, 0.06), g1 = m(RR, TL, 0.62), inn = (q, k) => [q[0], q[1] + 0.06, q[2] * k]; b.quad(inn(g0, 0.8), inn(n(g0), 0.8), inn(n(g1), 0.74), inn(g1, 0.74), c.tape ? '#c9a06a' : GLASS); if (c.tape) for (const k of [-0.6, 0.6]) { const u = inn(g0, k), v = inn(g1, k); b.quad([u[0], u[1] + 0.1, u[2] + 0.6], [u[0], u[1] + 0.1, u[2] - 0.6], [v[0], v[1] + 0.1, v[2] - 0.6], [v[0], v[1] + 0.1, v[2] + 0.6], STEEL); } else { const u = inn(g0, 0.5), v = inn(m(g0, g1, 0.8), 0.5), u2 = inn(g0, 0.2); b.quad([u[0], u[1] + 0.08, u[2]], [u2[0], u2[1] + 0.08, u2[2]], [v[0], v[1] + 0.08, u2[2] - 1.6], [v[0], v[1] + 0.08, v[2] - 1.6], GLASS2); } }
  for (const s of [1, -1]) {
    const q = (p) => [p[0], p[1], p[2] * s], Q = (a, e, f, g, cc) => (s > 0 ? b.quad(q(a), q(e), q(f), q(g), cc) : b.quad(q(e), q(a), q(g), q(f), cc));
    b.thin = 0; Q(SB, F0, F1, RR, top); Q(TL, SB, RR, RR, main); Q(TL, [-21.4, 11.0, 8.0], [-9.4, 10.9, 8.7], SB, main); b.thin = 1;   /* (the pillars) */
    const o = 0.09, a = [-6.9, 11.35, 8.42 + o], e = [5.9, 11.15, 7.86 + o], f = [1.5, 14.7, 6.52 + o], g = [-5.2, 14.9, 6.5 + o]; Q(a, e, f, g, GLASS); Q([-1.6, 11.3, 8.2 + o + 0.05], [0.4, 11.3, 8.1 + o + 0.05], [-1.0, 14.7, 6.56 + o + 0.05], [-2.6, 14.7, 6.56 + o + 0.05], GLASS2);   /* a gleam */
    for (let k = 0; k < 4; k++) { const t = 0.16 + k * 0.17, x = -8.4 - k * 1.5; Q([x - 0.9, 11.6 + 0.02, 8.36], [x, 11.6, 8.4], [x + 0.9, 14.6 - t * 3.2, 6.9], [x + 0.1, 14.5 - t * 3.2, 6.9], DARK); }   /* the slats beside the back window */
  }
  b.flat = 0; const edge = (p, q, w, k) => { b.flat = 1; b.quad([p[0], p[1], p[2] - w], [q[0], q[1], q[2] - w], [q[0], q[1], q[2] + w], [p[0], p[1], p[2] + w], k); b.quad([p[0], p[1], p[2] + w], [q[0], q[1], q[2] + w], [q[0], q[1], q[2] - w], [p[0], p[1], p[2] - w], k); b.flat = 0; };
  b.box(4.6, 13.05, 0, 0.4, 0.4, 13.9, c.chrome ? CHROME : GREY).box(1.5, 15.05, 0, 0.7, 0.5, 12.6, c.chrome ? CHROME : low);
  for (const s of [-1, 1]) b.at(6.6, 11.2, s * 9.4, 0, 1).box(0, 0, 0, 1.3, 1.3, 1.6, c.chrome ? CHROME : main).box(-0.7, 0.15, 0, 0.2, 1, 1.3, GLASS2).up();
  /* the hatch in the roof he looks out of: it has been stuck open for thirty years */
  b.box(-1.8, 15.35, 0, 6.6, 0.5, 10.4, DARK).at(-5.6, 15.7, 0, 0, 1, 0, -0.5).box(-2.6, 0, 0, 5.6, 0.5, 10, top).box(-2.6, 0.5, 0, 0.5, 1.6, 0.5, GREY).up();
  /* the hood: long, with a fold down the middle */
  const hy = (x) => { for (let i = 0; i < BODY.length - 1; i++) { const a = BODY[i], e = BODY[i + 1]; if (x <= a[0] && x >= e[0]) { const t = (a[0] - x) / (a[0] - e[0]); return lerp(a[5] + a[7], e[5] + e[7], t); } } return 10; };
  if (!c.hood) { b.thin = 0; b.at(15.5, 10.9, 0.5, 0.09).grain(2, 0.16).box(0, 0, 0, 15.5, 0.8, 15, '#7da7a0').box(0, 0.8, 0, 13, 0.3, 5.4, '#95bcb5').box(-3, 0.8, 5.4, 1.4, 1, 1.4, GOLD).grain(0, 0).up(); b.thin = 1; for (const x of [10.6, 20.4]) b.box(x, 5, 0, 0.7, 7.1, 20.6, '#d9b36a').box(x, 12, 3, 1.6, 1.2, 2.2, '#d9b36a'); }   /* a kitchen door, held on with rope */
  else {
    b.flat = 1; for (const s of [-1, 1]) for (const [x0, x1] of [[23.2, 16], [16, 9]]) { const z = 3.6 * s, y0 = hy(x0) + 0.1, y1 = hy(x1) + 0.1, q = [[x0, y0, z - 0.17], [x0, y0, z + 0.17], [x1, y1, z + 0.17], [x1, y1, z - 0.17]]; b.quad(q[1], q[0], q[3], q[2], deep); b.quad(q[0], q[1], q[2], q[3], deep); } b.flat = 0;
    if (c.hood > 1) { b.flat = 1; const x0 = 17.6, x1 = 9.6, y0 = hy(17.6), y1 = hy(9.6); for (const s of [1, -1]) { const a = [x0, y0, s * 3], e = [x1, y1, s * 3.6], f = [x1, y1 + 0.5, s * 2.6], g = [x0 - 0.6, y0 + 1.9, s * 2.5]; if (s > 0) b.quad(e, a, g, f, main); else b.quad(a, e, f, g, main); } b.quad([x0 - 0.6, y0 + 1.9, 2.5], [x0 - 0.6, y0 + 1.9, -2.5], [x1, y1 + 0.5, -2.6], [x1, y1 + 0.5, 2.6], top); b.quad([x0, y0, 3], [x0, y0, -3], [x0 - 0.6, y0 + 1.9, -2.5], [x0 - 0.6, y0 + 1.9, 2.5], low); b.quad([x0 + 0.05, y0 + 0.4, 2.3], [x0 + 0.05, y0 + 0.4, -2.3], [x0 - 0.45, y0 + 1.6, -2.1], [x0 - 0.45, y0 + 1.6, 2.1], '#15121b'); b.flat = 0; }
  }
  /* racing stripes, over everything from nose to tail */
  if (c.stripe) { b.flat = 1; const up = (a, e, z0, z1) => b.quad([a[0], a[1] + 0.13, z1], [a[0], a[1] + 0.13, z0], [e[0], e[1] + 0.13, z0], [e[0], e[1] + 0.13, z1], c.stripe); for (const z of [-1.9, 1.9]) { const q = [24.6, 23, 19.5, 17.6].concat(c.hood > 1 ? [] : [14.5, 9]); for (let i = 0; i < q.length - 1; i++) up([q[i], hy(q[i])], [q[i + 1], hy(q[i + 1])], z - 0.95, z + 0.95); if (c.hood > 1) { up([17, hy(17.6) + 1.95], [9.6, hy(9.6) + 0.55], z - 0.95 * 0.8, z + 0.8 * 0.95); } up([1.5, 15.2], [1.35, 15.25], z - 0.95, z + 0.95); up([-14.6, 13.35], [-21.4, 11.4], z - 0.95, z + 0.95); up([-21.5, hy(-21.5) + 0.02], [-23.3, hy(-23.3)], z - 0.95, z + 0.95); } b.flat = 0; }
  NOSE[c.nose || 0](b, c, main, low); TAIL[c.tail || 0](b, c, main, low);
  /* the tail lifts: a lip, a wing, a big wing */
  if (c.wing === 1) b.at(-22.4, 11.1, 0, 0, 1, 0, -0.32).box(0, 0, 0, 3, 0.7, 16, main).up();
  if (c.wing > 1) { b.thin = 0; const h = c.wing > 2 ? 5.6 : 2.6; for (const s of [-1, 1]) b.at(-20.6, 11, s * 6.4, 0, 1, 0, 0.2).box(0, 0, 0, 1.7, h + 0.4, 0.7, DARK).up(); b.at(-22, 11.2 + h, 0, 0, 1, 0, -0.16).box(0, 0, 0, 4.6, 0.7, 20, main).box(-2.1, 0.7, 0, 0.5, 0.6, 20, c.stripe || top); for (const s of [-1, 1]) b.box(0, -1, s * 10, 4.8, 2.4, 0.5, main); b.up(); b.thin = 1; }
  for (const s of [-1, 1]) { bdisc(b, -22.6, 3.6, s * 4.6, c.pipes ? 1.15 : 0.8, 2.2, c.pipes ? CHROME : RUST, INK, 8); if (c.pipes > 2) bdisc(b, -22.6, 3.6, s * 7, 1.15, 2.2, CHROME, INK, 8); }
  if (c.wide) b.at(25.4, 3.2, 0, 0, 1, 0, -0.08).box(0, 0, 0, 4, 0.6, 17.6, DARK).up();   /* a lip under the nose */
  if (rusty > 0.3) { b.at(3, 6.2, 9.7, 0, 1, 0.02, 0.3).box(0, 0, 0, 5.4, 1.6, 0.2, STEEL).up().at(-19, 8.8, -9.75, 0, 1, 0, -0.4).box(0, 0, 0, 4.4, 1.4, 0.4, STEEL).up(); } b.thin = 0;   /* silver tape holds the rest */
}
const lens = (c) => (c.glow ? '#fff6cf' : '#dfe6ee');
const NOSE = [
  /* wide black mouth, a round lamp at either end */
  (b, c, main, low) => {
    b.box(25.2, 5.5, 0, 0.5, 3.1, 15.4, '#15121b'); b.grain(0, 0); if (c.chrome) { for (let k = 0; k < 3; k++) b.box(25.5, 6.2 + k * 0.8, 0, 0.3, 0.16, 9.4, GREY); b.box(25.5, 5.45, 0, 0.4, 0.3, 15.6, CHROME).box(25.5, 8.4, 0, 0.4, 0.3, 15.6, CHROME); b.box(26.1, 3.5, 0, 1.5, 1.5, 17.4, CHROME); for (const s of [-1, 1]) b.at(25.1, 3.5, s * 9, s * -0.62).box(0, 0, 0, 1.3, 1.5, 3.2, CHROME).up(); for (const s of [-1, 1]) b.box(26.9, 3.1, s * 4, 0.6, 2.4, 0.8, CHROME); }
    else { b.at(25.8, 3.6, 0.6, 0, 1, 0.05).box(0, 0, 0, 1.2, 1.3, 14.6, '#a9814e').up(); for (const s of [-1, 1]) b.box(25.7, 3.2, s * 5, 1.6, 2.2, 0.6, '#d9b36a'); }   /* a plank for a bumper */
    for (const s of [-1, 1]) { const on = c.lamps > 1 || s > 0; disc(b, 25.2, 7.05, s * 6.2, 1.75, 0.9, c.chrome ? CHROME : GREY, c.chrome ? CHROME : GREY); if (on) disc(b, 25.9, 7.05, s * 6.2, 1.4, 0.45, lens(c)); else { disc(b, 25.9, 7.05, s * 6.2, 1.4, 0.3, '#15121b'); b.at(26.3, 7.05, s * 6.2, 0, 1, 0.8).box(0, -1.7, 0, 0.2, 3.4, 0.7, STEEL).up().at(26.35, 7.05, s * 6.2, 0, 1, -0.7).box(0, -1.7, 0, 0.2, 3.4, 0.7, STEEL).up(); } }
  }
];
const TAIL = [
  /* three upright lights on each side */
  (b, c, main, low) => {
    b.grain(0, 0).box(-23.4, 6.6, 0, 0.5, 3.2, 14.6, c.chrome ? DARK : shade(low, 0.7)); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const gone = !c.chrome && s < 0 && k === 1; b.box(-23.75, 6.8, s * (3.4 + k * 1.75), 0.4, 2.8, 1.3, c.chrome ? CHROME : GREY).box(-24, 7.05, s * (3.4 + k * 1.75), 0.35, 2.3, 0.85, gone ? '#5a2430' : c.glow ? '#ff3b4e' : '#d8283c'); }
    if (c.chrome) { b.box(-24.3, 4.1, 0, 1.4, 1.5, 17, CHROME); for (const s of [-1, 1]) b.at(-23.4, 4.1, s * 8.8, s * 0.62).box(0, 0, 0, 1.3, 1.5, 3, CHROME).up(); }
  }
];
/* its wheels, for paper.js: where they stand, how big, what is in the middle. 'odd': one of the four belongs to Grandpa's wheelbarrow */
const HUB = { odd: '#9a6a3e', steel: STEEL, rally: CHROME, slick: GOLD };
const carWheels = (c) => [-1, 1].reduce((L, s) => L.concat([{ x: 14.6, z: s * (8.7 + (c.wide ? 0.6 : 0)), r: c.wheels === 'odd' && s > 0 ? 3.5 : c.wheels === 'slick' ? 4.9 : 4.6, w: c.wheels === 'slick' ? 4.6 : 3.8, front: true, odd: c.wheels === 'odd' && s > 0 }, { x: -13.2, z: s * (8.6 + (c.wide ? 0.6 : 0)), r: c.wheels === 'slick' ? 5.4 : 4.9, w: c.wheels === 'slick' ? 5.4 : 4.2 }]), []);
let cfg = {};
function carSet(c) { cfg = c; R.SPEC.lapcar = { len: 50, wid: 21, w: carWheels(c), hub: HUB[c.wheels] || STEEL, plate: ['TIME', -24.9, 5.2, GOLD, 6.4] }; P.forget('lapcar'); }
R.MAKE.lapcar = (b) => car(b, cfg); P.SEAT.lapcar = { x: -1.8, y: 11.2, s: 0.8, r: 0.94 }; P.WHO.lapcar = P.WHO.kinan;
carSet({ rust: 0.7, wheels: 'odd', hood: 0, lamps: 1 });
return { car, carSet, shade };
};
