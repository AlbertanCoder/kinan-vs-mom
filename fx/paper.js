/* PAPER 3D (2026-12-25): Family Kart and Family Brawl as a little world of cut paper and card, like the films.
   A file of its own, asked for only when somebody opens one of the two games on Medium or High; three.js is the one the films use.
   It only LOOKS at the game: where things are, who drives, who hits is decided by the same code as before (index.html), and Low effects
   (or a phone without 3D) show the look of before. One canvas, as sharp as the screen allows, lies under the game's own picture; the
   game's picture keeps the score, the names and the messages.
     paper = KV_PAPER(THREE, G)   .kart(K) draws a race, .brawl(S) a fight, .proj(x, y, h) where a place is on the game's picture, .stop() */
window.KV_PAPER = function (T, G) {
'use strict';
const PI = Math.PI, TAU = PI * 2, CREAM = '#f7efdc', INK = '#1b1220';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ss = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const seed = (n) => { let s = n >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const cv = G.cv, V = (x, y, z) => new T.Vector3(x, y, z);

/* ---------- the canvas under the game's picture ---------- */
const gl = document.createElement('canvas'); gl.className = 'papercv'; gl.setAttribute('aria-hidden', 'true');
gl.style.cssText = 'position:absolute;pointer-events:none;inset:auto;z-index:-1;display:none'; cv.insertAdjacentElement('afterend', gl);
/* the scores and the words: a sharp picture of their own, over the game's (its small pixels made them blurry here) */
const hc = document.createElement('canvas'), hx = hc.getContext('2d'); hc.className = 'paperhud'; hc.setAttribute('aria-hidden', 'true'); hc.style.cssText = 'position:absolute;pointer-events:none;inset:auto;display:none'; cv.insertAdjacentElement('afterend', hc);
const showing = (on) => { const d = on ? '' : 'none'; if (gl.style.display !== d) { gl.style.display = d; hc.style.display = d; } };
const R = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance', alpha: false });
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.2;
let dead = false, W = 432, H = 240, pw = 0, ph = 0, css = '', S = null, clock = 0, lastT = 0, dt = 1 / 60;
gl.addEventListener('webglcontextlost', (e) => { e.preventDefault(); dead = true; showing(false); });
/* A slower device: fewer pixels, a step at a time; then (on Auto) without the light effects of High; then the look of before, for these two
   games only. What it came to is kept: the pixels until the game is closed, the rest for some days (index.html, paperSlow). */
let res = 1, slow = 0, seen = 0; try { res = clamp(Number(sessionStorage.getItem('kinan-paper-res')) || 1, 0.5, 1); } catch (e) { res = 1; }
function pace(ms, forced) {
  if ((navigator.webdriver && !forced) || ms > 250 || document.hidden) return; if (++seen < 40) return; slow = slow ? slow * 0.96 + ms * 0.04 : ms; if (seen < 110) return; seen = 60;
  const saver = G.idle ? G.idle > 28 : slow > 31 && slow < 35.6;   /* an iPhone saving its battery shows 30 pictures a second on purpose: that is not slow */
  if (slow <= 21 || saver && slow < 37) return; seen = 0; slow = 0;
  if (res > 0.72 || res > 0.5 && G.lv < 2) { res = Math.max(0.5, res * 0.82); try { sessionStorage.setItem('kinan-paper-res', String(res)); } catch (e) { slow = 0; } } else G.slower();
}
function place() {
  let w = cv.offsetWidth, h = cv.offsetHeight, x = cv.offsetLeft, y = cv.offsetTop; if (!w || !h) return false;
  W = cv.width; H = cv.height; const r = W / H, cover = cv.style.objectFit === 'cover', wide = w / h > r;
  if (wide !== cover) { const q = h * r; x += (w - q) / 2; w = q; } else { const q = w / r; y += (h - q) / 2; h = q; }
  x -= 0.5; y -= 0.5; w += 1; h += 1; const c = x + '|' + y + '|' + w + '|' + h;
  if (c !== css) { css = c; gl.style.left = x + 'px'; gl.style.top = y + 'px'; gl.style.width = w + 'px'; gl.style.height = h + 'px'; for (const k of ['left', 'top', 'width', 'height']) hc.style[k] = gl.style[k]; }
  const most = G.lv > 1 ? 1.9e6 : 0.95e6, d = Math.min(window.devicePixelRatio || 1, G.lv > 1 ? 2.5 : 2), k = Math.min(d, Math.sqrt(most / (w * h))) * res, a = Math.max(2, Math.round(w * k)), b = Math.max(2, Math.round(h * k));
  if (a !== pw || b !== ph) { pw = a; ph = b; R.setPixelRatio(1); R.setSize(pw, ph, false); if (post) post.size(); }
  return true;
}

/* ---------- paper: every surface has fibres, folded edges and pixels ---------- */
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; if (draw) draw(c.getContext('2d', { willReadFrequently: true }), w, h); return c; };
function texOf(c, o = {}) {
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.magFilter = o.soft ? T.LinearFilter : T.NearestFilter; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = G.lv > 1 ? 8 : 4;
  if (o.rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(o.rep[0], o.rep[1]); } return t;
}
const grainT = (() => { const r = seed(77), c = canvas(128, 128, (g) => { g.fillStyle = '#808080'; g.fillRect(0, 0, 128, 128); for (let k = 0; k < 5200; k++) { const v = 92 + r() * 72 | 0; g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.5)'; g.fillRect(r() * 128 | 0, r() * 128 | 0, 1 + (r() < 0.25 ? 2 : 0), 1); } for (let k = 0; k < 90; k++) { const v = r() < 0.5 ? 70 : 190; g.strokeStyle = 'rgba(' + v + ',' + v + ',' + v + ',.35)'; g.lineWidth = 0.7; g.beginPath(); const x = r() * 128, y = r() * 128, a = r() * TAU; g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5, x + Math.cos(a + 0.6) * 11, y + Math.sin(a + 0.6) * 11); g.stroke(); } }), t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; return t; })();
const uni = { grainT: { value: grainT }, gScale: { value: 0.022 }, time: { value: 0 }, see: { value: new T.Vector4(0, 0, 1, 0) }, seeA: { value: 0 }, near: { value: 0 } };
/* o.batch: the shape carries its own edges and pixels (Batch below). o.see: it opens like a hole wherever it stands between you and your own ride in a race
   (see: the middle of the hole in pixels, how wide, how far away the ride is; seeA: how open). Only worn while something does: a phone draws the other kind faster */
/* hills: every point of a race is lifted by the height of the ground under it, in the drawing step that all materials share. So the road,
   the crowd, the rides and their shadows go up and down together, and a ride tilts by itself. hillV[0].x = how many there are; none = nothing changes. */
const hillV = Array.from({ length: 13 }, () => new T.Vector4()), HILLS = `uniform vec4 kHill[13];
float kHillY(vec2 p){float y=0.;for(int i=1;i<13;i++){if(float(i)>kHill[0].x+.5)break;vec2 d=(p-kHill[i].xy)/kHill[i].w;float q=1.-dot(d,d);if(q>0.)y+=kHill[i].z*q*q*q;}return y;}
`;
for (const k of ['basic', 'lambert', 'phong', 'standard', 'depth', 'sprite']) {
  const s = T.ShaderLib[k]; if (s.uniforms.kHill) continue; s.uniforms.kHill = { value: hillV };
  s.vertexShader = HILLS + s.vertexShader
    .replace('#include <project_vertex>', 'vec4 mvPosition=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nmvPosition=instanceMatrix*mvPosition;\n#endif\nmvPosition=modelMatrix*mvPosition;mvPosition.y+=kHillY(mvPosition.xz);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;')
    .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0\nworldPosition.y+=kHillY(worldPosition.xz);\n#endif')
    .replace(/vec4 mvPosition = modelViewMatrix \* vec4\( 0\.0, 0\.0, 0\.0, 1\.0 \);/, 'vec4 mvPosition=modelMatrix*vec4(0.,0.,0.,1.);mvPosition.y+=kHillY(mvPosition.xz);mvPosition=viewMatrix*mvPosition;');
}
const setHills = (H) => { hillV[0].x = Math.min(12, H.length); H.slice(0, 12).forEach((h, i) => hillV[i + 1].set(h[0], h[1], h[2], h[3])); };
/* three.js leaves out what is not in view, and it judges by the flat ground: on a hill the wheels of your own ride were left out (2026-12-25). So the judge lifts things too */
{
  const F = T.Frustum.prototype, was = F.intersectsSphere, at = new T.Sphere();
  F.intersectsSphere = function (s) {
    const n = hillV[0].x; if (!n) return was.call(this, s); let y = 0; at.copy(s);
    for (let i = 1; i <= n; i++) { const h = hillV[i], x = (s.center.x - h.x) / h.w, z = (s.center.z - h.y) / h.w, q = 1 - x * x - z * z; if (q > 0) y += h.z * q * q * q; }
    at.center.y += y; at.radius *= 1.6; return was.call(this, at);
  };
}
function paper(o = {}, batch = false) {
  const keep = Object.assign({}, o); delete keep.grain; delete keep.see; const m = new T.MeshLambertMaterial(keep), amt = o.grain == null ? 0.34 : o.grain;
  m.onBeforeCompile = (s) => {
    s.uniforms.grainT = uni.grainT; s.uniforms.gScale = uni.gScale;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPw;' + (batch ? 'attribute vec4 e;attribute vec2 q;varying vec4 vE;varying vec2 vQ;' : ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 pp=vec4(position,1.);\n#ifdef USE_INSTANCING\npp=instanceMatrix*pp;\n#endif\nvPw=(modelMatrix*pp).xyz;' + (batch ? 'vE=e;vQ=q;' : ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D grainT;uniform float gScale;varying vec3 vPw;' + (batch ? 'varying vec4 vE;varying vec2 vQ;float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' : ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (batch ? 'if(vQ.x>0.){vec2 ce=floor(vE.xy/vQ.x);float r=hs(ce+floor(vE.zw));diffuseColor.rgb*=1.+(step(.72,r)*.9-step(r,.3)*.8)*vQ.y;}'
        + 'vec2 ed=min(vE.xy,vE.zw-vE.xy);float ew=clamp(min(vE.z,vE.w)*.05,.12,1.1),px=max(fwidth(vE.x),fwidth(vE.y));float ln=1.-smoothstep(ew*.5,ew+px*.5,min(ed.x,ed.y));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.18+vec3(.07,.065,.05),ln*clamp(1.4-px/ew*.7,0.,1.));' : '')
        + 'float gr=texture2D(grainT,vPw.xz*gScale+vPw.yy*vec2(gScale*.71,gScale)).r-.5;diffuseColor.rgb*=1.+gr*' + amt.toFixed(3) + ';');
    if (o.see) { s.uniforms.kSee = uni.see; s.uniforms.kSeeA = uni.seeA; s.uniforms.kNear = uni.near; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 kSee;uniform float kSeeA;uniform float kNear;').replace('#include <clipping_planes_fragment>', 'float kd=1./gl_FragCoord.w;if(kd<max(kSee.w,92.)){float so=max(kd<kSee.w?(1.-smoothstep(.8,1.2,length(gl_FragCoord.xy-kSee.xy)/kSee.z))*kSeeA:0.,(1.-smoothstep(50.,92.,kd))*kNear);if(so>fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))*.98+.01)discard;}\n#include <clipping_planes_fragment>'); }
  };
  m.customProgramCacheKey = () => 'paper' + (batch ? 'B' : 'A') + (o.see ? 'S' : '') + amt; return m;
}
/* BATCH: hundreds of little boxes, roofs, tubes and cones in one shape, so a whole world is a handful of drawings for the phone */
const col0 = new T.Color(), colKept = {};
const rgb = (c) => colKept[c] || (colKept[c] = (col0.set(c), [col0.r, col0.g, col0.b]));
class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; this.e = []; this.q = []; this.i = []; this.m = new T.Matrix4(); this.st = []; this.px = 4; this.am = 0.09; this.v = V(0, 0, 0); this.s = 1; this.tn = []; }
  at(x, y, z, ry = 0, s = 1, rx = 0, rz = 0) { this.st.push([this.m.clone(), this.s]); this.m.multiply(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), V(s, s, s))); this.s *= s; return this; }
  up() { const q = this.st.pop(); this.m = q[0]; this.s = q[1]; return this; }
  grain(px, am) { this.px = px; this.am = am; return this; }
  quad(a, b, c, d, col, ao) {   /* counter-clockwise seen from outside */
    const i = this.p.length / 3, k = rgb(col), s = this.s, u = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * s, w = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) * s, P = [a, b, c, d].map((q) => this.v.set(q[0], q[1], q[2]).applyMatrix4(this.m).toArray());
    const x1 = P[1][0] - P[0][0], y1 = P[1][1] - P[0][1], z1 = P[1][2] - P[0][2], x2 = P[2][0] - P[0][0], y2 = P[2][1] - P[0][1], z2 = P[2][2] - P[0][2]; let nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; let l = Math.hypot(nx, ny, nz); if (l < 1e-5) { const x3 = P[3][0] - P[0][0], y3 = P[3][1] - P[0][1], z3 = P[3][2] - P[0][2]; nx = y2 * z3 - z2 * y3; ny = z2 * x3 - x2 * z3; nz = x2 * y3 - y2 * x3; l = Math.hypot(nx, ny, nz); if (l < 1e-5) { ny = l = 1; nx = nz = 0; } } nx /= l; ny /= l; nz /= l;
    const ee = [[0, 0], [u, 0], [u, w], [0, w]]; if (this.thin) this.tn.push(i);
    for (let j = 0; j < 4; j++) { const f = ao ? ao[j] : 1; this.p.push(P[j][0], P[j][1], P[j][2]); this.n.push(nx, ny, nz); this.c.push(k[0] * f, k[1] * f, k[2] * f); this.e.push(...(this.flat ? [50, 50, 9e3, 9e3] : [ee[j][0], ee[j][1], u, w])); this.q.push(this.px * s, this.am); }
    if (ao && ao[0] + ao[2] < ao[1] + ao[3]) this.i.push(i + 1, i + 2, i + 3, i + 1, i + 3, i); else this.i.push(i, i + 1, i + 2, i, i + 2, i + 3); return this;
  }
  tri(a, b, c, col) { const i = this.p.length / 3; this.quad(a, b, c, c, col); this.i.length -= 3; for (let j = i * 4; j < i * 4 + 16; j += 4) { this.e[j] = this.e[j + 1] = 50 + j; this.e[j + 2] = this.e[j + 3] = 9e3; } return this; }
  /* a box standing on y, its middle at x, z. cols: one colour, or { t: top, s: sides, f: front (+z) } */
  box(x, y, z, w, h, d, cols, skip = '') {
    const t = cols.t || cols, s = cols.s || cols, f = cols.f || s, a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, y1 = y + h;
    this.quad([a, y, e], [b, y, e], [b, y1, e], [a, y1, e], f); if (skip.indexOf('b') < 0) this.quad([b, y, c], [a, y, c], [a, y1, c], [b, y1, c], s);
    this.quad([a, y, c], [a, y, e], [a, y1, e], [a, y1, c], s); this.quad([b, y, e], [b, y, c], [b, y1, c], [b, y1, e], s); this.quad([a, y1, e], [b, y1, e], [b, y1, c], [a, y1, c], t);
    if (skip.indexOf('u') >= 0) this.quad([a, y, c], [b, y, c], [b, y, e], [a, y, e], s); return this;
  }
  /* a roof: the ridge runs along x */
  roof(x, y, z, w, h, d, col, end) {
    const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, y1 = y + h;
    this.quad([a, y, e], [b, y, e], [b, y1, z], [a, y1, z], col); this.quad([b, y, c], [a, y, c], [a, y1, z], [b, y1, z], col); this.tri([a, y, c], [a, y, e], [a, y1, z], end || col); this.tri([b, y, e], [b, y, c], [b, y1, z], end || col);
    this.quad([a, y, c], [b, y, c], [b, y, e], [a, y, e], end || col); return this;
  }
  /* a tube or a cone standing up: r0 at the foot, r1 at the top, n sides; cols may be a list: the sides take turns */
  tube(x, y, z, r0, r1, h, n, cols, top) {
    const L = Array.isArray(cols) ? cols : [cols];
    for (let k = 0; k < n; k++) {
      const a = k / n * TAU, b = (k + 1) / n * TAU, p = (r, t, yy) => [x + Math.sin(t) * r, yy, z + Math.cos(t) * r], q = L[k % L.length];
      if (r1 > 0.001) this.quad(p(r0, a, y), p(r0, b, y), p(r1, b, y + h), p(r1, a, y + h), q); else this.tri(p(r0, a, y), p(r0, b, y), [x, y + h, z], q);
      if (r1 > 0.001) this.tri(p(r1, a, y + h), p(r1, b, y + h), [x, y + h, z], top || q);
    } return this;
  }
  /* a round thing out of flat faces */
  ball(x, y, z, r, cols, n = 8, sq = 1) {
    const L = Array.isArray(cols) ? cols : [cols], p = (i, j) => { const a = i / n * TAU, b = -PI / 2 + j / (n / 2) * PI; return [x + Math.sin(a) * Math.cos(b) * r, y + Math.sin(b) * r * sq, z + Math.cos(a) * Math.cos(b) * r]; };
    for (let j = 0; j < n / 2; j++) for (let i = 0; i < n; i++) { const q = L[(i + j) % L.length]; if (j === 0) this.tri(p(0, 0), p(i + 1, 1), p(i, 1), q); else if (j === n / 2 - 1) this.tri(p(i, j), p(i + 1, j), p(0, n / 2), q); else this.quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), q); } return this;
  }
  /* a flat piece cut out of card, standing up: top and bottom are lines (x) => y; the cut edge is cream */
  card(x0, x1, n, top, bot, deep, col, edge = CREAM, back) {
    const was = this.flat; this.flat = 1; const z = deep / 2, d = (x1 - x0) / n; let a = x0, t0 = top(a), b0 = bot ? bot(a) : 0;
    for (let k = 1; k <= n; k++) { const b = x0 + d * k, t1 = top(b), b1 = bot ? bot(b) : 0, c = typeof col === 'function' ? col(k - 1) : col; if (t0 > b0 || t1 > b1) { this.quad([a, b0, z], [b, b1, z], [b, t1, z], [a, t0, z], c); this.quad([b, b1, -z], [a, b0, -z], [a, t0, -z], [b, t1, -z], back || c); this.quad([a, t0, z], [b, t1, z], [b, t1, -z], [a, t0, -z], edge); if (bot) this.quad([a, b0, -z], [b, b1, -z], [b, b1, z], [a, b0, z], edge); } a = b; t0 = t1; b0 = b1; }
    const yL = [bot ? bot(x0) : 0, top(x0)], yR = [bot ? bot(x1) : 0, top(x1)]; if (yL[1] - yL[0] > 0.2) this.quad([x0, yL[0], -z], [x0, yL[0], z], [x0, yL[1], z], [x0, yL[1], -z], edge); if (yR[1] - yR[0] > 0.2) this.quad([x1, yR[0], z], [x1, yR[0], -z], [x1, yR[1], -z], [x1, yR[1], z], edge); this.flat = was; return this;
  }
  geo(rim) {
    const g = new T.BufferGeometry(); if (rim) g.setAttribute('sm', new T.Float32BufferAttribute(this.smooth(), 3)); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('e', new T.Float32BufferAttribute(this.e, 4)); g.setAttribute('q', new T.Float32BufferAttribute(this.q, 2)); g.setIndex(this.i); return g;
  }
  /* which way every corner points, so the rim stays closed round corners; what was added while `thin` was on (small bits on a big piece) has no rim of its own */
  smooth() { const M = new Map(), P = this.p, N = this.n, n = P.length / 3, K = new Array(n), out = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const k = K[i] = Math.round(P[i * 3] * 8) + ',' + Math.round(P[i * 3 + 1] * 8) + ',' + Math.round(P[i * 3 + 2] * 8); let v = M.get(k); if (!v) M.set(k, v = [0, 0, 0, {}]); const q = Math.round(N[i * 3] * 9) + '|' + Math.round(N[i * 3 + 1] * 9) + '|' + Math.round(N[i * 3 + 2] * 9); if (v[3][q]) continue; v[3][q] = 1; v[0] += N[i * 3]; v[1] += N[i * 3 + 1]; v[2] += N[i * 3 + 2]; } for (let i = 0; i < n; i++) { const v = M.get(K[i]), l = Math.hypot(v[0], v[1], v[2]) || 1, s = Math.min(1.7, 1 / Math.max(0.5, l / 1.7)) || 1; out[i * 3] = v[0] / l * s; out[i * 3 + 1] = v[1] / l * s; out[i * 3 + 2] = v[2] / l * s; } for (const i of this.tn) out.fill(0, i * 3, i * 3 + 12); return out; }
  mesh(o = {}) { const m = new T.Mesh(this.geo(o.rim), o.mat || paper(Object.assign({ vertexColors: true }, o.m), true)); m.castShadow = o.cast !== false; m.receiveShadow = o.get !== false; if (o.rim) m.add(rimOf(m.geometry, o.rim)); return m; }
}
/* THE RIM: everything looks cut out with scissors: a cream line round it, as wide near as far */
const rimMat = new T.ShaderMaterial({ side: T.BackSide, fog: true, uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, { c: { value: new T.Color(CREAM) }, w: { value: 0.004 }, kHill: { value: hillV } }]),
  vertexShader: '#include <common>\n#include <fog_pars_vertex>\nattribute vec3 sm;uniform float w;\n' + HILLS + 'void main(){vec4 mvPosition=modelMatrix*vec4(position,1.);mvPosition.y+=kHillY(mvPosition.xz);mvPosition=viewMatrix*mvPosition;float d=clamp(-mvPosition.z*w,.32,2.6);mvPosition.xyz+=normalize(normalMatrix*sm+vec3(0.,0.,-.001))*length(sm)*d;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
  fragmentShader: '#include <common>\n#include <fog_pars_fragment>\nuniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}' });
