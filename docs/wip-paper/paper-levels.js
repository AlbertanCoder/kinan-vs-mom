/* PAPER 3D, the levels (2026-12-25, Shad: "in a like kind of a Paper Mario kind of theme ... giving a remastered look to the rest of the original"):
   Worlds 1 to 15 as a little theatre of cut paper. It only LOOKS at the game: every jump, enemy and prize is decided by the same code as before.
   How: the line where Kinan walks (z = 0) is EXACTLY where the old picture has it, one game pixel is one unit. The ground, the bricks and the
   shelves are real card with depth, and behind them stands the place, built out of paper. Everybody and everything else is still drawn by
   index.html, on an empty picture: that picture stands in this world as a cut-out sheet, with a cream rim round everybody and real shadows.
   K is the kit of fx/paper.js, W_ the worlds, BR the furniture of the brawl's stages. */
window.KV_PAPER_LEVELS = function (K, W_, BR) {
'use strict';
const { T, G, V, Batch, canvas, texOf, paper, lit, glow, seed, clamp, lerp, CREAM, INK, PI, TAU } = K, D_ = W_.deco, F_ = BR.F_, L_ = BR.L_, pick = W_.pick, TOY = W_.TOY, TS = 16, ROWS = 15;
const ZB = -46, ZF = 8, CH = 16, ZW = -330;   /* the ground goes from ZB to ZF; it is built in pieces CH blocks wide; a room's back wall is at ZW */
const single = W_.single;
const c1 = new T.Color(), c2 = new T.Color(), mix = (a, b, t) => '#' + c1.set(a).lerp(c2.set(b), t).getHexString();

/* ---------- the sheet everybody is on ---------- */
const sheetVS = 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/* a clear pixel beside a painted one is the cream rim of the paper; what is half clear (a glow, a shadow, smoke) gets none */
const sheetFS = 'varying vec2 u;uniform sampler2D t,k;uniform vec2 px;uniform float rim;uniform vec3 cream;vec4 at(vec2 p){return texture2D(t,(floor(p/px)+.5)*px);}void main(){vec4 c=at(u);float a=0.;'
  + 'if(c.a<.9&&texelFetch(k,ivec2(u/px)/8,0).r>.5){for(int i=0;i<12;i++){float q=float(i)*.5236;a=max(a,step(.9,at(u+vec2(cos(q),sin(q))*px*rim).a));}}'
  + 'gl_FragColor=c+a*(1.-c.a)*vec4(cream,1.);if(gl_FragColor.a<.004)discard;}';
function sheet(cv, order, rim) {
  const t = new T.CanvasTexture(cv); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.premultiplyAlpha = true; t.colorSpace = T.NoColorSpace;
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ vertexShader: sheetVS, fragmentShader: sheetFS, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: t }, px: { value: new T.Vector2() }, rim: { value: rim }, cream: { value: new T.Vector3(0.965, 0.93, 0.85) } } }));
  /* where on the sheet anything is painted, a small map (1 for 8 by 8 pixels): the rim is only looked for there (12 looks a pixel is a lot for a phone) */
  const k = new T.WebGLRenderTarget(1, 1, { depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), ks = new T.Scene(), kq = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: t } }, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;void main(){ivec2 p=ivec2(gl_FragCoord.xy)*8,z=textureSize(t,0)-1;float a=0.;for(int y=-1;y<9;y++)for(int x=-1;x<9;x++)a=max(a,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),z),0).a);gl_FragColor=vec4(step(.9,a));}' }));
  kq.frustumCulled = false; ks.add(kq); m.material.uniforms.k = { value: k.texture };
  m.frustumCulled = false; m.renderOrder = order; return { m, t, k, ks, bin() { t.dispose(); k.dispose(); for (const q of [m, kq]) { q.geometry.dispose(); q.material.dispose(); } } };
}
/* the glow round candles, lamps and sparks: light added to the card behind everybody (80 at most, one draw) */
const GLOWS = 80, rgbs = new Map();
function rgb(c) {
  let q = rgbs.get(c); if (q) return q; const m = /rgba?\(([^)]+)\)/.exec(c); if (m) { const a = m[1].split(',').map(Number); q = [a[0] / 255, a[1] / 255, a[2] / 255, a[3] == null ? 1 : a[3]]; } else { const n = new T.Color().setStyle(c, T.LinearSRGBColorSpace); q = [n.r, n.g, n.b, 1]; }
  if (rgbs.size > 200) rgbs.clear(); rgbs.set(c, q); return q;
}
function glows() {
  const g = new T.BufferGeometry(), P = new Float32Array(GLOWS * 12), C = new Float32Array(GLOWS * 12), U = new Float32Array(GLOWS * 8), I = []; for (let i = 0; i < GLOWS; i++) { U.set([-1, -1, 1, -1, 1, 1, -1, 1], i * 8); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
  const at = (n, a, k) => { const q = new T.BufferAttribute(a, k); g.setAttribute(n, q); return q; }, p = at('position', P, 3), c = at('color', C, 3); at('uv', U, 2); g.setIndex(I); p.setUsage(T.DynamicDrawUsage); c.setUsage(T.DynamicDrawUsage);
  const m = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: 'attribute vec3 color;varying vec2 u;varying vec3 c;void main(){u=uv;c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;varying vec3 c;void main(){float d=max(0.,1.-length(u));gl_FragColor=vec4(c*(d*d*.75+pow(d,6.)*.5),1.);}', transparent: true, blending: T.AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: false }));
  m.frustumCulled = false; m.renderOrder = 0;
  return { m, set(list, x0, y1) { let n = 0; for (let i = 0; i < list.length && n < GLOWS; i += 5) { const X_ = x0 + list[i], Y = y1 - list[i + 1], r = list[i + 2] * (list[i + 2] < 14 ? 2.1 : 1.7), q = rgb(list[i + 3]), a = Math.min(1, q[3] * list[i + 4] * (list[i + 2] < 14 ? 1.35 : 1)) * 0.8; if (!(r > 0) || !(a > 0)) continue; P.set([X_ - r, Y - r, 0, X_ + r, Y - r, 0, X_ + r, Y + r, 0, X_ - r, Y + r, 0], n * 12); for (let k = 0; k < 4; k++) { C[n * 12 + k * 3] = q[0] * a; C[n * 12 + k * 3 + 1] = q[1] * a; C[n * 12 + k * 3 + 2] = q[2] * a; } n++; } g.setDrawRange(0, n * 6); m.visible = n > 0; p.needsUpdate = c.needsUpdate = true; } };
}
/* its shadow: the same picture, seen only by the sun */
function shade(t) {
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); m.castShadow = true; m.frustumCulled = false;
  m.customDepthMaterial = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: sheetVS, fragmentShader: '#include <packing>\nvarying vec2 u;uniform sampler2D t;void main(){if(texture2D(t,u).a<.85)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}', uniforms: { t: { value: t } } });
  return m;
}

