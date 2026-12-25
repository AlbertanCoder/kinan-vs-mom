/* ============================================================================
   THE OPENING OF KINAN VS. MOM (the first PLAY of a new save, and "Watch the intro"): the bedroom part of the old opening as a 33 second scene with depth,
   the twin of xmas-opening.js: the same flat pixel people, in Kinan's own room. Dawn on his 11th birthday, Shad's DO-NOT-OPEN present, one tiny peek,
   and Glitchy is out of the box, round the room, past Mom and out of the window. The flight over the real map goes on where this ends (index.html cutToMap).

     KvmOpening.play({
       host,                    // the element to cover (default: the whole window)
       three: 'path/three.min.js' or the path of three.module.js, or an already loaded THREE (r159/r160)
       clip: (who, text, id) => url // where a line's recording is; default: audioBase + '<id>.mp3'
       audioBase: 'audio/lines/w01/',
       audio: AudioSys.ctx,     // the game's own AudioContext, so an iPhone that already plays sound plays this too (optional)
       sound: true,             // false: silent, words only
       vol: { voice: 1, music: 1, sfx: 1 }, // how loud (optional)
       subs: true,              // false: no words for what is said
       skip: true,              // false: whoever plays this has a Skip button and looks after taps and keys itself
       from: 0,                 // start at this second (tests)
       onStart: () => {},       // the picture is up
       onLine: (id) => {},      // somebody says this line (its id in audio/lines/lines.js)
       onDone: (how) => {}      // ALWAYS called, exactly once: 'done', 'skipped' or 'failed' (no 3D, no file, too slow: carry on with the old bedroom)
     })                         // gives back { stop() }
     KvmOpening.prepare({ three })   // optional: fetch the 3D code early

   Nothing here starts by itself, keeps anything, or stays behind: the picture, the sound, the keys and the timers are all gone before onDone.
   ============================================================================ */
(function () {
'use strict';
let THREE_ = null, loading = null, running = null;
function load(src) {
  if (THREE_) return Promise.resolve(THREE_);
  if (src && typeof src === 'object') return Promise.resolve(THREE_ = src);
  if (loading) return loading;
  const url = new URL(src || 'vendor/three.min.js', document.baseURI).href;
  loading = (/module[^/]*\.js(\?|$)/.test(url) ? import(url) : new Promise((ok, no) => { const had = window.THREE, s = document.createElement('script'); s.src = url; s.onload = () => { const t = window.THREE; s.remove(); if (had) window.THREE = had; else try { delete window.THREE; } catch (e) { window.THREE = undefined; } t ? ok(t) : no(new Error('no THREE')); }; s.onerror = () => { s.remove(); no(new Error('three.js did not load')); }; document.head.appendChild(s); })).then((t) => (THREE_ = t));
  loading.catch(() => { loading = null; }); return loading;
}
/* everything below is made fresh for each showing and thrown away after it */
function make(T) {

const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const V3 = (x, y, z) => new T.Vector3(x, y, z);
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

const pix = (w, h, draw, rx = 1, ry = rx) => { const t = tex(w, h, draw, { pixel: true }); t.repeat.set(rx, ry); return t; };
/* pixels that stay sharp up close and do not shimmer far away: every one is painted k times as big */
const pixS = (w, h, k, draw) => tex(w * k, h * k, (g) => { g.imageSmoothingEnabled = false; g.scale(k, k); draw(g, w, h); });
const px1 = (g, c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const hop = (S, m, h = 0.5, d = 0.4) => { const y = m.userData.y || 0; S.anim(d, (k) => { m.position.y = y + Math.sin(k * PI) * h; }); };
const mixc = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();

/* Kinan, Mom, Shad and Glitchy: the same pixels as in the game (index.html KINAN, MOM, SHAD, cutGlitchy), built here as little 3D figures. */
const PAL = { g: '#4a4f57', w: '#f4f1e8', h: '#4a2c1a', s: '#d9a27a', k: '#1b1220', r: '#c2414f', c: '#ece4d2', m: '#7d1f33', y: '#f6c445', j: '#3f63a8', H: '#2b2126', t: '#b88a3e', d: '#3b2618', p: '#9b2d6b', J: '#2b2f45', b: '#2a5bd7', o: '#ff8a3d', R: '#e8364b', P: '#f39ac0', u: '#7a3f26', E: '#44c55a', G: '#2f6b3a', T: '#c4ad84', V: '#8a8a98', q: '#6b6f7a', Q: '#c9c9cf', F: '#4f7a5a', a: '#9a9aa6', A: '#5e5e6a', n: '#a8692e', L: '#6b3f18', W: '#f0e2c8', Y: '#f3e6a6', S: '#c98d63', l: '#c6f03a', v: '#5b46a8', K: '#b97f57', x: '#43328a', X: '#7a5847', z: '#1f2236', f: '#ecbd98', e: '#2f9a95', i: '#b49ad8' };
const LEG = (c) => ['....jjj..jjj....', '....jjj..jjj....', '...kkkk..kkkk...'].map((r) => r.replace(/j/g, c));
const SPR = {
  kinan: { rows: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhsssssshhk..', '..khsddssddshk..', '.kSssskssksssSk.', '.kSssssssssssSk.', '.hksssussusssk..', '.dhksssuusssk...', '.hkrrrrrrrrrrk..', 'dkrrrrryyrrrrrk.', 'hkrrrrrwwrrrrrk.', 'Rsrrrrrwwrrrrrsk', 'ksrrrrmmmrrrrrsk', '..kjjjjjjjjjjk..', '..kjjjj..jjjjk..', '....jjj..jjj....', '...JRJJ..JJRJ...', '...wwww..wwww...'] },
  mom: { rows: ['......kkkk......', '.....kHHHHk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHk..', '..kHSkSSSSkSHk..', '..kHSSSSSSSSHk..', '..kHSSmwwmSSHk..', '...kHSSSSSSHk...', '..kvvSSSSSSvvk..', '.kvvvvwSSwvvvvk.', '.kvvvvvwwvvvvvk.', 'kSvvvvvvvvvvvvSk', 'kSvvvvvvvvvvvvSk', '..kJJJJJJJJJJk..', '..kJJJ....JJJk..'].concat(LEG('J')) },
  shad: { rows: ['QQQ..kkkkkk.....', 'an.kkbbbbbbkk...', '.nkbbbbbbbbbbk..', '.nbbbbbbbbbbbbk.', '.nkhHHHsHHHshk..', '.nkhssssssssk...', 'kQkhsLLLLsshk...', 'kQ.kswwwwssk....', 'kgkgoloooologk..', '.kggoloooologgk.', '.kgggloooolgQgk.', '.kgggllllllQQQk.', '..kLLLyLLLykLk..', '..knnnnnnnnnnk..', '..knnnn..nnnnk..'].concat(LEG('n')) },
  glitchy: { map: { M: '#ff3df0', v: '#7a2fd0', V: '#8f45e6', c: '#00ffd0' }, rows: ['kkkkkkkkkkkkkkkk', 'kMMMMMMMMMMMMMMk', 'kMMMMMMMMMMMMMMk', 'kVvvvvvvvvvvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kvvvvkkkkkkvvvvk', 'kcccccccccccccck', 'kcccccccccccccck', 'kvvvvvvvvvvvvvvk', 'kkkkkkkkkkkkkkkk'] },
};
const BACK = {
  kinan: { 2: '..khhhhhhhhhhk..', 3: '..khhhdhhdhhhk..', 4: '.kSshhhhhhhhsSk.', 5: '.kSshhdhhdhhsSk.', 6: '.hkhhhhhhhhhhk..', 7: '.dhksshhhhssk...', 9: 'dkrrrrrrrrrrrrk.', 10: 'hkrrrrrrrrrrrrk.', 11: 'Rsrrrrrrrrrrrrsk', 12: 'ksrrrrrrrrrrrrsk' },
  mom: { 2: '...kkHkkkkHkk...', 4: '..kHHHHXHHHHHk..', 5: '..kHHHHHXHHHHk..', 6: '..kHHHHXHHHHHk..', 7: '...kHHHHXHHHk...', 8: '..kvvkHXHHkvvk..', 9: '.kvvvvkHHkvvvvk.', 10: '.kvvvvvvvvvvvvk.', 11: 'kSvvvvvxxvvvvvSk', 12: 'kSvvvvvxxvvvvvSk', 14: '..kJzz....zzJk..' },
  shad: { 4: '.nkhhhhhhhhhhk..', 5: '.nkhhhdhhdhhk...', 6: 'kQkhhhhhhhhhk...', 7: 'kQ.ksssssssk....', 8: 'kgkgoolooloogk..', 9: '.kggooolloooggk.', 10: '.kgggoolloogQgk.', 12: '..kLLLLLLLLkLk..', 14: '..kunnu..unnuk..' },
};
/* the rows seen from behind, in the front's own columns. Never a hole and never an extra pixel, so the outline stays the same */
function backRows(name) { const s = SPR[name]; if (s.back) return s.back; const b = BACK[name] || {}; return (s.back = s.rows.map((r, y) => { const q = b[y]; return q ? [...r].map((c, x) => (c === '.' ? '.' : q[x] && q[x] !== '.' ? q[x] : c)).join('') : r; })); }
/* a character as a solid little figure: only the outside faces of its pixels are built */
const GEO = {};
function figure(name, px = 0.055, deep = 4) {
  const key = name + deep; let g = GEO[key];
  if (!g) {
    const s = SPR[name], rows = s.rows, behind = backRows(name), H = rows.length, W = rows[0].length, P = [], Nn = [], C = [], I = [];
    const col = (x, y) => { const c = rows[y] && rows[y][x]; return !c || c === '.' ? null : (s.map && s.map[c]) || PAL[c] || null; }, col2 = (x, y) => { const c = behind[y][x]; return (s.map && s.map[c]) || PAL[c]; }, k = new T.Color();
    const quad = (a, b, c, d, n) => { const i = P.length / 3; for (const v of [a, b, c, d]) { P.push(...v); Nn.push(...n); C.push(k.r, k.g, k.b); } I.push(i, i + 1, i + 2, i, i + 2, i + 3); };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = col(x, y); if (!c) continue; const cb = col2(x, y) || c, two = cb !== c, zs = two ? [[-deep / 2, 0, cb], [0, deep / 2, c]] : [[-deep / 2, deep / 2, c]]; k.set(c);
      const x0 = x - W / 2, x1 = x0 + 1, y1 = H - y, y0 = y1 - 1, z = deep / 2;
      quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1]); k.set(cb); quad([x1, y0, -z], [x0, y0, -z], [x0, y1, -z], [x1, y1, -z], [0, 0, -1]);
      /* seen from the side, the front half is the front's colour and the back half is the back's */
      const inn = (d, rear) => { if (cb !== PAL.k && rear) return cb; if (c !== PAL.k && !rear) return c; for (let i = 1; i < 4; i++) { const q = rear ? (behind[y][x + d * i] && behind[y][x + d * i] !== '.' ? col2(x + d * i, y) : null) : col(x + d * i, y); if (!q) break; if (q !== PAL.k) return q; } return rear ? cb : c; }, side = [[-deep / 2, 0, 1], [0, deep / 2, 0]];
      for (const [a, b, rear] of side) {
        if (!col(x - 1, y)) { k.set(inn(1, rear)); quad([x0, y0, a], [x0, y0, b], [x0, y1, b], [x0, y1, a], [-1, 0, 0]); }
        if (!col(x + 1, y)) { k.set(inn(-1, rear)); quad([x1, y0, b], [x1, y0, a], [x1, y1, a], [x1, y1, b], [1, 0, 0]); }
      }
      for (const [a, b, q] of zs) { k.set(q);
      if (!col(x, y - 1)) quad([x0, y1, b], [x1, y1, b], [x1, y1, a], [x0, y1, a], [0, 1, 0]);
      if (!col(x, y + 1)) quad([x0, y0, a], [x1, y0, a], [x1, y0, b], [x0, y0, b], [0, -1, 0]); }
    }
    g = GEO[key] = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I);
  }
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true })); m.scale.setScalar(px); m.castShadow = true; m.userData.px = px; m.userData.name = name; return m;
}

/* the same characters with legs that run, a mouth that talks and eyes that blink. Kinan can also sleep */
const FACE = { mom: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63' }, shad: { e: [], m: [5, 8, 7], s: '#d9a27a' }, kinan: { e: [[6, 4], [9, 4]], m: [7, 8, 7], s: '#d9a27a' } };
const NAMES = { mom: 'MOM', shad: 'SHAD', kinan: 'KINAN' };
function puppet(S, name, x, z, px = 0.08) {
  const sp = SPR[name], F = FACE[name], nl = 3, all = sp.rows, rear = backRows(name), up = all.slice(0, -nl), low = all.slice(-nl), g = new T.Group(), part = (id, rows, back) => { SPR[id] = { rows, map: sp.map, back }; const m = figure(id, 1); m.userData = {}; return m; };
  const body = part(name + '_b', up, rear.slice(0, -nl)); body.position.y = nl; const b = new T.Group(); b.add(body); g.add(b);
  const legs = [0, 1].map((k) => { const half = (r) => [...r].map((c, i) => ((i < 8) === (k === 0) ? c : '.')).join(''), m = part(name + '_l' + k, low.map(half), rear.slice(-nl).map(half)), h = new T.Group(); m.position.y = -nl; h.position.y = nl; h.add(m); g.add(h); return h; });
  const y0 = (r) => nl + up.length - 1 - r, bx = (w, h, c, d = 0.3) => new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshLambertMaterial({ color: c })), lids = F.e.map(([ex, ey]) => { const m = bx(1.02, 1.02, F.s); m.position.set(ex - 7.5, y0(ey) + 0.5, 2); m.visible = false; b.add(m); return m; });
  /* fast asleep: the lids are down, with one dark line of lashes each */
  const lash = F.e.map(([ex, ey], i) => { const m = bx(2.2, 0.42, '#3b2618', 0.36); m.position.set(ex - 7.5 + (i ? 0.4 : -0.4), y0(ey) + 0.16, 2.02); m.visible = false; b.add(m); return m; });
  const mo = bx(F.m[1] - F.m[0] + 1, 1, '#4a1020'); mo.position.set((F.m[0] + F.m[1]) / 2 - 7.5, y0(F.m[2]) + 0.2, 2); mo.visible = false; b.add(mo);
  g.scale.setScalar(px); g.position.set(x, 0, z); S.scene.add(g); const u = g.userData = { px, y: 0, name, walk: 0, talk: 0, legs, body: b }; let bl = rnd(1, 4), ph = rnd(9);
  S.folk[NAMES[name]] = g;
  S.tick((dt, t) => {
    bl -= dt; if (bl < 0) bl = rnd(1.6, 5); lids.forEach((l) => { l.visible = !!u.sleep || bl < 0.12 || u.shut > t; }); lash.forEach((l) => { l.visible = !!u.sleep || u.shut > t; });
    const tk = S.talking(u, t), open = tk || u.gasp > t; mo.visible = open && (u.gasp > t || Math.sin(t * 24) > -0.2); if (tk) mo.scale.y = 0.7 + 0.8 * Math.abs(Math.sin(t * 17)); else if (open) mo.scale.y = 1.7; b.rotation.z = (tk ? Math.sin(t * 12) * 0.035 : 0) + (u.lean || 0);
    u.w = lerp(u.w || 0, u.walk, 1 - Math.exp(-12 * dt)); const s = Math.sin(t * (u.gait || 16)), kick = u.kick || 0; legs[0].rotation.x = s * 0.75 * u.w - (u.sit || 0) * 1.45; legs[1].rotation.x = -s * 0.75 * u.w - (u.sit || 0) * 1.45; legs[0].rotation.z = -kick; legs[1].rotation.z = kick; b.position.y = Math.abs(s) * 0.9 * u.w; b.scale.y = 1 + Math.sin(t * 2.2 + ph) * 0.012 + (tk ? Math.sin(t * 20) * 0.02 : 0);
  });
  return g;
}

/* All sound is made here except the voices, which are the game's own recordings. It can borrow the game's sound system (o.audio), so an iPhone that is already playing the game's sound plays this too. */
const SND = {
  ac: null, own: false, on: true, buf: {}, vol: { voice: 1, music: 1, sfx: 1 },
  wake(a, on) {
    this.on = on; if (!on) return; const A = window.AudioContext || window.webkitAudioContext; if (!a && !A) return;
    try {
      const ac = this.ac = a || new A(); this.own = !a; if (ac.state !== 'running' && ac.resume) { const p = ac.resume(); if (p && p.catch) p.catch(() => { }); }
      this.out = ac.createGain(); this.out.gain.value = 0.9; const c = ac.createDynamicsCompressor(), lim = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12; const post = this.post = ac.createGain(); post.gain.value = 0.62; this.out.connect(c); c.connect(lim); lim.connect(post); post.connect(ac.destination);
      this.mus = ac.createGain(); this.mus.gain.value = this.mv; const mg = ac.createGain(); mg.gain.value = this.vol.music; this.mus.connect(mg); mg.connect(this.out); this.fx = ac.createGain(); const fg = ac.createGain(); fg.gain.value = this.vol.sfx; this.fx.connect(fg); fg.connect(this.out);
      const n = this.noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { this.ac = null; }
  },
  end() { clearInterval(this.mt); const ac = this.ac; this.ac = null; if (!ac) return; this.hush1(ac); try { this.post.gain.setTargetAtTime(0, ac.currentTime, 0.05); } catch (e) { /* gone */ } const p = this.post, own = this.own; setTimeout(() => { try { p.disconnect(); if (own) ac.close(); } catch (e) { /* gone */ } }, 400); this.buf = {}; },
  hush1(ac = this.ac) { if (this.vs && ac) try { this.vs.stop(ac.currentTime); } catch (e) { /* already over */ } this.vs = null; },
  duck(s) { if (!this.ac) return; const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.hs ? 0 : this.mv * 0.36, t, 0.05); g.setTargetAtTime(this.hs ? 0 : this.mv, t + s, 0.3); const x = this.fx.gain; x.cancelScheduledValues(t); x.setTargetAtTime(0.5, t, 0.05); x.setTargetAtTime(1, t + s, 0.2); },
  hush(on) { this.hs = on; if (this.ac) { const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? 0 : this.mv, t, 0.2); } },
  burst(len, f, v, type = 'bandpass', at = 0, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); s.connect(b); b.connect(g); g.connect(dest || this.fx); s.start(t, Math.random() * 0.2); s.stop(t + len + 0.02); },
  tone(f, len, v, type = 'sine', at = 0, to, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + Math.max(0, at), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + len + 0.02); },
  thud(k = 1) { this.tone(130, 0.22, 0.6 * k, 'sine', 0, 45); this.burst(0.05, 700, 0.25 * k, 'lowpass'); },
  rattle() { for (let i = 0; i < 4; i++) this.burst(0.03, 1500 + rnd(900), 0.22, 'bandpass', 0.03 + i * 0.045); },
  pop() { this.tone(260, 0.12, 0.6, 'sine', 0, 900); this.burst(0.05, 2400, 0.5); },
  boom(k = 1) { this.tone(110, 0.7, 0.9 * k, 'sine', 0, 32); this.burst(0.6, 260, 0.9 * k, 'lowpass'); },
  bell(f = 1318, at = 0, v = 0.22) { this.tone(f, 1.1, v, 'sine', at); this.tone(f * 2.76, 0.5, v * 0.35, 'sine', at); },
  sparkle() { [1568, 1976, 2349, 3136].forEach((f, i) => this.bell(f, i * 0.06, 0.12)); },
  boing() { this.tone(200, 0.28, 0.4, 'triangle', 0, 620); },
  whoosh() { this.burst(0.7, 900, 0.5, 'bandpass'); this.burst(0.5, 2200, 0.25, 'bandpass', 0.15); },
  creak(at = 0) { for (let i = 0; i < 7; i++) this.tone(170 + i * 16, 0.045, 0.14, 'sawtooth', at + i * 0.045, 120 + i * 10); },
  step(k = 1) { this.burst(0.07, 1500, 0.2 * k, 'bandpass'); this.tone(170, 0.09, 0.2 * k, 'sine', 0, 70); },
  poof() { this.burst(0.5, 700, 0.8, 'lowpass'); this.burst(0.35, 3000, 0.2, 'highpass', 0.03); },
  gasp() { this.tone(660, 0.1, 0.2, 'square', 0, 990); this.tone(990, 0.22, 0.2, 'square', 0.09, 1320); },
  crack() { this.burst(0.09, 3800, 0.8, 'highpass'); this.tone(1900, 0.07, 0.3, 'square', 0, 300); this.burst(0.2, 900, 0.4); },
  whistle(up, v = 0.16) { this.tone(up ? 500 : 2100, 0.7, v, 'sine', 0, up ? 2100 : 500); },
  /* this morning's own noises: a bird, the crash of the lid, one swoop of Glitchy, paper, a book on the floor, wind */
  chirp(at = 0, k = 1) { for (let i = 0; i < 3; i++) this.tone(2600 + i * 260 * k, 0.07, 0.05, 'sine', at + i * 0.1, 3400 + i * 120); },
  zip(up = true, k = 1) { const a = up ? 520 : 1500, b = up ? 1700 : 420; this.tone(a, 0.34, 0.09 * k, 'square', 0, b); this.tone(a * 1.5, 0.26, 0.05 * k, 'sawtooth', 0.03, b * 1.4); this.burst(0.42, 1500, 0.3 * k, 'bandpass'); },
  flutter(k = 1) { for (let i = 0; i < 6; i++) this.burst(0.05, 3200 + rnd(1800), 0.1 * k, 'highpass', i * 0.055 + rnd(0.02)); },
  thump(k = 1) { this.tone(160, 0.12, 0.3 * k, 'sine', 0, 60); this.burst(0.05, 900, 0.18 * k, 'lowpass'); },
  hum(len) { for (const [f, v] of [[82, 0.16], [123.5, 0.1], [247, 0.05]]) this.tone(f, len, v, 'sawtooth', 0, f * 1.9); this.burst(len, 420, 0.1, 'bandpass'); },
  wind(len = 2.2, k = 1) { this.burst(len, 520, 0.42 * k, 'bandpass'); this.burst(len * 0.7, 1300, 0.16 * k, 'bandpass', 0.12); },
  ding() { this.bell(1047, 0, 0.16); this.bell(1319, 0.09, 0.16); this.bell(1568, 0.18, 0.16); },
  /* mumbling, if a recording cannot be reached */
  babble(who, text) { if (!this.ac || !this.vol.voice) return; const b = { MOM: 330, SHAD: 165, KINAN: 440, GLITCHY: 900 }[who] || 260; let at = 0.02; for (let i = 0; i < text.length && at < 2.6; i += 2) { if (text[i] === ' ') { at += 0.045; continue; } this.tone(b * (0.85 + (text.charCodeAt(i) % 9) * 0.045), 0.062, 0.13 * this.vol.voice, 'square', at); at += 0.068; } this.duck(at); },
  /* fetched and unpacked before the curtain goes up, so nobody waits for a voice */
  async load(name, url) { if (!this.ac) return; const ac = this.ac, r = await fetch(url); if (!r.ok) throw 0; const raw = await r.arrayBuffer(); this.buf[name] = await new Promise((ok, no) => { const p = ac.decodeAudioData(raw, ok, no); if (p && p.then) p.then(ok, no); }); },
  voice(name, loud = 1.5) { if (!this.ac || !this.buf[name]) return 0; this.hush1(); const b = this.buf[name], s = this.ac.createBufferSource(), g = this.ac.createGain(); this.vs = s; g.gain.value = loud * this.vol.voice; s.buffer = b; s.connect(g); g.connect(this.out); s.start(this.ac.currentTime); if (this.vol.voice) this.duck(b.duration); return b.duration; },
  /* old tunes that belong to everybody. m: [note, beats], h: [chord, beats] */
  songs: (() => {
    const n = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [+a, +(b || 1)]; }), h = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [a, +(b || 1)]; });
    return {
      /* Good Morning to All, 1893: the tune everybody sings on a birthday. From a music box */
      bday: { bar: 3, up: 1, m: n('67:.75 67:.25 69 67 72 71:2 67:.75 67:.25 69 67 74 72:2 67:.75 67:.25 79 76 72 71 69 77:.75 77:.25 76 72 74 72:5'), h: h('G:1 C:3 G:3 G:3 C:3 C:3 F:3 C:1 G:2 C:5') },
      /* In the Hall of the Mountain King, Grieg, 1875: tiptoe, tiptoe, RUN */
      king: { bar: 4, up: 0, m: n('57:.5 59:.5 60:.5 62:.5 64:.5 60:.5 64 63:.5 59:.5 63 62:.5 58:.5 62 57:.5 59:.5 60:.5 62:.5 64:.5 60:.5 64:.5 69:.5 67:.5 64:.5 60:.5 64:.5 67:2 69:.5 71:.5 72:.5 74:.5 76:.5 72:.5 76 75:.5 71:.5 75 74:.5 70:.5 74 69:.5 71:.5 72:.5 74:.5 76:.5 72:.5 76:.5 81:.5 79:.5 76:.5 72:.5 76:.5 79:2'), h: h('Am:4 Am:4 Am:4 C:4 Am:4 Am:4 Am:4 C:4') }
    };
  })(),
  chords: { C: [36, 0, 4, 7], G: [43, 0, 4, 7], F: [41, 0, 4, 7], Am: [45, 0, 3, 7] },
  lv: 0, mv: 0.34,
  /* lv 0: the music box alone. 2: with a plucked bass and a small drum, for running */
  music(song, bpm = 110) {
    clearInterval(this.mt); this.hs = false; if (!this.ac || !song) return; this.hush(false); const f = (n) => 440 * Math.pow(2, (n - 69) / 12), M = this.mus, S = this.songs[song], ev = [], b = 60 / bpm; let i = 0, at = this.ac.currentTime + 0.1, t0 = 0;
    for (const [n, l] of S.m) { ev.push([t0, 'm', n, l]); t0 += l; } S.len = t0; t0 = 0; for (const [c, l] of S.h) { ev.push([t0, 'h', c, l]); t0 += l; } for (let k = S.up; k < S.len; k++) ev.push([k, 'b', (k - S.up) % S.bar]); ev.sort((a, c) => a[0] - c[0]);
    const go = () => { if (!this.ac) return clearInterval(this.mt); if (document.hidden) { at = Math.max(at, this.ac.currentTime + 0.2 - (ev[i] ? ev[i][0] * b : 0)); return; } const lv = this.lv; for (; ;) {
      const [bt, ty, n, l] = ev[i], t = at + bt * b - this.ac.currentTime; if (t > 0.4) break; if (t > -0.3) {
        if (ty === 'm') { if (lv < 2) { this.tone(f(n + 12), 1.3, 0.42, 'sine', t, 0, M); this.tone(f(n + 24) * 1.003, 0.6, 0.13, 'sine', t, 0, M); this.tone(f(n + 31), 0.2, 0.05, 'sine', t, 0, M); } else { this.tone(f(n), 0.2, 0.4, 'triangle', t, 0, M); this.tone(f(n + 12), 0.13, 0.12, 'square', t, 0, M); } }
        if (ty === 'h') { const [r, ...c] = this.chords[n]; if (lv < 2) { this.tone(f(r + 12), Math.max(0.5, l * b * 0.95), 0.26, 'triangle', t, 0, M); for (let k = 1; k < l; k++) this.tone(f(r + 24 + c[k % 3]), 0.5, 0.09, 'sine', t + k * b, 0, M); } else for (let k = 0; k < l; k++) this.tone(f(r + (k % 2 ? 19 : 12)), 0.2, 0.5, 'triangle', t + k * b, 0, M); }
        if (ty === 'b' && lv > 1) { this.burst(0.03, 5200, 0.1, 'highpass', Math.max(0, t + b / 2), M); if (n % 2) this.burst(0.06, 1900, 0.16, 'bandpass', Math.max(0, t), M); else this.tone(110, 0.14, 0.5, 'sine', t, 45, M); }
      } if (++i >= ev.length) { at += S.len * b; i = 0; } } }; go(); this.mt = setInterval(go, 120);
  }
};