/* a ride you look through: first only how far away it is, so you see its outside and not the wheels behind it */
const preMat = new T.MeshBasicMaterial({ colorWrite: false, transparent: true });
function preOf(g) { const m = new T.Mesh(g, preMat); m.renderOrder = 5; m.visible = false; m.userData.k = 1; return m; }
function rimOf(g) { const m = new T.Mesh(g, rimMat); m.userData.k = 1; m.castShadow = false; return m; }


/* CUT: any small picture as a figure cut out of thick paper: the picture on both sides, a cream rim round it, real thickness */
const cutKept = new Map();
function cutGeo(img, o) {
  const b = o.rim == null ? 1 : o.rim, w = img.width + b * 2, h = img.height + b * 2, c = canvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false; g.drawImage(img, b, b);
  const d = g.getImageData(0, 0, w, h), D = d.data, A = new Uint8Array(w * h), F = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { if (D[i * 4 + 3] > 110) A[i] = 1; }
  const col = rgb8(o.edge || CREAM);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; let on = A[i]; if (!on) for (let v = -b; v <= b && !on; v++) for (let u = -b; u <= b && !on; u++) if (Math.abs(u) + Math.abs(v) <= b + (b > 1 ? 1 : 0) && A[(y + v) * w + x + u] && x + u >= 0 && x + u < w && y + v >= 0 && y + v < h) on = 1; F[i] = on; const j = i * 4; if (!A[i]) { D[j] = col[0]; D[j + 1] = col[1]; D[j + 2] = col[2]; } D[j + 3] = on ? 255 : 0; }
  g.putImageData(d, 0, 0);
  const P = [], N = [], U = [], I = [], z = (o.deep || 2) / 2, ox = -w / 2, q = (a, bb, cc, dd, n, uv) => { const i = P.length / 3; for (const v of [a, bb, cc, dd]) { P.push(v[0], v[1], v[2]); N.push(n[0], n[1], n[2]); } U.push(...uv); I.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  q([ox, 0, z], [ox + w, 0, z], [ox + w, h, z], [ox, h, z], [0, 0, 1], [0, 0, 1, 0, 1, 1, 0, 1]); q([ox + w, 0, -z], [ox, 0, -z], [ox, h, -z], [ox + w, h, -z], [0, 0, -1], [1, 0, 0, 0, 0, 1, 1, 1]);
  const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && F[y * w + x], uvAt = (x, y) => { const u = (x + 0.5) / w, v = 1 - (y + 0.5) / h; return [u, v, u, v, u, v, u, v]; };
  for (let y = 0; y < h; y++) for (const s of [-1, 1]) for (let x = 0; x < w; x++) if (at(x, y) && !at(x, y + s)) { let e = x; while (at(e + 1, y) && !at(e + 1, y + s)) e++; const yy = s < 0 ? h - y : h - y - 1; if (s < 0) q([ox + x, yy, z], [ox + e + 1, yy, z], [ox + e + 1, yy, -z], [ox + x, yy, -z], [0, 1, 0], uvAt(x, y)); else q([ox + x, yy, -z], [ox + e + 1, yy, -z], [ox + e + 1, yy, z], [ox + x, yy, z], [0, -1, 0], uvAt(x, y)); x = e; }
  for (let x = 0; x < w; x++) for (const s of [-1, 1]) for (let y = 0; y < h; y++) if (at(x, y) && !at(x + s, y)) { let e = y; while (at(x, e + 1) && !at(x + s, e + 1)) e++; const xx = ox + x + (s > 0 ? 1 : 0), a = h - e - 1, bb = h - y; if (s > 0) q([xx, a, z], [xx, a, -z], [xx, bb, -z], [xx, bb, z], [1, 0, 0], uvAt(x, y)); else q([xx, a, -z], [xx, a, z], [xx, bb, z], [xx, bb, -z], [-1, 0, 0], uvAt(x, y)); y = e; }
  const G2 = new T.BufferGeometry(); G2.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G2.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G2.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); G2.setIndex(I); G2.translate(0, -b, 0);
  const map = texOf(c); return { geo: G2, mat: paper(Object.assign({ map, alphaTest: 0.5, grain: 0.22 }, o.glow ? { emissive: '#ffffff', emissiveMap: map, emissiveIntensity: o.glow } : {})), w, h };
}
const rgb8 = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
/* key: the same picture is cut once */
function cut(key, img, o = {}) { let k = cutKept.get(key); if (!k) { k = cutGeo(typeof img === 'function' ? img() : img, o); cutKept.set(key, k); } const m = new T.Mesh(k.geo, k.mat); m.castShadow = true; m.receiveShadow = true; m.userData.k = k; if (o.s) m.scale.setScalar(o.s); return m; }