/* ---------- the ground, the bricks, the shelves ---------- */
/* what of the level's blocks is made of card here; the rest of them the game paints on the sheet, as before */
const hard = (L, x, i) => { if (x < 0 || x >= L.w) return true; const t = i < 0 ? 0 : L.g[i]; return t >= 1 && t <= 6; };
/* a hidden gift wears the wall's look where it is set in a wall or a ceiling (as in the old picture); in the open air only its glint shows, on the sheet */
const isWall = (L, i) => { const t = L.g[i]; if (t === 1) return true; if (t !== 3 || !L.hiddenGifts || !L.hiddenGifts.has(i)) return false; const x = i % L.w; return hard(L, x - 1, i - 1) || hard(L, x + 1, i + 1) || hard(L, x, i - L.w); };
const secret = (L, i) => L.g[i] === 3 && L.hiddenGifts && L.hiddenGifts.has(i);
const mine = (t) => t === 1 || t === 2 || t === 3 || t === 4 || t === 7 || t >= 10 && t <= 13;
function piece(X, c) {
  const c0 = c, { L, th, pl } = X, up = L.up | 0, w = L.w, x0 = c * CH, x1 = Math.min(w, x0 + CH), b = new Batch(), m = (ZB + ZF) / 2, d = ZF - ZB, r = seed(77 + c * 31), low = X.low;
  const raw = (x, y) => (x < 0 || x >= w || y < -up || y >= ROWS ? 0 : L.g[(y + up) * w + x]), own = (x, y) => { if (y >= ROWS) y = ROWS - 1; return x >= 0 && x < w && y >= -up && isWall(L, (y + up) * w + x); };
  const C = pl.colors || {}, top = C.top || th.top, gr = C.ground || th.ground, br = C.brick || th.brick || '#c2603f', side = mix(gr, '#1b1220', 0.3), gone = new Set();
  /* the body: as few big blocks as possible, darker the deeper */
  for (let y = -up; y < ROWS; y++) for (let x = x0; x < x1; x++) {
    if (!own(x, y) || gone.has(y * 4096 + x)) continue; let f = x; while (f + 1 < x1 && own(f + 1, y) && !gone.has(y * 4096 + f + 1)) f++;
    let e = y; grow: while (e + 1 < ROWS) { for (let q = x; q <= f; q++) if (!own(q, e + 1) || gone.has((e + 1) * 4096 + q)) break grow; e++; }
    for (let k = y; k <= e; k++) for (let q = x; q <= f; q++) gone.add(k * 4096 + q);
    const W = (f - x + 1) * TS, cx = (x + f + 1) / 2 * TS, bot = e === ROWS - 1 ? -(ROWS * TS + low) : -(e + 1) * TS;
    const X0 = cx - W / 2, X1 = cx + W / 2, Y1 = -y * TS, dn = e === ROWS - 1 ? 0.55 : 0.86, o4 = [dn, dn, 1, 1]; b.grain(4, 0.05); b.flat = 1; b.quad([X0, bot, ZF], [X1, bot, ZF], [X1, Y1, ZF], [X0, Y1, ZF], gr, o4);
    if (e < ROWS - 1) b.quad([X0, bot, ZB], [X1, bot, ZB], [X1, bot, ZF], [X0, bot, ZF], side);
    for (const [q, xx, s] of [[x - 1, X0, -1], [f + 1, X1, 1]]) for (let k = y; k <= e; k++) { if (own(q, k)) continue; let n = k; while (n < e && !own(q, n + 1)) n++; const a = -k * TS, z = n === e ? bot : -(n + 1) * TS; if (s < 0) b.quad([xx, z, ZB], [xx, z, ZF], [xx, a, ZF], [xx, a, ZB], side, [0.6, dn, 1, 0.8]); else b.quad([xx, z, ZF], [xx, z, ZB], [xx, a, ZB], [xx, a, ZF], side, [dn, 0.6, 0.8, 1]); b.flat = 0; { let k1 = k, z1 = z; while (k1 <= n && raw(q, k1) >= 10 && raw(q, k1) <= 13) k1++; const a1 = -k1 * TS; if (a1 - z1 > 3) b.grain(0, 0).box(xx - s * 0.35, z1, ZF + 0.1, 0.8, a1 - z1 - (k1 === k ? 2 : 0), 0.5, mix(gr, CREAM, 0.5)).grain(4, 0.05); } b.flat = 1; k = n; }
    b.flat = 0;
  }
  for (let y = -up; y < ROWS; y++) for (let x = x0; x < x1; x++) {
    const t = raw(x, y), Y = -(y + 1) * TS;
    if (own(x, y) && !own(x, y - 1)) {   /* the cover: a sheet of coloured paper over the ground, cut in teeth in front */
      const ab = raw(x, y - 1); if (ab >= 10 && ab <= 13) continue; let e = x; const ok = (q) => q < x1 && own(q, y) && !own(q, y - 1) && !(raw(q, y - 1) >= 10 && raw(q, y - 1) <= 13); while (ok(e + 1)) e++;
      const W = (e - x + 1) * TS, cx = (x + e + 1) / 2 * TS, lo = own(x - 1, y) || raw(x - 1, y) >= 10 ? 0 : 1.5, hi = own(e + 1, y) || raw(e + 1, y) >= 10 ? 0 : 1.5, a = cx - W / 2 - lo, z = cx + W / 2 + hi;
      b.flat = 1; b.grain(4, 0.07).box((a + z) / 2, Y + TS - 2.6, m, z - a, 2.8, d + 3, { t: top, s: mix(top, '#1b1220', 0.12), f: top }); b.flat = 0;
      if (pl.planks) for (let q = Math.ceil((a + 3) / pl.planks) * pl.planks; q < z - 3; q += pl.planks) b.grain(0, 0).box(q, Y + TS + 0.02, m - 0.4, 0.55, 0.22, d - 1, mix(top, '#1b1220', 0.3));
      const n = Math.max(2, Math.round((z - a) / 4)); b.grain(0, 0).at(0, Y + TS, ZF + 2.2).card(a, z, n, () => 0, (q) => -4.4 - Math.abs(((q / 8) % 2 + 2) % 2 - 1) * 3.4, 0.9, top).up().box((a + z) / 2, Y + TS + 0.1, ZF + 1.4, z - a, 0.3, 1.1, mix(top, '#ffffff', 0.55));
      if (pl.studs) { b.grain(0, 0); for (let q = x; q <= e; q++) for (const dx of [4, 12]) for (const z of [-34, -22, -10, 1]) b.tube(q * TS + dx, Y + TS + 0.2, z, 2.7, 2.7, 2.2, 7, mix(top, '#ffffff', 0.06), mix(top, '#ffffff', 0.16)); }
      if (own(x, y + 1) && e > x) {   /* corrugated card: the wave between its two sheets shows in front */
        const yy = Y - 13, l2 = own(x - 1, y) && own(x - 1, y + 1) ? 1.5 : 0, r2 = own(e + 1, y) && own(e + 1, y + 1) ? 1.5 : 0, bw = W + l2 + r2, bx = cx + (r2 - l2) / 2; b.flat = 1; b.box(bx, yy, ZF + 0.3, bw, 7, 0.8, '#d9b27a'); for (let q = cx - W / 2 + 4; q < cx + W / 2 - 1; q += 8) b.tri([q - 4, yy + 0.6, ZF + 0.9], [q + 4, yy + 0.6, ZF + 0.9], [q, yy + 6.6, ZF + 0.9], '#9a6a3c'); b.box(bx, yy - 1, ZF + 0.5, bw, 1.2, 1.2, CREAM).box(bx, yy + 6.8, ZF + 0.5, bw, 1.2, 1.2, CREAM); b.flat = 0;
      }
      x = e; continue;
    }
    if (t >= 10 && t <= 13) {   /* a hill */
      const h = (px) => G.lv3.slope(x, y, t, px), a = clamp(h(0), 0, 16), z = clamp(h(16), 0, 16), X0 = x * TS, X1 = X0 + TS;
      b.flat = 1; b.grain(4, 0.05).quad([X0, Y, ZF], [X1, Y, ZF], [X1, Y + z, ZF], [X0, Y + a, ZF], gr).grain(4, 0.07).quad([X0, Y + a + 0.2, ZF + 1.5], [X1, Y + z + 0.2, ZF + 1.5], [X1, Y + z + 0.2, ZB], [X0, Y + a + 0.2, ZB], top); b.flat = 0;
      b.grain(0, 0).at(0, 0, ZF + 2.2).card(X0, X1, 4, (q) => Y + lerp(a, z, (q - X0) / TS) + 0.2, (q) => Y + lerp(a, z, (q - X0) / TS) - 4.4 - Math.abs(((q / 8) % 2 + 2) % 2 - 1) * 3.4, 0.9, top).up();
    } else if (t === 7) {   /* a shelf that hangs on strings */
      let e = x; while (e + 1 < x1 && raw(e + 1, y) === 7) e++; const W = (e - x + 1) * TS, cx = (x + e + 1) / 2 * TS, wd = C.shelf || '#a9743f', l = raw(x - 1, y) === 7 ? 0 : 1, q = raw(e + 1, y) === 7 ? 0 : 1;
      if (!(L.sink)) { b.grain(4, 0.09).box(cx, Y + TS - 5.6, -7, W, 5.4, 30, { t: mix(wd, '#ffe2ae', 0.45), s: mix(wd, '#1b1220', 0.25), f: wd }, 'u').grain(0, 0).box(cx, Y + TS - 1.2, 8.2, W + 0.4, 1.2, 0.8, CREAM).box(cx, Y + TS - 5.8, 8.2, W + 0.4, 1, 0.8, mix(wd, '#1b1220', 0.35));
        if (!up) for (const [on, s] of [[l, -1], [q, 1]]) if (on) b.box(cx + s * (W / 2 - 4), Y + TS, -18, 0.7, 640, 0.7, CREAM).ball(cx + s * (W / 2 - 4), Y + TS + 1, -18, 1.8, '#e8364b', 6); }
      x = e;
    } else if (t === 3 && !own(x, y) && !(L.hiddenGifts && L.hiddenGifts.has((y + up) * w + x))) {   /* a present to hit: a real one, with a bow */
      const fx = (x + 0.5) * TS, R0 = '#d92b45', GO = '#ffcf4a', zz = own(x - 1, y) || own(x + 1, y) ? 4.6 : -1.5; b.grain(4, 0.05).box(fx, Y, zz, 16, 14.6, 15, { t: '#ea4a5e', s: '#b01f38', f: R0 }).grain(0, 0).box(fx, Y - 0.1, zz, 4.4, 14.9, 15.6, GO).box(fx, Y + 5.2, zz, 16.5, 4.4, 15.6, GO).box(fx, Y + 11.6, zz, 17.4, 3.4, 16.6, { t: '#f2596c', s: '#c4253f', f: '#e8384f' }).box(fx, Y + 11.5, zz, 4.6, 3.7, 17, GO);
      for (const s of [-1, 1]) b.at(fx, Y + 15, zz + 3, 0, 1, 0, s * -0.5).box(s * 3.4, 0, 0, 5.6, 3.8, 3, GO).box(s * 3.4, 1, 1.6, 2.8, 1.8, 0.4, '#c98f1e').up(); b.box(fx, Y + 15, zz + 3.4, 2.6, 2.8, 3, '#ffe58a');
    } else if (t === 2 || t === 4) {
      const cc = t === 4 ? '#6a5c50' : br; b.grain(3, 0.08).box((x + 0.5) * TS, Y, -8, TS, TS, 30, { t: mix(cc, '#ffffff', 0.18), s: mix(cc, '#1b1220', 0.28), f: cc });
      const fx = (x + 0.5) * TS, z = 7.2; b.grain(0, 0); if (t === 2 && (pl.studs || L.toyBricks)) { b.box(fx, Y + 12.4, z, 15, 2, 0.7, mix(cc, '#ffffff', 0.3)).box(fx, Y + 0.8, z, 15, 1.4, 0.7, mix(cc, '#1b1220', 0.25)); if (!raw(x, y - 1)) for (const dx of [-4, 4]) for (const zz of [-15, -4, 3]) b.tube(fx + dx, Y + TS, zz, 2.7, 2.7, 2.4, 7, cc, mix(cc, '#ffffff', 0.2)); } else if (t === 2) { for (const [dx, dy, ww] of [[-4, 9, 7], [4, 9, 7], [-6, 1.2, 3], [1, 1.2, 9], [6.8, 1.2, 1.6]]) b.box(fx + dx, Y + dy, z, ww - 0.7, 6, 0.7, mix(cc, '#ffffff', 0.16)); } else b.box(fx, Y + 2.4, z, 11.2, 11.2, 0.7, mix(cc, '#1b1220', 0.35));
    }
  }
  /* a taller picture (a tablet, a phone held upright) sees deeper: sheets of torn paper, one behind the other, darker and darker, with a little treasure here and there */
  for (let x = x0; x < x1; x++) { if (!own(x, ROWS - 1)) continue; let e = x; while (e + 1 < x1 && own(e + 1, ROWS - 1)) e++; const X0 = x * TS, X1 = (e + 1) * TS;
    for (let k = 0, y = ROWS * TS - 6; y < ROWS * TS + low; k++, y += 34 + (k % 3) * 9) { const c = mix(gr, C.deep || '#2a1630', Math.min(0.78, 0.16 + k * 0.1)), wv = (q) => -y + Math.sin(q * 0.045 + k * 2.1) * 4.5 + Math.sin(q * 0.13 + k) * 1.6; b.grain(4, 0.05).at(0, 0, ZF + 0.8 + k * 0.5 + (c0 & 1) * 0.12).card(X0 - (own(x - 1, ROWS - 1) ? 2 : 0), X1 + (own(e + 1, ROWS - 1) ? 2 : 0), Math.max(4, (e - x + 1) * 3), wv, () => -(y + 62), 0.8, c, mix(c, CREAM, 0.55)).up(); b.flat = 1; for (let j = 0; j < (e - x + 1) / 7; j++) { const q = X0 + 14 + ((j * 97 + k * 53 + c.length * 7 + x * 31) % Math.max(20, X1 - X0 - 28)), z = ZF + 1.4 + k * 0.5, v = (j + k * 2 + x) % 5, Y = -(y + 24), c2 = mix(c, CREAM, 0.34); if (v < 2) b.quad([q - 4, Y, z], [q + 1, Y - 2, z], [q + 4, Y + 2, z], [q - 1, Y + 4, z], c2); else if (v === 2) { b.quad([q - 6, Y - 1, z], [q + 6, Y - 1, z], [q + 6, Y + 1, z], [q - 6, Y + 1, z], c2); for (const w2 of [-7, 6]) for (const h2 of [-2.6, 0.4]) b.quad([q + w2 - 1, Y + h2, z], [q + w2 + 2, Y + h2, z], [q + w2 + 2, Y + h2 + 2.4, z], [q + w2 - 1, Y + h2 + 2.4, z], c2); } } b.flat = 0; }
    x = e; }
  /* a hole in the ground: behind it the dark, darker the deeper */
  for (let x = x0; x < x1; x++) { if (own(x, ROWS - 1)) continue; let e = x; while (e + 1 < x1 && !own(e + 1, ROWS - 1)) e++; const X0 = x * TS, X1 = (e + 1) * TS, yT = X.gy, yB = -(ROWS * TS + low), dk = C.pit || '#241733'; b.grain(0, 0).quad([X0, yB, ZB + 1], [X1, yB, ZB + 1], [X1, yT, ZB + 1], [X0, yT, ZB + 1], dk, [0.05, 0.05, 1, 1]); b.box((X0 + X1) / 2, yT - 1.4, ZB + 1.4, X1 - X0, 1.6, 0.8, CREAM); x = e; }
  return b;
}
const sum = (L, c) => { const up = L.up | 0, R = ROWS + up, x0 = c * CH, x1 = Math.min(L.w, x0 + CH); let h = 7; for (let y = 0; y < R; y++) for (let x = Math.max(0, x0 - 1); x < Math.min(L.w, x1 + 1); x++) { const i = y * L.w + x, t = isWall(L, i) ? 1 : secret(L, i) ? 0 : L.g[i]; h = (h * 31 + (mine(t) ? t : 0)) | 0; } return h; };