/* The stage: a camera that is told what to look at, the morning light, sparks and paper bits */
class Scene {
  constructor(r, w, h, ui) {
    Object.assign(this, { r, w, h, ui, t: 0, timers: [], anims: [], ticks: [], shake: 0, dead: false, folk: {}, day: 0, dim: 1, blaze: 1, wind: 0.25, gust: 0 });
    const s = this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(27, 1, 0.1, 260); s.add(this.cam); this.look = V3(0, 0, 0);
    this.hemi = new T.HemisphereLight('#fff', '#888', 1); this.key = new T.DirectionalLight('#fff', 1); this.key.position.set(-3, 5, 9); this.rim = new T.DirectionalLight('#8f7cff', 0.5); this.rim.position.set(-8, 4, 2); s.add(this.hemi, this.key, this.rim);
    /* the sun really stands outside: it comes in by the window and nowhere else, and the frame and the curtains throw their shadows on the floor */
    const d = this.sun = new T.DirectionalLight('#ffd09a', 4); d.castShadow = true; d.shadow.mapSize.set(2048, 1024); Object.assign(d.shadow.camera, { left: -11, right: 11, top: 6.5, bottom: -6.5, near: 1, far: 44 }); d.shadow.bias = -0.0008; d.shadow.normalBias = 0.03; d.shadow.radius = 5; d.target.position.set(0, 0.6, 1.4); s.add(d, d.target); this.lamp = new T.PointLight('#00ffd0', 0, 9, 1.5); s.add(this.lamp);
    /* bits of paper, and little lights */
    const pool = (n, geo, mat) => { const im = new T.InstancedMesh(geo, mat, n); im.frustumCulled = false; im.instanceMatrix.setUsage(T.DynamicDrawUsage); for (let i = 0; i < n; i++) im.setColorAt(i, new T.Color('#fff')); s.add(im); return { im, n, i: 0, p: Array.from({ length: n }, () => ({ life: 0, p: V3(0, -50, 0), v: V3(0, 0, 0), a: V3(0, 0, 0), w: V3(0, 0, 0), s: 1, g: 1 })) }; };
    this.paper = pool(200, new T.PlaneGeometry(0.085, 0.06), new T.MeshLambertMaterial({ side: T.DoubleSide })); this.light = pool(170, new T.BoxGeometry(0.075, 0.075, 0.075), new T.MeshBasicMaterial({ toneMapped: false })); this.flushBits(0);
    this.glowTex = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); });
    this.M = { vc: new T.MeshLambertMaterial({ vertexColors: true }), lit: new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), out: new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }) };
    this.c = { x: 0, y: 1.5, z: 0, w: 9, h: 5, pw: 5, yaw: 0, pyaw: 0, pitch: 0.12, sub: 0.07 }; this.fit(w, h);
  }
  fit(w, h) { this.w = w; this.h = h; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  after(s, f) { this.timers.push({ t: this.t + s, f }); }
  tick(f) { this.ticks.push(f); return f; }
  anim(d, f, done) { const a = { t: 0, d, f, done }; this.anims.push(a); return a; }
  add(o, x, y, z) { if (x !== undefined) o.position.set(x, y, z); this.scene.add(o); return o; }
  glow(col, size, x, y, z, op = 0.8) { const s = new T.Sprite(new T.SpriteMaterial({ map: this.glowTex, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); s.scale.setScalar(size); return this.add(s, x, y, z); }
  /* throw some: q: S.paper or S.light */
  toss(q, p, cols, n = 4, o = {}) { const c = new T.Color(), pow = o.pow || 1; for (let i = 0; i < n; i++) { const b = q.p[q.i]; b.p.copy(p); if (o.wide) b.p.add(V3(rnd(-o.wide, o.wide), rnd(-o.wide, o.wide), rnd(-o.wide, o.wide))); b.v.set(rnd(-1.6, 1.6), rnd(o.low === undefined ? 0.6 : o.low, 3), rnd(-1.6, 1.6)).multiplyScalar(pow); if (o.v) b.v.addScaledVector(o.v, o.vk || 1); b.a.set(rnd(TAU), rnd(TAU), rnd(TAU)); b.w.set(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)); b.life = o.life ? rnd(o.life * 0.6, o.life) : rnd(2.4, 4.4); b.s = rnd(0.6, 1.5) * (o.size || 1); b.g = o.g === undefined ? 1 : o.g; q.im.setColorAt(q.i, c.set(pick(cols))); q.i = (q.i + 1) % q.n; } q.im.instanceColor.needsUpdate = true; }
  flushBits(dt) { const m = this.mx || (this.mx = new T.Matrix4()), r = this.qx || (this.qx = new T.Quaternion()), e = this.ex || (this.ex = new T.Euler()), s = this.sx || (this.sx = V3(1, 1, 1)); for (const q of [this.paper, this.light]) { for (let i = 0; i < q.n; i++) { const b = q.p[i]; if (b.life > 0) { b.life -= dt; b.v.y -= 6 * b.g * dt; b.v.multiplyScalar(Math.exp(-1.6 * dt)); b.p.addScaledVector(b.v, dt); if (b.p.y < 0.03 && b.p.z > -3.4) { b.p.y = 0.03; b.v.set(0, 0, 0); b.a.x = PI / 2; } else b.a.addScaledVector(b.w, dt); } m.compose(b.p, r.setFromEuler(e.set(b.a.x, b.a.y, b.a.z)), s.setScalar(b.life > 0 ? b.s * Math.min(1, b.life * 2) : 0)); q.im.setMatrixAt(i, m); } q.im.instanceMatrix.needsUpdate = true; } }
  /* where to look. w, h: how much has to be in the picture; pw: how wide on a screen held upright (px, py: where, if somewhere else); d: seconds to get there (0: a cut) */
  shot(o, d = 0, ease = smooth) { const to = Object.assign({}, { yaw: 0, pitch: 0.1, z: 0, sub: 0.05 }, o), c = this.c, from = Object.assign({}, c); to.pw = to.pw || Math.min(to.w, 4.4); if (to.pyaw === undefined) to.pyaw = to.yaw * 0.7; if (to.px === undefined) to.px = to.x; if (to.py === undefined) to.py = to.y; if (to.ph === undefined) to.ph = 0; this.chase = null; if (this.sa) this.anims = this.anims.filter((a) => a !== this.sa); this.drift = 0; if (!d) { Object.assign(c, to); this.sa = null; return; } this.sa = this.anim(d, (k) => { const e = ease(k); for (const q in to) c[q] = lerp(from[q] ?? to[q], to[q], e); }, () => { this.sa = null; }); }
  /* somebody has something to say. The mouth moves only while there is something to hear */
  talking(u, t) { const q = u.says; if (!q) return false; const s = t - q.t; if (s > q.len) { u.says = null; return false; } return q.at.some(([a, b]) => s >= a && s < b); }
  say(id) { const [who, text, secs, at, label] = LINES[id], f = this.folk[who]; if (f) f.userData.says = { t: this.t, at, len: secs }; if (!SND.voice(id, who === 'GLITCHY' ? 2.4 : 1.5)) SND.babble(who, text); this.ui.say(id, label || who, text, secs + 0.15); return secs; }
  step(dt) {
    if (this.dead) return; dt = Math.min(dt, 0.05); const sl = this.slow || 1; this.t += dt; const due = this.timers.filter((x) => x.t <= this.t).sort((a, b) => a.t - b.t); for (const x of due) { this.timers.splice(this.timers.indexOf(x), 1); x.f(); if (this.dead) return; }
    for (const a of this.anims.slice()) { if (!this.anims.includes(a)) continue; a.t += dt * sl; const k = Math.min(1, a.t / a.d); a.f(k, dt); if (k >= 1) { const i = this.anims.indexOf(a); if (i >= 0) this.anims.splice(i, 1); a.done && a.done(); } }
    this.gust *= Math.exp(-0.9 * dt); for (const f of this.ticks) f(dt * sl, this.t); this.flushBits(dt * sl);
    /* the light of the morning: day 0 (just before the sun) to 1. dim: how much of it is left while something else shines */
    const D = this.day, q = this.dim, C = (a, b) => this.kc.set(a).lerp(this.kd.set(b), D); this.kc = this.kc || new T.Color(); this.kd = this.kd || new T.Color(); this.hemi.color.copy(C('#5d5ac0', '#d9ccff')); this.hemi.groundColor.copy(C('#4a3a6a', '#a8705a')); this.hemi.intensity = lerp(0.9, 1.5, D) * q; this.key.color.copy(C('#c08ad0', '#ffe0c4')); this.key.intensity = lerp(0.5, 2.15, D) * q; this.rim.intensity = lerp(0.35, 0.6, D) * q; this.sun.color.copy(C('#ff7a3c', '#ffcf96')); this.sun.intensity = lerp(1.2, 5.6, smooth(D * 1.4)) * lerp(0.35, 1, q); this.M.out.color.copy(C('#a87aa0', '#ffffff'));
    const el = lerp(0.17, 0.42, D), az = lerp(0.44, 0.58, D); this.sun.position.set(this.sun.target.position.x + Math.sin(az) * Math.cos(el) * 22, this.sun.target.position.y + Math.sin(el) * 22, this.sun.target.position.z - Math.cos(az) * Math.cos(el) * 22);
    /* the camera is never quite still: it creeps in. While something flies about, it goes along */
    const c = this.c; if (this.chase) { const [m, x0, x1, y0, y1, k] = this.chase, e = 1 - Math.exp(-k * dt); c.x += (clamp(m.position.x, x0, x1) - c.x) * e; c.y += (clamp(m.position.y, y0, y1) - c.y) * e; c.px += (clamp(m.position.x, x0 - 0.9, x1 + 0.9) - c.px) * e; c.py += (clamp(m.position.y, y0, y1) - c.py) * e; }
    this.shake *= Math.exp(-6 * dt); this.drift = (this.drift || 0) + dt; const half = Math.tan(this.cam.fov * PI / 360), p = this.w / this.h, up = p < 1, wd = up ? c.pw : c.w, DD = Math.max((up && c.ph ? c.ph : c.h) / 2 / half, wd / 2 / (half * p)) * (calm ? 1 : 1 - Math.min(0.05, this.drift * 0.008)), k = calm ? 0 : this.shake * 0.25, sw = calm ? 0 : Math.sin(this.t * 0.35) * 0.012, X = up ? c.px : c.x, cy = (up ? c.py : c.y) - (c.sub - 0.06 * clamp((0.95 - p) * 3, 0, 1)) * 2 * half * DD;
    const yw = up ? c.pyaw || 0 : c.yaw; this.cam.position.set(X + Math.sin(yw + sw) * Math.cos(c.pitch) * DD + rnd(-k, k), Math.max(0.3, cy + Math.sin(c.pitch) * DD + rnd(-k, k)), c.z + Math.cos(yw + sw) * Math.cos(c.pitch) * DD); this.look.set(X, cy, c.z); this.cam.lookAt(X, cy, c.z);
  }
  draw() { this.r.render(this.scene, this.cam); }
  dispose() { this.dead = true; this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); for (const m of o.material ? [].concat(o.material) : []) { if (m.map) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); if (o.shadow && o.shadow.dispose) o.shadow.dispose(); }); for (const k in GEO) { GEO[k].dispose(); delete GEO[k]; } }
}