/* light that glows by itself: lamps, flames, windows */
const lit = (c, o = {}) => new T.MeshBasicMaterial(Object.assign({ color: new T.Color(c).multiplyScalar(o.p || 1), fog: o.fog !== false, toneMapped: true }, o.m));
const glowT = texOf(canvas(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.3, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }), { soft: true });
function glow(c, size, a = 0.6) { const s = new T.Sprite(new T.SpriteMaterial({ map: glowT, color: c, transparent: true, opacity: a, blending: T.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s; }

/* ---------- a stage: light, sky, air ---------- */
/* one of his own can be at another hour: 1 morning, 2 the middle of the day, 3 sunset, 4 night (how dark a room gets, too) */
const HOURS = [null, { sky: ['#6fa8e0', '#ffc9a0', '#fff0c8'], fog: '#f4d8c0', hemi: ['#ffe8d8', 1.3], sun: ['#ffd0a0', 3], up: 0.7, fill: ['#9fc0ff', 0.45] },
  { sky: ['#3f9ff0', '#a8dcff', '#f0faff'], fog: '#cfeaff', hemi: ['#e8f4ff', 1.5], sun: ['#fff6e0', 3.3], up: 1.25, fill: ['#ffe0c0', 0.35] },
  { sky: ['#4a2a78', '#e8705a', '#ffc06a'], fog: '#d88a78', hemi: ['#ffc4b8', 1.2], sun: ['#ff9a5a', 3.2], up: 0.55, fill: ['#a07cff', 0.6] },
  { sky: ['#060922', '#1a2060', '#4d4a9c'], fog: '#20265e', hemi: ['#7488ff', 0.62], sun: ['#9fb2ff', 1.25], up: 1, fill: ['#ff9cd0', 0.25], eye: 0.32 }];
function hour(o, k) { const h = HOURS[k]; return h ? Object.assign({}, o, { sky: h.sky, fog: [h.fog, o.fog[1], o.fog[2]], hemi: [h.hemi[0], o.hemi[1], h.hemi[1]], sun: h.sun, from: [o.from[0], o.from[1] * h.up, o.from[2]], fill: [h.fill[0], h.fill[1], o.fill ? o.fill[2] : [1, 0.5, 0.5]], eye: h.eye == null ? o.eye : h.eye, night: k === 4 }) : o; }
function stage(o) {
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(50, 1.8, 2, 9000); sc.fog = new T.Fog(o.fog[0], o.fog[1], o.fog[2]); sc.background = null;
  const hemi = new T.HemisphereLight(o.hemi[0], o.hemi[1], o.hemi[2]); sc.add(hemi);
  const sun = new T.DirectionalLight(o.sun[0], o.sun[1]); sun.castShadow = true; const n = G.lv > 1 ? 2048 : 1024, r = o.reach || 200; sun.shadow.mapSize.set(n, n); Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 10, far: 1600 }); sun.shadow.bias = -0.0009; sun.shadow.normalBias = 0.5; sun.shadow.radius = G.lv > 1 ? 3.2 : 1.6; sc.add(sun, sun.target);
  if (o.fill) { const f = new T.DirectionalLight(o.fill[0], o.fill[1]); f.position.set(...o.fill[2]); sc.add(f); }
  const eye = new T.DirectionalLight('#fff4e2', o.eye == null ? 0.85 : o.eye); sc.add(eye, eye.target);   /* a soft light from where you look: nothing in front of you is ever black */
  const dome = new T.Mesh(new T.SphereGeometry(7000, 24, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color(o.sky[0]) }, b: { value: new T.Color(o.sky[1]) }, c: { value: new T.Color(o.sky[2] || o.sky[1]) } }, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float h;uniform vec3 a,b,c;void main(){float q=floor(clamp(h*1.5,0.,1.)*14.)/14.;vec3 k=mix(b,a,smoothstep(.06,.75,q));k=mix(c,k,smoothstep(0.,.16,h));gl_FragColor=vec4(k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
  dome.renderOrder = -10; dome.frustumCulled = false; sc.add(dome);
  const dir = V(...o.from).normalize(), ticks = [];
  return { sc, cam, sun, hemi, dome, dir, ticks, o, tick(f) { ticks.push(f); },
    shine(x, y, z) { const q = r * 2 / n; x = Math.round(x / q) * q; z = Math.round(z / q) * q; sun.target.position.set(x, y, z); sun.position.set(x + dir.x * 700, y + dir.y * 700, z + dir.z * 700); dome.position.copy(cam.position); eye.position.set(cam.position.x, cam.position.y + 60, cam.position.z); eye.target.position.set(x, y, z); },
    bin() { sc.traverse((m) => { if (m.isInstancedMesh) m.dispose(); if (m.geometry && !m.userData.k) m.geometry.dispose(); const L = m.material ? [].concat(m.material) : []; for (const q of L) if (!m.userData.k) { if (q.map && q.map !== glowT && !m.isSprite) q.map.dispose(); q.dispose(); } }); sun.shadow.map && sun.shadow.map.dispose(); } };
}

/* ---------- High: soft light round lamps, and the edges of the picture out of focus, like a photo of a small paper world ---------- */
let post = null;
function makePost() {
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
  const rt = (s) => { const t = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: s || 0 }); t.texture.generateMipmaps = false; return t; }, full = rt(4), A = [rt(), rt()], B = [rt(), rt()];
  const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', mat = (fs, un) => new T.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 u;' + fs, uniforms: un, depthTest: false, depthWrite: false, toneMapped: false });
  const down = mat('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);c+=clamp(texture2D(t,u+o*p).rgb,0.,6.);}gl_FragColor=vec4(c/4.,1.);}', { t: { value: null }, p: { value: new T.Vector2() } });
  const blur = mat('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: { value: null }, d: { value: new T.Vector2() } });
  const end = mat('uniform sampler2D t,a,b;uniform float y0,y1,bl,sp;uniform vec3 tint;void main(){float q=max(smoothstep(y1,y1+.34,u.y),smoothstep(y0,y0-.26,u.y));vec2 c0=u-.5;q=max(q,sp*smoothstep(.2,.62,length(c0*vec2(1.,.6))));vec3 s=texture2D(t,u).rgb,m=texture2D(a,u).rgb,w=texture2D(b,u).rgb;vec3 c=mix(s,m,smoothstep(0.,.55,q));c=mix(c,w,smoothstep(.7,1.35,q)*.7);vec3 g=max(m-.75,0.)*.55+max(w-.6,0.)*.75;c+=g*bl;float v=1.-dot(c0,c0)*.55;c*=v*tint;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', { t: { value: full.texture }, a: { value: A[0].texture }, b: { value: B[0].texture }, y0: { value: 0.12 }, y1: { value: 0.62 }, bl: { value: 1 }, sp: { value: 0 }, tint: { value: new T.Color('#ffffff') } }); end.toneMapped = true;
  const pass = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qs, qc); };
  const P = { end, size() { full.setSize(pw, ph); const a = Math.max(2, pw >> 2), b = Math.max(2, ph >> 2); A.forEach((t) => t.setSize(a, b)); B.forEach((t) => t.setSize(Math.max(2, a >> 1), Math.max(2, b >> 1))); },
    draw(sc, cam) {
      R.setRenderTarget(full); R.render(sc, cam); down.uniforms.t.value = full.texture; down.uniforms.p.value.set(1 / pw, 1 / ph); pass(down, A[0]);
      for (const L of [A, B]) { if (L === B) { down.uniforms.t.value = A[0].texture; down.uniforms.p.value.set(1 / A[0].width, 1 / A[0].height); pass(down, B[0]); } for (let k = 0; k < (L === B ? 2 : 1); k++) { blur.uniforms.t.value = L[0].texture; blur.uniforms.d.value.set(1 / L[0].width, 0); pass(blur, L[1]); blur.uniforms.t.value = L[1].texture; blur.uniforms.d.value.set(0, 1 / L[0].height); pass(blur, L[0]); } }
      pass(end, null);
    } }; P.size(); return P;
}
function render(o = {}) {
  if (G.lv > 1) { if (!post) post = makePost(); const u = post.end.uniforms; u.y0.value = o.y0 == null ? 0.1 : o.y0; u.y1.value = o.y1 == null ? 0.62 : o.y1; u.bl.value = o.bloom == null ? 1 : o.bloom; u.sp.value = o.speed || 0; post.draw(S.sc, S.cam); }
  else { R.setRenderTarget(null); R.render(S.sc, S.cam); }
}

/* ---------- little things in the air: confetti, dust, snow: one drawing for all of them ---------- */
function flock(sc, max, shape, mat) {
  const m = new T.InstancedMesh(shape || new T.PlaneGeometry(1, 1), mat || paper({ side: T.DoubleSide, grain: 0.1 }), max); m.frustumCulled = false; m.castShadow = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.setColorAt(0, col0.set('#fff')); sc.add(m);
  const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = V(0, 0, 0), Z = V(1, 1, 1); let n = 0;
  return { m, begin() { n = 0; }, put(x, y, z, s, a, b, c, col, sy) { if (n >= max) return; if (S) { const c = S.cam.position, d = Math.hypot(x - c.x, y - c.y, z - c.z); if (d < 34) return; if (d < 90) s *= d / 90; }   /* (right in front of your eyes a scrap would hide the road) */ P.set(x, y, z); Q.setFromEuler(E.set(a, b, c)); Z.set(s, sy || s, s); m.setMatrixAt(n, M.compose(P, Q, Z)); const k = anyCol(col); m.instanceColor.setXYZ(n, k[0], k[1], k[2]); n++; }, end() { m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } };
}
const anyKept = {};
function anyCol(c) { if (anyKept[c]) return anyKept[c]; const m = /rgba?\(([^)]+)\)/.exec(c); let k; if (m) { const q = m[1].split(',').map(Number); col0.setRGB(q[0] / 255, q[1] / 255, q[2] / 255, T.SRGBColorSpace); k = [col0.r, col0.g, col0.b]; } else k = rgb(c); return (anyKept[c] = k); }
/* paper scraps of my own: they pop, turn over and sail down */
const bits = [];
function burst(x, y, z, n, cols, o = {}) { for (let k = 0; k < n && bits.length < 260; k++) { const a = Math.random() * TAU, v = (o.v || 2) * (0.4 + Math.random() * 0.8); bits.push({ x, y, z, vx: Math.cos(a) * v + (o.vx || 0), vy: (o.up || 2) * (0.5 + Math.random()), vz: Math.sin(a) * v + (o.vz || 0), a: Math.random() * 6, b: Math.random() * 6, w: Math.random() * 0.4 - 0.2, s: (o.s || 2.4) * (0.6 + Math.random() * 0.8), c: cols[k % cols.length], t: (o.life || 70) * (0.7 + Math.random() * 0.6), g: o.g == null ? 0.09 : o.g }); } }
function bitsStep(F, k, floor = 0.6, small = null) { for (let i = bits.length - 1; i >= 0; i--) { const p = bits[i]; p.t -= k; if (p.t <= 0) { bits.splice(i, 1); continue; } p.vy = Math.max(p.vy - p.g * k, -0.9); p.vx *= 1 - 0.03 * k; p.vz *= 1 - 0.03 * k; p.x += p.vx * k; p.y = Math.max(floor, p.y + p.vy * k); p.z += p.vz * k; if (p.y > floor + 0.1) { p.a += p.w * k; p.b += 0.12 * k; } F.put(p.x, p.y, p.z, p.s * Math.min(1, p.t / 14) * (small ? small(p.x, p.z) : 1), p.a, p.b, 0, p.c); } }

const kit = { cutGeo, wordSprite, rimMat, T, G, V, Batch, cut, canvas, texOf, paper, lit, glow, flock, burst, seed, clamp, lerp, ss, CREAM, INK, rgb8, uni, PI, TAU, get clock() { return clock; } };
const worlds = window.KV_PAPER_WORLDS(kit), brawls = window.KV_PAPER_BRAWL(kit, worlds), rides = window.KV_PAPER_RIDES(kit);

/* ============================================================
   FAMILY KART
   ============================================================ */