/* ---------- the places ---------- */
/* light(): sky, fog, sun. seg: how wide one stretch is; build(E, k) builds stretch k of n round x = 0, on the floor E.gy (E.wz: the wall) */
const boardsTex = (cols) => BR.boards(cols);
function longRoom(X, o) {
  const { sc, gy: GY } = X, w = X.len + 1700, x = X.len / 2, tall = 900 + X.up, wm = new T.Mesh(new T.PlaneGeometry(w, tall), BR.wallTex(o.wall, w / 128, tall / 128)); wm.position.set(x, GY + tall / 2, ZW); wm.receiveShadow = true; sc.add(wm);
  const fm = new T.Mesh(new T.PlaneGeometry(w, ZB - ZW), BR.wallTex(o.floor, w / 160, (ZB - ZW) / 160)); fm.rotation.x = -PI / 2; fm.position.set(x, GY - 0.6, (ZB + ZW) / 2); fm.receiveShadow = true; sc.add(fm);
  sc.add(single((B) => { B.grain(6, 0.05).box(x, GY, ZW + 5, w, 20, 10, o.board || CREAM).box(x, GY + 20, ZW + 4, w, 4, 7, o.board2 || '#e0cfa8'); }, { cast: false }));
}
const bed = (B, r) => F_.bed(B, r), at = (E, x, z, ry, s, f) => { E.B.at(x, E.gy, z, ry, s); f(E.B, E.r); E.B.up(); };
const halo = (E, x, y, z, c, size, a) => { const g = glow(c, size, a); g.position.set(x, y, z); E.g.add(g); };
const win = (E, x, y, s, sky, f) => { E.B.at(x, E.gy + y, E.wz, 0, s); W_.windowOn(E.g, E.B, 0, 0, 0, 220, 190, sky, f); E.B.up(); };
const beam = (E, x, y, z, w, l, a, c, o) => BR.beam(E.g, E.st, x, y, z, w, l, a, c, o);
/* planets and paper stars that hang from the ceiling */
const hang = (E, L) => L.forEach((q, i) => { const m = single((b) => { b.grain(4, 0.12).ball(0, 0, 0, q[3], [q[4], q[4], CREAM], 10); if (q[5]) b.at(0, 0, 0, 0, 1, 0.4).tube(0, -1, 0, q[3] * 1.8, q[3] * 1.8, 2, 16, ['#ffe9a8', '#e2a23a'], '#ffd98a').up(); b.grain(0, 0).box(0, q[3], 0, 0.5, 500, 0.5, '#d8c9e8'); }); m.position.set(q[0], E.gy + q[1], q[2]); E.g.add(m); E.st.tick((t) => { m.rotation.y = t * 0.4 + i; m.position.x = q[0] + Math.sin(t * 0.6 + i) * 4; }); });
const PLACES = {
  bedroom: { air: 'dust', bloom: 0.45, planks: 16, soft: 0.5, dim: 0.86, gray: 0.08, haze: ['#6a55a8', 0.1], seg: 560, light: () => L_(['#2a2358', '#6a55a8', '#c48fb0'], ['#5d4c90', 900, 2600], ['#c8b8ff', '#8a5f55', 1.45], ['#ffd6a8', 3.0], [-0.45, 0.8, 0.7], ['#8a7cff', 0.5, [1, 0.5, 0.4]]),
    room: { wall: (g) => { g.fillStyle = '#54439a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#5d4ca5'; for (let k = 0; k < 64; k += 16) g.fillRect(k, 0, 8, 64); g.fillStyle = '#ffd46a'; for (const [x, y] of [[4, 10], [28, 42], [52, 18], [12, 54]]) { g.fillRect(x, y - 2, 1, 5); g.fillRect(x - 2, y, 5, 1); } }, floor: boardsTex(['#8a5429', '#94602f', '#7e4b24', '#8f5a2c']) },
    build(E, k) { const { B, r } = E, wz = E.wz, v = ((k % 3) + 3) % 3;
      win(E, v === 1 ? -150 : 0, 74, 0.62, ['#ff9a6a', '#ffe0a0'], BR.WIN.wide); beam(E, v === 1 ? -150 : 0, E.gy + 190, wz + 16, 128, 250, -0.12, '#ffb070', 0.2);
      if (v === 0) { at(E, -205, wz + 70, 0, 0.95, bed); at(E, 205, wz + 30, 0, 0.72, (b) => F_.shelf(b, r, 190, 4)); at(E, 110, wz + 130, 0.5, 0.75, D_.robot); at(E, -30, wz + 170, 0.4, 0.62, D_.block); at(E, 20, wz + 196, 0, 0.8, D_.ball); }
      if (v === 1) { at(E, 40, wz + 30, 0, 0.72, (b) => F_.shelf(b, r, 180, 4)); at(E, 190, wz + 70, 0, 1.15, F_.lamp); halo(E, 190, E.gy + 86, wz + 96, '#ffc36b', 210, 0.5); at(E, -80, wz + 130, 0.3, 0.8, D_.teddy); at(E, 130, wz + 170, 0.2, 0.6, D_.block); at(E, -230, wz + 90, 0.7, 0.8, D_.robot); B.at(-10, E.gy + 156, wz + 5); F_.frame(B, 60, 46, '#c99a1e', (b, w, h) => { BR.flat(b, -w / 2, 0, w, h, '#8fd8ff'); b.at(0, 0, 0.3); BR.flat(b, -w / 2, 0, w, h * 0.4, '#5bc96a'); b.up(); }); B.up(); }
      if (v === 2) { at(E, -200, wz + 60, 0.2, 0.9, (b) => { D_.block(b, r); b.at(22, 0, 6, 0.4); D_.block(b, r); b.up().at(10, 20, 2, -0.3); D_.block(b, r); b.up(); }); at(E, 170, wz + 34, 0, 0.72, (b) => F_.shelf(b, r, 150, 3)); at(E, 60, wz + 150, 0.2, 0.8, D_.teddy); at(E, -70, wz + 180, -0.4, 0.7, D_.robot); at(E, 250, wz + 180, 0, 0.9, D_.ball); }
      hang(E, [[[-150, 300, -190, 13, '#ff9f6a'], [140, 330, -210, 16, '#f6c445', 1]], [[-60, 340, -200, 11, '#6fc8ff'], [230, 306, -220, 14, '#a1e86f']], [[-240, 326, -210, 15, '#ff8ab8', 1], [90, 300, -180, 11, '#6fe3ff']]][v]); } }
};
const HP = { win, beam, hang, single, mix, ZB, ZW }, MORE = window.KV_PAPER_PLACES ? window.KV_PAPER_PLACES(K, W_, BR, HP) : { P: {}, ID: {} }, got = {}; Object.assign(PLACES, MORE.P);
/* the places of Worlds 2 to 15 are in fx/places/wNN.js and come when you go there. A level without a place of its own keeps the old look */
const placeOf = (L) => { try { return place0(L); } catch (e) { console.warn('paper place: ' + (e && e.stack || e)); return null; } };
const place0 = (L) => { const n = 'w' + String(L.levelWorld | 0).padStart(2, '0'), f = (window.KV_PLACES || {})[n]; if (f && !got[n]) { got[n] = 1; const q = f(K, W_, BR, HP, MORE.tools); Object.assign(PLACES, q.P); Object.assign(MORE.ID, q.ID); } return PLACES[MORE.ID[L.levelId]] || null; };

