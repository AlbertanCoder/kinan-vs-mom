/* The stage: camera, light, fingers, flying paper, words on screen, and the reveal at the end. */
class Stage {
  constructor(renderer, ui, def) {
    Object.assign(this, { r: renderer, ui, def, t: 0, phase: 'start', yaw: def.yaw ?? 0.45, yawTo: null, yawV: 0, pitch: 0.27, pitchTo: null, scraps: [], bitsLive: [], timers: [], ticks: [], anims: [], gates: [], shake: 0, idle: 0, zoom: 1, look: V3(0, 0, 0), auto: false, dead: false, ptr: null, combo: 0 });
    sharedTextures(); [this.w, this.h] = Stage.sizeHint || [1280, 720];
    const s = this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(36, 1, 0.1, 120);
    this.hemi = new T.HemisphereLight('#fff', '#888', 1); s.add(this.hemi);
    const d = this.sun = new T.DirectionalLight('#fff', 2.4); d.position.set(3.4, 6.5, 4.6); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 18 }); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.03; d.shadow.radius = 5; s.add(d);
    /* little loose bits: one set of 260 small squares, reused */
    const n = this.nb = 260, g = new T.PlaneGeometry(0.075, 0.055), m = new T.MeshLambertMaterial({ side: T.DoubleSide });
    this.im = new T.InstancedMesh(g, m, n); this.im.frustumCulled = false; this.im.instanceMatrix.setUsage(T.DynamicDrawUsage); this.bp = Array.from({ length: n }, () => ({ life: 0, p: V3(0, -50, 0), v: V3(0, 0, 0), a: V3(0, 0, 0), w: V3(0, 0, 0), s: 1, g: 1 })); this.bi = 0;
    for (let i = 0; i < n; i++) this.im.setColorAt(i, new T.Color('#fff')); s.add(this.im); this.flushBits(0);
    this.glowTex = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); });
    def.build(this);
    this.fit(); this.nextGate();
  }
  /* the lamp kept in hand, or a new one where the room has none */
  lamp(col, power, dist, decay) { const l = this.spare; if (!l) return new T.PointLight(col, power, dist, decay); l.color.set(col); l.intensity = power; l.distance = dist; l.decay = decay; return l; }
  lampOff(l) { if (l === this.spare) { l.intensity = 0; this.scene.add(l); } else l.removeFromParent(); }
  
  after(s, f) { this.timers.push({ t: this.t + s, f }); }
  tick(f) { this.ticks.push(f); return f; }
  untick(f) { this.ticks = this.ticks.filter((x) => x !== f); }
  anim(d, f, done) { this.anims.push({ t: 0, d, f, done }); }
  add(o, x, y, z) { if (x !== undefined) o.position.set(x, y, z); this.scene.add(o); return o; }
  glow(col, size, x, y, z, op = 0.8) { const s = new T.Sprite(new T.SpriteMaterial({ map: this.glowTex, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(size); return this.add(s, x, y, z); }
  backdrop(stops) { const m = new T.Mesh(new T.SphereGeometry(60, 24, 16), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, map: tex(4, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); stops.forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); }) })); this.scene.add(m); return m; }
  ground(map, rep, col = '#fff', size = 60) { if (map) map.repeat.set(rep, rep); const m = new T.Mesh(new T.PlaneGeometry(size, size), new T.MeshStandardMaterial({ map, color: col, roughness: 0.85 })); m.rotation.x = -PI / 2; m.receiveShadow = true; this.scene.add(m); return m; }
  snow(n, box = 16, col = '#fff') { const g = new T.BufferGeometry(), p = new Float32Array(n * 3), sp = []; for (let i = 0; i < n; i++) { p[i * 3] = rnd(-box / 2, box / 2); p[i * 3 + 1] = rnd(0, 9); p[i * 3 + 2] = rnd(-box / 2, 6); sp.push(rnd(0.5, 1.2)); } g.setAttribute('position', new T.BufferAttribute(p, 3)); const m = new T.Points(g, new T.PointsMaterial({ map: this.glowTex, color: col, size: 0.13, transparent: true, depthWrite: false })); m.frustumCulled = false; this.scene.add(m); this.tick((dt, t) => { for (let i = 0; i < n; i++) { p[i * 3 + 1] -= sp[i] * dt; p[i * 3] += Math.sin(t + i) * 0.15 * dt; if (p[i * 3 + 1] < 0) p[i * 3 + 1] = 9; } g.attributes.position.needsUpdate = true; }); return m; }
  /* somebody talks: a recording from the game if there is one, or little 16-bit mumbles. Their figure talks along. */
  say(who, text, clip, secs = 3) {
    /* nobody talks over anybody: a line waits for the one before it to finish. Mom only waits for the last word or two, because Mom */
    if (this.qt) { this.q = [who, text, clip, secs]; return; } const left = (this.hushT || 0) - this.t, lim = who === 'MOM' ? 2.8 : 5.6; if (left > 0.12 && left < lim) { this.q = [who, text, clip, secs]; { const next = () => { const l = (this.hushT || 0) - this.t; if (l > 0.05 && this.q) return this.after(l + 0.08, next); this.qt = 0; const q = this.q; this.q = null; if (q && !this.dead) this.say(...q); }; this.qt = 1; this.after(left + 0.08, next); } return; }
    this.ui.say(who, text, secs); const f = this.folk && this.folk[who], talk = (s) => { if (f) f.userData.talk = this.t + s; };
    if (clip) { talk(secs * 0.7); SND.voice(clip).then((d) => { if (!d) this.hushT = this.t + (SND.babble(who, text) || 0); else { this.hushT = this.t + d; talk(Math.min(d, 7)); if (d > secs - 0.2 && this.ui.hold) this.ui.hold(d + 0.4); } }); } else { const b = SND.babble(who, text) || 0; this.hushT = this.t + b; talk(b || 1); }
  }
  /* a soft dark patch where something touches the floor */
  blob(o, r, k = 0.5) { if (!o.isObject3D && !this.pblob) this.pblob = o; if (!this.blobT) this.blobT = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(20,6,4,1)'); q.addColorStop(0.5, 'rgba(20,6,4,.55)'); q.addColorStop(1, 'rgba(20,6,4,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); }); const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: this.blobT, transparent: true, opacity: k, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -PI / 2; m.scale.set(r * 2, r * (o.userData.flat || 1.3), 1); this.scene.add(m); this.tick(() => { m.visible = o.visible; m.position.set(o.position.x, 0.02, o.position.z); m.material.opacity = k * clamp(1 - (o.position.y - (o.userData.y || 0)) * 0.7, 0.2, 1); }); return m; }
  /* feet through the torn paper: the scraps nearby jump */
  kick(x, z, r = 0.7) { for (const s of this.scraps) if (s.rest >= 1) { const dx = s.m.position.x - x, dz = s.m.position.z - z, d = Math.hypot(dx, dz); if (d < r) { s.rest = 0; s.v.set(dx / (d + 0.1) * 1.4 + rnd(-0.4, 0.4), rnd(1.3, 2.4), dz / (d + 0.1) * 1.4); s.w.set(rnd(-7, 7), rnd(-7, 7), rnd(-7, 7)); s.m.position.y = 0.18; } } }
  /* see: these words talk about tape he should be looking at. If it is round another side they say so, until he has turned it into view */
  hint(t, see = 0) { this.hintSee = see ? t : null; this.words(t); }
  words(t) { if (this.hintT !== t) { this.hintT = t; this.ui.hint(t); } }
  inView(f) { const n = f.n.clone().applyQuaternion(this.P.box.getWorldQuaternion(new T.Quaternion())); return n.dot(this.cam.position.clone().sub(this.P.root.position).normalize()) > 0.3; }
  watchHint() {
    let go = 0; const ts = this.P && (this.phase === 'tape' || this.phase === 'rip') ? this.P.tapes : []; if (ts.length && (this.hintSee || (this.phase === 'tape' && this.idle > 3)) && !ts.some((t) => this.inView(t.f))) { let b = 9; for (const t of ts) { const y = this.faceYaw(t.f); if (y === null) continue; const d = this.near(y) - this.yaw; if (Math.abs(d) < Math.abs(b)) b = d; } if (b < 9) go = b > 0 ? 1 : -1; if (this.hintSee) this.words(go ? 'The tape is round the side. Spin the present!' : 'The tape is on TOP. Drag down to see it!'); } else if (this.hintSee) { if (ts.length) this.words(this.hintSee); else this.hintSee = null; }
    if (go !== this.glowT) { this.glowT = go; this.ui.turn && this.ui.turn(go); }
  }

  /* ----- the present and its phases: things in the way (gates), tape, paper, reveal ----- */
  present(o) { const P = this.P = new Present(this, o); this.phase = 'wait'; return P; }
  gate(g) { this.gates.push(g); }
  nextGate() {
    this.g = this.gates.shift() || null;
    if (this.g) { this.phase = 'gate'; this.hint(this.g.hint); this.g.start && this.g.start(); } else this.toTape();
  }
  toTape() { if (this.P.tapes.length) { this.phase = 'tape'; this.tapeHint(); } else this.toRip(); }
  tapeHint() { const n = this.P.tapes.length; this.ui.meter('tape', this.P.total - n, this.P.total); this.hint(n === this.P.total ? (this.def.tapeHint || 'Spin the present and find the tape. Pull it off!') : n + (n === 1 ? ' piece' : ' pieces') + ' of tape to go. Keep spinning!'); }
  toRip() { this.phase = 'rip'; this.ui.meter('paper', 0, 1); this.hint(this.def.ripHint || 'The tape is off. Now RIP it! Drag across the paper.'); this.P.bump(1.5); SND.sparkle(); this.faceBest(0.5); this.def.onLoose && this.def.onLoose(this); }
  onTape(t) { this.idle = 0; this.lost = 0; if (this.def.onTape && this.def.onTape(this, t)) return; if (this.phase !== 'tape') return; if (this.P.tapes.length) this.tapeHint(); else this.after(0.35, () => this.toRip()); }
  onRip(f, st) { this.idle = 0; this.combo = this.t - (this.lastRip || -9) < 1.6 ? this.combo + 1 : 1; this.lastRip = this.t; if (this.combo > 2) { this.ui.combo(this.combo); SND.climb(this.combo - 3); } this.ui.meter('paper', 1 - this.P.area(), 1); if (!calm) this.shake = Math.max(this.shake, 0.05); if (this.P.tag && f.name === 'front' && f.area < 0.7) { this.fly(this.P.tag, V3(1.5, 2.6, 2)); this.P.tag = null; } this.def.onRip && this.def.onRip(this, f, st); }
  onFace(f) { SND.bell(1046 + 130 * this.P.faces.filter((x) => x.done).length, 0, 0.3); this.def.onFace && this.def.onFace(this, f); this.after(0.45, () => { if (!this.ptr) this.faceBest(); else this.turnLater = true; }); }
  
  onUnwrapped() {
    if (this.def.onUnwrapped && this.def.onUnwrapped(this)) return;
    this.phase = 'reveal'; this.hint(''); this.ui.meter(null); this.pitchTo = 0.2; this.yawTo = this.near(this.def.quiet ? 0.2 : 0.12); if (!this.def.quiet) SND.fanfare(); this.def.finale(this);
  }
  done(o) { this.phase = 'done'; this.shiftTo = 1; this.ui.finale(o); if (o.voice) this.after(0.4, () => SND.voice(o.voice)); }

  /* ----- turning ----- */
  near(y) { return y + Math.round((this.yaw - y) / TAU) * TAU; }
  faceYaw(f) { return { front: 0, right: -PI / 2, back: PI, left: PI / 2 }[f.name] ?? null; }
  showFace(f, lean = 0.32) { const y = this.faceYaw(f); if (y === null) { this.pitchTo = f.name === 'top' ? 1.02 : -0.8; this.yawTo = this.near(Math.round(this.yaw / (PI / 2)) * PI / 2 + 0.2); } else { this.yawTo = this.near(y + lean); this.pitchTo = 0.25; } this.yawV = 0; }
  faceBest(delay = 0) { const go = () => { if (this.dead || this.phase !== 'rip') return; const fs = this.P.faces.filter((f) => !f.done); if (!fs.length) return; let b = null, bs = -1e9; for (const f of fs) { const y = this.faceYaw(f), d = y === null ? 1.1 : Math.abs(this.near(y) - this.yaw), s = f.area * 1.2 - d * 0.5 - (y === null ? 0.4 : 0); if (s > bs) { bs = s; b = f; } } this.aim = b; this.showFace(b); }; delay ? this.after(delay, go) : go(); }
  turn(d) { this.idle = 0; this.yawTo = this.near(Math.round((this.yaw + d * PI / 2 - 0.32) / (PI / 2)) * PI / 2 + 0.32); this.pitchTo = 0.26; }

  /* ----- fingers ----- */
  ray(x, y) { const c = this.r.domElement, w = c.clientWidth || this.w, h = c.clientHeight || this.h, v = new T.Vector2(x / w * 2 - 1, 1 - y / h * 2), r = this.rc || (this.rc = new T.Raycaster()); r.setFromCamera(v, this.cam); return r.ray; }
  toBox(ray) { const m = this.P.box.matrixWorld.clone().invert(); return ray.clone().applyMatrix4(m); }
  hitBox(ray) { const { W, H, D, faces } = this.P, q = this.toBox(ray), p = q.intersectBox(new T.Box3(V3(-W / 2, -H / 2, -D / 2), V3(W / 2, H / 2, D / 2)), V3(0, 0, 0)); if (!p) return null; let best = null, bd = 1e9; for (const f of faces) { const e = Math.abs(p.dot(f.n) - f.off); if (e < bd && f.n.dot(q.direction) < 0) { bd = e; best = f; } } return best && { f: best, a: p.dot(best.u), b: p.dot(best.v) }; }
  onPlane(ray, f) { const q = this.toBox(ray), d = f.n.dot(q.direction); if (Math.abs(d) < 0.02) return null; const k = (f.off - f.n.dot(q.origin)) / d; if (k < 0) return null; const p = q.at(k, V3(0, 0, 0)); return [p.dot(f.u), p.dot(f.v)]; }
  screen(v) { const p = v.clone().project(this.cam); return [(p.x + 1) / 2 * this.w, (1 - p.y) / 2 * this.h]; }
  down(x, y) {
    this.idle = 0; this.ui.touch();
    const ray = this.ray(x, y), p = this.ptr = { x, y, x0: x, y0: y, t: this.t, mode: 'spin' };
    this.yawTo = this.pitchTo = null; this.yawV = 0; SND.side(x / (this.w || 1));
    if (this.def.grab && this.def.grab(this, ray, p)) return;
    if (this.phase === 'gate') { if (this.g.down(ray, p, this)) p.mode = 'gate'; return; }
    if (this.lock) { p.mode = 'wait'; this.answer(ray, 1); return; }
    if (this.phase !== 'tape' && this.phase !== 'rip') { this.answer(ray); return; }
    const h = this.hitBox(ray); if (!h) return;
    for (const t of this.P.tapes) if (t.f === h.f && t.hit(h.a, h.b, 0.12)) { p.mode = 'tape'; p.tape = t; p.pb = t.peel; p.s0 = [h.a, h.b]; t.held = true; SND.burst(0.05, 2500, 0.3); return; }
    p.hit = h;
    if (this.phase === 'rip' && h.f.at(h.a, h.b)) { if (this.P.tapes.some((t) => t.f === h.f)) { p.mode = 'stuck'; return; } p.mode = 'rip'; p.f = h.f; p.from = [h.a, h.b]; h.f.pull.set(h.a, h.b, 0, 0.55); SND.crinkle(); }
  }
  /* while something is going on that he can only watch, a finger still gets an answer: sparks where it lands, and the present rocks */
  answer(ray, k = 0.6) {
    if (!this.def.v || this.t < (this.ansT || 0)) return; this.ansT = this.t + 0.12; const q = ray.intersectPlane(new T.Plane(V3(0, 0, 1), -1.5), V3(0, 0, 0)); if (this.poked) { this.poked(); return; }
    if (q) this.bits(q, ['#ffd95a', '#fff3b0', '#fff', '#ff8fa6'], 5, 0.55, 0.5, 0.7); SND.tone(620 + rnd(240), 0.09, 0.05, 'sine', 0, 980); SND.buzz(8); if (this.P && ray.distanceToPoint(this.P.root.position) < 1.5) this.P.bump(k);
  }
  move(x, y) {
    const p = this.ptr; if (!p) return; const dx = x - p.x, dy = y - p.y; p.x = x; p.y = y; this.idle = 0; SND.side(x / (this.w || 1)); if (this.P && (p.mode === 'tape' || (p.mode === 'rip' && p.st))) this.P.pull(dx / this.w, dy / this.h, this.yaw);
    if (p.mode === 'own') return p.move && p.move(this.ray(x, y), dx, dy);
    if (p.mode === 'gate') { this.g && this.g.move && this.g.move(this.ray(x, y), dx, dy, p); return; }
    if (p.mode === 'spin') { const k = 5.2 / Math.min(this.w, this.h * 1.3); this.yaw += dx * k; this.pitch = clamp(this.pitch + dy * k * 0.6, 0.06, 1.15); this.yawV = lerp(this.yawV, dx * k * 60, 0.35); return; }
    if (p.mode === 'stuck') { if (Math.hypot(x - p.x0, y - p.y0) > 30 && !p.told) { p.told = 1; this.P.bump(1); SND.thud(0.5); SND.tape(0.2); this.hint('This side is taped down. Pull that tape off first!'); } return; }
    if (p.mode === 'tape') {
      const t = p.tape, q = this.onPlane(this.ray(x, y), t.f); if (!q || !t.on) return;
      const m = (q[0] - p.s0[0]) * t.dx + (q[1] - p.s0[1]) * t.dy, off = Math.hypot(q[0] - p.s0[0], q[1] - p.s0[1]);
      if (t.peel < 0.05 && Math.abs(m) > 0.03) t.sign = Math.sign(m);
      const to = clamp((p.pb || 0) + Math.max(m * t.sign, off * 0.75) / (t.len * 0.95), 0, 1); if (to > t.peel) SND.tape(clamp((to - t.peel) * 6, 0, 0.7)); t.peel = Math.max(t.peel, to); t.shape(); this.P.box.position.x = rnd(-0.008, 0.008);
      if (t.peel > 0.72) { t.held = false; this.P.tapeOff(t); this.ptr = null; } else t.free = 0;
      return;
    }
    if (p.mode === 'rip') {
      const f = p.f, q = this.onPlane(this.ray(x, y), f); if (!q) return;
      if (!p.st) {
        const ax = q[0] - p.from[0], ay = q[1] - p.from[1], l = Math.hypot(ax, ay); if (l < 0.07) return;
        if (!f.at(p.from[0], p.from[1])) { if (f.at(q[0], q[1])) p.from = [q[0] - ax / l * 0.05, q[1] - ay / l * 0.05]; if (!f.at(p.from[0], p.from[1])) { if (!f.at(q[0], q[1])) { p.from = q; const h = this.hitBox(this.ray(x, y)); if (h && h.f !== f && h.f.at(h.a, h.b) && !this.P.tapes.some((t) => t.f === h.f)) { p.f = h.f; p.from = [h.a, h.b]; } } return; } }
        p.st = new Strip(this.P, f, p.from[0], p.from[1], ax / l, ay / l); this.P.strips.push(p.st); p.best = 0; SND.crinkle();
      }
      const s = p.st, m = (q[0] - s.a) * s.dx + (q[1] - s.b) * s.dy; p.best = Math.max(p.best, m); { const lat = -(q[0] - s.a) * s.dy + (q[1] - s.b) * s.dx; s.aimT = lat; s.hd = q; s.tw = clamp((lat - s.ctr) * 0.5, -0.3, 0.3); } s.want = Math.max(s.want, s.s0 + (m + Math.abs(-(q[0] - s.a) * s.dy + (q[1] - s.b) * s.dx) * 0.45) * 0.85);
      if (!s.on || s.snap) { p.st = null; p.from = q; } else if (m < p.best - 0.28) { s.snap = s.front - s.s0 > 0.3 * (s.s1 - s.s0); if (!s.snap) s.off(); p.st = null; p.from = q; }
    }
  }
  up() {
    const p = this.ptr; this.ptr = null; if (!p) return; const quick = this.t - p.t < 0.3 && Math.hypot(p.x - p.x0, p.y - p.y0) < 9;
    if (p.mode === 'own') return p.up && p.up(quick);
    if (p.mode === 'gate') return this.g && this.g.up && this.g.up(quick, p);
    if (p.mode === 'tape' && p.tape) p.tape.held = false;
    if (p.mode === 'rip' && p.st && p.st.on && !p.st.snap) { const s = p.st; if (s.front - s.s0 > 0.3 * (s.s1 - s.s0)) s.snap = true; else s.off(); }
    if (quick && this.P && this.hitBox(this.ray(p.x, p.y))) { this.P.bump(1); SND.thud(0.7); SND.rattle(); if (this.phase === 'rip') this.hint('Press on the paper, then DRAG to rip it.'); }
    if (this.turnLater) { this.turnLater = false; this.faceBest(0.2); }
  }

  /* ----- flying paper ----- */
  fly(mesh, vel) {
    mesh.updateWorldMatrix(true, false); mesh.clear(); const g = mesh.geometry, p = g.attributes.position, m = mesh.matrixWorld, v = V3(0, 0, 0), c = V3(0, 0, 0), dr = g.drawRange.count === Infinity ? p.count : Math.min(p.count, g.drawRange.count / 6 / ((g.userData.C || 7) - 1) * (g.userData.C || 7) + (g.userData.C || 7)) | 0, q = mesh.matrixWorld;
    let n = 0; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(q); p.setXYZ(i, v.x, v.y, v.z); if (i < Math.max(6, dr)) { c.add(v); n++; } } c.divideScalar(n);
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) - c.x, p.getY(i) - c.y, p.getZ(i) - c.z);
    p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); mesh.removeFromParent(); mesh.position.copy(c); mesh.quaternion.identity(); mesh.scale.setScalar(1); mesh.frustumCulled = false; this.scene.add(mesh);
    const nn = g.attributes.normal, a = V3(0, 0, 0); for (let i = 0; i < Math.min(nn.count, dr); i++) a.add(v.fromBufferAttribute(nn, i)); a.normalize();
    if (this.w < this.h && this.def.v && !this.opening) { vel.z += rnd(0.4, 3.4); vel.x *= 0.75; } /* upright: there is a lot of floor in front to cover in paper */
    this.scraps.push({ m: mesh, v: vel, w: V3(rnd(-6, 6), rnd(-6, 6), rnd(-6, 6)), n: a.lengthSq() > 0.1 ? a : V3(0, 1, 0), ph: rnd(9), rest: 0, y: 0.03 + (this.scraps.length % 12) * 0.006 });
    if (this.scraps.length > (this.w < this.h ? 76 : 64)) { const o = this.scraps.shift(); this.scene.remove(o.m); o.m.geometry.dispose(); }
  }
  /* loose paper is never stiff: it bends in the air it falls through, snaps back the other way, and lands with the bend still in it */
  /* a strip that has come off is still paper: the same net goes on falling, folding and sliding down the box until it lies still. Then it is just a scrap on the floor */
  drift(st, vel) {
    const cl = st.cl, C = st.C, live = (st.last + 1) * C, m = st.mesh, v = V3(0, 0, 0), M4 = (m.updateWorldMatrix(true, false), m.matrixWorld), q3 = new T.Matrix3().setFromMatrix4(M4); if (this.w < this.h && this.def.v && !this.opening) { vel.z += rnd(0.5, 3.4); vel.x *= 0.75; }
    for (let i = 0; i < cl.n; i++) { const j = i * 3; v.fromArray(cl.p, j); const o = V3(0, 0, 0).fromArray(cl.q, j); if (i >= live) v.fromArray(cl.p, (live - 1) * 3); o.sub(v); if (o.length() > 0.05) o.setLength(0.05); v.applyMatrix4(M4); v.toArray(cl.p, j); o.applyMatrix3(q3).multiplyScalar(0.5); const k = STEP * (0.75 + 0.5 * (i / live)); cl.q[j] = v.x + o.x - vel.x * k; cl.q[j + 1] = v.y + o.y - vel.y * k; cl.q[j + 2] = v.z + o.z - vel.z * k; cl.w[i] = 1; v.fromArray(st.nrm, j).applyMatrix3(q3).normalize().toArray(st.nrm, j); }
    cl.live = live; { let e = 0; while (e < cl.m && cl.b[e] < live) e++; cl.m = e; } m.removeFromParent(); m.position.set(0, 0, 0); m.quaternion.identity(); m.scale.setScalar(1); this.scene.add(m);
    const s = { m, v: vel, w: V3(rnd(-6, 6), rnd(-6, 6), rnd(-6, 6)), n: V3(0, 1, 0), ph: rnd(9), rest: 0, y: 0.03 + (this.scraps.length % 12) * 0.006, st, age: 0, live }; this.scraps.push(s); this.hang2(s, 0); if (this.scraps.length > (this.w < this.h ? 76 : 64)) { const o = this.scraps.shift(); this.scene.remove(o.m); o.m.geometry.dispose(); }
  }
  hang2(s, dt) {
    const { st } = s, cl = st.cl, P = this.P, E = P && P.box.matrixWorld.elements, im = this._im || (this._im = new T.Matrix4()); if (P) { P.box.updateWorldMatrix(true, false); im.copy(P.box.matrixWorld).invert(); } const Ei = im.elements, bx = P ? P.W / 2 + 0.025 : 0, by = P ? P.H / 2 + 0.025 : 0, bz = P ? P.D / 2 + 0.025 : 0, fl = 0.012 + s.y * 0.6; let low = 0;
    const hit = (p, q, j) => {
      if (P && p[j + 1] < by * 2 + 0.2) { const x = p[j], y = p[j + 1], z = p[j + 2], lx = Ei[0] * x + Ei[4] * y + Ei[8] * z + Ei[12], ly = Ei[1] * x + Ei[5] * y + Ei[9] * z + Ei[13], lz = Ei[2] * x + Ei[6] * y + Ei[10] * z + Ei[14], ex = bx - Math.abs(lx), ey = by - Math.abs(ly), ez = bz - Math.abs(lz); if (ex > 0 && ey > 0 && ez > 0) { let nx = lx, ny = ly, nz = lz; if (ex < ey && ex < ez) nx = lx < 0 ? -bx : bx; else if (ez < ey) nz = lz < 0 ? -bz : bz; else ny = by; p[j] = E[0] * nx + E[4] * ny + E[8] * nz + E[12]; p[j + 1] = E[1] * nx + E[5] * ny + E[9] * nz + E[13]; p[j + 2] = E[2] * nx + E[6] * ny + E[10] * nz + E[14]; } }
      if (p[j + 1] < fl) { p[j + 1] = fl; q[j] += (p[j] - q[j]) * 0.35; q[j + 2] += (p[j + 2] - q[j + 2]) * 0.35; q[j + 1] = p[j + 1]; low++; }
    };
    cl.acc = Math.min(0.034, cl.acc + dt); while (cl.acc >= STEP) { cl.acc -= STEP; const p = cl.p, q = cl.q, a = Math.sin(this.t * 5 + s.ph) * 1.4 * STEP * STEP, b = Math.cos(this.t * 4 + s.ph) * STEP * STEP; low = 0; for (let j = 0; j < s.live * 3; j += 3) if (p[j + 1] > 0.12) { q[j] -= a; q[j + 2] -= b; } cl.step(st.nrm, 7.5 * (this.def.gravity ?? 1), 0.11, s.age > 1.2 ? 3 : [5, 4, 3][GFX.lv], hit); }
    /* drawn round its own middle, like every other scrap */
    const p = cl.p; let x = 0, y = 0, z = 0; for (let j = 0; j < s.live * 3; j += 3) { x += p[j]; y += p[j + 1]; z += p[j + 2]; } x /= s.live; y /= s.live; z /= s.live; s.m.position.set(x, y, z); st.skin(st.last); const A = st.pos; for (let j = 0; j < A.length; j += 3) { if (j >= s.live * 3) { A[j] = A[s.live * 3 - 3]; A[j + 1] = A[s.live * 3 - 2]; A[j + 2] = A[s.live * 3 - 1]; continue; } A[j] -= x; A[j + 1] -= y; A[j + 2] -= z; } s.age += dt; s.low = low / s.live;
    let mv = 0; if (s.age > 0.8 && s.low > 0.2) { const q = cl.q; for (let j = 0; j < s.live * 3; j += 9) mv += Math.abs(p[j] - q[j]) + Math.abs(p[j + 1] - q[j + 1]) + Math.abs(p[j + 2] - q[j + 2]); mv /= s.live / 3 * STEP; if (mv < 0.12 || s.age > 3.6) this.lie(s); } else if (s.age > 6) this.lie(s);
  }
  lie(s) { s.st.g.computeBoundingSphere(); s.st = null; s.rest = 1; s.sq = 0; }
  flap(s, dt, down) {
    const A = s.m.geometry.attributes.position, a = A.array; if (!s.base) { s.base = a.slice(); const e = V3(1, 0, 0), v = V3(0, 0, 0); let b = 0; for (let i = 0; i < a.length; i += 3) { v.set(a[i], a[i + 1], a[i + 2]); v.addScaledVector(s.n, -v.dot(s.n)); const l = v.lengthSq(); if (l > b && l < 16) { b = l; e.copy(v); } } s.L = Math.max(0.1, Math.sqrt(b)); s.e = e.normalize(); s.f = V3(0, 0, 0).crossVectors(s.n, s.e); s.c = s.c || 0; s.cv = s.cv || 0; }
    if (down) { s.cv = 0; s.c += (0.16 * Math.sign(s.c || 1) - s.c) * Math.min(1, dt * 9); s.tw2 = (s.tw2 || 0) * Math.exp(-9 * dt); } else { const air = V3(0, 0, 0).copy(s.n).applyQuaternion(s.m.quaternion).dot(s.v); s.cv += (-(s.c - clamp(-air * 0.55, -0.9, 0.9)) * 130 - s.cv * 7) * dt; s.c = clamp(s.c + s.cv * dt, -1.1, 1.1); s.tw2 = Math.sin(this.t * 6 + s.ph) * 0.35 * Math.min(1, s.v.length() / 2); }
    const { base: o, e, f, n, L, c } = s, tw = s.tw2, t = this.t * 13 + s.ph; for (let i = 0; i < a.length; i += 3) { const X = o[i] * e.x + o[i + 1] * e.y + o[i + 2] * e.z, Y = o[i] * f.x + o[i + 1] * f.y + o[i + 2] * f.z, u = X / L, k = clamp(u * u, 0, 2), h = L * 0.62 * c * (k - 0.33) + tw * u * Y + 0.035 * Math.sin(u * 7 - t) * Math.min(1, Math.abs(c) * 3), q = -X * 0.22 * c * c * k; a[i] = o[i] + n.x * h + e.x * q; a[i + 1] = o[i + 1] + n.y * h + e.y * q; a[i + 2] = o[i + 2] + n.z * h + e.z * q; }
    A.needsUpdate = true; if (!dt || (s.fn = !s.fn)) { const g = s.m.geometry; g.index && g.attributes.normal ? facing(g) : g.computeVertexNormals(); } /* which way it faces: every second frame is plenty */
  }
  /* paper that lands on its edge sinks down under its own weight instead of standing there */
  settle(s) { const g = s.m.geometry, p = g.attributes.position, dr = g.drawRange, idx = g.index; g.applyQuaternion(s.m.quaternion); s.m.quaternion.identity(); s.n = V3(0, 1, 0); let m = 0; if (idx) { const e = Math.min(idx.count, dr.count); for (let i = 0; i < e; i += 3) m = Math.max(m, Math.abs(p.getY(idx.getX(i)))); } else for (let i = 0; i < p.count; i++) m = Math.max(m, Math.abs(p.getY(i))); s.m.scale.y = 1; s.sq = m > 0.24 ? Math.max(0.08, 0.24 / m) : 0; }
  flyScraps(dt) {
    const G = this.def.gravity ?? 1, R = this.P ? Math.max(this.P.W, this.P.D) * 0.62 : 0, qa = new T.Quaternion(), ax = V3(0, 0, 0);
    let soft = 0, nc = 0; for (let i = this.scraps.length - 1; i >= 0; i--) { const s = this.scraps[i]; if (!s.st) continue; if (++nc > [5, 3, 2][GFX.lv] && s.low > 0.3) this.lie(s); else this.hang2(s, dt); }
    for (const s of this.scraps) {
      if (s.st) continue;
      if (s.rest > 0) { if (s.base) { if (s.rest >= 1) s.base = null; else this.flap(s, dt, 1); } if (s.rest < 1) { s.rest = Math.min(1, s.rest + dt * 3.5); s.m.quaternion.slerpQuaternions(s.q0, s.q1, smooth(s.rest)); s.m.position.y = lerp(s.y0, s.y + 0.02, smooth(s.rest)); if (s.rest >= 1) { if (s.base) { this.flap(s, 0, 1); s.base = null; } this.settle(s); } } else if (s.sq && s.m.scale.y > s.sq + 0.005) { s.m.scale.y = lerp(s.m.scale.y, s.sq, 1 - Math.exp(-9 * dt)); if (s.m.scale.y <= s.sq + 0.005) { const g = s.m.geometry, a = g.attributes.position.array, c = s.sq; for (let i = 1; i < a.length; i += 3) a[i] *= c; s.m.scale.y = 1; s.sq = 0; g.attributes.position.needsUpdate = true; g.computeVertexNormals(); } } continue; }
      s.v.y -= 7.5 * G * dt; const d = Math.exp(-(G ? 2.1 : 0.9) * dt); s.v.multiplyScalar(d); if (G) { const fn = ax.copy(s.n).applyQuaternion(s.m.quaternion), vn = fn.dot(s.v); s.v.addScaledVector(fn, -vn * Math.min(0.9, 5.5 * dt)); s.w.x += (Math.sin(this.t * 7 + s.ph) * 9 - s.w.x * 1.2) * dt; s.w.z += (Math.cos(this.t * 5.3 + s.ph * 2) * 7 - s.w.z * 1.2) * dt; s.v.x += Math.sin(this.t * 5 + s.ph) * 1.6 * dt; s.v.z += Math.cos(this.t * 4 + s.ph) * 1.2 * dt; }
      s.w.multiplyScalar(Math.exp(-0.8 * dt)); s.m.position.addScaledVector(s.v, dt);
      const w = s.w.length(); if (w > 0.01) { ax.copy(s.w).divideScalar(w); s.m.quaternion.premultiply(qa.setFromAxisAngle(ax, w * dt)); }
      if (GFX.lv < 2 && soft < (GFX.lv ? 3 : 5) && s.m.geometry.attributes.position.count < 560 && s.m.geometry.attributes.position.count > 30) { soft++; this.flap(s, dt); }
      const p = s.m.position, r = Math.hypot(p.x, p.z); if (p.y < 1.2 && r < R && r > 0.01) { p.x += p.x / r * dt * 3; p.z += p.z / r * dt * 3; }
      if (G && p.y < 0.16) { s.rest = 0.001; s.y0 = p.y; s.q0 = s.m.quaternion.clone(); const n = s.n.clone().applyQuaternion(s.q0), up = V3(0, Math.random() < 0.72 ? 1 : -1, 0); s.q1 = new T.Quaternion().setFromUnitVectors(n, up).multiply(s.q0); }
    }
  }
  bits(p, cols, n = 4, pow = 1, g = 1, size = 1) { const c = new T.Color(); if (GFX.lv && n > 2) n = Math.ceil(n * (GFX.lv > 1 ? 0.45 : 0.7)); for (let i = 0; i < n; i++) { const b = this.bp[this.bi]; b.p.copy(p); b.v.set(rnd(-1.6, 1.6), rnd(0.6, 3), rnd(-1.6, 1.6)).multiplyScalar(pow); b.a.set(rnd(TAU), rnd(TAU), rnd(TAU)); b.w.set(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)); b.life = rnd(2.2, 4); b.s = rnd(0.6, 1.5) * size; b.g = g; this.im.setColorAt(this.bi, c.set(pick(cols))); this.bi = (this.bi + 1) % this.nb; } this.im.instanceColor.needsUpdate = true; }
  dust(p, cols) { this.bits(p, cols, 1, 0.5, 1, 0.55); }
  confetti(n, y = 3.4, cols = ['#e8364b', '#f6c445', '#44c55a', '#2a9bd7', '#f39ac0', '#fff']) { const k = Math.min(n, 200) * [1, 0.7, 0.45][GFX.lv]; for (let i = 0; i < k; i++) this.bits(V3(rnd(-3, 3), y + rnd(2), rnd(-2, 2.4)), cols, 1, 0.5, 0.35, 1.3); }
  flushBits(dt) { const m = this.mx || (this.mx = new T.Matrix4()), q = new T.Quaternion(), e = new T.Euler(), s = V3(1, 1, 1), G = this.def.gravity ?? 1; for (let i = 0; i < this.nb; i++) { const b = this.bp[i]; if (b.life > 0) { b.life -= dt; b.v.y -= 6 * b.g * G * dt; b.v.multiplyScalar(Math.exp(-1.6 * dt)); b.p.addScaledVector(b.v, dt); if (G && b.p.y < 0.03) { b.p.y = 0.03; b.v.set(0, 0, 0); b.a.x = PI / 2; } else { b.a.addScaledVector(b.w, dt); } } m.compose(b.p, q.setFromEuler(e.set(b.a.x, b.a.y, b.a.z)), s.setScalar(b.life > 0 ? b.s * Math.min(1, b.life * 2) : 0)); this.im.setMatrixAt(i, m); } this.im.instanceMatrix.needsUpdate = true; }

  /* ----- the reveal ----- */
  /* the bare box becomes five separate walls and a lid */
  crate(under, inner = '#7a1f2c', edge = inner) {
    const P = this.P, { W, H, D } = P, e = 0.05, g = new T.Group(); P.core.visible = false; for (const f of P.faces) f.mesh.visible = f.edge.visible = false; P.box.add(g);
    const wall = (n, w, h, x, y, z, ry, hinge) => { const p = new T.Group(); p.position.set(...hinge); const o = under(n), i = new T.MeshStandardMaterial({ color: inner, roughness: 0.8 }), k = edge === inner ? i : new T.MeshStandardMaterial({ color: edge, roughness: 0.8 }), b = new T.Mesh(new T.BoxGeometry(w, h, e), [k, k, i, i, o, i]); b.castShadow = b.receiveShadow = true; b.position.set(x - hinge[0], y - hinge[1], z - hinge[2]); b.rotation.y = ry; p.add(b); g.add(p); return p; };
    const w = { front: wall('front', W, H, 0, 0, D / 2 - e / 2, 0, [0, -H / 2, D / 2]), back: wall('back', W, H, 0, 0, -D / 2 + e / 2, PI, [0, -H / 2, -D / 2]), right: wall('right', D - e * 2, H, W / 2 - e / 2, 0, 0, PI / 2, [W / 2, -H / 2, 0]), left: wall('left', D - e * 2, H, -W / 2 + e / 2, 0, 0, -PI / 2, [-W / 2, -H / 2, 0]) };
    const l = new T.Group(), o = under('top'), i = new T.MeshStandardMaterial({ color: inner }), b = new T.Mesh(new T.BoxGeometry(W + 0.06, D + 0.06, e * 1.6), [i, i, i, i, o, i]); b.rotation.x = -PI / 2; b.castShadow = true; l.add(b); l.position.set(0, H / 2, 0); g.add(l);
    const fl = new T.Mesh(new T.PlaneGeometry(W - e, D - e), i); fl.rotation.x = -PI / 2; fl.position.y = -H / 2 + 0.03; fl.receiveShadow = true; g.add(fl);
    return Object.assign(w, { lid: l, group: g });
  }
  popLid(c, col = '#ffe9a0') {
    SND.boom(); SND.pop(); if (!calm) this.shake = 0.25; const l = c.lid, y = l.position.y, dir = rnd() < 0.5 ? -1 : 1;
    this.anim(1.3, (k) => { l.position.set(dir * k * 3.4, y + 4.4 * k - 6 * k * k + (this.P.H * -0.0), -k * 2.6); l.rotation.set(-k * 5, k * 2, dir * -k * 6); });
    const beam = new T.Mesh(new T.CylinderGeometry(1.7, 0.75, 5, 32, 1, true), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false, map: tex(4, 64, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#000'); q.addColorStop(1, '#fff'); g.fillStyle = q; g.fillRect(0, 0, w, h); }) }));
    beam.material.map.wrapS = beam.material.map.wrapT = T.ClampToEdgeWrapping; beam.position.y = this.P.H / 2 + 1.6; beam.scale.set(this.P.W / 2.2, 1, this.P.W / 2.2); this.P.box.add(beam); this.anim(0.8, (k) => { beam.material.opacity = (this.def.beam ?? 0.5) * k; });
    const L = new T.PointLight(col, 0, 9, 1.6); L.position.y = this.P.H * 0.2; this.P.box.add(L); this.anim(0.6, (k) => { L.intensity = (this.def.beam ?? 0.5) * 52 * k; });
    this.confetti(130); return beam;
  }
  ticketCard() {
    const front = tex(1024, 512, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, w, h); [[0, '#b8720e'], [0.18, '#f8d568'], [0.34, '#fff4bd'], [0.5, '#e5a424'], [0.68, '#fbe08a'], [0.85, '#d08f19'], [1, '#f7d264']].forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; rr(g, 0, 0, w, h, 34); g.fill();
      g.globalCompositeOperation = 'destination-out'; for (const x of [0, w]) { g.beginPath(); g.arc(x, h / 2, 46, 0, TAU); g.fill(); } g.globalCompositeOperation = 'source-over';
      g.strokeStyle = '#7a3b05'; g.lineWidth = 5; rr(g, 26, 26, w - 52, h - 52, 20); g.stroke(); g.setLineDash([12, 10]); g.lineWidth = 3; g.beginPath(); g.moveTo(w - 210, 40); g.lineTo(w - 210, h - 40); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#5c2703'; g.textAlign = 'center'; g.font = '700 78px "Pixelify Sans", monospace'; g.fillText('GOLDEN TICKET', 410, 142); g.font = '700 46px "Pixelify Sans", monospace'; g.fillStyle = '#a3122b'; g.fillText('KINAN VS MOM', 410, 212); g.fillText('CHRISTMAS SPECIAL', 410, 262);
      g.fillStyle = '#5c2703'; g.font = '600 32px "Pixelify Sans", monospace'; g.fillText('code for your other devices', 410, 336); g.fillStyle = '#5c2703'; rr(g, 160, 356, 500, 88, 14); g.fill(); g.fillStyle = '#ffe9a0'; g.font = '700 62px "Pixelify Sans", monospace'; g.fillText('JINGLE PICKLE', 410, 421);
      g.save(); g.translate(w - 116, h / 2); g.rotate(-PI / 2); g.fillStyle = '#5c2703'; g.font = '700 54px "Pixelify Sans", monospace'; g.fillText('ADMIT 1', 0, -10); g.font = '600 34px "Pixelify Sans", monospace'; g.fillText('KINAN', 0, 40); g.restore();
    });
    front.wrapS = front.wrapT = T.ClampToEdgeWrapping;
    const m = new T.MeshStandardMaterial({ map: front, transparent: true, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.3, metalness: 0.15, emissiveMap: front, emissive: '#ffffff', emissiveIntensity: 0.28 }), t = new T.Mesh(new T.PlaneGeometry(2, 1), m);
    return t;
  }
  ticket(from, to, scale = 1) {
    const t = this.ticketCard();
    t.scale.setScalar(0.01); this.scene.add(t); SND.sparkle(); const st = { spin: 1 };
    this.anim(1.7, (k) => { const e = 1 - Math.pow(1 - k, 3); t.position.lerpVectors(from, to, e); t.position.y += Math.sin(e * PI) * 0.5; t.scale.setScalar(Math.max(0.01, scale * (0.2 + 0.8 * e))); t.rotation.y = (1 - e) * PI * 5; }, () => { st.go = true; });
    this.tick((dt, tt) => { if (st.go) { t.position.y = to.y + Math.sin(tt * 1.7) * 0.06; t.rotation.y = Math.sin(tt * 0.9) * 0.22; t.rotation.z = Math.sin(tt * 1.2) * 0.03; if (Math.random() < 0.12) this.bits(t.position.clone().add(V3(rnd(-1, 1) * scale, rnd(-0.5, 0.5) * scale, 0.1)), ['#fff3b0', '#ffd95a'], 1, 0.35, 0.15, 0.6); } });
    return t;
  }

  /* out of its mouth like a cork, off the top of the screen, a breath, and then it comes swinging down like a leaf */
  ticketDrop(scale, C, done) {
    const t = this.ticketCard(), P = this.P, nar = this.w < this.h, s = nar ? Math.min(scale, 1.02) : scale, to = V3(0, P.H * 0.5, P.D / 2 + 0.5), y0 = P.H + 0.2; t.scale.setScalar(0.3); t.position.set(0, y0, 0.3); this.scene.add(t);
    this.anim(0.55, (k) => { t.position.set(0, y0 + 7 * (1 - Math.pow(1 - k, 2)), 0.3 + k * 0.4); t.rotation.set(k * 9, k * 6, 0); t.scale.setScalar(0.3 + 0.3 * k); }, () => {
      this.after(0.75, () => { SND.whistle(false); this.anim(2.1, (k) => { const e = smooth(k), sw = Math.sin(k * PI * 4) * (1 - k); t.position.set(sw * (nar ? 0.8 : 1.5), lerp(6.4, to.y, 1 - Math.pow(1 - k, 1.6)), lerp(1.2, to.z, e)); t.rotation.set(sw * 0.5, (1 - e) * PI * 2, sw * 0.7); t.scale.setScalar(s * (0.6 + 0.4 * e)); C.lx = sw * 0.6; C.ly = lerp(0.7, -0.35, e); if (Math.random() < 0.5) this.bits(t.position.clone(), ['#fff3b0', '#ffd95a'], 1, 0.4, 0.2, 0.7); }, () => { SND.sparkle(); SND.cheer(); SND.fanfare(); this.confetti(150); this.tick((dt, tt) => { t.position.y = to.y + Math.sin(tt * 1.7) * 0.04; t.rotation.y = Math.sin(tt * 0.9) * 0.16; t.rotation.z = Math.sin(tt * 1.2) * 0.025; if (Math.random() < 0.1) this.bits(t.position.clone().add(V3(rnd(-1, 1) * s, rnd(-0.5, 0.5) * s, 0.1)), ['#fff3b0', '#ffd95a'], 1, 0.35, 0.15, 0.6); }); done(t); }); });
    });
    return t;
  }

  /* ----- the hand that shows how: uses exactly the same fingers as a person ----- */
  robot(dt) {
    const A = this.bot || (this.bot = { wait: 0.6 }); if (this.phase === 'done' || this.phase === 'reveal' || this.phase === 'wait') { this.ui.hand(null); if (A.path) { this.up(); A.path = null; } return; }
    if (A.path) { A.k += dt / A.path.t; const k = Math.min(1, A.k), P = A.path.pts, i = Math.min(P.length - 2, Math.floor(k * (P.length - 1))), q = k * (P.length - 1) - i, x = lerp(P[i][0], P[i + 1][0], q), y = lerp(P[i][1], P[i + 1][1], q); if (!A.dn) { this.down(x, y); A.dn = 1; } else this.move(x, y); this.ui.hand(x, y, true); if (k >= 1) { this.up(); A.path = null; A.wait = A.path0 || 0.12; } return; }
    A.wait -= dt; if (A.wait > 0 || ((this.yawTo !== null || this.pitchTo !== null) && this.phase !== 'gate' && !(this.def.bot && this.catchMe))) return;
    const go = (pts, t, w = 0.12) => { A.path = { pts, t }; A.k = 0; A.dn = 0; A.path0 = w; };
    if (this.phase === 'gate') { const a = this.g.auto(this); if (a) go(a.pts, a.t, a.wait ?? 0.2); else A.wait = 0.2; return; }
    const bp = this.def.bot && this.def.bot(this); if (bp) { go(bp.pts, bp.t, bp.wait); return; }
    const { P } = this, sc = (f, a, b) => this.screen(P.world(f.local(a, b)));
    if (P.tapes.length && !this.lock && (this.phase === 'tape' || P.tapes.some((t) => t.f === this.aim) || Math.random() < 0.5)) { const t = P.tapes[0]; if (A.t !== t) { A.t = t; this.showFace(t.f, 0.25); A.wait = 0.45; return; } A.t = null; const s = t.len / 2; go([sc(t.f, t.a - t.dx * s * 0.9, t.b - t.dy * s * 0.9), sc(t.f, t.a + t.dx * s * 1.1, t.b + t.dy * s * 1.1)], 0.55, 0.3); return; }
    if (this.phase !== 'rip' || this.lock) { A.wait = 0.2; return; }
    const f = this.aim && !this.aim.done ? this.aim : null; if (!f) { this.faceBest(); A.wait = 0.3; return; }
    const nw = f.n.clone().applyQuaternion(P.box.getWorldQuaternion(new T.Quaternion())); if (nw.dot(this.cam.position.clone().sub(P.root.position).normalize()) < 0.45) { this.showFace(f); A.wait = 0.3; return; }
    /* start at a corner of what is left and pull across it */
    const flat = f.w > f.h * 0.8 ? Math.random() < 0.6 : Math.random() < 0.3; let best = null;
    for (let k = 0; k < 60; k++) { const a = rnd(-0.46, 0.46) * f.w, b = rnd(-0.46, 0.46) * f.h; if (!f.at(a, b)) continue; const s = flat ? -a * 1 + Math.abs(b) * 1.4 : b * 1 + Math.abs(a) * 1.2; if (!best || s > best.s) best = { a, b, s }; }
    if (!best) { f.crumbs(); f.count(); this.faceBest(); A.wait = 0.2; return; }
    const w = rnd(-0.15, 0.15), e = flat ? [f.w * 0.55, best.b + w] : [best.a + w, -f.h * 0.6]; go([sc(f, best.a, best.b), sc(f, lerp(best.a, e[0], 0.5), lerp(best.b, e[1], 0.5)), sc(f, e[0], e[1])], rnd(0.36, 0.5), 0.05);
  }

  /* ----- each frame ----- */
  fit(w = this.w, h = this.h) { if (!w) return; this.w = w; this.h = h; this.cam.aspect = w / h; const p = w / h, half = Math.tan(this.cam.fov * PI / 360), b = this.def.span || [3.1, 3.2]; this.base = Math.max(b[1] / 2 / (half * 0.8), b[0] / 2 / (half * p * 0.93)); this.cam.updateProjectionMatrix(); }
  step(dt) {
    if (this.dead) return; dt = Math.min(dt, 0.05); if (this.hang > 0) { this.hang -= dt; dt *= calm ? 1 : 0.3; } /* the last piece of a layer hangs in the air for a moment */ this.t += dt; this.idle += dt;
    for (const x of this.timers.filter((x) => x.t <= this.t)) { this.timers.splice(this.timers.indexOf(x), 1); x.f(); if (this.dead) return; }
    for (const a of this.anims.slice()) { a.t += dt; const k = Math.min(1, a.t / a.d); a.f(k, dt); if (k >= 1) { this.anims.splice(this.anims.indexOf(a), 1); a.done && a.done(); } }
    if (this.auto) this.robot(dt);
    if (this.yawTo !== null) { const k = 1 - Math.exp(-7 * dt); this.yaw = lerp(this.yaw, this.yawTo, k); if (Math.abs(this.yaw - this.yawTo) < 0.012) this.yawTo = null; } else if (!this.ptr) { this.yaw += this.yawV * dt; this.yawV *= Math.exp(-2.6 * dt); }
    if (this.pitchTo !== null) { this.pitch = lerp(this.pitch, this.pitchTo, 1 - Math.exp(-6 * dt)); if (Math.abs(this.pitch - this.pitchTo) < 0.012) this.pitchTo = null; }
    for (const f of this.ticks.slice()) f(dt, this.t);
    if (this.g && this.phase === 'gate' && this.g.update) this.g.update(dt, this.t);
    if (this.P) { this.P.root.rotation.y = this.yaw; this.P.update(dt); }
    this.flyScraps(dt); this.flushBits(dt); this.watchHint();
    this.lost = this.phase === 'tape' && !this.auto ? (this.lost || 0) + dt : 0;
    if ((this.idle > 7 || (this.lost > 16 && !this.ptr)) && !this.auto && !this.chasing && this.phase === 'tape') { this.idle = 4.4; this.lost = 6; const t = this.P.tapes[0]; if (t) { this.showFace(t.f, 0.4); this.hint('There! See it shine? Drag along the tape.', 1); } }
    if (this.idle > 6 && !this.auto && !this.lock && !this.chasing && this.phase === 'rip') { this.idle = 2; this.faceBest(); this.hint('Drag across the paper to rip it off.'); }
    this.shake *= Math.exp(-7 * dt); const D = this.base * this.zoom, H = this.P ? this.P.root.position.y : 1, c = this.cam, sh = () => rnd(-1, 1) * this.shake * 0.3; this.lookY = lerp(this.lookY ?? H, this.lookAt ?? H, 1 - Math.exp(-3 * dt)); this.zoomTo && (this.zoom = lerp(this.zoom, this.zoomTo, 1 - Math.exp(-2.5 * dt)));
    c.position.set(sh(), Math.max(this.def.gravity === 0 ? -99 : 0.25, this.lookY + Math.sin(this.pitch) * D + sh()), Math.cos(this.pitch) * D); c.lookAt(0, this.lookY + (this.def.lift || 0), 0);
  }
  draw() {
    /* when the Play card comes up the picture slides over to make room for it */
    if (this.shiftTo) { this.sh = lerp(this.sh || 0, 1, 0.06); const w = this.w, h = this.h, wide = w > h; this.cam.setViewOffset(w, h, wide ? this.sh * Math.min(w * 0.17, 230) : 0, wide ? 0 : this.sh * Math.min(h * 0.13, 110), w, h); }
    this.r.toneMapping = this.def.vivid ? T.NoToneMapping : T.ACESFilmicToneMapping; this.r.render(this.scene, this.cam); this.keepShaders(); if (this.grab) { const f = this.grab; this.grab = null; f(this.r.domElement); }
  }
  /* what the phone has prepared once stays prepared, even when the thing that used it is gone */
  keepShaders() { const ps = this.r.info.programs; if (!ps || ps.length === this.ps) return; this.ps = ps.length; for (const p of ps) if (!p.kept) { p.kept = 1; p.usedTimes++; } }
  dispose() { this.dead = true; this.scene.traverse((o) => { if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose(); const ms = o.material ? [].concat(o.material) : []; for (const m of ms) { if (m.map && !Object.values(MATCAPS).includes(m.map)) m.map.dispose(); m.dispose(); } }); }
}
