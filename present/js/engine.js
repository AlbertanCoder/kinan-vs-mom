
const T = THREE, PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const V3 = (x, y, z) => new T.Vector3(x, y, z);
/* how much the picture may cost. 0: everything, 1: a bit less, 2: an old or slow device. main.js measures and sets it */
const GFX = { lv: 0 };
const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- drawing textures ---------- */
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function tex(w, h, draw, o = {}) {
  const t = new T.CanvasTexture(canvas(w, h, draw));
  t.wrapS = t.wrapT = T.RepeatWrapping;
  if (o.color !== false) t.colorSpace = T.SRGBColorSpace;
  if (o.pixel) { t.magFilter = T.NearestFilter; t.minFilter = T.NearestFilter; t.generateMipmaps = false; }
  t.anisotropy = 4;
  return t;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

/* soft noise (r: fibres, g: slow blobs) for torn edges; a crease map so paper looks folded and handled */
let NOISE, CREASE;
function sharedTextures() {
  if (NOISE) return;
  NOISE = tex(256, 256, (g, w, h) => {
    const d = g.createImageData(w, h);
    const lat = [8, 16, 32, 64].map((n) => ({ n, v: Array.from({ length: n * n }, Math.random) }));
    const at = (L, x, y) => { const X = x / w * L.n, Y = y / h * L.n, i = Math.floor(X), j = Math.floor(Y), f = smooth(X - i), k = smooth(Y - j), q = (a, b) => L.v[((b % L.n) * L.n) + (a % L.n)]; return lerp(lerp(q(i, j), q(i + 1, j), f), lerp(q(i, j + 1), q(i + 1, j + 1), f), k); };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; d.data[i] = 255 * (at(lat[1], x, y) * 0.3 + at(lat[2], x, y) * 0.35 + at(lat[3], x, y) * 0.35); d.data[i + 1] = 255 * at(lat[0], x, y); d.data[i + 2] = 255 * Math.random(); d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0);
  }, { color: false });
  CREASE = tex(512, 512, (g, w, h) => {
    const H = new Float32Array(w * h);
    for (let k = 0; k < 90; k++) {   /* facets: each random line lifts one side a little and leaves a sharp ridge */
      const a = Math.random() * TAU, cx = Math.random() * w, cy = Math.random() * h, nx = Math.cos(a), ny = Math.sin(a), len = 40 + Math.random() * 130, amp = 0.5 + Math.random() * 1.2, wd = 8 + Math.random() * 22;
      const R = len + wd;
      for (let y = Math.floor(cy - R); y < cy + R; y++) for (let x = Math.floor(cx - R); x < cx + R; x++) {
        const dx = x - cx, dy = y - cy, along = -dx * ny + dy * nx, off = dx * nx + dy * ny;
        if (Math.abs(along) > len || Math.abs(off) > wd) continue;
        H[((y % h + h) % h) * w + ((x % w + w) % w)] += amp * (1 - Math.abs(off) / wd) * smooth((1 - Math.abs(along) / len) * 3);
      }
    }
    const d = g.createImageData(w, h), q = (x, y) => H[((y + h) % h) * w + ((x + w) % w)];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (q(x + 1, y) - q(x - 1, y)) * 1.5, dy = (q(x, y + 1) - q(x, y - 1)) * 1.5, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
      d.data[i] = 127.5 - 127.5 * dx / l; d.data[i + 1] = 127.5 + 127.5 * dy / l; d.data[i + 2] = 127.5 + 127.5 / l; d.data[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
  }, { color: false });
}
/* round metal lit from the upper left, as one small picture: gold, satin ribbon and so on, cheap on a phone */
const MATCAPS = {};
function matcap(base, light, dark, hot = '#fff') {
  const k = base + light + dark;
  return MATCAPS[k] || (MATCAPS[k] = tex(128, 128, (g) => {
    let r = g.createRadialGradient(46, 40, 4, 64, 64, 76); r.addColorStop(0, light); r.addColorStop(0.45, base); r.addColorStop(1, dark); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    r = g.createRadialGradient(42, 34, 0, 42, 34, 22); r.addColorStop(0, hot); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    r = g.createLinearGradient(0, 84, 0, 128); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.6, 'rgba(255,240,200,.28)'); r.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = r; g.fillRect(0, 84, 128, 44);
  }));
}
const gold = () => new T.MeshMatcapMaterial({ matcap: matcap('#e8a91e', '#fff0a8', '#7a4208') });

