/* The ending they all share: the golden ticket comes out frozen, he rubs the frost off with a finger, Mom gets her picture (with her thumb on it), then a good one,
   and the good one becomes a Christmas card from Shad.
   TO CHANGE: the ticket's code and the note are right here. */
const GIFT = { code: 'JINGLE PICKLE', play: 'https://albertancoder.github.io/kinan-vs-mom/?gift=JINGLEPICKLE', note: ["There's a real box with your name on it too, and you get to build what's inside. Until you open it, play this."], hello: 'Merry Christmas, Kinan.', from: 'Love, Shad' };
const ENDING = {
  /* the front of the ticket, with the code big enough to rub for */
  /* open: false draws it for the photos, where nobody should be able to read the code */
  ticketTex(open = true) {
    const has = ENDING._tk || (ENDING._tk = {}); return has[open] || (has[open] = tex(1536, 1024, (g, w, h) => {
      const PX = '"Pixelify Sans",monospace', q = g.createLinearGradient(0, 0, w, h); [[0, '#b8720e'], [0.16, '#f8d568'], [0.32, '#fff4bd'], [0.5, '#e5a424'], [0.68, '#fbe08a'], [0.85, '#d08f19'], [1, '#f7d264']].forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 520; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(90,40,0,.05)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-200 + i * 4, 0); g.lineTo(-500 + i * 4, h); g.stroke(); }
      g.strokeStyle = '#7a3b05'; g.lineWidth = 9; rr(g, 44, 44, w - 88, h - 88, 34); g.stroke(); g.lineWidth = 3; rr(g, 62, 62, w - 124, h - 124, 24); g.stroke();
      for (const [x, y] of [[132, 132], [w - 132, 132]]) { g.fillStyle = '#a3122b'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + k * PI / 5, r = k % 2 ? 20 : 46; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }
      g.textAlign = 'center'; const t = (s, y, px, c, mw) => { g.font = '500 ' + px + 'px ' + PX; const m = g.measureText(s).width; g.save(); g.translate(w / 2, y); if (mw && m > mw) g.scale(mw / m, 1); g.fillStyle = 'rgba(255,250,215,.8)'; g.fillText(s, 3, 4); g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); };
      t('GOLDEN TICKET', 196, 142, '#5c2703', 1060); t('KINAN VS MOM: CHRISTMAS SPECIAL', 290, 66, '#a3122b', 1240);
      g.fillStyle = '#4a1c02'; rr(g, 118, 372, w - 236, 376, 34); g.fill(); g.strokeStyle = '#fff0b8'; g.lineWidth = 7; rr(g, 138, 392, w - 276, 336, 24); g.stroke(); g.font = '700 236px Nunito,system-ui,sans-serif'; const code = open ? GIFT.code : 'KINAN', m = g.measureText(code).width, k = Math.min(1, 1140 / m); g.save(); g.translate(w / 2, 562); g.scale(k, 1); g.textBaseline = 'middle'; g.fillStyle = '#ffe9a0'; g.shadowColor = '#ff9d1c'; g.shadowBlur = 26; g.fillText(code, 0, 6); g.restore(); g.textBaseline = 'alphabetic';
      t('ADMIT ONE KINAN', 846, 78, '#5c2703'); t('good on every screen in the house', 926, 48, '#5c2703');
    }));
  },
  code: [0.077, 0.27, 0.923, 0.637],   /* where the code sits on the ticket: left, bottom, right, top */
  /* window frost, drawn once: feathers growing from the edges over cloudy ice. r: how thick, g: feathers, b: sparkle */
  frostTex() {
    return ENDING._ft || (ENDING._ft = tex(768, 512, (g, w, h) => {
      g.fillStyle = '#7a0000'; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const x = rnd(w), y = rnd(h), r = rnd(30, 120), q = g.createRadialGradient(x, y, 0, x, y, r), v = i % 2 ? 200 : 60; q.addColorStop(0, 'rgba(' + v + ',0,0,.3)'); q.addColorStop(1, 'rgba(' + v + ',0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
      g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      const fern = (x, y, a, l, d) => { if (l < 5 || d > 3) return; const n = Math.max(3, l / 9 | 0); let X = x, Y = y, b = a; for (let i = 0; i < n; i++) { const nx = X + Math.cos(b) * l / n, ny = Y + Math.sin(b) * l / n; g.strokeStyle = 'rgba(30,' + (150 - d * 26) + ',0,' + (0.75 - d * 0.1) + ')'; g.lineWidth = Math.max(0.8, (3.4 - d) * (1 - i / n * 0.7)); g.beginPath(); g.moveTo(X, Y); g.lineTo(nx, ny); g.stroke(); X = nx; Y = ny; b += rnd(-0.12, 0.13); if (i > 0) for (const s of [-1, 1]) fern(X, Y, b + s * 0.95, l * 0.36 * (1 - i / n * 0.8), d + 1); } };
      for (let i = 0; i < 44; i++) { const e = i % 4, x = e === 0 ? rnd(w) : e === 1 ? w : e === 2 ? rnd(w) : 0, y = e === 0 ? 0 : e === 1 ? rnd(h) : e === 2 ? h : rnd(h); fern(x, y, [PI / 2, PI, -PI / 2, 0][e] + rnd(-0.5, 0.5), rnd(90, 230), 0); } for (let i = 0; i < 16; i++) { const x = rnd(w), y = rnd(h), a = rnd(TAU); for (let k = 0; k < 6; k++) fern(x, y, a + k * PI / 3, rnd(26, 60), 1); }
      for (let i = 0; i < 2600; i++) { g.fillStyle = 'rgba(0,0,' + (rnd(80, 255) | 0) + ',1)'; g.fillRect(rnd(w), rnd(h), rnd(0.8, 2), rnd(0.8, 2)); }
    }, { color: false }));
  },
  /* the frosted ticket: what the finger rubs clear */
  iceMat(u) {
    return new T.ShaderMaterial({ uniforms: u, toneMapped: false, depthTest: false, transparent: true, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `
      varying vec2 v;uniform sampler2D tk,fr,nz,m;uniform float t,melt;uniform vec3 L;uniform vec2 tilt;
      float hgt(vec2 p){vec4 f=texture2D(fr,p);return f.r*.55+f.g*1.1;}
      void main(){
        vec2 px=vec2(1./768.,1./512.);vec4 mk=texture2D(m,v),f=texture2D(fr,v);vec3 n1=texture2D(nz,v*vec2(3.,2.)).rgb,n2=texture2D(nz,v*vec2(7.,4.7)+.3).rgb;
        float a=mk.r+(n1.r-.5)*.5*step(.004,mk.r)*step(mk.r,.996)+(n2.r-.5)*.3*step(.004,mk.r)*step(mk.r,.996);a=smoothstep(.36,.64,a)*(1.-melt);
        float wet=mk.g*(1.-melt)*(1.-a);
        /* how the ice bends what is behind it */
        float hx=hgt(v+vec2(px.x*2.,0.))-hgt(v-vec2(px.x*2.,0.)),hy=hgt(v+vec2(0.,px.y*2.))-hgt(v-vec2(0.,px.y*2.));
        vec2 dr=vec2(texture2D(nz,v*vec2(9.,6.)+vec2(.01,0.)).r-texture2D(nz,v*vec2(9.,6.)-vec2(.01,0.)).r,texture2D(nz,v*vec2(9.,6.)+vec2(0.,.01)).r-texture2D(nz,v*vec2(9.,6.)-vec2(0.,.01)).r);
        vec2 big=vec2(texture2D(nz,v*.9+vec2(.02,0.)).g-texture2D(nz,v*.9-vec2(.02,0.)).g,texture2D(nz,v*.9+vec2(0.,.02)).g-texture2D(nz,v*.9-vec2(0.,.02)).g);
        vec2 q=v+(big*.05+dr*.012*wet)*(1.-melt)+vec2(hx,hy)*.02*a+tilt*.012*(1.-melt);
        vec3 c=texture2D(tk,q,a*5.).rgb;
        /* foil shine that moves when it tilts */
        float sh=smoothstep(.16,.0,abs(fract(v.x*.8+v.y*.35+tilt.x*1.4+t*.07)-.5));c+=vec3(1.,.93,.7)*sh*.2*(1.-a);
        c=mix(c,c*vec3(.8,.95,1.1)+vec3(.03,.06,.09),(1.-melt)*.6);
        vec3 N=normalize(vec3(-vec2(hx,hy)*2.6,1.)),Nw=normalize(vec3(-dr*5.-big*2.,1.));
        vec3 V=normalize(vec3(-tilt.x*1.4,tilt.y*1.4,1.));vec3 Hh=normalize(L+V);
        float df=clamp(dot(N,L),0.,1.),sp=pow(clamp(dot(N,Hh),0.,1.),46.);
        float thick=clamp(f.r*.55+f.g*1.25-.12,0.,1.),cloud=n1.g*.5+texture2D(nz,v*1.3+.5).g*.5;vec3 ice=mix(mix(vec3(.16,.36,.62),vec3(.38,.6,.82),cloud),vec3(.8,.92,1.),thick*thick*(3.-2.*thick))*(.5+.5*df)+sp*.75;ice+=smoothstep(.12,.0,abs(fract(v.x*.62+v.y*.5+tilt.x*1.1+t*.05)-.5))*vec3(.1,.14,.18);
        float sk=step(.72,f.b)*pow(clamp(sin(t*2.2+f.b*60.+v.x*40.+tilt.x*30.),0.,1.),9.);ice+=sk*1.2;
        c=mix(c,ice+c*.12,a*(.84+.13*f.g));
        /* the bright wet lip where the frost stops, and beads of water */
        float lip=smoothstep(0.,.5,a)*smoothstep(1.,.5,a)*(1.-smoothstep(0.,.12,melt));c+=lip*vec3(.5,.6,.7)*.8;c*=1.-.25*smoothstep(.0,.3,a)*(1.-smoothstep(.3,.6,a));
        float bead=smoothstep(.62,.7,n2.r)*wet;c+=bead*(pow(clamp(dot(Nw,Hh),0.,1.),30.)*1.1+.05)-bead*.05*dr.y*20.;
        c+=pow(clamp(dot(Nw,Hh),0.,1.),70.)*.55*(1.-melt)*(1.-a);
        vec2 e=min(v,1.-v)*vec2(1.5,1.);float ed=min(e.x,e.y);if(melt>.5&&length(max(vec2(.045)-e,0.))>.045)discard;c=mix(c,vec3(.8,.93,1.),(1.-smoothstep(0.,.02,ed))*(1.-melt)*.7);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
  },
  /* it shoots out of the box inside a block of ice, falls back in front of him with a thump, and he rubs */
  frozen(S, C, done) {
    const M = 160, MH = 106, data = new Uint8Array(M * MH * 4), front = ENDING.ticketTex(), wide = S.w > S.h; for (let i = 0; i < M * MH; i++) { data[i * 4] = 255; data[i * 4 + 1] = 0; data[i * 4 + 3] = 255; }
    front.wrapS = front.wrapT = T.ClampToEdgeWrapping; const mask = new T.DataTexture(data, M, MH, T.RGBAFormat); mask.magFilter = mask.minFilter = T.LinearFilter; mask.needsUpdate = true;
    const g = new T.Group(), W = 1.5, H = 1, u = { tk: { value: front }, fr: { value: ENDING.frostTex() }, nz: { value: NOISE }, m: { value: mask }, t: { value: 0 }, L: { value: V3(-0.5, 0.7, 0.8).normalize() }, tilt: { value: new T.Vector2(0, 0) }, melt: { value: 0 } };
    const pane = new T.Mesh(new T.PlaneGeometry(W, H), ENDING.iceMat(u)); pane.renderOrder = 902;
    front.minFilter = T.LinearMipmapLinearFilter;
    /* the block round it: a thick rim of ice with a chewed edge, and icicles */
    const iceT = new T.MeshMatcapMaterial({ matcap: matcap('#8fc6ee', '#f4fdff', '#1f5f9e'), transparent: true, opacity: 0.93, depthTest: false }), rim = [], shp = new T.Shape(), N1 = 64, out = []; for (let i = 0; i < N1; i++) { const s = i / N1 * 4, k = s | 0, q = s - k, j = rnd(0.035, 0.085), X = W / 2 + j, Y = H / 2 + j, p = [[lerp(-X, X, q), Y], [X, lerp(Y, -Y, q)], [lerp(X, -X, q), -Y], [-X, lerp(-Y, Y, q)]][k]; out.push(p); shp[i ? 'lineTo' : 'moveTo'](p[0], p[1]); } shp.closePath(); const hole = new T.Path(); [[-W / 2 + 0.012, -H / 2 + 0.012], [W / 2 - 0.012, -H / 2 + 0.012], [W / 2 - 0.012, H / 2 - 0.012], [-W / 2 + 0.012, H / 2 - 0.012]].forEach((p, i) => hole[i ? 'lineTo' : 'moveTo'](...p)); shp.holes.push(hole);
    const rg = new T.Mesh(new T.ExtrudeGeometry(shp, { depth: 0.12, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 2 }), iceT); rg.position.z = -0.06; rg.renderOrder = 903; g.add(rg);
    for (let i = 0; i < 9; i++) { const l = rnd(0.07, 0.2), c = new T.Mesh(new T.ConeGeometry(rnd(0.018, 0.034), l, 7), iceT); c.rotation.x = PI; c.position.set(-W / 2 + 0.08 + i * (W - 0.16) / 8 + rnd(-0.03, 0.03), -H / 2 - 0.07 - l / 2, 0.03); c.renderOrder = 903; g.add(c); rim.push(c); }
    const dim = new T.Mesh(new T.PlaneGeometry(30, 30), new T.MeshBasicMaterial({ color: '#080412', transparent: true, opacity: 0, depthTest: false, fog: false })); dim.renderOrder = 900; const halo = new T.Mesh(new T.PlaneGeometry(4.4, 4.4), new T.MeshBasicMaterial({ map: S.glowTex, color: '#ffd98a', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthTest: false, depthWrite: false })); halo.renderOrder = 901; halo.position.z = -0.2; g.add(halo, pane);
    const cam = S.cam, hold = new T.Group(); cam.add(hold); if (!cam.parent) S.scene.add(cam); hold.add(dim); dim.position.z = -6;
    /* in front of the camera, as big as fits, and the picture behind never moves */
    const Z = 3.2, size = () => { const vh = 2 * Z * Math.tan(cam.fov * PI / 360), vw = vh * cam.aspect; return Math.min(vw * 0.9 / 1.68, vh * (S.w > S.h ? 0.62 : 0.5) / 1.3); };
    /* 1. out of the mouth, off the top */
    const y0 = S.P.H + 0.2; g.scale.setScalar(0.5); g.position.set(0, y0, 0.3); S.scene.add(g); let last = null, tx = 0, ty = 0, rubT = 0, wipes = 0, st = 'fly', told = 0, was2 = 0;
    const cell = () => { const [a, b, c, d] = ENDING.code; let n = 0, k = 0; for (let j = Math.floor(b * MH); j < d * MH; j++) for (let i = Math.floor(a * M); i < c * M; i++) { n++; if (data[(j * M + i) * 4] < 70) k++; } return k / n; };
    const tk = S.tick((dt, t) => { u.t.value = t; tx = lerp(tx, st === 'rub' && last ? clamp(last[0] * 0.5, -0.4, 0.4) : Math.sin(t * 0.9) * 0.07, 0.1); ty = lerp(ty, st === 'rub' && last ? clamp(last[1] * 0.5, -0.4, 0.4) : Math.sin(t * 1.3) * 0.05, 0.1); u.tilt.value.set(tx, ty); if (st !== 'fly') { g.rotation.y = tx * 0.5; g.rotation.x = -ty * 0.4; } if (st === 'rub' && was2 !== S.w + S.h * 9) { if (was2) g.scale.setScalar(size()); was2 = S.w + S.h * 9; } if (st === 'gone') S.untick(tk); });
    S.anim(0.55, (k) => { g.position.set(0, y0 + 7 * (1 - Math.pow(1 - k, 2)), 0.3 + k * 0.4); g.rotation.set(k * 7, k * 5, 0); }, () => {
      hold.add(g); g.visible = false; S.after(0.75, () => {
        g.visible = true; SND.whistle(false); const s = size(), up = S.w > S.h ? 0.02 : 0.05, yy = up * Z; C.lx = 0; S.anim(0.62, (k) => { const e = k * k; g.position.set(0, lerp(3.6, yy, e), -Z - 3 * (1 - e)); g.rotation.set((1 - k) * 2.4, (1 - k) * 3, (1 - k) * 0.7); g.scale.setScalar(s); dim.material.opacity = 0.6 * k; }, () => {
          SND.thud(2); SND.crack(); SND.buzz([80, 30, 60]); if (!calm) S.shake = 0.35; st = 'rub'; S.anim(0.35, (k) => { const b = Math.sin(k * PI) * 0.07; g.scale.set(s * (1 + b), s * (1 - b), s); }); S.hint('It is FROZEN! Rub the ice off with your finger!'); if (S.def.onFrozen) S.def.onFrozen(S); play(yy, s);
        });
      });
    });
    const local = (ray) => { const p = new T.Plane().setFromNormalAndCoplanarPoint(new T.Vector3(0, 0, 1).applyQuaternion(g.getWorldQuaternion(new T.Quaternion())), g.getWorldPosition(V3(0, 0, 0))), q = ray.intersectPlane(p, V3(0, 0, 0)); return q ? (g.worldToLocal(q), [q.x, q.y]) : null; };
    const wipe = (a, b, r) => { const steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.03)), R = r * M / W; let got = 0; for (let s = 1; s <= steps; s++) { const x = (lerp(a[0], b[0], s / steps) / W + 0.5) * M, y = (lerp(a[1], b[1], s / steps) / H + 0.5) * MH; for (let j = Math.max(0, Math.floor(y - R)); j <= Math.min(MH - 1, y + R); j++) for (let i = Math.max(0, Math.floor(x - R)); i <= Math.min(M - 1, x + R); i++) { const d = Math.hypot(i - x, j - y) / R; if (d > 1) continue; const p = (j * M + i) * 4, v = data[p], k = Math.pow(1 - d * d, 0.7) * 150; if (v > 0) { data[p] = Math.max(0, v - k); got += v - data[p]; } data[p + 1] = Math.min(255, data[p + 1] + 50); } } mask.needsUpdate = true; return got; };
    const play = (yy, s) => {
      S.phase = 'gate'; S.ui.meter('frost', 0, 1); let k = 0, was = 0;
      S.g = {
        hint: '', down(ray) { const q = local(ray); last = null; if (!q) return false; if (Math.abs(q[0]) < W / 2 + 0.1 && Math.abs(q[1]) < H / 2 + 0.1) { last = q; wipe(q, q, 0.1); } return true; }, up() { last = null; },
        move(ray) { const q = local(ray); if (!q) return; if (Math.abs(q[0]) > W / 2 + 0.12 || Math.abs(q[1]) > H / 2 + 0.12) { last = null; return; } const a = last || q, d = Math.hypot(q[0] - a[0], q[1] - a[1]), got = wipe(a, q, 0.105); last = q; if (d > 0.004) { wipes += d; const v = clamp(d * 9, 0.1, 1); if (got > 200) { SND.burst(0.05, 4200 + rnd(1500), 0.16 * v + 0.05, 'highpass'); SND.buzz(6, 0.05); if (Math.random() < 0.6) { const w = g.localToWorld(V3(q[0], q[1], 0.05)); S.bits(w, ['#ffffff', '#dff2ff', '#b9e0ff'], 2, 0.22, 0.7, 0.34); } } else if (S.t > rubT) { rubT = S.t + 0.13; SND.tone(1500 + d * 5000 + rnd(200), 0.07, 0.05, 'sine', 0, 2100 + d * 6000); } } },
        update() { k = cell(); if (Math.abs(k - was) > 0.004) { was = k; S.ui.meter('frost', k, 0.985); } if (k > 0.25 && told < 1) { told = 1; S.hint('There are MAGIC WORDS under there! Keep rubbing!'); } if (k > 0.7 && told < 2) { told = 2; S.hint('Nearly! Get the corners of the box!'); } if (k > 0.93) { const [a, b, c, d] = ENDING.code; for (let j = Math.floor(b * MH); j < d * MH; j++) for (let i = Math.floor(a * M); i < c * M; i++) { const p = (j * M + i) * 4; data[p] = Math.max(0, data[p] - 9); } mask.needsUpdate = true; } if (k >= 0.985) finish(yy, s); },
        auto() { const [a, b, c, d] = ENDING.code; let bi = null, bn = 0; for (let r = 0; r < 14; r++) { const y = lerp(b, d, (r + 0.5) / 14); let n = 0; for (let i = Math.floor(a * M); i < c * M; i++) if (data[(Math.floor(y * MH) * M + i) * 4] >= 70) n++; if (n > bn) { bn = n; bi = y; } } if (bi === null) return null; const sc = (x, y) => S.screen(g.localToWorld(V3((x - 0.5) * W, (y - 0.5) * H, 0))); g.updateWorldMatrix(true, false); return { pts: [sc(a, bi), sc(0.5, bi + 0.03), sc(c, bi)], t: 0.55, wait: 0.02 }; }
      };
    };
    const finish = (yy, s) => {
      S.g = null; S.phase = 'reveal'; st = 'free'; S.hint(''); S.ui.meter(null); SND.crack(); SND.buzz([50, 30, 120]); if (!calm) S.shake = 0.2; g.remove(rg, ...rim);
      /* the rest of the ice lets go */
      const pw = new T.Vector3(); for (let i = 0; i < 20; i++) { const p = out[(i * 3 + 1) % N1], sh = new T.Mesh(new T.TetrahedronGeometry(rnd(0.05, 0.12)), iceT); sh.renderOrder = 904; sh.position.set(p[0], p[1], 0.05); g.add(sh); const v = V3(p[0] * rnd(0.8, 2), p[1] * rnd(0.6, 1.6) + rnd(0.5, 1.4), rnd(0.2, 0.8)), w = V3(rnd(-9, 9), rnd(-9, 9), 0), a = sh.position.clone(); S.anim(1.1, (k) => { sh.position.set(a.x + v.x * k, a.y + v.y * k - 2.6 * k * k, a.z + v.z * k); sh.rotation.set(w.x * k, w.y * k, 0); sh.scale.setScalar(1 - k * k); }, () => g.remove(sh)); }
      S.anim(0.7, (k) => { u.melt.value = k; halo.material.opacity = 0.75 * k; }); S.after(0.1, () => { SND.sparkle(); SND.fanfare(); SND.cheer(); S.confetti(120); }); for (let i = 0; i < 8; i++) S.after(i * 0.12, () => { g.localToWorld(pw.set(rnd(-0.7, 0.7), rnd(-0.45, 0.45), 0.1)); S.bits(pw, ['#fff3b0', '#ffd95a', '#fff'], 5, 0.3, 0.2, 0.4); });
      S.hint('The magic words: ' + GIFT.code); S.anim(0.5, (k) => { g.scale.setScalar(s * (1 + 0.08 * Math.sin(k * PI))); });
      S.after(3.1, () => { S.hint(''); S.anim(0.6, (k) => { const e = k * k; g.position.set(0, yy - e * 0.5, -Z - e * 5); g.scale.setScalar(s * (1 - 0.45 * e)); g.rotation.z = e * 0.5; dim.material.opacity = 0.6 * (1 - k); halo.material.opacity = 0.75 * (1 - k); if (k > 0.7) pane.material.opacity = 1; }, () => { st = 'gone'; g.visible = false; hold.remove(dim); }); S.after(0.5, () => done(g)); });
    };
    return g;
  },

  /* ---------- the last of it: there is something IN there ---------- */
  /* While the last layer comes off the box will not sit still: a knock now and then, then rattles and little hops, more and more as the paper goes. lv: 0 to 1 */
  nerves(S, last) {
    let nx = 7, told = 0; S.tick((dt) => {
      const P = S.P; if (!P || S.opening || S.phase === 'reveal' || S.phase === 'done' || S.phase === 'wait' || S.busy || S.lock || S.night) return; const L = last(); if (!L && S.phase === 'gate') return;
      const a = P.area(), lv = !L ? 0.1 + 0.035 * (S.li || 0) : S.wave ? 0.3 + 0.3 * (1 - a) : 0.5 + 0.5 * clamp(1 - a / 0.7, 0, 1); nx -= dt; if (L && lv > 0.6 && !calm) P.box.position.x += rnd(-1, 1) * 0.012 * (lv - 0.5); if (nx > 0) return;
      nx = L ? lerp(3.6, 0.75, clamp((lv - 0.3) / 0.7, 0, 1)) * rnd(0.8, 1.25) : rnd(8, 13); ENDING.knock(S, lv); if (!L) return;
      const R = P.root, y0 = R.position.y, h = S.ptr ? 0.08 * lv : 0.06 + 0.34 * lv * lv; if (!R.userData.up) { R.userData.up = 1; S.anim(0.22 + h * 0.5, (k) => { if (S.P === P) R.position.y = y0 + Math.sin(k * PI) * h; }, () => { R.userData.up = 0; if (S.P !== P) return; R.position.y = y0; P.bump(0.8 + lv * 1.6); SND.thud(0.2 + lv * 0.7); if (h > 0.12) { S.kick(0, 0, 1.6 + lv); if (!calm) S.shake = Math.max(S.shake, 0.07 * lv); } }); }
      if (!S.wave) { const n = lv > 0.86 ? 3 : lv > 0.7 ? 2 : lv > 0.52 ? 1 : 0; if (n > told) { told = n; S.hint(['', '...Did the box just MOVE?', 'There is something IN there! Keep ripping!', 'It wants OUT! Nearly there!'][n]); if (n === 2) [...S.crew].forEach((c, i) => S.after(i * 0.07, () => hop(S, c, 0.25, 0.3))); } }
    });
  },
  knock(S, k) { S.P.bump(0.5 + k * 1.8); SND.thud(0.12 + 0.5 * k); if (k > 0.3) SND.rattle(); S.after(0.13, () => SND.thud(0.1 + 0.35 * k)); SND.buzz(k > 0.6 ? [25, 40, 35] : 14); },
  /* The paper is off. The box shakes, hops about the floor and thumps from the inside, a tap makes it worse, then it goes dead still for one breath,
     and the lid blows off in gold light with the ticket on its way out. o: under, inner, crew, first, second, third (what people say as it goes) */
  burst(S, o, then) {
    S.opening = 1; const P = S.P, { W, H, D } = P, c = S.crate(o.under, o.inner || '#8a1228', o.edge), L = S.lid = c.lid, R = P.root, nar = S.w < S.h, y0 = R.position.y, x0 = R.position.x, z0 = R.position.z, crew = (h) => (o.crew || []).forEach((m, i) => S.after(i * 0.06, () => hop(S, m, h, 0.35))), at = (s, f) => S.after(s, f);
    /* the light inside: a thin gold sliver under the lid while it is shut, a glowing hole once it is not */
    const slab = new T.Mesh(new T.BoxGeometry(W - 0.14, 0.16, D - 0.14), new T.MeshBasicMaterial({ color: '#ffcf4a', toneMapped: false })), holeT = tex(256, 256, (g) => { g.fillStyle = '#7a3a06'; g.fillRect(0, 0, 256, 256); const q = g.createRadialGradient(128, 128, 8, 128, 128, 170); q.addColorStop(0, '#fffbe0'); q.addColorStop(0.35, '#ffe07a'); q.addColorStop(0.75, '#f0a224'); q.addColorStop(1, '#9c4d0a'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }), hole = new T.Mesh(new T.PlaneGeometry(W - 0.12, D - 0.12), new T.MeshBasicMaterial({ map: holeT, toneMapped: false })); slab.position.y = H / 2 - 0.09; hole.rotation.x = -PI / 2; hole.position.y = H / 2 - 0.36; hole.visible = false; c.group.add(slab, hole);
    const C = { c, lx: 0, ly: 0, lift: 0, rattle: 0, w: { front: 0, back: 0, left: 0, right: 0 }, off: 0 }, ly = L.position.y; let tilt = 0, side = 1, vl = 0;
    const tk = S.tick((dt, t) => {
      if (C.off) return S.untick(tk); vl += (-C.lift * 260 - vl * 13) * dt; C.lift = Math.max(0, C.lift + vl * dt); if (C.lift === 0 && vl < -0.6) { SND.burst(0.03, 1300, 0.12); vl = -vl * 0.25; } const r = C.rattle ? Math.abs(Math.sin(t * 43)) * 0.05 * C.rattle : 0; L.position.y = ly + C.lift + r; L.rotation.z = tilt * Math.min(1, C.lift * 5) + (C.rattle ? Math.sin(t * 37) * 0.02 * C.rattle : 0); L.rotation.x = tilt * 0.4 * Math.min(1, C.lift * 5);
      for (const n in C.w) { C.w[n] *= Math.exp(-9 * dt); const v = C.w[n] * 0.085; if (n === 'front') c.front.rotation.x = v; else if (n === 'back') c.back.rotation.x = -v; else c[n].rotation.z = n === 'right' ? -v : v; } if (C.rattle && !calm) P.box.position.x += rnd(-1, 1) * 0.022 * C.rattle; if (S.pblob) { S.pblob.position.x = R.position.x; S.pblob.position.z = R.position.z; S.pblob.position.y = (R.position.y - y0); }
    });
    const thump = (k) => { const n = pick(['front', 'front', 'left', 'right']); C.w[n] = 0.6 + k * 0.6; vl = 1.4 + k * 2.2; tilt = rnd(0.05, 0.13) * (side = -side); P.bump(1 + k * 2.2); SND.thud(0.45 + k * 0.7); SND.rattle(); SND.buzz(20 + k * 40); if (k > 0.5) S.bits(V3(R.position.x + side * W * 0.4, R.position.y + H / 2 + 0.05, R.position.z + D * 0.4), ['#ffd95a', '#fff3b0'], 3, 0.6, 0.5, 0.6); };
    let air = 0; const bounce = (x, z, h, spin = 0, done) => { if (air) return; air = 1; const a = R.position.x, b = R.position.z, ya = S.yaw, T0 = 0.26 + h * 0.42, lean = clamp((a - x) * 0.55 + rnd(-0.12, 0.12), -0.42, 0.42) * Math.min(1, h * 2.6); S.yawTo = null; S.yawV = 0; SND.boing(); S.anim(T0, (k) => { R.position.set(lerp(a, x, k), y0 + Math.sin(k * PI) * h, lerp(b, z, k)); R.rotation.z = lean * Math.sin(k * PI) * (k < 0.5 ? 1 : 1 - (k - 0.5) * 1.2); R.rotation.x = lean * 0.45 * Math.sin(k * TAU); if (spin) S.yaw = ya + spin * smooth(k); }, () => { air = 0; R.rotation.x = R.rotation.z = 0; R.position.y = y0; P.bump(2.6 + h * 3); vl = 1.2 + h * 3; tilt = rnd(0.05, 0.12) * (side = -side); SND.thud(0.7 + h); SND.buzz(30); S.kick(x, z, 1.7); if (!calm) S.shake = Math.max(S.shake, 0.06 + h * 0.14); done && done(); }); };
    SND.hush(true); S.hint(''); S.pitchTo = 0.24; S.lookAt = R.position.y + (nar ? 0.42 : 0.5);
    at(0.7, () => thump(0.1)); at(1.35, () => { thump(0.35); S.hint('...What is IN there?'); o.first && o.first(); }); at(2.1, () => { thump(0.5); at(0.16, () => thump(0.4)); at(0.32, () => thump(0.6)); });
    at(2.9, () => {
      S.hint('It is bouncing! Tap it!'); o.second && o.second(); crew(0.3); let n = 0, idle = 0, busy = 0.4, nb = 0, dir = 1; const X = nar ? 0.26 : 0.75, need = 3; bounce(X * 0.6, z0 + 0.1, 0.3, 0.3);
      const wild = () => {
        S.g = null; S.phase = 'reveal'; S.hint(''); C.rattle = 1; SND.drum(26, 0.07); SND.buzz([60, 30, 60, 30, 60, 30, 60, 30, 200]); crew(0.5); let k = 0; const go = () => { k++; if (k < 5) { dir = -dir; const again = () => (air ? at(0.03, again) : bounce(x0 + dir * X * (1 - k * 0.15), z0 + rnd(-0.1, 0.2), 0.34 + k * 0.07, k % 2 ? dir * PI / 2 : -dir * 0.4, go)); again(); } else { const home = () => { if (air) return at(0.03, home); const to = S.near(nar ? 0.16 : 0.24); bounce(x0, z0, 0.62, to - S.yaw, still); }; home(); } }; go();
      };
      /* one breath of nothing at all. Then */
      const still = () => { C.rattle = 0; vl = 0; C.lift = 0; for (const q in C.w) C.w[q] = 0; at(0.28, () => { P.wob = P.wobV = P.sq = P.sqV = 0; S.shake = 0; }); S.hint('...'); at(1.45, blow); };
      const blow = () => {
        S.hint(''); C.off = 1; L.rotation.set(0, 0, 0); slab.visible = false; hole.visible = true; for (const q in C.w) { const g = c[q], ax = q === 'front' || q === 'back' ? 'x' : 'z', s = q === 'front' || q === 'left' ? 1 : -1; S.anim(0.5, (k) => { g.rotation[ax] = s * 0.13 * Math.sin(Math.min(1, k * 1.0) * PI) * (1 - k * 0.5); }); }
        SND.boom(); SND.pop(); SND.crack(); SND.whistle(true); SND.fanfare(); SND.buzz([260, 40, 120]); if (!calm) S.shake = 0.55; P.bump(5); crew(0.95); S.kick(x0, z0, 4);
        const top = V3(x0, y0 + H / 2 + 0.15, z0); for (let i = 0; i < 3; i++) at(i * 0.08, () => S.bits(top, ['#ffd95a', '#fff3b0', '#fff', '#ffb52e'], 34, 2.6)); S.confetti(60, 3, ['#ffd95a', '#fff3b0', '#ffb52e', '#fff']);
        /* the lid is gone, straight up, turning over */
        const s = rnd() < 0.5 ? -1 : 1; S.anim(0.85, (k) => { L.position.set(s * k * 0.9, ly + 8.5 * (1 - Math.pow(1 - k, 1.7)), -k * 0.8); L.rotation.set(-k * 6, k * 2, s * k * 7); }, () => { L.visible = false; });
        const beam = new T.Mesh(new T.CylinderGeometry(1.75, 0.95, 5.4, 40, 1, true), new T.MeshBasicMaterial({ color: '#ffd873', transparent: true, opacity: 0, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, map: tex(4, 64, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#000'); q.addColorStop(0.55, '#777'); q.addColorStop(1, '#fff'); g.fillStyle = q; g.fillRect(0, 0, w, h); }) })); beam.material.map.wrapS = beam.material.map.wrapT = T.ClampToEdgeWrapping; beam.position.y = H / 2 + 2.6; beam.scale.set(W / 2.2, 1, D / 2.2); P.box.add(beam); S.beam = beam; const li = S.lamp('#ffcf70', 0, 9, 1.6); li.position.set(0, H * 0.7, 0); P.box.add(li); S.anim(3, (k) => { const v = k < 0.06 ? k / 0.06 : lerp(1, 0.07, smooth((k - 0.06) / 0.94)); beam.material.opacity = 0.58 * v; li.intensity = 38 * Math.max(v, 0.14); });
        const glow = S.glow('#ffe08a', 0.1, x0, y0 + H / 2 + 0.3, z0 + 0.2, 1); S.anim(0.6, (k) => { glow.scale.setScalar(0.1 + 5.4 * Math.sin(k * PI)); }, () => S.scene.remove(glow));
        ENDING.frozen(S, C, () => { /* and it came down again somewhere: it leans on the side of the box from now on */ L.visible = true; L.position.set(W / 2 + 0.3, -H / 2 + D * 0.0 + 0.97, -0.1); L.rotation.set(0, 0, -1.3); SND.hush(false); then(C); });
      };
      const poke = () => { n++; idle = 0; busy = 0.5; thump(0.6 + n * 0.2); S.bits(V3(R.position.x + rnd(-0.5, 0.5), y0 + H / 2 + 0.2, R.position.z + 0.9), ['#ffd95a', '#fff', '#ffb52e'], 10, 1.3); if (n >= need) return wild(); dir = -dir; const go = () => (S.g && air ? at(0.03, go) : bounce(x0 + dir * X * (0.6 + 0.3 * n), z0 + 0.15, 0.4 + n * 0.16, dir * PI / 2, () => crew(0.25))); go(); S.hint(['', 'Something wants OUT! Tap it again!', 'It is going WILD! One more!'][n]); if (n === 2 && o.third) o.third(); };
      at(0.5, () => { S.phase = 'gate'; S.g = { hint: '', down: (ray) => { if (busy > 0) return true; if (ray.distanceToPoint(R.position.clone().add(V3(0, 0.1, 0))) > 1.6) return false; poke(); return true; }, up() { }, move() { }, update: (dt) => { idle += dt; busy -= dt; nb -= dt; if (nb < 0 && !air) { nb = rnd(0.55, 0.8) - n * 0.08; if (Math.random() < 0.35) thump(0.3 + n * 0.2); else { dir = -dir; bounce(x0 + dir * X * rnd(0.3, 1), z0 + rnd(-0.05, 0.25), rnd(0.2, 0.36) + n * 0.12, dir * rnd(0.1, 0.5)); } } if (idle > 4.2) poke(); }, auto: () => { const [x, y] = S.screen(R.position.clone().add(V3(0, 0.1, 0))); return { pts: [[x, y], [x + 1, y]], t: 0.08, wait: 0.9 }; } }; });
    });
    return C;
  },

  /* ---------- pictures ---------- */
  /* a picture of the scene as it stands, through another camera: w x h, handed back as a canvas */
  snap(S, w, h, cam, before, after) {
    const R = S.r, pr = R.getPixelRatio(), el = R.domElement; before && before(); S.cam.visible = false; R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); S.scene.updateMatrixWorld(); R.toneMapping = S.def.vivid ? T.NoToneMapping : T.ACESFilmicToneMapping; R.render(S.scene, cam); const c = canvas(w, h, (g) => { g.drawImage(el, 0, 0, w, h); }); after && after(); S.cam.visible = true; R.setPixelRatio(pr); R.setSize(S.w, S.h, false); return c;
  },
  /* a camera that has been moved, spun and dropped: the same picture, smeared */
  blurry(c, amt = 0.06) { return canvas(c.width, c.height, (g, w, h) => { g.drawImage(c, 0, 0); for (let i = 1; i <= 10; i++) { g.globalAlpha = 1 / (i + 1); const k = i / 10 * amt; g.save(); g.translate(w / 2, h / 2); g.rotate(k * 0.9); g.translate(-w / 2 + k * w * 1.4, -h / 2 + k * h * 0.5); g.drawImage(c, -w * 0.03, -h * 0.03, w * 1.06, h * 1.06); g.restore(); } g.globalAlpha = 1; }); },
  soft(c, k = 14) { const s = canvas(Math.max(8, c.width / k | 0), Math.max(8, c.height / k | 0), (g, w, h) => { g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, w, h); }); return canvas(c.width, c.height, (g, w, h) => { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, w, h); }); },
  /* Mom's thumb, far too close to the lens. x, y: where its tip is, s: how wide */
  thumb(c, x, y, s, rot) {
    const t = canvas(c.width, c.height, (g) => {
      g.translate(x, y); g.rotate(rot); g.scale(s, s); const q = g.createLinearGradient(-0.6, 0, 0.6, 0); [[0, '#8a4f30'], [0.16, '#c07e58'], [0.42, '#e2a67e'], [0.62, '#d9966d'], [0.88, '#a9653f'], [1, '#6f3c22']].forEach(([a, b]) => q.addColorStop(a, b)); g.fillStyle = q; g.beginPath(); g.moveTo(-0.5, 0.55); g.bezierCurveTo(-0.56, 0.06, -0.36, -0.12, 0, -0.12); g.bezierCurveTo(0.36, -0.12, 0.56, 0.06, 0.5, 0.55); g.bezierCurveTo(0.47, 0.95, 0.6, 1.3, 0.66, 4); g.lineTo(-0.66, 4); g.bezierCurveTo(-0.6, 1.3, -0.47, 0.95, -0.5, 0.55); g.fill();
      /* light through the skin at the tip, knuckle folds, the print */
      let r = g.createRadialGradient(-0.05, 0.12, 0.02, 0, 0.2, 0.55); r.addColorStop(0, 'rgba(255,190,160,.75)'); r.addColorStop(1, 'rgba(255,170,140,0)'); g.fillStyle = r; g.fillRect(-1, -0.4, 2, 1.4); g.strokeStyle = 'rgba(120,56,30,.2)'; g.lineWidth = 0.022; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(0, 0.36, 0.05 + i * 0.043, 0.07 + i * 0.05, 0.12, 0, TAU); g.stroke(); } g.lineWidth = 0.035; for (const k of [1.12, 1.2, 2.2]) { g.beginPath(); g.moveTo(-0.46, k); g.quadraticCurveTo(0, k + 0.13, 0.46, k - 0.02); g.stroke(); }
    });
    return canvas(c.width, c.height, (g, w, h) => { g.drawImage(c, 0, 0); g.save(); g.globalAlpha = 0.5; g.drawImage(ENDING.soft(t, 34), 0, 0); g.restore(); g.drawImage(ENDING.soft(t, 9), 0, 0); });
  },
  /* a small print that drops into the corner of the screen between waves. pic: canvas, says: words written on it */
  polaroid(S, pic, says, secs = 2.6) {
    const c = canvas(512, 600, (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9e2d2'; g.fillRect(0, h - 5, w, 5); const s = Math.max(456 / pic.width, 430 / pic.height), W = 456 / s, H = 430 / s; g.drawImage(pic, (pic.width - W) / 2, (pic.height - H) / 2, W, H, 28, 28, 456, 430); g.fillStyle = 'rgba(255,240,200,.12)'; g.fillRect(28, 28, 456, 430); g.fillStyle = '#33292b'; g.textAlign = 'center'; let px = 60; g.font = '700 ' + px + 'px "Pixelify Sans",monospace'; const m = g.measureText(says).width; if (m > 450) g.font = '700 ' + (px * 450 / m | 0) + 'px "Pixelify Sans",monospace'; g.fillText(says, w / 2, 545); }), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    const nar = S.w < S.h, m = new T.Mesh(new T.PlaneGeometry(512 / 600, 1), new T.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false })), Z = 3; m.renderOrder = 890; if (!S.cam.parent) S.scene.add(S.cam); S.cam.add(m); const vh = 2 * Z * Math.tan(S.cam.fov * PI / 360), vw = vh * S.cam.aspect, s = nar ? vw * 0.37 : vh * 0.42, x = nar ? vw / 2 - s * 0.5 : vw / 2 - s * 0.62 - (S.h < 500 ? vw * 0.07 : 0), y = nar ? -vh * 0.15 : -vh * 0.12;
    m.scale.setScalar(s); m.position.set(x, vh, -Z); SND.burst(0.35, 900, 0.25); S.anim(0.4, (k) => { const e = 1 - Math.pow(1 - k, 3); m.position.set(x, lerp(vh * 0.9, y, e), -Z); m.rotation.z = lerp(0.9, 0.1, e); }, () => { SND.thud(0.5); S.after(secs, () => S.anim(0.45, (k) => { m.position.y = y - k * k * vh; m.rotation.z = 0.1 - k * 1.2; }, () => { S.cam.remove(m); t.dispose(); m.material.dispose(); })); });
  },
  flash(S, mid) { const m = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 1, depthTest: false, toneMapped: false })); m.renderOrder = 990; m.position.z = -1; if (!S.cam.parent) S.scene.add(S.cam); S.cam.add(m); SND.burst(0.05, 5200, 0.6, 'highpass'); SND.burst(0.09, 1800, 0.5, 'bandpass', 0.07); SND.tone(3200, 0.5, 0.05, 'sine', 0.05, 6400); mid && mid(); S.anim(0.5, (k) => { m.material.opacity = 1 - k * k; }, () => { S.cam.remove(m); }); },
  /* Mom's phone looks for faces: corner marks, and a yellow square that jumps from one to the next and never quite settles */
  finder(S, who, secs) {
    const Z = 2, vh = 2 * Z * Math.tan(S.cam.fov * PI / 360), vw = vh * S.cam.aspect, g = new T.Group(), pl = (w, h, f, o) => { const t = tex(w, h, f); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false, fog: false })); m.renderOrder = o; g.add(m); return m; }, k = 768 / Math.max(vw, vh), cw = Math.round(vw * k), ch = Math.round(vh * k);
    const fr = pl(cw, ch, (q) => { const a = cw * 0.05, t = ch * (cw < ch ? 0.25 : 0.16), b = ch * (cw < ch ? 0.77 : 0.88), l = Math.min(cw, ch) * 0.1; q.lineCap = 'round'; for (const [c, w] of [['rgba(0,0,0,.45)', 11], ['#fff', 6]]) { q.strokeStyle = c; q.lineWidth = w; for (const [x, y, sx, sy] of [[a, t, 1, 1], [cw - a, t, -1, 1], [a, b, 1, -1], [cw - a, b, -1, -1]]) { q.beginPath(); q.moveTo(x + sx * l, y); q.lineTo(x, y); q.lineTo(x, y + sy * l); q.stroke(); } } }, 944), sq = pl(128, 128, (q) => { for (const [c, w] of [['rgba(0,0,0,.55)', 17], ['#ffe23a', 10]]) { q.strokeStyle = c; q.lineWidth = w; for (const [x, y, sx, sy] of [[14, 14, 1, 1], [114, 14, -1, 1], [14, 114, 1, -1], [114, 114, -1, -1]]) { q.beginPath(); q.moveTo(x + sx * 30, y); q.lineTo(x, y); q.lineTo(x, y + sy * 30); q.stroke(); } } }, 945);
    fr.scale.set(vw, vh, 1); g.position.z = -Z; if (!S.cam.parent) S.scene.add(S.cam); S.cam.add(g); let i = -1, t = 0, nx = 0, pop = 0; const at = (m) => { const y = m.userData.name === 'mom' ? 1.35 : 1.5, [x, z] = S.screen(m.getWorldPosition(V3(0, 0, 0)).add(V3(0, y, 0.3))); return [(x / S.w - 0.5) * vw, (0.5 - z / S.h) * vh]; }, tk = S.tick((dt) => { t += dt; nx -= dt; pop = Math.max(0, pop - dt * 5); if (nx <= 0) { nx = 0.48; i = (i + 1) % who.length; pop = 1; SND.tone(1760, 0.05, 0.09, 'sine'); hop(S, who[i], 0.16, 0.24); } const [x, y] = at(who[i]), s = Math.min(vw, vh) * 0.24 * (1 + 0.45 * pop); sq.position.set(x, y, 0.001); sq.scale.setScalar(s); if (t >= secs) { S.untick(tk); S.cam.remove(g); for (const m of [fr, sq]) { m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); } } });
  },
  /* a photo over the whole screen */
  show(S, pic) {
    const t = new T.CanvasTexture(pic); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; const Z = 2, vh = 2 * Z * Math.tan(S.cam.fov * PI / 360), vw = vh * S.cam.aspect, g = new T.Group(), a = pic.width / pic.height, W = Math.min(vw, vh * a), H = W / a, px = (vw - W) / vw > 0.25 ? (vw - W) * 0.2 : 0, py = -(vh - H) * 0.02;
    /* it is Mom's phone: the picture, the button, and hardly any battery */
    const U = 1100, cw = Math.round(vw > vh ? U : U * vw / vh), ch = Math.round(cw * vh / vw), k = Math.min(cw, ch), u = canvas(cw, ch, (q) => {
      q.fillStyle = '#0a0b10'; q.fillRect(0, 0, cw, ch); const x1 = cw / 2 + px / vw * cw + W / vw * cw / 2, y1 = ch / 2 - py / vh * ch + H / vh * ch / 2, tall = ch - y1 > cw - x1, cx = tall ? cw / 2 : (x1 + cw) / 2, cy = tall ? (y1 + ch) / 2 : ch / 2, r = Math.min(k * 0.085, (tall ? ch - y1 : cw - x1) * 0.36);
      if (r > 30) { q.strokeStyle = '#fff'; q.lineWidth = r * 0.16; q.beginPath(); q.arc(cx, cy, r, 0, TAU); q.stroke(); q.fillStyle = '#fff'; q.beginPath(); q.arc(cx, cy, r * 0.76, 0, TAU); q.fill(); const s = r * 1.5, d = r * 3.2; q.save(); rr(q, (tall ? cx - d : cx) - s / 2, (tall ? cy : cy + d) - s / 2, s, s, s * 0.18); q.clip(); q.drawImage(pic, 0, 0, pic.width, pic.height, (tall ? cx - d : cx) - s * a / 2, (tall ? cy : cy + d) - s / 2, s * a, s); q.restore();
        const bx = tall ? cx + d - s * 0.5 : cx - s * 0.5, by = (tall ? cy : cy - d) - s * 0.24; q.strokeStyle = '#ff5566'; q.lineWidth = s * 0.06; rr(q, bx, by, s * 0.9, s * 0.48, s * 0.1); q.stroke(); q.fillStyle = '#ff5566'; q.fillRect(bx + s * 0.92, by + s * 0.14, s * 0.09, s * 0.2); q.fillRect(bx + s * 0.08, by + s * 0.09, s * 0.1, s * 0.3); q.font = '700 ' + s * 0.33 + 'px Nunito,system-ui,sans-serif'; q.textAlign = 'center'; q.fillText('1%', bx + s * 0.54, by + s * 0.36); }
    }), ut = new T.CanvasTexture(u); ut.colorSpace = T.SRGBColorSpace; ut.generateMipmaps = false; ut.minFilter = T.LinearFilter;
    const flat = (w, h, map, o) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, depthTest: false, toneMapped: false, transparent: true })); m.renderOrder = o; return m; }, p = flat(W, H, t, 951), b = flat(vw, vh, ut, 950); p.position.set(px, py, 0); g.add(b, p); g.position.z = -Z; if (!S.cam.parent) S.scene.add(S.cam); S.cam.add(g); S.poked = () => { SND.boing(); S.anim(0.45, (k) => { p.rotation.z = Math.sin(k * 16) * 0.022 * (1 - k); }); }; return { g, off: () => { S.poked = null; S.cam.remove(g); t.dispose(); ut.dispose(); } };
  },
  /* everybody where they stand for a photo. n: narrow screen. Kinan is only ever seen in the pictures, because he is the one playing */
  pose(S, n, mom, o = {}) {
    const f = S.folk, keep = [], put = (m, x, y, z, s, ry = 0) => { if (!m) return; keep.push([m, m.position.clone(), m.rotation.clone(), m.scale.clone(), m.visible]); m.visible = true; m.position.set(x, y, z); m.rotation.set(0, ry, 0); if (s) m.scale.setScalar(s); m.userData.legs && m.userData.legs.forEach((l) => { l.rotation.x = 0; }); };
    if (!f.KINAN) { const k = puppet(S, 'kinan', 0, 0, 0.075, true); k.visible = false; S.kinan = k; }
    /* wide: one row beside the box. Narrow: Dad, Shad and Annie stand on the couch behind the others */
    for (const [w, x, y, z, s] of n ? [['DAD', -1.5, 1.36, -2.3, 0.105], ['ANNIE', 1.16, 1.3, -2.3, 0.1], ['MOM', -1.72, 0, 0.1, 0.09], ['SHAD', 0.02, 1.42, -2.45, 0.104], ['CHENOA', 1.85, 0, 0.2, 0.1]] : [['DAD', -3.02, 0, -0.35, 0.1], ['MOM', -2, 0, -0.1, 0.095], ['SHAD', 0.5, 0.98, -2.45, 0.108], ['ANNIE', 3.05, 0, 0.1, 0.097], ['CHENOA', 1.95, 0, -0.1, 0.104]]) put(f[w], x, y, z, s, -x * 0.09); if (!mom) f.MOM.visible = false; const lid = S.lid && S.lid.visible; if (lid) S.lid.visible = false; /* it would lean right across somebody */
    put(S.kinan, n ? -0.72 : -0.8, 0, 1.5, 0.078, 0.1); if (S.catIn) put(S.cat, S.catIn[0], S.catIn[1], S.catIn[2], 0.068, 0); else put(S.cat, 0.12, 0, 1.75, 0.05, 0); put(S.dog, n ? 0.6 : 0.6, 0, 1.9, 0.046, PI); if (S.carry) S.carry(null);
    const y0 = S.P.root.rotation.y, vis = S.scraps.map((s) => s.m.visible); /* no torn paper in front of the pets */ S.scraps.forEach((s) => { const p = s.m.position; if (p.z > 0.4 && p.z < 4.4 && Math.abs(p.x) < 1.9) s.m.visible = false; }); S.P.root.rotation.y = n ? 0.1 : -0.1; return () => { for (const [m, p, r, s, v] of keep) { m.position.copy(p); m.rotation.copy(r); m.scale.copy(s); m.visible = v; } S.P.root.rotation.y = y0; if (lid) S.lid.visible = true; S.scraps.forEach((s, i) => { s.m.visible = vis[i]; }); };
  },
  shotCam(a) { const c = new T.PerspectiveCamera(30, a, 0.1, 120), w = a < 1 ? 5.3 : 7.7, half = Math.tan(15 * PI / 180), d = Math.max(w / 2 / (half * a), (a > 1.6 ? 4.5 : 3.9) / 2 / half); c.position.set(0, a < 1 ? 2.6 : 2.4, d); c.lookAt(0, a < 0.7 ? 1.95 : a < 1 ? 1.5 : a > 1.6 ? 1.2 : 1.38, 0); return c; },
  /* the joke, then the card. Timing is everything here: seconds are from the first flash */
  photos(S, done) {
    const ticket = ENDING.ticketTex(false);
    const n = S.w < S.h, a = n ? 0.92 : 4 / 3, W = n ? 1000 : 1280, H = Math.round(W / a), say = (w, t, c, s) => S.say(w, t, c, s), tk = new T.Mesh(new T.PlaneGeometry(0.9, 0.6), new T.MeshBasicMaterial({ map: ticket, side: T.DoubleSide, toneMapped: false })); tk.visible = false; S.scene.add(tk);
    const take = (w, h, mom) => { const nn = w / h < 1, c = ENDING.shotCam(w / h); let back; const li = S.fill && [S.fill.intensity, S.hemi.intensity], F = S.scene.fog, fa = F && [F.near, F.far]; return ENDING.snap(S, w, h, c, () => { /* the camera's flash */ if (li) { S.fill.intensity = 1.5; S.hemi.intensity *= 1.25; if (F) { F.near = 900; F.far = 1000; } } back = ENDING.pose(S, nn, mom); if (S.beam) S.beam.visible = false; /* it would bleach whoever stands behind it */ tk.visible = true; const k = S.kinan.position; tk.position.set(k.x + 0.05, 2.02, k.z + 0.05); tk.rotation.z = 0.1; S.im.visible = false; }, () => { back(); if (li) { [S.fill.intensity, S.hemi.intensity] = li; if (F) [F.near, F.far] = fa; } if (S.beam) S.beam.visible = true; tk.visible = false; S.im.visible = true; }); };
    let one, two; S.pitchTo = 0.2;
    /* the box keeps glowing: gold dust drifts up out of it */
    { const R = S.P.root.position; let q = 0; const tk2 = S.tick((dt) => { if (S.phase === 'done') return S.untick(tk2); q -= dt; if (q > 0) return; q = 0.11; S.bits(V3(R.x + rnd(-0.7, 0.7), R.y + S.P.H / 2 - 0.1, R.z + rnd(-0.6, 0.6)), ['#ffd95a', '#fff3b0', '#ffb52e'], 1, 0.35, -0.12, 0.5); }); }
    say('MOM', "Okay, you won. You won. Here's the gift.", 'm_youwon', 3.6); S.after(3.9, () => { S.carry && S.carry('cam'); say('MOM', 'Wait, wait, wait! PICTURE! Everybody say cheese!', 'm_picture', 4.4); const m = S.folk.MOM; if (n && Math.abs(m.position.x) > 1.3) move(S, m, Math.sign(m.position.x) * 1.22, 1.25, 0.55); else hop(S, m, 0.5, 0.35); S.after(0.9, () => ENDING.finder(S, [...S.crew], 3.1)); });
    S.after(7.9, () => { let p; ENDING.flash(S, () => { const c = take(W, H, false), cam = ENDING.shotCam(W / H); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); const at = (x, y, z) => { const q = V3(x, y, z).project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }, tip = at(n ? -0.3 : -0.35, 2.05, 1.5), wide = at(1.1, 1, 1)[0] - at(-1.2, 1, 1)[0]; one = ENDING.thumb(c, tip[0], tip[1], wide * (n ? 0.95 : 0.98), n ? 0.12 : 0.2); S.pic1 = one; p = ENDING.show(S, one); SND.hush(true); });
      S.after(1.7, () => { say('DAD', "Honey, that's your thumb.", 'd_thumb', 2.1); });
      S.after(4.1, () => { say('MOM', 'Oh, what did I do?', 'm_whatdid', 1.8); });
      S.after(6, () => { say('MOM', 'One more. Nobody move!', 'm_onemore', 1.8); const r = p.g; S.anim(0.5, (k) => { r.position.y = -k * k * 2.6; r.rotation.z = -k * 0.5; }, () => p.off()); });
      /* "Nobody move!" So the cat moves */
      S.after(6.5, () => { const c = S.cat, p0 = c.position.clone(), r0 = c.rotation.y, R = S.P.root.position, H1 = R.y + S.P.H / 2, to = S.catIn = [R.x + (n ? 0.42 : 0.5), H1 - 0.2, R.z + 0.45]; SND.boing(); S.anim(0.62, (k) => { c.position.set(lerp(p0.x, to[0], k), lerp(p0.y, to[1], k) + Math.sin(k * PI) * 1.35, lerp(p0.z, to[2], k)); c.rotation.y = r0 + (TAU - r0) * k; c.rotation.x = -Math.sin(k * PI) * 0.4; }, () => { c.rotation.set(0, 0, 0); S.P.bump(1.4); SND.thud(0.5); [...S.crew].forEach((f, i) => S.after(i * 0.07, () => hop(S, f, 0.25, 0.3))); say('CHENOA', 'Every single year. The cat gets the box.', 'c_catbox', 2.5); }); });
      S.after(10, () => { let q; ENDING.flash(S, () => { two = S.pic2 = take(W, H, true); S.pic3 = take(1200, 900, true); q = ENDING.show(S, two); SND.hush(false); SND.sparkle(); }); S.after(0.9, () => { say('MOM', 'Oh. Look at that. That one is a keeper.', 'm_keeper', 2.6); });
        S.after(4.3, () => { const c = S.card = ENDING.card(S.pic3); SND.fanfare(); S.phase = 'done'; S.ui.card(c, () => { q.off(); }); S.after(0.3, () => { SND.voice('s_note').then((d) => { if (!d) SND.voice('shad_love'); }); }); done && done(); }); });
    });
  },
  /* the card: flat, easy to read on a phone, and with no code on it */
  card(pic) {
    return canvas(1200, 1560, (g, w, h) => {
      const PX = '"Pixelify Sans",monospace'; g.fillStyle = '#7d1526'; g.fillRect(0, 0, w, h); for (let i = -20; i < 60; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; g.beginPath(); g.moveTo(i * 60, 0); g.lineTo(i * 60 + 60, 0); g.lineTo(i * 60 - 500, h); g.lineTo(i * 60 - 560, h); g.fill(); }
      /* holly and lights in big square pixels, all the way round */
      const b = (x, y, c, s = 12) => { g.fillStyle = c; g.fillRect(x, y, s, s); }, L = ['#ffd04a', '#52dd72', '#4aa3ff', '#ff7a8a'], wire = (x, y) => b(x, y, '#1f5a36'); for (let x = 24; x < w - 24; x += 12) { wire(x, 24 + ((x / 12 | 0) % 8 > 3 ? 12 : 0)); wire(x, h - 48 + ((x / 12 | 0) % 8 > 3 ? 12 : 0)); } for (let y = 24; y < h - 36; y += 12) { wire(24 + ((y / 12 | 0) % 8 > 3 ? 12 : 0), y); wire(w - 48 + ((y / 12 | 0) % 8 > 3 ? 12 : 0), y); }
      const bulb = (x, y, c) => { b(x, y, c, 24); b(x + 3, y + 3, '#fff', 7); }; let k = 0; for (let x = 60; x < w - 60; x += 96) { bulb(x, 36, L[k++ % 4]); bulb(x, h - 62, L[k % 4]); } for (let y = 130; y < h - 100; y += 96) { bulb(34, y, L[k++ % 4]); bulb(w - 60, y, L[k % 4]); }
      g.fillStyle = '#fff8e7'; g.fillRect(84, 92, w - 168, h - 184); g.fillStyle = 'rgba(60,20,10,.12)'; g.fillRect(84, h - 100, w - 168, 8);
      const W = 960, H = 720; g.save(); g.translate(w / 2, 520); g.rotate(-0.012); g.fillStyle = 'rgba(40,15,10,.28)'; g.fillRect(-W / 2 - 14, -H / 2 - 8, W + 40, H + 42); g.fillStyle = '#fff'; g.fillRect(-W / 2 - 20, -H / 2 - 20, W + 40, H + 40); g.drawImage(pic, -W / 2, -H / 2, W, H); g.fillStyle = 'rgba(255,246,214,.72)'; for (const s of [-1, 1]) { g.save(); g.translate(s * (W / 2 - 8), -H / 2 - 6); g.rotate(s * 0.7); g.fillRect(-70, -19, 140, 38); g.restore(); } g.restore();
      g.textAlign = 'center'; g.fillStyle = '#a3122b'; let px = 88; g.font = '500 ' + px + 'px ' + PX; while (g.measureText(GIFT.hello).width > 960) g.font = '500 ' + (px -= 4) + 'px ' + PX; g.fillText(GIFT.hello, w / 2, 1024);
      g.fillStyle = '#33211c'; g.font = '700 53px Nunito,system-ui,sans-serif'; let y = 1118; for (const para of GIFT.note) { let line = ''; for (const wd of para.split(' ')) { if (g.measureText(line + wd).width > 850) { g.fillText(line.trim(), w / 2, y); y += 70; line = ''; } line += wd + ' '; } g.fillText(line.trim(), w / 2, y); y += 70; }
      g.fillStyle = '#1d5a36'; g.font = '700 70px ' + PX; g.fillText(GIFT.from, w / 2 - 40, y + 46); const f = face2d('shad'); g.imageSmoothingEnabled = false; g.drawImage(f, 0, 0, f.width, 13, w / 2 + 170, y - 34, f.width * 7, 91);
    });
  }
};
