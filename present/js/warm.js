/* Getting ready. The first time a phone meets a new kind of material it stops the picture to prepare it, and the present has about seventy of them.
   So all of them are prepared here, before he starts, on a second present nobody sees: nothing is left to prepare in the middle of the unwrapping. */
const WARM = {
  ready: null, done: false, off: false,
  
  start(R, def, w, h) { return this.ready || (this.ready = this.go(R, def, w, h).catch(() => { /* then the phone does it as it goes, like before */ }).then(() => { this.done = true; })); },
  async go(R, def, w, h) {
    const held = []; try { await this.all(R, def, w, h, held); } finally { for (const S of held) if (!S.dead) S.dispose(); }
  },
  async all(R, def, w, h, held) {
    const nap = () => new Promise((r) => setTimeout(r, 0)), hush = new Proxy({}, { get: () => () => { }, set: () => true }), music = SND.music;
    /* the same stage, with nobody to talk to and nothing remembered */
    const d = Object.create(def, { id: { value: 'warm' } }); Stage.sizeHint = [w, h]; let S; const song = SND.song; SND.music = () => { }; try { S = new Stage(R, hush, d); held.push(S); } finally { SND.music = music; SND.song = song; }
    await nap();
    const G = new T.Group(); S.scene.add(G); const flat = new T.PlaneGeometry(0.02, 0.02), lump = new T.BoxGeometry(0.02, 0.02, 0.02), put = (m, o = {}, g = flat) => { const q = m.isSpriteMaterial ? new T.Sprite(m) : new T.Mesh(g, m); if (m.isSpriteMaterial) q.scale.setScalar(0.02); q.castShadow = !!o.cast; q.receiveShadow = !!o.recv; G.add(q); return q; }, one = canvas(4, 4, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 4, 4); }), dot = tex(4, 4, (g) => { g.drawImage(one, 0, 0); });
    const show = async () => { S.scene.traverse((o) => { if (o.isLight) return; o.userData.fc = o.frustumCulled; o.frustumCulled = false; if (!o.visible) { o.visible = true; o.userData.wasOff = 1; } }); if (R.compileAsync && R.extensions.has('KHR_parallel_shader_compile')) await Promise.race([R.compileAsync(S.scene, S.cam), new Promise((r) => setTimeout(r, 3000))]); if (this.off) throw 0; S.draw(); S.scene.traverse((o) => { o.frustumCulled = o.userData.fc ?? true; if (o.userData.wasOff) { o.visible = false; o.userData.wasOff = 0; } }); await nap(); };
    S.step(0.016); const A = T.AdditiveBlending, D = T.DoubleSide, basic = (o) => new T.MeshBasicMaterial(o);
    /* 1. the small things: lights, signs, sparks, the pictures Mom takes */
    for (const map of [null, dot]) { put(basic({ map, transparent: true, depthTest: false, toneMapped: false })); put(basic({ map, transparent: true, depthTest: false, toneMapped: false, fog: false })); put(basic({ map, toneMapped: false })); put(basic({ map, transparent: true, blending: A, fog: false, toneMapped: false })); put(basic({ map, transparent: true, blending: A })); }
    put(basic({ fog: false, toneMapped: false })); put(basic({ transparent: true, fog: false })); put(basic({ map: dot, transparent: true, side: D, blending: A, toneMapped: false })); put(basic({ map: dot, side: D, toneMapped: false }));
    put(new T.SpriteMaterial({ map: dot, transparent: true, depthTest: false })); put(new T.SpriteMaterial({ map: dot, transparent: true, blending: A, fog: false })); for (const t of [false, true]) put(new T.MeshMatcapMaterial({ matcap: matcap('#e8a91e', '#fff0a8', '#7a4208'), transparent: t }));
    for (const o of [{ cast: 1 }, { cast: 1, recv: 1 }, {}]) put(new T.MeshLambertMaterial({ color: '#fff' }), o, lump);
    for (const map of [null, dot]) for (const side of [T.FrontSide, D]) for (const transparent of [false, true]) for (const recv of [0, 1]) if (!(transparent && !map)) put(std({ map, side, transparent }), { cast: 1, recv });
    await show();
    /* 2. every layer's paper, tape, strips and surprises */
    for (let li = 0; li < d.list.length; li++) {
      if (li) { S.g = null; S.gates.length = 0; const old = S.P; S.li = li; d.layer(S); old.dispose(); }
      const P = S.P, f = P.faces[0]; S.g = S.gates.shift() || S.g;
      for (const two of [0, 1]) { const g = flat.clone(), n = 4; g.setAttribute('muv', new T.Float32BufferAttribute(new Float32Array(n * 2), 2)); g.setAttribute('edge', new T.Float32BufferAttribute(new Float32Array(n).fill(1), 1)); for (const recv of [0, 1]) put(P.stripMat(two), { cast: 1, recv }, g); }
      await show();
    }
    /* 3. the box coming open, and the ticket in its block of ice */
    S.crate(cardboard('#e0a82e', question), '#8a1228').lid.visible = true; const u = { tk: { value: ENDING.ticketTex() }, fr: { value: ENDING.frostTex() }, nz: { value: NOISE }, m: { value: dot }, t: { value: 0 }, L: { value: V3(-0.5, 0.7, 0.8).normalize() }, tilt: { value: new T.Vector2(0, 0) }, melt: { value: 0 } }; put(this.ice = ENDING.iceMat(u)); put(this.edge = edgeMat(dot)); await show();
    R.initTexture(ENDING.ticketTex()); R.initTexture(ENDING.frostTex()); R.initTexture(ENDING.ticketTex(false)); await nap();
    
    if (d.warm) { d.warm(S); await show(); }
    /* and now: how fast is this device? The heaviest picture there is, a few times over, waiting for each one to be really finished */
    if (!GFX.set) { const g = R.getContext(), px = new Uint8Array(4), ms = []; for (let i = 0; i < 6; i++) { const t0 = performance.now(); if (d.warmStep) d.warmStep(S); const t1 = performance.now(); S.draw(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); ms.push([performance.now() - t0, t1 - t0]); await nap(); } const m = ms.slice(1).map((x) => x[0]).sort((a, b) => a - b)[2], c = ms.slice(1).map((x) => x[1]).sort((a, b) => a - b)[2]; GFX.ms = [m, c]; GFX.lv = m > 60 || c > 22 ? 2 : m > 30 || c > 11 ? 1 : 0; }
    /* these two stay, so that what was prepared for them stays too */
    G.traverse((o) => { if (o.material === this.ice || o.material === this.edge) o.material = null; }); G.children = G.children.filter((o) => o.material); if (d.warmKeep) d.warmKeep(S); S.dispose();
  }
};