/* a ride: a folded card model (paper-rides.js), wheels that turn */
const DARKT = '#26232d', rideGeo = {};
function ride(who, mine) {
  if (!rideGeo[who]) {
    const B = new Batch(), I = rides.SPEC[who]; B.grain(1.5, 0.05); rides.MAKE[who](B);
    const wg = I.w.map((w) => { const q = new Batch(); q.grain(0, 0); const r = w.r, d = w.w, n = 14; q.at(0, 0, 0, 0, 1, PI / 2); q.tube(0, -d / 2, 0, r, r, d, n, [DARKT, '#3b3644'], DARKT); q.at(0, 0, 0, 0, 1, PI).tube(0, -d / 2, 0, r, r, d, n, DARKT, DARKT).up(); for (const e of [0, PI]) { q.at(0, 0, 0, 0, 1, e); q.tube(0, d / 2, 0, r * 0.62, r * 0.54, 0.6, 10, I.hub, I.hub).tube(0, d / 2 + 0.6, 0, r * 0.22, r * 0.2, 0.4, 6, CREAM, CREAM); for (let k = 0; k < 5; k++) q.at(0, d / 2 + 0.5, 0, k / 5 * TAU).box(0, 0, r * 0.34, r * 0.12, 0.3, r * 0.3, INK).up(); q.up(); } return { g: q.geo(1), x: w.x, y: r, z: w.z, r, front: w.front }; });
    rideGeo[who] = { g: B.geo(1), w: wg, len: I.len, wid: I.wid };
  }
  const q = rideGeo[who], g = new T.Group(), mat = paper({ vertexColors: true, grain: 0.2 }, true), body = new T.Group(), m = new T.Mesh(q.g, mat); m.castShadow = m.receiveShadow = true; m.userData.k = 1; body.add(m, rimOf(q.g), preOf(q.g)); g.add(body);
  const wheels = q.w.map((w) => { const h = new T.Group(), k = new T.Mesh(w.g, mat); k.userData.k = 1; k.castShadow = true; k.add(rimOf(w.g), preOf(w.g)); h.position.set(w.x, w.y, w.z); h.add(k); g.add(h); return { h, k, r: w.r, front: w.front }; });
  const fl = [-1, 1].map((d) => { const f = new T.Mesh(new T.ConeGeometry(2.6, 13, 5), lit('#ffb02e', { p: 2.2 })); f.rotation.z = PI / 2; f.position.set(-q.len / 2 - 5, 4, d * q.wid * 0.25); f.visible = false; g.add(f); const i = new T.Mesh(new T.ConeGeometry(1.4, 8, 5), lit('#fff3b0', { p: 3 })); i.position.y = -1; f.add(i); return f; });
  const gw = glow('#ffb02e', 60, 0); gw.position.set(-q.len / 2 - 4, 5, 0); g.add(gw);
  body.add(rides.plate(rides.SPEC[who].plate)); const seat = SEAT[who], man = new T.Group(), turn = driver(who, mine); turn.rotation.y = PI / 2; man.add(turn); man.position.set(seat.x, seat.y / seat.r, 0); man.scale.setScalar(seat.s / seat.r); body.add(man); g.scale.setScalar(seat.r);
  return { g, body, mat, man, turn, look: 0, lookT: 0, seat, rims: [], wheels, fl, gw, q, spin: 0, y: 0, vy: 0, sq: 0, lean: 0, pit: 0 };
}
/* WHO DRIVES: the family themselves, cut out of thick card, sitting in (or looking out of) their ride. The back of a head is made from the front:
   face: from which row there is a face, body: where the shirt starts, hips: where they end in the seat; hair and shirt colours */
const WHO = { kinan: { face: 21, body: 28, hips: 34, hair: ['#5b3620', '#6d4428', '#94633c'], top: ['#c2414f', '#ab3543'] }, mom: { hips: 34 }, dad: { hips: 34 }, shad: { hips: 34 }, chenoa: { hips: 37 } };
const drvKept = new Map();
function driver(who, mine) {
  const pic = G.driverPic(who, mine), I = WHO[who]; let k = drvKept.get(pic.id);
  if (!k) {
    const h = I.hips, half = (c) => canvas(c.width, h, (g) => g.drawImage(c, 0, 0)), src = half(pic.c);
    const back = pic.back ? half(pic.back) : canvas(src.width, h, (g) => { g.drawImage(src, 0, 0); const d = g.getImageData(0, 0, src.width, h), D = d.data; if (!I.face) return;
      for (let y = I.face; y < h; y++) for (let x = 0; x < src.width; x++) { const i = (y * src.width + x) * 4, m = Math.max(D[i], D[i + 1], D[i + 2]); if (D[i + 3] < 110) continue; const al = (u, v) => D[((y + v) * src.width + x + u) * 4 + 3] > 110; if (m < 40 && !(al(-1, 0) && al(1, 0) && al(0, -1) && (y + 1 >= h || al(0, 1)) && y < I.body - 1)) continue; let c = 0; if (y < I.body) { const v = Math.abs(x - 23.5), s = y - I.face; c = s === 1 && v > 1 && v < 6 || s === 2 && v > 5 && v < 7 ? I.hair[2] : (x * 5 + (y >> 1) * 3) % 4 === 0 ? I.hair[1] : I.hair[0]; } else if (x > 18 && x < 29) c = I.top[(x + y * 2) % 7 === 0 ? 1 : 0]; if (c) { const q = rgb8(c); D[i] = q[0]; D[i + 1] = q[1]; D[i + 2] = q[2]; } }
      g.putImageData(d, 0, 0); });
    drvKept.set(pic.id, k = { f: cutGeo(src, { deep: 4, glow: 0.3 }), b: cutGeo(back, { deep: 4, glow: 0.3 }) });
  }
  const g = new T.Group(), M = [k.f, k.b].map((q) => { const m = new T.Mesh(q.geo, q.mat); m.castShadow = m.receiveShadow = true; m.userData.k = 1; g.add(m); return m; }); g.userData = { f: M[0], b: M[1] }; return g;
}
/* where they sit: x along the ride, y up, how big; how big the ride itself is drawn */
const SEAT = { kinan: { x: -1, y: 6.5, s: 1.12, r: 1 }, mom: { x: -1, y: 10, s: 1.12, r: 1 }, dad: { x: 11, y: 15.5, s: 1.08, r: 1 }, shad: { x: 0, y: 17, s: 1.08, r: 1 }, chenoa: { x: 9, y: 16, s: 1.08, r: 1 } };
/* a name on a paper label */
function tag(name, color) {
  const f = 'bold 26px "Pixelify Sans",monospace', m = canvas(4, 4).getContext('2d'); m.font = f; const w = Math.ceil(m.measureText(name).width) + 26, c = canvas(w, 40, (g) => { g.fillStyle = 'rgba(27,18,32,.35)'; g.fillRect(3, 5, w - 3, 35); g.fillStyle = CREAM; g.fillRect(0, 0, w - 4, 36); g.fillStyle = color; g.fillRect(0, 0, 7, 36); g.fillRect(0, 32, w - 4, 4); g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(name, w / 2 + 1, 17); });
  const s = new T.Sprite(new T.SpriteMaterial({ map: texOf(c, { soft: true }), transparent: true, depthWrite: false, fog: false, toneMapped: false })); s.userData.r = w / 40; s.center.set(0.5, 0); s.renderOrder = 5; return s;
}
/* words as stickers, sharp on every screen: 'pop' a hit word, 'tag' a name on a label, 'you' the gold label with a point */
const wordKept = new Map();
function wordTex(kind, text, color) {
  const key = kind + color + text; let q = wordKept.get(key); if (q) { q.n = clock; return q; } const px = kind === 'pop' ? 30 : 26, f = 'bold ' + px + 'px "Pixelify Sans",monospace', m = canvas(4, 4).getContext('2d'); m.font = f; const w = Math.ceil(m.measureText(text).width) + 26, h = kind === 'you' ? 50 : 42;
  const c = canvas(w, h, (g) => { g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (kind === 'pop') { g.strokeStyle = 'rgba(27,18,32,.4)'; g.lineWidth = 13; g.strokeText(text, w / 2 + 2, 24); g.strokeStyle = CREAM; g.lineWidth = 12; g.strokeText(text, w / 2, 21); g.strokeStyle = INK; g.lineWidth = 6; g.strokeText(text, w / 2, 21); g.fillStyle = color; g.fillText(text, w / 2, 21); return; }
    const y = kind === 'you'; g.fillStyle = 'rgba(27,18,32,.35)'; g.fillRect(3, 5, w - 3, 35); g.fillStyle = y ? color : CREAM; g.fillRect(0, 0, w - 4, 36); if (y) { g.beginPath(); g.moveTo(w / 2 - 12, 36); g.lineTo(w / 2 + 8, 36); g.lineTo(w / 2 - 2, 50); g.fill(); } else { g.fillStyle = color; g.fillRect(0, 0, 7, 36); g.fillRect(0, 32, w - 4, 4); } g.fillStyle = INK; g.fillText(text, w / 2 + (y ? -2 : 1), y ? 19 : 17); });
  q = { t: texOf(c, { soft: true }), r: w / h, h, n: clock }; wordKept.set(key, q); if (wordKept.size > 160) { let o = null, ok = null; wordKept.forEach((v, k) => { if (!o || v.n < o.n) { o = v; ok = k; } }); o.t.dispose(); wordKept.delete(ok); } return q;
}
function wordSprite(sc) { const s = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false })); s.center.set(0.5, 0); s.renderOrder = 20; sc.add(s); s.userData.say = (kind, text, color, x, y, high, a = 1, k = 1) => { const q = wordTex(kind, text, color), h = high * q.h / 42 * k; if (s.material.map !== q.t) { s.material.map = q.t; s.material.needsUpdate = true; } s.material.opacity = a; s.position.set(x, y, 0); s.scale.set(h * q.r, h, 1); s.visible = true; }; return s; }
/* the line round everything closer than d to the road: marching squares on a coarse map of distances */
function outline(P, size, d) {
  const C = 12, N = Math.ceil((size + 480) / C), o = -240, f = new Float32Array((N + 1) * (N + 1)); f.fill(9e9);
  const pt = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; pt.push([p.x, p.y], [(p.x + q.x) / 2, (p.y + q.y) / 2]); }
  const rr = Math.ceil((d + 30) / C); for (const p of pt) { const cx = Math.round((p[0] - o) / C), cy = Math.round((p[1] - o) / C); for (let j = Math.max(0, cy - rr); j <= Math.min(N, cy + rr); j++) for (let i = Math.max(0, cx - rr); i <= Math.min(N, cx + rr); i++) { const x = o + i * C - p[0], y = o + j * C - p[1], q = x * x + y * y, k = j * (N + 1) + i; if (q < f[k]) f[k] = q; } }
  for (let k = 0; k < f.length; k++) f[k] = Math.sqrt(f[k]) - d;
  const seg = new Map(), key = (x, y) => Math.round(x * 4) + ',' + Math.round(y * 4), add = (a, b) => { seg.set(key(a[0], a[1]), [a, b]); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const v = [f[j * (N + 1) + i], f[j * (N + 1) + i + 1], f[(j + 1) * (N + 1) + i + 1], f[(j + 1) * (N + 1) + i]], c = v.map((q) => (q < 0 ? 1 : 0)), n = c[0] + c[1] + c[2] + c[3]; if (!n || n === 4) continue;
    const X = o + i * C, Y = o + j * C, K = [[X, Y], [X + C, Y], [X + C, Y + C], [X, Y + C]], cr = (a, b) => { const t = v[a] / (v[a] - v[b]); return [K[a][0] + (K[b][0] - K[a][0]) * t, K[a][1] + (K[b][1] - K[a][1]) * t]; };
    const E = []; for (let a = 0; a < 4; a++) { const b = (a + 1) % 4; if (c[a] !== c[b]) E.push([cr(a, b), c[a]]); }
    for (let a = 0; a < E.length; a++) if (E[a][1]) { const b = E[(a + 1) % E.length]; add(E[a][0], b[0]); }
  }
  const out = []; while (seg.size) { const [k0, s0] = seg.entries().next().value, L = [s0[0]]; let k = k0; while (seg.has(k)) { const s = seg.get(k); seg.delete(k); L.push(s[1]); k = key(s[1][0], s[1][1]); } if (L.length > 6) { for (let t = 0; t < 2; t++) for (let i = 1; i < L.length - 1; i++) L[i] = [(L[i - 1][0] + L[i][0] * 2 + L[i + 1][0]) / 4, (L[i - 1][1] + L[i][1] * 2 + L[i + 1][1]) / 4]; out.push(L); } } return out;
}
/* every `step` along a line: where, and which way it goes */
function along(L, step, f) { let left = 0, n = 0; for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); while (left < l) { const t = left / l; f(lerp(a[0], b[0], t), lerp(a[1], b[1], t), Math.atan2(b[1] - a[1], b[0] - a[0]), n++); left += step; } left -= l; } }

let kt = null;
/* how high the camera can be over the road: held upright it is highest (kartDraw), and a jump off a ramp takes it with it (31 high at the most, with the ramp) */
const EYE = { up: 1.3, wide: 1.22 }, eyeOver = (me) => (me.camD * 0.52 * 1.12 + 5 + 31 * 0.55 + 7) * EYE.up + 4;
/* what stands or hangs along the road, as a map of little squares: the lowest and the highest bit of card over each. With it kartDraw knows whether anything
   at all is between the camera and your ride, on every track, whatever he put there */