/* many coloured boxes in one mesh */
class Bat {
  constructor() { this.P = []; this.N = []; this.C = []; this.I = []; this.k = new T.Color(); }
  quad(a, b, c, d, n, col, lo = 1) { const i = this.P.length / 3, k = this.k.set(col); [a, b, c, d].forEach((v, j) => { const q = j < 2 ? lo : 1; this.P.push(v[0], v[1], v[2]); this.N.push(n[0], n[1], n[2]); this.C.push(k.r * q, k.g * q, k.b * q); }); this.I.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /* a box standing on y. lo: how dark its foot is. sh: for things that no lamp shines on (outside): [front, side, top] are painted lighter and darker by hand */
  box(w, h, d, x, y, z, col, lo = 0.78, skip = '', sh = null) {
    const a = x - w / 2, b = x + w / 2, e = y, f = y + h, g = z - d / 2, m = z + d / 2, q = sh ? sh.map((s) => mixc(col, s < 1 ? '#2a1c50' : '#fff0c8', s < 1 ? 1 - s : s - 1)) : [col, col, col];
    this.quad([a, e, m], [b, e, m], [b, f, m], [a, f, m], [0, 0, 1], q[0], lo); if (!skip.includes('b')) this.quad([b, e, g], [a, e, g], [a, f, g], [b, f, g], [0, 0, -1], q[0], lo);
    this.quad([b, e, m], [b, e, g], [b, f, g], [b, f, m], [1, 0, 0], q[1], lo); this.quad([a, e, g], [a, e, m], [a, f, m], [a, f, g], [-1, 0, 0], q[1], lo); this.quad([a, f, m], [b, f, m], [b, f, g], [a, f, g], [0, 1, 0], q[2]); if (!skip.includes('d')) this.quad([a, e, g], [b, e, g], [b, e, m], [a, e, m], [0, -1, 0], q[1], lo); return this;
  }
  /* pixel art with a body: every row's runs of one colour are boxes, thicker in the middle if it is round. x, y, z: the middle of its foot; s: how big a pixel is; D: how many pixels deep */
  vox(rows, map, s, D, x, y, z, round = false) {
    const H = rows.length, W = rows[0].length; rows.forEach((r, j) => { let i = 0; const deep = (q) => { if (!round) return D; const u = (q + 0.5 - W / 2) / (W / 2), v = (j + 0.5 - H / 2) / (H / 2); return Math.max(2, 2 * Math.round(D / 2 * Math.sqrt(Math.max(0, 1 - u * u * 0.95 - v * v * 0.95)))); }; while (i < W) { const c = r[i]; if (c === '.') { i++; continue; } const d = deep(i); let n = 1; while (i + n < W && r[i + n] === c && deep(i + n) === d) n++; this.box(n * s, s, d * s, x + (i + n / 2 - W / 2) * s, y + (H - 1 - j) * s, z, map[c] || PAL[c], 1); i += n; } }); return this;
  }
  mesh(mat, cast = true, get = true) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3)); g.setIndex(this.I); const m = new T.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = get; return m; }
}
/* a big flat thing (a wall, the floor) in many small pieces, so it can be darker in the corners and under the furniture. xs, ys: where the pieces meet; at: (x, y) => a point; hole: (x, y) => true where nothing is */
function sheet(xs, ys, at, n, uv, shade, mat, hole) {
  const P = [], N = [], U = [], C = [], I = [], W = xs.length, k = new T.Color(); for (const y of ys) for (const x of xs) { P.push(...at(x, y)); N.push(...n); U.push(...uv(x, y)); const s = shade(x, y); if (Array.isArray(s)) C.push(...s); else C.push(s, s, s); } void k;
  const a = at(xs[0], ys[0]), b = at(xs[1], ys[0]), c = at(xs[0], ys[1]), u = V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V3(c[0] - a[0], c[1] - a[1], c[2] - a[2])), flip = u.dot(V3(...n)) < 0;
  for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i + 1 < W; i++) { if (hole && hole((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2)) continue; const q = j * W + i; if (flip) I.push(q, q + W, q + 1, q + 1, q + W, q + W + 1); else I.push(q, q + 1, q + W, q + 1, q + W + 1, q + W); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); const m = new T.Mesh(g, mat); m.receiveShadow = true; return m;
}
const range = (a, b, s, ...also) => { const r = []; const n = Math.round((b - a) / s); for (let i = 0; i <= n; i++) r.push(a + (b - a) * i / n); for (const q of also) { if (!r.some((x) => Math.abs(x - q) < 1e-6)) r.push(q); } return r.sort((x, y) => x - y); };
/* cloth: a grid that is laid out again for every picture */
function cloth(S, nx, ny, map, put) {
  const P = new Float32Array(nx * ny * 3), U = [], I = [], o = [0, 0, 0]; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { U.push(i / (nx - 1), 1 - j / (ny - 1)); if (i < nx - 1 && j < ny - 1) { const a = j * nx + i; I.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new T.Mesh(g, new T.MeshLambertMaterial({ map, side: T.DoubleSide })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  S.tick((dt, t) => { for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { put(i / (nx - 1), j / (ny - 1), t, dt, o); const a = (j * nx + i) * 3; P[a] = o[0]; P[a + 1] = o[1]; P[a + 2] = o[2]; } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }); return S.add(m, 0, 0, 0);
}

/* ---------- Kinan's bedroom ---------- */
const R = { x0: -8.6, x1: 8.8, z0: -3.4, h: 4.9, win: { x0: 2.35, x1: 5.05, y0: 1.4, y1: 3.75 }, door: { x0: -7.45, x1: -5.85, y1: 2.55 }, bed: { x0: -5.0, x1: -1.25, z0: -3.2, z1: -1.3, y: 0.86 }, box: { x: 0.95, z: 0.95 } };
const TOYS = {
  teddy: { map: { n: '#b0713a', t: '#e8b97a', k: '#1b1220', e: '#1b1220' }, rows: ['.nn.....nn.', 'nttn...nttn', '.nnnnnnnnn.', '.nnennnenn.', '.nnntttnnn.', '.nnttkttnn.', '..ntttttn..', '.RRRRRRRRR.', 'nnnntttnnnn', 'nnntttttnnn', '.nntttttnn.', 'nnnntttnnnn', 'nttnn.nnttn'] },
  bunny: { map: { w: '#fbf6ee', P: '#ff9cb8', e: '#1b1220', n: '#e8dfd4', y: '#5bc0eb' }, rows: ['..ww...ww..', '..wPw.wPw..', '..wPw.wPw..', '..wPw.wPw..', '..wwwwwww..', '.wwwwwwwww.', '.wwewwweww.', '.PwwwPwwwP.', '.wwwewewww.', '..wwwwwww..', '.yyyyyyyyy.', 'wwwnnnnnwww', 'wwnnnnnnnww', '.wwnnnnnww.', 'wwww...wwww', 'wPPw...wPPw'] },
  robot: { map: { a: '#aab4c8', A: '#7a869e', b: '#3f7fd8', B: '#2f62b0', y: '#ffd95a', e: '#1b1220' }, rows: ['.....R.....', '.....a.....', '..aaaaaaa..', '.RaeyaeyaR.', '.RaaaaaaaR.', '..aakkkaa..', '....AAA....', '.bbbbbbbbb.', 'AbbwwwwwbbA', 'AbbwRyEwbbA', 'AbbwwwwwbbA', 'R.bbbbbbb.R', '..BB...BB..', '.AAA...AAA.'] },
  dino: { map: { G: '#3fa34a', D: '#2f7a3a', l: '#b8e08a', e: '#1b1220' }, rows: ['........GGGG.', '........GeGGG', '........GGGGG', 'D.......GGww.', 'DG.....GGG...', 'GGG...GGGG...', '.GGGGGGGGGG..', '..GGGGGllG.G.', '...GGGGllG...', '...DG..DG....', '...DD..DD....'] },
  rocket: { map: { w: '#f4f1e8', c: '#d6dcea', R: '#e8364b', b: '#5bc0eb', y: '#ffb03a' }, rows: ['....R....', '...RRR...', '...www...', '..wwwww..', '..wbbbw..', '..wbbbw..', '..wwwww..', '..wwwww..', 'R.wRRRw.R', 'RRwwwwwRR', 'RR.ccc.RR', 'R..yyy..R'] },
  cup: { map: { y: '#f6c445', Y: '#c9922f', w: '#fff3c0', n: '#5e3b20' }, rows: ['yyyyyyyyy', 'y.ywyyY.y', 'y.ywyyY.y', '.yywyyYy.', '...yyY...', '....y....', '....y....', '..yyyYY..', '..nnnnn..'] },
  soccer: { map: { w: '#f8f8fb', k: '#23202e' }, rows: ['..wkw..', '.wwwww.', 'kwwkwwk', 'wwkkkww', 'wwwkwww', '.kwwwk.', '..www..'] }
};
const disc = (n, f) => Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, i) => (Math.hypot(i + 0.5 - n / 2, j + 0.5 - n / 2) <= n / 2 + 0.05 ? f(i, j) : '.')).join(''));
const BALLOON = ['...rrrr...', '..rRrrrr..', '.rwRrrrrr.', '.rwrrrrrr.', 'rrrrrrrrrd', 'rrrrrrrrrd', 'rrrrrrrrdd', '.rrrrrrdd.', '.rrrrrddd.', '..rrdddd..', '...dddd...', '....dd....', '...dddd...'];
/* pictures for the wall, a pixel at a time */
const POSTER = {
  /* a bunny who can fly */
  hero(g, w, h) { px1(g, '#fdf6e6', 0, 0, w, h); px1(g, '#5bc0eb', 2, 2, w - 4, h - 4); px1(g, '#7fd3f4', 2, 2, w - 4, 16); for (const [x, y, a] of [[4, 34, 12], [26, 9, 10], [27, 40, 9]]) { px1(g, '#ffffff', x, y, a, 3); px1(g, '#ffffff', x + 2, y - 2, a - 5, 2); } px1(g, '#e8364b', 8, 25, 8, 14); px1(g, '#c2283c', 6, 30, 5, 13); px1(g, '#e8364b', 5, 28, 4, 8); BUNNY(g, 13, 8, '#ffffff', '#ffb3c8', '#dfe6f4'); px1(g, '#e8364b', 14, 24, 13, 3); px1(g, '#f6c445', 18, 29, 5, 4); px1(g, '#f6c445', 2, h - 7, w - 4, 5); for (let i = 0; i < 7; i++) px1(g, '#e8364b', 4 + i * 5, h - 6, 3, 3); },
  /* a bunny and a very big carrot */
  carrot(g, w, h) { px1(g, '#fdf6e6', 0, 0, w, h); px1(g, '#ff9cc0', 2, 2, w - 4, h - 4); for (let i = 0; i < 9; i++) { const x = 5 + (i * 13) % 32, y = 5 + (i * 17) % 40; px1(g, '#ffb8d2', x, y, 2, 1); px1(g, '#ffb8d2', x + 3, y, 2, 1); px1(g, '#ffb8d2', x, y + 1, 5, 1); px1(g, '#ffb8d2', x + 1, y + 2, 3, 1); px1(g, '#ffb8d2', x + 2, y + 3, 1, 1); } BUNNY(g, 5, 11, '#8a6a4e', '#f3b7a6', '#6f523a'); [[26, 22, 9], [26, 25, 9], [27, 28, 8], [27, 31, 7], [28, 34, 6], [28, 37, 5], [29, 40, 3]].forEach(([x, y, a], i) => px1(g, i % 2 ? '#f0802a' : '#ff9a3a', x, y, a, 3)); px1(g, '#44b85a', 28, 14, 2, 8); px1(g, '#44b85a', 31, 16, 2, 6); px1(g, '#5fd074', 25, 17, 2, 5); px1(g, '#fff3c0', 2, h - 7, w - 4, 5); for (let i = 0; i < 6; i++) px1(g, '#ff7aa8', 5 + i * 5, h - 5, 3, 1); },
  /* the dinosaur that has always hung here */
  dino(g, w, h) { px1(g, '#fdf6e6', 0, 0, w, h); px1(g, '#9fe0ff', 2, 2, w - 4, h - 4); px1(g, '#fff3b0', 5, 5, 7, 7); px1(g, '#7ac85a', 2, 36, w - 4, 8); px1(g, '#5fae48', 2, 40, w - 4, 4); px1(g, '#e8a04a', 28, 28, 10, 8); px1(g, '#d2853a', 30, 24, 6, 4); g.save(); g.translate(3, 9); g.scale(1.9, 2.2); TOYS.dino.rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') px1(g, TOYS.dino.map[c] || PAL[c], i + 0.4, j + 1.4, 1.04, 1.04); })); g.restore(); px1(g, '#f6c445', 2, h - 7, w - 4, 5); for (let i = 0; i < 5; i++) px1(g, '#2f7a3a', 5 + i * 7, h - 6, 4, 3); }
};
function BUNNY(g, x, y, a, b, c) { for (const q of [2, 9]) { px1(g, a, x + q, y, 4, 10); px1(g, b, x + q + 1, y + 1, 2, 8); } px1(g, a, x + 1, y + 8, 13, 9); px1(g, a, x, y + 10, 15, 6); px1(g, '#1b1220', x + 3, y + 11, 2, 3); px1(g, '#1b1220', x + 10, y + 11, 2, 3); px1(g, '#ffffff', x + 3, y + 11, 1, 1); px1(g, '#ffffff', x + 10, y + 11, 1, 1); px1(g, '#ff7a9a', x + 6, y + 13, 3, 2); px1(g, b, x + 1, y + 14, 2, 1); px1(g, b, x + 12, y + 14, 2, 1); px1(g, a, x + 1, y + 17, 13, 14); px1(g, c, x + 4, y + 20, 7, 10); px1(g, a, x - 1, y + 19, 3, 8); px1(g, a, x + 13, y + 19, 3, 8); px1(g, a, x + 1, y + 30, 5, 4); px1(g, a, x + 9, y + 30, 5, 4); }

const ROOM = {
  build(S) {
    const M = S.M, sc = S.scene, B = new Bat(), W = R.win, O = R.door, Z = R.z0, dist = (x, y, a, b, c, d) => Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d));
    const vm = (map) => new T.MeshLambertMaterial({ map, vertexColors: true });
    /* ----- wallpaper: the stripes and stars of level 1-1 */
    const paperT = pixS(32, 32, 8, (g) => { px1(g, '#5b4a9e', 0, 0, 32, 32); px1(g, '#6756ad', 0, 0, 8, 32); px1(g, '#6756ad', 16, 0, 8, 32); for (const [x, y] of [[4, 6], [20, 22], [28, 9], [12, 27]]) { px1(g, '#ffd46a', x, y - 1, 1, 3); px1(g, '#ffd46a', x - 1, y, 3, 1); } }), wallM = vm(paperT), warm = (s, k) => [s * (1 + 0.55 * k), s * (1 + 0.2 * k), s * (1 - 0.1 * k)];
    /* darker in the corners, behind the furniture and up at the ceiling; warmer round the window */
    const wall = (x, y) => { const e = Math.min(x - R.x0, R.x1 - x), s = (0.6 + 0.4 * smooth(e / 1.6)) * (0.72 + 0.28 * smooth((R.h - y) / 1.1)) * (0.75 + 0.25 * smooth(y / 0.9)), sh = 1 - 0.5 * Math.exp(-(dist(x, y, -0.65, 0, 1.35, 3.1) ** 2) * 7) - 0.4 * Math.exp(-(dist(x, y, -5.2, 0, -1.2, 1.2) ** 2) * 7) - 0.4 * Math.exp(-(dist(x, y, 5.6, 0, 8, 1.1) ** 2) * 7), w = Math.exp(-(dist(x, y, W.x0, W.y0, W.x1, W.y1) ** 2) / 1.7); return warm(s * Math.max(0.35, sh), w * 0.6); };
    sc.add(sheet(range(R.x0, R.x1, 0.42, W.x0, W.x1, O.x0, O.x1), range(0, R.h, 0.35, W.y0, W.y1, O.y1), (x, y) => [x, y, Z], [0, 0, 1], (x, y) => [x / 2, y / 2], wall, wallM, (x, y) => (x > W.x0 && x < W.x1 && y > W.y0 && y < W.y1) || (x > O.x0 && x < O.x1 && y < O.y1)));
    for (const s of [-1, 1]) { const X = s < 0 ? R.x0 : R.x1; sc.add(sheet(range(Z, 7, 0.5), range(0, R.h, 0.5), (z, y) => [X, y, z], [-s, 0, 0], (z, y) => [z / 2, y / 2], (z, y) => (0.45 + 0.4 * smooth((z - Z) / 1.6)) * (0.72 + 0.28 * smooth((R.h - y) / 1.1)), wallM)); }
    /* the ceiling: stars that glow in the dark */
    const ceilT = pixS(48, 48, 5, (g) => { px1(g, '#8f80c8', 0, 0, 48, 48); for (const [x, y, a] of [[8, 9, 2], [30, 6, 1], [40, 24, 2], [17, 30, 1], [6, 40, 1], [29, 40, 2]]) { px1(g, '#e6f7a0', x - a, y, a * 2 + 1, 1); px1(g, '#e6f7a0', x, y - a, 1, a * 2 + 1); if (a > 1) px1(g, '#e6f7a0', x - 1, y - 1, 3, 3); } });
    const ce = sheet(range(R.x0, R.x1, 0.8), range(Z, 9, 0.6), (x, z) => [x, R.h, z], [0, -1, 0], (x, z) => [x / 3, z / 3], (x, z) => 0.62 + 0.3 * smooth((z - Z) / 2.4), vm(ceilT)); ce.receiveShadow = false; sc.add(ce);
    /* ----- floorboards */
    const boards = pixS(64, 64, 5, (g) => { const c = ['#a8662f', '#b5713a', '#9b5c2a', '#ad6a34']; for (let k = 0; k < 8; k++) { px1(g, c[k % 4], 0, k * 8, 64, 8); px1(g, '#7a4722', 0, k * 8, 64, 1); px1(g, '#7a4722', (k * 23 + 5) % 64, k * 8, 1, 8); px1(g, mixc(c[k % 4], '#ffffff', 0.12), 0, k * 8 + 1, 64, 1); for (let j = 0; j < 5; j++) px1(g, mixc(c[k % 4], '#5a3014', 0.22), (j * 17 + k * 11) % 60, k * 8 + 3 + (j * 3) % 4, 4 + j % 3, 1); } });
    sc.add(sheet(range(R.x0, R.x1, 0.42), range(Z, 13, 0.42), (x, z) => [x, 0, z], [0, 1, 0], (x, z) => [x / 3.2, z / 3.2], (x, z) => { const e = Math.min(x - R.x0, R.x1 - x), f = (a, b, c, d, k, q = 9) => 1 - k * Math.exp(-(dist(x, z, a, b, c, d) ** 2) * q); return (0.6 + 0.4 * smooth(e / 1.4)) * (0.62 + 0.38 * smooth((z - Z) / 1.1)) * (1 - 0.6 * smooth((z - 2.6) / 7)) * f(-5.0, -3.4, -1.25, -1.35, 0.6, 6) * f(-0.65, -3.4, 1.35, -2.7, 0.55) * f(2.5, -3.4, 4.9, -2.55, 0.5) * f(5.5, -3.4, 8, -2.2, 0.5); }, vm(boards)));
    /* the rug the present sits on */
    { const rug = pixS(40, 28, 6, (g) => { px1(g, '#fff3d6', 0, 0, 40, 28); px1(g, '#2a5bd7', 1, 1, 38, 26); px1(g, '#fff3d6', 2, 2, 36, 24); for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) px1(g, (i + j) % 2 ? '#f6c445' : '#e8364b', 4 + i * 4, 4 + j * 4, 4, 4); }), m = new T.Mesh(new T.PlaneGeometry(4.3, 3), new T.MeshLambertMaterial({ map: rug })); m.rotation.x = -PI / 2; m.rotation.z = 0.05; m.position.set(0.85, 0.022, 1.15); m.receiveShadow = true; sc.add(m); for (let i = 0; i < 19; i++) for (const q of [-1, 1]) { const l = -1.42 + i * 0.158; B.box(0.16, 0.02, 0.05, 0.85 + q * 2.2 + l * 0.05, 0.004, 1.15 + l - q * 0.11, '#fff3d6', 1, 'd'); } }
    /* ----- skirting board, the frame of the door, and the hall behind it */
    const WHT = '#f6ecd8'; for (const [a, b] of [[R.x0, O.x0 - 0.12], [O.x1 + 0.12, R.x1]]) { B.box(b - a, 0.42, 0.07, (a + b) / 2, 0, Z + 0.035, WHT, 0.72); B.box(b - a, 0.06, 0.12, (a + b) / 2, 0.42, Z + 0.05, '#fff8ea', 1); }
    for (const s of [-1, 1]) B.box(0.07, 0.42, 10, s < 0 ? R.x0 + 0.035 : R.x1 - 0.035, 0, Z + 5, WHT, 0.72);
    for (const X of [O.x0, O.x1]) B.box(0.2, O.y1 + 0.1, 0.22, X, 0, Z + 0.02, WHT, 0.8); B.box(O.x1 - O.x0 + 0.44, 0.2, 0.24, (O.x0 + O.x1) / 2, O.y1, Z + 0.02, WHT, 1);
    { const H = new Bat(), a = O.x0 - 1.4, b = O.x1 + 1.4, m = (a + b) / 2, q = Z - 2.2; H.box(b - a, 3.4, 0.1, m, 0, q, '#ffcf7a', 0.6, 'b'); H.box(b - a, 0.5, 0.12, m, 0, q + 0.02, '#fff0d0', 0.7, 'b'); H.box(b - a, 0.04, 2.2, m, -0.04, Z - 1.1, '#a86a3a', 1); H.box(0.1, 3.4, 2.2, a, 0, Z - 1.1, '#d9964e', 0.7); H.box(0.1, 3.4, 2.2, b, 0, Z - 1.1, '#e0a052', 0.7); H.box(0.72, 0.9, 0.05, m - 0.62, 1.5, q + 0.07, '#8a5426', 1); H.box(0.6, 0.78, 0.05, m - 0.62, 1.56, q + 0.09, '#9fe0ff', 1); H.vox(['.HH.HH.', '.HsHHs.', '.sskks.', '.vv.rr.'], { H: '#2b2126', s: '#c98d63', k: '#c98d63', v: '#5b46a8', r: '#c2414f' }, 0.08, 1, m - 0.62, 1.6, q + 0.12); const h = H.mesh(M.lit, false, false); S.hall = h; sc.add(h); }
    /* the door, on its left side, opens into the hall */
    const door = S.door = new T.Group(), D = new Bat(), dw = O.x1 - O.x0 - 0.06; D.box(dw, O.y1 - 0.03, 0.1, dw / 2, 0, 0, '#a8652e', 0.82); for (const y of [0.22, 1.36]) { D.box(dw - 0.42, 0.98, 0.04, dw / 2, y, 0.045, '#8a5024', 0.9); D.box(dw - 0.56, 0.84, 0.04, dw / 2, y + 0.07, 0.06, '#b8733a', 0.9); } D.box(0.13, 0.13, 0.16, dw - 0.17, 1.16, 0.1, '#f6c445', 1); D.vox(['.y.y.y.y.', 'yyyyyyyyy', '.ywywywy.', '..yyyyy..'], { y: '#ffd95a', w: '#e8364b' }, 0.075, 1, dw / 2, 2.0, 0.1); door.add(D.mesh(M.vc)); door.position.set(O.x0 + 0.03, 0.01, Z + 0.02); sc.add(door);
    const hl = S.hallGlow = S.glow('#ffb84a', 5.2, (O.x0 + O.x1) / 2, 1.3, Z + 0.2, 0);

    /* ----- the window: two panes that open outwards, a sill, curtains */
    const wx = (W.x0 + W.x1) / 2, ww = W.x1 - W.x0, wh = W.y1 - W.y0; for (const X of [W.x0, W.x1]) B.box(0.18, wh + 0.2, 0.34, X, W.y0 - 0.1, Z - 0.02, WHT, 0.9); B.box(ww + 0.5, 0.2, 0.36, wx, W.y1 - 0.02, Z - 0.02, WHT, 1); B.box(ww + 0.66, 0.13, 0.62, wx, W.y0 - 0.12, Z + 0.1, '#fffaf0', 0.85); B.box(ww + 0.4, 0.2, 0.2, wx, W.y0 - 0.32, Z + 0.02, WHT, 0.8);
    S.pane = [1, -1].map((s) => { const g = new T.Group(), P = new Bat(), w = ww / 2 - 0.1, h = wh - 0.04, c = '#fff6e4'; P.box(w, 0.1, 0.09, s * w / 2, 0, 0, c, 1); P.box(w, 0.1, 0.09, s * w / 2, h - 0.1, 0, c, 1); P.box(0.1, h, 0.09, s * 0.05, 0, 0, c, 1); P.box(0.1, h, 0.09, s * (w - 0.05), 0, 0, c, 1); P.box(w, 0.06, 0.07, s * w / 2, h * 0.5, 0, c, 1); P.box(0.06, h, 0.07, s * w / 2, 0, 0, c, 1); g.add(P.mesh(M.vc)); const gl = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ transparent: true, opacity: 0.16, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, map: tex(64, 64, (q) => { q.fillStyle = '#1c2434'; q.fillRect(0, 0, 64, 64); q.fillStyle = '#ffffff'; for (const [x, a] of [[14, 9], [28, 4]]) { q.beginPath(); q.moveTo(x + 18, 0); q.lineTo(x + 18 + a, 0); q.lineTo(x - 10 + a, 64); q.lineTo(x - 10, 64); q.fill(); } }) })); gl.position.set(s * w / 2, h / 2, 0); g.add(gl); g.position.set(s > 0 ? W.x0 + 0.09 : W.x1 - 0.09, W.y0 + 0.02, Z - 0.06); g.userData.s = s; sc.add(g); return g; });
    const curT = pixS(16, 32, 6, (g) => { for (let i = 0; i < 16; i++) px1(g, ['#e8364b', '#f04a5e', '#d42c42', '#e8364b'][i % 4], i, 0, 1, 32); px1(g, '#f6c445', 0, 28, 16, 1); px1(g, '#f6c445', 0, 30, 16, 1); for (const [x, y] of [[3, 6], [11, 12], [5, 19], [12, 24]]) { px1(g, '#ffd95a', x, y - 1, 1, 3); px1(g, '#ffd95a', x - 1, y, 3, 1); } });
    S.cur = [-1, 1].map((s) => { const x0 = s < 0 ? W.x0 - 0.62 : W.x1 + 0.62, C = { fly: 0, v: 0, open: 1 }; C.m = cloth(S, 15, 13, curT, (u, v, t, dt, o) => { const wide = lerp(0.98, 0.72, v * (1 - v) * 1.6) * C.open, f = v * v, w = S.wind, blow = C.fly * f; o[0] = x0 - s * u * wide - s * blow * u * 0.5 + Math.sin(t * 1.3 + s + v * 3) * 0.05 * f * (0.5 + w * 2); o[1] = W.y1 + 0.26 - v * (wh + 0.86) + blow * 0.75 * (0.3 + u); o[2] = Z + 0.26 + Math.sin(u * 17 + s) * 0.062 * (0.7 + 0.5 * v) + f * (0.05 + w * 0.42) * (0.55 + 0.45 * Math.sin(t * 1.5 + u * 1.9 + s * 0.8)) + blow * (1.25 + 0.3 * Math.sin(t * 13 + u * 4 + v * 5)); }); S.tick((dt) => { const go = S.gust * 1.0; C.v += ((go - C.fly) * 60 - C.v * 7) * dt; C.fly = Math.max(-0.1, C.fly + C.v * dt); }); return C; });
    B.box(ww + 2.0, 0.09, 0.09, wx, W.y1 + 0.26, Z + 0.28, '#c9922f', 1); for (const s of [-1, 1]) B.box(0.2, 0.2, 0.2, wx + s * (ww / 2 + 1.05), W.y1 + 0.205, Z + 0.28, '#f6c445', 1);
    /* the toy chest under it, with a cushion: a good place to look out from */
    B.box(2.3, 0.5, 0.82, wx, 0, Z + 0.5, '#2f6fb8', 0.7); for (const s of [-1, 0, 1]) B.box(0.62, 0.3, 0.03, wx + s * 0.72, 0.1, Z + 0.92, '#3f86d6', 0.9); B.box(2.4, 0.09, 0.9, wx, 0.5, Z + 0.5, '#f6c445', 1); B.box(1.1, 0.1, 0.7, wx + 0.5, 0.59, Z + 0.48, '#ff7a88', 0.85); B.box(0.16, 0.14, 0.05, wx, 0.4, Z + 0.94, '#ffe9a8', 1);

    /* ----- the bed */
    { const b = R.bed, z = (b.z0 + b.z1) / 2, d = b.z1 - b.z0, w = '#a8652e', k = '#8a5024', l = '#c07c40'; B.box(0.2, 1.95, d + 0.16, b.x0 - 0.04, 0, z, w, 0.7); B.box(0.3, 0.14, d + 0.3, b.x0 - 0.04, 1.95, z, l, 1); for (const s of [-1, 1]) B.box(0.26, 0.26, 0.26, b.x0 - 0.04, 2.09, z + s * (d / 2 - 0.02), '#f6c445', 1); B.box(0.18, 1.12, d + 0.16, b.x1 + 0.05, 0, z, w, 0.7); B.box(0.26, 0.12, d + 0.26, b.x1 + 0.05, 1.12, z, l, 1); B.box(b.x1 - b.x0, 0.36, d, (b.x0 + b.x1) / 2, 0.2, z, k, 0.6); B.box(b.x1 - b.x0 - 0.05, 0.1, 0.05, (b.x0 + b.x1) / 2, 0.42, b.z1 + 0.03, l, 1); B.box(b.x1 - b.x0 - 0.1, b.y - 0.56, d - 0.04, (b.x0 + b.x1) / 2, 0.56, z, '#fff6e4', 0.86); }
    /* ----- the shelves: books, and what he has built */
    { const x = 0.35, w = 2.0, z = Z + 0.42, c = '#8a5230', e = '#6b3d22', n = 4, st = 0.74; B.box(w, 3.06, 0.05, x, 0, Z + 0.05, '#54301c', 0.8); for (const s of [-1, 1]) B.box(0.1, 3.1, 0.7, x + s * w / 2, 0, z, e, 0.8); for (let i = 0; i <= n; i++) B.box(w, 0.09, 0.7, x, 0.04 + i * st, z, c, 1); B.box(w + 0.24, 0.1, 0.8, x, 3.06, z, c, 1);
      const col = ['#c2414f', '#2f6fb8', '#3f9a4a', '#e2a23a', '#7a4fb0', '#f4f1e8', '#ff8a3d', '#2f9a95'], y = (i) => 0.13 + i * st, row = (i, a, b, sd) => { let q = a, k = sd; while (q < b - 0.07) { const bw = 0.085 + (k * 7 % 5) * 0.017, bh = 0.44 + (k * 5 % 4) * 0.045, cc = col[(k * 3 + i) % 8]; B.box(bw - 0.008, bh, 0.42, q + bw / 2, y(i), z + 0.06, cc, 0.85); B.box(bw - 0.006, 0.05, 0.425, q + bw / 2, y(i) + bh * 0.68, z + 0.06, '#ffe9a8', 1); q += bw; k++; } };
      row(0, x - 0.92, x + 0.1, 1); row(1, x - 0.2, x + 0.92, 4); row(2, x - 0.92, x - 0.3, 2); row(3, x - 0.92, x - 0.1, 7);
      B.vox(TOYS.cup.rows, TOYS.cup.map, 0.058, 3, x - 0.62, y(1), z + 0.1); B.vox(TOYS.robot.rows, TOYS.robot.map, 0.042, 4, x + 0.62, y(3), z + 0.12); B.vox(TOYS.soccer.rows, TOYS.soccer.map, 0.07, 6, x + 0.56, y(0), z + 0.08, true); B.vox(TOYS.teddy.rows, TOYS.teddy.map, 0.05, 5, x + 0.2, y(3), z + 0.14, true); B.vox(TOYS.dino.rows, TOYS.dino.map, 0.05, 4, x - 0.45, 3.16, z + 0.05); S.shelf = { x, z, y }; }
    /* ----- the desk: a lamp, pencils, a heap of drawings */
    { const x = 6.8, z = Z + 0.68; B.box(2.4, 0.12, 1.16, x, 1.0, z, '#c07c40', 1); for (const s of [-1, 1]) B.box(0.14, 1.0, 1.0, x + s * 1.06, 0, z, '#8a5230', 0.7); B.box(0.8, 0.56, 0.95, x + 0.6, 0.42, z, '#a8652e', 0.8); B.box(0.24, 0.08, 0.06, x + 0.6, 0.68, z + 0.5, '#f6c445', 1); B.box(0.24, 0.3, 0.24, x - 0.95, 1.12, z + 0.1, '#5bc0eb', 0.8); for (let i = 0; i < 4; i++) B.box(0.045, 0.34, 0.045, x - 1.02 + (i % 2) * 0.13, 1.34 + (i * 3 % 4) * 0.03, z + 0.04 + (i >> 1) * 0.12, ['#e8364b', '#f6c445', '#44c55a', '#ff8a3d'][i], 1); B.box(0.44, 0.07, 0.44, x + 0.85, 1.12, z, '#e8364b', 1); B.box(0.07, 0.62, 0.07, x + 0.85, 1.19, z, '#e8364b', 1); for (const [q, h, y] of [[0.8, 0.12, 1.66], [0.68, 0.12, 1.78], [0.54, 0.12, 1.9]]) B.box(q, h, q, x + 0.85, y, z, '#ffd98a', 0.9); B.box(0.62, 0.05, 0.5, x - 0.1, 1.12, z + 0.05, '#fffaf0', 1); S.desk = { x: x - 0.1, y: 1.18, z: z + 0.05 }; S.glow('#ffb84a', 1.9, x + 0.85, 1.72, z + 0.2, 0.32); }
    /* ----- on the wall */
    for (const [k, x, y, w, r] of [['hero', -4.3, 2.55, 0.98, -0.02], ['dino', -2.95, 2.68, 0.94, 0.03], ['carrot', -1.62, 2.5, 0.94, -0.035], ['carrot', 6.35, 2.75, 0.96, 0.03], ['dino', 7.65, 2.62, 0.9, -0.03]].filter((q, i) => i < 3 || q[0] !== 'dino')) { const h = w * 1.28, m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: pixS(40, 51, 6, POSTER[k]) })), g = new T.Group(); m.position.y = -h / 2; g.add(m); const t = new T.Mesh(new T.PlaneGeometry(w + 0.1, h + 0.1), new T.MeshBasicMaterial({ color: '#241a44', transparent: true, opacity: 0.38, depthWrite: false })); t.position.set(0.05, -h / 2 - 0.05, -0.012); g.add(t); g.position.set(x, y + h / 2 + 0.05, Z + 0.03); g.rotation.z = r; g.userData.r = r; g.userData.v = 0; sc.add(g); (S.posters = S.posters || []).push(g); }
    { const c = S.posters; S.tick((dt, t) => { for (const g of c) { const u = g.userData; u.v += ((u.r - g.rotation.z) * 60 - u.v * 3) * dt; g.rotation.z += u.v * dt; g.rotation.x = -Math.min(0.5, Math.abs(u.v) * 0.12); } void t; }); }
    /* the banner: every letter on its own little flag */
    { const word = 'HAPPY BIRTHDAY KINAN', n = word.length, cols = ['#e8364b', '#f6c445', '#2a8fe0', '#44b85a', '#ff8a3d', '#b05ad8'], at = document.createElement('canvas'); at.width = n * 48; at.height = 64; const g = at.getContext('2d'); [...word].forEach((c, i) => { const q = cols[i % 6]; g.fillStyle = q; g.fillRect(i * 48, 0, 48, 64); g.fillStyle = mixc(q, '#ffffff', 0.35); g.fillRect(i * 48, 0, 48, 6); if (c === ' ') { g.fillStyle = '#fff3d6'; g.fillRect(i * 48, 0, 48, 64); g.fillStyle = '#e8364b'; for (const [a, b, w, h] of [[14, 20, 9, 8], [25, 20, 9, 8], [12, 25, 24, 8], [16, 33, 16, 6], [20, 39, 8, 5]]) g.fillRect(i * 48 + a, b, w, h); return; } g.font = "700 40px 'Pixelify Sans',monospace"; g.textAlign = 'center'; g.fillStyle = 'rgba(40,16,60,.45)'; g.fillText(c, i * 48 + 26, 45); g.fillStyle = q === '#f6c445' ? '#5a1a3a' : '#ffffff'; g.fillText(c, i * 48 + 24, 43); });
      const map = new T.CanvasTexture(at); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4; const P = new Float32Array(n * 15), U = [], I = [], x0 = -5.55, x1 = 1.75, w = (x1 - x0) / n, sag = (x) => 4.42 - 0.62 * Math.sin((x - x0) / (x1 - x0) * PI) ** 0.9, a = new Float32Array(n), v = new Float32Array(n); for (let i = 0; i < n; i++) { const e = i * 5; for (const [u, q] of [[0.03, 1], [0.97, 1], [0.97, 0.25], [0.5, 0.01], [0.03, 0.25]]) U.push((i + u) / n, q); I.push(e + 1, e, e + 4, e + 1, e + 4, e + 2, e + 2, e + 4, e + 3); }
      const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(P, 3)); ge.setAttribute('normal', new T.Float32BufferAttribute(new Array(n * 5).fill([0, 0, 1]).flat(), 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); ge.setIndex(I); const m = new T.Mesh(ge, new T.MeshLambertMaterial({ map, side: T.DoubleSide })); m.frustumCulled = false; sc.add(m); S.flags = { x0, w, v };
      const H = 0.5; S.tick((dt, t) => { for (let i = 0; i < n; i++) { v[i] += (-a[i] * 45 - v[i] * 2.2 + Math.sin(t * 1.7 + i * 0.7) * (0.7 + S.wind * 4 + S.gust * 26)) * dt; a[i] = clamp(a[i] + v[i] * dt, -1.3, 1.3); const X = x0 + i * w, y = sag(X), y2 = sag(X + w), c = Math.cos(a[i]), s = Math.sin(a[i]), z = Z + 0.16, e = i * 15; [[X + 0.02, y, z], [X + w - 0.02, y2, z], [X + w - 0.02, y2 - H * 0.76 * c, z + H * 0.76 * s], [X + w / 2, (y + y2) / 2 - H * c, z + H * s], [X + 0.02, y - H * 0.76 * c, z + H * 0.76 * s]].forEach((p, k) => { P[e + k * 3] = p[0]; P[e + k * 3 + 1] = p[1]; P[e + k * 3 + 2] = p[2]; }); } ge.attributes.position.needsUpdate = true; });
      for (let i = 0; i < 30; i++) { const X = x0 + (x1 - x0) * (i + 0.5) / 30; B.box((x1 - x0) / 30 + 0.01, 0.03, 0.03, X, sag(X) - 0.01, Z + 0.16, '#fff3d6', 1); } }
    sc.add(B.mesh(M.vc));

    /* ----- balloons and planets hang about */
    const swing = S.swing = [], BC = [['#ff5a6e', '#ff8a98', '#d43a52'], ['#ffd04a', '#ffe48a', '#e0a628'], ['#4ab4ff', '#8ad0ff', '#2a86d8'], ['#5bd67a', '#96ecaa', '#38a858'], ['#ff8ad0', '#ffb4e2', '#d85aa8']], balloon = (k, x, y, z, tie, s = 1) => { const b = new Bat(), [r, L, d] = BC[k % 5]; b.vox(BALLOON, { r, R: L, w: '#ffffff', d }, 0.085 * s, 9, 0, 0, 0, true); const g = new T.Group(), m = b.mesh(M.vc); g.add(m); const str = new T.Mesh(new T.BoxGeometry(0.018, 1, 0.018), new T.MeshLambertMaterial({ color: '#f4f1e8' })); sc.add(str); g.position.set(x, y, z); sc.add(g); const q = { g, x, y, z, v: V3(0, 0, 0), o: V3(0, 0, 0), ph: k * 1.9 + x, tie, str, up: 0.05 }; swing.push(q); return q; };
    balloon(0, -1.5, 2.72, -1.1, [-1.2, 1.24, -1.3]); balloon(2, -0.72, 2.42, -1.3, [-1.2, 1.24, -1.3], 0.92); balloon(1, -1.02, 3.12, -1.75, [-1.2, 1.24, -1.3]);
    balloon(3, 5.95, 2.75, -1.9, [5.72, 1.1, -2.3], 0.95); balloon(4, 6.62, 3.12, -2.1, [5.72, 1.1, -2.3]); balloon(1, -5.35, 3.0, -1.5, [-5.04, 2.3, -1.4], 0.95); balloon(0, 7.75, 3.7, -2.6, null); balloon(2, -8.05, 3.7, -2.7, null, 0.95);
    for (const [n, c, x, y, z, ring] of [[11, ['#ff9f5a', '#e07a3a'], 1.3, 4.0, 0.9, 0], [9, ['#6fc8ff', '#4aa86a'], -0.2, 3.72, 0.2, 0], [13, ['#f6c445', '#e0a030'], 0.55, 4.12, -0.7, 1], [7, ['#e86f9f', '#c04a80'], 2.05, 3.9, -0.4, 0]]) { const b = new Bat(); b.vox(disc(n, (i, j) => (j % 4 < 2 || (i * 7 + j * 3) % 11 < 3 ? 'a' : 'b')), { a: c[0], b: c[1] }, 0.05, n - 1, 0, -n * 0.025, 0, true); if (ring) for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; b.box(0.13, 0.03, 0.09, Math.cos(a) * 0.52, Math.sin(a) * 0.12, Math.sin(a) * 0.52, '#ffe9a8', 1); } const g = new T.Group(); g.add(b.mesh(M.vc)); const str = new T.Mesh(new T.BoxGeometry(0.012, R.h - y, 0.012), new T.MeshLambertMaterial({ color: '#cfc4ea' })); str.position.y = (R.h - y) / 2; g.add(str); g.position.set(x, y, z); sc.add(g); swing.push({ g, x, y, z, v: V3(0, 0, 0), o: V3(0, 0, 0), ph: x * 3, up: 0, planet: true }); }
    const up = V3(0, 1, 0), dv = V3(0, 0, 0); S.tick((dt, t) => { for (const q of swing) { q.v.addScaledVector(q.o, -(q.tie || q.planet ? 16 : 5) * dt); q.v.multiplyScalar(Math.exp(-1.7 * dt)); q.o.addScaledVector(q.v, dt); q.g.position.set(q.x + q.o.x + Math.sin(t * 0.8 + q.ph) * q.up, Math.min(q.planet ? 9 : 3.75, q.y + q.o.y + Math.sin(t * 1.1 + q.ph) * q.up), q.z + q.o.z); q.g.rotation.z = clamp(-q.o.x * 0.35, -0.6, 0.6) + Math.sin(t * 0.9 + q.ph) * 0.05; q.g.rotation.x = clamp(q.o.z * 0.35, -0.6, 0.6); if (q.planet) q.g.rotation.y = t * 0.5 + q.ph; if (q.str) { const a = q.tie || [q.g.position.x + Math.sin(t + q.ph) * 0.1, q.g.position.y - 1.5, q.g.position.z]; dv.set(q.g.position.x - a[0], q.g.position.y - a[1], q.g.position.z - a[2]); const l = dv.length(); q.str.position.set((q.g.position.x + a[0]) / 2, (q.g.position.y + a[1]) / 2, (q.g.position.z + a[2]) / 2); q.str.scale.y = l; q.str.quaternion.setFromUnitVectors(up, dv.multiplyScalar(1 / l)); } } });

    /* ----- what keeps the sun out: the wall, as the light sees it (nobody else does) */
    { const m = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), wall3 = (x0, x1, y0, y1) => { const b = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, 0.2), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, Z - 0.16); b.castShadow = true; sc.add(b); }; wall3(-22, W.x0, -3, 16); wall3(W.x1, 26, -3, 16); wall3(W.x0, W.x1, W.y1, 16); wall3(W.x0, W.x1, -3, W.y0); }
    /* ----- the sunbeam, and the dust in it */
    const L = V3(-Math.sin(0.58) * Math.cos(0.42), -Math.sin(0.42), Math.cos(0.58) * Math.cos(0.42)), beamT = tex(128, 64, (g) => { const im = g.createImageData(128, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 128; x++) { const u = x / 127, v = y / 63, a = Math.pow(1 - u, 1.1) * smooth(u * 5) * smooth(v * 5) * smooth((1 - v) * 5) * (0.75 + 0.25 * Math.sin(v * 22 + 1)) * (Math.abs(v - 0.5) < 0.03 ? 0.55 : 1), i = (y * 128 + x) * 4; im.data[i] = 255 * a; im.data[i + 1] = 200 * a; im.data[i + 2] = 130 * a; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); });
    const beamM = S.beam = new T.MeshBasicMaterial({ map: beamT, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, toneMapped: false }); { const P = [], U = [], I = []; for (let i = 0; i < 6; i++) { const x = W.x0 + 0.2 + (ww - 0.4) * i / 5, a = (W.y1 - 0.1) / -L.y, b = (W.y0 + 0.1) / -L.y, n = P.length / 3; for (const [y, s, u, v] of [[W.y1 - 0.1, 0, 0, 1], [W.y0 + 0.1, 0, 0, 0], [W.y0 + 0.1, b, 1, 0], [W.y1 - 0.1, a, 1, 1]]) { P.push(x + L.x * s, y + L.y * s, Z + 0.05 + L.z * s); U.push(u, v); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new T.Mesh(g, beamM); m.renderOrder = 5; sc.add(m); }
    { const n = 170, g = new T.BufferGeometry(), p = new Float32Array(n * 3), c = new Float32Array(n * 3), q = []; for (let i = 0; i < n; i++) q.push([rnd(), rnd(), rnd(0, 8.4), rnd(TAU), rnd(0.4, 1), V3(0, 0, 0)]); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); const m = S.dust = new T.Points(g, new T.PointsMaterial({ size: 0.034, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); m.frustumCulled = false; m.renderOrder = 6; sc.add(m);
      S.tick((dt, t) => { for (let i = 0; i < n; i++) { const d = q[i]; d[2] = (d[2] + dt * 0.05 * d[4]) % 8.4; d[5].multiplyScalar(Math.exp(-1.2 * dt)); d[0] = (d[0] + dt * 0.012 * Math.sin(t * 0.3 + d[3]) + d[5].x * dt + 1) % 1; d[1] = (d[1] - dt * 0.006 + dt * 0.012 * Math.cos(t * 0.4 + d[3]) + d[5].y * dt + 1) % 1; const x = W.x0 + 0.1 + d[0] * (ww - 0.2) + L.x * d[2], y = W.y0 + d[1] * wh + L.y * d[2]; p[i * 3] = x + Math.sin(t * 0.5 + d[3]) * 0.06; p[i * 3 + 1] = y; p[i * 3 + 2] = Z + 0.1 + L.z * d[2]; const e = y < 0.05 ? 0 : (0.35 + 0.65 * Math.max(0, Math.sin(t * 1.1 * d[4] + d[3] * 3))) * d[4] * S.day * (0.4 + 0.6 * S.dim) * (1 - d[2] / 11); c[i * 3] = e; c[i * 3 + 1] = e * 0.8; c[i * 3 + 2] = e * 0.5; } g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; }); S.stir = (k) => { for (const d of q) d[5].set(rnd(-k, k), rnd(-k, k), 0); }; }
    S.tick((dt, t) => { beamM.opacity = 0.36 * smooth(S.day * 1.3 - 0.15) * (0.35 + 0.65 * S.dim) * (0.94 + 0.06 * Math.sin(t * 0.9)); hl.material.opacity = 0.16 * clamp(S.doorA || 0, 0, 1); door.rotation.y = (S.doorA || 0) * 1.75; for (const g of S.pane) g.rotation.y = g.userData.s * (S.paneA || 0) * 1.85; });
    OUTSIDE.build(S);
  }
};

/* ---------- what he sees from his window: the river, its bridge, the castle hotel, and the sun coming up behind them ---------- */
const OUTSIDE = {
  build(S) {
    const G = S.outside = new T.Group(), sc = S.scene, B = new Bat(), K = new Bat(), sh = [0.86, 0.62, 1.22], Y = -7; sc.add(G);
    const skyT = (st) => { const t = tex(4, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); st.forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); }); return t; }, sky = (st, z, o) => { const m = new T.Mesh(new T.PlaneGeometry(420, 120), new T.MeshBasicMaterial({ map: skyT(st), toneMapped: false, transparent: o < 1, opacity: o, depthWrite: false })); m.position.set(4, 34, z); m.renderOrder = -5; G.add(m); return m; };
    sky([[0, '#3a3a9a'], [0.35, '#6a4fae'], [0.55, '#d0689a'], [0.68, '#ff8f6a'], [0.78, '#ffc070'], [1, '#ffd890']], -150, 1); const morning = sky([[0, '#3a84e0'], [0.3, '#5aa4ee'], [0.5, '#8cc4f2'], [0.63, '#d8cfd8'], [0.72, '#ffc890'], [1, '#ffd49a']], -149, 0.999); morning.renderOrder = -4;
    /* the sun */
    const sun = S.sunDisc = new T.Mesh(new T.CircleGeometry(5.2, 40), new T.MeshBasicMaterial({ color: '#fff0b8', toneMapped: false })); G.add(sun); const g1 = S.glow('#ffb050', 62, 0, 0, 0, 0.75), g2 = S.glow('#fff0c0', 24, 0, 0, 0, 0.8); G.add(g1, g2);
    S.tick(() => { const D = S.day, y = lerp(-6.5, 11.5, D); sun.position.set(17, y, -140); g1.position.set(17, y, -139); g2.position.set(17, y, -138.5); morning.material.opacity = smooth(D) * 0.96; g1.material.opacity = lerp(0.8, 0.34, D); g2.material.opacity = lerp(0.85, 0.5, D); });
    /* clouds in rows of pixels */
    const cl = new T.Group(); { const c = new Bat(); for (const [x, y, z, s] of [[-14, 21, -120, 1], [9, 27, -124, 1.25], [36, 19, -118, 1.1], [-40, 26, -122, 1.4], [62, 27, -125, 1.3], [-70, 20, -120, 1.2]]) { for (const [a, b, w, h] of [[0, 0, 17, 1.6], [-1.5, 1.6, 11, 1.6], [0.5, 3.2, 5.5, 1.5], [6, 1.6, 4, 1.2]]) c.box(w * s, h * s, 1, x + a * s, y + b * s, z, b ? '#fff2ea' : '#ffd2c0', 1); } cl.add(c.mesh(S.M.out, false, false)); G.add(cl); S.tick((dt, t) => { cl.position.x = t * 0.16; }); }
    /* the far bank: hills of golden trees, and the town on top */
    for (let i = 0; i < 64; i++) { const x = -92 + i * 3.2, h = 3.4 + Math.sin(i * 0.9) * 0.8 + Math.sin(i * 0.37) * 1.2; B.box(3.3, h, 6, x, Y, -84, ['#b06a5a', '#a85f5e', '#ba7458'][i % 3], 0.9, 'bd', sh); if (i % 2) B.box(2.2, 1.5, 3, x, Y + h, -84, ['#e0913f', '#d47a3e', '#c9a04a', '#8a7a4a'][(i * 5) % 4], 0.85, 'bd', sh); }
    const tower = (x, w, h, col, z = -92) => { B.box(w, h, 5, x, Y + 3, z, col, 0.92, 'bd', sh); for (let j = 1; j < h - 1.2; j += 1.5) for (let i = 0; i < Math.floor(w / 1.3); i++) if ((i * 7 + Math.floor(j) * 3 + Math.floor(x)) % 5 < 3) K.box(0.6, 0.72, 0.1, x - w / 2 + 0.75 + i * 1.3, Y + 3 + j, z + 2.55, '#ffe08a', 1, 'bd'); };
    [[-58, 7, 9, '#8f6aa0'], [-49, 6, 14, '#7f5f9c'], [-41, 8, 10, '#a0709c'], [-32.5, 5.6, 17, '#8a669e'], [-26, 6, 11, '#9c6c98'], [17.5, 6, 12, '#96699c'], [25, 7, 17, '#84619e'], [32.5, 5.4, 11, '#a0709a'], [39, 6.4, 14, '#8a669e'], [47, 7, 9, '#9c6c98'], [55.5, 6, 15, '#7f5f9c'], [64, 8, 10, '#8f6aa0']].forEach((q) => tower(...q));
    /* the castle hotel on the river: brick, with green copper roofs in steps */
    { const x = -5, z = -88, y = Y + 3, br = '#b0785e', b2 = '#c48c6a', roof = (cx, w, base, n, d = 5) => { for (let k = 0; k < n; k++) B.box(w * (1 - k / n), 0.95, d * (1 - k / n) + 0.6, cx, base + k * 0.9, z, k % 2 ? '#4f9a86' : '#5cab94', 0.94, 'bd', sh); B.box(0.24, 1.6, 0.24, cx, base + n * 0.9, z, '#ffe08a', 1, 'bd', sh); }; B.box(21, 8, 6, x, y, z, br, 0.88, 'bd', sh); B.box(8.6, 14, 6.6, x, y, z, b2, 0.9, 'bd', sh); for (const s of [-1, 1]) { B.box(4, 11.4, 6.8, x + s * 9.4, y, z, b2, 0.9, 'bd', sh); roof(x + s * 9.4, 4.8, y + 11.4, 5); B.box(1.6, 17, 7, x + s * 4.1, y, z, br, 0.9, 'bd', sh); roof(x + s * 4.1, 2.2, y + 17, 4, 3); } for (let k = 0; k < 3; k++) B.box(7 - k * 0.6, 0.9, 6 - k, x - 0, y + 8 + k * 0.9, z, '#5cab94', 0.94, 'bd', sh); roof(x, 9, y + 14, 8); for (let j = 1.2; j < 12.6; j += 1.7) for (let i = -8; i <= 8; i++) { const X = x + i * 1.24, hi = Math.abs(i) < 3.2 ? 12.8 : Math.abs(i) > 6.4 ? 10.4 : 7; if (j < hi && (i * 5 + Math.floor(j * 3)) % 4) K.box(0.52, 0.8, 0.1, X, y + j, z + 3.55, '#ffe49a', 1, 'bd'); } }
    /* the river, and the bridge over it: arches */
    const wt = pix(64, 64, (g) => { px1(g, '#6f86c4', 0, 0, 64, 64); for (let i = 0; i < 120; i++) px1(g, ['#8aa0d8', '#5f76b6', '#ffc79a', '#a8b8e4'][i % 4], (i * 37) % 64, (i * 23 + (i >> 3) * 5) % 64, 3 + i % 6, 1); }, 9, 3), water = new T.Mesh(new T.PlaneGeometry(260, 60), new T.MeshBasicMaterial({ map: wt, toneMapped: false })); wt.minFilter = T.LinearMipmapLinearFilter; wt.generateMipmaps = true; water.rotation.x = -PI / 2; water.position.set(4, Y + 0.05, -53); G.add(water); S.tick((dt, t) => { wt.offset.x = t * 0.004; wt.offset.y = Math.sin(t * 0.5) * 0.01; water.material.color.copy(S.M.out.color); });
    { const gt = tex(64, 128, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 64, 128); for (let i = 0; i < 150; i++) { const v = (i * 29 % 128) / 128, w = 6 + 16 * v + (i * 7 % 9), x = 32 + Math.sin(i * 2.4) * (6 + 12 * v) - w / 2; g.fillStyle = 'rgba(255,' + (190 + i % 40) + ',120,' + (0.25 + 0.4 * (i % 3) / 2) * (1 - v * 0.5) + ')'; g.fillRect(x, v * 128, w, 1.6); } }), gm = new T.Mesh(new T.PlaneGeometry(20, 58), new T.MeshBasicMaterial({ map: gt, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); gm.rotation.x = -PI / 2; gm.position.set(14.5, Y + 0.1, -53); G.add(gm); S.tick((dt, t) => { gm.material.opacity = (0.55 + 0.45 * S.day) * (0.85 + 0.15 * Math.sin(t * 2.3)); }); }
    { const c = '#e0a88e', d = '#c08a80', z = -56, n = 6, w = 11; for (let k = 0; k < n; k++) { const x = 4 + k * w; B.box(1.5, 5.2, 3, x, Y, z, d, 0.85, 'bd', sh); for (let i = 0; i < 12; i++) { const u = (i + 0.5) / 12, q = Math.sin(u * PI); B.box(w / 12 + 0.02, 5.4 - 3.9 * Math.sqrt(q), 2.4, x + u * w, Y + 1.0 + 3.9 * Math.sqrt(q), z, c, 1, 'b', sh); } K.box(0.4, 0.4, 0.4, x, Y + 9.2, z + 1, '#ffe9a8', 1); B.box(0.14, 2.6, 0.14, x, Y + 6.8, z + 1, '#8a6a8a', 1, 'bd', sh); } B.box(n * w + 16, 0.6, 3.2, 4 + n * w / 2, Y + 6.3, z, '#efc0a0', 1, 'b', sh); }
    /* the near bank: poplars in their October gold, and the roofs of the street */
    const CROWN = ['....aab....', '...aabbb...', '..aaabbbc..', '..aabbabc..', '.aaabbbbcc.', '.aabbabbbc.', 'aaabbbbbbcc', 'aabbbabbbcc', '.abbbbbbcc.', '.bbabbbccc.', '..bbbbccc..', '...bcccc...'], tree = (x, z, h, k) => { const c = [['#ffd060', '#f0ae38', '#d08a2c'], ['#ffe07a', '#f4c448', '#d89c30'], ['#ffab60', '#e8843a', '#c0602c'], ['#d4d870', '#a8b04a', '#7f8a38']][k % 4], s = h * 0.085, fl = (k * 7) % 2; B.box(s * 1.3, h * 0.5, s * 1.3, x, Y, z, '#6a4a4a', 1, 'bd', sh); CROWN.forEach((r0, j) => { const r = fl ? [...r0].reverse().join('') : r0; let i = 0; while (i < 11) { if (r[i] === '.') { i++; continue; } let n = 1; while (i + n < 11 && r[i + n] === r[i]) n++; const q = 'abc'.indexOf(r[i]), d = (q === 1 ? 6 : 4) * s; B.box(n * s, s * 1.02, d, x + (i + n / 2 - 5.5) * s, Y + h * 0.3 + (11 - j) * s, z, c[fl ? 2 - q : q], 1, 'bd', sh); i += n; } }); }; for (let i = 0; i < 30; i++) { const x = -34 + i * 2.6 + (i * 7 % 5) * 0.3; tree(x, -27 - (i * 11 % 8), 5 + (i * 5 % 4) * 0.8, i * 3 + (i >> 2)); } for (const [x, z, h, k] of [[-3.8, -17, 5.6, 0], [11.6, -16, 5.4, 1], [14.5, -19, 6.4, 2], [-8, -20, 6.2, 1]]) tree(x, z, h, k);
    B.box(150, 0.2, 24, 4, Y - 0.1, -14, '#8a9a5a', 1, 'bd', sh); for (const [x, z, w, col, r] of [[-7.5, -13, 5, '#c98a6a', '#8a4a5a'], [0.6, -14.5, 5.2, '#7a9ac0', '#5a4a7a'], [8.4, -13.6, 5, '#d8b070', '#94504a'], [16.2, -14.4, 5.2, '#9a7ab0', '#5a4a7a']]) { B.box(w, 2.6, 4, x, Y, z, col, 0.9, 'bd', sh); for (let k = 0; k < 6; k++) B.box((w + 0.8) * (1 - k / 6.4), 0.34, 4.6 - k * 0.1, x, Y + 2.6 + k * 0.32, z, k % 2 ? r : mixc(r, '#ffffff', 0.1), 1, 'bd', sh); B.box(0.6, 1.5, 0.6, x + w * 0.26, Y + 3.5, z, '#8a5a5a', 1, 'bd', sh); K.box(0.8, 0.8, 0.1, x - w * 0.24, Y + 1.1, z + 2.05, '#ffe08a', 1, 'bd'); K.box(0.8, 0.8, 0.1, x + w * 0.24, Y + 1.1, z + 2.05, '#ffe08a', 1, 'bd'); }
    const far = B.mesh(S.M.out, false, false), lit = K.mesh(S.M.lit, false, false); G.add(far, lit);
    /* geese on their way south */
    const geese = S.geese = new T.Group(), wing = new T.BoxGeometry(0.42, 0.1, 1.1), gm = new T.MeshBasicMaterial({ color: '#4a3458', toneMapped: false }), gb = new T.BoxGeometry(1.5, 0.26, 0.3), W2 = []; for (let i = 0; i < 7; i++) { const k = i - 3, g = new T.Group(); g.add(new T.Mesh(gb, gm)); for (const s of [-1, 1]) { const p = new T.Group(), m = new T.Mesh(wing, gm); m.position.z = s * 0.55; p.add(m); g.add(p); W2.push([p, s, i]); } g.position.set(-Math.abs(k) * 1.9, -k * 0.35 + Math.abs(k) * 0.5, k * 1.2); geese.add(g); } G.add(geese); S.tick((dt, t) => { geese.position.set(-22 + t * 2.4, 11.5 + Math.sin(t * 0.6) * 0.5, -74); for (const [p, s, i] of W2) p.rotation.x = s * Math.sin(t * 7 + i) * 0.7; });
  }
};

