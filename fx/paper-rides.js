/* PAPER 3D, Family Kart (2026-12-25): the five rides as folded card models, the road as a sharp strip of card, and what stands along it.
   Looks only: how fast, how wide and who hits whom is in index.html. x runs forwards, y up, z to the side; about one unit is one unit of the track. */
window.KV_PAPER_RIDES = function (K) {
'use strict';
const { T, G, Batch, canvas, texOf, paper, seed, CREAM, INK, PI, TAU } = K;
const RED = '#e8364b', GOLD = '#f6c445', DARK = '#2b2733', GLASS = '#2f4570', GLASS2 = '#4a6a9c', STEEL = '#c3c9d3', GREY = '#8d94a0';
/* a card shape cut from the side and folded: P its outline (convex, counter-clockwise), w wide, its long edges cut off by v */
function prism(b, P, w, v, col, side, z = 0) {
  const n = P.length, cx = P.reduce((a, p) => a + p[0], 0) / n, cy = P.reduce((a, p) => a + p[1], 0) / n, z1 = w / 2 - v, z2 = w / 2, c = (i) => (Array.isArray(col) ? col[i % col.length] : col), s = side || c(0);
  const I = P.map((p) => { const dx = cx - p[0], dy = cy - p[1], l = Math.hypot(dx, dy) || 1, k = Math.min(v * 1.2, l * 0.5) / l; return [p[0] + dx * k, p[1] + dy * k]; }), at = (p, q) => [p[0], p[1], z + q];
  for (let i = 0; i < n; i++) { const a = P[i], e = P[(i + 1) % n], a2 = I[i], e2 = I[(i + 1) % n]; b.quad(at(a, -z1), at(e, -z1), at(e, z1), at(a, z1), c(i)); if (v > 0) { b.quad(at(a, z1), at(e, z1), at(e2, z2), at(a2, z2), s); b.quad(at(e, -z1), at(a, -z1), at(a2, -z2), at(e2, -z2), s); } }
  for (let i = 1; i < n - 1; i++) { b.tri(at(I[0], z2), at(I[i], z2), at(I[i + 1], z2), s); b.tri(at(I[0], -z2), at(I[i + 1], -z2), at(I[i], -z2), s); } return b;
}
const rr = (x0, y0, x1, y1, r) => [[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r]];
const lying = (b, x, y, z, f) => { b.at(x, y, z, 0, 1, 0, -PI / 2); f(b); b.up(); };   /* a tube that points forwards */
const lamp2 = (b, x, y, z, c, w = 3, h = 2.4) => { for (const s of [-1, 1]) b.box(x, y, s * z, 1, h, w, c); };
const MAKE = {
  /* Kinan: a red go-kart, a wing at the back, two pipes and his balloon */
  kinan(b) {
    prism(b, rr(-14, 2.4, 12, 4.6, 0.8), 13, 0.8, DARK); prism(b, [[3, 2.6], [17, 2.4], [19.5, 4], [17.5, 6], [3, 9]], 12.5, 2.4, RED, '#d22c42'); b.quad([4, 9.1, 2], [17.2, 6.3, 1.4], [17.2, 6.3, -1.4], [4, 9.1, -2], CREAM);
    for (const s of [-1, 1]) { prism(b, [[-8, 2.6], [7, 2.6], [8, 4.6], [5, 7.6], [-7, 8.4], [-9, 6]], 4.4, 1.2, RED, '#d22c42', s * 8.4); b.box(-1, 4, s * 10.7, 7, 2.2, 0.4, GOLD); prism(b, rr(-17, 13, -11.5, 18, 1.4), 1.4, 0.4, GOLD, GOLD, s * 11.4); b.box(-12.6, 6, s * 5.4, 1.6, 8, 1.6, DARK); lying(b, -19, 6, s * 3.2, (q) => q.tube(0, 0, 0, 1.9, 1.5, 8, 8, STEEL, INK)); }
    prism(b, rr(-8.5, 4, -5, 13, 1.4), 11, 1.4, '#3a3344'); prism(b, rr(-15, 4, -8.5, 9, 1.4), 9, 1.2, GREY, STEEL); for (let k = 0; k < 3; k++) b.box(-14 + k * 2, 9, 0, 1, 1.4, 7, DARK);
    prism(b, [[-17.4, 13.8], [-11, 13], [-11, 14.2], [-17.4, 15.4]], 21, 0.4, RED); prism(b, rr(20, 2.4, 21.6, 4.4, 0.6), 15, 0.6, GOLD); b.box(6, 8, 0, 1.4, 5, 1.4, DARK); b.at(4.6, 13, 0, 0, 1, 0, 0.9).tube(0, 0, 0, 3.2, 3.2, 0.9, 10, DARK, DARK).up();
    b.box(-15, 9, 9, 0.5, 21, 0.5, CREAM).ball(-15, 34.5, 9, 5.2, '#ff6fae', 10, 1.12).tube(-15, 28, 9, 0.9, 0.2, 1.4, 5, '#ff6fae');
  },
  /* Shad: a silver SUV with a ladder, planks and an orange toolbox on the roof */
  shad(b) {
    prism(b, rr(-18, 3.4, 18, 11.4, 2.6), 20, 2.4, ['#a9afb9', '#d6dbe3', '#d6dbe3', '#d6dbe3', '#e3e7ed', '#d6dbe3', '#d6dbe3', '#b9bfc8'], '#c5cad3'); prism(b, [[-17.4, 11.2], [11, 11.2], [5, 18.4], [-15.8, 18.4]], 18, 2.4, GLASS, GLASS2); prism(b, rr(-16, 17.8, 5, 19.6, 0.7), 16, 0.7, '#e3e7ed');
    for (const s of [-1, 1]) { for (const x of [-15, -5.6]) b.at(x, 11, s * 8.9, 0, 1, s * -0.22).box(0, 0, 0, 1.6, 7.6, 0.8, '#d6dbe3').up(); b.box(-3, 7.4, s * 10, 30, 0.8, 0.5, GREY); for (const x of [-9, 1]) b.box(x, 9, s * 10.1, 2.4, 0.8, 0.6, DARK); prism(b, rr(-1, 3.4, 1, 4.6, 0.4), 1, 0.3, DARK, DARK, s * 10.2); b.box(-5.5, 19.6, s * 7, 19, 1.2, 0.9, DARK); b.box(-5.6, 21.4, s * 3 - 3.4, 20, 1, 1, GOLD); }
    for (let k = 0; k < 6; k++) b.box(-14 + k * 3.4, 21.4, -3.4, 0.9, 0.9, 6, GOLD); prism(b, rr(-14, 20.4, -7, 24.4, 1), 5.4, 0.8, '#ff8a3d', '#ff8a3d', 5); b.box(-10.5, 24.4, 5, 3.4, 1, 0.8, DARK);
    prism(b, rr(-20, 3, -17.4, 6.4, 0.9), 20.4, 1, DARK); prism(b, rr(17.4, 3, 20, 6.4, 0.9), 20.4, 1, DARK); lamp2(b, -18.2, 7.2, 7.6, RED, 3, 3.4); lamp2(b, 18.2, 7.4, 7.2, '#fff3c4', 4, 2.4); b.box(18.3, 7.2, 0, 0.8, 2.6, 8, DARK);
  },
  /* Chenoa: a city bus with a blue belt, big windows and a bike in front */
  chenoa(b) {
    prism(b, rr(-22, 3, 22, 18.6, 3), 18, 2.4, ['#c9ced6', '#f4f4f0', '#f4f4f0', '#f4f4f0', '#ffffff', '#f4f4f0', '#f4f4f0', '#f4f4f0'], '#ecece8'); prism(b, rr(-22.4, 4, 22.4, 7.4, 0.5), 18.6, 0.8, '#2f5fb3'); prism(b, rr(-22.3, 7.4, 22.3, 8.6, 0.4), 18.4, 0.6, '#6fb8e8');
    for (const s of [-1, 1]) { for (let k = 0; k < 6; k++) prism(b, rr(-18.4 + k * 6, 10, -13.4 + k * 6, 15.6, 0.9), 0.8, 0.2, k % 2 ? GLASS : GLASS2, k % 2 ? GLASS : GLASS2, s * 8.9); if (s > 0) for (const x of [-4, 14]) b.box(x, 4, 9.2, 5, 11.6, 0.6, '#3a5a94'); lying(b, 23.6, 6, s * 4.6, () => 0); b.at(25, 7, s * 4.6, 0, 1, PI / 2).tube(0, -0.4, 0, 3.4, 3.4, 0.8, 10, INK, STEEL).up(); }
    b.box(25, 9, 0, 0.8, 0.8, 9, RED).box(23.4, 3.4, 0, 4, 0.7, 12, GREY); prism(b, rr(21.6, 9.4, 22.8, 16, 0.5), 14, 0.6, GLASS, GLASS); prism(b, rr(-22.9, 10.6, -21.6, 15.4, 0.5), 11.4, 0.6, GLASS, GLASS); lamp2(b, -22.4, 8.8, 7, RED, 2, 3.4); lamp2(b, 22.6, 4.6, 6.6, '#fff3c4', 3, 2); prism(b, rr(-21, 18.6, -9, 20.4, 0.7), 9, 0.8, STEEL); b.box(22.2, 16.2, 0, 0.8, 1.8, 10, '#ffb02e');
  },
  /* Mom: a washer and a dryer side by side, a dishwasher for a nose and a basket of laundry */
  mom(b) {
    prism(b, rr(-17, 3, 17, 6.2, 1), 18, 1, GREY, STEEL); prism(b, rr(5, 6, 17.4, 14, 2), 18, 2, ['#c3c9d3', '#eef1f5', '#eef1f5', '#ffffff', '#ffffff', '#eef1f5'], '#dfe3e9'); b.box(17.4, 11.4, 0, 0.8, 1.6, 14, DARK).box(17.6, 9, 0, 1.2, 1, 10, STEEL);
    for (const s of [-1, 1]) {
      const z = s * 5.2; prism(b, rr(-17.4, 6, -5, 20, 1.6), 9.8, 1.2, ['#dfe3e9', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff'], '#eef1f5', z); b.box(-17.6, 17, z, 0.8, 2, 8, s < 0 ? '#6fb8e8' : '#ff9cc6'); for (const k of [-2.4, 0]) b.box(-18.2, 17.4, z + k, 0.8, 1.1, 1.1, DARK);
      lying(b, -18.6, 11.4, z, (q) => { q.tube(0, 0, 0, 3.9, 3.9, 1.6, 14, STEEL, STEEL); }); b.at(-18.6, 11.4, z, 0, 1, 0, PI / 2).tube(0, 0, 0, 3, 3, 0.7, 12, s < 0 ? '#4f97e0' : '#5a4a6a', s < 0 ? '#4f97e0' : '#5a4a6a').up();
      for (let k = 0; k < 5; k++) { const a = k * 1.3 + s; b.box(-19.5, 10.8 + Math.sin(a) * 1.6, z + Math.cos(a) * 1.6, 0.5, 1.3, 1.3, [RED, GOLD, '#5be37a', '#ff9cc6', CREAM][k]); }
    }
    prism(b, [[7, 14], [14, 14], [15.6, 18], [5.4, 18]], 10, 0.8, '#e0a860', '#c98f48'); for (let k = 0; k < 7; k++) b.ball(7 + (k * 5 % 8), 18.2 + k % 2, -3.6 + k * 1.2, 2.2, [RED, '#6fc8ff', GOLD, '#fff', '#a86fe0', '#5be37a', '#ff9cc6'][k], 6); lamp2(b, 17.4, 6.6, 7, '#fff3c4', 2.4, 2); lamp2(b, -17.4, 6.4, 7.6, RED, 2, 1.6);
  },
  /* Dad: a grey cab, a big yellow tank, a hose rolled up on its side */
  dad(b) {
    prism(b, rr(-20, 3, 20, 5.8, 0.8), 13, 0.8, DARK); prism(b, [[6, 5], [20, 5], [21, 7], [20.4, 11], [17.4, 17.4], [6, 17.4]], 18, 2.2, ['#666c76', '#9aa1ab', '#9aa1ab', GLASS, '#aab0ba', '#8a9099'], '#8f959f'); for (const s of [-1, 1]) { prism(b, [[9, 11], [17, 11], [15.4, 15.8], [9, 15.8]], 0.8, 0.2, GLASS2, GLASS2, s * 9); b.box(12, 17.4, s * 5.6, 2.4, 2, 2.4, '#ff9d2e'); b.tube(6.4, 6, s * 8, 1, 1, 15, 8, STEEL, INK); }
    lying(b, -19, 12, 0, (q) => { q.tube(0, 0, 0, 7.6, 7.6, 23.6, 16, [GOLD, '#f2b832'], '#c99a1e'); for (const y of [2, 10, 18.6]) q.tube(0, y, 0, 8.1, 8.1, 1.6, 16, CREAM, CREAM); }); b.at(-19, 12, 0, 0, 1, 0, PI / 2).tube(0, 0, 0, 7.6, 5.2, 1.8, 16, '#e2a92a', '#c98f1e').tube(0, 1.8, 0, 2.6, 2.6, 0.8, 10, STEEL, DARK).up();
    for (let k = 0; k < 4; k++) b.at(-19.9, 12, 0, 0, 1, k * PI / 4).box(0, -4.6, 0, 0.9, 9.2, 0.7, DARK).up(); lying(b, -15, 20.6, 0, (q) => q.tube(0, 0, 0, 1.6, 1.6, 26, 8, ['#5b6275', '#4b5266'], INK));
    b.at(-6, 8, 8.4, 0, 1, PI / 2); for (let k = 0; k < 3; k++) b.tube(0, k * 0.9, 0, 4.4 - k, 4.4 - k, 0.9, 12, ['#3f8fe8', '#2f6fc4'], '#2f6fc4'); b.up(); lamp2(b, -20.2, 4.4, 7, RED, 3, 2); lamp2(b, 21, 6.6, 6.6, '#fff3c4', 3, 2.2); b.box(21, 6.4, 0, 0.8, 3, 7, STEEL);
  }
};
const W4 = (xf, xb, z, r, w) => [-1, 1].reduce((L, s) => L.concat([{ x: xf, z: s * z, r, w, front: true }, { x: xb, z: s * z, r, w }]), []);
const SPEC = {
  kinan: { len: 40, wid: 26, w: [-1, 1].reduce((L, s) => L.concat([{ x: 13, z: s * 9.4, r: 4, w: 4.4, front: true }, { x: -12, z: s * 10.4, r: 5.4, w: 5.8 }]), []), hub: GOLD, plate: ['KINAN', -19, 4, RED, 11] },
  shad: { len: 40, wid: 21, w: W4(11, -11, 9, 4.8, 4), hub: '#e3e7ed', plate: ['SHAD', -20.2, 7.6, '#ff8a3d', 9] },
  chenoa: { len: 46, wid: 19, w: W4(13, -13, 8, 4.4, 3.6), hub: STEEL, plate: ['CHENOA', -22.7, 5.6, '#5be37a', 11] },
  mom: { len: 38, wid: 19, w: W4(11, -11, 8.4, 4.4, 3.8), hub: '#ff9cc6', plate: ['MOM', -17.6, 4.4, '#f39ac0', 8] },
  dad: { len: 42, wid: 19, w: W4(13, -9, 8, 4.8, 4).concat(W4(-16, -16, 8, 4.8, 4).filter((q) => !q.front)), hub: STEEL, plate: ['DAD', -20.6, 5.2, '#6fc8ff', 8] }
};
function plate(q) { const c = canvas(56, 18, (g) => { g.fillStyle = CREAM; g.fillRect(0, 0, 56, 18); g.fillStyle = q[3]; g.fillRect(0, 0, 56, 3); g.fillStyle = INK; g.font = 'bold 13px "Pixelify Sans",monospace'; g.textAlign = 'center'; g.fillText(q[0], 28, 14.5, 52); }), m = new T.Mesh(new T.PlaneGeometry(q[4], q[4] * 18 / 56), paper({ map: texOf(c), grain: 0.1 })); m.rotation.y = -PI / 2; m.position.set(q[1], q[2], 0); return m; }

/* ---------- the road: a sharp strip of its own ---------- */
function roadTex(th, wide) {
  const N = 512, L = 192, c = canvas(N, N, (g) => {
    const r = seed(41), u = N / wide, v = N / L; g.fillStyle = th.road[0]; g.fillRect(0, 0, N, N); if (th.bands) th.bands.forEach((q, k) => { g.fillStyle = q; g.fillRect(k * N / th.bands.length, 0, N / th.bands.length + 1, N); });
    const spot = (n, a, f) => { g.globalAlpha = a; for (let k = 0; k < n; k++) { g.fillStyle = f(k); g.fillRect(Math.floor(r() * 128) * 4, Math.floor(r() * 128) * 4, 4 + (r() < 0.4 ? 4 : 0), 4); } g.globalAlpha = 1; }; spot(th.bands ? 300 : 900, th.bands ? 0.16 : 0.8, (k) => (th.bands ? (k % 2 ? '#fff' : '#000') : th.road[1 + k % 2]));
    for (const f of [0.3, 0.7]) { const q = g.createLinearGradient((f - 0.09) * N, 0, (f + 0.09) * N, 0); q.addColorStop(0, 'rgba(20,10,30,0)'); q.addColorStop(0.5, 'rgba(20,10,30,.15)'); q.addColorStop(1, 'rgba(20,10,30,0)'); g.fillStyle = q; g.fillRect((f - 0.09) * N, 0, 0.18 * N, N); }   /* where everybody drives */
    if (th.sprinkles) for (let k = 0; k < 70; k++) { g.save(); g.translate(r() * N, r() * N); g.rotate(r() * 6); g.fillStyle = [GOLD, '#6fc8ff', '#5be37a', '#ffffff', RED][k % 5]; g.fillRect(0, 0, 14, 5); g.restore(); }
    g.fillStyle = CREAM; g.globalAlpha = 0.92; for (const x of [5, wide - 7.4]) g.fillRect(x * u, 0, 2.4 * u, N); g.globalAlpha = 1; g.fillStyle = th.lane || CREAM; g.globalAlpha = th.lane ? 1 : 0.55; for (let k = 0; k < 4; k++) g.fillRect(N / 2 - 1.6 * u, (k * 48 + 8) * v, 3.2 * u, 26 * v); g.globalAlpha = 1;
  }); const t = texOf(c); t.wrapT = T.RepeatWrapping; return t;
}
/* ---------- along the road: little things on the ground, flags over it, arrows in the bends ---------- */
const TINY = {
  grass: (B, r) => { const c = r() < 0.5 ? '#4fa545' : '#77c763'; for (let k = 0; k < 4; k++) { const a = r() * TAU, x = Math.cos(a) * 1.6, z = Math.sin(a) * 1.6; B.tri([x - 1, 0, z], [x + 1, 0, z], [x * 1.8, 5 + r() * 3, z * 1.8], c).tri([x + 1, 0, z], [x - 1, 0, z], [x * 1.8, 5, z * 1.8], c); } if (r() < 0.4) B.box(0, 0, 0, 0.6, 6, 0.6, '#4fa545').box(0, 6, 0, 3, 1.4, 3, [GOLD, '#ff9cc6', '#fff', RED][r() * 4 | 0]); },
  toys: (B, r) => { const c = [RED, GOLD, '#3f8fe8', '#5be37a', '#ff8a3d'][r() * 5 | 0]; if (r() < 0.5) B.at(0, 0, 0, r() * 6, 1, PI / 2).tube(0, -6, -1.4, 1.4, 1.4, 10, 6, c, c).tube(0, 4, -1.4, 1.4, 0.2, 3, 6, CREAM, c).up(); else B.ball(0, 2, 0, 2.2, [c, CREAM], 6); },
  crumbs: (B, r) => { if (r() < 0.45) B.at(0, 0, 0, r() * 6).box(0, 0, 0, 4.4, 4, 4.4, '#ffffff').up(); else B.at(0, 0, 0, r() * 6).box(0, 0, 0, 5, 1.6, 3, '#d99a55').box(5, 0, 2, 2.4, 1.4, 2, '#c98440').up(); },
  studs: (B, r) => { const c = [RED, GOLD, '#3f8fe8', '#5be37a'][r() * 4 | 0]; B.at(0, 0, 0, r() * 6).box(0, 0, 0, 8, 4, 4.4, c); for (const s of [-1, 1]) B.tube(s * 2, 4, 0, 1.3, 1.3, 1, 6, c); B.up(); },
  snow: (B, r) => { if (r() < 0.75) { const q = 2.4 + r() * 3; B.ball(0, 0, 0, q, ['#ffffff', '#eaf2fb'], 6, 0.6); } else B.box(0, 0, 0, 0.8, 5, 0.8, '#7a5236').at(0, 3, 0, r() * 6, 1, 0, 0.8).box(0, 0, 0, 0.7, 4, 0.7, '#7a5236').up().ball(0, 6, 0, 1.2, RED, 6); },
  sweets: (B, r) => { const c = ['#ff6fae', '#6fc8ff', GOLD, '#5be37a', '#a86fe0'][r() * 5 | 0]; if (r() < 0.6) B.ball(0, 0.6, 0, 2.8, [c, CREAM], 6, 0.8); else B.box(0, 0, 0, 0.6, 6, 0.6, CREAM).at(0, 8, 0, r() * 6, 1, PI / 2).tube(0, -0.6, 0, 2.8, 2.8, 1.2, 10, [c, CREAM], c).up(); }
};
const TINYOF = { bedroom: 'toys', kitchen: 'crumbs', lego: 'studs', snow: 'snow', playground: 'grass', cake: 'sweets' };
function roadside(B, tr, path, near, hy, over) {
  const r = seed(path.len | 0), put = TINY[TINYOF[tr.theme] || 'grass'], half = tr.width / 2, step = G.lv > 1 ? 24 : 46; B.grain(0, 0);
  for (let s = 20; s < path.len; s += step) for (const d of [-1, 1]) { const q = G.kartPointAt(path, s + r() * step, d * (half + 15 + r() * 40)); if (near(q.x, q.y) < half + 12) continue; B.at(q.x, 0, q.y, r() * TAU, 0.8 + r() * 0.5); put(B, r); B.up(); }
  /* strings of flags from side to side, high over the road: whoever drives, however far they jump, the camera goes under them and never through (2026-12-25:
     they hung as high as the camera, so on a phone a flag lay over your own ride). over: how high the camera can be over the road (paper.js); on a hill
     it looks over the road ahead, so there they hang that much higher, or a little further along where the road is flatter */
  const C = tr.theme === 'snow' ? [RED, CREAM, '#2f8f5a'] : tr.theme === 'cake' ? ['#ff6fae', CREAM, '#6fc8ff'] : [RED, GOLD, '#3f8fe8', '#5be37a'];
  for (const f of [0.14, 0.29, 0.46, 0.6, 0.73, 0.9]) {
    const w = half + 15; let best = null;
    for (const d of [0, 40, -40, 80, -80, 120, -120]) {
      const s = f * path.len + d, at = (q) => G.kartPointAt(path, s, q * w), ends = [-1, 1].map(at); if (ends.some((e) => near(e.x, e.y) < half + 10)) continue;
      let low = Infinity, top = 0; for (let k = -4; k <= 4; k++) { const e = at(k / 4); low = Math.min(low, hy(e.x, e.y)); } for (let k = -50; k <= 150; k += 10) for (const q of [-half, 0, half]) { const e = G.kartPointAt(path, s + k, q); top = Math.max(top, hy(e.x, e.y)); }
      if (!best || top - low < best.up - 8) best = { s, up: Math.max(0, top - low) }; if (best.up < 8) break;
    }
    if (!best) continue; const q = G.kartPointAt(path, best.s, 0), high = over + best.up + 22, seg = (high + 1) / 8; B.at(q.x, 0, q.y, -q.a);
    for (const d of [-1, 1]) { B.box(0, 0, d * w, 6, 3, 6, DARK); for (let k = 0; k < 8; k++) B.tube(0, 3 + k * seg, d * w, 2, 2, seg, 7, k % 2 ? CREAM : C[0]); B.ball(0, high + 5, d * w, 3.4, GOLD, 6); }
    const n = Math.round(w / 6.5), y = (t) => high - Math.sin(t * PI) * 10; for (let k = 0; k < n; k++) { const a = k / n, b = (k + 1) / n, za = -w + 2 * w * a, zb = -w + 2 * w * b, m = (za + zb) / 2, c = C[k % C.length], ym = (y(a) + y(b)) / 2 - 12; B.tri([0, y(b), zb], [0, y(a), za], [0, ym, m], c).tri([0, y(a), za], [0, y(b), zb], [0, ym, m], c).quad([0.3, y(a) - 0.5, za], [0.3, y(b) - 0.5, zb], [0.3, y(b) + 0.5, zb], [0.3, y(a) + 0.5, za], CREAM).quad([-0.3, y(b) - 0.5, zb], [-0.3, y(a) - 0.5, za], [-0.3, y(a) + 0.5, za], [-0.3, y(b) + 0.5, zb], CREAM); } B.up();
  }
  /* arrow boards on the outside of the sharp bends */
  let last = -999; for (let s = 0; s < path.len; s += 30) { const a = G.kartPointAt(path, s - 45, 0).a, b = G.kartPointAt(path, s + 45, 0).a, t = Math.atan2(Math.sin(b - a), Math.cos(b - a)); if (Math.abs(t) < 0.62 || s - last < 58) continue; const d = t > 0 ? -1 : 1, q = G.kartPointAt(path, s, d * (half + 48)); if (near(q.x, q.y) < half + 34) continue; last = s;
    B.at(q.x, 0, q.y, -q.a - d * 0.45); for (const z of [-9, 9]) B.box(0, 0, z, 1.8, 12, 1.8, DARK); B.box(0, 11, 0, 2, 17, 30, RED).box(0, 9.6, 0, 1.6, 1.4, 31, CREAM).box(0, 28, 0, 1.6, 1.4, 31, CREAM); for (const k of [-9, 0, 9]) { const z = k, e = d > 0 ? -1 : 1, P = (u, v) => [-1.15, 19.5 + v, z + u * e], Q = (p, q2, r2, t2) => (e > 0 ? B.quad(p, q2, r2, t2, CREAM) : B.quad(t2, r2, q2, p, CREAM)); Q(P(-3, 6), P(0.6, 6), P(4, 0), P(0.4, 0)); Q(P(0.4, 0), P(4, 0), P(0.6, -6), P(-3, -6)); } B.up(); }
}
return { MAKE, SPEC, plate, roadTex, roadside, tile: 192 };
};