function tallMap(geo, P, reach) {
  const C = 12, N = 220, o = -300, lo = new Float32Array(N * N).fill(9e9), hi = new Float32Array(N * N), on = new Uint8Array(N * N), rr = Math.ceil(reach / C), p = geo.attributes.position.array, ix = geo.index.array;
  for (let i = 0; i < P.length; i += 4) { const cx = Math.round((P[i].x - o) / C), cy = Math.round((P[i].y - o) / C); for (let y = Math.max(0, cy - rr); y <= Math.min(N - 1, cy + rr); y++) { const h = Math.floor(Math.sqrt(Math.max(0, rr * rr - (y - cy) * (y - cy)))); on.fill(1, y * N + Math.max(0, cx - h), y * N + Math.min(N - 1, cx + h) + 1); } }
  for (let i = 0; i < ix.length; i += 3) {
    const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, y1 = Math.max(p[a + 1], p[b + 1], p[c + 1]); if (y1 < 9) continue;
    const x0 = Math.floor((Math.min(p[a], p[b], p[c]) - o) / C), x1 = Math.floor((Math.max(p[a], p[b], p[c]) - o) / C), z0 = Math.floor((Math.min(p[a + 2], p[b + 2], p[c + 2]) - o) / C), z1 = Math.floor((Math.max(p[a + 2], p[b + 2], p[c + 2]) - o) / C); if (x1 < 0 || z1 < 0 || x0 >= N || z0 >= N || x1 - x0 > 12 || z1 - z0 > 12) continue;   /* (the walls of a room are not beside the road) */
    const y0 = Math.min(p[a + 1], p[b + 1], p[c + 1]); for (let z = Math.max(0, z0); z <= Math.min(N - 1, z1); z++) for (let x = Math.max(0, x0); x <= Math.min(N - 1, x1); x++) { const k = z * N + x; if (!on[k]) continue; if (y0 < lo[k]) lo[k] = y0; if (y1 > hi[k]) hi[k] = y1; }
  }
  return (x, z, a, b) => { const i = Math.floor((x - o) / C), j = Math.floor((z - o) / C); if (i < 0 || j < 0 || i >= N || j >= N) return false; const k = j * N + i; return lo[k] < b && hi[k] > a; };
}
const ROAD = 1.6;
const RIB = [[-1, 0], [-1, 1], [-0.5, 1], [0, 1], [0.5, 1], [1, 1], [1, 0]];   /* the road, cut across */
/* the ground: one big sheet, cut fine where the hills are */
/* a wet floor (the mall): blue, with a white shore round it and long shines, so that it cannot be taken for a dry one */
function wetGlints(tr, path, sc) {
  const p = [], ix = [], P = (s, l) => { const q = G.kartPointAt(path, s, l); return [q.x, ROAD + 0.5, q.y]; }, strip = (a, b, f) => { let n = 0; const k0 = p.length / 3; for (let s = a; s <= b; s += 7, n++) { const [l0, l1] = f(s); p.push(...P(s, l0), ...P(s, l1)); if (n) { const k = k0 + n * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } } };
  for (const z of tr._ice) { const edge = (s, d) => d * tr.width * (0.4 + 0.06 * Math.sin((s - z.s) / 23 + d)), r = seed(Math.round(z.s)); for (const d of [-1, 1]) strip(z.s, z.s + z.len, (s) => [edge(s, d) - d * 2.6, edge(s, d) + d * 0.4]); for (const e of [0, 1]) strip(z.s + e * z.len - 1.6, z.s + e * z.len + 6, (s) => [edge(z.s + e * z.len, -1), edge(z.s + e * z.len, 1)]); for (let k = 0; k < z.len / 16; k++) { const s0 = z.s + r() * (z.len - 40) + 6, l = (r() - 0.5) * tr.width * 0.66, L = 18 + r() * 24, w = 1.4 + r() * 2; strip(s0, s0 + L, (s) => { const u = Math.sin(clamp((s - s0) / L, 0, 1) * PI) * w; return [l - u, l + u]; }); } }
  const m = new T.BufferGeometry(); m.setAttribute('position', new T.Float32BufferAttribute(p, 3)); m.setIndex(ix); const o = new T.Mesh(m, lit('#d8f3ff', { p: 1.05, m: { side: T.DoubleSide, transparent: true, opacity: 0.8, depthWrite: false } })); o.renderOrder = 1; sc.add(o);
}
function earthGeo(s, size, hh, tint) {   /* tint: (x, y) => [r, g, b], what the ground's own colour is multiplied by there: a world of several countries */
  if (!hh && !tint) return new T.PlaneGeometry(s, s);
  const m = size / 2, e = size / 2 + 340, N = G.lv > 1 ? 110 : 64, C = []; if (s / 2 > e) C.push(-s / 2, -e - 900); for (let i = 0; i <= N; i++) { const v = -e + 2 * e * i / N; if (Math.abs(v) <= s / 2) C.push(v); } if (s / 2 > e) C.push(e + 900, s / 2); else { C.unshift(-s / 2); C.push(s / 2); }
  const n = C.length, p = [], u = [], q = [], tc = [], ix = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { p.push(C[i], C[j], 0); u.push(C[i] / s + 0.5, C[j] / s + 0.5); const h = hh ? hh(m + C[i], m - C[j]) : { x: 0, y: 0 }; if (tint) tc.push(...tint(m + C[i], m - C[j])); q.push(-h.x, h.y, 1); if (i && j) { const k = j * n + i; ix.push(k - n - 1, k - n, k, k - n - 1, k, k - 1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tc, 3)); g.setIndex(ix); return g;
}
function kartOpen(K) {
  const tr = K.track, size = K.tex.size, W0 = worlds.kart[tr.theme] || worlds.kart.bedroom, st = stage(hour(W0.light(tr), tr.sky)); S = st; const sc = st.sc, path = K.path, P = path.P, n = P.length;
  const X = kt = { K, st, tr, size, W0, rides: [], cam: { fov: 0, roll: 0, sh: 0, y: 0 }, was: {}, skid: [], solid: [], mat: paper({ vertexColors: true }, true), matS: paper({ vertexColors: true, see: true }, true) };
  const hills = G.kartHills(tr), hh = hills.length ? (x, y) => G.kartHillAt(tr, x, y) : null; setHills(hills); X.hy = hh ? (x, y) => hh(x, y).h : () => 0;
  /* the ground: in a room as big as the rug, outside up to the edge of the world */
  const oc = canvas(512, 512, (g) => G.kartGround(g, G.kartTheme(tr), 512, seed(9))), earth = (s) => { const eg = earthGeo(s, size, hh, W0.tint), m = new T.Mesh(eg, paper({ map: texOf(oc, { rep: [s / 512, s / 512] }), grain: 0.42, vertexColors: !!W0.tint, color: new T.Color().setScalar(W0.bright || 1) })); m.rotation.x = -PI / 2; m.position.set(size / 2, 0, size / 2); m.receiveShadow = true; sc.add(m); };
  earth(W0.ownGround ? size : 9000);
  /* the road is a strip of card of its own, glued on */
  { const w = tr.width / 2 + 6, tiles = Math.max(1, Math.round(path.len / rides.tile)), p = [], u = [], c = [], ix = [], E = rgb(CREAM); for (let i = 0; i <= n; i++) { const q = P[i % n], a = q.a, nx = -Math.sin(a), ny = Math.cos(a); for (const [s, y] of RIB) { const px = q.x + nx * w * s, py = q.y + ny * w * s; p.push(px, y ? ROAD : 0, py); u.push((s + 1) / 2, i / n * tiles); c.push(...(y ? [1, 1, 1] : E)); } if (i < n) { const M = RIB.length; for (let j = 0; j < M - 1; j++) { const b = i * M + j; ix.push(b, b + 1, b + M, b + 1, b + M + 1, b + M); } } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); const N = new Float32Array(p.length); for (let i = 1; i < N.length; i += 3) { N[i] = 1; if (hh) { const q = hh(p[i - 1], p[i + 1]); N[i - 1] = -q.x; N[i + 1] = -q.y; } } g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setIndex(ix); const m = new T.Mesh(g, paper({ map: rides.roadTex(G.kartTheme(tr), w * 2), grain: 0.3 }) /* only its upper side: inside a very sharp corner it folds over itself */); m.receiveShadow = true; m.renderOrder = 1; sc.add(m); }
  /* the start line, and a plate under every pair of arrows */
  { const b = new Batch(), at = (s, d) => { const q = G.kartPointAt(path, s, d); return [q.x, ROAD + 0.18, q.y]; }, w = tr.width / 2, N = Math.round(w / 5); b.grain(0, 0); for (let j = 0; j < 3; j++) for (let k = 0; k < N; k++) { const a = -w + k * 2 * w / N, e = a + 2 * w / N, s = -15 + j * 10; b.quad(at(s, e), at(s + 10, e), at(s + 10, a), at(s, a), (j + k) % 2 ? INK : '#ffffff'); } for (const o of tr._boosts) b.quad(at(o.s - 22, o.lat + 23), at(o.s + 22, o.lat + 23), at(o.s + 22, o.lat - 23), at(o.s - 22, o.lat - 23), '#7a3f12'); const m = b.mesh({ cast: false }); m.frustumCulled = false; m.renderOrder = 2; sc.add(m); }
  /* the edge of the road: little blocks of card, two colours in turn */
  const curb = new Batch(); { const cc = G.kartTheme(tr).curb; curb.grain(0, 0); for (const s of [-1, 1]) { const m = Math.round(path.len / 15), pt = (k, d) => { const q = G.kartPointAt(path, k / m * path.len, s * (tr.width / 2 + d)); return [q.x, q.y]; }; let a0 = pt(0, 0), b0 = pt(0, 7); for (let k = 1; k <= m; k++) { const a = pt(k, 0), b = pt(k, 7), y = ROAD + 1.3, c = k % 2 ? cc[0] : cc[1], F = (p, y) => [p[0], y, p[1]]; const Q = (p, q, r, t) => (s > 0 ? curb.quad(p, q, r, t, c) : curb.quad(q, p, t, r, c)); Q(F(b0, y), F(b, y), F(a, y), F(a0, y)); Q(F(b0, 0), F(b, 0), F(b, y), F(b0, y)); Q(F(a, 0), F(a0, 0), F(a0, y), F(a, y)); a0 = a; b0 = b; } } const m = curb.mesh({ cast: false }); m.frustumCulled = false; sc.add(m); }
  /* the wall, piece by piece */
  const B = new Batch(), r = seed(size + n), wall = (worlds.kart[tr.wl] || W0).wall; outline(P, size, tr.width / 2 + G.KART_OFF + 7).forEach((L) => { let k = 0; along(L, wall.step, (x, y, a, i) => { k++; B.at(x, 0, y, -a); wall.put(B, i, r); B.up(); }); });
  /* ramps to climb, arrows that light up */
  X.ramps = tr._ramps.map((q) => { const o = G.kartPointAt(path, q.s, 0), w = tr.width / 2 - 1; B.at(o.x, ROAD, o.y, -o.a); const N = Math.max(4, Math.round(tr.width / 14)); for (let k = 0; k < N; k++) { const a = -w + 2 * w * k / N, b = -w + 2 * w * (k + 1) / N, c = k % 2 ? '#f6c445' : '#2b2440'; B.quad([-16, 0, b], [14, 7, b], [14, 7, a], [-16, 0, a], c); B.quad([14, 0, b], [14, 0, a], [14, 7, a], [14, 7, b], CREAM); } for (const d of [-1, 1]) B.tri([-16, 0, d * w], [14, d > 0 ? 0 : 7, d * w], [14, d > 0 ? 7 : 0, d * w], CREAM); B.up(); return q.s; });
  X.arrows = tr._boosts.map((q) => { const o = G.kartPointAt(path, q.s, q.lat), b = new Batch(); b.grain(0, 0); for (let k = 0; k < 3; k++) { const x = -15 + k * 11; b.quad([x, 0.6, 17], [x + 6, 0.6, 17], [x + 16, 0.6, 0], [x + 10, 0.6, 0], '#ffffff'); b.quad([x + 10, 0.6, 0], [x + 16, 0.6, 0], [x + 6, 0.6, -17], [x, 0.6, -17], '#ffffff'); } const m = new T.Mesh(b.geo(), lit('#ffb02e', { p: 2 })); m.position.set(o.x, ROAD + 0.2, o.y); m.rotation.y = -o.a; sc.add(m); const g = glow('#ffb02e', 74, 0.35); g.position.set(o.x, 10, o.y); sc.add(g); return m; });
  if (tr._ice.length) { const wet = W0.wet, g = new T.MeshPhongMaterial(wet ? { color: '#2f86d8', transparent: true, opacity: 0.82, shininess: 160, specular: '#ffffff', depthWrite: false } : { color: '#cfeaff', transparent: true, opacity: 0.55, shininess: 120, specular: '#ffffff', depthWrite: false }); if (wet) wetGlints(tr, path, sc); for (const z of tr._ice) { const p = [], ix = [], N = []; let k = 0; for (let d = 0; d <= z.len; d += 14, k++) for (const s of [-1, 1]) { const q = G.kartPointAt(path, z.s + d, s * tr.width * (0.4 + 0.06 * Math.sin(d / 23 + s))); p.push(q.x, ROAD + 0.35, q.y); N.push(0, 1, 0); if (d + 14 <= z.len && s < 0) ix.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2); } const m = new T.BufferGeometry(); m.setAttribute('position', new T.Float32BufferAttribute(p, 3)); m.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); m.setIndex(ix); sc.add(new T.Mesh(m, g)); } }
  /* the start: a gate of card with a banner and bunting */
  { const o = G.kartPointAt(path, 0, 0), w = tr.width / 2 + 16, GT = new T.Group(), gb = new Batch(); GT.position.set(o.x, 0, o.y); GT.rotation.y = -o.a; sc.add(GT); X.gateG = GT; for (const d of [-1, 1]) { gb.box(0, 0, d * w, 9, 6, 9, '#2b2440'); for (let k = 0; k < 9; k++) gb.box(0, 6 + k * 12, d * w, 5.4, 12, 5.4, k % 2 ? '#e8364b' : CREAM); gb.ball(0, 118, d * w, 4.6, '#f6c445', 8); } const gm = gb.mesh({ mat: X.mat }); GT.add(gm); X.solid.push(gm);   /* (its banner is higher than the camera, too) */
    const c = canvas(180, 34, (g) => { g.fillStyle = '#e8364b'; g.fillRect(0, 0, 180, 34); for (let k = 0; k < 45; k++) for (const y of [0, 1, 6, 7]) { g.fillStyle = (k + y) % 2 ? '#1b1220' : '#fff'; g.fillRect(k * 4, y < 3 ? y * 4 : 34 - (8 - y) * 4, 4, 4); } g.font = 'bold 17px "Pixelify Sans",monospace'; g.textAlign = 'center'; g.fillStyle = '#1b1220'; g.fillText(tr.banner || 'FAMILY KART', 91, 24, 160); g.fillStyle = '#ffe9a8'; g.fillText(tr.banner || 'FAMILY KART', 90, 23, 160); });
    const m = new T.Mesh(new T.BoxGeometry(2.4, 24, w * 2), [0, 1, 2, 3, 4, 5].map((k) => (k < 2 ? paper({ map: texOf(c) }) : paper({ color: CREAM })))); m.position.set(0, 102, 0); m.castShadow = true; GT.add(m); X.gate = m; }
  W0.build({ X, sc, st, B, size, tr, K, path, r, near: (x, y) => { let d = 9e9; for (let i = 0; i < n; i += 3) { const q = Math.hypot(P[i].x - x, P[i].y - y); if (q < d) d = q; } return d; } });
  K.deco.forEach((d) => { if (d.gone) return; const s = (d.big || 1.05) * (d.mine ? worlds.small[d.kind] || 1 : 1); B.at(d.x, 0, d.y, r() * TAU, s); (worlds.deco[d.kind] || worlds.deco.block)(B, r); B.up(); });
  rides.roadside(B, tr, path, (x, y) => { let d = 9e9; for (let i = 0; i < n; i += 2) { const q = Math.hypot(P[i].x - x, P[i].y - y); if (q < d) d = q; } return d; }, X.hy, eyeOver(K.karts[K.me]), K.signs);
  const all = B.mesh({ mat: X.mat }); all.frustumCulled = false; sc.add(all); X.solid.push(all); X.tall = tallMap(all.geometry, P, tr.width / 2 + G.KART_OFF + 120);
  /* gifts, candles, things on the road */
  X.gifts = K.boxes.map((b, k) => { const m = worlds.gift(k); m.position.set(b.x, 9, b.y); sc.add(m); return m; });
  { const b = new Batch(); b.grain(0, 0); b.tube(0, 0, 0, 1.9, 1.9, 9, 8, ['#ff6fae', '#fff0f7', '#ff6fae', '#ff9ccc'], CREAM); b.tube(0, 9, 0, 0.35, 0.35, 1.4, 4, INK); const g = b.geo(), c = new T.InstancedMesh(g, paper({ vertexColors: true, grain: 0.15 }, true), K.cands.length); c.castShadow = true; c.frustumCulled = false; sc.add(c); const fg = new T.ConeGeometry(1.7, 5, 6), f = new T.InstancedMesh(fg, lit('#ffc04a', { p: 2.4 }), K.cands.length); f.frustumCulled = false; sc.add(f); X.cand = { c, f }; }
  X.movers = K.movers.map((m) => { const o = worlds.mover(m.kind); sc.add(o); return o; });
  X.rides = K.karts.map((k) => { const o = ride(k.who, k === K.karts[K.me]); sc.add(o.g); return o; });
  X.tags = K.karts.map((k, i) => { if (i === K.me) return null; const s = tag(k.name, G.DRIVERS[k.who].color); sc.add(s); return s; });
  X.shots = new Map(); X.hz = new Map();
  X.fl = flock(sc, 420); X.fs = flock(sc, 200, null, (() => { const m = lit('#ffffff', { p: 1.1 }); m.side = T.DoubleSide; return m; })());   /* fs: the sparks of a drift: they shine by themselves */
  /* the glow at the back wheels in a drift: the colour, and a hot middle; only the two sprites of a ride that drifts are drawn */
  for (const o of X.rides) o.sp = o.wheels.filter((w) => !w.front).slice(0, 2).map((w) => [glow('#ffffff', 1, 0.95), glow('#ffffff', 1, 1)].map((s) => { s.position.set(w.h.position.x - 2, 4, w.h.position.z * 1.1); s.visible = false; s.renderOrder = 4; o.g.add(s); return s; })); for (const o of X.rides) for (const pr of o.sp) { pr[0].material.blending = T.NormalBlending; if (o === X.rides[K.me]) for (const s of pr) s.material.depthTest = false; }   /* (added to an orange road, blue light was white; and the road cut the lower half of it off) */
  K.karts.forEach((k, i) => { if (k.who === 'dad') { X.rides[i].wind = windCone(); sc.add(X.rides[i].wind); } }); X.sk = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: '#1b1220', transparent: true, opacity: 0.32, depthWrite: false }), 260); X.sk.frustumCulled = false; X.sk.count = 0; X.skN = 0; X.sk.renderOrder = 2; sc.add(X.sk);
  X.air = worlds.air(tr.air || W0.air, sc); bits.length = 0;
  /* the crowd: at the start and in a few more places, on a bench behind the wall */
  { const pics = G.raceCrowd(), story = K.karts.some((k) => k.who === 'lapcar'), at = [], bench = new Batch(), lat = tr.width / 2 + G.KART_OFF + 22, far = (x, y, s) => { for (let i = 0; i < n; i += 2) { const q = Math.hypot(P[i].x - x, P[i].y - y); if (q < tr.width / 2 + 46) return false; } return true; }; let c = 0;
    for (const f of [0.965, 0.07, 0.2, 0.36, 0.52, 0.68, 0.84]) for (const sd of [-1, 1]) { if (f > 0.1 && (Math.round(f * 100) + sd) % 3 === 0) continue; const s = f * path.len; const o = G.kartPointAt(path, s, sd * (tr.mir ? -lat : lat)); if (!far(o.x, o.y, s)) continue; const m = G.kartPointAt(path, s, 0); bench.at(o.x, 0, o.y, -Math.atan2(m.y - o.y, m.x - o.x) + PI / 2).grain(5, 0.08).box(0, 0, 0, 122, 9, 22, { t: CREAM, s: '#c2414f' }).box(0, 9, -15, 122, 10, 10, { t: CREAM, s: '#3f6fae' }).up();
      for (let k = 0; k < 6; k++) { const row = k > 2 ? 1 : 0, u = (k % 3 - 1) * 39 + (row ? 9 : -9) + (c % 3 - 1) * 3, w = (row ? 15 : 0) * sd, q = pics[row ? (c + k) % 3 : 3 + (c * 2 + k) % (pics.length - 3)]; if (story && q.id === 'roma') continue;   /* (in the story one seat in the stands stays empty: somebody is not watching, somebody is driving) */ at.push({ q, x: o.x + Math.cos(o.a) * u - Math.sin(o.a) * w, z: o.y + Math.sin(o.a) * u + Math.cos(o.a) * w, y: row ? 19 : 9, p: k * 1.7 + c, s: q.pet ? 1.25 : 1.35 }); } c++; }   /* three pets, and three people behind them: room between them, so they read as somebody */
    if (at.length) sc.add(bench.mesh()); X.crowd = pics.map((q) => { const L = at.filter((a) => a.q === q); if (!L.length) return null; let k = cutKept.get('cr' + q.id); if (!k) cutKept.set('cr' + q.id, k = cutGeo(q.c, { deep: 3, glow: 0.35 })); const m = new T.InstancedMesh(k.geo, k.mat, L.length); m.userData.k = 1; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; sc.add(m); return { m, L }; }).filter(Boolean); }
}
/* Dad's vacuum: a cone of wind from the front of his truck to whoever it has got hold of, and rings that run down it into the truck. One unit long and wide: kartDraw stretches it */
function windCone() {
  const g = new T.Group(), mat = (c, a) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: a, depthWrite: false, side: T.DoubleSide, fog: false }), c = new T.Mesh(new T.CylinderGeometry(1, 0.2, 1, 16, 8, true), mat('#bfe4ff', 0.24)); c.rotation.z = -PI / 2; c.position.x = 0.5; c.frustumCulled = false; c.renderOrder = 5; g.add(c);
  const rg = new T.RingGeometry(0.84, 1, 22), rm = [mat('#ffffff', 0.8), mat('#7cc4f2', 0.8)]; g.userData = { cone: c, rings: [0, 1, 2, 3, 4, 5, 6].map((i) => { const m = new T.Mesh(rg, rm[i % 2]); m.rotation.y = PI / 2; m.frustumCulled = false; m.renderOrder = 6; g.add(m); return m; }) }; g.visible = false; return g;
}
const M4 = new T.Matrix4(), Qt = new T.Quaternion(), Eu = new T.Euler(), P3 = V(0, 0, 0), S3 = V(1, 1, 1);
const setM = (im, i, x, y, z, rx, ry, rz, sx, sy, sz) => { im.setMatrixAt(i, M4.compose(P3.set(x, y, z), Qt.setFromEuler(Eu.set(rx, ry, rz, 'YXZ')), S3.set(sx, sy, sz))); };
function kartDraw(K) {
  const X = kt, sc = X.st.sc, tr = X.tr, k60 = dt * 60, me = K.karts[K.me], f0 = K.t, path = K.path;
  /* small things you have just driven past stand between the camera and your ride: they fold away there (0: gone, 1: as big as ever) */
  const cp0 = X.st.cam.position, cx = me.x - cp0.x, cy = me.y - cp0.z, cd = Math.hypot(cx, cy) || 1, race = K.state !== 'countdown' && !K.shot, past = (x, y, r) => { if (!race) return 1; const kx = x - cp0.x, ky = y - cp0.z, al = (kx * cx + ky * cy) / cd; return al < 0 || al > cd - 14 ? 1 : clamp(Math.max((Math.abs(kx * cy - ky * cx) / cd - 16 * al / cd - r) / 12, (al - cd + 34) / 20), 0, 1); };
  /* the rides */
  K.karts.forEach((k, i) => {
    const o = X.rides[i], on = Math.abs(k.lat) < tr.width / 2 + 6; let base = on ? ROAD : 0;
    for (const s of X.ramps) { const d = G.kWrap(k.s - s, path.len); if (d > -20 && d < 16 && Math.abs(k.lat) < tr.width / 2) base += clamp((d + 20) / 34, 0, 1) * 7; }
    o.y = k.z > 0 ? Math.max(base, o.y * 0.9) : lerp(o.y, base, Math.min(1, 0.45 * k60)); if (o.air && k.z <= 0) { o.sq = 1; burst(k.x, 2, k.y, 6, ['#efe6d2', '#d9cdb4'], { v: 1.4, up: 0.7, s: 3, life: 26 }); } o.air = k.z > 0; o.sq = Math.max(0, o.sq - 0.09 * k60);
    o.g.position.set(k.x, o.y + k.z, k.y); o.g.rotation.set(0, -(k.a + k.spinA + (k.trickA || 0)), 0);
    if (k !== me) { const cam = X.st.cam.position, mx = me.x - cam.x, my = me.y - cam.z, md = Math.hypot(mx, my) || 1, kx = k.x - cam.x, ky = k.y - cam.z, al = (kx * mx + ky * my) / md, side = Math.abs(kx * my - ky * mx) / md, hide = race && al < md - 4 && side < (K.lap && al < md * 0.6 ? 70 : 20 + 26 * Math.max(0, al) / md); o.fade = clamp((o.fade == null ? 1 : o.fade) + (hide ? -0.25 : 0.1) * k60, 0, 1); o.man.visible = o.fade > 0.5 && !k.out; o.g.visible = o.fade > 0.02; const f = o.fade < 0.97; if (f !== !!o.mat.transparent) { o.mat.transparent = f; o.mat.needsUpdate = true; o.g.traverse((m) => { if (m.material === rimMat) m.visible = !f; else if (m.material === preMat) m.visible = f; else if (m.material === o.mat) m.renderOrder = f ? 6 : 0; }); } o.mat.opacity = f ? o.fade : 1; }
    const st = clamp(k.st || 0, -1, 1); o.lean = lerp(o.lean, clamp((k.slide || 0) * 0.32 + st * 0.05 * Math.min(1, k.v / 2), -0.3, 0.3), 0.18 * k60); o.pit = lerp(o.pit, clamp((k.vz || 0) * 0.09, -0.25, 0.3) + (k.boostT > 0 ? 0.09 : 0), 0.2 * k60);
    const j = k.v > 0.3 ? Math.sin(f0 * 0.9 + i * 2) * 0.12 * Math.min(1, k.v) : Math.sin(f0 * 0.5 + i) * 0.08, q = 1 - 0.16 * Math.sin(o.sq * PI); o.body.position.y = j; o.body.rotation.set(o.lean, 0, o.pit); o.body.scale.set(2 - q, q, 2 - q);
    o.spin -= k.v * k60 / 4.2; for (const w of o.wheels) { w.k.rotation.z = o.spin; w.h.rotation.y = w.front ? -st * 0.42 : 0; }
    /* the driver: leans into the bend, jumps in the seat, and turns round like a sheet of paper to look at whoever is right behind */
    { const near = k !== me && k.lapPos == null ? Math.hypot(k.x - me.x, k.y - me.y) : 999; o.lookT -= k60; if (o.lookT < -260 - i * 60 && near < 230 && k.place < me.place && K.state === 'race') o.lookT = 110; const cp = X.st.cam.position, to = Math.atan2(-(cp.z - k.y), cp.x - k.x), face = o.lookT > 0 || k.done || Math.cos(to + k.a) > 0.1, own = -(k.a + k.spinA + (k.trickA || 0));
      /* like every figure of paper it shows its picture, never its edge: the back when you are behind it, the face when you are in front, and it flips over between */
      o.look = clamp(o.look + (face ? 0.09 : -0.09) * k60, 0, 1); const u = o.turn.userData, w = ss(o.look); u.f.visible = w > 0.5; u.b.visible = !u.f.visible; o.turn.rotation.y = to + PI / 2 - own + (u.f.visible ? (w - 1) * PI : w * PI); o.man.rotation.set(-st * 0.16 - (k.slide || 0) * 0.25, 0, -o.pit * 0.7 + (k.boostT > 0 ? 0.16 : 0)); const hp = Math.abs(Math.sin(f0 * 0.23 + i * 1.7)) * Math.min(1, k.v / 2) * 0.7 + (k.done ? Math.abs(Math.sin(clock * 7)) * 5 : 0) + Math.max(0, (k.z || 0) * 0.12); o.man.position.y = (o.seat.y + hp) / o.seat.r; if (k.sit != null) o.man.position.z = k.sit;   /* (moved over: somebody sits beside him) */ }
    { const sg = G.kartStage(k), up = k.sparkT || 0, on = (sg > 0 || up > 0) && k.z <= 0 && o.g.visible, q = G.KART_GLOW[sg || 1]; for (const pr of o.sp) { const j = 0.9 + 0.2 * Math.random(); pr[0].visible = pr[1].visible = on; if (on) { pr[0].material.color.set(q[0]).multiplyScalar(1.15); pr[1].material.color.set(q[1]); pr[0].scale.setScalar((20 + sg * 10 + up * 1.4) * j); pr[1].scale.setScalar((6 + sg * 2.5 + up * 0.7) * j); } } }
    if (o.wind) { const on = k.vacT > 0; o.wind.visible = on; if (on) { const v = G.kartVacTo(k), a = v ? Math.atan2(v.y - k.y, v.x - k.x) : k.a, L = v ? Math.hypot(v.x - k.x, v.y - k.y) : 230, e = o.q.len * 0.42, w = o.wind; w.position.set(k.x + Math.cos(k.a) * e, o.y + 13, k.y + Math.sin(k.a) * e); w.rotation.y = -a; w.scale.set(Math.max(20, L - e), 24, 24); w.userData.cone.material.opacity = k === me ? 0.2 : 0.26; w.userData.rings.forEach((m, n) => { const u = ((n / 7 - clock * 1.5) % 1 + 1) % 1; m.position.x = u; m.scale.setScalar(0.2 + 0.8 * u); }); } }
    const bo = k.boostT > 0; for (const f of o.fl) { f.visible = bo; if (bo) f.scale.set(1, 0.7 + Math.random() * 0.7, 1); } o.gw.material.opacity = lerp(o.gw.material.opacity, bo ? 0.75 : k.starT > 0 ? 0.5 : 0, 0.2);
    if (k.starT > 0) { const h = (f0 * 0.02 + i * 0.2) % 1; o.mat.emissive.setHSL(h, 0.9, 0.5); o.mat.emissiveIntensity = 0.55; o.gw.material.color.setHSL(h, 0.9, 0.6); } else { o.mat.emissiveIntensity = 0; o.gw.material.color.set('#ffb02e'); }
    if (!K.over && k.driftT > 2 && k.z <= 0 && f0 !== X.lastF && f0 % 2 === 0) for (const w of o.wheels) if (!w.front) { P3.set(w.h.position.x, 0, w.h.position.z).applyQuaternion(o.g.quaternion); const id = X.skN++ % 260; M4.compose(V(k.x + P3.x, ROAD + 0.3, k.y + P3.z), Qt.setFromEuler(Eu.set(-PI / 2, 0, -(k.a - k.slide * 0.5) + 0, 'YXZ')), S3.set(k.v * 2.4, 2.4, 1)); X.sk.setMatrixAt(id, M4); X.sk.count = Math.min(260, X.skN); X.sk.instanceMatrix.needsUpdate = true; }
  });
  /* gift boxes burst into scraps */
  K.boxes.forEach((b, i) => { const m = X.gifts[i], on = !b.t; if (X.was['b' + i] && !on) burst(b.x, 10, b.y, 26, m.userData.cols, { v: 2.1, up: 2.6, s: 3.6, vx: Math.cos(me.a) * me.v * 0.6, vz: Math.sin(me.a) * me.v * 0.6 }); if (!X.was['b' + i] && on) m.userData.born = 0; X.was['b' + i] = on; m.visible = on; if (on) { const a = m.userData.born = Math.min(1, (m.userData.born == null ? 1 : m.userData.born) + 0.06 * k60); m.scale.setScalar(ss(a) * (1 + Math.sin(a * PI) * 0.25) * Math.max(0.001, past(b.x, b.y, 8))); m.position.y = 3.4 + Math.sin(clock * 2.6 + i) * 1.3; m.rotation.y = clock * 1.3 + i; } });
  K.cands.forEach((c, i) => { const on = !c.t, s = on ? Math.max(0.0001, past(c.x, c.y, 3)) : 0.0001; if (X.was['c' + i] && !on) burst(c.x, 7, c.y, 7, ['#ff9ccc', '#fff3b0', '#f6c445'], { v: 1, up: 1.8, s: 2, life: 40 }); X.was['c' + i] = on; const y = ROAD + 1.4 + Math.sin(clock * 3 + i * 0.7) * 0.8; setM(X.cand.c, i, c.x, y, c.y, 0, clock * 2 + i, 0.12, s, s, s); setM(X.cand.f, i, c.x, y + 12.4, c.y, 0, clock * 9 + i, 0, s, s * (0.85 + Math.sin(clock * 17 + i) * 0.2), s); }); X.cand.c.instanceMatrix.needsUpdate = X.cand.f.instanceMatrix.needsUpdate = true;
  K.movers.forEach((m, i) => { const o = X.movers[i]; o.position.set(m.x, (m.kind === 'geyser' ? 0 : ROAD) + (m.z || 0), m.y); o.userData.move(m, clock, K); o.scale.setScalar(Math.max(0.001, past(m.x, m.y, 18))); });
  const keep = (map, list, make, set) => { for (const s of list) { let o = map.get(s); if (!o) { o = make(s); sc.add(o); map.set(s, o); } set(o, s); } if (map.size > list.length) for (const [s, o] of map) if (list.indexOf(s) < 0) { sc.remove(o); map.delete(s); if (o.userData.pop) burst(o.position.x, 6, o.position.z, 14, o.userData.pop, { v: 1.6, up: 1.8, life: 45 }); } };
  keep(X.shots, K.shots, (s) => worlds.shot(s.kind), (o, s) => { o.position.set(s.x, G.kartShotZ(s) + 3 + ROAD, s.y); if (s.kind === 'plate') { o.rotation.order = 'YZX'; o.rotation.set(Math.sin(clock * 19 + s.id) * 0.2, -K.cam.a, 0.75); } else o.rotation.set(0, clock * 9, 0);   /* (a plate shows you its face, not its edge) */ o.scale.setScalar(G.SHOT_BIG); });   /* (twice as big as what they hit) */
  keep(X.hz, K.hazards, (s) => worlds.hazard(s.kind), (o, s) => { o.position.set(s.x, ROAD, s.y); o.scale.setScalar(Math.max(0.001, past(s.x, s.y, 8))); });
  { const cp = X.st.cam.position; for (const q of X.crowd) { q.L.forEach((a, i) => { const d = Math.hypot(a.x - me.x, a.z - me.y), j = d < 330 ? Math.abs(Math.sin(clock * 7 + a.p)) * 6 : Math.abs(Math.sin(clock * 2.4 + a.p)) * 1.2; setM(q.m, i, a.x, a.y + j, a.z, 0, Math.atan2(cp.x - a.x, cp.z - a.z), Math.sin(clock * 3.5 + a.p) * 0.09, ...(Math.hypot(a.x - cp.x, a.z - cp.z) < 70 || past(a.x, a.z, 12) < 0.5 ? [0.001, 0.001, 0.001] : [a.s, a.s, a.s])); }); q.m.instanceMatrix.needsUpdate = true; } }
  X.arrows.forEach((m, i) => { const a = 0.75 + 0.6 * Math.max(0, Math.sin(clock * 6 - i)); m.material.color.set('#ffb02e').multiplyScalar(1.1 + a); }); if (X.gate) X.gate.rotation.z = Math.sin(clock * 1.4) * 0.03;
  const F = X.fl, Fs = X.fs; F.begin(); Fs.begin(); const thin = (x, y) => 0.3 + 0.7 * past(x, y, 4);   /* confetti between the camera and his car is small there: a cloud of it hid a sixth of the car (2026-12-28) */ K.parts.forEach((p, i) => { (p.lit ? Fs : F).put(p.x, p.z + ROAD, p.y, p.sz * 1.15 * thin(p.x, p.y), p.life * 0.2 + i, p.life * 0.15, 0, p.col); }); bitsStep(F, k60, 0.6, thin); F.end(); Fs.end();
  /* the camera: round from the front at the start, then behind; it leans, shakes and opens up with speed */
  const c = K.cam, cam = X.st.cam, C = X.cam, up = H > W * 1.05, bo = me.boostT > 0 ? 1 : 0; C.fov = lerp(C.fov, bo * 9 + clamp(me.v - 2.4, 0, 1.4) * 2.4, 0.08 * k60); C.roll = lerp(C.roll, clamp(me.slide || 0, -0.6, 0.6) * 0.09, 0.1 * k60); C.y = lerp(C.y, X.rides[K.me].y + me.z * 0.55, 0.25 * k60);
  { const u = K.state === 'countdown' ? clamp((100 - K.count) / 55, 0, 1) : 1, e = u < 1 ? 1 - Math.cos(u * PI * 1.5) * Math.pow(1 - u, 1.4) : 1; X.gateG.visible = u > 0.01; X.gateG.scale.set(1, Math.max(0.01, u && e), 1); }   /* the gate stands up like a page of a pop-up book */
  const f = 210 * (up ? 1.25 : 1), pit = 0.17; let px = c.x, pz = c.y, py = c.h * 1.12 + 5 + C.y, a = c.a, pt = pit;
  { const z = up ? 0.5 : 0.3; px -= Math.cos(a) * me.camD * z; pz -= Math.sin(a) * me.camD * z; py *= up ? EYE.up : EYE.wide; }   /* further back and higher: room to see the road */
  if (!C.side) { const cost = (sd) => { let w = 0; for (let k = 2; k < 12; k++) { const q = a + k / 12 * 2.35 * sd, d = 165, x = me.x + Math.cos(a) * 30 * k / 12 - Math.cos(q) * d, y = me.y + Math.sin(a) * 30 * k / 12 - Math.sin(q) * d; for (const o of K.deco) { const e = Math.hypot(o.x - x, o.y - y); if (e < 55) w += (55 - e) * (o.big || 1); } let near = 9e9; for (let i = 0; i < path.P.length; i += 3) near = Math.min(near, Math.hypot(path.P[i].x - x, path.P[i].y - y)); if (near > tr.width / 2 + 48) w += 30; } return w; }; C.side = cost(1) <= cost(-1) ? 1 : -1; }
  const show = K.state === 'countdown' ? ss((K.count - 70) / 150) : 0; if (show > 0) { const q = a + show * 2.35 * C.side, d = lerp(me.camD * 1.3, K.lap ? 225 : 165, Math.sin(show * PI) * 0.6 + show * 0.4); const mx = me.x + Math.cos(a) * 30 * show, my = me.y + Math.sin(a) * 30 * show; px = mx - Math.cos(q) * d; pz = my - Math.sin(q) * d; py = lerp(py, K.lap ? 74 : 46, show); a = q; pt = lerp(pit, K.lap ? 0.25 : 0.17, show); }
  if (K.shot) { const q = K.shot, hm = X.hy(me.x, me.y); px = q.x; pz = q.y; a = q.a; pt = q.pt; py = Math.max(q.h + hm, X.hy(px, pz) + 9); C.hy = null; C.fov = C.roll = 0; }   /* a scene in the middle of a race: it stands where that puts it */
  else if (me.done && K.state !== 'countdown') { C.end = Math.min(1, (C.end || 0) + 0.006 * k60); const q = a + ss(C.end) * 2.6, d = lerp(me.camD, me.camD * 1.35, C.end); px = me.x - Math.cos(q) * d; pz = me.y - Math.sin(q) * d; a = q; }
  if (!K.shot) { const h0 = X.hy(px, pz), h1 = X.hy(px + Math.cos(a) * 170, pz + Math.sin(a) * 170), hm = X.hy(me.x, me.y), want = Math.max(h0, h0 * 0.35 + hm * 0.65); C.hy = C.hy == null || show > 0 ? want : lerp(C.hy, want, 0.2 * k60); C.tp = C.tp == null ? 0 : lerp(C.tp, clamp((h1 - want) / 170 * 0.6, -0.16, 0.12), 0.1 * k60); py += Math.max(C.hy, h0 - 4); pt -= C.tp;   /* over the hills: with the ride, looking up the slope or down it */
    /* going down a steep one your ride is far below the camera and stood on the lower edge of a phone's picture, half under the buttons (2026-12-25): it looks down just so much more that the wheels never sink below 83 % of the picture */
    if (!show && !me.done) pt = Math.max(pt, Math.atan2(py - hm - X.rides[K.me].y, Math.hypot(px - me.x, pz - me.y)) - Math.atan((up ? 0.5 : 0.66) * H / 2 / f)); }
  cam.fov = clamp(2 * Math.atan(H / 2 / f) * 180 / PI + C.fov, 20, up ? 88 : 76); cam.aspect = W / H; cam.position.set(px, py + (up ? 4 : 0), pz); cam.up.set(0, 1, 0); cam.lookAt(px + Math.cos(a) * 100, py - Math.tan(pt) * 100 + (up ? -4 : 0), pz + Math.sin(a) * 100); if (G.shake > 0.2) cam.position.y += Math.sin(clock * 70) * G.shake * 0.5; cam.rotateZ(C.roll); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  if (X.W0.step) X.W0.step(X, K, dt, clock); X.tags.forEach((s, i) => { if (!s) return; const k = K.karts[i], d = X.st.cam.position.distanceTo(X.rides[i].g.position); s.visible = !K.shot && d < 520 && d > 120 && K.state !== 'countdown' && (K.state !== 'race' || (k.x - me.x) * Math.cos(me.a) + (k.y - me.y) * Math.sin(me.a) > 10); /* whoever is behind you has no name over your head, and nobody has one while the candles are lit */ s.position.set(k.x, X.rides[i].seat.y + 26 + d * 0.012 + X.rides[i].g.position.y, k.y); const q = clamp(d, 90, 420) * 0.055 * (H > W ? 1.2 : 1); s.scale.set(q * s.userData.r, q, 1); });
  /* two names never lie on each other (and in the story, once everybody has been seen, only whoever is right ahead has one: 2026-12-29, the road was full of names): the farther one goes, and comes back when there is a bit of room. (After the camera has moved, and with the hill under them: the boxes were those of the picture before and of flat ground, so a word ended on a name) */
  { const cam = X.st.cam, e = cam.projectionMatrix.elements, L = X.tags.map((s, i) => { if (!s || !s.visible) return null; pv.copy(s.position); pv.y += X.hy(pv.x, pv.z); pv.applyMatrix4(cam.matrixWorldInverse); const d = Math.max(1, -pv.z); pv.applyMatrix4(cam.projectionMatrix); const x = W / 2 + pv.x * W / 2, y = H / 2 - pv.y * H / 2, h = s.scale.y * e[5] / d * H / 2, w = s.scale.x * e[0] / d * W / 4; return { s, d, b: [x - w - 1, y - h - 1, x + w + 1, y + 1, i] }; }).filter(Boolean).sort((a, b) => a.d - b.d);
    let n = 0; X.tagAt = []; for (const a of L) { const g = a.s.userData.hid ? 5 : 1, q = a.b; a.s.visible = n < (K.lap && !K.lap.free && K.raceT > 420 ? (a.d < 330 ? 1 : 0) : 3) && !(G.kartTagCut && G.kartTagCut(K, q, g)) && !X.tagAt.some((o) => q[0] - g < o[2] && q[2] + g > o[0] && q[1] - g < o[3] && q[3] + g > o[1]); a.s.userData.hid = !a.s.visible; if (a.s.visible) { n++; X.tagAt.push(q); } } }   /* tagAt: where they are on the game's picture (left, top, right, bottom, whose): the words over the rides keep clear of them */
  seeRide(X, K, me, k60);
  X.st.shine(me.x + Math.cos(c.a) * 110, 0, me.y + Math.sin(c.a) * 110); X.air && X.air(cam, k60, me); for (const t of X.st.ticks) t(clock, dt, cam); X.lastF = f0;
  render({ y0: -0.3, y1: up ? 0.9 : 0.94, bloom: X.W0.bloom == null ? 1 : X.W0.bloom, speed: clamp(C.fov / 9 + (me.tow || 0) / 130, 0, 1) * 0.8 });
}
const pv = V(0, 0, 0);
/* NOTHING MAY HIDE YOUR OWN RIDE: is any card between the camera and it? Then everything that is nearer than the ride opens like a hole round it */
function seeRide(X, K, me, k60) {
  const cam = X.st.cam, e = cam.position, y = X.rides[K.me].g.position.y, hm = X.hy(me.x, me.y) + y, dx = me.x - e.x, dz = me.y - e.z, d = Math.hypot(dx, dz) || 1, nx = -dz / d, nz = dx / d; let hit = K.state === 'countdown' || K.shot ? 1 : 0;   /* (worn once at the start, shut: the phone makes it ready then and not in the race) */
  for (let q = 4; q < d - 10 && !hit; q += 6) { const t = q / d, a = e.y + (hm + 3 - e.y) * t, b = e.y + (hm + 42 - e.y) * t; for (const s of [-15, 0, 15]) { const x = e.x + dx * t + nx * s * t, z = e.z + dz * t + nz * s * t, h = X.hy(x, z); if (X.tall(x, z, a - h, b - h)) { hit = 1; break; } } }
  /* a post, a sign or a tent that sweeps past right in front of the camera: it dissolves too, the nearer the more (2026-12-27) */
  let by = 0; if (!K.shot && K.state === 'race') for (const q of [30, 52, 74, 94]) for (const s of [-1.15, -0.7, -0.3, 0.3, 0.7, 1.15]) { if (by) break; const x = e.x + dx / d * q + nx * s * q, z = e.z + dz / d * q + nz * s * q, h = X.hy(x, z); if (X.tall(x, z, e.y - q * 0.6 - h, e.y + q * 0.35 - h)) by = 1; }
  X.near = clamp((X.near || 0) + (by ? 0.25 : -0.1) * k60, 0, 1); uni.near.value = X.near;
  X.see = clamp((X.see || 0) + (hit && K.state !== 'countdown' ? 0.4 : -0.12) * k60, 0, 1); const on = hit || by || X.see > 0 || X.near > 0; if (on !== X.seeOn) { X.seeOn = on; for (const m of X.solid) m.material = on ? X.matS : X.mat; } uni.seeA.value = X.see; if (!on) return;
  pv.set(me.x, hm + 17, me.y).applyMatrix4(cam.matrixWorldInverse); const w = -pv.z; pv.applyMatrix4(cam.projectionMatrix); uni.see.value.set((pv.x + 1) / 2 * pw, (pv.y + 1) / 2 * ph, (K.shot ? 78 : 30) / Math.max(20, w) * ph / 2 / Math.tan(cam.fov * PI / 360), w - 14);
}
/* where a place of the race is on the game's picture; null: behind the camera */
function kartProj(x, y, h) { const cam = kt.st.cam; pv.set(x, h + ROAD + kt.hy(x, y), y).applyMatrix4(cam.matrixWorldInverse); const d = -pv.z; if (d < 6) return null; pv.applyMatrix4(cam.projectionMatrix); return { x: (pv.x + 1) / 2 * W, y: (1 - pv.y) / 2 * H, d }; }