/* ---------- Glitchy: purple, a magenta top, a cyan band, one big eye, three antennae, and never quite in one place ---------- */
function makeGlitchy(S) {
  const g = new T.Group(), b = new T.Group(), px = 0.076, W = 16, H = 14, body = figure('glitchy', 1, 9), lit = new Bat(), X = (u) => u + 1 - W / 2, Y = (v) => H - 1 - v; body.userData = {}; body.material.emissive.set('#2c0a5a'); g.add(b); b.add(body); body.castShadow = true;
  lit.box(14.2, 2.1, 9.2, 0, Y(2), 0, '#ff3df0', 1).box(14.2, 2.05, 9.2, 0, Y(11), 0, '#00ffd0', 1).box(6, 5, 0.3, 0, Y(8), 4.6, '#ffffff', 1); const bands = lit.mesh(S.M.lit, false, false); b.add(bands);
  const eye = new T.Group(), E = new Bat(); E.box(2.6, 2.8, 0.3, 0, -1.4, 0, '#1b1220', 1).box(0.9, 0.9, 0.1, -0.7, 0.3, 0.2, '#ffffff', 1); eye.add(E.mesh(S.M.lit, false, false)); eye.position.set(0, Y(5) + 0.5, 4.8); b.add(eye);
  const lid = new T.Mesh(new T.BoxGeometry(6.1, 5.1, 0.6), new T.MeshLambertMaterial({ color: '#8f45e6', emissive: '#2c0a5a' })); lid.position.set(0, Y(5) + 0.5, 4.75); lid.visible = false; b.add(lid);
  const mouth = new T.Mesh(new T.BoxGeometry(5, 2, 0.4), new T.MeshBasicMaterial({ color: '#4a0a2a', toneMapped: false })); mouth.position.set(0, Y(8.6), 4.75); mouth.visible = false; b.add(mouth); const smile = new Bat(); smile.box(6, 0.9, 0.3, 0, Y(9) + 0.05, 4.65, '#1b1220', 1).box(1, 0.9, 0.3, -3.4, Y(9) + 0.85, 4.65, '#1b1220', 1).box(1, 0.9, 0.3, 3.4, Y(9) + 0.85, 4.65, '#1b1220', 1); b.add(smile.mesh(S.M.lit, false, false));
  const arm = [-1, 1].map((s) => { const q = new T.Group(), A = new Bat(); A.box(3.4, 2.2, 3, s * 1.7, -1.1, 0, '#7a2fd0', 1).box(1.5, 2.6, 3.4, s * 4, -1.3, 0, '#00ffd0', 1); q.add(A.mesh(S.M.vc, true, false)); q.position.set(s * 7.8, Y(6), 0); b.add(q); return q; });
  const ant = [2, 6.5, 11].map((u, i) => { const q = new T.Group(), A = new Bat(); A.box(0.8, i === 1 ? 4 : 3, 0.8, 0, 0, 0, '#00c8a8', 1).box(1.7, 1.7, 1.7, 0, i === 1 ? 4 : 3, 0, '#7bffe6', 1); q.add(A.mesh(S.M.lit, false, false)); q.position.set(X(u) + 0.4, H, 0); b.add(q); return q; });
  const ghost = ['#ff3df0', '#00ffd0'].map((c) => { const m = new T.Mesh(body.geometry, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); m.visible = false; b.add(m); return m; }), bar = ['#ff3df0', '#00ffd0'].map((c) => { const m = new T.Mesh(new T.BoxGeometry(24, 0.9, 10), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8, toneMapped: false })); m.visible = false; b.add(m); return m; });
  b.children.forEach((c) => { c.position.y -= H / 2; }); b.scale.setScalar(px); const halo = S.glow('#9a4bff', 3, 0, 0, 0, 0.5); g.add(halo); g.visible = false; S.scene.add(g);
  const u = g.userData = { talk: 0, vel: V3(0, 0, 0), look: [0, 0], size: 1, flap: 1, spin: 0, trail: 0, wild: 0.25 }, last = V3(0, 0, 0), eye0 = eye.position.clone(); S.folk.GLITCHY = g; let bl = 1.5, gl = 0, was = false;
  /* what he leaves behind him in the air: a ribbon in his colours */
  const N = 30, P = new Float32Array(N * 12), C = new Float32Array(N * 12), I = [], hist = []; for (let i = 0; i < N - 1; i++) for (let k = 0; k < 3; k++) { const a = i * 4 + k; I.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); } const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(P, 3)); rg.setAttribute('color', new T.BufferAttribute(C, 3)); rg.setIndex(I); const rib = new T.Mesh(rg, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false })); rib.frustumCulled = false; rib.visible = false; rib.renderOrder = 7; S.scene.add(rib); const tone = [[1, 0.24, 0.94], [0.62, 0.3, 1], [0.3, 0.55, 1], [0, 1, 0.82]]; let ht = 0;
  S.tick((dt, t) => {
    if (!g.visible) { rib.visible = false; was = false; hist.length = 0; return; } const p = g.position; if (!was) { last.copy(p); was = true; } if (dt > 0) u.vel.lerp(V3((p.x - last.x) / dt, (p.y - last.y) / dt, (p.z - last.z) / dt), 1 - Math.exp(-14 * dt)); last.copy(p); const v = u.vel, sp = v.length();
    b.rotation.z = clamp(-v.x * 0.05, -0.5, 0.5) + Math.sin(t * 3.1) * 0.05; b.rotation.x = clamp(v.y * 0.03 + v.z * 0.03, -0.4, 0.4); b.rotation.y = u.spin + clamp(v.x * 0.07, -0.75, 0.75); const st = Math.min(0.25, sp * 0.016), q = u.size * px; b.scale.set(q * (1 + st), q * (1 - st * 0.55), q);
    bl -= dt; if (bl < 0) bl = rnd(1.2, 3.4); lid.visible = bl < 0.11 || u.shut > t; eye.position.x = eye0.x + clamp(u.look[0], -1, 1) * 1.7; eye.position.y = eye0.y + clamp(u.look[1], -1, 1) * 1.0; const tk = S.talking(u, t); mouth.visible = tk && Math.sin(t * 26) > -0.4; mouth.scale.y = 0.6 + 0.7 * Math.abs(Math.sin(t * 19));
    arm.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.z = s * (u.wave && i ? 0.9 + Math.sin(t * 15) * 0.5 : Math.sin(t * 17 + i) * 0.5 * u.flap + 0.15); }); ant.forEach((a, i) => { a.rotation.z = Math.sin(t * 9 + i * 1.4) * 0.16 + clamp(v.x * 0.05, -0.8, 0.8); a.rotation.x = clamp(-v.z * 0.04, -0.6, 0.6); });
    /* now and then the picture slips */
    gl -= dt; if (gl < -0.09) gl = rnd(0.35, 1.2) / (0.4 + u.wild); const slip = gl < 0 && !calm; ghost.forEach((m, i) => { m.visible = slip; m.position.x = (i ? 1 : -1) * 1.6; }); bar.forEach((m, i) => { m.visible = slip; m.position.y = (i ? 4 : 9.4) - H / 2; m.position.x = i ? 2 : -2; }); body.position.x = bands.position.x = slip ? 1 : 0; halo.scale.setScalar(3 * u.size * (1 + Math.sin(t * 6) * 0.06)); halo.material.opacity = 0.42;
    ht -= dt; if (ht <= 0 || !hist.length) { hist.unshift(p.clone()); if (hist.length > N) hist.pop(); ht = 0.022; } else hist[0].copy(p); rib.visible = u.trail > 0.02 && hist.length > 2; if (rib.visible) { for (let i = 0; i < N; i++) { const h = hist[Math.min(i, hist.length - 1)], k = 1 - i / (N - 1), w = 0.46 * u.size * Math.pow(k, 0.6), wob = Math.sin(t * 22 - i * 0.7) * 0.05 * (1 - k); for (let j = 0; j < 4; j++) { const e = (i * 4 + j) * 3, f = k * k * u.trail; P[e] = h.x; P[e + 1] = h.y + (1.5 - j) / 1.5 * w * 0.9 + wob; P[e + 2] = h.z - 0.12; C[e] = tone[j][0] * f; C[e + 1] = tone[j][1] * f; C[e + 2] = tone[j][2] * f; } } rg.attributes.position.needsUpdate = rg.attributes.color.needsUpdate = true; }
    if (u.trail > 0.2 && rnd() < dt * 42 * Math.min(1, sp / 5)) S.toss(S.light, p, ['#ff3df0', '#00ffd0', '#b88aff'], 1, { pow: 0.3, g: 0.05, life: 1.1, size: 1, wide: 0.25 });
  });
  return g;
}