/* ---------- paper: one material for the paper still on the box and for the strips that come off ---------- */
function paperMat(p, o = {}) {
  const m = new T.MeshStandardMaterial({ map: p.map, roughness: p.rough ?? 0.42, metalness: p.metal ?? 0, side: T.DoubleSide, normalMap: p.pixel ? null : CREASE, normalScale: new T.Vector2(p.crease ?? 0.8, p.crease ?? 0.8) });
  const u = m.userData.u = { uMask: { value: o.mask || null }, uFold: { value: o.fold || null }, uNoise: { value: NOISE }, uBack: { value: new T.Color(p.back || '#f7f3ea') }, uFibre: { value: new T.Color(p.fibre || '#fffdf6') }, uPx: { value: new T.Vector2(o.px || 1, o.py || 1) }, uGlow: { value: 0 }, uHolo: { value: p.holoK ?? 0.55 }, uGloss: { value: p.gloss ?? 0.3 }, uFoil: { value: p.foil || null }, uMap2: { value: p.map2 || null }, uM2: { value: new T.Vector2(...(p.scale2 || [1, 1])) }, uFoilC: { value: new T.Color(p.foilColor || '#ffc648') }, uT: { value: new T.Vector4(0, 0, 0, 0) }, uSz: { value: new T.Vector2(1, 1) } };
  m.defines = Object.assign({}, m.defines, o.mask ? { FACE: '' } : {}, p.pixel ? { PIXEL: '' } : {}, p.holo ? { HOLO: '' } : {}, p.foil ? { FOIL: '' } : {}, o.box ? { BOX: '' } : {}, o.mask && p.map2 ? { PATCH: '' } : {});
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 muv;attribute float edge;varying vec2 vMuv;varying float vEdge;varying float vWy;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMuv=muv;vEdge=edge;').replace('#include <project_vertex>', '#include <project_vertex>\nvWy=(modelMatrix*vec4(transformed,1.)).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vMuv;varying float vEdge;varying float vWy;uniform sampler2D uMask,uFold,uNoise;uniform vec3 uBack,uFibre;uniform vec2 uPx;uniform float uGlow,uGloss,uHolo;uniform sampler2D uFoil,uMap2;uniform vec3 uFoilC;uniform vec2 uM2;uniform vec4 uT;uniform vec2 uSz;')
      /* pulled paper wrinkles: folds fan out from where it is tearing, tight close by and longer farther away. uT: where, which way he pulls, how hard */
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        #if defined(FACE) && defined(USE_NORMALMAP_TANGENTSPACE)
        if(uT.w>.004){vec2 tp=(vMuv-.5)*uSz-uT.xy;float tr=length(tp)+.02,ta=atan(tp.y,tp.x)-uT.z;ta=mod(ta+3.1416,6.2832)-3.1416;float tn=texture2D(uNoise,vMuv*1.1).r*4.;
          float fan=smoothstep(2.,.7,abs(ta)),k1=exp(-tr*tr/.16),k2=exp(-tr*tr/.9);vec2 rd=tp/tr,td=vec2(-rd.y,rd.x);
          float gw=(cos(ta*11.+tn)*k1*1.3+cos(ta*5.+tn*1.7+tr*2.)*k2*.75)*fan;float gd=-sin(tr*24.-tn*2.)*k1*.35*(1.-fan*.5);
          normal=normalize(normal+uT.w*1.7*(tbn*vec3(td*gw+rd*gd,0.)));}
        #endif`)
      .replace('#include <map_fragment>', `
        vec2 q=vMuv;
        #ifdef PIXEL
          q=(floor(vMuv*uPx)+.5)/uPx;
        #endif
        vec3 nz=texture2D(uNoise,vMuv*2.3).rgb;
        #ifdef FACE
          float e=(texture2D(uMask,q).r-.5)*2.;
          #ifndef PIXEL
            e+=(nz.r-.5)*.75;
          #endif
          if(texture2D(uMask,q).r>.985) e=1.;
        #else
          float e=vEdge+(nz.r-.5)*.5;
          #ifdef PIXEL
            e=vEdge>.35?1.:.2;
          #endif
        #endif
        if(e<0.02) discard;
        #include <map_fragment>
        #ifdef PATCH
          float pz=smoothstep(.45,.55,texture2D(uMask,vMuv).g),pe=pz*(1.-smoothstep(.55,.95,texture2D(uMask,vMuv).g));
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(uMap2,vMapUv*uM2).rgb,pz)*(1.-.35*pe);
        #endif
        #ifdef HOLO
          vec3 vd=normalize(vViewPosition);float hh=dot(vd,normalize(vNormal))*3.+vMuv.x*1.7+vMuv.y;
          diffuseColor.rgb=mix(diffuseColor.rgb,.55+.45*cos(6.28*(hh+vec3(0.,.33,.67))),uHolo);
        #endif
        #ifdef FACE
          vec4 fo=texture2D(uFold,vMuv);diffuseColor.rgb=mix(diffuseColor.rgb,fo.rgb,fo.a);
        #endif
        float rim=1.-smoothstep(.12,.5,e);
        diffuseColor.rgb=mix(diffuseColor.rgb,uFibre*(.9+.2*nz.b),rim);
        if(!gl_FrontFacing){vec2 gd=abs(fract(vMapUv*7.)-.5);diffuseColor.rgb=uBack*(.9+.14*nz.g)*(1.-vec3(.16,.1,.05)*smoothstep(.47,.49,max(gd.x,gd.y)));} /* the back of the roll: faint lines to cut along */
        /* less light gets down between the present and the rug, and in under the pile */
        #if defined(FACE) || defined(BOX)
          diffuseColor.rgb*=mix(vec3(.5,.36,.36),vec3(1.),smoothstep(-.12,.62,vWy));
        #else
          diffuseColor.rgb*=mix(vec3(.6,.48,.5),vec3(1.),smoothstep(.0,.26,vWy));
        #endif`)
      /* light from a window and a lamp, broken up by every crease; foil prints catch the whole room */
      .replace('#include <opaque_fragment>', `
        #ifndef PIXEL
        {
          vec3 rv=reflect(-normalize(vViewPosition),normal);
          float w1=smoothstep(.14,.2,rv.y)*smoothstep(.9,.82,rv.y)*smoothstep(-.8,-.73,rv.x)*smoothstep(-.12,-.19,rv.x)*(1.-smoothstep(.03,.015,abs(rv.x+.46)))*(1.-smoothstep(.03,.015,abs(rv.y-.5)));
          float w2=smoothstep(.13,.02,abs(rv.x-.52))*smoothstep(-.35,.25,rv.y);
          float fr=.55+.9*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.),on=gl_FrontFacing?1.-rim:.08,fl=0.;
          #ifdef FOIL
            fl=texture2D(uFoil,vMapUv).r*on;
            #ifdef PATCH
              fl*=1.-pz;
            #endif
            float q2=rv.y*.9+.28*sin(rv.x*6.+rv.y*3.);
            vec3 en=mix(vec3(.16,.09,.05),vec3(1.05,.9,.62),smoothstep(-.45,.35,q2))+vec3(1.5,1.4,1.2)*smoothstep(.42,.75,q2);
            outgoingLight=mix(outgoingLight,uFoilC*en*1.15,fl);
          #endif
          outgoingLight+=(w1*vec3(.92,.97,1.1)+w2*vec3(1.1,.86,.6)*.55)*fr*uGloss*(1.+fl*1.6)*on;
        }
        #endif
        #include <opaque_fragment>`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uGlow;');
  };
  m.customProgramCacheKey = () => 'paper' + Object.keys(m.defines).join();
  return m;
}
/* how the wrapping was folded: seams and the triangle ends, drawn as soft shadows and light edges */
const FOLDS = {};
function foldTex(kind) {
  return FOLDS[kind] || (FOLDS[kind] = tex(256, 256, (g, w, h) => {
    const line = (x1, y1, x2, y2, k = 1) => { for (const [c, o, lw] of [['rgba(0,0,0,' + 0.09 * k + ')', 3, 9], ['rgba(0,0,0,' + 0.2 * k + ')', 1, 2.5], ['rgba(255,255,255,' + 0.35 * k + ')', -2, 2]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x1, y1 + o); g.lineTo(x2, y2 + o); g.stroke(); } };
    if (kind === 'end') { g.fillStyle = 'rgba(0,0,0,.07)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(105, 128); g.lineTo(0, 256); g.fill(); g.beginPath(); g.moveTo(256, 0); g.lineTo(151, 128); g.lineTo(256, 256); g.fill(); line(0, 0, 105, 128); line(105, 128, 0, 256); line(256, 0, 151, 128); line(151, 128, 256, 256); line(105, 128, 151, 128); }
    if (kind === 'seam') { g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(0, 128, 256, 60); line(0, 128, 256, 128); }
    g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 5; g.strokeRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; g.strokeRect(4, 4, 248, 248);
  }));
}

/* the second paper for a strip in the hand: the same picture, at the same size as on the box */
const map2Of = (p) => { if (!p.scale2) return p.map2; const t = p.map2.clone(); t.repeat.set(...p.scale2); t.needsUpdate = true; return t; };
/* where on the printed sheet a side sits: [size across, size down, start across, start down] */
const uvOf = (p, name) => { const k = p.size || 1.1, o = p.at ? p.at(name) : [0, 0]; return [k, p.sizeV || k, o[0], o[1]]; };
/* the soft shadow along a torn edge */
const edgeMat = (mask) => new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, uniforms: { m: { value: mask } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D m;float s(vec2 o){return texture2D(m,v+o).r;}void main(){float a=(s(vec2(-.01,.012))+s(vec2(-.03,.03))+s(vec2(.012,.034))+s(vec2(-.038,.004))+s(vec2(0.,.055))*.8)/4.8;gl_FragColor=vec4(.09,.03,.02,.62*smoothstep(.02,.95,a));}' });
/* ---------- one side of the present ---------- */
const N = 128;   /* the torn-or-not map of a side, N x N */
class Face {
  constructor(P, name, n, u, v, w, h, kind) {
    Object.assign(this, { P, name, n, u, v, w, h });
    this.off = n.x ? P.W / 2 : n.y ? P.H / 2 : P.D / 2;
    this.data = new Uint8Array(N * N * 4).fill(255); for (let i = 1; i < this.data.length; i += 4) this.data[i] = 0;
    this.mask = new T.DataTexture(this.data, N, N, T.RGBAFormat); this.mask.magFilter = this.mask.minFilter = T.LinearFilter; this.mask.needsUpdate = true;
    const g = new T.PlaneGeometry(w + 0.03, h + 0.03, 1, 1), uv = g.attributes.uv, [k, kv, ou, ov] = this.uvk = uvOf(P.paper, name), m = [];
    for (let i = 0; i < 4; i++) { const a = uv.getX(i), b = uv.getY(i); m.push(a, b); uv.setXY(i, (a - 0.5) * w / k + ou, (b - 0.5) * h / kv + ov); }
    g.setAttribute('muv', new T.Float32BufferAttribute(m, 2)); g.setAttribute('edge', new T.Float32BufferAttribute([1, 1, 1, 1], 1));
    const basis = new T.Matrix4().makeBasis(u, v, n);
    this.mesh = new T.Mesh(g, paperMat(P.paper, { mask: this.mask, fold: foldTex(kind), px: Math.round(w * 13), py: Math.round(h * 13) }));
    this.pull = this.mesh.material.userData.u.uT.value; this.mesh.material.userData.u.uSz.value.set(w, h);
    this.mesh.applyMatrix4(basis); this.mesh.position.copy(n).multiplyScalar(this.off + 0.015); this.mesh.receiveShadow = true;
    P.box.add(this.mesh);
    const sm = this.edge = new T.Mesh(new T.PlaneGeometry(w, h), edgeMat(this.mask));
    sm.applyMatrix4(basis); sm.position.copy(n).multiplyScalar(this.off + 0.004); sm.renderOrder = 1; P.box.add(sm);
    this.area = 1; this.done = false;
  }
  /* put paper back between a0 and a1 (somebody is wrapping it up again) */
  cover(a0, a1, b0 = -this.h, b1 = this.h) {
    const d = this.data; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const A = ((i + 0.5) / N - 0.5) * this.w, B = ((j + 0.5) / N - 0.5) * this.h, D = Math.min(A - a0, a1 - A, B - b0 + 0.03 * Math.sin(A * 17), b1 - B + 0.03 * Math.sin(A * 13 + 2)), p = (j * N + i) * 4, v = D > 0 && d[p] > 127 ? 255 : clamp(127 + D * 1800, 0, 255); if (v > d[p]) { d[p] = v; if (v > 127) d[p + 1] = 255; } }
    this.mask.needsUpdate = true; this.done = false; this.mesh.visible = this.edge.visible = true; this.count();
  }
  local(a, b, h = 0) { return V3(0, 0, 0).addScaledVector(this.u, a).addScaledVector(this.v, b).addScaledVector(this.n, this.off + 0.015 + h); }
  at(a, b, d = this.data) { const i = Math.floor((a / this.w + 0.5) * N), j = Math.floor((b / this.h + 0.5) * N); return i < 0 || j < 0 || i >= N || j >= N ? 0 : d[(j * N + i) * 4] > 127; }
  count() { let c = 0; for (let i = 0; i < N * N; i++) if (this.data[i * 4] > 127) c++; return (this.area = c / (N * N)); }
  /* small bits left behind let go by themselves, so nobody hunts for crumbs */
  crumbs() {
    const seen = new Uint8Array(N * N), out = [], lim = N * N * (this.P.crumb || 0.035);
    for (let s = 0; s < N * N; s++) {
      if (seen[s] || this.data[s * 4] < 128) continue;
      const q = [s]; seen[s] = 1; let sx = 0, sy = 0;
      for (let k = 0; k < q.length; k++) { const p = q[k], x = p % N, y = (p / N) | 0; sx += x; sy += y; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy, r = Y * N + X; if (X >= 0 && Y >= 0 && X < N && Y < N && !seen[r] && this.data[r * 4] > 127) { seen[r] = 1; q.push(r); } } }
      if (q.length < lim) { for (const p of q) this.data[p * 4] = 0; if (q.length > 12) out.push([(sx / q.length / N - 0.5) * this.w, (sy / q.length / N - 0.5) * this.h, q.length]); }
    }
    /* clean the soft halo round the removed bits */
    for (let i = 0; i < N * N; i++) if (this.data[i * 4] <= 127) this.data[i * 4] = Math.min(this.data[i * 4], 126);
    this.mask.needsUpdate = true;
    return out;
  }
}