/* what floats in the air of a place: a few small scraps of light, never as big as a thing you can take */
function specks(sc, N, cols, o) {
  const m = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ transparent: true, opacity: o.a || 0.7, depthWrite: false, side: T.DoubleSide }), N), P = [], r = seed(N * 7 + 3), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), p = V(0, 0, 0), Z = V(1, 1, 1), mod = (a, b) => ((a % b) + b) % b; m.frustumCulled = false; sc.add(m);
  for (let k = 0; k < N; k++) { P.push([r() * 1000, r() * 420, -70 - r() * 240, r() * TAU, 0.6 + r() * 0.8]); m.setColorAt(k, c1.set(cols[k % cols.length])); }
  let t = 0; return (cam, k) => { t += k; const x0 = cam.position.x - 500; P.forEach((q, i) => { const x = x0 + mod(q[0] + t * (o.vx || 0) * q[4] - x0, 1000), y = X.gy - 10 + mod(q[1] + t * (o.vy || 0) * q[4], 420), s = (o.s || 2) * q[4]; m.setMatrixAt(i, M.compose(p.set(x + Math.sin(t * 0.02 + q[3]) * 10, y, q[2]), Q.setFromEuler(E.set(o.turn ? t * 0.04 + q[3] : 0, o.turn ? t * 0.03 * q[4] : 0, q[3])), Z.set(s, s * (o.h || 1), s))); }); m.instanceMatrix.needsUpdate = true; };
}
const AIR = { dust: (sc) => specks(sc, 46, ['#ffe2b0', '#fff3d8'], { s: 1.8, vy: 0.05, vx: 0.05, a: 0.55 }), leaf: (sc) => specks(sc, 34, ['#8bd14a', '#f2a83a', '#ffe9a0'], { s: 5, h: 0.6, vy: -0.3, vx: -0.35, turn: 1, a: 0.95 }), party: (sc) => specks(sc, 60, ['#ff6fae', '#ffd23f', '#6fc8ff', '#5be37a'], { s: 4.4, h: 0.6, vy: -0.4, turn: 1, a: 0.95 }), stars: (sc) => specks(sc, 70, ['#ffd27a', '#ff9cc6', '#ffffff', '#9fd8ff'], { s: 2.4, vy: 0.08, a: 0.9 }), steam: (sc) => specks(sc, 30, ['#ffffff'], { s: 5, vy: 0.3, a: 0.22 }), bubble: (sc) => specks(sc, 40, ['#dff6ff', '#ffffff'], { s: 4, vy: 0.4, a: 0.4 }) };