/* ---------- things that can be knocked about ---------- */
function looseThings(S) {
  const L = [], add = (m, o) => { m.castShadow = m.receiveShadow = true; const q = Object.assign({ m, v: V3(0, 0, 0), w: V3(0, 0, 0), rest: true, r: 0.2, half: 0, hit: 0, k: 1 }, o); L.push(q); if (!m.parent) S.scene.add(m); return q; }, up = V3(0, 1, 0), e = V3(0, 0, 0), qq = new T.Quaternion(), qe = new T.Euler();
  const kick = (q, vx, vy, vz, spin = 6) => { q.rest = false; q.v.set(vx, vy, vz); q.w.set(rnd(-spin, spin), rnd(-spin, spin), rnd(-spin, spin)); q.t = 0; };
  S.tick((dt) => { for (const q of L) { if (q.rest) continue; const m = q.m; q.t += dt; q.v.y -= 9 * dt; m.position.addScaledVector(q.v, dt); const f = q.half; qe.set(q.w.x * dt, q.w.y * dt, q.w.z * dt); m.quaternion.premultiply(qq.setFromEuler(qe)); if (m.position.z < R.z0 + 0.3) { m.position.z = R.z0 + 0.3; q.v.z = Math.abs(q.v.z) * 0.4; } if (m.position.y < f && q.v.y < 0) { m.position.y = f; if (q.v.y < -1.2) { SND.thump(Math.min(0.8, -q.v.y * 0.12) * q.k); S.toss(S.paper, V3(m.position.x, 0.05, m.position.z), ['#d8b48a', '#f4e2c4'], 2, { pow: 0.25, size: 0.5 }); } q.v.y = -q.v.y * 0.34; q.v.x *= 0.62; q.v.z *= 0.62; q.w.multiplyScalar(0.5); if (Math.abs(q.v.y) < 0.6) q.v.y = 0; }
    /* it lies down on its nearest side */
    if (m.position.y < f + 0.03 && Math.abs(q.v.y) < 0.7) { q.w.multiplyScalar(Math.exp(-8 * dt)); q.v.x *= Math.exp(-5 * dt); q.v.z *= Math.exp(-5 * dt); let best = null, bd = -2; for (const a of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]]) { e.set(...a).applyQuaternion(m.quaternion); if (e.y > bd) { bd = e.y; best = a; } } e.set(...best).applyQuaternion(m.quaternion); qq.setFromUnitVectors(e, up); const h = qq.clone().multiply(m.quaternion); m.quaternion.slerp(h, 1 - Math.exp(-14 * dt)); if (q.t > 2.5 && bd > 0.999) q.rest = true; } } });
  const cube = (letter, col, x, y, z, a, s = 0.46) => { const t = pixS(12, 12, 6, (g) => { px1(g, '#fff3d6', 0, 0, 12, 12); px1(g, col, 1, 1, 10, 10); px1(g, '#fff3d6', 2, 2, 8, 8); g.save(); g.font = "700 10px 'Pixelify Sans',monospace"; g.textAlign = 'center'; g.fillStyle = col; g.fillText(letter, 6, 9.4); g.restore(); }), m = new T.Mesh(new T.BoxGeometry(s, s, s), new T.MeshLambertMaterial({ map: t })); m.position.set(x, y + s / 2, z); m.rotation.y = a; return add(m, { half: s / 2, r: s }); };
  cube('K', '#e8364b', -3.62, 0, 1.55, 0.2); cube('I', '#2a8fe0', -3.08, 0, 1.72, -0.12); cube('N', '#44b85a', -3.36, 0.46, 1.62, 0.32); cube('A', '#ff8a3d', 3.86, 0, 1.5, -0.3); cube('N', '#b05ad8', 4.42, 0, 1.28, 0.25);
  const toy = (k, s, D, x, y, z, a, round = false) => { const b = new Bat(), T0 = TOYS[k], H = T0.rows.length * s; b.vox(T0.rows, T0.map, s, D, 0, -H / 2, 0, round); const m = b.mesh(S.M.vc); m.position.set(x, y + H / 2, z); m.rotation.y = a; return add(m, { half: Math.min(H, D * s) / 2 + 0.02, r: H * 0.6 }); };
  S.robot = toy('robot', 0.082, 6, 3.05, 0, 0.35, -0.45); S.bunny = toy('bunny', 0.066, 7, 4.35, 0.69, R.z0 + 0.55, -0.25, true); toy('rocket', 0.085, 7, -1.75, 0, 0.4, 0.5, true); toy('soccer', 0.1, 7, 4.95, 0, 0.2, 0, true);
  /* a tower of toy bricks */
  const brick = (x, y, z, w, c, a = 0) => { const b = new Bat(), h = 0.22; b.box(w, h, 0.3, 0, -h / 2, 0, c, 0.9); for (let i = 0; i < Math.round(w / 0.15); i++) for (const k of [-1, 1]) b.box(0.08, 0.05, 0.08, -w / 2 + 0.075 + i * 0.15, h / 2, k * 0.075, mixc(c, '#ffffff', 0.15), 1); const m = b.mesh(S.M.vc); m.position.set(x, y + h / 2, z); m.rotation.y = a; return add(m, { half: h / 2, r: 0.3, k: 0.6 }); };
  [['#e8364b', 0.6, 0], ['#f6c445', 0.45, 0.06], ['#2a8fe0', 0.6, -0.05], ['#44b85a', 0.45, 0.04], ['#ff8a3d', 0.3, -0.03]].forEach(([c, w, d], i) => brick(-0.98 + d, i * 0.22, 0.35, w, c, 0.35 + d)); for (const [x, z, w, c, a] of [[-0.5, 0.05, 0.3, '#f6c445', 1.1], [-4.4, 0.55, 0.45, '#44b85a', 0.5]]) brick(x, 0, z, w, c, a);
  /* books that are about to leave the shelf */
  const sh = S.shelf; for (let i = 0; i < 6; i++) { const b = new Bat(), w = 0.12, h = 0.5 + (i % 3) * 0.03, c = ['#2f9a95', '#e2a23a', '#c2414f', '#5b6fd8', '#f4f1e8', '#3f9a4a'][i]; b.box(w, h, 0.4, 0, -h / 2, 0, c, 0.9); b.box(w + 0.004, 0.05, 0.404, 0, h * 0.2, 0, '#ffe9a8', 1); b.box(w - 0.04, 0.02, 0.36, 0, h / 2, 0, '#fff8e8', 1); const m = b.mesh(S.M.vc); m.position.set(sh.x + 0.1 + i * 0.135, sh.y(2) + h / 2, sh.z + 0.08); const q = add(m, { half: 0.08, r: 0.4 }); q.book = true; }
  /* slippers by the bed */
  for (const s of [0, 1]) { const b = new Bat(); b.box(0.24, 0.1, 0.42, 0, -0.08, 0, '#ff8ab0', 0.9); b.box(0.26, 0.13, 0.2, 0, -0.03, 0.12, '#ffb0cc', 1); for (const k of [-1, 1]) b.box(0.06, 0.13, 0.05, k * 0.06, 0.09, 0.1, '#ffffff', 1); const m = b.mesh(S.M.vc); m.position.set(-2.62 + s * 0.36, 0.08, -0.62 + s * 0.05); m.rotation.y = 0.15 - s * 0.35; add(m, { half: 0.08, r: 0.2 }); }
  S.kick = kick; S.loose = L; return L;
}