/* ---------- the same canvas in a room of its own (the garage of The Last Lap): it moves into `host`, and back again at the end.
   st: a stage(); draw(dt, clock): before every picture; o: like render()'s. Gives back { st, end } ---------- */
let vw = null;
function view(host, st, draw, o = {}) {
  if (dead || !host) return null; stop(); const X = vw = { st, host }; let raf = 0, last = 0, key = '', wait = 0;
  gl.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none'; host.appendChild(gl); setHills([]); S = st;
  const go = (t) => {
    if (vw !== X) return; if (dead || !host.isConnected) { X.end(); return; } raf = requestAnimationFrame(go); if (document.hidden) return;
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; const ms = t - last; last = t; if (last) pace(ms); dt = clamp(ms / 1000, 0.001, 0.05); if (G.still) dt = 1 / 60; clock += dt; uni.time.value = clock;
    const most = G.lv > 1 ? 1.9e6 : 0.95e6, k = Math.min(Math.min(window.devicePixelRatio || 1, G.lv > 1 ? 2.5 : 2), Math.sqrt(most / (w * h))) * res, a = Math.max(2, Math.round(w * k)), b = Math.max(2, Math.round(h * k));
    if (key !== a + 'x' + b) { key = a + 'x' + b; pw = a; ph = b; R.setPixelRatio(1); R.setSize(a, b, false); if (post) post.size(); }
    R.info.autoReset = false; R.info.reset(); st.cam.aspect = w / h; draw(dt, clock, w, h); st.cam.updateProjectionMatrix(); st.cam.updateMatrixWorld(); for (const f of st.ticks) f(clock, dt, st.cam); render(o);
  };
  X.end = () => { if (vw !== X) return; vw = null; cancelAnimationFrame(raf); st.bin(); S = null; css = ''; pw = ph = 0; gl.style.cssText = 'position:absolute;pointer-events:none;inset:auto;z-index:-1;display:none'; cv.insertAdjacentElement('afterend', gl); };
  X.shot = () => { render(o); return gl.toDataURL('image/png'); }; raf = requestAnimationFrame(go); return X;
}
/* more worlds, rides and things on the road, from a file of their own (fx/paper-lap.js) */
const add = (f) => f(kit, worlds, rides, { stage, hour, ride, view, SEAT, WHO, tag, rimOf, driver, HOURS, forget: (who) => { delete rideGeo[who]; } });