/* ---------- a level ---------- */
let X = null;
function open(L, th, A, cv) {
  const pl = placeOf(L, th), st = A.stage(Object.assign(pl.light(), { reach: 330 })), sc = st.sc; X = { up: (L.up | 0) * TS, L, th, pl, st, sc, len: L.w * TS, low: 40, ch: [], segs: [], over: new T.Scene(), chn: Math.ceil(L.w / CH) };
  K.uni.gScale.value = 0.034; st.dome.visible = !pl.room;
  { const n = {}, up = L.up | 0; for (let x = 0; x < L.w; x++) { let y = ROWS - 1; if (!isWall(L, (y + up) * L.w + x)) continue; while (y > 0 && isWall(L, (y - 1 + up) * L.w + x)) y--; n[y] = (n[y] || 0) + 1; } let best = 11, m = 0; for (const y in n) if (n[y] > m) { m = n[y]; best = +y; } X.gy = -best * TS; }   /* the floor of the place is as high as most of the ground */
  if (pl.room) longRoom(X, pl.room);
  if (pl.far) { const F = new Batch(); F.wins = []; F.lamps = []; pl.far({ sc, st, F, r: seed(4), gy: X.gy, len: X.len, up: X.up }); W_.windows(sc, F.wins, '#ffd27a', 1.1); if (F.p.length) sc.add(F.mesh({ cast: false })); }
  const n = Math.ceil((X.len + 900) / pl.seg); for (let k = 0; k < n; k++) X.segs.push({ k, x: -450 + (k + 0.5) * pl.seg, done: false });
  const s = sheet(cv, 1, 1); X.sheet = s; X.glow = glows(); X.over.add(X.glow.m, s.m); X.shade = shade(s.t); sc.add(X.shade);
  X.air = AIR[pl.air] ? AIR[pl.air](sc) : null; sc.traverse((o) => { if (o.isLight) { o.layers.enable(1); o.layers.enable(2); } else o.layers.set(1); });
  return X;
}
function segment(q) {
  const { sc, st, pl, L } = X, g = new T.Group(); g.position.x = q.x; sc.add(g); const B = new Batch(); B.wins = []; B.lamps = []; pl.build({ sc, g, st, B, r: seed(900 + q.k * 57), gy: X.gy, wz: ZW, x: q.x, n: X.segs.length, len: X.len, up: X.up }, q.k);
  W_.windows(g, B.wins); W_.lamps(g, B.lamps, st); const m = B.mesh(); g.add(m); g.traverse((o) => o.layers.set(1)); q.done = true; q.g = g; void L;
}
function chunk(c) {
  const o = X.ch[c], h = sum(X.L, c); if (o && o.h === h && o.low === X.low) return false; if (o && o.m) { X.sc.remove(o.m, o.p); o.m.geometry.dispose(); }
  const b = piece(X, c); let m = null, p = null; if (b.p.length) { m = b.mesh({ mat: X.mat || (X.mat = paper({ vertexColors: true }, true)) }); m.layers.set(2); p = new T.Mesh(m.geometry, X.ghost || (X.ghost = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }))); p.castShadow = true; p.layers.set(1); X.sc.add(m, p); } X.ch[c] = { h, low: X.low, m, p }; return true;   /* (p: only its shadow on the place behind) */
}
/* v: where the picture's top left is in the level (x, y), how big it is (w, h), how far it shakes */
function draw(v, A) {
  const { st, sc, L } = X, cam = st.cam, vw = v.w, vh = v.h, x0 = v.x - v.sx, y1 = -(v.y - v.sy), cx = x0 + vw / 2, D = Math.max(vw, vh * 1.25) * 1.02, base = y1 - Math.min(vh, 240 + (vh - 240) * 0.5) / 2, px = cx, py = base + D * 0.13, n = 20, f = n / D, k60 = A.dt * 60, t = A.clock;
  const low = Math.max(40, Math.ceil((vh - (v.vt || 0) - ROWS * TS) / 40) * 40 + 40); if (low > X.low) X.low = low;   /* (as deep as the picture ever shows) */
  cam.position.set(px, py, D); cam.rotation.set(0, 0, 0); cam.updateMatrixWorld(); cam.projectionMatrix.makePerspective((x0 - px) * f, (x0 + vw - px) * f, (y1 - py) * f, (y1 - vh - py) * f, n, 9000); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); st.dome.position.copy(cam.position);
  st.shine(cx, (y1 - vh / 2 + X.gy) / 2, -90);
  if (!X.all) { X.all = true; for (let c = 0; c < X.chn; c++) chunk(c); for (const q of X.segs) segment(q); }   /* all of it at the start, behind the level's name: nothing is built while he runs */
  const a = Math.max(0, Math.floor((x0 - 40) / TS / CH)), z = Math.min(X.chn - 1, Math.floor((x0 + vw + 40) / TS / CH)); for (let c = a; c <= z; c++) chunk(c); if (z + 1 < X.chn && !X.ch[z + 1]) chunk(z + 1); if (a > 0 && !X.ch[a - 1]) chunk(a - 1);
  X.ch.forEach((o, c) => { if (o && o.m) o.m.visible = o.p.visible = c >= a && c <= z; });
  /* the place is built stretch by stretch: what is in sight at once, the rest one a picture */
  const wide = vw * (D - ZW) / D / 2 + X.pl.seg / 2 + 60; let one = false; for (const q of X.segs) { const near = Math.abs(q.x - cx) < wide; if (!q.done && (near || !one && Math.abs(q.x - cx) < wide + X.pl.seg * 1.5)) { segment(q); if (!near) one = true; } if (q.g) q.g.visible = near; }
  const s = X.sheet, im = s.t.image; if (s.w !== im.width || s.h !== im.height) { if (s.w) s.t.dispose(); s.w = im.width; s.h = im.height; }   /* (turned, or another window size: the card is made again in the new size) */
  s.t.needsUpdate = true; s.m.material.uniforms.px.value.set(1 / vw, 1 / vh); for (const m of [s.m, X.shade]) { m.scale.set(vw, vh, 1); m.position.set(x0 + vw / 2, y1 - vh / 2, 0); } X.shade.position.z = -3;
  X.glow.set(v.glows || [], x0, y1);
  if (X.air) X.air(cam, k60, null, 1); for (const q of st.ticks) q(t, A.dt, cam);
  s.k.setSize(Math.ceil(vw / 8), Math.ceil(vh / 8)); A.over(s.ks, cam, s.k); A.two(X.pl); A.over(X.over, cam); void sc; void L;
}
const bad = new Set();
return { bad, has: (L) => !bad.has(L.levelId) && !!placeOf(L), mine, isWall, open, draw, PLACES, get x() { return X; }, /* the same level from the start again: the place stays, only the ground that has changed is made again */
again(L, th) { if (!X || X.L.levelId !== L.levelId || X.L.w !== L.w || (X.L.up | 0) !== (L.up | 0) || X.th.skyKey !== th.skyKey || X.th.bg !== th.bg || X.th.ground !== th.ground || X.th.top !== th.top || X.th.brick !== th.brick) return false; X.L = L; X.th = th; return true; },
close() { const q = X; X = null; K.uni.gScale.value = 0.022; if (!q) return; if (q.sheet) q.sheet.bin(); if (q.shade) q.shade.customDepthMaterial.dispose(); if (q.glow) { q.glow.m.geometry.dispose(); q.glow.m.material.dispose(); } q.st.bin(); } };
};