/* drawings and homework: a heap on the desk, some on the shelf, some pinned up */
function sheets(S) {
  const n = 34, map = pixS(20, 26, 5, (g) => { px1(g, '#ffffff', 0, 0, 20, 26); px1(g, '#e6ecf8', 0, 25, 20, 1); BUNNYS(g); for (let i = 0; i < 3; i++) px1(g, '#9ab0d8', 3, 19 + i * 2, 14 - i * 3, 1); }), im = new T.InstancedMesh(new T.PlaneGeometry(0.4, 0.52), new T.MeshLambertMaterial({ map, side: T.DoubleSide }), n), q = [], c = new T.Color(); im.frustumCulled = false; im.castShadow = true;
  function BUNNYS(g) { px1(g, '#e8364b', 7, 3, 2, 5); px1(g, '#e8364b', 11, 3, 2, 5); px1(g, '#e8364b', 6, 8, 8, 6); px1(g, '#ffffff', 8, 10, 1, 1); px1(g, '#ffffff', 11, 10, 1, 1); px1(g, '#f6c445', 2, 2, 3, 3); px1(g, '#44b85a', 2, 15, 16, 2); }
  for (let i = 0; i < n; i++) { const p = V3(0, 0, 0), a = V3(0, 0, 0); if (i < 15) { p.set(S.desk.x + rnd(-0.14, 0.14), S.desk.y + i * 0.006, S.desk.z + rnd(-0.06, 0.06)); a.set(-PI / 2, 0, rnd(-0.4, 0.4)); } else if (i < 24) { p.set(S.shelf.x + 0.35 + rnd(-0.12, 0.12), 3.18 + (i - 15) * 0.006, S.shelf.z + rnd(-0.05, 0.05)); a.set(-PI / 2, 0, rnd(-0.3, 0.3)); } else if (i < 29) { const k = i - 24; p.set([1.62, 1.7, 5.55, -0.92, -0.88][k], [2.35, 3.02, 3.3, 1.75, 2.5][k], R.z0 + 0.04 + k * 0.002); a.set(0, 0, [0.08, -0.06, 0.05, -0.07, 0.06][k]); } else { p.set([2.3, 5.4, -2.2, 4.0, -0.2][i - 29], 0.035, [2.0, 1.1, 1.0, -0.6, 2.35][i - 29]); a.set(-PI / 2, 0, rnd(TAU)); } im.setColorAt(i, c.set(['#ffffff', '#fff3c4', '#ffe0ea', '#dff0ff'][i % 4])); q.push({ p, a, v: V3(0, 0, 0), w: V3(0, 0, 0), rest: true, ph: rnd(TAU) }); }
  const mx = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), one = V3(1, 1, 1), put = (i) => { const s = q[i]; im.setMatrixAt(i, mx.compose(s.p, Q.setFromEuler(E.set(s.a.x, s.a.y, s.a.z)), one)); }; q.forEach((s, i) => put(i)); S.scene.add(im);
  S.tick((dt, t) => { let any = false; q.forEach((s, i) => { if (s.rest) return; any = true; s.v.y -= 2.3 * dt; s.v.multiplyScalar(Math.exp(-1.15 * dt)); const sw = Math.sin(t * 3.2 + s.ph); s.p.x += (s.v.x + sw * 0.5) * dt; s.p.y += s.v.y * dt; s.p.z += s.v.z * dt; s.p.z = Math.max(R.z0 + 0.12, s.p.z); if (s.p.y > R.h - 0.1) { s.p.y = R.h - 0.1; s.v.y = -0.2; } if (s.p.y < 0.04) { s.p.y = 0.04; s.a.x = -PI / 2; s.a.y = 0; s.v.set(0, 0, 0); s.rest = true; } else { const near = clamp(1 - s.p.y / 0.7, 0, 1); s.a.x = lerp(s.a.x + s.w.x * dt, -PI / 2 + sw * 0.5, Math.max(near, 1 - Math.exp(-1.2 * dt))); s.a.y = lerp(s.a.y + s.w.y * dt, Math.cos(t * 2.7 + s.ph) * 0.45, Math.max(near * 0.6, 1 - Math.exp(-1.2 * dt))); s.a.z += s.w.z * dt; s.w.multiplyScalar(Math.exp(-0.8 * dt)); } put(i); }); if (any) im.instanceMatrix.needsUpdate = true; });
  S.sheets = { q, fly(s, v, k = 1) { s.rest = false; s.v.set(v.x * 0.3 + rnd(-1.6, 1.6), rnd(1.6, 3.8) * k, v.z * 0.25 + rnd(0.2, 2.2)); s.w.set(rnd(-7, 7), rnd(-6, 6), rnd(-4, 4)); } };
}

/* ---------- Shad's present, and the card that talks ---------- */
function present(S) {
  const g = new T.Group(), w = 1.3, h = 1.02, B = new Bat(), r = '#e8364b', y = '#f6c445', dot = '#ff8a98', o = 0.07, U = { g, shake: 0, peek: 0, open: false };
  /* four sides and a bottom: there really is an inside */
  for (const s of [-1, 1]) { B.box(w, h, o, 0, 0, s * (w / 2 - o / 2), r, 0.78); B.box(o, h, w, s * (w / 2 - o / 2), 0, 0, r, 0.78); B.box(0.22, h + 0.004, o + 0.03, 0, 0, s * (w / 2 - o / 2), y, 0.82); B.box(o + 0.03, h + 0.004, 0.22, s * (w / 2 - o / 2), 0, 0, y, 0.82); } B.box(w - 0.02, 0.05, w - 0.02, 0, 0, 0, '#8a1a30', 1);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const u = -0.54 + i * 0.216 + (j % 2 ? 0.05 : 0), q = 0.075; if (Math.abs(u) < 0.17 || Math.abs(u) > 0.58) continue; for (const s of [-1, 1]) { B.box(q, q, 0.012, u, 0.1 + j * 0.25, s * (w / 2 + 0.002), dot, 1); B.box(0.012, q, q, s * (w / 2 + 0.002), 0.1 + j * 0.25, u, dot, 1); } }
  g.add(B.mesh(S.M.vc));
  const lid = U.lid = new T.Group(), L = new Bat(), lw = w + 0.14; L.box(lw, 0.24, lw, 0, 0, 0, '#f04458', 0.86); L.box(0.24, 0.25, lw + 0.03, 0, 0, 0, y, 0.9); L.box(lw + 0.03, 0.25, 0.24, 0, 0, 0, y, 0.9); for (const s of [-1, 1]) { L.box(0.4, 0.3, 0.24, s * 0.27, 0.24, 0, y, 0.86); L.box(0.2, 0.13, 0.25, s * 0.27, 0.32, 0.004, '#c9922f', 1); L.box(0.14, 0.2, 0.2, s * 0.47, 0.29, 0, '#ffdf7a', 1); L.box(0.14, 0.05, 0.4, s * 0.16, 0.245, 0.3, y, 1); } L.box(0.2, 0.22, 0.28, 0, 0.25, 0, '#e0a92f', 1); const lm = L.mesh(S.M.vc), piv = U.piv = new T.Group(); lm.position.x = -lw / 2; piv.add(lm); piv.position.x = lw / 2; lid.add(piv); lid.position.y = h - 0.02; g.add(lid); U.h = h;
  /* the tag: DO NOT OPEN! */
  const tag = U.tag = new T.Group(), tt = pixS(44, 26, 7, (c) => { px1(c, '#1b1220', 0, 0, 44, 26); px1(c, '#fffaf0', 1, 1, 42, 24); px1(c, '#e8364b', 2, 2, 40, 1); px1(c, '#e8364b', 2, 23, 40, 1); c.font = "700 11px 'Pixelify Sans',monospace"; c.textAlign = 'center'; c.fillStyle = '#c2203a'; c.fillText('DO NOT', 22, 12.4); c.fillText('OPEN!', 22, 21.4); }), tm = new T.Mesh(new T.PlaneGeometry(0.86, 0.51), new T.MeshLambertMaterial({ map: tt, side: T.DoubleSide })); tm.position.y = -0.27; tm.castShadow = true; tag.add(tm); tag.position.set(-0.13, h - 0.16, w / 2 + 0.09); g.add(tag);
  /* the light that wants to get out */
  const ray = tex(64, 128, (c) => { const im = c.createImageData(64, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const v = j / 127, u = i / 63, a = Math.pow(v, 1.5) * smooth(u * 4) * smooth((1 - u) * 4), k = (j * 64 + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255 * a; im.data[k + 3] = 255; } c.putImageData(im, 0, 0); }), rays = U.rays = []; for (let i = 0; i < 9; i++) { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: ray, color: ['#00ffd0', '#ff3df0', '#c9a0ff'][i % 3], transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false })); m.geometry.translate(0, 0.5, 0); m.renderOrder = 6; m.visible = false; g.add(m); rays.push(m); }
  const gl = U.glow = S.glow('#7bffe6', 2.4, 0, h, 0, 0); g.add(gl); gl.position.set(0, h, 0);
  /* the card stands beside it. It opens like a book, and up he pops */
  const card = U.card = new T.Group(), cw = 0.74, ch = 0.98, face = pixS(24, 32, 6, (c) => { px1(c, '#1b1220', 0, 0, 24, 32); px1(c, '#fffaf0', 1, 1, 22, 30); px1(c, '#e8364b', 6, 10, 5, 4); px1(c, '#e8364b', 13, 10, 5, 4); px1(c, '#e8364b', 5, 12, 14, 4); px1(c, '#e8364b', 7, 16, 10, 3); px1(c, '#e8364b', 9, 19, 6, 2); px1(c, '#e8364b', 11, 21, 2, 1); px1(c, '#ff8a98', 7, 11, 2, 2); }), inn = pixS(24, 32, 6, (c) => { px1(c, '#1b1220', 0, 0, 24, 32); px1(c, '#3f8fe8', 1, 1, 22, 30); for (let i = 0; i < 12; i++) px1(c, ['#ffd95a', '#ffffff', '#ff8a98'][i % 3], 3 + (i * 7) % 18, 3 + (i * 11) % 25, 2, 2); px1(c, '#f6c445', 1, 1, 22, 2); px1(c, '#f6c445', 1, 29, 22, 2); }), leaf = [-1, 1].map((s) => { const p = new T.Group(), q = new T.PlaneGeometry(cw, ch), a = new T.Mesh(q, new T.MeshLambertMaterial({ map: inn })), f = new T.Mesh(q, new T.MeshLambertMaterial({ map: face })); a.position.set(s * cw / 2, ch / 2, 0.012); f.position.set(s * cw / 2, ch / 2, -0.012); f.rotation.y = PI; a.castShadow = true; p.add(a, f); card.add(p); return p; }), pop = U.pop = puppet(S, 'shad', 0, 0, 0.055); pop.removeFromParent(); pop.scale.set(0.055, 0.055, 0.03); pop.visible = false; card.add(pop); pop.position.set(0, 0, 0.2); U.a = 0.06; card.position.set(R.box.x + 1.42, 0.03, R.box.z + 0.25); card.rotation.y = -0.2; S.scene.add(card); U.cglow = S.glow('#ffd46a', 2.6, card.position.x, 0.8, card.position.z - 0.1, 0);
  const waves = [0, 1, 2].map((i) => { const b = new Bat(), R0 = 0.2 + i * 0.17; for (let k = -3; k <= 3; k++) { const a = k * 0.17; b.box(0.055, 0.07, 0.03, Math.cos(a) * R0 * 1.5, Math.sin(a) * R0 * 1.5 - 0.035, 0, '#ffe06a', 1); } const m = b.mesh(S.M.lit, false, false); m.visible = false; card.add(m); m.position.set(0.42, 0.86, 0.34); return m; });
  g.position.set(R.box.x, 0.03, R.box.z); g.rotation.y = -0.14; S.scene.add(g);
  S.tick((dt, t) => {
    const k = U.shake, s = Math.sin(t * 34); if (!U.free) { g.rotation.z = s * 0.045 * k; g.position.y = 0.03 + Math.abs(Math.sin(t * 17)) * 0.09 * k; g.position.x = R.box.x + Math.sin(t * 29) * 0.03 * k; } piv.rotation.z = -U.peek * 0.55 + (U.peek < 0.05 ? s * 0.03 * k : s * 0.02); tag.rotation.z = Math.sin(t * 2.1) * 0.05 + s * 0.12 * k; tag.rotation.x = -0.05 - k * 0.1 * Math.abs(s);
    const q = U.beam || 0; gl.material.opacity = q * 0.4; rays.forEach((m, i) => { m.visible = q > 0.02; if (!m.visible) return; const a = U.open ? (i - 4) * 0.2 + Math.sin(t * 1.7 + i) * 0.1 : 0.62 + i * 0.13 + Math.sin(t * 2.3 + i * 1.7) * 0.07; m.position.set(U.open ? (i - 4) * 0.08 : -0.5, h - 0.08, (i % 3 - 1) * 0.22); m.rotation.z = U.open ? -a : a; m.scale.set((U.open ? 0.85 : 0.5) * (1 + 0.2 * Math.sin(t * 5 + i)), (U.open ? 3.9 : 2.1) * (0.8 + 0.2 * Math.sin(t * 3 + i * 2)) * Math.min(1, q * 1.4), 1); m.material.opacity = q * (U.open ? 0.3 : 0.36); });
    leaf.forEach((p, i) => { p.rotation.y = (i ? -1 : 1) * lerp(1.52, 0.5, U.a); }); const tk = S.talking(pop.userData, t); waves.forEach((m, i) => { const w = (t * 2.4 - i * 0.33) % 1; m.visible = tk; m.scale.setScalar(0.85 + w * 0.35); }); U.cglow.material.opacity = U.a > 0.2 ? 0.34 + 0.1 * Math.sin(t * 9) : 0;
  });
  return U;
}

/* his blanket. Whoever lies under it makes a hill; when he has gone it is a mess */
function blanket(S) {
  const b = R.bed, Q = { lump: 1, dent: [0, 0], throwK: 0, mess: 0 }, map = pixS(48, 32, 6, (g) => { px1(g, '#2a5bd7', 0, 0, 48, 32); for (let y = 0; y < 32; y += 8) for (let x = 0; x < 48; x += 8) if ((x + y) / 8 % 2) px1(g, '#3166e6', x, y, 8, 8); for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { const X = x * 8 + 4 + (y % 2) * 0, Y = y * 8 + 4; if ((x + y) % 2) { px1(g, '#ffd95a', X - 1, Y - 2, 2, 4); px1(g, '#ffd95a', X - 2, Y - 1, 4, 2); } } px1(g, '#fff3d6', 0, 0, 3, 32); px1(g, '#cfe0ff', 3, 0, 1, 32); }), X0 = b.x0 + 1.18, X1 = b.x1 - 0.02, Z0 = b.z0 + 0.04, Z1 = b.z1 + 0.62;
  Q.m = cloth(S, 26, 20, map, (u, v, t, dt, o) => {
    let x = lerp(X0, X1, u), z = lerp(Z0, Z1, v), over = Math.max(0, z - b.z1 - 0.04), h = b.y + 0.07; const l = Math.exp(-(((z + 2.12) / 0.52) ** 4)), along = lerp(1.06, 0.62, smooth(u * 1.05)) * (0.86 + 0.14 * smooth(u * 7)); h += Q.lump * l * along * (1 + Math.sin(t * 1.9) * 0.035); h += (0.03 + 0.05 * Q.mess) * Math.sin(u * 9 + v * 4) * Math.sin(v * 8 + u * 3) + Q.mess * 0.16 * Math.exp(-((u - 0.72) ** 2) * 22) * (0.7 + 0.3 * Math.sin(v * 13)); h -= Q.dent[1] * 0.24 * Math.exp(-((x - Q.dent[0]) ** 2 + (z + 2.1) ** 2) * 2.2);
    if (over > 0) { h = Math.max(0.36, h - over * 1.2 - Math.min(1, over * 6) * 0.05 ); z = b.z1 + 0.09 + Math.min(1, over * 5) * 0.05 + Math.sin(u * 22 + 1) * 0.028; h = b.y + 0.07 - over * 1.02 + Q.lump * 0.0; }
    const k = Q.throwK; if (k > 0) { const a = Math.sin(k * PI), f = 1 - u; h += a * f * (0.9 + 0.3 * Math.sin(t * 18 + v * 5)); x += Math.sin(k * PI / 2) * f * 0.9; } else if (Q.mess) x += (1 - u) * 0.9 * Q.mess; o[0] = x; o[1] = h; o[2] = z;
  }); const pil = new Bat(); pil.box(1.0, 0.34, 1.5, 0, 0, 0, '#ffffff', 0.86).box(0.84, 0.12, 1.34, 0, 0.34, 0, '#ffffff', 1).box(0.84, 0.08, 1.34, 0, -0.06, 0, '#dcd6ee', 1); const p = pil.mesh(S.M.vc); p.position.set(b.x0 + 0.62, b.y + 0.04, (b.z0 + b.z1) / 2); p.rotation.z = -0.16; S.scene.add(p); Q.pillow = p; return Q;
}

/* The old opening's lines, word for word (audio/lines/lines.js): [who, words, seconds, when there is something to hear, who it says] */
const LINES = {
  w01_kinan_19: ['KINAN', "It's my birthday! I'm eleven!", 3.7, [[0.1, 0.95], [1.2, 2.65]]],
  w01_shad_05: ['SHAD', "Don't open this until I get there!", 2.3, [[0, 0.8], [0.88, 1.9]], 'SHAD (GIFT CARD)'],
  w01_kinan_02: ['KINAN', 'Do not open, Kinan. ...Okay. One tiny peek.', 5.86, [[0.02, 0.98], [1.32, 1.85], [2.6, 3.05], [3.95, 4.95]]],
  w01_glitchy_01: ['GLITCHY', 'Bweee! Beep beep boop!', 2.91, [[0.12, 0.55], [1.3, 2.05]]],
  w01_kinan_03: ['KINAN', 'Whoa! Hey! Come back here, little guy!', 5.21, [[0.18, 0.55], [1.4, 1.85], [2.6, 3.42], [3.78, 4.45]]],
  w01_mom_12: ['MOM', 'Kinan, NO!', 2.02, [[0.16, 1.05]]],
  w01_glitchy_02: ['GLITCHY', 'Beep! Boop-boop!', 2.64, [[0.15, 0.5], [1.25, 1.8]]]
};
const WORDS = { first: "Kinan's 11th birthday" };

