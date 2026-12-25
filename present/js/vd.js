
{
  /* the dough is worked out again for every picture, so the sums it uses thousands of times are kept close by */
  const Math = window.Math, PI = Math.PI, TAU = PI * 2, clamp = (x, a, b) => (x < a ? a : x > b ? b : x), lerp = (a, b, t) => a + (b - a) * t, smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const ONE = FAMILY, v3 = () => new T.Vector3(), UP = V3(0, 1, 0);
  const SAY = {
    win: ['MOM', "Okay... okay. You win. Everyone's ready anyway.", 'mom_win', 6.2],
    smell: ['CHENOA', 'Do you guys smell... bread?', 'c_bread', 2.5],
    dump: ['MOM', 'Sourdough SURPRISE! Nobody opens it before my picture!', 'm_sdsurprise', 4],
    again: ['MOM', 'Second batch! I ALWAYS make extra.', 'm_dough4', 2.6],
    dad: ['DAD', 'I said we needed more DOUGH, hon. Not this kind!', 'd_moredough', 4],
    smile: ['MOM', 'Perfect! You WITH the present. Smile, sweetie!', 'm_withpresent', 4.2],
    lens: ['MOM', 'That is not Kinan. That is my SOURDOUGH!', 'm_notkinan', 3.2]
  };
  /* tough: how much work it takes to get that piece off, to: where it lands. The last one is the big fight */
  const PULLS = [{ tough: 0.95, to: 'dad' }, { tough: 1.1, to: 'cat' }, { tough: 1.3, to: 'shad' }, { tough: 1.35, to: 'dog' }, { tough: 1.5, to: 'mom' }, { tough: 3, to: 'cam' }];
  /* after this many pieces it turns out to be alive: it grows back over everything, once */
  const GROW = 3, massOf = (n) => (n < GROW ? 1 - n * 0.15 : 1.12 - (n - GROW) * 0.24);

  /* ---------- what dough looks like: bubbles under the skin, little holes, folds, and flour on top ---------- */
  let MAT = null;
  function doughMat() {
    if (MAT) return MAT; const N1 = 512, H = new Float32Array(N1 * N1), pit = new Float32Array(N1 * N1), dome = new Float32Array(N1 * N1), wrap = (a) => ((a % N1) + N1) % N1;
    const lat = [6, 13, 27, 70, 150].map((n) => ({ n, v: Array.from({ length: n * n }, Math.random) })), at = (L, x, y) => { const X = x / N1 * L.n, Y = y / N1 * L.n, i = Math.floor(X), j = Math.floor(Y), f = smooth(X - i), k = smooth(Y - j), q = (a, b) => L.v[(b % L.n) * L.n + a % L.n]; return lerp(lerp(q(i, j), q(i + 1, j), f), lerp(q(i, j + 1), q(i + 1, j + 1), f), k); };
    for (let y = 0; y < N1; y++) for (let x = 0; x < N1; x++) H[y * N1 + x] = at(lat[1], x, y) * 8 + at(lat[2], x, y) * 2.6 + at(lat[3], x, y) * 0.5;
    const dab = (cx, cy, r, f) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const d = Math.hypot(x - cx, y - cy) / r; if (d < 1) f(wrap(y) * N1 + wrap(x), d, x - cx, y - cy); } };
    /* soft folds */
    for (let k = 0; k < 26; k++) { const a = rnd(TAU), cx = rnd(N1), cy = rnd(N1), l = rnd(40, 130), w = rnd(9, 20), h = rnd(1.4, 3.6), b = rnd(-0.006, 0.006); dab(cx, cy, l + w, (i, d, X, Y) => { const v = -X * Math.sin(a) + Y * Math.cos(a), q = X * Math.cos(a) + Y * Math.sin(a) + b * v * v; if (Math.abs(v) < l) H[i] += h * Math.exp(-q * q / (w * w)) * smooth((1 - Math.abs(v) / l) * 2); }); }
    /* bubbles, a few big, a lot of small */
    for (let k = 0; k < 170; k++) { const r = 5 + 25 * Math.pow(Math.random(), 3.2), h = r * rnd(0.3, 0.55); dab(rnd(N1), rnd(N1), r * 1.25, (i, d) => { const q = d * 1.25; if (q < 1) { H[i] += h * Math.pow(1 - q * q, 1.35); dome[i] = Math.max(dome[i], (1 - q * q) * clamp(r / 16, 0.25, 1)); } pit[i] = Math.max(pit[i], 0.16 * Math.exp(-Math.pow((q - 0.95) / 0.2, 2))); }); }
    /* burst ones: small holes with a soft lip */
    for (let k = 0; k < 210; k++) { const r = 2 + 6.5 * Math.pow(Math.random(), 2.6), sq = rnd(0.6, 1); dab(rnd(N1), rnd(N1), r * 1.6, (i, d) => { const q = d * 1.6; H[i] += q < 1 ? -r * 0.62 * sq * (1 - q * q) : r * 0.13 * Math.sin((q - 1) / 0.6 * PI); if (q < 1.05) pit[i] = Math.max(pit[i], Math.pow(1.05 - q, 0.6)); }); }
    const nm = tex(N1, N1, (g) => { const d = g.createImageData(N1, N1), q = (x, y) => H[wrap(y) * N1 + wrap(x)]; for (let y = 0; y < N1; y++) for (let x = 0; x < N1; x++) { const dx = (q(x + 1, y) - q(x - 1, y)) * 0.5, dy = (q(x, y + 1) - q(x, y - 1)) * 0.5, l = Math.hypot(dx, dy, 1), i = (y * N1 + x) * 4; d.data[i] = 127.5 - 127.5 * dx / l; d.data[i + 1] = 127.5 + 127.5 * dy / l; d.data[i + 2] = 127.5 + 127.5 / l; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }, { color: false });
    const aux = tex(N1, N1, (g) => { const d = g.createImageData(N1, N1); for (let y = 0; y < N1; y++) for (let x = 0; x < N1; x++) { const i = y * N1 + x, p = i * 4; d.data[p] = 255 * clamp(at(lat[0], x, y) * 0.45 + at(lat[2], x, y) * 0.3 + at(lat[4], x, y) * 0.25, 0, 1); d.data[p + 1] = 255 * clamp(pit[i], 0, 1); d.data[p + 2] = 255 * clamp(dome[i], 0, 1); d.data[p + 3] = 255; } g.putImageData(d, 0, 0); }, { color: false });
    const m = MAT = new T.MeshStandardMaterial({ color: '#f0dfbd', roughness: 0.4, normalMap: nm, normalScale: new T.Vector2(0.85, 0.85), side: T.DoubleSide }); m.userData.aux = aux;
    /* dz.x: how much light reaches in there, dz.y: how thin it is stretched (thin dough glows) */
    m.onBeforeCompile = (s) => {
      s.uniforms.uAux = { value: aux };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 dz;varying vec2 vDz;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvDz=dz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vDz;uniform sampler2D uAux;')
        .replace('#include <map_fragment>', `
          vec3 ax=texture2D(uAux,vNormalMapUv).rgb,a2=texture2D(uAux,vNormalMapUv*.31+.2).rgb;
          float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
          float fl=smoothstep(.52,.66,ax.r*.55+a2.r*.45+up*.1)*(1.-vDz.y)*(1.-ax.g*.5);
          vec3 cr=diffuseColor.rgb;cr=mix(cr,cr*vec3(.78,.64,.45),ax.g*.8);cr=mix(cr,cr*vec3(1.1,1.08,1.),ax.b*.6);
          cr=mix(cr,vec3(.93,.92,.89),fl*.85);cr*=mix(vec3(.58,.4,.25),vec3(1.),vDz.x);cr*=mix(vec3(.8,.68,.52),vec3(1.),smoothstep(-.75,.35,up));diffuseColor.rgb=cr;`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.36-.08*ax.b,.95,fl);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=cr*vec3(1.,.72,.45)*(.075+.3*vDz.y);')
        .replace('#include <opaque_fragment>', `{
          vec3 rv=reflect(-normalize(vViewPosition),normal);float wet=(1.-fl)*vDz.x;
          /* the same window and lamp that shine on the paper, but on something soft and damp */
          float w1=smoothstep(.1,.24,rv.y)*smoothstep(.95,.78,rv.y)*smoothstep(-.85,-.68,rv.x)*smoothstep(-.08,-.24,rv.x);
          float w2=smoothstep(.2,.02,abs(rv.x-.52))*smoothstep(-.3,.3,rv.y);
          float fr=.35+1.1*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
          outgoingLight+=(w1*vec3(.92,.97,1.1)*.5+w2*vec3(1.1,.86,.6)*.22)*fr*wet;
          #if NUM_DIR_LIGHTS > 0
            float nl=dot(normal,directionalLights[0].direction);outgoingLight+=cr*vec3(1.,.58,.32)*directionalLights[0].color*.1*smoothstep(-.6,.05,nl)*smoothstep(.55,0.,nl)*vDz.x;
          #endif
        }
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'dough'; return m;
  }

  /* ---------- shapes ---------- */
  const mesh = (n, idx, uv, bright = 1) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('dz', new T.BufferAttribute(new Float32Array(n * 2).map((_, i) => (i % 2 ? 0 : bright)), 2)); g.setIndex(idx); const m = new T.Mesh(g, doughMat()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; };
  /* new positions, and which way the skin faces now */
  const flush = (m) => {
    const g = m.geometry, a = g.attributes, p = a.position.array, I = g.index.array; if (!a.normal) g.setAttribute('normal', new T.BufferAttribute(new Float32Array(p.length), 3)); const n = a.normal.array; n.fill(0);
    for (let i = 0; i < I.length; i += 3) { const A = I[i] * 3, B = I[i + 1] * 3, C = I[i + 2] * 3, ux = p[C] - p[B], uy = p[C + 1] - p[B + 1], uz = p[C + 2] - p[B + 2], vx = p[A] - p[B], vy = p[A + 1] - p[B + 1], vz = p[A + 2] - p[B + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; n[A] += x; n[A + 1] += y; n[A + 2] += z; n[B] += x; n[B + 1] += y; n[B + 2] += z; n[C] += x; n[C + 1] += y; n[C + 2] += z; }
    for (let i = 0; i < n.length; i += 3) { const l = Math.sqrt(n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } a.position.needsUpdate = a.dz.needsUpdate = a.normal.needsUpdate = true;
  };
  /* a rope of dough: rings round a curve from a over c to f. rad(u, s): how thick at u, s units from the tip */
  function ropeIndex(R, K, o = 0) { const I = []; for (let j = 0; j < R - 1; j++) for (let i = 0; i < K; i++) { const p = o + j * (K + 1) + i, q = p + K + 1; I.push(p, p + 1, q, p + 1, q + 1, q); } return I; }
  /* the skin is laid on from the tip like a sock, so there is no seam, and it streaks where it is stretched, as it should */
  function ropeUV(uv, o, R, K, seed) { for (let j = 0; j < R; j++) for (let i = 0; i <= K; i++) { const p = (o + j * (K + 1) + i) * 2, q = R - 1 - j, e = 0.42 * (1 - Math.exp(-q / 9)) + 0.02 * q, h = i / K * TAU; uv[p] = Math.cos(h) * e + seed; uv[p + 1] = Math.sin(h) * e + seed * 1.7; } }
  const _p = v3(), _q = v3(), _t = v3(), _n = v3(), _b = v3();
  const bez = (o, a, c, f, u) => { const k = 1 - u; return o.set(a.x * k * k + 2 * c.x * k * u + f.x * u * u, a.y * k * k + 2 * c.y * k * u + f.y * u * u, a.z * k * k + 2 * c.z * k * u + f.z * u * u); };
  /* cam: which way the camera is, so the seam is always on the far side. keep: moves a point out of the box */
  function rope(m, o, R, K, a, c, f, cam, us, rad, thin, flat, keep, t = 0) {
    const P = m.geometry.attributes.position.array, Z = m.geometry.attributes.dz.array, len = Math.max(0.02, (a.distanceTo(c) + c.distanceTo(f) + a.distanceTo(f)) / 2);
    const Y = m.userData, y = Y.y && Y.y.length === R * 3 ? Y.y : (Y.y = new Float32Array(R * 3)), U = Y.u && Y.u.length === R ? Y.u : (Y.u = new Float32Array(R)), D = Y.r && Y.r.length === R ? Y.r : (Y.r = new Float32Array(R));
    for (let j = 0; j < R; j++) { const u = U[j] = us(j / (R - 1), len); D[j] = rad(u, (1 - u) * len); bez(_p, a, c, f, u); if (keep) keep(_p, D[j], u); y[j * 3] = _p.x; y[j * 3 + 1] = _p.y; y[j * 3 + 2] = _p.z; }
    /* it goes round the edges of the box in a bend, not in a corner */
    if (keep) for (let n = 0; n < 7; n++) { for (let j = 1; j < R - 1; j++) for (let k = 0; k < 3; k++) { const q = j * 3 + k; y[q] += ((y[q - 3] + y[q + 3]) / 2 - y[q]) * (U[j] > 0.8 ? 0.25 : 0.8); } if (n === 4 || n === 6) for (let j = 1; j < R - 1; j++) { _p.fromArray(y, j * 3); keep(_p, D[j] * 0.8, U[j]); _p.toArray(y, j * 3); } }
    for (let j = 0; j < R; j++) {
      const u = U[j], r = D[j], j0 = Math.max(0, j - 1) * 3, j1 = Math.min(R - 1, j + 1) * 3; _p.fromArray(y, j * 3); _t.set(y[j1] - y[j0], y[j1 + 1] - y[j0 + 1], y[j1 + 2] - y[j0 + 2]); if (_t.lengthSq() < 1e-9) _t.set(0, 1, 0); _t.normalize();
      _n.copy(cam).addScaledVector(_t, -cam.dot(_t)); if (_n.lengthSq() < 0.01) _n.set(0.3, 1, 0).addScaledVector(_t, -_t.y); _n.normalize(); _b.crossVectors(_t, _n);
      for (let i = 0; i <= K; i++) { const h = PI + i / K * TAU, w = r * (1 + 0.13 * Math.sin(h * 2 + u * 5 + o) + 0.09 * Math.sin(h * 3 - u * 11 + t) + 0.05 * Math.sin(h * 5 + u * 23 - t * 0.7)), x = Math.cos(h) * w * flat, y = Math.sin(h) * w, p = o + j * (K + 1) + i; P[p * 3] = _p.x + _n.x * x + _b.x * y; P[p * 3 + 1] = _p.y + _n.y * x + _b.y * y; P[p * 3 + 2] = _p.z + _n.z * x + _b.z * y; Z[p * 2 + 1] = thin * smooth(1.25 - r / 0.13); }
    }
  }
  /* where the middle of a drawn rope is, at u */
  const along = (m, u, o) => { const { y, u: U } = m.userData; if (!U) return null; let j = 1; while (j < U.length - 1 && U[j] < u) j++; const x = clamp((u - U[j - 1]) / Math.max(1e-6, U[j] - U[j - 1]), 0, 1), p = (j - 1) * 3; return o.set(lerp(y[p], y[p + 3], x), lerp(y[p + 1], y[p + 4], x), lerp(y[p + 2], y[p + 5], x)); };
  const p4 = (a, b) => Math.pow(a * a * a * a + b * b * b * b, 0.25), bead = (s, R) => (s < R ? Math.sqrt(Math.max(0, R * R - (R - s) * (R - s))) : R * Math.exp(-Math.pow((s - R) / (R * 0.8), 2)));
  const tipped = (R) => (q, len) => { const ub = clamp(1 - 2.3 * R / len, 0.25, 0.92); return q < 0.66 ? q / 0.66 * ub : ub + (1 - ub) * Math.sin((q - 0.66) / 0.34 * PI / 2); };

  /* a piece that has landed on something: it sits, hangs over the edge and drips a bit. up: which way is up for it */
  function lump(rad, high, hang, seed) {
    const K = 22, R = 10, uv = new Float32Array((K * R + 1) * 2), I = [], lob = Array.from({ length: K }, (_, i) => { const a = i / K * TAU; return 0.5 + 0.28 * Math.sin(a * 3 + seed) + 0.22 * Math.sin(a * 5 + seed * 2.3); });
    for (let j = 0; j < R; j++) for (let i = 0; i < K; i++) { const p = 1 + j * K + i, a = i / K * TAU, q = (j + 1) / R * rad * 1.5; uv[p * 2] = Math.cos(a) * q * 0.55 + seed; uv[p * 2 + 1] = Math.sin(a) * q * 0.55 + seed; const n = (i + 1) % K; if (j) I.push(p - K, 1 + (j - 1) * K + n, p, 1 + (j - 1) * K + n, 1 + j * K + n, p); else I.push(0, 1 + n, p); } uv[0] = uv[1] = seed;
    const m = mesh(K * R + 1, I, uv), P = m.geometry.attributes.position.array, Z = m.geometry.attributes.dz.array;
    /* k: 0 a ball that just hit, 1 settled */
    m.userData.shape = (k) => {
      P[0] = P[2] = 0; P[1] = high * lerp(1.7, 1, k); for (let j = 0; j < R; j++) for (let i = 0; i < K; i++) {
        const p = 1 + j * K + i, a = i / K * TAU, f = (j + 1) / R, tuck = j === R - 1, g = tuck ? 0.8 : f / 0.9 , l = lob[i], out = rad * lerp(0.55, 1, k) * (0.86 + 0.28 * l) * Math.sin(Math.min(1, g) * PI / 2), bump = 1 + 0.12 * Math.sin(a * 2 + seed * 3) * g + 0.1 * Math.sin(a * 4 - seed) * g * (1 - g) * 3;
        P[p * 3] = Math.cos(a) * out * bump; P[p * 3 + 2] = Math.sin(a) * out * bump; P[p * 3 + 1] = high * lerp(1.7, 1, k) * (Math.pow(Math.cos(Math.min(1, g) * PI / 2), 0.8) * (1 + 0.12 * Math.sin(a * 3 + seed * 5) * g)) - hang * k * l * 1.5 * smooth((g - 0.5) / 0.5) - (tuck ? 0.05 : 0); Z[p * 2] = lerp(1, tuck ? 0.45 : 0.82, smooth((g - 0.6) / 0.4)); } flush(m);
    };
    m.userData.shape(0); return m;
  }

  /* flour in the air: soft puffs, all in one draw */
  function flour(S) {
    const n = 44, g = new T.BufferGeometry(), p = new Float32Array(n * 12).fill(-50), a = new Float32Array(n * 16), I = [], L = Array.from({ length: n }, (_, i) => { I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3); for (let c = 0; c < 4; c++) { a[(i * 4 + c) * 4] = c % 2 * 2 - 1; a[(i * 4 + c) * 4 + 1] = c < 2 ? -1 : 1; } return { t: 9, d: 1, v: v3(), p: v3() }; }); let i0 = 0; g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('q', new T.BufferAttribute(a, 4)); g.setIndex(I);
    const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { nz: { value: NOISE } }, vertexShader: 'attribute vec4 q;varying vec3 A;varying vec2 w;void main(){A=vec3(q.xy,q.w);w=position.xy*.13+q.xy*.12;vec4 e=modelViewMatrix*vec4(position,1.);e.xy+=q.xy*q.z;gl_Position=projectionMatrix*e;}', fragmentShader: 'varying vec3 A;varying vec2 w;uniform sampler2D nz;void main(){float d=length(A.xy),c=texture2D(nz,w).r*1.1-.25;float a=smoothstep(1.,.1,d+c*.55)*A.z;gl_FragColor=vec4(mix(vec3(.80,.72,.62),vec3(1.,.97,.9),clamp(.6+A.y*.5-c*.3,0.,1.)),a);\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; m.renderOrder = 5; m.visible = false; S.scene.add(m);
    const tk = S.tick((dt) => { let live = 0; for (let i = 0; i < n; i++) { const q = L[i]; q.t += dt; const k = q.t / q.d; if (k < 1) { live = 1; q.v.multiplyScalar(Math.exp(-2.6 * dt)); q.p.addScaledVector(q.v, dt); q.p.y = Math.max(0.15, q.p.y); } for (let c = 0; c < 4; c++) { p.set(k < 1 ? [q.p.x, q.p.y, q.p.z] : [0, -50, 0], (i * 4 + c) * 3); a[(i * 4 + c) * 4 + 2] = k < 1 ? q.s * (0.3 + 0.7 * Math.sqrt(k)) : 0; a[(i * 4 + c) * 4 + 3] = k < 1 ? q.a * (1 - k) * Math.min(1, k * 14) : 0; } } m.visible = !!live; if (live) g.attributes.position.needsUpdate = g.attributes.q.needsUpdate = true; });
    return { m, puff(at, k, wide, count, op = 0.5) { for (let i = 0; i < count; i++) { const q = L[i0], h = rnd(TAU); q.p.set(at.x + Math.cos(h) * wide, at.y + rnd(-0.05, 0.1), at.z + Math.sin(h) * wide); q.t = 0; q.d = rnd(0.9, 1.9); q.s = rnd(0.35, 0.7) * k; q.a = op * rnd(0.6, 1); q.v.set(Math.cos(h) * rnd(0.4, 1.7) * k, rnd(0.2, 1.5) * k, Math.sin(h) * rnd(0.4, 1.7) * k); i0 = (i0 + 1) % n; } S.bits(at, ['#fffdf5', '#fff6e0'], Math.ceil(count * 0.8), 0.9 * k + 0.3, 0.8, 0.28); }, off() { S.untick(tk); S.scene.remove(m); g.dispose(); m.material.dispose(); } };
  }

  /* ---------- the big one: a sheet that starts in the middle of the lid and hangs down every side ---------- */
  let M = 100, J = 24, JI = 11; const RHO = 0.14;
  class Dough {
    constructor(S, P) {
      [M, J, JI] = [[100, 24, 11], [84, 20, 9], [64, 16, 7]][GFX.lv];
      Object.assign(this, { S, P, spread: 0, sag: 0, mass: 1, puff: 0, gone: 0, cuts: [], jx: v3(), jv: v3(), pull: v3(), pi: 0, pj: 0, t: 0 }); const hw = P.W / 2, hd = P.D / 2; this.hh = P.H / 2; this.max = RHO * (PI / 2 - 1) + P.H - 0.1;
      const n = M * J + 1, uv = new Float32Array(n * 2), I = []; this.n = n; this.dir = []; this.L = new Float32Array(M); this.lob = new Float32Array(M); this.lum = new Float32Array(n); this.g = Array.from({ length: J }, (_, j) => (j < JI ? (j + 1) / JI : 1 - Math.pow(1 - (j - JI + 1) / (J - JI), 1.3)));
      /* where the long drips are: angle (90 is the front), how long, how wide */
      const drips = [[58, 0.6, 0.17], [83, 0.28, 0.17], [106, 1, 0.17], [134, 0.45, 0.16], [-26, 0.75, 0.18], [6, 0.38, 0.17], [28, 1.08, 0.15], [157, 0.9, 0.17], [184, 0.4, 0.17], [209, 1.05, 0.17], [246, 0.7, 0.18], [272, 0.35, 0.2], [301, 0.95, 0.17]], bumps = Array.from({ length: 38 }, (_, i) => { const r = i < 12 ? rnd(0.3, 0.5) : rnd(0.11, 0.2), a = rnd(TAU), d = Math.sqrt(Math.random()) * 2; return [Math.cos(a) * d, Math.sin(a) * d, r, i < 12 ? rnd(-0.07, 0.1) : rnd(0.04, 0.08)]; });
      for (let i = 0; i < M; i++) { const h = i / M * TAU, x = Math.cos(h), z = Math.sin(h), e = Math.min(hw / Math.max(1e-6, Math.abs(x)), hd / Math.max(1e-6, Math.abs(z))), nx = Math.sign(x) * Math.pow(Math.abs(x * e / hw), 5) / hw, nz = Math.sign(z) * Math.pow(Math.abs(z * e / hd), 5) / hd, l = Math.hypot(nx, nz); this.dir.push({ x, z, e, nx: nx / l, nz: nz / l, h }); let L = 0.2 + 0.05 * Math.sin(h * 5) + 0.04 * Math.sin(h * 9 + 1); for (const [a, len, w] of drips) { let d = Math.abs(h - ((a + 360) % 360) * PI / 180); d = Math.min(d, TAU - d); L += len * Math.exp(-Math.pow(d / w / 1.25, 2.5)); } this.lob[i] = L; }
      for (let j = 0; j < J; j++) for (let i = 0; i < M; i++) { const p = 1 + j * M + i, q = this.dir[i], r = this.ring(i, j, q.e + this.lob[i]), x = q.x * r, z = q.z * r, k = (i + 1) % M;  let s = 0; for (const [a, b, R, h] of bumps) { const d = ((x - a) * (x - a) + (z - b) * (z - b)) / (R * R); if (d < 4) s += h * Math.exp(-d * 1.4); } this.lum[p] = s; if (j) I.push(p - M, p - M + k - i, p, p - M + k - i, p + k - i, p); else I.push(0, 1 + k, p); }
      this.cw = new Float32Array(M); this.steep = new Float32Array(M); for (let i = 0; i < M; i++) this.lum[0] += this.lum[1 + i] / M; this.m = mesh(n, I, uv); this.rest = new Float32Array(n * 3); P.box.add(this.m);
      /* the soft dark line where it touches the paper */
      const s = new T.BufferGeometry(), J2 = [], c = new Float32Array(M * 3 * 4); for (let i = 0; i < M; i++) { c[(M + i) * 4 + 3] = 0.5; c[i * 4 + 3] = 0.62; for (let k = 0; k < 4; k++) if (k < 3) for (let j = 0; j < 3; j++) c[(j * M + i) * 4 + k] = [0.16, 0.07, 0.03][k]; for (let j = 0; j < 2; j++) { const a = j * M + i, b = j * M + (i + 1) % M; J2.push(a, b, a + M, b, b + M, a + M); } } s.setAttribute('position', new T.BufferAttribute(new Float32Array(M * 9), 3)); s.setAttribute('color', new T.BufferAttribute(c, 4)); s.setIndex(J2); this.sk = new T.Mesh(s, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); this.sk.frustumCulled = false; this.sk.renderOrder = 1; P.box.add(this.sk);
      /* the strand he is pulling */
      const A = [38, 30, 24][GFX.lv], B = [14, 12, 9][GFX.lv], u2 = new Float32Array(A * (B + 1) * 2); ropeUV(u2, 0, A, B, 0.13); this.st = mesh(A * (B + 1), ropeIndex(A, B), u2); this.st.visible = false; P.box.add(this.st); this.dims = [A, B];
      /* measure the skin once with everything hanging down, so the bubbles on it come out round */
      this.spread = this.sag = 1; this.shape(0); const R = this.rest, C = new Float32Array(M); for (let j = 0; j < J; j++) { for (let i = 0; i < M; i++) { const p = 1 + j * M + i, o = j ? p - M : 0; C[i] += Math.hypot(R[p * 3] - R[o * 3], R[p * 3 + 1] - R[o * 3 + 1], R[p * 3 + 2] - R[o * 3 + 2]); } for (let i = 0; i < M; i++) { let c = 0; for (let k = -2; k < 3; k++) c += C[(i + k + M) % M] / 5; const p = 1 + j * M + i, q = 0.5 * lerp(c, this.ring(i, j, this.L[i]), 0.4); uv[p * 2] = this.dir[i].x * q; uv[p * 2 + 1] = this.dir[i].z * q; } } this.m.geometry.attributes.uv.needsUpdate = true; this.spread = this.sag = 0;
    }
    /* how far out ring j is: the first rings share out the lid, the others whatever hangs over */
    ring(i, j, l) { const e = this.dir[i].e, s = lerp(l * 0.55, e * 0.95, smooth((l - e * 0.75) / (e * 0.45))); return j < JI ? s * this.g[j] : s + (l - s) * this.g[j]; }
    /* the way over the edge of the box: r along from the middle of the lid, in direction i. Writes a point and which way is out */
    path(i, r, o) { const q = this.dir[i], e = q.e - RHO; if (r < e) { o[0] = q.x * r; o[1] = this.hh; o[2] = q.z * r; o[3] = 0; o[4] = 1; o[5] = 0; } else { const a = (r - e) / RHO; if (a < PI / 2) { const s = Math.sin(a), c = Math.cos(a), k = e + RHO * s; o[0] = q.x * k; o[1] = this.hh - RHO + RHO * c; o[2] = q.z * k; o[3] = q.nx * s; o[4] = c; o[5] = q.nz * s; } else { o[0] = q.x * q.e; o[1] = this.hh - RHO - (r - e - RHO * PI / 2); o[2] = q.z * q.e; o[3] = q.nx; o[4] = 0; o[5] = q.nz; } } return o; }
    /* how far a spot is from the nearest edge of the dough, along the skin */
    rim(i, r, l) { const L = this.L, w = Math.min(r, this.dir[i].e) * TAU / M; let b = (l - r) * (l - r); this.rk = i; for (let k = 1; k < 20; k++) { const s = w * k * w * k; if (s > b) break; const n1 = (i + k) % M, n2 = (i + M - k) % M, x = Math.max(0, L[n1] - r), y = Math.max(0, L[n2] - r); if (x * x + s < b) { b = x * x + s; this.rk = n1; } if (y * y + s < b) { b = y * y + s; this.rk = n2; } } return Math.sqrt(b); }
    shape(dt) {
      const rp = this.rp || (this.rp = []); for (const r of rp) r.t += dt; if (rp.length && rp[0].t > 1.3) rp.shift(); const { S, L, dir, g, lob, m } = this, P = m.geometry.attributes.position.array, Z = m.geometry.attributes.dz.array, o = [0, 0, 0, 0, 0, 0], sp = this.spread, K = this.sk.geometry.attributes.position.array, W = 0.19; this.t += dt;
      /* it wobbles like jelly when the box is knocked or he tugs it */
      this.jv.x += (-this.jx.x * 210 - this.jv.x * 7) * dt; this.jv.y += (-this.jx.y * 260 - this.jv.y * 8) * dt; this.jv.z += (-this.jx.z * 210 - this.jv.z * 7) * dt; this.jx.addScaledVector(this.jv, dt); this.jx.clampLength(0, 0.55);
      const t0 = L.slice(); for (let i = 0; i < M; i++) { const q = dir[i]; let cw = 0; let l = lerp(0.2 + 0.05 * Math.sin(q.h * 4), q.e + 0.12 + 0.1 * this.puff, sp) + (lob[i] - 0.1) * this.sag * (0.72 + 0.28 * this.mass) * (1 + 0.2 * (this.oz || 0)) + 0.02 * Math.sin(this.t * 1.3 + q.h * 7) * this.sag; for (const c of this.cuts) { let d = Math.abs(q.h - c.h); d = Math.min(d, TAU - d); const w = smooth((c.w - d) / 0.66) * c.k; cw = Math.max(cw, w); l = lerp(l, q.e * (0.58 + 0.1 * Math.sin(q.h * 5 + c.h) + 0.09 * Math.sin(q.h * 13 + c.h * 3) + 0.07 * Math.sin(q.h * 21 - c.h)) + 0.04 * Math.sin(this.t * 1.7 + q.h * 9) * w, w); } this.cw[i] = clamp(cw, 0, 1.1); t0[i] = Math.min(l, q.e + this.max) * (1 - 0.82 * this.gone); } for (let i = 0; i < M; i++) L[i] = t0[i] * 0.5 + (t0[(i + 1) % M] + t0[(i + M - 1) % M]) * 0.25; const cut = this.cuts.length > 0; if (cut) { t0.set(L); for (let i = 0; i < M; i++) L[i] = t0[i] * 0.4 + (t0[(i + 1) % M] + t0[(i + M - 1) % M]) * 0.2 + (t0[(i + 2) % M] + t0[(i + M - 2) % M]) * 0.1; } for (let i = 0; i < M; i++) this.steep[i] = cut ? smooth((Math.abs(L[(i + 1) % M] - L[(i + M - 1) % M]) * M / TAU / 2 / dir[i].e - 0.5) / 0.9) : 0;
      const pr = this.rest, ax = pr[this.an * 3], ay = pr[this.an * 3 + 1], az = pr[this.an * 3 + 2], D = this.pull, on = D.lengthSq() > 1e-5, thick = (0.55 + 0.45 * this.mass) * (1 + this.puff * 0.55) * (1 - 0.6 * this.gone), tall = (1 - sp) * 0.75;
      for (let j = -1; j < J; j++) for (let i = 0; i < (j < 0 ? 1 : M); i++) {
        const p = j < 0 ? 0 : 1 + j * M + i, q = dir[i], l = L[i], r = j < 0 ? 0 : this.ring(i, j, l), d = j < 0 ? this.rim(0, 0, l) : this.rim(i, r, l), in0 = Math.max(this.steep[this.rk], 1 - smooth((L[this.rk] - dir[this.rk].e + 0.35) / 0.4)), k = 1 - Math.min(1, d / lerp(W, 0.52, in0)), er = lerp(Math.sqrt(Math.max(0, 1 - k * k)), smooth(1 - k), 0.75 * in0), f = Math.min(1, r / q.e), side = smooth((r - q.e + 0.12) / 0.24), long = clamp((l - q.e) / 0.5, 0, 1);
        const top = 0.24 + 0.36 * Math.pow(1 - f * f, 0.75) + tall * (1 - f), sd = 0.155 + 0.09 * Math.exp(-Math.pow((r - q.e - 0.02) / 0.2, 2)) + 0.14 * long * Math.exp(-Math.pow((d - 0.2) / 0.16, 2)); let T1 = Math.max(0.05, (lerp(top, sd, side) + this.lum[p] * (1 - 0.35 * side)) * thick * (1 - 0.25 * this.cw[this.rk] * smooth(1.2 - d))) * er; this.path(i, r, o);
        let wv = 0; for (const q0 of rp) { const dx = o[0] - q0.x, dy = o[1] - q0.y, dz = o[2] - q0.z, u = Math.sqrt(dx * dx + dy * dy + dz * dz) - q0.t * 3.1; if (u < 0.35 && u > -1.6) wv += q0.a * Math.sin(u * 9) * Math.exp(-q0.t * 2.6) * (u > 0 ? 1 - u / 0.35 : Math.exp(u * 1.5)); } if (wv) T1 = Math.max(0.03, T1 + wv * er);
        let x = o[0] + o[3] * T1, y = o[1] + o[4] * T1, z = o[2] + o[5] * T1; const h = T1 * 1.5; pr[p * 3] = x; pr[p * 3 + 1] = y; pr[p * 3 + 2] = z; x += this.jx.x * h; y += this.jx.y * h * 0.8 - side * T1 * 0.12; z += this.jx.z * h;
        if (on) { const u = Math.sqrt((o[0] + o[3] * T1 - ax) ** 2 + (o[1] + o[4] * T1 - ay) ** 2 + (o[2] + o[5] * T1 - az) ** 2), w = er * (0.66 * Math.pow(1 + (u / 0.21) * (u / 0.21), -1.05) + 0.34 * Math.exp(-u * u / 0.5)); x += D.x * w; y += D.y * w; z += D.z * w; }
        P[p * 3] = x; P[p * 3 + 1] = y; P[p * 3 + 2] = z; Z[p * 2] = 0.42 + 0.58 * smooth(er * 1.15 - 0.1); Z[p * 2 + 1] = 0.25 * this.puff * smooth(this.lum[p] * 9); }
      for (let i = 0; i < M; i++) for (let j = 0; j < 3; j++) { this.path(i, Math.min(L[i] + [-0.07, 0.035, 0.17][j], dir[i].e + this.max + 0.09), o); const p = (j * M + i) * 3; K[p] = o[0] + o[3] * 0.022; K[p + 1] = o[1] + o[4] * 0.022; K[p + 2] = o[2] + o[5] * 0.022; } this.sk.geometry.attributes.position.needsUpdate = true; this.sk.material.opacity = 1 - this.gone; flush(m);
    }
    wave(p, a) { const R = this.rest; if (this.rp && GFX.lv < 2) { this.rp.push({ x: R[p * 3], y: R[p * 3 + 1], z: R[p * 3 + 2], a, t: 0 }); if (this.rp.length > 3) this.rp.shift(); } }
    /* the point of the dough nearest his finger, on the side we can see */
    near(ray) { const q = this.S.toBox(ray), P = this.m.geometry.attributes.position.array, Nn = this.m.geometry.attributes.normal.array, o = q.origin, d = q.direction; let b = 0, bs = 1e9; for (let p = 0; p < this.n; p++) { if (Nn[p * 3] * d.x + Nn[p * 3 + 1] * d.y + Nn[p * 3 + 2] * d.z > 0.1) continue; const x = P[p * 3] - o.x, y = P[p * 3 + 1] - o.y, z = P[p * 3 + 2] - o.z, k = x * d.x + y * d.y + z * d.z, s = x * x + y * y + z * z - k * k + k * 0.004 + (p > (J - 3) * M ? 0.02 : 0); if (s < bs) { bs = s; b = p; } } this.far = Math.sqrt(Math.max(0, bs - 0.03)); return b; }
    /* the nearest place where there is a good thick lump of it: a strand grows out of that, and not out of a thin edge */
    meat(p, o) { const j0 = p ? (p - 1) / M | 0 : 0, i0 = p ? (p - 1) % M : 0, Z = this.m.geometry.attributes.dz.array, R = this.rest, x = R[p * 3], y = R[p * 3 + 1], z = R[p * 3 + 2]; let b = p, bs = 1e9; for (let j = 0; j < J; j++) for (let d = -M * 0.2 | 0; d <= M * 0.2; d++) { const q = 1 + j * M + (i0 + d + M) % M, s = (R[q * 3] - x) ** 2 + (R[q * 3 + 1] - y) ** 2 + (R[q * 3 + 2] - z) ** 2 + (Z[q * 2] < 0.95 ? 2 : 0); if (s < bs) { bs = s; b = q; } } return o.fromArray(R, b * 3); }
    /* which way is out, at that point */
    out(p) { const j = p ? (p - 1) / M | 0 : 0, i = p ? (p - 1) % M : 0, o = this.path(i, p ? this.ring(i, j, this.L[i]) : 0, [0, 0, 0, 0, 0, 0]); return V3(o[3], o[4], o[5]); }
    at(p, o = v3()) { return o.fromArray(this.m.geometry.attributes.position.array, p * 3); }
    seg(p) { return p ? (p - 1) % M : 0; }
    off() { if (this.W) this.W.off(); for (const m of [this.m, this.sk, this.st]) { m.removeFromParent(); m.geometry.dispose(); } this.sk.material.dispose(); }
  }

  /* ---------- sticky strings: each one is a real little rope. It sags, stretches thin, snaps, and whips back ---------- */
  class Strings {
    constructor(S, P) {
      const N = [20, 14, 9][GFX.lv], R = this.R = [10, 9, 7][GFX.lv], K = this.K = [6, 5, 4][GFX.lv], Q = this.Q = [19, 13, 9][GFX.lv], n = N * Q * (K + 1), uv = new Float32Array(n * 2), I = []; Object.assign(this, { S, P, N, L: [] });
      for (let s = 0; s < N; s++) { I.push(...ropeIndex(Q, K, s * Q * (K + 1))); ropeUV(uv, s * Q * (K + 1), Q, K, s * 0.137); this.L.push({ id: s, on: false, p: new Float32Array(R * 3), q: new Float32Array(R * 3) }); }
      this.m = mesh(n, I, uv); this.m.castShadow = GFX.lv < 2; this.m.receiveShadow = true; this.m.visible = false; S.scene.add(this.m); this.im = new T.Matrix4(); this.pop = null; this.y = new Float32Array(Q * 3); this.uu = new Float32Array(Q);
    }
    /* a and b: functions that write where each end is held, or nothing for a loose end. brk: how long it can get */
    add(a, b, r, brk, o = {}) {
      const s = this.L.find((x) => !x.on) || (o.must ? this.L.reduce((x, y) => (!y.keep && y.age > x.age ? y : x)) : null); if (!s) return null; const { R } = this, A = v3(), B = v3(); a(A); b ? b(B) : B.copy(A).setY(A.y - 0.1);
      Object.assign(s, { on: true, a, b, r, brk, at: 9, age: 0, life: rnd(2.4, 5), stub: rnd(0.08, 0.3), rest: 0, w: 0, keep: false, seed: rnd(9), su: 0, web: 0, gen: (s.gen || 0) + 1 }, o); for (let i = 0; i < R; i++) { const u = i / (R - 1); for (let c = 0; c < 3; c++) s.p[i * 3 + c] = s.q[i * 3 + c] = lerp(A.getComponent(c), B.getComponent(c), u); } s.rest = s.rest0 = Math.max(0.12, A.distanceTo(B)) * 1.12; return s;
    }
    /* it lets go somewhere in the middle: two loose ends, and both whip back to where they are held */
    snap(s, u = rnd(0.35, 0.65), quiet) {
      if (!s.on || !s.b || s.keep) return; const { R } = this, p = s.p.slice(), at = (k, c) => { const x = clamp(k, 0, 1) * (R - 1), i = Math.min(R - 2, Math.floor(x)); return lerp(p[i * 3 + c], p[i * 3 + 3 + c], x - i); }, mid = V3(at(u, 0), at(u, 1), at(u, 2)), len = s.rest, b = s.b, b0 = v3(), o = this.L.find((x) => !x.on); b(b0);
      const half = (x, f, l) => { for (let i = 0; i < R; i++) { const k = f(i / (R - 1)); for (let c = 0; c < 3; c++) { x.p[i * 3 + c] = at(k, c); x.q[i * 3 + c] = x.p[i * 3 + c] - (x.p[c] - x.p[i * 3 + c]) * 0.05 * rnd(0.6, 1.4) - (c === 1 ? 0.01 : rnd(-0.012, 0.012)); } } x.rest = x.rest0 = Math.max(0.1, l); x.b = null; x.age = 0; };
      half(s, (k) => k * u, len * u); s.life = rnd(2.4, 5.5); if (o) { Object.assign(o, { on: true, a: b, r: s.r, brk: 99, at: 9, life: rnd(0.4, 0.8), stub: 0.05, keep: false, seed: rnd(9), su: 0, gen: (o.gen || 0) + 1 }); half(o, (k) => 1 - k * (1 - u), len * (1 - u)); } if (!quiet && this.pop) this.pop(mid, s);
    }
    all(quiet) { for (const s of this.L) if (s.on && s.b && !s.keep) this.snap(s, undefined, quiet); }
    /* it lies on the box, never inside it. e: how far off it */
    out(p, j, e) { const E = this.E, Ei = this.im.elements, hx = this.P.W / 2 + e, hy = this.P.H / 2 + e, hz = this.P.D / 2 + e, x = p[j], y = p[j + 1], z = p[j + 2], lx = Ei[0] * x + Ei[4] * y + Ei[8] * z + Ei[12], ly = Ei[1] * x + Ei[5] * y + Ei[9] * z + Ei[13], lz = Ei[2] * x + Ei[6] * y + Ei[10] * z + Ei[14], ex = hx - Math.abs(lx), ey = hy - ly, ez = hz - Math.abs(lz); if (ex > 0 && ey > 0 && ez > 0 && ly > -hy) { const m = Math.min(ex, ey, ez); let nx = lx, ny = ly, nz = lz; if (m === ex) nx = lx < 0 ? -hx : hx; else if (m === ey) ny = hy; else nz = lz < 0 ? -hz : hz; p[j] = E[0] * nx + E[4] * ny + E[8] * nz + E[12]; p[j + 1] = E[1] * nx + E[5] * ny + E[9] * nz + E[13]; p[j + 2] = E[2] * nx + E[6] * ny + E[10] * nz + E[14]; } }
    update(dt) {
      const { R, K, Q, L, P, S, y, uu } = this, X = this.m.geometry.attributes.position.array, Z = this.m.geometry.attributes.dz.array, A = v3(), B = v3(), sub = 2, h = Math.min(dt, 0.034) / sub, damp = Math.exp(-2.2 * h); let any = false; P.box.updateWorldMatrix(true, false); this.E = P.box.matrixWorld.elements; this.im.copy(P.box.matrixWorld).invert(); const cam = S.cam.position;
      for (const s of L) {
        const o = s.id * Q * (K + 1); if (!s.on) { if (s.was) { s.was = 0; for (let i = o * 3; i < (o + Q * (K + 1)) * 3; i++) X[i] = -50; } continue; } any = true; s.was = 1; s.age += dt; s.a(A); if (s.b) s.b(B); const p = s.p, q = s.q, two = !!s.b, d = two ? A.distanceTo(B) : 0;
        if (two) { if (d > s.rest) s.rest += (d - s.rest) * Math.min(1, dt * 9); else if (d < s.rest * 0.75) s.rest += (Math.max(d * 1.1, 0.1) - s.rest) * Math.min(1, dt * (s.keep ? 14 : 1.6)); if (!s.keep && s.rest > s.brk) { this.snap(s); s.a(A); } } else { s.life -= dt; s.rest += (s.stub - s.rest) * Math.min(1, dt * 7); if (s.rest < 0.17) s.life -= dt * 4; if (s.life < 0) { s.r *= Math.exp(-5 * dt); if (s.r < 0.004) { s.on = false; continue; } } }
        const seg = s.rest / (R - 1), g = -7.5 * h * h;
        for (let t = 0; t < sub; t++) {
          for (let i = 1; i < R; i++) { const j = i * 3; for (let c = 0; c < 3; c++) { const x = p[j + c]; p[j + c] += (x - q[j + c]) * damp + (c === 1 ? g : 0); q[j + c] = x; } }
          for (let k = 0; k < 5; k++) { p[0] = A.x; p[1] = A.y; p[2] = A.z; if (s.b) { const e = (R - 1) * 3; p[e] = B.x; p[e + 1] = B.y; p[e + 2] = B.z; }
            for (let i = 0; i < R - 1; i++) { const a = i * 3, b = a + 3, dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5; if (l < seg * 0.6 && s.b) continue; const f = (l - seg) / l * 0.5, fa = i ? f : 0, fb = i ? f : f * 2; p[a] += dx * fa; p[a + 1] += dy * fa; p[a + 2] += dz * fa; p[b] -= dx * fb; p[b + 1] -= dy * fb; p[b + 2] -= dz * fb; } }
          /* it lies on the box, and it can touch the floor */
          for (let i = 1; i < R - (s.b ? 1 : 0); i++) { const j = i * 3; this.out(p, j, 0.03); if (p[j + 1] < 0.03) p[j + 1] = 0.03; }
        }
        if (s.b) { const e = (R - 1) * 3; p[e] = B.x; p[e + 1] = B.y; p[e + 2] = B.z; }
        /* thick where it is held, thin where it is stretched, a drop on a loose end */
        const len = Math.max(0.05, two && s.b ? Math.max(d, s.rest * 0.8) : s.rest), thin = Math.sqrt(clamp(s.rest0 / len, 0.05, 1.3)), base = s.r * thin * Math.min(1, s.age * 9) * (s.fat ?? 1), glow = clamp(1.25 - base / 0.045, 0.1, 1);
        const lip = Math.min(0.2, 0.022 / len), n0 = 3, n1 = s.b ? 3 : 1;
        for (let i = 0; i < Q; i++) {
          let u = i < n0 ? i * i * lip * 0.6 : i > Q - 1 - n1 ? 1 - (Q - 1 - i) * (Q - 1 - i) * lip * 0.6 : lerp(2.4 * lip, 1 - (s.b ? 2.4 * lip : 0.06), (i - n0 + 1) / (Q - n0 - n1 + 1)); uu[i] = u = clamp(u, 0, 1); const f = u * (R - 1), c = Math.min(R - 2, f | 0), x = f - c, a1 = c * 3, b1 = a1 + 3, a0 = c ? a1 - 3 : a1, b2 = c < R - 2 ? b1 + 3 : b1;
          for (let d1 = 0; d1 < 3; d1++) { const P0 = p[a0 + d1], P1 = p[a1 + d1], P2 = p[b1 + d1], P3 = p[b2 + d1]; y[i * 3 + d1] = P1 + 0.5 * x * (P2 - P0 + x * (2 * P0 - 5 * P1 + 4 * P2 - P3 + x * (3 * (P1 - P2) + P3 - P0))); }
        }
        for (let n = 0; n < 2; n++) { for (let i = 1; i < Q - 1; i++) this.out(y, i * 3, 0.045); if (!n) for (let i = 3; i < Q - 3; i++) for (let c = 0; c < 3; c++) y[i * 3 + c] += ((y[i * 3 - 3 + c] + y[i * 3 + 3 + c]) / 2 - y[i * 3 + c]) * 0.6; }
        for (let i = 0; i < Q; i++) {
          const j = i * 3, u = uu[i], a = Math.max(0, i - 1) * 3, b = Math.min(Q - 1, i + 1) * 3; _t.set(y[b] - y[a], y[b + 1] - y[a + 1], y[b + 2] - y[a + 2]); if (_t.lengthSq() < 1e-9) _t.set(0, 1, 0); _t.normalize(); _n.set(cam.x - y[j], cam.y - y[j + 1], cam.z - y[j + 2]).normalize(); _n.addScaledVector(_t, -_n.dot(_t)); if (_n.lengthSq() < 0.01) _n.set(0.3, 1, 0.1).addScaledVector(_t, -(_t.x * 0.3 + _t.y + _t.z * 0.1)); _n.normalize(); _b.crossVectors(_t, _n);
          const e0 = Math.exp(-u * len / 0.075), e1 = s.b ? Math.exp(-(1 - u) * len / 0.075) : 0, small = Math.min(1, len / (s.r * 9)); let r = s.b || s.age < 0.05 ? base * (0.8 + 0.2 * Math.sin(u * 15 + s.seed) + (GFX.lv ? 0 : 0.1 * Math.sin(u * 31 - s.seed * 3))) * (1 - 0.35 * Math.sin(u * PI)) + s.r * 1.3 * (e0 * (s.keep ? 0.12 : 1) + e1) * Math.min(1, s.age * 9) * (s.fat ?? 1) : small * s.r * (1.5 * Math.pow(1 - u, 1.4) + 0.3 + 0.6 * e0) + smooth((len - 0.22) / 0.2) * s.r * 0.6 * Math.exp(-Math.pow((u - 0.9) / 0.09, 2)); if (!i || i === Q - 1) r *= i || s.b ? 0.25 : 0.4; if (!s.b && i === Q - 1) r = 0.001;
          for (let k = 0; k <= K; k++) { const h2 = PI + k / K * TAU, cx = Math.cos(h2) * r, sy = Math.sin(h2) * r, v = (o + i * (K + 1) + k) * 3; X[v] = y[j] + _n.x * cx + _b.x * sy; X[v + 1] = y[j + 1] + _n.y * cx + _b.y * sy; X[v + 2] = y[j + 2] + _n.z * cx + _b.z * sy; Z[(v / 3) * 2 + 1] = glow * (1 - 0.7 * Math.max(e0, e1)); }
        }
      }
      this.m.visible = any; if (any) flush(this.m);
    }
    off() { this.m.removeFromParent(); this.m.geometry.dispose(); }
  }

  /* ---------- the stretch: sourdough is a net of gluten. Fibres run from the lump to his finger with a thin skin between them. They flow when he pulls slowly, tighten when he tugs, get thinner as they get longer,
     and each one gives way where it is stretched the most. Holes open in the skin and grow along the fibres, and the ends spring back. It is all worked out, step by step ---------- */
  class Gluten {
    constructor(S, D) {
      const C = this.C = [15, 11, 8][GFX.lv], R = this.R = [18, 14, 11][GFX.lv], K = this.K = [6, 5, 4][GFX.lv], n = this.n = C * R, tv = n * (K + 1), uv = new Float32Array((tv + n) * 2), I = [];
      for (let c = 0; c < C; c++) for (let i = 0; i < R - 1; i++) I.push(...ropeIndex(2, K, (c * R + i) * (K + 1))); this.mi = I.length; for (let c = 0; c < C - 1; c++) for (let i = 0; i < R - 1; i++) { const a = tv + c * R + i, b = a + R; I.push(a, b, a + 1, b, b + 1, a + 1); }
      for (let c = 0; c < C; c++) for (let i = 0; i < R; i++) { for (let k = 0; k <= K; k++) { const v = ((c * R + i) * (K + 1) + k) * 2; uv[v] = c * 0.13 + k / K * 0.09; uv[v + 1] = i * 0.045 + c * 0.07; } const v = (tv + c * R + i) * 2; uv[v] = c * 0.045 + 0.4; uv[v + 1] = i * 0.045; }
      Object.assign(this, { S, D, tv, on: false, p: new Float32Array(n * 3), q: new Float32Array(n * 3), w: new Float32Array(n), rest: new Float32Array(n), r0: new Float32Array(n), cut: new Int8Array(n), lat: new Uint8Array(n), at: new Float32Array(C), rf: new Float32Array(C), an: new Int32Array(C), brk: new Int16Array(C), fade: 1, acc: 0, a: v3(), h: v3(), side: v3(), N: v3() });
      this.m = mesh(tv + n, I, uv); this.full = this.m.geometry.index.array.slice(); this.m.castShadow = GFX.lv < 2; this.m.visible = false; S.scene.add(this.m);
    }
    /* he has hold of it and it is beginning to come. A: where it is held, E: where his finger is, both in the room */
    begin(A, E, cam, wide, last) {
      const { C, R, D, S, p, q, w } = this, P = D.P, dir = E.clone().sub(A).normalize(), side = this.side.crossVectors(dir, cam).normalize(), Pr = D.rest, inv = P.box.matrixWorld.clone().invert(), t = v3(), h = v3(), N3 = D.m.geometry.attributes.normal; this.on = true; this.fade = 1; this.over = 0; this.m.geometry.index.array.set(this.full); this.m.geometry.index.needsUpdate = true; this.wide = wide; this.lost = 0;
      const cl = cam.clone().transformDirection(inv), step = GFX.lv ? 1 : 1;
      for (let c = 0; c < C; c++) {
        const u = c / (C - 1) * 2 - 1, e = Math.abs(u); t.copy(A).addScaledVector(side, u * wide).addScaledVector(dir, -0.1 - 0.12 * (1 - u * u) + rnd(-0.03, 0.03)).applyMatrix4(inv); let b = D.an, bs = 1e9; for (let v = 0; v < D.n; v += step) { const f = N3 ? N3.getX(v) * cl.x + N3.getY(v) * cl.y + N3.getZ(v) * cl.z : 1, s = (Pr[v * 3] - t.x) ** 2 + (Pr[v * 3 + 1] - t.y) ** 2 + (Pr[v * 3 + 2] - t.z) ** 2 + (f < 0 ? 0.3 : 0); if (s < bs) { bs = s; b = v; } } this.an[c] = b;
        this.at[c] = c === C >> 1 ? 0.995 : clamp(rnd(0.34, 0.9) + 0.28 * (1 - e) - (e > 0.8 ? 0.02 : 0), 0.32, 0.99); this.rf[c] = e > 0.85 ? rnd(0.062, 0.08) : rnd(0.026, 0.052) * (last ? 1.25 : 1); this.brk[c] = -1; D.at(b, h); P.box.localToWorld(h); const x = v3().copy(E).addScaledVector(side, u * wide * 0.2), len = h.distanceTo(x);
        for (let i = 0; i < R; i++) { const j = c * R + i, k = i / (R - 1); for (let d = 0; d < 3; d++) p[j * 3 + d] = q[j * 3 + d] = lerp(h.getComponent(d), x.getComponent(d), k); w[j] = i && i < R - 1 ? 1 : 0; this.rest[j] = this.r0[j] = Math.max(0.012, len / (R - 1)); this.cut[j] = 0; this.lat[j] = 1; }
      }
    }
    hideSeg(c, i) { const g = this.m.geometry, n = this.K * 6, o = (c * (this.R - 1) + i) * n; g.index.array.fill(0, o, o + n); for (const d of [c - 1, c]) if (d >= 0 && d < this.C - 1) this.hideSkin(d, i); g.index.needsUpdate = true; }
    hideSkin(c, i) { if (c < 0 || c >= this.C - 1 || i < 0 || i >= this.R - 1) return; const o = this.mi + (c * (this.R - 1) + i) * 6; this.m.geometry.index.array.fill(0, o, o + 6); this.m.geometry.index.needsUpdate = true; }
    /* fibre c gives way where it is stretched the most */
    snap(c, quiet) { if (this.brk[c] >= 0) return; const { R, p } = this; let b = R >> 1, bs = 0; for (let i = 2; i < R - 3; i++) { const j = (c * R + i) * 3, l = Math.hypot(p[j + 3] - p[j], p[j + 4] - p[j + 1], p[j + 5] - p[j + 2]) * rnd(0.8, 1.2); if (l > bs) { bs = l; b = i; } } this.brk[c] = b; this.cut[c * R + b] = 1; this.lost++; this.hideSeg(c, b); for (let i = b - 1; i <= b + 1; i++) { this.lat[c * R + i] = 0; if (c) this.lat[(c - 1) * R + i] = 0; this.hideSkin(c, i); this.hideSkin(c - 1, i); }
      const j = (c * R + b) * 3; for (const [o, s] of [[j, -1], [j + 3, 1]]) for (let d = 0; d < 3; d++) this.q[o + d] = p[o + d] - (p[j + 3 + d] - p[j + d]) * s * 0.12; if (!quiet && this.pop) this.pop(v3().fromArray(p, j)); }
    all() { for (let c = 0; c < this.C; c++) this.snap(c, true); this.over = 0.001; }
    end() { if (this.on && !this.over) this.all(); }
    /* E: his finger. k: how far along he is, 0 to 1. R0: how big the lump at his finger is */
    update(dt, E, k, R0) {
      if (!this.on) return; const { C, R, K, D, S, p, q, w, rest, r0, lat, brk, a, h, side } = this, P = D.P, STEP = 1 / 120, its = [7, 5, 4][GFX.lv]; if (this.over) { this.over += dt; if (this.over > 2.2) this.fade = Math.max(0, this.fade - dt * 2.2); if (!this.fade) { this.on = false; this.m.visible = false; return; } }
      if (!this.over) for (let c = 0; c < C; c++) if (brk[c] < 0 && k > this.at[c]) this.snap(c);
      /* holes: they start in the middle, where the skin is thinnest, and run along the fibres */
      if (!this.over && k > 0.1) for (let c = 0; c < C - 1; c++) for (let i = 2; i < R - 2; i++) { const j = c * R + i; if (!lat[j]) continue; const thin = rest[j] / r0[j], near = (lat[j - 1] ? 0 : 1) + (lat[j + 1] ? 0 : 1); if (thin > 1.9 && Math.random() < dt * (0.1 + 3.4 * near) * smooth((thin - 1.9) / 3) * (0.35 + k) * Math.sin(i / (R - 1) * PI)) { lat[j] = 0; this.hideSkin(c, i); this.hideSkin(c, i - 1); } }
      /* the ends: one in the dough, one on his finger */
      P.box.updateWorldMatrix(true, false); const el = P.box.matrixWorld.elements; for (let c = 0; c < C; c++) { const j0 = c * R, u = c / (C - 1) * 2 - 1; D.at(this.an[c], a); const N3 = D.m.geometry.attributes.normal, v = this.an[c]; a.x -= N3.getX(v) * 0.1; a.y -= N3.getY(v) * 0.1; a.z -= N3.getZ(v) * 0.1; P.box.localToWorld(a); a.toArray(p, j0 * 3); a.toArray(q, j0 * 3); if (E) { h.copy(E).addScaledVector(side, u * R0 * 0.5); h.toArray(p, (j0 + R - 1) * 3); h.toArray(q, (j0 + R - 1) * 3); } }
      const im = this.im || (this.im = new T.Matrix4()); im.copy(P.box.matrixWorld).invert(); const box = { E: el, im, P }; this.acc = Math.min(0.034, this.acc + dt); const nk = 0.075;
      while (this.acc >= STEP) {
        this.acc -= STEP; const g = -5 * STEP * STEP; for (let j = 0; j < this.n; j++) { if (!w[j]) continue; const o = j * 3; for (let d = 0; d < 3; d++) { const x = p[o + d]; let v = (x - q[o + d]) * 0.965; v = v > 0.07 ? 0.07 : v < -0.07 ? -0.07 : v; p[o + d] = x + v + (d === 1 ? g : 0); q[o + d] = x; } }
        for (let n = 0; n < its; n++) {
          for (let c = 0; c < C; c++) for (let e = 0; e < R - 1; e++) { const i = n % 2 ? e : R - 2 - e, j = c * R + i; if (brk[c] === i) continue; const A = j * 3, B = A + 3, x = p[B] - p[A], y = p[B + 1] - p[A + 1], z = p[B + 2] - p[A + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, ws = w[j] + w[j + 1]; if (!ws || l < rest[j] * 0.9) continue; const f = (l - rest[j]) / l / ws * 0.9, fa = f * w[j], fb = f * w[j + 1]; p[A] += x * fa; p[A + 1] += y * fa; p[A + 2] += z * fa; p[B] -= x * fb; p[B + 1] -= y * fb; p[B + 2] -= z * fb; }
          /* the skin pulls the fibres together, so it gets a waist. Where it has torn, they move apart */
          for (let c = 0; c < C - 1; c++) for (let i = 1; i < R - 1; i++) { const j = c * R + i, A = j * 3, B = A + R * 3, x = p[B] - p[A], y = p[B + 1] - p[A + 1], z = p[B + 2] - p[A + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, sp = this.wide * 2 / (C - 1), wd = lerp(1, 0.24, i / (R - 1)) * sp, th = Math.sqrt(r0[j] / rest[j]), tg = lat[j] ? wd * (0.3 + 0.7 * th) : wd * 1.35; if (lat[j] ? l < tg * 0.8 : l > tg) continue; const f = (l - tg) / l * (lat[j] ? 0.16 : 0.05); p[A] += x * f * w[j]; p[A + 1] += y * f * w[j]; p[A + 2] += z * f * w[j]; p[B] -= x * f * w[j + R]; p[B + 1] -= y * f * w[j + R]; p[B + 2] -= z * f * w[j + R]; }
        }
        for (let j = 0; j < this.n; j++) if (w[j]) { Strings.prototype.out.call(box, p, j * 3, 0.03); if (p[j * 3 + 1] < 0.03) p[j * 3 + 1] = 0.03; }
      }
      /* it flows: a fibre that is pulled gets longer for good, and thinner. One that hangs loose draws back */
      for (let c = 0; c < C; c++) { const b = brk[c]; let sum = 0; for (let i = 0; i < R - 1; i++) { const j = c * R + i, A = j * 3; if (i === b) continue; const l = Math.hypot(p[A + 3] - p[A], p[A + 4] - p[A + 1], p[A + 5] - p[A + 2]); if (b >= 0) rest[j] += (Math.max(r0[j] * 0.7, rest[j] * (i < b ? 0.25 + 0.05 * (c % 4) : 0.12)) - rest[j]) * Math.min(1, dt * (i < b ? 2.2 : 7)); else if (l > rest[j]) rest[j] += (l - rest[j]) * Math.min(1, dt * 14); else rest[j] += (Math.max(l, r0[j]) - rest[j]) * Math.min(1, dt * 3); } }
      const X = this.m.geometry.attributes.position.array, Z = this.m.geometry.attributes.dz.array, cam = S.cam.position, fd = this.fade;
      for (let c = 0; c < C; c++) { const b = brk[c]; for (let i = 0; i < R; i++) {
        const j = c * R + i, o = j * 3, hand = b >= 0 && i > b, a0 = (i > 0 && i - 1 !== b ? j - 1 : j) * 3, a1 = (i < R - 1 && i !== b ? j + 1 : j) * 3; _t.set(p[a1] - p[a0], p[a1 + 1] - p[a0 + 1], p[a1 + 2] - p[a0 + 2]); if (_t.lengthSq() < 1e-10) _t.set(0, 1, 0); _t.normalize(); _n.set(cam.x - p[o], cam.y - p[o + 1], cam.z - p[o + 2]).normalize(); _n.addScaledVector(_t, -_n.dot(_t)); if (_n.lengthSq() < 0.01) _n.set(0.3, 1, 0.1).addScaledVector(_t, -(_t.x * 0.3 + _t.y + _t.z * 0.1)); _n.normalize(); _b.crossVectors(_t, _n);
        const st = rest[Math.min(j, c * R + R - 2)] / r0[Math.min(j, c * R + R - 2)], th = clamp(Math.sqrt(1.6 / st), 0.2, 1), u = i / (R - 1), root = Math.exp(-i / 1.5), tip = b < 0 ? 1 : i <= b ? smooth((b - i + 0.55) / 2.2) : smooth((i - b - 0.45) / 2.2), drop = b >= 0 && i === b - 1 ? 1.5 : 1; let r = this.rf[c] * (th * (0.95 + 0.1 * Math.sin(i * 0.9 + c * 2.1)) + 1.1 * root + 0.4 * smooth((u - 0.7) / 0.2) * smooth((1 - u) / 0.12)) * tip * drop * fd * (hand && this.over ? Math.max(0, 1 - this.over * 2.4) : 1); r = Math.min(r, rest[Math.min(j, c * R + R - 2)] * 1.5 + 0.005); if (!i || i === R - 1) r = 0; r = Math.max(r, 0.0005);
        for (let k = 0; k <= K; k++) { const an = PI + k / K * TAU, cx = Math.cos(an) * r, sy = Math.sin(an) * r, v = (j * (K + 1) + k) * 3; X[v] = p[o] + _n.x * cx + _b.x * sy; X[v + 1] = p[o + 1] + _n.y * cx + _b.y * sy; X[v + 2] = p[o + 2] + _n.z * cx + _b.z * sy; Z[v / 3 * 2 + 1] = clamp(1.05 - r / 0.05, 0.05, 0.9) * (1 - root); }
        const v = (this.tv + j) * 3; X[v] = p[o]; X[v + 1] = p[o + 1]; X[v + 2] = p[o + 2]; Z[v / 3 * 2 + 1] = clamp((st - 1) * 0.16, 0.05, 0.85) * (1 - root * 0.8);
      } }
      this.m.visible = true; flush(this.m);
    }
    off() { this.m.removeFromParent(); this.m.geometry.dispose(); }
  }

  /* ---------- the bowl, held up over her head ---------- */
  function bowl(S) {
    const g = new T.Group(), skin = std({ side: T.DoubleSide, roughness: 0.6, map: pix(24, 8, (c) => { px1(c, '#e9e3d2', 0, 0, 24, 8); px1(c, '#3f63a8', 0, 1, 24, 2); px1(c, '#c9c0a8', 0, 6, 24, 2); for (let i = 0; i < 24; i += 4) px1(c, '#e9e3d2', i, 2, 2, 1); }) }), b = new T.Mesh(new T.CylinderGeometry(10, 5.6, 7.4, 10, 1, true), skin), f = cyl(5.6, 5.6, 0.5, '#c9c0a8', 10); f.position.y = -3.5; b.castShadow = true; const rim = new T.Mesh(new T.TorusGeometry(10, 0.65, 4, 10), std({ color: '#fbf6e6' })); rim.rotation.x = PI / 2; rim.position.y = 3.7; g.add(b, f, rim); const d = lump(9.2, 6.6, 0, 3.1); d.userData.shape(0.8); d.position.y = 3.4; g.add(d); g.userData.dough = d; g.position.y = 28.2;
    const arms = new T.Group(); for (const s of [-1, 1]) { const a = box(2.2, 13, 2.2, '#5b46a8'), h = box(2, 2.4, 2.2, '#c98d63'); a.position.set(s * 7.4, 15.4, 0.3); h.position.set(s * 7.4, 22.6, 0.3); arms.add(a, h); } const all = new T.Group(); all.add(arms, g); all.userData.bowl = g; return all;
  }

  /* ---------- squelches ---------- */
  const G = 1.6; /* how loud the dough is */
  const NOISES = {
    grab() { SND.burst(0.12, 420, G * (0.5), 'lowpass'); SND.tone(150, 0.12, G * (0.22), 'sine', 0, 95); },
    creak(k) { SND.tone(85 + k * k * 250 + rnd(12), 0.085, G * (0.05 + 0.09 * k), 'sawtooth', 0, 96 + k * k * 300); SND.burst(0.07, 380 + k * 700, G * (0.1 + 0.12 * k), 'bandpass'); },
    gulp(k) { SND.tone(210 + k * 60, 0.22, G * (0.4), 'sine', 0, 70); SND.burst(0.12, 300, G * (0.45), 'lowpass'); SND.tone(90, 0.16, G * (0.2), 'triangle', 0.05, 160); },
    tick() { SND.tone(rnd(700, 1300), 0.07, G * (0.13), 'triangle', 0, rnd(180, 320)); SND.burst(0.025, 2100, G * (0.22)); },
    boing() { SND.tone(190, 0.5, G * (0.42), 'triangle', 0, 420); SND.tone(420, 0.42, G * (0.3), 'triangle', 0.1, 150); SND.burst(0.16, 480, G * (0.6), 'lowpass', 0.05); },
    twang() { SND.tone(620, 0.16, G * (0.18), 'triangle', 0, 240); SND.burst(0.04, 1500, G * (0.2)); },
    snap() { SND.tone(980, 0.09, G * (0.45), 'triangle', 0, 170); SND.tone(150, 0.34, G * (0.5), 'triangle', 0.045, 330); SND.tone(320, 0.3, G * (0.3), 'triangle', 0.12, 130); SND.burst(0.05, 2300, G * (0.7)); SND.burst(0.16, 500, G * (0.5), 'lowpass', 0.03); },
    splat(k = 1) { SND.tone(120, 0.24, G * (0.7 * k), 'sine', 0, 42); SND.burst(0.2, 620, G * (0.9 * k), 'lowpass'); SND.burst(0.09, 1700, G * (0.35 * k), 'bandpass', 0.03); SND.burst(0.14, 340, G * (0.5 * k), 'lowpass', 0.12); },
    step(k) { SND.thud(0.16 + 0.5 * k); }
  };

  CONCEPTS.push(Object.assign(Object.create(ONE), {
    id: 'one', v: 1, attack: 'nuts', moves: MOMMY.moves, at: MOMMY.at, moves2: ['dadtape', 'peek', 'catnap', 'dark'], at2: [0.36, 0.4, 0.46, 0.4],
    build(S) { ONE.build.call(this, S); const m = doughMat(); S.r.initTexture(m.normalMap); S.r.initTexture(m.userData.aux); const w = lump(0.1, 0.1, 0, 1); w.position.y = -9; w.frustumCulled = true; S.add(w, 0, -9, 0); S.r.compile(S.scene, S.cam); S.scene.remove(w); w.geometry.dispose(); },
    /* the very last paper is off, Mom says he wins... and then the dough comes */
    onUnwrapped(S) { if (S.phase === 'rip' && !S.busy && !S.wave && S.li === this.list.length - 1 && !S.sour) { S.sour = 1; this.unchase(S, true); this.dough(S); return true; } return ONE.onUnwrapped.call(this, S); },
    /* getting ready: one of everything, so nothing has to be prepared when Mom comes back with the bowl */
    warm(S) { const D = this.wD = new Dough(S, S.P); D.spread = D.sag = 1; D.an = 0; D.shape(0.01); const F = this.wF = flour(S); F.puff(V3(0, 1, 0), 0.5, 0.5, 6, 0.01); S.step(0.02); S.add(bowl(S), 0, 1, -2); const X = this.wX = new Strings(S, S.P); for (let i = 0; i < 8; i++) X.add((o) => o.set(-1, 1.5, 1.5), (o) => o.set(1, 1.5, 1.5), 0.03, 9); X.update(0.016); },
    warmStep(S) { this.wD.pull.set(0.1, 0.1, 0.4); this.wD.shape(0.016); this.wX.update(0.016); const W = this.wW = this.wW || new Gluten(S, this.wD); if (!W.on) W.begin(V3(0, 1.6, 1.1), V3(0.4, 1.6, 1.6), V3(0, 0, 1), 0.4); W.update(0.016, V3(0.4, 1.6, 1.6), 0.2, 0.2); W.m.visible = true; },
    warmKeep() { this.wF.m.removeFromParent(); this.keptFlour = this.wF.m.material; },
    dough(S) {
      const me = this, P = S.P, m = S.mom, u = m.userData, nar = S.w < S.h, second = S.doughs = (S.doughs || 0) + 1, dad = S.folk.DAD; let D = null, F = null, over = false; const live = [], at = (s, f) => S.after(s, () => { if (!over) f(); });
      S.busy = true; S.phase = 'wait'; S.g = null; S.ptr = null; S.wave = null; S.lock = false; S.hint(''); S.ui.meter(null); S.yawV = 0; S.yawTo = S.near(0.26); S.pitchTo = 0.27; this.stop(S); S.catchMe = null; if (S.doughHat) { S.doughHat.removeFromParent(); S.doughHat = null; }
      const B = bowl(S); B.visible = false; u.body.add(B);
      const side = m.visible && m.position.x > 0 && Math.abs(m.position.x) < 3 ? 1 : -1;
      /* ----- she gives up. She really does ----- */
      const giveUp = () => {
        if (!m.visible || Math.abs(m.position.x) > 3.4) { m.visible = true; m.position.set(side * (nar ? 3 : 5), 0, 1.9); m.rotation.set(0, 0, 0); } S.carry(null); SND.hush(true); const x = side * (nar ? 0.62 : 1.5), d = Math.hypot(x - m.position.x, 1.95 - m.position.z);
        me.walk(S, x, 1.95, Math.max(3.4, d / 1.1), () => { const w = (S.hushT || 0) - S.t, late = w > 0.12 && w < 1.7 ? w + 0.1 : 0; S.say(...SAY.win); at(late + 0.9, () => sigh(m)); at(late + 3.15, () => {
          S.hint('...Did Mom just GIVE UP?'); const out = [[side * (nar ? 1.75 : 2.3), 0.5], [side * (nar ? 2.75 : 3.1), -1.75], [side * (nar ? 3.7 : 7.4), -1.95]], go = () => { const p = out.shift(); if (!p) { m.visible = false; return; } me.walk(S, p[0], p[1], nar ? 1.35 : 2.5, go, 9, true); };
          /* she turns her back on us first, and stands there a moment. Then she goes */
          let e = 0; const tn = S.tick((dt) => { e += dt; me.face(m, side * PI * 0.97, dt, 7); if (over || e > 0.95) { S.untick(tn); if (!over) go(); } });
          at(2.2, () => { S.crew.forEach((c, i) => S.after(i * 0.16, () => sigh(c))); });
          at(3.3, () => { S.hint('...'); }); at(3.6, () => { S.say(...SAY.smell); }); at(5.5, comeBack); }); });
      };
      const sigh = (c) => { const s = c.scale.y; SND.burst(0.4, 700, 0.07); S.anim(0.9, (k) => { c.scale.y = s * (1 + 0.035 * Math.sin(k * PI * 2) - 0.045 * Math.sin(k * PI)); }, () => { c.scale.y = s; }); };
      /* ----- footsteps. Fast ones ----- */
      const comeBack = () => {
        for (let i = 0; i < 9; i++) at(i * 0.1, () => { NOISES.step(i / 9); if (!calm) S.shake = Math.max(S.shake, 0.02 + i * 0.007); }); S.hint(second > 1 ? 'She has MORE of it?!' : 'She is coming BACK! What is in that BOWL?!'); SND.hush(false); SND.music('deck', 118, 'bell');
        at(0.45, () => { u.y = 0; m.visible = true; m.position.set(side * (nar ? 3.3 : 6.2), 0, -1.6); m.rotation.set(0, 0, 0); S.carry(null); B.visible = true; S.say(...(second > 1 ? SAY.again : SAY.dump)); me.walk(S, side * 0.12, -1.6, nar ? 4.4 : 7, dump, 26); S.crew.forEach((c, i) => S.after(0.25 + i * 0.07, () => hop(S, c, 0.35, 0.35))); S.yawTo = S.near(0.26); S.pitchTo = 0.3; });
        const w = S.tick(() => { if (over || !B.visible) return S.untick(w); if (u.walk) B.userData.bowl.rotation.z = Math.sin(S.t * 26) * 0.07; });
      };
      /* ----- up she goes, over goes the bowl ----- */
      const dump = () => {
        const b = B.userData.bowl; D = new Dough(S, P); S.doughy = D; D.an = 0; D.m.visible = D.sk.visible = false; F = flour(S); const fall = ropeMesh(26, 13, 0.2); fall.visible = false; S.scene.add(fall); live.push(fall); SND.whistle(false); const y1 = P.H + 0.1; let hit = 0;
        S.anim(0.95, (k) => {
          const up = Math.sin(Math.min(1, k * 1.02) * PI) * 0.95; m.position.y = up; m.position.z = -1.6 + 0.12 * Math.sin(k * PI); const tip = smooth((k - 0.22) / 0.22) - smooth((k - 0.84) / 0.16) * 0.15; b.rotation.x = tip * 2.25; b.position.z = tip * 9; b.position.y = 28.2 - tip * 2; m.rotation.x = 0.22 * Math.sin(k * PI);
          const f = (k - 0.3) / 0.3; if (f > 0 && !hit) { b.userData.dough.visible = false; fall.visible = true; m.updateWorldMatrix(true, true); const from = b.localToWorld(V3(0, 4, 0)), e = Math.min(1, f), tail = from.clone().lerp(V3(0, y1 + 0.5, 0), smooth((e - 0.45) / 0.55)), tipP = from.clone().lerp(V3(0, y1 + 0.1, 0), e * e * 0.92 + 0.08); tipP.z = lerp(from.z, 0, smooth(e)); const c = tail.clone().lerp(tipP, 0.5); c.z += 0.12; rope(fall, 0, 26, 13, tail, c, tipP, camDir(S), tipped(0.5), (q, s) => Math.min(1, q * 9) * (0.3 + 0.12 * Math.sin(q * 7 + 1)) * (1 - 0.3 * q) + 0.92 * bead(s, 0.52), 0, 1); flush(fall); if (f >= 1) { hit = 1; fall.visible = false; land(); } }
        }, () => { m.position.y = 0; m.rotation.x = 0; b.rotation.x = 2.1; SND.thud(0.8); toss(b); });
      };
      const land = () => {
        D.m.visible = D.sk.visible = true; NOISES.splat(1.5); SND.boom(); SND.buzz([90, 30, 60]); if (!calm) S.shake = 0.42; P.bump(5); D.jv.y -= 9; D.wave(0, 0.16); S.kick(0, 0, 3.4); const c = P.root.position.clone().setY(P.H + 0.25); F.puff(c, 1.35, 0.95, 22, 0.8); at(0.05, () => F.puff(c.clone().setY(P.H + 0.05), 1.1, 1.3, 14, 0.6)); [...S.crew, S.cat].forEach((q, i) => S.after(i * 0.05, () => hop(S, q, 0.55, 0.42)));
        S.anim(0.6, (k) => { D.spread = 1 - Math.pow(1 - k, 2.6) * Math.cos(k * 5.5); }, () => { D.spread = 1; }); S.anim(3.6, (k) => { D.sag = 0.22 * smooth(k * 9) + 0.78 * (1 - Math.pow(1 - k, 2)); }); const tk = S.tick((dt) => { if (over || S.P !== P) return S.untick(tk); if (D.m.visible) D.shape(dt); }); D.shape(0.001); at(0.75, play);
      };
      /* the bowl goes over her shoulder, and she runs round to the front with her camera */
      const toss = (b) => {
        at(0.3, () => { b.updateWorldMatrix(true, true); S.scene.attach(b); live.push(b); B.visible = false; const p = b.position.clone(), r = b.rotation.clone(); S.anim(0.8, (k) => { b.position.set(p.x + side * k * 2.2, p.y + 2.4 * k - 5.4 * k * k, p.z - k * 1.1); b.rotation.set(r.x - k * 7, r.y, r.z + k * 4); }, () => { b.visible = false; SND.tone(1240, 0.5, 0.16, 'triangle', 0, 1180); SND.tone(1870, 0.35, 0.08, 'triangle', 0.02); SND.burst(0.06, 2600, 0.35); }); });
        at(0.5, () => { S.carry('cam'); me.walk(S, side * (nar ? 2.1 : 2.4), -1, 4.6, () => { me.walk(S, ...post(), 4.4, () => { m.rotation.y = -side * 0.5; }); }); });
      };
      const post = () => [side * (nar ? 1.34 : 2.36), nar ? 0.95 : -0.1];
      /* ----- now it is his turn: grab it, stretch it, SNAP ----- */
      const play = () => {
        let N0 = second > 1 ? 1 : 0, alive = 0; const NP = PULLS.length, cam = v3(), A = v3(), Aw = v3(), E = v3(), Ev = v3(), tg = v3(), fin = v3(), C = v3(), Cv = v3(), pl = new T.Plane(), tmp = v3(), tm2 = v3(), inv = new T.Matrix4(), [a, b] = D.dims, X = D.X = new Strings(S, P), Wb = D.W = new Gluten(S, D), dabs = [], root = v3(), cl = v3(), el = v3();
        const mt = v3(), T0 = S.t; let n = N0, h = null, k = 0, ez = 0, ext = 0, was = 0, need = 1, tries = 0, spent = 0, idle = 0, cr = 0, told = -1, re = 0, ready = 0, quiet = 0, yk = 1.6, ya = 0, loose = 0, slipped = false, cg = null, spr = 0, tugs = 0, help = 0, peak = 0, got = 0, slack = 0, held = 0, turns = 0;
        S.phase = 'gate'; S.ui.meter('pull', 0, 1); S.hint('DOUGH! Dig in, and PULL it off!'); const hint = (s) => S.hint(s), world = (v, o) => o.copy(v).applyMatrix4(P.box.matrixWorld);
        Wb.pop = (at) => X.pop(at); X.pop = (at, s) => { NOISES.tick(); SND.buzz(7, 0.04); S.dust(at, ['#fff6e0', '#f1dcae']); D.jv.addScaledVector(cam, -0.35); if (h && h.held) { Ev.addScaledVector(cam, 0.9); P.bump(0.35); } };
        /* the side that is coming bare: which way it faces */
        const bareAt = (seg, j, dir) => { const q = D.dir[seg]; let hh = q.h; if (j < 5 && dir) { const d = dir.clone().applyQuaternion(P.box.getWorldQuaternion(new T.Quaternion()).invert()); hh = (Math.atan2(d.z, d.x) + TAU) % TAU; } const free = (z) => { let f = 9; for (const c of D.cuts) if (c.n !== n) { let e = Math.abs(z - c.h); f = Math.min(f, Math.min(e, TAU - e)); } return f; }; if (free(hh) < 1.1) { let bz = 0, bf = -1; for (let i = 0; i < 24; i++) { const z = i / 24 * TAU, f = Math.min(free(z), 1.7) - 0.15 * Math.abs(Math.atan2(Math.sin(z - hh), Math.cos(z - hh))); if (f > bf) { bf = f; bz = z; } } hh = bz; } return hh; };
        const start = (ray, reach = 0.8) => {
          if (n >= NP || cg || alive) return; const p = D.near(ray), far = D.far;
          /* he let go of it a moment ago: he can just take hold of it again */
          if (h) { if (h.st !== 'pull' || h.held) return; aim(ray); const o = tm2; o.copy(E); if (ray.distanceToPoint(E) < 0.75 || (far < reach && ray.distanceToPoint(Aw) < 1)) { h.held = true; held = 0; peak = got = slack = 0; told = 0; idle = 0; NOISES.grab(); SND.buzz(14); D.st.visible = true; quiet = 0; return; } if (far > reach) return; X.all(true); if (h.cut) D.cuts = D.cuts.filter((c) => c !== h.cut); if (h.fs) h.fs.on = false; h = null; ez = k * 0.8; }
          if (far > reach) return reach > 0.5 && hint('Grab the DOUGH and pull!'); D.an = p; D.at(p, A); Aw.copy(P.box.localToWorld(A.clone())); cam.copy(S.cam.position).sub(Aw).normalize(); pl.setFromNormalAndCoplanarPoint(S.cam.getWorldDirection(v3()).negate(), Aw.clone().addScaledVector(cam, 0.3)); aim(ray);
          reach1();
          h = { held: true, seg: D.seg(p), j: p ? (p - 1) / M | 0 : -1, st: 'pull', x: 0, dig: 0, cut: null, fs: null }; k = ez * 0.6; held = 0; peak = got = slack = 0; E.copy(Aw).addScaledVector(cam, 0.05); Ev.set(0, 0, 0); C.copy(E); Cv.set(0, 0, 0); told = 0; idle = 0; yk = rnd(1.1, 1.6); was = 0; spr = 0; Wb.end(); NOISES.grab(); SND.buzz(14); D.st.visible = true;
          h.fs = X.add((o) => o.copy(fin), (o) => o.copy(E), 0.05, 99, { keep: true, must: true }); if (n < NP - 1) { h.cut = { h: bareAt(h.seg, h.j, null), k: 0, w: 0.5, n }; D.cuts.push(h.cut); }
        };
        /* how far he has to pull it: most of the way to the edge of this screen, the way he is pulling. So it works on every screen and in every direction */
        const reach1 = () => { const [sx, sy] = S.screen(Aw), [s1] = S.screen(tm2.copy(Aw).add(V3(1, 0, 0).applyQuaternion(S.cam.quaternion))), px = Math.abs(s1 - sx) || 100, [gx, gy] = S.screen(tg); let dx = gx - sx, dy = gy - sy, l = Math.hypot(dx, dy); if (l < 12) { dx = 1; dy = 0; l = 1; } dx /= l; dy /= l; const e = Math.min(dx > 0 ? (S.w - sx) / dx : dx < 0 ? -sx / dx : 1e9, dy > 0 ? Math.min(S.h - 24 - sy, (Aw.y - 0.28) * px) / dy : dy < 0 ? Math.min(sy - 70, (4.4 - Aw.y) * px) / -dy : 1e9); const to = clamp(e / px * 0.74, 0.5, 1.45); need += (to - need) * (h ? 0.12 : 1); };
        const aim = (ray) => { const q = ray.intersectPlane(pl, tmp); if (q) { tg.copy(q); tg.y = clamp(tg.y, 0.28, 4.4); } };
        /* one more sticky string, from somewhere on the dough or the bare paper to the piece he is pulling */
        let side = 1; const sprout = () => {
          const sd = (side = -side), g = (h.seg + Math.round(sd * rnd(0.05, 0.2) * M) + M) % M, r = clamp(h.j + Math.round(rnd(-0.2, 0.22) * J), 2, J - 2), p = 1 + r * M + g, bare = Math.random() < (n === NP - 1 ? 0.6 : 0.35), u = rnd(0.5, 0.97), of = V3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(0.07), o6 = [0, 0, 0, 0, 0, 0], rr = n === NP - 1 ? D.dir[g].e * rnd(0.5, 1.02) : D.dir[g].e + rnd(0.05, 0.5);
          const from = bare ? (o) => { D.path(g, rr, o6); return P.box.localToWorld(o.set(o6[0] - o6[3] * 0.012, o6[1] - o6[4] * 0.012, o6[2] - o6[5] * 0.012)); } : (o) => { D.at(p, o); const N3 = D.m.geometry.attributes.normal; if (N3) { o.x -= N3.getX(p) * 0.06; o.y -= N3.getY(p) * 0.06; o.z -= N3.getZ(p) * 0.06; } return P.box.localToWorld(o); }, hh = h;
          const s = X.add(from, (o) => { if (hh.st !== 'pull') return o.copy(E); along(D.st, u, o) || o.copy(el); return P.box.localToWorld(o.add(of)); }, rnd(0.02, 0.052), 9); if (s) { s.su = u; s.at = Math.min(0.97, k + rnd(0.16, 0.55)); s.brk = rnd(0.95, 1.7) * need; }
        };
        const letGo = (why) => { if (!h || !h.held) return; h.held = false; loose = 0; tries += k > 0.04 || peak > 0.12 ? 1 : 0; ya = 0; NOISES.gulp(k); if (k > 0.12) hint(why || 'It creeps BACK! Grab it again!'); quiet = S.t + 1.2; told = 0; };
        const g = S.g = {
          hint: '', down(ray) { if (cg) { cg.to(ray); return true; } start(ray); return true; }, up() { if (cg) return cg.fling(); if (h && h.st === 'pull' && h.held) { if (k > 0.93) return snap(); letGo(); } },
          move(ray, dx, dy) { if (cg) return cg.to(ray, Math.hypot(dx, dy) / Math.min(S.w, S.h)); if (!h) { if (re > 0.12) start(ray, 0.24); return; } if (h.st !== 'pull') return; if (!h.held) { if (loose > 0.35) { const d = ray.distanceToPoint(E); if (d < 0.45) start(ray); } return; } aim(ray); idle = 0; },
          update(dt, t) {
            ready -= dt; X.update(dt); if (cg) { idle = 0; cg.update(dt); Wb.update(dt, cg ? cg.p : null, 1, 0.2); return; } re = !h && S.ptr ? re + dt : 0; if (!h) { idle += dt; rise(dt); if (D.st.visible) D.st.visible = false; Wb.end(); Wb.update(dt, null, 1, 0.2); return; } D.puff = Math.max(0, D.puff - dt * 1.6); P.box.updateWorldMatrix(true, false); inv.copy(P.box.matrixWorld).invert(); Aw.copy(P.box.localToWorld(tm2.fromArray(D.rest, D.an * 3)));
            const L = PULLS[n - (h.st === 'back' ? 1 : 0)] || PULLS[NP - 1], last = h.st === 'pull' && n === NP - 1, R = last ? 0.46 : 0.36 - 0.014 * n;
            if (h.st === 'pull') {
              if (h.held) reach1(); tmp.copy(tg).sub(Aw); ext = clamp(tmp.length() / need, 0, 1.35);
              if (h.held) {
                held += dt; spent += dt; h.dig = Math.min(1, h.dig + dt * 4.5); fin.copy(tg);
                /* work: every bit he pulls it farther counts, and leaning on it counts too. If it takes him very long, the dough gets tired first */
                const easy = (1 + Math.max(0, spent - (last ? 9 : 5)) * 0.14 + tries * 0.08) * (1 + Math.max(0, S.t - T0 - 48) / 24) * (1 + clamp((T0 - 300) / 200, 0, 0.8)), plus = clamp(tries - 2, 0, 9) * 0.085, /* short tugs add up too: after a few of them it is half loose already */ gain = Math.max(0, ext - was); was += (ext - was) * (ext > was ? 1 : Math.min(1, dt * 14)); const w = (Math.max(0, ext + plus - 0.38) * 0.62 * dt * (ya > 0 ? 0.15 : 1) + (ext + plus > 0.3 ? gain * (0.2 + plus * 0.35) : 0)) * easy / L.tough / (1 + Math.pow(got / (last ? 0.15 : 0.24), 2)); got += w; peak = Math.max(peak, ext); if (ext < peak - 0.2) { peak = ext; got *= 0.15; } if (got > (last ? 0.2 : 0.3) && ext > 0.55) { slack += dt; if (slack > 0.7 && t > quiet && easy < 1.6) { hint('It is holding ON! Ease off, then TUG!'); quiet = t + 1.6; told = -1; slack = -1.5; } } k = Math.min(k + w, (0.18 + (ext + plus * 1.3) * 1.15) * (1 + (easy - 1) * 0.25)); tugs += gain;
                /* it pulls BACK: a gulp, and it takes some of it again */
                yk -= dt * (ext > 0.5 ? 1 : 0.2); if (yk < 0 && k > 0.2 && k < 0.9) { ya = 1; yk = rnd(1.2, 2) * (last ? 0.85 : 1); turns++; NOISES.gulp(k); SND.buzz([18, 20, 18]); D.wave(D.an, 0.07); D.jv.addScaledVector(cam, 2.4); P.bump(last ? 2.2 : 1.1); if (t > quiet && turns % 2) { hint(last ? 'It pulls BACK! Hang on!' : 'It is pulling BACK! Do not let go!'); quiet = t + 1.3; told = -1; } }
                ya = Math.max(0, ya - dt / 0.42); if (ya > 0) k = Math.max(0.05, k - dt * (last ? 0.16 : 0.1));
                /* the big one gets away from him once */
                if (last && !slipped && k > 0.6) { slipped = true; k = 0.32; NOISES.boing(); SND.buzz([40, 30, 40]); X.all(); if (!calm) S.shake = 0.2; P.bump(4); D.jv.addScaledVector(cam, -6); S.crew.forEach((q, i) => S.after(i * 0.05, () => hop(S, q, 0.35, 0.3))); if (h.fs) h.fs.on = false; letGo('It got AWAY! Grab it and pull HARDER!'); quiet = t + 2.2; Ev.copy(Aw).sub(E).multiplyScalar(9); if (S.auto && S.bot) S.bot.k = 1; S.after(0.5, () => S.say('SHAD', 'Go, go, go!', 's_go', 2)); }
                cr -= dt * (0.4 + ext); if (cr < 0 && ext > 0.3) { cr = 0.1; NOISES.creak(k); SND.buzz(6, 0.08); } const q = k > 0.78 ? 4 : k > 0.5 ? 3 : k > 0.22 ? 2 : ext > 0.3 ? 1 : 0; if (q > told && t > quiet) { told = q; if (q) hint(last ? ['', 'This is ALL of it! PULL!', 'It is coming off! PULL!', 'Harder! It is nearly loose!', 'One more BIG pull!'][q] : ['', 'So STICKY! Pull it farther!', 'Keep pulling! Tug it!', 'It is getting THIN! Keep going!', 'Any second now...'][q]); }
                /* the box is dragged along */
                const dx = tm2.copy(tg).sub(Aw).dot(V3(1, 0, 0).applyQuaternion(S.cam.quaternion)) / need, dy = (tg.y - Aw.y) / need, f = (last ? 0.03 : 0.016) * (0.4 + k); P.pull(dx * f, -dy * f, S.yaw); P.box.position.x += rnd(-1, 1) * 0.005 * k + dx * 0.012 * (0.4 + k) * (last ? 2 : 1); { const up = last ? 0.55 * smooth((k - 0.5) / 0.45) * clamp(dy * 1.6 + 0.25, 0, 1) : 0.05 * k; P.box.position.y += (up - P.box.position.y) * Math.min(1, dt * 6); } if (last && k > 0.7 && !calm) S.shake = Math.max(S.shake, 0.02 + (k - 0.7) * 0.12); if (k >= 1) return snap();
              } else { if (P.box.position.y > 0.02) { P.box.position.y = Math.max(0, P.box.position.y - dt * 3); if (P.box.position.y <= 0.02) { SND.thud(0.7); P.bump(2); } } loose += dt; idle += dt; if (loose > 0.55) k = Math.max(0, k - dt * 0.24); tg.copy(Aw).addScaledVector(cam, 0.12 + 0.2 * k); tg.y -= 0.1 + 0.42 * k; fin.copy(E); ext = was = 0; if (k <= 0.02 && E.distanceTo(Aw) < 0.5) { D.pull.set(0, 0, 0); D.jv.addScaledVector(cam, -1.5); X.all(true); if (h.cut) D.cuts = D.cuts.filter((c) => c !== h.cut); if (h.fs) h.fs.on = false; h = null; S.ui.meter('pull', 0, 1); return; } }
              if (h.cut) { const q = 0.62 * smooth(k * 1.05); h.cut.k += (q - h.cut.k) * Math.min(1, dt * 8); h.cut.w = 0.5 + 0.3 * k; }
              /* the end of it follows his finger, but it is heavy, and sticky, and it would rather not */
              const lag = (1 - 0.17 * (1 - k)) * (1 - 0.5 * Math.sin(Math.min(1, ya) * PI)); tm2.copy(Aw).lerp(tg, h.held ? lag : 1); const st = h.held ? 340 - n * 26 : 46, da = h.held ? 26 - n : 7; Ev.addScaledVector(tmp.copy(tm2).sub(E), st * dt).multiplyScalar(Math.exp(-da * dt)); E.addScaledVector(Ev, dt); const sh = k > 0.6 && h.held && !calm ? (k - 0.6) * 0.05 : 0; E.x += Math.sin(t * 51) * sh; E.y += Math.cos(t * 43) * sh; if (E.y < 0.2) E.y = 0.2; S.ui.meter('pull', k, 1);
              /* strings: new ones keep forming where it comes off, and the old ones pop one by one */
              const dl0 = E.distanceTo(Aw), live = X.L.reduce((s, x) => s + (x.on && x.b && !x.keep ? 1 : 0), 0), want = dl0 > 0.28 ? Math.round(4 * smooth(k * 2 - 0.2) * [1, 0.7, 0.45][GFX.lv]) : 0; spr -= dt; if (h.held && live < want && k < 0.86 && spr < 0) { sprout(); spr = 0.05; } for (const s of X.L) if (s.on && s.b && !s.keep && k > s.at) X.snap(s);
            } else { h.x += dt / 0.28; if (h.x >= 1) { h = null; D.pull.set(0, 0, 0); D.st.visible = false; return; } const q = 1 - h.x; E.copy(h.e).lerp(h.a, 1 - q * q * (1 + 0.5 * Math.sin(h.x * 16) * h.x)); }
            if (h.fs) h.fs.fat = smooth((fin.distanceTo(E) - 0.2) / 0.25) * 0.95 + 0.001;
            /* the middle of the strand lags behind, sags and shakes */
            const len = E.distanceTo(Aw), sag = 0.05 + 0.24 * len * (1 - k * 0.75); tmp.copy(Aw).lerp(E, 0.5).addScaledVector(cam, 0.22 * Math.min(1, len)); tmp.y -= sag; Cv.addScaledVector(tmp.sub(C), 380 * dt).multiplyScalar(Math.exp(-8 * dt)); C.addScaledVector(Cv, dt); if (C.distanceTo(E) > 3) C.copy(E);
            el.copy(E).applyMatrix4(inv); cl.copy(C).applyMatrix4(inv); const al = v3().fromArray(D.rest, D.an * 3), cm = cam.clone().transformDirection(inv), d = el.clone().sub(al), dl = d.length(), out = D.out(D.an), eff = h.st === 'pull' ? Math.min(dl * 0.66, 0.46 + 0.24 * k) : Math.min(dl * 0.5, 0.4 * (1 - h.x)); D.pull.copy(cl).sub(al).setLength(Math.max(0.0001, eff));
            /* first the finger goes IN */
            if (h.st === 'pull') D.pull.addScaledVector(out, -0.2 * h.dig * (1 - smooth(dl / 0.42))); D.gone = last ? smooth((k - 0.2) / 0.8) : D.gone; D.jx.addScaledVector(d.setLength(Math.min(1, dl)), 0.4 * dt);
            cl.lerp(al.clone().lerp(el, 0.55), 1 - 0.85 * smooth(dl / 0.9)); D.meat(D.an, tm2); tm2.sub(al).clampLength(0, 0.6).multiplyScalar(0.25 + 0.75 * smooth(dl / 0.7)); mt.lerp(tm2, h.mt ? Math.min(1, dt * 10) : 1); h.mt = 1; { const far = smooth(mt.length() * 2.2); cl.lerp(tmp.copy(al).lerp(el, 0.22).addScaledVector(out, 0.12), 0.75 * far); } root.copy(al).addScaledVector(D.pull, 0.34 * (1 - smooth(mt.length() * 3) * 0.7)).addScaledVector(out, -0.2).add(mt); const th = h.st === 'pull' ? k : 1, keep = (p, r) => { const x = P.W / 2 + 0.06 + r * 0.6, z = P.D / 2 + 0.06 + r * 0.6, y = P.H / 2 + 0.08 + r * 0.5; if (Math.abs(p.x) < x && Math.abs(p.z) < z && p.y < y) { const e = [x - Math.abs(p.x), z - Math.abs(p.z), y - p.y], i = e.indexOf(Math.min(...e)); if (i === 0) p.x = Math.sign(p.x) * x; else if (i === 1) p.z = Math.sign(p.z) * z; else p.y = y; } }, wob = 0.5 + 0.5 * Math.min(1, dl), lt = Math.sqrt(Math.max(0, dl * dl - Math.pow(el.clone().sub(al).dot(cm), 2))), gr = Math.max(smooth((lt + 0.03) / 0.55), smooth(k * 1.6)), Rb = h.st === 'pull' ? (0.3 + 0.7 * gr) * Math.min(0.03 + dl * 0.6, R * (0.74 + 0.26 * k) * (last ? 1 + 0.3 * D.gone : 1)) : 0.08 * (1 - h.x);
            const neck = Math.max(0.026, 0.2 * Math.pow(1 - th, 1.6) * (last ? 1.3 : 1) + 0.026);
            const Lr = root.distanceTo(cl) + cl.distanceTo(el); rope(D.st, 0, a, b, root, cl, el, cm, tipped(Rb), (q, s) => p4(((0.25 + 0.75 * gr) * neck * (1 + (0.3 * Math.sin(q * 10 + t * 1.5) + 0.16 * Math.sin(q * 23 - t * 2.2)) * wob) * (1 - 0.45 * th * Math.exp(-Math.pow((q - 0.45) / 0.2, 2))) + 0.13 * gr * (1 - 0.45 * th) * (last ? 1 - 0.45 * D.gone : 1) * smooth(Lr / 0.7 + 0.15) * Math.exp(-q * Lr / (0.14 + 0.07 * Lr))) * Math.sqrt(Math.min(1, s / 0.08)) * smooth(q * 9), bead(s, Rb)), th, 0.86, keep, t * 2);
            flush(D.st); if (h.st === 'pull' && !h.net && h.held && tmp.copy(E).sub(Aw).addScaledVector(cam, -tmp.dot(cam)).length() > 0.25) { h.net = 1; Wb.begin(Aw, E, cam, last ? 0.6 : 0.45, last); } Wb.update(dt, E, h.st === 'pull' ? k : 1, Rb);
          },
          auto: () => {
            if (cg) { const [x, y] = S.screen(cg.p), q = 60; return { pts: [[x, y], [x + q, y], [x - q, y], [x + q, y], [x - q, y], [x, y]], t: 0.8, wait: 0.2 }; }
            if (ready > 0 || n >= NP || (h && (h.held || loose < 0.4))) return null; const dir = (S.w < S.h ? [[-0.3, 1], [0.6, -1], [-0.4, 0.9], [0.5, 0.9], [-0.55, -0.9], [0.45, -1]] : [[-1, -0.35], [1, -0.55], [-0.9, 0.3], [1, 0.2], [-0.55, -0.9], [0.45, -1]])[n]; let from = null;
            if (h) from = E.clone(); else { const c = v3(), P3 = D.m.geometry.attributes.position.array, N3 = D.m.geometry.attributes.normal.array, q = v3(), cw = S.cam.position; let bs = -1e9; for (let p = 1; p < D.n; p += 3) { q.fromArray(N3, p * 3).transformDirection(P.box.matrixWorld); c.fromArray(P3, p * 3); P.box.localToWorld(c); const f = q.dot(cw.clone().sub(c).normalize()); if (f < 0.35) continue; const s = f * 0.5 - Math.abs(c.x - dir[0] * 0.35) * 0.9 - Math.abs(c.y - (n > 3 ? 2 : 1.35)) * 0.8; if (s > bs) { bs = s; from = c.clone(); } } } if (!from) return null;
            const [x0, y0] = S.screen(h ? Aw : from), [x, y] = S.screen(from), l = Math.hypot(...dir), far = 0.72 * Math.max(x0, S.w - x0, S.h * 0.8 - y0) * 1.02, X = clamp(x0 + dir[0] / l * far, 24, S.w - 24), Y = clamp(y0 + dir[1] / l * far, 60, S.h - 40), L = (q) => [lerp(x0, X, q), lerp(y0, Y, q)], pts = [[x, y], [x, y], L(0.5)]; for (let i = 0; i < 12; i++) pts.push(L(1), L(1), L(0.55)); return { pts, t: 11, wait: 0.15 };
          }
        };
        /* half way, and it is not finished with him: it swells up, shakes, and grows back over all of it */
        const grow = () => {
          alive = 1; idle = 0; quiet = S.t + 6; S.after(0.9, () => { if (S.g !== g) return; hint('Wait. It is MOVING. The sourdough is ALIVE!'); SND.hush(true); const m0 = D.mass, cs = D.cuts.slice(), k0 = cs.map((c) => c.k); let q = 0;
            S.anim(1.7, (x) => { D.puff = 0.75 * smooth(x) * (0.85 + 0.15 * Math.sin(x * 34)); D.jv.y += 0.5 * Math.sin(x * 60) * x; if (x * 9 > q) { q++; NOISES.gulp(x); SND.tone(60 + q * 9, 0.2, 0.3, 'sawtooth', 0, 48 + q * 12); P.bump(0.5 + x * 2.4); SND.buzz(14); } if (!calm) S.shake = Math.max(S.shake, 0.09 * x); }, () => {
              if (S.g !== g) return; SND.hush(false); NOISES.splat(1.5); SND.boom(); SND.buzz([80, 30, 60]); S.say(...SAY.again); at(2.9, () => { if (S.g === g) S.say('DAD', 'Everybody stay calm!', 'd_calm', 1.8); }); if (!calm) S.shake = 0.36; P.bump(5); D.jv.y += 9; D.wave(0, 0.17); S.kick(0, 0, 2.6); F.puff(P.root.position.clone().setY(P.H + 0.2), 1.1, 0.95, 14, 0.6); [...S.crew, S.cat, S.dog].forEach((c, i) => S.after(i * 0.04, () => hop(S, c, 0.55, 0.42)));
              for (const c of dabs) if (!c.gone) { c.gone = 1; c.m.removeFromParent(); } S.anim(1.1, (x) => { const u = 1 - Math.pow(1 - x, 3) * Math.cos(x * 8); cs.forEach((c, i) => { c.k = k0[i] * Math.max(0, 1 - u); }); D.mass = lerp(m0, massOf(GROW), u); D.puff = 0.75 * (1 - smooth(x * 0.9)); }, () => { D.cuts = D.cuts.filter((c) => !cs.includes(c)); N0 = n; ez = tries = spent = 0; alive = 0; idle = 0; told = -1; quiet = S.t + 1.6; hint('It grew BACK! And it is BIGGER! Pull it ALL off!'); });
            }); });
        };
        /* it never sits still: now and then a drop lets go of the lowest edge, hangs on a string, falls and goes plop */
        const plops = []; let dr = 2.5; const ooze = (dt) => {
          D.oz = Math.min(1, (D.oz || 0) + dt / 26); dr -= dt; if (dr < 0 && GFX.lv < 2 && n < NP) { dr = rnd(1.5, 3.2); let i = -1; for (let q = 0; q < 14; q++) { const j = rnd(M) | 0; if (D.cw[j] < 0.1 && D.L[j] > D.dir[j].e + 0.6 && D.L[j] >= D.L[(j + 3) % M] - 0.02 && D.L[j] >= D.L[(j + M - 3) % M] - 0.02) { i = j; break; } } if (i >= 0) { const o = lump(0.062, 0.085, 0, rnd(9)), pt = 1 + (J - 2) * M + i, q = { o, v: 0, t: 0, y: 0, hold: rnd(0.7, 1.2), up: v3(), n: 0 }; o.userData.shape(0.6); P.box.localToWorld(D.at(pt, q.up)); o.position.copy(q.up); o.scale.setScalar(0.01); o.frustumCulled = true; S.scene.add(o); live.push(o); plops.push(q); q.s = X.add((w) => P.box.localToWorld(D.at(pt, w)), (w) => w.copy(o.position).setY(o.position.y + 0.05), 0.026, 0.62); } }
          for (const q of plops) { if (q.n) continue; q.t += dt; const o = q.o; if (q.t < q.hold) { o.scale.set(0.8, 1.35, 0.8).multiplyScalar(smooth(q.t / q.hold) + 0.01); P.box.localToWorld(D.at(1 + (J - 2) * M + 0, tm2)); o.position.copy(q.up).setY(q.up.y - 0.16 * smooth(q.t / q.hold)); } else { q.v = Math.min(6, q.v + dt * (q.t < q.hold + 0.35 ? 1.6 : 8)); o.position.y -= q.v * dt; o.scale.set(0.75, 1.5, 0.75); if (o.position.y < 0.05) { q.n = 1; o.position.y = 0.012; NOISES.tick(); SND.tone(170, 0.12, 0.22, 'sine', 0, 70); S.anim(0.4, (k) => { const u = 1 - Math.pow(1 - k, 3) * Math.cos(k * 10); o.scale.set(1 + u * 0.75, 1.1 - u * 0.75, 1 + u * 0.75); }); } } }
          if (plops.length > 7 && plops[0].n) { const q = plops.shift(); S.anim(0.5, (k) => q.o.scale.multiplyScalar(1 - k * 0.4), () => q.o.removeFromParent()); }
        }; const ozt = S.tick((dt) => { if (over || S.g !== g && !g.on2) { S.untick(ozt); return; } ooze(dt); });
        /* it is alive, in a way: leave it alone and it rises, and in the end it grows back over a side that was already clean */
        const rise = (dt) => {
          if (n >= NP || alive) return; if (idle > 3.2) {
            if (D.puff < 0.02 || told !== 9) { told = 9; hint('Uh oh. It is RISING! Pull it off, quick!'); help = 0; } D.puff = Math.min(1, D.puff + dt / 5); if (Math.random() < dt * 3) { SND.tone(300 + rnd(300), 0.07, 0.07, 'sine', 0, 700 + rnd(300)); D.jv.y += 0.8; }
            if (D.puff >= 1 && n > N0) { n--; const cs = D.cuts.filter((c) => c.n === n); D.puff = 0.25; idle = 1.4; told = -1; NOISES.splat(0.7); D.jv.y += 4; hint('It grew BACK! Pull that side off again!'); const m0 = D.mass, k0 = cs.map((c) => c.k); S.anim(0.9, (x) => { cs.forEach((c, i) => { c.k = k0[i] * (1 - smooth(x)); }); D.mass = lerp(m0, massOf(n), x); }, () => { D.cuts = D.cuts.filter((c) => !cs.includes(c)); }); for (const q of dabs) if (q.n === n) { q.m.removeFromParent(); q.gone = 1; } ez = 0; tries = 0; spent = 0; }
          } else D.puff = Math.max(0, D.puff - dt);
          /* a hand shows how, when he has done nothing for a while */
          if (idle > 5 && !S.auto) { help += dt; const q = (help % 2.6) / 2.6; if (!g.hp || q < g.hq) { const v = P.box.localToWorld(V3(0.1, P.H * 0.3, P.D / 2 + 0.2)); g.hp = S.screen(v); } g.hq = q; const e = smooth((q - 0.15) / 0.6); S.ui.hand(g.hp[0] + e * Math.min(S.w * 0.28, 150), g.hp[1] + e * Math.min(S.h * 0.2, 150)); } else if (g.hp) { g.hp = null; S.ui.hand(null); }
        };
        const snap = () => {
          if (!h || h.st !== 'pull') return; const last = n === NP - 1, to = PULLS[n].to, R = last ? 0.5 : 0.36 - 0.014 * n, n0 = n; NOISES.snap(); SND.buzz([30, 20, 70]); if (!calm) S.shake = Math.max(S.shake, last ? 0.34 : 0.19); P.bump(last ? 5 : 3); D.jv.addScaledVector(E.clone().sub(Aw), -7); D.jv.y += 3; D.wave(D.an, 0.13); const mid = E.clone().lerp(Aw, 0.55); S.bits(mid, ['#fff6e0', '#f1dcae'], 14, 1.2, 1, 0.4); F.puff(mid, 0.4, 0.05, 5, 0.35); S.hang = last ? 0.5 : 0.16; X.all(true); Wb.all(); if (h.fs) { h.fs.on = false; h.fs = null; }
          const e0 = E.clone(), c0 = C.clone(); h.st = 'back'; h.held = false; h.x = 0; h.e = mid.clone(); h.a = Aw.clone(); k = 1; ez = 0; tries = 0; spent = 0; S.ui.meter('pull', 1, 1); D.an = D.an;
          if (last) { if (S.auto && S.bot) S.bot.k = 1; fly(e0, c0, mid, R, to, n); } else cg = cling(e0, mid, R, to, n);
          /* the side it came off is bare now, but for a few dabs that would not let go */
          if (!last) {
            const c = h.cut || { h: 0, k: 0, w: 0.5, n }; if (!D.cuts.includes(c)) D.cuts.push(c); const k1 = c.k, w1 = c.w, w2 = [0.58, 0.66, 0.74, 0.7, 0.86][n]; S.anim(0.5, (x) => { c.k = lerp(k1, 1, 1 - Math.pow(1 - x, 3) * Math.cos(x * 7)); c.w = lerp(w1, w2, smooth(x)); }, () => { c.k = 1; }); if (n === NP - 2) for (const z of [c.h + 1.9, c.h - 1.9]) { const e = { h: (z + TAU) % TAU, k: 0, w: 1, n }; D.cuts.push(e); S.anim(0.8, (x) => { e.k = smooth(x); }); }
            const m0 = D.mass, o6 = [0, 0, 0, 0, 0, 0]; S.anim(0.4, (x) => { D.mass = lerp(m0, 1 - (n0 + 1) * (n0 < GROW ? 0.15 : 0.12), x); });
            for (let i = 0; i < [4, 3, 2][GFX.lv]; i++) { const g1 = Math.round((c.h + rnd(-0.55, 0.55)) / TAU * M + M) % M; D.path(g1, D.dir[g1].e + rnd(0.1, 1.15), o6); const o = lump(rnd(0.06, 0.19), rnd(0.016, 0.034), rnd(0, 0.09), rnd(9)), y = V3(o6[3], o6[4], o6[5]); o.userData.shape(1); o.castShadow = false; o.position.set(o6[0], o6[1], o6[2]).addScaledVector(y, 0.005); o.quaternion.setFromUnitVectors(UP, y); o.frustumCulled = true; P.box.add(o); dabs.push({ m: o, n }); live.push(o); }
            /* and a few strings that hang from the edge of it */
            for (let i = 0; i < [4, 3, 1][GFX.lv]; i++) { const g1 = Math.round((c.h + rnd(-0.7, 0.7)) / TAU * M + M) % M, r1 = 1 + (J - 2 - (i % 2)) * M + g1, s = X.add((o) => P.box.localToWorld(D.at(r1, o)), null, rnd(0.02, 0.04), 99); if (s) { s.rest = s.rest0 = rnd(0.3, 0.6); s.stub = rnd(0.12, 0.34); s.life = rnd(4, 9); } }
          }
          { const y0 = P.box.position.y; if (y0 > 0.001) S.anim(0.12 + y0 * 0.3, (x) => { P.box.position.y = y0 * (1 - x * x); }, () => { P.box.position.y = 0; if (y0 > 0.1) { SND.boom(); SND.buzz(60); if (!calm) S.shake = 0.35; P.bump(5); S.crew.forEach((q, i) => S.after(i * 0.04, () => hop(S, q, 0.45, 0.38))); } }); }
          n++; ready = 0.35; told = 9; if (n === NP - 1) SND.music('deck', 134, 'bell');
          if (last) { S.ui.meter(null); const g0 = D.gone; S.anim(0.16, (x) => { D.gone = lerp(g0, 1, x); }, () => { D.m.visible = D.sk.visible = false; D.st.visible = false; h = null; }); for (const q of dabs) if (!q.gone) { const w = q.m.getWorldPosition(v3()); S.bits(w, ['#fff6e0', '#f1dcae'], 2, 1.1, 1, 0.5); q.m.removeFromParent(); } S.after(1.2, () => { X.off(); D.X = null; Wb.m.visible = false; }); const tk = S.tick((dt) => { if (!D.X) return S.untick(tk); X.update(dt); Wb.update(dt, null, 1, 0.2); }); S.g = null; S.phase = 'wait'; S.hint(''); }
        };
        /* ----- it is off the box, but not off his finger. It hangs there and he has to shake it off ----- */
        let first = true;
        const cling = (e0, mid, R, to, n) => {
          const f = ropeMesh(24, 12, 0.3 + n * 0.17), p = e0.clone(), v = v3(), tail = mid.clone(), tv = v3(), ff = tg.clone(), cc = v3(); live.push(f); S.scene.add(f); let sh = 0, age = 0, over1 = false, sp = 0; fin.copy(tg); const strs = [0, 1, 2].slice(0, 3 - GFX.lv).map((i) => { const o1 = V3(rnd(-0.05, 0.05), rnd(-0.03, 0.03), 0), o2 = V3((i - 1) * 0.14, 0.1, 0.05); return X.add((o) => o.copy(ff).add(o1), (o) => o.copy(p).add(o2), 0.045, 99, { keep: true, must: true }); });
          const need1 = 0.75 + 0.1 * n, me1 = { p, to(ray, d = 0) { const q = ray.intersectPlane(pl, tmp); if (q) ff.copy(q); sh += d * (age > 0.15 ? 1 : 0); },
            fling() { if (over1) return; over1 = true; { const had = X.L.filter((s) => s.on && !s.b); for (const s of strs) if (s) { s.keep = false; X.snap(s, 0.4, true); } for (const s of X.L) if (s.on && !s.b && !had.includes(s)) { s.life = 0.1; s.stub = 0.03; } } cg = null; if (S.auto && S.bot) S.bot.k = 1; NOISES.twang(); SND.buzz(20); first = false; told = 9; fly(p.clone(), p.clone().lerp(tail, 0.5), tail, R, to, n, f); at(0.75, () => { if (S.g === g) { quiet = S.t + 1.4; hint([, 'Right on DAD! Get the next bit!', 'The cat is a LOAF now! Keep going!', 'Shad is WEARING it!', 'The dog is EATING it! Two more!', 'Sorry, Mom! Last one, the BIG one!'][n + 1]); idle = 0; if (n + 1 === GROW && second < 2) grow(); } }); },
            update(dt) {
              age += dt; if (h && h.st === 'back') { h.x += dt / 0.28; if (h.x >= 1) { h = null; D.pull.set(0, 0, 0); D.st.visible = false; } else { D.pull.multiplyScalar(Math.exp(-14 * dt)); D.st.visible = false; } } S.ui.meter('pull', clamp(sh / need1, 0, 1), 1); if (age > 0.25 && age - dt <= 0.25) hint(first ? 'It is STUCK to your finger! SHAKE it off!' : 'Still sticky! Shake it off!');
              /* it swings under his finger like a wet sock */
              const l = 0.2 + 0.1 * smooth(sh / need1); tm2.copy(ff); tm2.y -= l; v.addScaledVector(tmp.copy(tm2).sub(p), 190 * dt); v.y -= 3 * dt; v.multiplyScalar(Math.exp(-6 * dt)); p.addScaledVector(v, dt); tm2.copy(p).y -= 0.42 + 0.1 * Math.sin(age * 5); tv.addScaledVector(tmp.copy(tm2).sub(tail), 90 * dt).multiplyScalar(Math.exp(-4.5 * dt)); tail.addScaledVector(tv, dt); if (tail.y < 0.1) tail.y = 0.1; if (p.y < 0.2) p.y = 0.2; sp += dt * (4 + v.length() * 2); cc.copy(p).lerp(tail, 0.5);
              rope(f, 0, 24, 12, tail, cc, p, camDir(S), tipped(R), (x, s) => p4((0.07 + 0.05 * Math.sin(x * 9 + sp)) * smooth(x * 6 + 0.08) * Math.sqrt(Math.min(1, s / 0.08)), bead(s, R) * smooth(x * 5) * (1 + 0.1 * Math.sin(sp * 2))), 0.3, 1 + 0.1 * Math.sin(sp * 1.3), null, sp); flush(f); if (sh > need1 || age > 3.4) me1.fling();
            } }; return me1;
        };
        g.snap = () => { if (h) snap(); };
      };
      /* ----- a piece in the air, and where it comes down ----- */
      const ropeMesh = (R, K, seed) => { const uv = new Float32Array(R * (K + 1) * 2); ropeUV(uv, 0, R, K, seed); return mesh(R * (K + 1), ropeIndex(R, K), uv); };
      const spotOf = (to) => { const L = (o, x, y, z) => { o.updateWorldMatrix(true, true); return o.localToWorld(V3(x, y, z)); }; return to === 'dad' ? L(dad.userData.body, -0.5, 21.6, 0.4) : to === 'cat' ? L(S.cat, 0, 8, 0) : to === 'dog' ? L(S.dog, 0, 7, 0) : to === 'shad' ? L(S.folk.SHAD.userData.body, 0, 20.6, 0.4) : to === 'mom' ? L(u.body, 0, 21.4, 0.4) : L(u.body, 0, 9.4, 12); };
      const fly = (e, c, mid, R, to, n, f0) => {
        const f = f0 || ropeMesh(24, 12, 0.3 + n * 0.17), tail = mid.clone(), p = e.clone(), was = e.clone(), cc = c.clone(); if (!f0) { live.push(f); S.scene.add(f); } SND.whistle(true); const dur = to === 'cam' ? 0.62 : 0.72, hgt = to === 'dad' ? 0.9 : to === 'cam' ? 0.55 : 1.25; let spin = 0;
        S.anim(dur, (k, dt) => { const q = spotOf(to); was.copy(p); p.copy(e).lerp(q, k); p.y += Math.sin(k * PI) * hgt; p.z += Math.sin(k * PI) * 0.5; tail.lerp(p, 1 - Math.exp(-(6 + k * 9) * (dt || 0.016))); cc.lerp(tail.clone().lerp(p, 0.5), 0.35); spin += (dt || 0.016) * 9; rope(f, 0, 24, 12, tail, cc, p, camDir(S), tipped(R), (x, s) => p4(0.05 * smooth(x * 6) * Math.sqrt(Math.min(1, s / 0.08)), bead(s, R) * smooth(x * 5) * (1 + 0.1 * Math.sin(spin * 2))), 0.35 * (1 - k), 1 + 0.12 * Math.sin(spin * 2.3), null, spin); flush(f); }, () => { S.scene.remove(f); f.geometry.dispose(); if (!over) stick(to, R, n); });
      };
      const squash = (o, s = 1) => { S.anim(0.5, (k) => { o.userData.shape(1 - Math.pow(1 - k, 3) * Math.cos(k * 9) * s); }, () => o.userData.shape(1)); };
      const wear = (par, x, y, z, o, px) => { const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(1 / px); g.add(o); par.add(g); squash(o); live.push(g); return g; };
      const stick = (to, R, n) => {
        const q = spotOf(to); NOISES.splat(to === 'cam' ? 1.3 : 1); SND.buzz(30); F.puff(q, 0.55, 0.2, 9, 0.5);
        if (to === 'dad') { const o = lump(0.48, 0.29, 0.19, 2.2); if (S.doughHat) S.doughHat.removeFromParent(); S.doughHat = wear(dad.userData.body, -0.4, 20.4, 0.2, o, dad.userData.px); live.pop(); hop(S, dad, -0.12, 0.3); at(0.35, () => { hop(S, dad, 0.4, 0.35); S.say(...SAY.dad); }); }
        if (to === 'cat') { const o = lump(0.47, 0.32, 0.07, 4.4), g = wear(S.cat, 0, 6.9, -0.6, o, S.cat.userData.px); SND.meow(); hop(S, S.cat, 0.5, 0.4); g.userData.cat = 1; S.catT = S.t + 9; at(4.2, () => shakeOff(g)); }
        if (to === 'dog') { const o = lump(0.45, 0.3, 0.08, 6.1), g = wear(S.dog, 0, 6.6, -0.4, o, S.dog.userData.px); SND.bark(); hop(S, S.dog, 0.5, 0.4); g.userData.dog = 1; at(1.2, () => { SND.bark(); hop(S, S.dog, 0.3, 0.3); }); at(4.6, () => shakeOff(g, S.dog)); }
        if (to === 'shad') { const c = S.folk.SHAD, o = lump(0.5, 0.3, 0.24, 3.3); wear(c.userData.body, 0, 19.6, 0.2, o, c.userData.px); live.pop(); hop(S, c, -0.1, 0.3); at(0.4, () => hop(S, c, 0.35, 0.35)); }
        if (to === 'mom') { const o = lump(0.56, 0.32, 0.22, 1.3); wear(u.body, 0, 20.2, 0.2, o, u.px); hop(S, m, -0.1, 0.3); at(0.5, () => { S.carry('cam'); hop(S, m, 0.35, 0.35); S.say(...SAY.smile); }); }
        if (to === 'cam') { const o = lump(0.42, 0.2, 0.12, 5.2), g = wear(u.body, 0, 9.3, 10.6, o, u.px); o.rotation.x = PI / 2; at(0.3, () => picture(g)); }
      };
      const shakeOff = (g, c = S.cat) => { if (g.userData.gone) return; g.userData.gone = 1; const r = c.rotation.y; S.anim(0.55, (k) => { c.rotation.y = r + Math.sin(k * 40) * 0.28 * (1 - k); }, () => { c.rotation.y = r; }); S.after(0.25, () => { if (!g.parent) return; const w = g.getWorldPosition(v3()); S.bits(w, ['#fff6e0', '#f1dcae', '#fff'], 16, 1.3, 1, 0.5); if (!over) F.puff(w, 0.45, 0.2, 7, 0.4); g.removeFromParent(); }); };
      /* click. It is a very good picture. Of dough */
      const picture = (g) => {
        hop(S, m, 0.2, 0.25); at(0.35, () => {
          const w = g.getWorldPosition(v3()), f = new T.Vector3(0, 0, 1).transformDirection(u.body.matrixWorld), c = new T.PerspectiveCamera(34, 1, 0.05, 60); c.position.copy(w).addScaledVector(f, 1.02).add(V3(0, 0.12, 0)); c.lookAt(w); let pic = null; ENDING.flash(S); pic = ENDING.snap(S, 456, 430, c, () => { S.im.visible = false; }, () => { S.im.visible = true; }); S.lastDough = pic; ENDING.polaroid(S, pic, 'a very good loaf', 2.7);
          at(0.75, () => S.say(...SAY.lens)); at(2.1, finish);
        });
      };
      /* everything goes, except the bit on Dad's hat. It is still there in the Christmas picture */
      const finish = () => {
        S.crew.forEach((c, i) => S.after(i * 0.07, () => hop(S, c, 0.4, 0.35))); for (const g of live) if (g.userData.cat) shakeOff(g); else if (g.userData.dog) shakeOff(g, S.dog);
sweep(); over = true; D.off(); S.doughy = null; S.after(1.4, () => F.off()); S.busy = false; S.g = null; S.phase = 'rip'; SND.music('deck', 104, 'bell'); S.onUnwrapped();
      };
      let swept = 0; const sweep = () => { if (swept++) return; for (const g of live) { g.removeFromParent(); g.traverse((o) => { if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose(); }); } B.removeFromParent(); };
      const camDir = () => S.cam.position.clone().sub(P.root.position).normalize();
      second > 1 ? comeBack() : giveUp();
    }
  }));
}