/* ---------- from the game ---------- */
function begin() { if (vw) vw.end(); if (dead || !place()) return false; const t = performance.now(); pace(t - lastT); dt = clamp((t - lastT) / 1000, 0.001, 0.05); if (G.still) dt = 1 / 60; lastT = t; clock += dt; R.info.autoReset = false; R.info.reset(); uni.time.value = clock; showing(true); return true; }
function stop() { if (vw) return; setHills([]); showing(false); if (kt) { kt.st.bin(); kt = null; } if (br) { brawls.close(); br = null; } S = null; bits.length = 0; }
let br = null, why = '', openMs = 0;
/* if anything ever goes wrong in here, the look of before takes over: never a black picture */
const safe = (f) => (a) => { if (dead) return false; try { return f(a); } catch (e) { why = String(e && e.stack || e); console.warn('paper look off: ' + why); dead = true; stop(); return false; } };
return {
  get dead() { return dead; }, kit, worlds,
  kart: safe((K) => { if (!begin()) return false; if (!kt || kt.K !== K || kt.lv !== G.lv) { stop(); showing(true); const a0 = performance.now(); kartOpen(K); openMs = Math.round(performance.now() - a0); kt.lv = G.lv; } kartDraw(K); return true; }),
  /* a fight, L its stage, th the stage's colours, (sx, sy) how far the picture shakes */
  brawl: safe(([S1, L, th, sx, sy]) => { if (!begin()) return false; if (!br || br.id !== S1.fighters || br.L !== L || br.lv !== G.lv) { stop(); showing(true); br = { id: S1.fighters, L, lv: G.lv }; S = brawls.open(S1, L, th, { stage, hour }).st; } brawls.draw(S1, L, sx, sy, { W, H, dt, clock, bitsStep, render }); return true; }),
  kartProj, kartSeen: (k) => { if (!kt) return true; const i = kt.K.karts.indexOf(k), q = kartProj(k.x, k.y, 24), o = kt.rides[i]; return !!q && q.x > 4 && q.x < W - 4 && q.y < H - 16 && !(o && o.fade < 0.6); },   /* is that ride to be seen right now? */
  kartTags: () => (kt && kt.tagAt) || [], stop, pace, view, add,
  /* an empty sharp picture to draw the scores on, in the game's own measures */
  hud() { const k = clamp(Math.ceil(pw / W), 2, 4); if (hc.width !== W * k || hc.height !== H * k) { hc.width = W * k; hc.height = H * k; } hx.setTransform(1, 0, 0, 1, 0, 0); hx.globalAlpha = 1; hx.globalCompositeOperation = 'source-over'; hx.clearRect(0, 0, hc.width, hc.height); hx.setTransform(k, 0, 0, k, 0, 0); hx.imageSmoothingEnabled = false; hx.textBaseline = 'alphabetic'; return hx; },
  info: () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, w: pw, h: ph, res, why, open: openMs })
};
};