/* ---------- one strip of paper being ripped off ---------- */
/* ---------- paper that is really worked out: a net of points with weight, joined by links that do not stretch. Gravity pulls on it, the air holds it back, it lies on the box and on the floor,
   and a fold that is bent too far stays bent. Nothing in here is drawn beforehand ---------- */
const STEP = 1 / 120;
/* which way every point faces, worked out quickly: this happens for every loose sheet in every picture. n: how many corners of triangles count */
const facing = (g, n = g.index.count) => {
  const p = g.attributes.position.array, N3 = g.attributes.normal.array, I = g.index.array; N3.fill(0);
  for (let i = 0; i < n; i += 3) { const A = I[i] * 3, B = I[i + 1] * 3, C = I[i + 2] * 3, ux = p[C] - p[B], uy = p[C + 1] - p[B + 1], uz = p[C + 2] - p[B + 2], vx = p[A] - p[B], vy = p[A + 1] - p[B + 1], vz = p[A + 2] - p[B + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; N3[A] += x; N3[A + 1] += y; N3[A + 2] += z; N3[B] += x; N3[B + 1] += y; N3[B + 2] += z; N3[C] += x; N3[C + 1] += y; N3[C + 2] += z; }
  for (let i = 0; i < N3.length; i += 3) { const l = Math.sqrt(N3[i] * N3[i] + N3[i + 1] * N3[i + 1] + N3[i + 2] * N3[i + 2]) || 1; N3[i] /= l; N3[i + 1] /= l; N3[i + 2] /= l; }
  g.attributes.normal.needsUpdate = true;
};
class Cloth {
  constructor(rows, C) { const n = this.n = rows * C, m = rows * C * 6; Object.assign(this, { C, rows, live: 0, m: 0, p: new Float32Array(n * 3), q: new Float32Array(n * 3), w: new Float32Array(n), a: new Uint16Array(m), b: new Uint16Array(m), r: new Float32Array(m), r0: new Float32Array(m), k: new Float32Array(m), acc: 0 }); }
  link(a, b, r, k) { const m = this.m++; this.a[m] = a; this.b[m] = b; this.r[m] = this.r0[m] = r; this.k[m] = k; }
  /* row i is part of it now. A, B: where each point sat on the flat paper, so every link knows how long it is */
  row(i, A, B) {
    const C = this.C, o = i * C, d = (x, y) => Math.hypot(A[x] - A[y], B[x] - B[y]), bend = 0.12 + 0.2 * Math.random(); for (let c = 0; c < C; c++) { const j = o + c; if (i) this.link(j - C, j, d(j - C, j), 1); if (c) this.link(j - 1, j, d(j - 1, j), 1); if (i && c) (i + c) % 2 ? this.link(j - C - 1, j, d(j - C - 1, j), 0.7) : this.link(j - C, j - 1, d(j - C, j - 1), 0.7); if (i > 1) this.link(j - 2 * C, j, d(j - 2 * C, j), -bend); if (c > 1) this.link(j - 2, j, d(j - 2, j), -0.2); }
    this.live = o + C;
  }
  /* one small step. N: which way each point faces (the air pushes on that), hit: keeps a point out of things */
  step(N, g, air, its, hit) {
    const { p, q, w, a, b, r, r0, k, m, live } = this, h2 = g * STEP * STEP;
    for (let i = 0; i < live; i++) { if (!w[i]) continue; const j = i * 3; let x = (p[j] - q[j]) * 0.997, y = (p[j + 1] - q[j + 1]) * 0.997, z = (p[j + 2] - q[j + 2]) * 0.997; const v = (x * N[j] + y * N[j + 1] + z * N[j + 2]) * air; x -= v * N[j]; y -= v * N[j + 1]; z -= v * N[j + 2]; const l = x * x + y * y + z * z; if (l > 0.0081) { const f = 0.09 / Math.sqrt(l); x *= f; y *= f; z *= f; } q[j] = p[j]; q[j + 1] = p[j + 1]; q[j + 2] = p[j + 2]; p[j] += x; p[j + 1] += y - h2; p[j + 2] += z; }
    for (let n = 0; n < its; n++) {
      const fw = n % 2; for (let e = 0; e < m; e++) {
        const i = fw ? e : m - 1 - e, s = k[i]; if (s < 0 && n) continue; const ai = a[i], bi = b[i], wa = w[ai], wb = w[bi], ws = wa + wb; if (!ws) continue; const A = ai * 3, B = bi * 3, x = p[B] - p[A], y = p[B + 1] - p[A + 1], z = p[B + 2] - p[A + 2]; let f, l = x * x + y * y + z * z;
        if (s < 0) { /* a fold: it only pushes back when it is bent, and bent too far it stays that way */ if (l >= r[i] * r[i]) continue; l = Math.sqrt(l) || 1e-6; f = (l - r[i]) / l * Math.min(0.8, -s * 2.6); if (l < r[i] * 0.62) r[i] = Math.max(r0[i] * 0.4, r[i] * 0.985); } else { const q = r[i] * r[i]; f = (1 - 2 * q / (l + q)) * s; }
        f /= ws; const fa = f * wa, fb = f * wb; p[A] += x * fa; p[A + 1] += y * fa; p[A + 2] += z * fa; p[B] -= x * fb; p[B + 1] -= y * fb; p[B + 2] -= z * fb;
      }
    }
    for (let i = 0; i < live; i++) if (w[i]) hit(p, q, i * 3);
  }
}
/* One strip of paper coming off. It does not follow a line that was drawn before: every row is decided when the tear gets there, so the tear goes where the finger goes.
   The paper that is off bends in folds, not in a smooth roll, and it keeps every crease it gets. */
class Strip {
  constructor(P, f, a, b, dx, dy) {
    Object.assign(this, { P, f, a, b, dx, dy, px: -dy, py: dx, front: 0, lift: 0, on: true });
    const old = this.old = f.data.slice(), ok = this.ok = (s, t) => f.at(a + dx * s - dy * t, b + dy * s + dx * t, old), ds = this.ds = GFX.lv > 1 ? 0.085 : GFX.lv ? 0.07 : 0.055;
    let s0 = 0, s1 = 0, k = 0;
    while (k < 0.5 && ok(s0 - 0.03, 0)) { s0 -= 0.03; k += 0.03; }
    this.s0 = k >= 0.5 ? -0.14 : s0 - 0.04; this.mid = k >= 0.5;
    for (let gap = 0; s1 < 5 && gap < 3;) { s1 += 0.03; gap = ok(s1, 0) ? 0 : gap + 1; }
    this.s1 = s1 + 0.02;
    /* the farthest it could ever go on this side, whichever way he bends it */
    let far = this.s1; for (const x of [-1, 1]) for (const y of [-1, 1]) far = Math.max(far, (x * f.w / 2 - a) * dx + (y * f.h / 2 - b) * dy + 0.1);
    const n = this.n = Math.max(3, Math.ceil((far - this.s0) / ds) + 2), LEN = this.LEN = this.s1 - this.s0;
    this.L = new Float32Array(n); this.R = new Float32Array(n); this.K = new Float32Array(n); this.m = 0; this.ctr = 0; this.slope = 0; this.jl = this.jr = this.wa = this.wv = 0; this.lop = rnd(0.25, 0.75); this.tip = rnd(0.12, 0.3); this.from = rnd(0.42, 0.6); this.gap = 0; this.seed = rnd(99);
    const C = this.C = [9, 7, 5][GFX.lv], g = this.g = new T.BufferGeometry(), V = n * C, idx = []; g.userData.C = C;
    this.uv = new Float32Array(V * 2); this.muv = new Float32Array(V * 2); this.ed = new Float32Array(V); this.T = new Float32Array(V); this.J = new Float32Array(V); this.B = new Float32Array(V);
    for (let i = 0; i < n - 1; i++) for (let c = 0; c < C - 1; c++) { const j = i * C + c; idx.push(j, j + C, j + 1, j + 1, j + C, j + C + 1); }
    this.pos = new Float32Array(V * 3); this.cl = new Cloth(n, C); this.FA = new Float32Array(V); this.FB = new Float32Array(V); this.freed = 0; this.nrm = new Float32Array(V * 3); for (let i = 0; i < V; i++) { this.nrm[i * 3] = f.n.x; this.nrm[i * 3 + 1] = f.n.y; this.nrm[i * 3 + 2] = f.n.z; } this.hd = null; this.hx = V3(0, 0, 0); this.hf = this.hold0 = 0;
    g.setAttribute('position', new T.BufferAttribute(this.pos, 3)); g.setAttribute('uv', new T.BufferAttribute(this.uv, 2)); g.setAttribute('muv', new T.BufferAttribute(this.muv, 2)); g.setAttribute('edge', new T.BufferAttribute(this.ed, 1)); g.setAttribute('normal', new T.BufferAttribute(this.nrm, 3)); g.setIndex(idx);
    this.mesh = new T.Mesh(g, P.stripMat(old[(clamp(Math.floor((b + dy * 0.15) / f.h * N + N / 2), 0, N - 1) * N + clamp(Math.floor((a + dx * 0.15) / f.w * N + N / 2), 0, N - 1)) * 4 + 1] > 127)); this.mesh.castShadow = true; this.mesh.frustumCulled = false; P.box.add(this.mesh);
    this.front = this.s0; this.want = this.s0; this.aimT = 0; this.cut(this.s0 + 0.25); this.shape(0); this.snap = false;
  }
  /* the tear reaches s: decide where its two edges go, up to there */
  cut(to) {
    const { P, f, a, b, dx, dy, ds, C, ok, uv, muv, ed, B } = this, hw = P.stripW, [ku, kv, ou, ov] = f.uvk; if (this.m >= this.n || this.s0 + this.m * ds > to + ds) return;
    while (this.m < this.n && this.s0 + this.m * ds <= to + ds) {
      const i = this.m++, s = this.s0 + i * ds, grow = this.mid ? 0.45 + 0.55 * smooth((s - this.s0) / 0.45) : 1;
      /* it turns towards the finger, but paper has a will of its own */
      const lim = 1.05, ahead = s > 0.02 ? clamp((this.aimT - this.ctr) / 0.3, -lim, lim) : 0; this.slope += (ahead - this.slope) * Math.min(1, ds / 0.13); this.ctr += this.slope * ds;
      const sq = ds / 0.07; this.jl = this.jl * 0.6 + rnd(-0.05, 0.05); this.jr = this.jr * 0.6 + rnd(-0.05, 0.05);
      const u = clamp((s - this.s0) / this.LEN, 0, 1), nip = P.o.straight || this.LEN < 0.7 ? 0 : smooth((u - this.from) / (1 - this.from)) * (1 - this.tip); this.wv = clamp(this.wv + rnd(-0.012, 0.012) * sq, -0.03, 0.03); this.wa = clamp(this.wa + this.wv, -0.1, 0.1);
      const c0 = this.ctr, side = (d) => { const w = Math.max(0.05, hw * grow * (1 - nip * 2 * (d < 0 ? this.lop : 1 - this.lop)) + d * this.wa * (1 - nip)); let t = 0; while (t < w + 0.26) { t += 0.03; if (!ok(s, c0 + d * t)) return t + 0.05; } return w + (d < 0 ? this.jl : this.jr); };
      const L = this.L[i] = c0 - side(-1), R = this.R[i] = c0 + side(1);
      for (let c = 0; c < C; c++) {
        const q = c / (C - 1), e = Math.min(0.08, (R - L) * 0.28), t = c === 0 ? L : c === C - 1 ? R : lerp(L + e, R - e, (c - 1) / (C - 3)), j = i * C + c, A = a + dx * s - dy * t, D = b + dy * s + dx * t;
        this.T[j] = t; this.J[j] = rnd(-1, 1); this.FA[j] = A; this.FB[j] = D; this.put(j, A, D, 0.02); uv[j * 2] = A / ku + ou; uv[j * 2 + 1] = D / kv + ov; muv[j * 2] = A / f.w + 0.5; muv[j * 2 + 1] = D / f.h + 0.5; ed[j] = (c === 0 || c === C - 1) ? 0 : i === 0 ? 0.1 : 1;
        /* creases: sharp ridges that run across it at an angle, the same place every time it bends */
        const z = this.seed, r1 = Math.abs(Math.sin(A * 5.1 + D * 3.3 + z + Math.sin(D * 4 + z) * 1.1)), r2 = Math.abs(Math.sin(D * 7.7 - A * 6.1 + z * 2 + Math.sin(A * 5 + z) * 0.9)); B[j] = (0.62 - r1) * 0.075 + (0.6 - r2) * 0.045 + this.J[j] * 0.008;
      }
      this.cl.row(i, this.FA, this.FB);
      /* has it run out of paper? */
      if (s > 0.1) { const w = (L + R) / 2; this.gap = ok(s, c0) || ok(s, lerp(L, w, 0.4)) || ok(s, lerp(R, w, 0.4)) ? 0 : this.gap + ds; if (this.gap > 0.08) { this.s1 = s - this.gap + 0.05; this.done = 1; this.m = this.m; break; } if (!this.done && s + ds > this.s1) this.s1 = Math.min(this.s0 + (this.n - 2) * ds, s + ds * 1.5); }
    }
    this.last = Math.max(1, this.m - 1); for (const k of ['uv', 'muv', 'edge']) this.g.attributes[k].needsUpdate = true;
  }
  stamp(f0, f1) {
    const { f, a, b, dx, dy, ds, s0, L, R } = this, d = f.data, top = this.m - 1.001;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const A = ((i + 0.5) / N - 0.5) * f.w - a, B = ((j + 0.5) / N - 0.5) * f.h - b, s = A * dx + B * dy;
      if (s < f0 - 0.2 || s > f1 + 0.08) continue;
      const t = -A * dy + B * dx, r = clamp((s - s0) / ds, 0, top), k = Math.floor(r), q = r - k, l = lerp(L[k], L[k + 1], q), rr2 = lerp(R[k], R[k + 1], q);
      const D = Math.min(t - l, rr2 - t, s - s0, f1 - s + 0.03 * Math.sin(t * 23 + s0 * 9)), v = 127 - D * 1800, p = (j * N + i) * 4;
      if (v < d[p]) d[p] = Math.max(0, v);
    }
    f.mask.needsUpdate = true;
  }
  /* point j sits still, flat on the side, h off the box */
  put(j, A, B, h) { const { f } = this, H = f.off + h, p = this.cl.p, q = this.cl.q, k = j * 3; q[k] = p[k] = f.u.x * A + f.v.x * B + f.n.x * H; q[k + 1] = p[k + 1] = f.u.y * A + f.v.y * B + f.n.y * H; q[k + 2] = p[k + 2] = f.u.z * A + f.v.z * B + f.n.z * H; }
  /* where the paper is now: what is off the box hangs, folds and swings by itself, and his finger has hold of the end of it */
  shape(dt) {
    const { f, n, C, ds, s0, a, b, dx, dy, pos, B: Cr, cl, nrm, P } = this, F = this.front, w = cl.w, p = cl.p, last = clamp(Math.ceil((F - s0) / ds), 1, Math.min(n, this.m) - 1), u = F - s0;
    /* let go of the rows the tear has passed. The row the tear is in is still held by the present */
    for (; this.freed < last; this.freed++) for (let c = 0; c < C; c++) { const j = this.freed * C + c; this.put(j, this.FA[j], this.FB[j], 0.024); w[j] = 1; }
    for (let c = 0; c < C; c++) { const j = last * C + c, k = Math.min(1, Math.max(0, (F - (s0 + (last - 1) * ds)) / ds)), j0 = j - C; w[j] = 0; this.put(j, lerp(this.FA[j0], this.FA[j], k), lerp(this.FB[j0], this.FB[j], k), 0.02); }
    const S = P.S, pt = S.ptr, held = pt && pt.st === this && this.hd, ft = V3(0, 0, 0), jm = last * C + (C >> 1); ft.fromArray(p, jm * 3); const hx = this.hx, mid = C >> 1;
    if (held || this.snap) {
      if (!this.hf) { this.hf = 1; hx.fromArray(p, mid * 3); }
      const to = V3(0, 0, 0); if (this.snap) { this.go = (this.go || 0) + dt; to.copy(ft).addScaledVector(f.u, (dx - dy * this.slope * 0.4) * 1.4).addScaledVector(f.v, (dy + dx * this.slope * 0.4) * 1.4).addScaledVector(f.n, 0.9 + this.go); } else to.copy(f.local(this.hd[0], this.hd[1], 0.12 + Math.min(0.85, u * 0.62)));
      hx.lerp(to, 1 - Math.exp(-(this.snap ? 16 : 26) * dt)); const d = hx.clone().sub(ft), l = d.length(), lim = u * 0.985 + 0.012; if (l > lim) hx.copy(ft).addScaledVector(d, lim / l);
      /* pinched between a finger and a thumb: the end of it gathers there */
      for (let i = 0; i < Math.min(2, last); i++) for (let c = mid - 1; c <= mid + 1; c++) { const j = i * C + c, k = j * 3, side = (c - mid) * 0.055, up = -i * ds; w[j] = 0; cl.q[k] = p[k]; cl.q[k + 1] = p[k + 1]; cl.q[k + 2] = p[k + 2]; const tx = hx.x + f.u.x * -dy * side + f.v.x * dx * side + (ft.x - hx.x) / (l || 1) * -up, ty = hx.y + f.u.y * -dy * side + f.v.y * dx * side + (ft.y - hx.y) / (l || 1) * -up, tz = hx.z + f.u.z * -dy * side + f.v.z * dx * side + (ft.z - hx.z) / (l || 1) * -up; const e = 1 - Math.exp(-40 * dt); p[k] += (tx - p[k]) * e; p[k + 1] += (ty - p[k + 1]) * e; p[k + 2] += (tz - p[k + 2]) * e; }
    } else if (this.hf) { this.hf = 0; for (let j = 0; j < Math.min(2, last) * C; j++) w[j] = 1; }
    const bx = P.W / 2 + 0.022, by = P.H / 2 + 0.022, bz = P.D / 2 + 0.022, fl = 0.02 - P.root.position.y;
    const hit = (p, q, j) => { const x = p[j], y = p[j + 1], z = p[j + 2], ex = bx - Math.abs(x), ey = by - Math.abs(y), ez = bz - Math.abs(z); if (ex > 0 && ey > 0 && ez > 0) { if (ex < ey && ex < ez) p[j] = x < 0 ? -bx : bx; else if (ez < ey) p[j + 2] = z < 0 ? -bz : bz; else p[j + 1] = y < 0 ? -by : by; q[j] += (p[j] - q[j]) * 0.25; q[j + 1] += (p[j + 1] - q[j + 1]) * 0.25; q[j + 2] += (p[j + 2] - q[j + 2]) * 0.25; } if (p[j + 1] < fl) { p[j + 1] = fl; q[j] += (p[j] - q[j]) * 0.5; q[j + 2] += (p[j + 2] - q[j + 2]) * 0.5; } };
    cl.live = (last + 1) * C; const m = cl.m; { let e = this.lm || 0; while (e < m && cl.b[e] < cl.live) e++; this.lm = e; cl.m = e; } cl.acc = Math.min(0.034, cl.acc + dt); while (cl.acc >= STEP) { cl.acc -= STEP; cl.step(nrm, 7.5, 0.1, [8, 6, 5][GFX.lv], hit); } cl.m = m;
    this.skin(last); this.g.setDrawRange(0, last * (C - 1) * 6); this.last = last;
  }
  /* the small creases go on top of what the net does */
  skin(last) { const { C, pos, B: Cr, nrm, cl } = this, p = cl.p; for (let i = 0; i <= last; i++) { const k = Math.min(1, (last - i) / 3); for (let c = 0; c < C; c++) { const j = i * C + c, o = j * 3, h = Cr[j] * k; pos[o] = p[o] + nrm[o] * h; pos[o + 1] = p[o + 1] + nrm[o + 1] * h; pos[o + 2] = p[o + 2] + nrm[o + 2] * h; } } this.g.attributes.position.needsUpdate = true; facing(this.g, last * (C - 1) * 6); this.g.boundingSphere = null; }
  update(dt) {
    const v = this.snap ? 8.5 : 16, was = this.front; let to = this.snap ? this.s1 : Math.min(this.want, this.s1);
    /* paper does not tear smoothly: it holds, it stretches a little, and then it gives with a jerk */
    if (!this.snap) { const pull = to - was, hold = this.hold ?? (this.hold = 0.05); if (pull > 0 && pull < hold && !this.run) { this.strain = pull / hold; to = was; } else if (pull <= 0.004) { if (this.run) { this.run = 0; this.hold = rnd(0.035, 0.12); } } else { if (!this.run) { this.run = 1; SND.crinkle(); SND.buzz(6, 0.03); this.P.bump(0.18); } this.strain = 0; } } else this.strain = 0;
    const sp = (Math.max(0, Math.min(to - was, v * dt))) / Math.max(dt, 0.001); this.fv = (this.fv || 0) + ((sp * 0.13 - (this.fl || 0)) * 150 - (this.fv || 0) * 11) * dt; this.fl = clamp((this.fl || 0) + this.fv * dt, -0.5, 1.1); this.tq = (this.tq || 0) + ((this.tw || 0) - (this.tq || 0)) * Math.min(1, dt * 9);
    { const q = this.f.pull, F = this.front + 0.03, i = clamp((F - this.s0) / this.ds, 0, this.m - 1) | 0, c = (this.L[i] + this.R[i]) / 2; q.x = this.a + this.dx * F - this.dy * c; q.y = this.b + this.dy * F + this.dx * c; q.z = Math.atan2(this.dy, this.dx) + Math.atan(this.slope); const k = this.snap ? 0.9 : Math.min(1, 0.35 + (this.strain || 0) * 0.65 + Math.max(0, this.fl || 0)); q.w += (k - q.w) * Math.min(1, dt * 14); this.f.held = 1; }
    if (to > was) { this.front = Math.min(to, was + v * dt); this.cut(this.front + 0.12); this.front = Math.min(this.front, this.s1); this.stamp(was, this.front); this.P.ripped((this.front - was) / Math.max(dt, 0.001), this); }
    if (!this.snap && (this.front - this.s0) > (this.s1 - this.s0) * this.P.snapAt) { this.snap = true; this.aimT = this.ctr + this.slope * 0.5; }
    this.shape(dt);
    if (this.snap && this.front >= this.s1 - 0.001) this.off();
  }
  off() { if (!this.on) return; this.on = false; if (this.front - this.s0 < 0.09) { this.P.box.remove(this.mesh); this.g.dispose(); this.f.data.set(this.old); this.f.mask.needsUpdate = true; } else this.P.tornOff(this); }
}