/* Everybody, where they stand, and the whole scene second by second */
function theOpening(S, over) {
  ROOM.build(S); looseThings(S); sheets(S); const BX = R.box, BY = R.bed.y + 0.05, U = present(S), BL = blanket(S), kinan = puppet(S, 'kinan', -3.15, -2.12, 0.092), mom = puppet(S, 'mom', -6.62, -4.4, 0.1), gl = makeGlitchy(S), ku = kinan.userData, gu = gl.userData, folk = [kinan, mom]; mom.visible = false;
  /* soft shadows where they stand */
  { const G = new T.PlaneGeometry(1, 1), map = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(36,14,40,1)'); q.addColorStop(0.5, 'rgba(36,14,40,.55)'); q.addColorStop(1, 'rgba(36,14,40,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); }), blob = (o) => { const m = new T.Mesh(G, new T.MeshBasicMaterial({ transparent: true, opacity: o, depthWrite: false, map, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -PI / 2; m.position.y = 0.034; S.scene.add(m); return m; };
    for (const [m, r, h] of [[kinan, 1.75, 1], [mom, 1.8, 1], [gl, 1.5, 0]]) { const b = blob(0.6); b.scale.set(r, r * 0.5, 1); S.tick(() => { const f = m === kinan ? ku.floor || 0 : 0; b.visible = m.visible && m.position.z > R.z0 && !(m === kinan && ku.bed); b.position.set(m.position.x, f + 0.036, m.position.z + 0.04); b.material.opacity = (h ? 0.6 : 0.42) * clamp(1 - (m.position.y - f) * (h ? 0.7 : 0.28), 0, 1); }); }
    for (const [x, z, w, d] of [[BX.x, BX.z, 2.1, 2.0], [BX.x + 1.42, BX.z + 0.25, 1.1, 0.7]]) { const b = blob(0.62); b.position.x = x; b.position.z = z; b.scale.set(w, d, 1); } }

  const at = (s, f) => S.after(s, f), jump = (m, h = 0.35, d = 0.38) => { if (m.userData.air > S.t) return; m.userData.air = S.t + d; hop(S, m, h, d); };
  const turn = (m, a, d = 0.25) => { if (m.userData.ta) m.userData.ta.f = () => { }; const b = m.rotation.y; while (a - b > PI) a -= TAU; while (a - b < -PI) a += TAU; m.userData.ta = S.anim(d, (k) => { m.rotation.y = lerp(b, a, smooth(k)); }); };
  /* towards something, but never quite edge-on: he is flat */
  const lookAt = (m, x, z, d) => { let a = Math.atan2(x - m.position.x, z - m.position.z); const e = Math.abs(a); if (e > 1 && e < 2.15) a = Math.sign(a) * (e < 1.62 ? 1 : 2.15); turn(m, a, d); };
  const walk = (m, x, z, d, done, o = {}) => { const a = m.position.x, b = m.position.z; m.userData.walk = 1; if (!o.side) { let r = Math.atan2(x - a, z - b); const e = Math.abs(r); if (e > 1.05 && e < 2.1) r = Math.sign(r) * (e < 1.8 ? 1.05 : 2.1); turn(m, r, 0.14); } S.anim(d, (k) => { m.position.x = lerp(a, x, k); m.position.z = lerp(b, z, k); }, () => { m.userData.walk = 0; if (o.end !== undefined) turn(m, o.end); done && done(); }); };
  const leap = (m, to, d, up, done) => { const a = m.position.clone(); m.userData.air = S.t + d; S.anim(d, (k) => { m.position.set(lerp(a.x, to[0], k), lerp(a.y, to[1], k) + 4 * up * k * (1 - k), lerp(a.z, to[2], k)); }, done); };
  const mark = (() => { const B = new Bat(); for (const [y, h] of [[0, 0.17], [0.27, 0.5]]) { B.box(0.27, h + 0.1, 0.16, 0, y - 0.05, -0.02, '#1b1220', 1); B.box(0.17, h, 0.2, 0, y, 0, '#ffd84a', 1); } const L = [0, 1].map(() => { const m = S.add(B.mesh(S.M.lit, false, false)); m.visible = false; const o = { on: null, t: 0 }; S.tick((dt, t) => { const k = o.on ? (t - o.t) / 1.1 : 2; m.visible = k > 0 && k < 1; if (m.visible) { m.position.set(o.on.position.x + 0.05, o.on.position.y + o.h + 0.2 * Math.sin(Math.min(1, k * 4) * PI / 2), o.on.position.z); m.scale.setScalar(Math.min(1, k * 7) * Math.min(1, (1 - k) * 7)); } }); return o; }); return (i, m, h = 1.75) => { L[i].on = m; L[i].t = S.t; L[i].h = h; }; })();

  /* z z z */
  const zs = [0, 1, 2].map((i) => { const b = new Bat(); ['yyyy', '..y.', '.y..', 'yyyy'].forEach((r, j) => [...r].forEach((c, q) => { if (c === 'y') b.box(0.07, 0.07, 0.05, q * 0.07, (3 - j) * 0.07, 0, '#ffffff', 1); })); const m = b.mesh(S.M.lit, false, false); m.visible = false; S.scene.add(m); S.tick((dt, t) => { const k = (t / 2.7 + i / 3) % 1; m.visible = !!ku.sleep && t > 0.4; m.position.set(-3.95 + k * 0.75 + Math.sin(k * 7 + i) * 0.1, 2.15 + k * 1.05, -1.75); m.scale.setScalar((0.5 + 0.9 * k) * Math.min(1, k * 6) * Math.min(1, (1 - k) * 4)); m.rotation.z = Math.sin(k * 6) * 0.25; }); return m; }); void zs;

  /* whatever Glitchy shoots past gets moved */
  const D = V3(0, 0, 0); let paperT = 0; S.tick((dt, t) => {
    if (!gl.visible || !gu.zip) return; const p = gl.position, v = gu.vel, sp = v.length(); if (sp < 1.5) return;
    for (const q of S.swing) { const d = q.g.position.distanceTo(p); if (d < 1.5) q.v.addScaledVector(D.copy(q.g.position).sub(p).normalize().multiplyScalar(5).add(v), dt * 3.2 * (1.5 - d)); }
    for (const g of S.posters) { const d = Math.abs(g.position.x - p.x); if (d < 1.1 && p.z < -0.6 && p.y > 1.4) g.userData.v += Math.sign(v.x || 1) * dt * 26 * (1.1 - d); }
    if (p.y > 2.2 && p.z < -0.4) { const i = Math.floor((p.x - S.flags.x0) / S.flags.w); for (let k = -3; k <= 3; k++) if (i + k >= 0 && i + k < S.flags.v.length) S.flags.v[i + k] += dt * 60 * (1 - Math.abs(k) / 4); }
    for (const q of S.loose) { if (t < q.hit) continue; const d = D.copy(q.m.position).sub(p).length(); if (d < q.r + (q.book ? 1.55 : 0.85)) { q.hit = t + 1.4; const k = q.k; S.kick(q, clamp(v.x * 0.3, -2.6, 2.6) + rnd(-0.8, 0.8), q.book ? rnd(0.8, 2.2) : rnd(2.4, 4.2) * (0.7 + 0.3 * k), q.book ? rnd(2, 3.6) : clamp(v.z * 0.25, -1.6, 1.6) + rnd(-0.4, 0.8), 9); } }
    for (const s of S.sheets.q) if (s.p.distanceTo(p) < 1.9 && rnd() < dt * 16) { S.sheets.fly(s, v); if (t > paperT) { paperT = t + 0.18; SND.flutter(0.8); } }
  });
  const path = (pts, d, done, ease = (k) => k) => { const c = new T.CatmullRomCurve3(pts.map((p) => V3(...p)), false, 'centripetal'); c.arcLengthDivisions = 400; return S.anim(d, (k) => { c.getPointAt(clamp(ease(k), 0, 1), gl.position); }, done); };
  S.tick((dt, t) => { const q = U.beam || 0, on = gl.visible; { const m = 0.5 + 0.5 * Math.sin(t * 2.6); S.lamp.color.setRGB(lerp(0.05, 1, m), lerp(1, 0.18, m), lerp(0.85, 0.95, m)); } if (on) { S.lamp.position.set(gl.position.x, gl.position.y + 0.1, gl.position.z + 1.0); S.lamp.intensity = 4.2 * Math.min(1, gu.size); } else { S.lamp.position.set(BX.x - 0.72, U.h + 0.12, BX.z + 0.5); S.lamp.intensity = 5 * q * (0.85 + 0.15 * Math.sin(t * 23)); } });

  /* 0: the sun comes up over the river, and somebody is still asleep */
  let t0 = 0; const Q = (s, f) => at(t0 + s, f);
  ku.sleep = true; ku.bed = true; kinan.position.set(-3.2, 1.22, -1.98); kinan.rotation.z = 1.12; S.day = 0.06; S.wind = 0.22; SND.mv = 0.36; SND.lv = 0; SND.music('bday', 116); S.anim(6.2, (k) => { S.day = lerp(0.06, 1, smooth(k)); });
  S.shot({ x: 3.6, y: 2.5, z: -3.4, w: 6.0, h: 3.05, pw: 3.5, yaw: -0.02, pyaw: -0.02, pitch: 0.0, sub: 0.02 }); S.shot({ x: 3.66, y: 2.52, z: -3.4, w: 5.1, h: 2.65, pw: 3.15, yaw: -0.07, pyaw: -0.04, pitch: 0.0, sub: 0.02 }, 2.0, (k) => k);
  at(0.45, () => S.ui.title(WORDS.first, 3.5)); at(0.5, () => SND.chirp()); at(1.2, () => SND.chirp(0, -0.6)); at(3.0, () => SND.chirp(0, 0.7));
  Q(1.9, () => S.shot({ x: -3.0, y: 1.72, z: -1.9, w: 6.4, h: 3.3, pw: 3.6, px: -3.45, yaw: -0.16, pyaw: -0.05, pitch: 0.1, sub: 0.03 }, 2.3)); Q(4.2, () => S.shot({ x: -3.5, y: 1.62, z: -1.9, w: 4.9, h: 2.6, pw: 3.1, yaw: -0.1, pitch: 0.09, sub: 0.03 }, 1.0));
  /* 1: eleven! */
  t0 = 4.55; Q(0, () => { ku.sleep = false; ku.gasp = S.t + 0.3; SND.pop(); S.anim(0.2, (k) => { BL.lump = 1 + 0.08 * Math.sin(k * PI); }); });
  Q(0.5, () => { SND.whoosh(); SND.boing(); const a = kinan.position.clone(); S.anim(0.34, (k) => { const e = smooth(k); kinan.rotation.z = 1.12 * (1 - e); kinan.position.set(lerp(a.x, -3.35, e), lerp(a.y, BY, e) + Math.sin(k * PI) * 0.7, a.z); BL.lump = 1 - e; }, () => { BL.lump = 0; ku.y = BY; bounce(0); }); S.anim(0.75, (k) => { BL.throwK = k; }, () => { BL.throwK = 0; }); S.anim(0.75, (k) => { BL.mess = smooth(k); }); S.shot({ x: -2.95, y: 2.2, z: -2, w: 7.2, h: 3.95, pw: 3.9, px: -3.2, py: 2.3, yaw: -0.12, pyaw: -0.04, pitch: 0.05, sub: 0.05 }, 0.5); });
  Q(0.55, () => S.say('w01_kinan_19'));
  const H = [0.62, 0.8, 0.95, 0.85, 0.7], bounce = (i) => { BL.dent[0] = kinan.position.x; S.anim(0.22, (k) => { BL.dent[1] = Math.sin(k * PI); kinan.scale.y = 0.092 * (1 - 0.14 * Math.sin(k * PI)); }); SND.boing(); for (const q of S.swing) if (!q.planet && q.x < 0) q.v.y += rnd(0.5, 1.3); if (i === 1 || i === 3) S.toss(S.paper, V3(kinan.position.x, 2.7, -1.6), ['#e8364b', '#f6c445', '#5bc0eb', '#44c55a', '#ff8ad0'], 16, { pow: 1.1, g: 0.45, size: 1.3, wide: 0.5 }); if (i >= H.length) return; const x0 = kinan.position.x, x1 = [-3.55, -3.0, -2.6, -2.35, -2.2][i]; S.anim(0.1, () => { }, () => { ku.kick = 0.34; S.anim(0.44, (k) => { kinan.position.set(lerp(x0, x1, k), BY + 4 * H[i] * k * (1 - k), -2.12); kinan.rotation.y = i === 2 ? TAU * smooth(k) : Math.sin(k * PI) * (i % 2 ? 0.3 : -0.3); }, () => { ku.kick = 0; kinan.rotation.y = 0; if (i + 1 < H.length) bounce(i + 1); else down(); }); }); };
  const down = () => { ku.kick = 0.3; ku.bed = false; SND.whoosh(); leap(kinan, [-0.62, 0, BX.z + 0.45], 0.55, 0.85, () => { ku.kick = 0; ku.y = 0; ku.air = 0; SND.thud(0.7); S.shake = 0.12; S.toss(S.paper, V3(-0.6, 0.05, 1.4), ['#ffe9c0', '#d8b48a'], 6, { pow: 0.4, size: 0.6 }); S.anim(0.2, (k) => { kinan.scale.y = 0.092 * (1 - 0.18 * Math.sin(k * PI)); }); turn(kinan, 0.75); }); S.shot({ x: 0.85, y: 1.42, z: 0.9, w: 5.9, h: 3.1, pw: 4.0, yaw: 0.1, pyaw: 0.04, pitch: 0.1, sub: 0.09 }, 0.85); };
  /* 2: a present. It has a card, and the card has something to say */
  t0 = 8.95; Q(0.1, () => { mark(0, kinan, 1.66); jump(kinan, 0.2); SND.gasp(); });
  Q(0.55, () => { SND.ding(); S.anim(0.34, (k) => { U.a = lerp(0.06, 1, smooth(k)); }, () => { SND.pop(); U.pop.visible = true; S.toss(S.light, V3(BX.x + 1.42, 1.1, BX.z + 0.5), ['#ffd95a', '#fff3c0', '#ff8a98'], 14, { pow: 0.7, g: 0.4, life: 0.9, size: 0.8 }); S.anim(0.5, (k) => { const e = 1 - Math.cos(k * 11) * Math.exp(-k * 4.5); U.pop.position.y = lerp(-1.0, 0.0, clamp(e, 0, 1.15)); U.pop.scale.y = 0.055 * clamp(e, 0.05, 1.2); }); }); });
  Q(0.7, () => S.shot({ x: 1.45, y: 1.02, z: 1.0, w: 4.1, h: 2.15, pw: 3.35, px: 1.35, yaw: 0.02, pyaw: 0, pitch: 0.07, sub: 0.1 }, 1.3)); Q(1.25, () => S.say('w01_shad_05'));
  Q(1.9, () => { U.shake = 0.6; SND.rattle(); jump(kinan, 0.1, 0.2); }); Q(2.3, () => { U.shake = 0; });
  Q(3.5, () => { S.anim(0.25, (k) => { U.pop.position.y = -1.0 * smooth(k); U.pop.scale.y = 0.055 * (1 - 0.9 * k); }, () => { U.pop.visible = false; S.anim(0.25, (k) => { U.a = lerp(1, 0.1, smooth(k)); }, () => SND.thump(0.5)); }); });
  /* 3: do not open. Do NOT open */
  t0 = 12.75; Q(-0.1, () => { S.shot({ x: 0.55, y: 1.2, z: 1.0, w: 4.9, h: 2.55, pw: 3.5, px: 0.42, yaw: 0.16, pyaw: 0.07, pitch: 0.08, sub: 0.1 }, 0.7); turn(kinan, 0.12); SND.hush(true); });
  Q(0.1, () => { S.say('w01_kinan_02'); ku.lean = 0; }); Q(1.15, () => { SND.rattle(); S.anim(0.7, (k) => { U.shake = Math.sin(k * PI); }); jump(kinan, 0.12, 0.2); turn(kinan, 0.7); }); Q(1.95, () => turn(kinan, -0.85, 0.2)); Q(2.35, () => turn(kinan, 0.85, 0.22));
  Q(2.75, () => { turn(kinan, 0.0, 0.2); S.anim(0.3, (k) => { kinan.scale.y = 0.092 * (1 + 0.03 * Math.sin(k * PI)); }); }); Q(3.1, () => { walk(kinan, -0.42, BX.z + 0.42, 0.45, null, { end: 0.72 }); S.shot({ x: 0.5, y: 1.42, z: 1.0, w: 3.7, h: 2.0, pw: 2.8, px: 0.4, py: 1.5, yaw: 0.2, pyaw: 0.1, pitch: 0.06, sub: 0.12 }, 2.4); });
  Q(3.5, () => { S.anim(1.3, (k) => { S.dim = lerp(1, 0.42, smooth(k)); }); SND.hum(2.3); }); Q(3.95, () => { SND.creak(); S.anim(0.4, (k) => { ku.lean = -0.13 * smooth(k); }); S.anim(1.3, (k) => { U.peek = 0.5 * smooth(k) + Math.sin(k * 40) * 0.012; U.beam = smooth(k * 1.5); }); }); for (let i = 0; i < 9; i++) Q(4.3 + i * 0.13, () => S.toss(S.light, V3(BX.x - 0.6, U.h + 0.2, BX.z + 0.3), ['#00ffd0', '#ff3df0', '#ffffff'], 2, { pow: 0.55, g: -0.12, life: 1, size: 0.7, v: V3(-0.6, 0.6, 0) })); Q(4.7, () => { ku.gasp = S.t + 1.0; S.anim(1.0, (k) => { U.shake = k * 1.4; }); SND.rattle(); }); Q(5.1, () => { SND.rattle(); S.shake = 0.12; }); Q(5.4, () => { SND.rattle(); S.shake = 0.2; });
  /* 4: BWEEE! */
  t0 = 18.45; Q(0, () => {
    U.open = true; U.free = true; U.shake = 0; U.beam = 1.3; S.ui.flash(); SND.boom(0.9); SND.crack(); SND.zip(true, 1.4); S.shake = 0.75; S.gust = 0.45; S.stir(1.4); S.anim(0.5, (k) => { S.dim = lerp(0.42, 1, k); });
    const p = V3(BX.x, U.h + 0.3, BX.z); S.toss(S.light, p, ['#00ffd0', '#ff3df0', '#ffffff', '#c9a0ff'], 60, { pow: 2.5, g: 0.35, life: 1.5, size: 1.25 }); S.toss(S.paper, p, ['#e8364b', '#f6c445', '#ff8a98', '#fff3d6', '#5bc0eb'], 90, { pow: 2.6, g: 0.5, size: 1.9, low: 1 });
    /* the lid goes up to the ceiling and comes down somewhere else */
    const lid = U.lid; S.scene.attach(lid); U.peek = 0; const q = lid.position.clone(); S.anim(0.4, (k) => { lid.position.set(lerp(q.x, BX.x + 0.9, k), lerp(q.y, R.h - 0.5, Math.sin(k * PI / 2)), lerp(q.z, BX.z - 0.5, k)); lid.rotation.set(k * 2.4, k * 2, k * 3.3); }, () => { SND.thud(0.7); const c = lid.position.clone(); S.anim(0.95, (k) => { lid.position.set(lerp(c.x, 2.75, k), lerp(c.y, 0.03, k * k), lerp(c.z, 2.25, k)); lid.rotation.set(2.4 + k * (TAU - 2.4), 2 + k * 2.5, 3.3 + k * (TAU - 3.3)); }, () => { SND.thud(0.8); S.anim(0.3, (k) => { lid.position.y = 0.03 + Math.sin(k * PI) * 0.22; lid.rotation.z = Math.sin(k * PI) * 0.2; }); }); });
    S.anim(0.5, (k) => { const e = Math.exp(-k * 5) * Math.cos(k * 18); U.g.scale.set(1 + 0.22 * e, 1 - 0.28 * e, 1 + 0.22 * e); });
    S.anim(1.9, (k) => { U.beam = 1.3 * (1 - k * k); });
    /* out he comes */
    gl.visible = true; gu.size = 0.3; gu.trail = 1; gu.wild = 3; gl.position.copy(p); path([[BX.x, 1.1, BX.z], [BX.x + 0.1, 3.1, BX.z + 0.1], [BX.x - 0.05, 3.5, BX.z + 0.2], [BX.x - 0.02, 2.75, BX.z + 0.35]], 0.85, null, (k) => 1 - (1 - k) ** 2.2); S.anim(0.4, (k) => { gu.size = lerp(0.3, 1.08, smooth(k)); }); S.anim(1.15, (k) => { gu.spin = TAU * 2 * (1 - (1 - k) ** 2); }, () => { gu.spin = 0; }); S.anim(1.6, (k) => { gu.trail = 1 - smooth(k * 1.2); });
    /* and Kinan sits down */
    ku.lean = 0; ku.gasp = S.t + 1.5; turn(kinan, 0.5, 0.1); leap(kinan, [-1.62, -0.24, BX.z + 0.62], 0.5, 0.62, () => { SND.thud(0.9); ku.floor = 0; S.anim(0.25, (k) => { kinan.scale.y = 0.092 * (1 - 0.12 * Math.sin(k * PI)); }); }); S.anim(0.4, (k) => { ku.sit = smooth(k); kinan.rotation.z = 0.35 * Math.sin(k * PI); });
    S.shot({ x: 0.1, y: 2.1, z: 0.6, w: 8, h: 4.3, pw: 4.5, px: 0.2, py: 2.35, yaw: 0.05, pitch: 0.04, sub: 0.04 }, 0.28); });
  Q(0.35, () => mark(0, kinan, 1.7)); Q(0.9, () => { gu.wild = 0.6; S.shot({ x: 0.35, y: 2.5, z: 0.9, w: 5.2, h: 2.75, pw: 3.5, px: 0.3, py: 2.35, yaw: -0.04, pitch: 0.0, sub: 0.06 }, 0.75); }); Q(1.0, () => S.say('w01_glitchy_01'));
  S.tick((dt, t) => { if (gu.hover) { const h = gu.hover; gl.position.set(h.x + Math.sin(t * 2.3) * 0.09, h.y + Math.sin(t * 4.1) * 0.1, h.z); } });
  Q(0.86, () => { gu.hover = gl.position.clone(); }); Q(1.15, () => { gu.look = [-0.9, -0.6]; }); Q(1.75, () => { gu.look = [1, 0.1]; }); Q(2.25, () => { gu.look = [0, 0.1]; S.anim(0.5, (k) => { gu.hover && (gu.hover.y += Math.sin(k * TAU) * 0.012); gu.spin = TAU * smooth(k); }, () => { gu.spin = 0; }); SND.boing(); }); Q(3.0, () => { gu.look = [-0.8, -0.5]; });
  Q(2.0, () => { S.anim(0.35, (k) => { ku.sit = 1 - smooth(k); kinan.position.y = lerp(-0.24, 0, smooth(k)) + Math.sin(k * PI) * 0.12; }, () => { ku.air = 0; ku.y = 0; }); turn(kinan, 0.7, 0.3); }); Q(2.7, () => jump(kinan, 0.25));
  /* 5: round and round */
  t0 = 21.75; Q(0, () => {
    gu.hover = null; gu.zip = true; gu.trail = 1; gu.wild = 1.4; SND.mv = 0.42; SND.lv = 2; SND.music('king', 176); SND.zip(true, 1.2); const p = gl.position;
    path([[p.x, p.y, p.z], [2.1, 3.25, 0.7], [4.4, 2.7, -0.7], [5.9, 1.75, -1.35], [5.0, 0.95, 0.5], [3.5, 0.85, 1.5], [1.7, 1.75, 2.5], [0.25, 2.6, -0.4], [0.1, 2.35, -1.75], [-1.3, 2.9, -1.55], [-3.6, 3.15, -1.5], [-5.2, 2.3, -0.4], [-4.7, 0.9, 1.4], [-3.0, 0.8, 1.9], [-1.4, 0.85, 1.2], [0.4, 1.7, 0.7], [1.6, 3.0, -0.4], [0.2, 3.65, -1.3], [-2.2, 3.35, -1.7], [-4.6, 2.75, -1.6], [-6.05, 2.5, -2.45]], 5.35, null, (k) => k + 0.035 * Math.sin(k * TAU * 2)); });
  Q(0.05, () => { S.shot({ x: 1.3, y: 2.1, z: 0, w: 8.4, h: 4.5, pw: 4.6, py: 2.15, yaw: 0.1, pyaw: 0.05, pitch: 0.06, sub: 0.03 }, 0.45); at(0.46, () => { S.chase = [gl, -2.6, 3.2, 1.9, 2.4, 3.2]; }); }); Q(0.35, () => S.say('w01_kinan_03')); S.tick((dt, t) => { if (gu.zip && gl.visible) { gu.look = [clamp(gu.vel.x * 0.15, -1, 1), clamp(gu.vel.y * 0.15, -1, 1)]; S.gust = Math.max(S.gust, 0.12 + 0.1 * Math.sin(t * 5)); } });
  for (const [s, u] of [[0.7, 0], [1.35, 1], [2.05, 0], [2.75, 1], [3.5, 0], [4.15, 1], [4.8, 0]]) Q(s, () => SND.zip(!u, 0.8)); Q(1.0, () => SND.flutter(1.2)); Q(1.95, () => { S.shake = 0.12; });
  Q(0.25, () => { jump(kinan, 0.4); }); Q(0.68, () => walk(kinan, 2.5, 1.95, 1.0, () => { jump(kinan, 0.75, 0.5); SND.boing(); })); Q(2.25, () => { turn(kinan, PI * 0.72, 0.15); jump(kinan, 0.35); }); Q(2.65, () => walk(kinan, -1.95, 1.75, 1.05, () => { ku.air = 0; jump(kinan, 0.8, 0.5); SND.boing(); })); Q(4.3, () => { walk(kinan, -3.95, -0.72, 0.95, null, { end: -2.3 }); });
  /* 6: and who is that at the door */
  t0 = 26.6; Q(0, () => { mom.visible = true; SND.creak(); S.anim(0.26, (k) => { S.doorA = smooth(k); }, () => { SND.thud(1.1); S.shake = 0.3; }); walk(mom, -6.62, R.z0 + 0.42, 0.4, () => { mark(1, mom, 1.95); }, { end: 0.12 }); S.shot({ x: -6.05, y: 1.72, z: -2.6, w: 5.7, h: 3.0, pw: 3.5, px: -6.35, py: 1.8, yaw: -0.16, pyaw: -0.12, pitch: 0.06, sub: 0.07 }, 0.42); });
  Q(0.5, () => { S.say('w01_mom_12'); SND.hush(false); jump(mom, 0.16, 0.24); kinan.rotation.y = -2.3; }); Q(1.0, () => { jump(mom, 0.3, 0.3); S.shake = 0.28; turn(kinan, -0.4, 0.2); });
  /* round her head he goes */
  Q(0.5, () => { const c = [-6.62, 2.15, R.z0 + 0.55], a0 = gl.position.clone(), A = Math.atan2(a0.z - c[2], a0.x - c[0]); S.anim(1.75, (k) => { const a = A + k * TAU * 2.2, e = smooth(k * 5), r = 0.86; gl.position.set(lerp(a0.x, c[0] + Math.cos(a) * r, e), lerp(a0.y, c[1] + Math.sin(a * 1.5) * 0.12, e), lerp(a0.z, c[2] + 0.42 + Math.sin(a) * 0.42, e)); }, dash); SND.zip(true, 0.7); at(0.85, () => SND.zip(false, 0.7)); }); for (let i = 0; i < 5; i++) Q(0.75 + i * 0.32, () => turn(mom, i % 2 ? 0.55 : -0.45, 0.2));
  /* 7: out */
  const dash = () => { const p = gl.position; SND.zip(true, 1.5); SND.whoosh(); path([[p.x, p.y, p.z], [-4.6, 2.9, -1.2], [-1.4, 2.75, 0.5], [1.6, 2.3, 0.35], [3.4, 2.4, -1.3], [4.12, 2.5, R.z0 + 0.42]], 0.98, () => { gu.hover = gl.position.clone(); gu.trail = 0.4; S.anim(0.6, (k) => { gu.trail = 0.4 * (1 - k); }); }, (k) => k * k * (1.9 - 0.9 * k));
    S.shot({ x: 2.7, y: 2.15, z: -1.7, w: 6.9, h: 3.6, pw: 3.75, px: 3.45, py: 2.25, yaw: -0.1, pyaw: -0.03, pitch: 0.05, sub: 0.05 }, 0.9, (k) => smooth(k * 1.05)); turn(mom, 0.9, 0.3); at(0.25, () => { walk(kinan, 2.75, -1.75, 1.35, () => { kinan.rotation.y = 2.5; leap(kinan, [2.78, 0.6, R.z0 + 0.72], 0.35, 0.35, () => { ku.y = 0.6; ku.floor = 0.6; ku.air = 0; SND.thud(0.5); turn(kinan, 2.75, 0.2); }); }); });
    at(0.92, () => { gu.zip = false; SND.creak(); SND.crack(); SND.wind(2.8, 1.1); S.anim(0.3, (k) => { S.paneA = 1 - (1 - k) ** 2; }, () => { SND.thud(0.7); S.anim(0.5, (k) => { S.paneA = 1 - 0.09 * Math.sin(k * PI); }); }); S.gust = 1.15; S.wind = 0.8; S.shake = 0.35; S.stir(1.0); S.toss(S.light, V3(3.7, 2.5, R.z0), ['#00ffd0', '#ff3df0', '#ffffff'], 26, { pow: 1.4, g: 0.3, life: 1.1, size: 1 }); for (const s of S.sheets.q) if (s.p.y > 0.3 && s.p.x > -1) S.sheets.fly(s, V3(-2, 0, 5), 0.8); });
    /* October comes in by the window */
    for (let i = 0; i < 14; i++) at(0.95 + i * 0.13, () => S.toss(S.paper, V3(rnd(2.6, 4.8), rnd(1.9, 3.5), R.z0 - 0.4), ['#f6b83a', '#ffd04a', '#e8843a', '#f0a030'], 2, { pow: 0.5, g: 0.1, size: 2.1, low: -0.6, v: V3(-1.2, 0.2, 3.4) })); };
  t0 = 29.9; Q(0.25, () => { gu.look = [-0.9, -0.5]; gu.wave = true; S.say('w01_glitchy_02'); S.shot({ x: 3.2, y: 2.05, z: -2.4, w: 5.3, h: 2.85, pw: 3.25, px: 3.55, py: 2.15, yaw: -0.03, pyaw: -0.02, pitch: 0.04, sub: 0.07 }, 1.3); }); Q(1.2, () => { S.anim(0.4, (k) => { gu.spin = TAU * smooth(k); }, () => { gu.spin = 0; }); }); Q(1.35, () => { ku.air = 0; jump(kinan, 0.3); });
  Q(2.05, () => { gu.hover = null; gu.wave = false; gu.trail = 1.2; gu.wild = 1; SND.zip(true, 1.5); SND.whistle(true, 0.1); SND.whoosh(); const p = gl.position; path([[p.x, p.y, p.z], [3.95, 2.75, -5.2], [6.2, 4.2, -11], [2.6, 5.0, -19], [7.5, 4.2, -30], [3.5, 7.2, -46], [13, 8.6, -72], [17, 11.5, -104]], 2.9, () => { gl.visible = false; const s = S.glow('#c8fff2', 1, 17, 11.5, -104, 0); SND.sparkle(); S.anim(0.6, (k) => { s.scale.setScalar(16 * Math.sin(k * PI)); s.material.opacity = Math.sin(k * PI); }); }, (k) => Math.pow(k, 1.25)); S.toss(S.light, p, ['#00ffd0', '#ff3df0'], 20, { pow: 1, g: 0.2, life: 1 }); S.tick(() => { if (gl.visible) gu.size = 1.08 + clamp((-gl.position.z - 10) / 40, 0, 0.9); }); });
  Q(2.3, () => { S.shot({ x: 4.35, y: 3.05, z: -26, w: 8.6, h: 4.7, pw: 4.2, px: 4.15, py: 3.2, yaw: 0, pyaw: 0, pitch: 0.0, sub: 0 }, 2.9, (k) => { const e = smooth(k); return e * e * 0.55 + e * 0.45; }); SND.wind(2.4, 0.7); SND.hush(true); ku.gasp = S.t + 1; });
  Q(4.75, () => S.ui.dark(1)); Q(5.4, over); S.length = t0 + 5.4;
}

/* The curtain, the words and the skip button, and one promise: `over` is called exactly once, whatever happens. */
const CSS = `.ko{position:absolute;inset:0;overflow:hidden;background:#05060f;color:#fff;font-family:'Pixelify Sans',var(--display,monospace),monospace;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.ko.ko-top{position:fixed;z-index:9000}.cut .ko canvas.ko-gl,.ko canvas.ko-gl{position:absolute;inset:0;width:100%;height:100%;display:block;aspect-ratio:auto;image-rendering:auto}
.ko-say{position:absolute;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(680px,calc(100% - 24px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));box-sizing:border-box;margin:0;background:rgba(11,13,32,.92);border:3px solid var(--edge,#f4f1e8);border-radius:8px;padding:8px 14px;font-size:clamp(16px,2.6vmin + 6px,24px);line-height:1.28;text-align:center;pointer-events:none}
.ko-say b{color:var(--gold,#f6c445);font-weight:700;margin-right:.35em}
.ko-title{position:absolute;left:0;right:0;bottom:-1px;background:linear-gradient(rgba(11,8,30,0),rgba(11,8,30,.78) 62%);text-align:center;font-weight:700;font-size:clamp(28px,8.4vmin,66px);line-height:1.1;padding:1.1em 16px calc(5.5vmin + env(safe-area-inset-bottom,0px));text-shadow:0 3px 0 #5a1a4a,0 0 18px rgba(0,0,0,.7);pointer-events:none;color:#ffd95a;animation:ko-in .5s ease-out both;transition:opacity .4s}.ko-title.off{opacity:0}
.ko-skip{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));min-width:64px;min-height:44px;padding:0 16px;font:600 18px 'Pixelify Sans',var(--display,monospace),monospace;color:#fff;background:rgba(11,13,32,.82);border:2px solid var(--edge,#f4f1e8);border-radius:8px;cursor:pointer;touch-action:manipulation;z-index:2}.ko-skip:focus-visible{outline:3px solid #ffd95a;outline-offset:2px}
.ko-dark{position:absolute;inset:0;background:#05060f;opacity:1;transition:opacity .7s linear;pointer-events:none;z-index:1}.ko-flash{position:absolute;inset:0;background:radial-gradient(circle at 52% 62%,#ffffff,#9ffff0 45%,#c89aff);opacity:0;pointer-events:none}
.ko-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,rgba(10,4,34,0) 58%,rgba(10,4,34,.34) 100%)}
.ko [hidden]{display:none!important}
@keyframes ko-in{from{opacity:0;transform:translateY(14px)}}
@media (prefers-reduced-motion:reduce){.ko-title{animation:none}}`;

function play(o, over, box) {
  const D = document, mk = (t, c, p = box) => { const e = D.createElement(t); if (c) e.className = c; p.appendChild(e); return e; }, own = o.skip !== false, born = performance.now();
  let RR = null, S = null, raf = 0, last = 0, ended = false, sayT = 0, titT = 0, flT = -9, weak = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 3, dpr = Math.min(window.devicePixelRatio || 1, weak ? 1.25 : 2), pace = { t: 0, n: 0, bad: 0 }, W = 0, H = 0;
  const gl = mk('canvas', 'ko-gl'), vig = mk('div', 'ko-vig'), flash = mk('div', 'ko-flash'), title = mk('div', 'ko-title'), say = mk('p', 'ko-say'), dark = mk('div', 'ko-dark'), skip = own ? mk('button', 'ko-skip') : null; if (skip) { skip.type = 'button'; skip.textContent = o.skipLabel || 'SKIP ▶▶'; } say.setAttribute('aria-live', 'polite'); vig.setAttribute('aria-hidden', 'true'); say.hidden = title.hidden = true;
  const ui = {
    say(id, who, text, secs) { if (o.onLine) try { o.onLine(id); } catch (e) { /* theirs */ } if (o.subs === false) return; say.textContent = ''; const b = D.createElement('b'); b.textContent = who + ':'; say.append(b, text); say.hidden = false; sayT = S.t + secs; },
    title(t, secs) { title.className = 'ko-title'; title.textContent = t; title.hidden = false; titT = S.t + secs; },
    flash() { flT = S.t; },
    dark(v) { dark.style.opacity = v; }
  };
  const size = () => { const w = box.clientWidth || window.innerWidth, h = box.clientHeight || window.innerHeight; if (!w || !h) return; W = w; H = h; if (RR) { RR.setPixelRatio(dpr); RR.setSize(w, h, false); } if (S) S.fit(w, h); };
  const lost = (e) => { e.preventDefault(); finish('failed'); }, vis = () => { if (D.hidden) SND.hush1(); last = 0; }, key = (e) => { if (e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat && performance.now() - born > 450) finish('skipped'); };
  function finish(how) {
    if (ended) return; ended = true; cancelAnimationFrame(raf); clearTimeout(late); window.removeEventListener('resize', size); window.removeEventListener('orientationchange', size); D.removeEventListener('visibilitychange', vis); window.removeEventListener('keydown', key, true); gl.removeEventListener('webglcontextlost', lost); try { ro && ro.disconnect(); } catch (e) { /* fine */ }
    try { SND.end(); } catch (e) { /* silent already */ } try { if (S) S.dispose(); } catch (e) { /* the page is going anyway */ } try { if (RR) { RR.dispose(); RR.forceContextLoss(); } } catch (e) { /* fine */ } S = RR = null; box.remove(); over(how);
  }
  const fail = (e) => { if (window.console && !ended) console.warn('KvmOpening: ' + (e && e.stack || e)); finish('failed'); };
  let ro = null; try { ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(box); } catch (e) { ro = null; }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', size); D.addEventListener('visibilitychange', vis); gl.addEventListener('webglcontextlost', lost);
  /* on its own: a tap anywhere, any key or the button is enough, as in the game's other scenes. The tap that started it never skips it */
  if (own) { window.addEventListener('keydown', key, true); skip.addEventListener('click', (e) => { e.stopPropagation(); finish('skipped'); }); for (const n of ['pointerdown', 'pointerup', 'pointermove', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) box.addEventListener(n, (e) => { e.stopPropagation(); if ((n === 'touchmove' || n === 'contextmenu') && e.cancelable) e.preventDefault(); if (n === 'click' && e.target !== skip && performance.now() - born > 450) finish('skipped'); }, { passive: false }); }
  /* a phone that can't keep up gets less to draw, a step at a time: a smaller picture first, then the shadows drawn less often, then no dust */
  let step = 0; const lighter = () => { if (!S || step > 5) return false; step++; if (dpr > 1.3) { dpr = Math.max(1, dpr - 0.5); size(); return true; } if (step < 3) step = 3; if (step === 3) S.light1 = 3; else if (step === 4) { S.light1 = 10; S.dust.visible = false; dpr = Math.min(dpr, 0.8); size(); } else { dpr = 0.62; size(); } return true; };
  const show = () => { if (S.light1) { RR.shadowMap.autoUpdate = false; if (fr++ % S.light1 === 0) RR.shadowMap.needsUpdate = true; } S.draw(); }, words = () => { const f = calm ? 0 : 0.8 * Math.max(0, 1 - (S.t - flT) / 0.42) ** 1.6; if (f !== flO) { flO = f; flash.style.opacity = f; } if (!say.hidden && S.t > sayT) say.hidden = true; if (!title.hidden && S.t > titT) title.classList.add('off'); };
  let fr = 0, flO = 0; const loop = (t) => {
    if (ended) return; raf = requestAnimationFrame(loop); const dt = last ? (t - last) / 1000 : 0.016; last = t; if (D.hidden) return;
    try { for (let left = Math.min(dt, 0.4); left > 0.0005; left -= 0.05) { S.step(Math.min(left, 0.05)); if (ended) return; } /* a slow phone keeps up with the voices */ words(); show(); } catch (e) { return fail(e); }
    if (dt < 1.2) { pace.t += dt; pace.n++; if (pace.t >= 1.5) { const f = pace.n / pace.t; pace.t = pace.n = 0; if (f < 26) { if (++pace.bad > (f < 16 ? 0 : 1)) { pace.bad = 0; if (!lighter() && f < 6 && !o.anyway) fail('too slow'); } } else pace.bad = 0; } }
  };
  (async () => {
    Object.assign(SND.vol, { voice: 1, music: 1, sfx: 1 }, o.vol || {}); size(); SND.wake(o.audio, o.sound !== false);
    RR = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' }); RR.shadowMap.enabled = true; RR.shadowMap.type = T.PCFSoftShadowMap; RR.toneMapping = T.ACESFilmicToneMapping; RR.toneMappingExposure = 1.12; size();
    const nap = (ms) => new Promise((r) => setTimeout(r, ms)), clips = Object.keys(LINES).map((k) => SND.load(k, (o.clip && o.clip(LINES[k][0], LINES[k][1], k)) || (o.audioBase || 'audio/lines/w01/') + k + '.mp3').catch(() => { /* this one gets mumbled */ })); await nap(30); if (ended) return;
    try { await Promise.race([D.fonts.load("700 24px 'Pixelify Sans'"), nap(800)]); } catch (e) { /* another font then */ } if (ended) return;
    S = new Scene(RR, W, H, ui); if (weak) S.sun.shadow.mapSize.set(1024, 512); theOpening(S, () => finish('done')); await nap(0); if (ended) return;
    /* everything is drawn once behind the curtain, so the phone has nothing left to prepare in the middle of the scene */
    S.step(0.001); const hid = [], fc = []; S.scene.traverse((q) => { if (q.isLight) return; if (!q.visible) { q.visible = true; hid.push(q); } if (q.frustumCulled) { q.frustumCulled = false; fc.push(q); } }); if (RR.compileAsync && RR.extensions.has('KHR_parallel_shader_compile')) await Promise.race([RR.compileAsync(S.scene, S.cam), nap(3000)]); if (ended) return; S.draw(); hid.forEach((q) => { q.visible = false; }); fc.forEach((q) => { q.frustumCulled = true; });
    /* still behind the curtain: how long does one picture take here? Too long at its smallest: the old bedroom it is */
    if (!o.anyway) { const g = RR.getContext(), px = new Uint8Array(4), one = () => { const a = performance.now(); show(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); return performance.now() - a; }; one(); for (let i = 0; i < 8; i++) { const ms = Math.min(one(), one()); if (ms < 45) break; if (!lighter()) { if (ms > 170) throw new Error('too slow (' + Math.round(ms) + ' ms a picture)'); break; } await nap(0); if (ended) return; } }
    if (o.from) while (S.t < o.from) S.step(1 / 30);
    await Promise.race([Promise.all(clips), nap(3500)]); if (ended) return; clearTimeout(late); size(); dark.style.opacity = 0; if (o.onStart) try { o.onStart(); } catch (e) { /* theirs */ } if (ended) return; raf = requestAnimationFrame(loop);
  })().catch(fail);
  /* a phone that has not got it going after 15 seconds goes back to the game */
  const late = setTimeout(() => { if (!raf) fail('too slow to start'); }, 15000);
  box.__ko = { get stage() { return S; }, ui, lighter }; return { stop: () => finish('skipped') };
}

return { play, CSS };
}
function playIt(o) {
  o = o || {}; if (running) running.stop(); let told = false, inner = null, stopped = false; const box = document.createElement('div'), host = o.host || document.body, me = { stop: () => { if (inner) inner.stop(); else { stopped = true; end('skipped'); } } }, st = document.createElement('style'), back = document.activeElement;
  const end = (how) => { if (told) return; told = true; clearTimeout(slow); st.remove(); box.remove(); if (running === me) running = null; try { if (back && back.focus && back.isConnected) back.focus({ preventScroll: true }); } catch (e) { /* fine */ } if (o.onDone) o.onDone(how); };
  /* the 3D code has 10 seconds to arrive */
  const slow = setTimeout(() => { if (!inner) { stopped = true; end('failed'); } }, 10000); running = me; box.className = 'ko' + (host === document.body ? ' ko-top' : ''); box.style.cssText = 'background:#05060f;inset:0;position:' + (host === document.body ? 'fixed' : 'absolute'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', "Kinan's bedroom on his birthday"); host.insertBefore(box, o.before && o.before.parentNode === host ? o.before : null);
  load(o.three).then((T) => { if (stopped || told) return; const m = make(T); st.textContent = m.CSS; document.head.appendChild(st); inner = m.play(o, end, box); }).catch((e) => { stopped = true; if (window.console) console.warn('KvmOpening: ' + (e && e.message || e)); end('failed'); });
  return me;
}
window.KvmOpening = { play: playIt, prepare: (o) => load(o && o.three).then(() => true, () => false), get playing() { return !!running; } };
})();