/* ---------- a piece of tape ---------- */
const TAPES = {
  clear: { w: 0.24, draw: (g, w, h) => { g.fillStyle = 'rgba(255,252,235,.5)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, 9, w, 7); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(0, 20, w, 3); g.fillStyle = 'rgba(120,110,80,.28)'; g.fillRect(0, h - 3, w, 3); g.fillRect(0, 0, w, 2); } },
  duct: { w: 0.36, draw: (g, w, h) => { g.fillStyle = '#a9afb8'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 4) { g.fillStyle = x % 8 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.1)'; g.fillRect(x, 0, 2, h); } for (let y = 0; y < h; y += 5) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, w, 1); } g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 10, w, 8); } },
  caution: { w: 0.34, draw: (g, w, h) => { g.fillStyle = '#ffd21e'; g.fillRect(0, 0, w, h); g.fillStyle = '#17130c'; for (let x = -h; x < w + h; x += 44) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 22, h); g.lineTo(x + 22 + h, 0); g.lineTo(x + h, 0); g.fill(); } } },
  neon: { w: 0.28, draw: (g, w, h) => { g.fillStyle = '#17e6ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(0, h / 2 - 5, w, 10); } },
  candy: { w: 0.28, draw: (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff5f8f'; for (let x = 0; x < w; x += 32) for (let y = 10; y < h; y += 22) { g.beginPath(); g.arc(x + (y % 44 ? 8 : 22), y, 6, 0, TAU); g.fill(); } } },
  pixel: { w: 0.26, draw: (g, w, h) => { g.fillStyle = '#ffe9a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff8dc'; g.fillRect(0, 0, w, h / 4); g.fillStyle = '#d6a13c'; g.fillRect(0, h * 0.75, w, h / 4); } }
};
class Tape {
  constructor(P, f, a, b, ang, len, kind) {
    const K = TAPES[kind]; Object.assign(this, { P, f, a, b, dx: Math.cos(ang), dy: Math.sin(ang), len, w: K.w * (P.tapeScale || 1), kind, peel: 0, sign: 1, on: true, seed: rnd(9) });
    const n = this.n = 16, idx = [], uv = [];
    this.pos = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { uv.push(i / (n - 1), 0, i / (n - 1), 1); if (i < n - 1) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); }
    const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    const map = tex(256, 64, (c, w, h) => { K.draw(c, w, h); c.globalCompositeOperation = 'destination-out'; for (let y = 0; y < h; y += 8) for (const s of [0, 1]) { c.beginPath(); c.moveTo(s * w, y); c.lineTo(s ? w - 7 : 7, y + 4); c.lineTo(s * w, y + 8); c.fill(); } }, { pixel: kind === 'pixel' });
    map.wrapS = map.wrapT = T.ClampToEdgeWrapping;
    this.mat = new T.MeshStandardMaterial({ map, transparent: true, side: T.DoubleSide, roughness: 0.16, metalness: kind === 'duct' ? 0.35 : 0, emissive: kind === 'neon' ? '#0bb' : '#000', depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    this.mesh = new T.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; P.box.add(this.mesh); this.shape();
  }
  shape() {
    const { f, n, len, pos, a, b, w } = this, sg = this.sign, dx = this.dx * sg, dy = this.dy * sg, F = -len / 2 + this.peel * len, top = 2.5;
    let along = F, h = 0, prev = 0;
    for (let i = n - 1; i >= 0; i--) {
      const s = -len / 2 + (i / (n - 1)) * len, u = Math.max(0, F - s);
      let S = s; if (u > 0) { const st = u - prev; prev = u; const ph = top * smooth(u / 0.16); along -= Math.cos(ph) * st; h += Math.sin(ph) * st; S = along; }
      for (const c of [0, 1]) { const t = (c - 0.5) * w, A = a + dx * S - dy * t, B = b + dy * S + dx * t, H = f.off + 0.03 + h, j = (i * 2 + c) * 3; pos[j] = f.u.x * A + f.v.x * B + f.n.x * H; pos[j + 1] = f.u.y * A + f.v.y * B + f.n.y * H; pos[j + 2] = f.u.z * A + f.v.z * B + f.n.z * H; }
    }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); this.g.boundingSphere = null;
  }
  hit(a, b, extra) { const A = a - this.a, B = b - this.b; return Math.abs(A * this.dx + B * this.dy) < this.len / 2 + extra && Math.abs(-A * this.dy + B * this.dx) < this.w / 2 + extra; }
}

/* ---------- the present ---------- */
class Present {
  /* o: size [W,H,D], paper, under(name) -> material of the bare box, tapes [[face,a,b,angle,length,kind]], six */
  constructor(S, o) {
    Object.assign(this, { S, o, W: o.size[0], H: o.size[1], D: o.size[2], paper: o.paper, stripW: o.stripW || 0.36, snapAt: o.snapAt || 0.5, crumb: o.crumb, tapeScale: o.tapeScale, time: 0, strips: [], tapes: [], torn: 0 });
    sharedTextures();
    this.root = new T.Group(); this.box = new T.Group(); this.root.add(this.box); S.scene.add(this.root);
    this.root.position.set(0, (o.y || 0) + this.H / 2, 0);
    const X = V3(1, 0, 0), Y = V3(0, 1, 0), Z = V3(0, 0, 1), neg = (v) => v.clone().negate(), { W, H, D } = this;
    const mats = ['right', 'left', 'top', 'bottom', 'front', 'back'].map((n) => o.under(n));
    this.core = new T.Mesh(new T.BoxGeometry(W, H, D), mats); this.core.castShadow = this.core.receiveShadow = true; this.box.add(this.core);
    this.faces = [new Face(this, 'front', Z, X, Y, W, H, 'plain'), new Face(this, 'right', X, neg(Z), Y, D, H, 'end'), new Face(this, 'back', neg(Z), neg(X), Y, W, H, 'seam'), new Face(this, 'left', neg(X), Z, Y, D, H, 'end'), new Face(this, 'top', Y, X, neg(Z), W, D, 'plain')];
    if (o.six) this.faces.push(new Face(this, 'bottom', neg(Y), X, Z, W, D, 'plain'));
    for (const t of o.tapes) this.addTape(...t);
    this.total = this.tapes.length; this.wob = 0; this.wobV = 0; this.sq = 0; this.sqV = 0;
  }
  face(n) { return this.faces.find((f) => f.name === n); }
  addTape(face, a, b, ang, len, kind) { const F = this.face(face), hw = TAPES[kind].w * (this.tapeScale || 1) / 2, ex = Math.max(0, F.w / 2 - 0.04 - Math.abs(Math.cos(ang)) * len / 2 - Math.abs(Math.sin(ang)) * hw), ey = Math.max(0, F.h / 2 - 0.04 - Math.abs(Math.sin(ang)) * len / 2 - Math.abs(Math.cos(ang)) * hw); a = clamp(a, -ex, ex); b = clamp(b, -ey, ey); const t = new Tape(this, this.face(face), a, b, ang, len, kind); this.tapes.push(t); return t; }
  stripMat(two) { if (two && this.paper.map2) return this._sm2 || (this._sm2 = paperMat(Object.assign({}, this.paper, { map: map2Of(this.paper), foil: null, holo: false, map2: null }))); return this._sm || (this._sm = paperMat(this.paper)); }
  area() { return this.faces.reduce((s, f) => s + f.area * f.w * f.h, 0) / this.faces.reduce((s, f) => s + f.w * f.h, 0); }
  bump(k = 1) { this.wobV += rnd(-1, 1) * 1.4 * k; this.sqV -= 1.6 * k; }
  ripped(speed, st) { SND.rip(speed); SND.buzz(7, 0.05); this.box.position.x = calm ? 0 : rnd(-1, 1) * 0.006 * Math.min(speed, 4); if (Math.random() < 0.35) this.S.dust(this.world(st.f.local(st.a + st.dx * st.front - st.dy * st.ctr, st.b + st.dy * st.front + st.dx * st.ctr, 0.05)), this.paper.bits); if (GFX.lv < 2 && Math.random() < 0.3 + speed * 0.05) { const e = st.ctr + rnd(-0.8, 0.8) * this.stripW; this.S.bits(this.world(st.f.local(st.a + st.dx * st.front - st.dy * e, st.b + st.dy * st.front + st.dx * e, 0.04)), ['#fffdf6', '#efe9da'], 1, 0.45, 0.3, 0.42); } }
  /* it leans the way he pulls, and rocks back when the paper lets go */
  pull(dx, dy, yaw) { const a = clamp(-dx * 1.6, -0.05, 0.05), b = clamp(dy * 1.6, -0.05, 0.05), s = Math.sin(yaw), c = Math.cos(yaw); this.lx = clamp((this.lx || 0) + (-s * a + c * b), -0.075, 0.075); this.lz = clamp((this.lz || 0) + (c * a + s * b), -0.075, 0.075); }
  world(v) { return this.box.localToWorld(v.clone()); }
  tornOff(st) {
    this.torn++; SND.ripEnd(); SND.buzz(18); this.bump(0.6);
    const f = st.f, dir = V3(0, 0, 0).addScaledVector(f.u, st.dx).addScaledVector(f.v, st.dy).addScaledVector(f.n, 0.9).applyQuaternion(this.box.getWorldQuaternion(new T.Quaternion())).normalize();
    this.S.drift(st, dir.multiplyScalar(rnd(1.6, 2.6)).add(V3(0, rnd(0.8, 1.7), 0)));
    for (const [a, b, n] of f.crumbs()) this.S.bits(this.world(f.local(a, b, 0.04)), this.paper.bits, clamp(n / 60, 1, 6));
    f.count(); this.strips = this.strips.filter((s) => s !== st);
    this.S.onRip(f, st);
    if (f.area < 0.012 && !f.done) { f.done = true; f.area = 0; f.mesh.visible = f.edge.visible = false; this.S.onFace(f); if (this.faces.every((x) => x.done)) this.S.onUnwrapped(); }
  }
  /* nearly there: whatever is left lets go all at once, so nobody hunts for the last scrap */
  shed() {
    this.S.hang = 0.3;    for (const t of this.tapes.slice()) this.tapeOff(t); for (const s of this.strips.slice()) s.off(); const was = this.crumb; this.crumb = 9; let n = 0; for (const f of this.faces) if (!f.done) { for (const [a, b, c] of f.crumbs()) { this.S.bits(this.world(f.local(a, b, 0.05)), this.paper.bits, clamp(c / 40, 3, 14), 1.5, 1, 1.2); n++; } f.area = 0; f.done = true; f.mesh.visible = f.edge.visible = false; } this.crumb = was; if (n) { SND.rip(9); SND.ripEnd(); SND.pop(); SND.buzz(50); this.bump(2); } this.S.onUnwrapped();
  }
  tapeOff(t) {
    t.on = false; this.tapes = this.tapes.filter((x) => x !== t); SND.tapeOff(); SND.buzz(26); this.bump(0.8);
    const q = this.box.getWorldQuaternion(new T.Quaternion()), d = t.f.n.clone().applyQuaternion(q);
    this.S.fly(t.mesh, d.multiplyScalar(2.2).add(V3(rnd(-1.5, 1.5), 2.4, 0)));
    this.S.onTape(t);
  }
  update(dt) {
    this.time += dt; this.box.position.x *= 0.8;
    this.wobV += (-this.wob * 160 - this.wobV * 9) * dt; this.wob += this.wobV * dt; this.sqV += (-this.sq * 210 - this.sqV * 12) * dt; this.sq += this.sqV * dt;
    const s = clamp(this.sq, -0.2, 0.2); const le = Math.exp(-5.5 * dt); this.lx = (this.lx || 0) * le; this.lz = (this.lz || 0) * le; this.box.rotation.x = calm ? 0 : this.lx; this.box.rotation.z = calm ? 0 : this.wob * 0.12 + this.lz; this.box.scale.set(1 - s * 0.35, 1 + s * 0.5, 1 - s * 0.35); if (this.tag) this.tag.rotation.z = -0.12 + clamp(this.wob, -0.5, 0.5) * 0.55 + Math.sin(this.time * 1.7) * 0.012;
    for (const st of this.strips.slice()) st.update(dt); for (const f of this.faces) { if (f.held) f.held = 0; else if (f.pull.w > 0) f.pull.w = Math.max(0, f.pull.w * Math.exp(-6 * dt) - 0.002); }
    for (const t of this.tapes) { if (!t.held && t.peel > 0) { t.free = (t.free || 0) + dt; if (t.free > 2.5) t.peel = Math.max(0, t.peel - dt * 0.8); t.shape(); } const gl = Math.pow(Math.max(0, Math.sin(this.time * 2.1 + t.seed)), 14); t.mat.emissive.setScalar(t.kind === 'neon' ? 0.35 : 0).offsetHSL(0, 0, gl * 0.35); }
  }
  dispose() { this.S.scene.remove(this.root); }
}
