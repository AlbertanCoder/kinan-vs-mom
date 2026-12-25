/* ============================================================================
   THE CHRISTMAS ENDING (after World 4, "Midnight"): a 76 second scene, the twin of xmas-opening.js, in the look of Kinan's present: flat pixel people in a room with depth.

     XmasEnding.play({
       host,                    // the element to cover (default: the whole window)
       three: 'path/three.min.js' or the path of three.module.js, or an already loaded THREE (r159/r160)
       clip: (who, text) => url // where a line's recording is; default: audioBase + '<hash>.mp3'
       audioBase: 'audio/talk/',
       audio: AudioSys.ctx,     // the game's own AudioContext, so an iPhone that already plays sound plays this too (optional)
       sound: true,             // false: silent, words only
       hint: true,              // false: without the last 14 seconds, the hint at a New Year's Eve special; 'only': nothing but those
       onStart: () => {},       // the picture is up
       onDone: (how) => {}      // ALWAYS called, exactly once: 'done', 'skipped' or 'failed' (no 3D, no file, too slow: carry on with the old scene)
     })                         // gives back { stop() }
     XmasEnding.prepare({ three })   // optional: fetch the 3D code early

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
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

const std = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: 0.8 }, o));
const box = (w, h, d, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m.isMaterial ? m : std({ color: m })); b.castShadow = b.receiveShadow = true; return b; };
const pix = (w, h, draw, rx = 1, ry = rx) => { const t = tex(w, h, draw, { pixel: true }); t.repeat.set(rx, ry); return t; };
const px1 = (g, c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const hop = (S, m, h = 0.5, d = 0.4) => { const y = m.userData.y || 0; S.anim(d, (k) => { m.position.y = y + Math.sin(k * PI) * h; }); };

/* The family, the pets and Glitchy: the same pixels as in Kinan vs Mom, built here as little 3D figures. */
const PAL = { g: '#4a4f57', w: '#f4f1e8', h: '#4a2c1a', s: '#d9a27a', k: '#1b1220', r: '#c2414f', c: '#ece4d2', m: '#7d1f33', y: '#f6c445', j: '#3f63a8', H: '#2b2126', t: '#b88a3e', d: '#3b2618', p: '#9b2d6b', J: '#2b2f45', b: '#2a5bd7', o: '#ff8a3d', R: '#e8364b', P: '#f39ac0', u: '#7a3f26', E: '#44c55a', G: '#2f6b3a', T: '#c4ad84', V: '#8a8a98', q: '#6b6f7a', Q: '#c9c9cf', F: '#4f7a5a', a: '#9a9aa6', A: '#5e5e6a', n: '#a8692e', L: '#6b3f18', W: '#f0e2c8', Y: '#f3e6a6', S: '#c98d63', l: '#c6f03a', v: '#5b46a8', K: '#b97f57', x: '#43328a', X: '#7a5847', z: '#1f2236', f: '#ecbd98', e: '#2f9a95', i: '#b49ad8' };
const LEG = (c) => ['....jjj..jjj....', '....jjj..jjj....', '...kkkk..kkkk...'].map((r) => r.replace(/j/g, c));
const SPR = {
  kinan: { rows: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhsssssshhk..', '..khsddssddshk..', '.kSssskssksssSk.', '.kSssssssssssSk.', '.hksssussusssk..', '.dhksssuusssk...', '.hkrrrrrrrrrrk..', 'dkrrrrryyrrrrrk.', 'hkrrrrrwwrrrrrk.', 'Rsrrrrrwwrrrrrsk', 'ksrrrrmmmrrrrrsk', '..kjjjjjjjjjjk..', '..kjjjj..jjjjk..', '....jjj..jjj....', '...JRJJ..JJRJ...', '...wwww..wwww...'] },
  mom: { rows: ['......kkkk......', '.....kHHHHk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHk..', '..kHSkSSSSkSHk..', '..kHSSSSSSSSHk..', '..kHSSmwwmSSHk..', '...kHSSSSSSHk...', '..kvvSSSSSSvvk..', '.kvvvvwSSwvvvvk.', '.kvvvvvwwvvvvvk.', 'kSvvvvvvvvvvvvSk', 'kSvvvvvvvvvvvvSk', '..kJJJJJJJJJJk..', '..kJJJ....JJJk..'].concat(LEG('J')) },
  robin: { rows: ['....kkkkkkk.....', '...kqqqqqqqk....', '..kqqqqqqqqqk...', '..kAAAAAAAAAAAk.', '..kaffffffffak..', '..kafkffffkfak..', '..kffffffffffk..', '..kffddddddffk..', '...kffmmmmffk...', '.kJJJJJJJJJJJJk.', 'kJJQJJJJJJJJQJJk', 'kJJQJJJJJJJJQJJk', 'kfQQQQQQQQQQQQfk', 'kfJJJJJJJJJJJJfk', '..kJJJJ..JJJJk..'].concat(LEG('J')) },
  shad: { rows: ['QQQ..kkkkkk.....', 'an.kkbbbbbbkk...', '.nkbbbbbbbbbbk..', '.nbbbbbbbbbbbbk.', '.nkhHHHsHHHshk..', '.nkhssssssssk...', 'kQkhsLLLLsshk...', 'kQ.kswwwwssk....', 'kgkgoloooologk..', '.kggoloooologgk.', '.kgggloooolgQgk.', '.kgggllllllQQQk.', '..kLLLyLLLykLk..', '..knnnnnnnnnnk..', '..knnnn..nnnnk..'].concat(LEG('n')) },
  annie: { rows: ['...kkkkkkkkk....', '..kHHHHHHHHHHk..', '.kHHHHHHHHHHHHk.', '.kHHKKKKKKKHHHk.', 'kHHKkKKKkKKHHHk.', 'kHHKKKKKKKKHHHHk', 'kHHKKmwwmKKHHHHk', 'kHHHKKKKKKHHHHk.', 'kHHknnHHnnkHHHk.', '.kHknnnHnnnkHk..', '.kKnnnnLnnnnKk..', '..knLLLLLLLnk...', '..knnnnLnnnnk...', '..knnnnLnnnnk...', '..kHHHH..HHHHk..'].concat(LEG('k')) },
/* the tallest, and as broad as everybody else */
  chenoa: { rows: ['.....kkkkkk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHyk.', '..kHHSSSSSSHHkHk', '..kHSkSSSSkSHkHk', '..kHSSSSSSSSHkHk', '..kHSSmwwmSSHkk.', '...kHSSSSSSHk...', '..kHHHSSSSHHHk..', '.kHHHHrrrrHHHHk.', 'kHHHHwrrrrrHHHHk', 'kHHkrrrrrrrrkHHk', 'kSSkrrrmrrrrkSSk', 'kSSkrrrmwrrrkSSk', '..krrrrrrrrrrk..', '..kJJJJ..JJJJk..', '..kJJJJ..JJJJk..', '..kJJJJ..JJJJk..', '.VVVVVV..VVVVVV.'] },
  vader: { rows: ['..k......k..', '.kak....kak.', '.kaPk..kPak.', '.kaaaaaaaaa.', '.kaykaakyak.', '.kaaaPPaaaak', '.kaaaaaaaAAk', '.ka.kaa.kAAk', '..k.k..k.k..'], map: { a: '#2c2c36', A: '#1e1e26', y: '#f2e84a', P: '#7a5a6a' } },
  dog: { rows: ['..........LL..', '.........LLWk.', 'L........LkLWk', '.k......kWLWWk', '..kWWWWWWWWWPk', '..kWWWLLWWWWWk', '..kWWWLWWWWWWk', '..kWWWWWWWWWWk', '..kW.W....W.Wk', '..kk.k....k.kk'], map: { W: '#f7f3ec', L: '#2e2420', P: '#e9737d' } },
};
const BACK = {};
/* the rows seen from behind, in the front's own columns. Never a hole and never an extra pixel, so the outline stays the same */
function backRows(name) { const s = SPR[name]; if (s.back) return s.back; const b = BACK[name] || {}; return (s.back = s.rows.map((r, y) => { const q = b[y]; return q ? [...r].map((c, x) => (c === '.' ? '.' : q[x] && q[x] !== '.' ? q[x] : c)).join('') : r; })); }
/* a flat picture of a character, for speech bubbles */
function face2d(name) { const s = SPR[name]; return canvas(s.rows[0].length, s.rows.length, (g) => s.rows.forEach((r, y) => [...r].forEach((c, x) => { const k = (s.map && s.map[c]) || PAL[c]; if (c !== '.' && k) { g.fillStyle = k; g.fillRect(x, y, 1, 1); } }))); }
/* a character as a solid little figure: only the outside faces of its pixels are built */
const GEO = {};
function figure(name, px = 0.055, hat = false, deep = 4) {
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
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true })); m.scale.setScalar(px); m.castShadow = true; m.userData.px = px; m.userData.name = name; if (hat) m.userData.hat = wear(m, name, SPR[name].rows.length, SPR[name].rows[0].length); return m;
}

/* the same characters with legs that run, a mouth that talks and eyes that blink */
const FACE = { mom: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63' }, robin: { e: [[5, 5], [10, 5]], m: [6, 9, 8], s: '#ecbd98' }, shad: { e: [], m: [5, 8, 7], s: '#d9a27a' }, annie: { e: [[4, 4], [8, 4]], m: [5, 8, 6], s: '#b97f57' }, chenoa: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63', legs: 4 }, kinan: { e: [[6, 4], [9, 4]], m: [7, 8, 7], s: '#d9a27a' } };
const NAMES = { mom: 'MOM', robin: 'DAD', shad: 'SHAD', annie: 'ANNIE', chenoa: 'CHENOA', kinan: 'KINAN' };
function puppet(S, name, x, z, px = 0.08, hat = true) {
  const sp = SPR[name], F = FACE[name], nl = F.legs || 3, all = sp.rows, rear = backRows(name), up = all.slice(0, -nl), low = all.slice(-nl), g = new T.Group(), part = (id, rows, h, back) => { if (!SPR[id]) SPR[id] = { rows, map: sp.map, back }; const m = figure(id, 1, h); m.userData = {}; return m; };
  const body = part(name + '_b', up, false, rear.slice(0, -nl)); body.position.y = nl; const b = new T.Group(); b.add(body); g.add(b); const cap = hat ? wear(b, name, all.length, all[0].length) : null; b.cap = cap; let sw = 0, sv = 0, oy = 0, ox = 0;
  const legs = [0, 1].map((k) => { const m = part(name + '_l' + k, low.map((r) => [...r].map((c, i) => ((i < 8) === (k === 0) ? c : '.')).join('')), false, rear.slice(-nl).map((r) => [...r].map((c, i) => ((i < 8) === (k === 0) ? c : '.')).join(''))), h = new T.Group(); m.position.y = -nl; h.position.y = nl; h.add(m); g.add(h); return h; });
  const y0 = (r) => nl + up.length - 1 - r, bx = (w, h, c) => new T.Mesh(new T.BoxGeometry(w, h, 0.3), new T.MeshLambertMaterial({ color: c })), lids = F.e.map(([ex, ey]) => { const m = bx(1.02, 1.02, F.s); m.position.set(ex - 7.5, y0(ey) + 0.5, 2); m.visible = false; b.add(m); return m; });
  const mo = bx(F.m[1] - F.m[0] + 1, 1, '#4a1020'); mo.position.set((F.m[0] + F.m[1]) / 2 - 7.5, y0(F.m[2]) + 0.2, 2); mo.visible = false; b.add(mo);
  g.scale.setScalar(px); g.position.set(x, 0, z); S.scene.add(g); const u = g.userData = { px, y: 0, name, walk: 0, talk: 0, legs, body: b, head: y0(F.m[2]) * px }; let bl = rnd(1, 4), ph = rnd(9);
  (S.folk = S.folk || {})[NAMES[name]] = g;
  S.tick((dt, t) => {
    bl -= dt; if (bl < 0) bl = rnd(1.6, 5); lids.forEach((l) => { l.visible = bl < 0.12; });
    const tk = u.talk > t; mo.visible = tk && Math.sin(t * 24 + ph) > -0.2; if (tk) mo.scale.y = 0.7 + 0.8 * Math.abs(Math.sin(t * 17)); b.rotation.z = tk ? Math.sin(t * 12) * 0.035 : 0;
    u.w = lerp(u.w || 0, u.walk, 1 - Math.exp(-12 * dt)); const s = Math.sin(t * (u.gait || 16)); if (cap && dt > 0) { /* the tip of the hat swings when he hops, runs or turns */ const vy = (g.position.y - oy) / dt, vx = (g.position.x - ox) / dt; oy = g.position.y; ox = g.position.x; const go = clamp(vy * 0.16, -0.5, 0.75) + clamp(-vx * 0.05, -0.25, 0.25) + s * 0.16 * u.w + Math.sin(t * 1.7 + ph) * 0.03; sv += ((go - sw) * 130 - sv * 8) * dt; sw = clamp(sw + sv * dt, -0.45, 0.9); cap.tip.rotation.z = sw; } legs[0].rotation.x = s * 0.75 * u.w; legs[1].rotation.x = -s * 0.75 * u.w; b.position.y = Math.abs(s) * 0.9 * u.w; b.scale.y = 1 + Math.sin(t * 2.2 + ph) * 0.012 + (tk ? Math.sin(t * 20) * 0.02 : 0);
  });
  return g;
}

/* Hats that are really worn. The white fur goes all the way round the head, over the hair, and the red part is wide enough to hold the head. One unit = one pixel of the figure.
   HATFIT: x: the middle of the head (columns from the left of the picture), w: how wide the head is, y: where the fur ends (rows down from the top of the head), d: how deep the figure is */
const HATFIT = { mom: { x: 8, w: 12, y: 3.7, d: 4 }, chenoa: { x: 8, w: 12, y: 3.5, d: 4 }, kinan: { x: 8, w: 12, y: 3.1, d: 4 }, robin: { x: 7.5, w: 11, y: 2.9, d: 4 }, shad: { x: 8, w: 12, y: 2.9, d: 4 }, annie: { x: 8, w: 14, y: 3, d: 4 }, grandma: { x: 8, w: 12, y: 3.2, d: 4 }, vader: { x: 6, w: 4.4, y: 2.3, d: 3 }, ginger: { x: 6, w: 4.4, y: 2.3, d: 3 }, tuxedo: { x: 6, w: 4.4, y: 2.3, d: 3 }, duchess: { x: 6, w: 4, y: 2.3, d: 3 }, dog: { x: 11.5, w: 4.8, y: 2.1, d: 3 }, hunter: { x: 11.5, w: 4.8, y: 2.1, d: 3 } };
const FUR = '#fbf8ef', FURS = '#d9d6e2', RED = '#e8364b', REDL = '#ff5a68', REDD = '#b3203a';
/* [w, h, d, x, y (its foot), z, colour] from the middle of the fur's lower edge. tip: from the point where it folds over */
function hatBoxes(w, d) {
  const k = w / 12, h = Math.max(0.62, k), W = w + 1.7 * h, D = d + 2.2 * h, B = [], n = Math.max(3, Math.round(W / 2.2)), s = W / n;
  B.push([W, 2 * h, D, 0, 0, 0, FUR], [W - 0.5 * h, 0.35 * h, D - 0.5 * h, 0, -0.3 * h, 0, FURS]);
  for (let i = 0; i < n; i++) if (i % 2) for (const z of [-1, 1]) B.push([s * 0.8, 1.3 * h, 0.4 * h, -W / 2 + s * (i + 0.5), 0.3 * h, z * D / 2, FUR]);
  B.push([w + 0.6 * h, 1.7 * h, d + 1.2 * h, 0, 2 * h, 0, RED], [w - 1.4 * h, 1.7 * h, d + 0.7 * h, 0.2 * h, 3.7 * h, 0, RED], [w - 4.0 * h, 1.6 * h, d + 0.1 * h, 0.7 * h, 5.4 * h, 0, RED], [w * 0.42, 1.4 * h, d * 0.8, 1.3 * h, 7.0 * h, 0, RED]);
  B.push([1.0 * h, 1.3 * h, 0.2 * h, -w * 0.3, 2.2 * h, d / 2 + 0.6 * h, REDL], [1.0 * h, 1.0 * h, 0.2 * h, -w * 0.2, 3.8 * h, d / 2 + 0.35 * h, REDL], [w * 0.5, 0.35 * h, 0.2 * h, 1.8 * h, 3.4 * h, d / 2 + 0.6 * h, REDD], [w * 0.36, 0.3 * h, 0.2 * h, 1.7 * h, 5.2 * h, d / 2 + 0.35 * h, REDD]);
  const X = w * 0.5 + 0.9 * h, Q = { x: 2.2 * h, y: 7.5 * h }, dx = X - Q.x, tip = [[dx * 0.95, 1.5 * h, d * 0.66, dx * 0.5, -0.5 * h, 0, RED], [1.9 * h, 3.1 * h, d * 0.6, dx, -3.2 * h, 0, REDD], [2.6 * h, 2.5 * h, 2.6 * h, dx + 0.1 * h, -5.5 * h, 0, FUR], [1.7 * h, 0.4 * h, 1.7 * h, dx + 0.1 * h, -5.85 * h, 0, FURS]];
  return { base: B, tip, at: Q };
}
/* Mom's knitted toque: big enough to go over a head, or over the top hat. o: the foot of the white fold */
const TOQUEB = [[14.6, 3.4, 8.2, 0, 0, 0, FUR], [14.2, 0.4, 7.8, 0, -0.3, 0, FURS], ...[-6, -3.6, -1.2, 1.2, 3.6, 6].flatMap((x) => [-1, 1].map((z) => [1.1, 2.6, 0.3, x, 0.4, z * 4.1, FURS])), [14.0, 2.0, 7.6, 0, 3.4, 0, RED], [12.4, 1.6, 6.8, 0, 5.4, 0, RED], [9.4, 1.4, 5.6, 0, 7, 0, RED], [5.6, 1.0, 4.2, 0, 8.4, 0, REDD], ...[-4.4, -1.4, 1.6, 4.6].map((x) => [0.8, 1.8, 0.3, x, 3.5, 3.8, REDL]), [3.6, 3.2, 3.6, 0, 9.2, 0, FUR], [2.6, 0.5, 2.6, 0, 12.4, 0, FUR]];
/* the midnight top hat: the head goes INTO it */
const TOPB = [[17, 1.2, 9.4, 0, 0, 0, '#1b1220'], [16, 0.5, 8.6, 0, 1.2, 0, '#3a4fb8'], [12.8, 9.2, 6.6, 0, 1.4, 0, '#3346a8'], [13.4, 0.9, 7.2, 0, 10.4, 0, '#1b1220'], [12.4, 0.3, 6.2, 0, 11.3, 0, '#3a4fb8'], [13.2, 2, 7, 0, 1.6, 0, '#f6c445'], [13.3, 0.4, 7.1, 0, 1.6, 0, '#c99a1e'], ...[[-4, 8], [1.5, 6.4], [4.4, 8.6], [-1.6, 4.8], [-4.8, 5.2], [4.6, 4.6]].flatMap(([x, y]) => [-1, 1].map((z) => [0.9, 0.9, 0.2, x * z, y, z * 3.3, '#fff6cf']))];
/* Grandpa's paper crown, right round his head */
const CROWNB = [[11.2, 1.5, 5.6, 0, 0, 0, '#f6c445'], [11.3, 0.35, 5.7, 0, 0, 0, '#c99a1e'], ...[-4.9, -2.45, 0, 2.45, 4.9].flatMap((x, i) => [-1, 1].map((z) => [1.3, 1.3, 0.5, x, 1.5, z * 2.55, '#f6c445'])), ...[-3.6, 0, 3.6].map((x, i) => [0.9, 0.7, 0.2, x, 0.6, 2.85, ['#e8364b', '#44c55a', '#6fc8ff'][i]])];
/* boxes into a geometry's lists */
function boxInto(L, [w, h, d, x, y, z, c], ox = 0, oy = 0) {
  const a = ox + x - w / 2, b = a + w, e = oy + y, f = e + h, g = z - d / 2, m = z + d / 2, k = new T.Color(c), q = (p, n) => { const i = L.P.length / 3; for (const v of p) { L.P.push(...v); L.N.push(...n); L.C.push(k.r, k.g, k.b); } L.I.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  q([[a, e, m], [b, e, m], [b, f, m], [a, f, m]], [0, 0, 1]); q([[b, e, g], [a, e, g], [a, f, g], [b, f, g]], [0, 0, -1]); q([[b, e, m], [b, e, g], [b, f, g], [b, f, m]], [1, 0, 0]); q([[a, e, g], [a, e, m], [a, f, m], [a, f, g]], [-1, 0, 0]); q([[a, f, m], [b, f, m], [b, f, g], [a, f, g]], [0, 1, 0]); q([[a, e, g], [b, e, g], [b, e, m], [a, e, m]], [0, -1, 0]);
}
function boxesMesh(key, list) { let g = GEO[key]; if (!g) { const L = { P: [], N: [], C: [], I: [] }; for (const b of list) boxInto(L, b); g = GEO[key] = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(L.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(L.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(L.C, 3)); g.setIndex(L.I); } const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true })); m.castShadow = true; return m; }
/* put a Santa hat on somebody. m: where it goes (a figure, or a puppet's body), H: how high the head's top is above m's own zero, W: how wide the picture is. Gives back the tip, so it can swing */
function wear(m, name, H, W) { const F = HATFIT[name], b = hatBoxes(F.w, F.d), g = new T.Group(), t = new T.Group(); g.add(boxesMesh('hat' + F.w + F.d, b.base)); t.add(boxesMesh('tip' + F.w + F.d, b.tip)); t.position.set(b.at.x, b.at.y, 0); g.add(t); g.position.set(F.x - W / 2, H - F.y, 0); m.add(g); g.tip = t; return g; }
/* the same hat, drawn flat: for a picture of somebody (the video call). k: how many canvas pixels one figure pixel gets, up: rows of room above the head */
function hat2d(g, name, k, up = 6, left = 0) { const F = HATFIT[name], b = hatBoxes(F.w, F.d), dr = ([w, h, , x, y, , c], ox, oy) => { g.fillStyle = c; const X = Math.round((left + F.x + ox + x - w / 2) * k), Y = Math.round((up + F.y - oy - y - h) * k); g.fillRect(X, Y, Math.round((left + F.x + ox + x + w / 2) * k) - X, Math.round((up + F.y - oy - y) * k) - Y); }; for (const q of b.base) if (q[5] >= 0) dr(q, 0, 0); for (const q of b.tip) dr(q, b.at.x, b.at.y); }

/* All sound is made here except the family's voices, which are the game's own recordings. It can borrow the game's sound system (o.audio), so an iPhone that is already playing the game's sound plays this too. */
const SND = {
  ac: null, own: false, on: true, buf: {}, live: new Set(),
  wake(a, on) {
    this.on = on; if (!on) return; const A = window.AudioContext || window.webkitAudioContext; if (!a && !A) return;
    try {
      const ac = this.ac = a || new A(); this.own = !a; if (ac.state !== 'running' && ac.resume) { const p = ac.resume(); if (p && p.catch) p.catch(() => { }); }
      this.out = ac.createGain(); this.out.gain.value = 0.9; const c = ac.createDynamicsCompressor(), lim = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12; const post = this.post = ac.createGain(); post.gain.value = 0.62; this.out.connect(c); c.connect(lim); lim.connect(post); post.connect(ac.destination);
      this.mus = ac.createGain(); this.mus.gain.value = this.mv; this.mus.connect(this.out); this.fx = ac.createGain(); this.fx.connect(this.out);
      const n = this.noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { this.ac = null; }
  },
  end() { clearInterval(this.mt); const ac = this.ac; this.ac = null; if (!ac) return; this.hush1(ac); try { this.post.gain.setTargetAtTime(0, ac.currentTime, 0.05); } catch (e) { /* gone */ } const p = this.post, own = this.own; setTimeout(() => { try { p.disconnect(); if (own) ac.close(); } catch (e) { /* gone */ } }, 400); this.buf = {}; },
  hush1(ac = this.ac) { if (this.vs && ac) try { this.vs.stop(ac.currentTime); } catch (e) { /* already over */ } this.vs = null; },
  duck(s) { if (!this.ac) return; const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.hs ? 0 : 0.11, t, 0.05); g.setTargetAtTime(this.hs ? 0 : this.mv, t + s, 0.3); const x = this.fx.gain; x.cancelScheduledValues(t); x.setTargetAtTime(0.55, t, 0.05); x.setTargetAtTime(1, t + s, 0.2); },
  hush(on) { this.hs = on; if (this.ac) { const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? 0 : this.mv, t, 0.2); } },
  jing(at, v) { for (const f of [6200, 8900]) this.burst(0.055, f, v, 'bandpass', Math.max(0, at), this.mus); },
  burst(len, f, v, type = 'bandpass', at = 0, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); s.connect(b); b.connect(g); g.connect(dest || this.fx); s.start(t, Math.random() * 0.2); s.stop(t + len + 0.02); },
  tone(f, len, v, type = 'sine', at = 0, to, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + Math.max(0, at), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + len + 0.02); },
  thud(k = 1) { this.tone(130, 0.22, 0.6 * k, 'sine', 0, 45); this.burst(0.05, 700, 0.25 * k, 'lowpass'); },
  rattle() { for (let i = 0; i < 4; i++) this.burst(0.03, 1500 + rnd(900), 0.22, 'bandpass', 0.03 + i * 0.045); },
  pop() { this.tone(260, 0.12, 0.6, 'sine', 0, 900); this.burst(0.05, 2400, 0.5); },
  boom(k = 1) { this.tone(110, 0.7, 0.9 * k, 'sine', 0, 32); this.burst(0.6, 260, 0.9 * k, 'lowpass'); },
  bell(f = 1318, at = 0, v = 0.22) { this.tone(f, 1.1, v, 'sine', at); this.tone(f * 2.76, 0.5, v * 0.35, 'sine', at); },
  sparkle() { [1568, 1976, 2349, 3136].forEach((f, i) => this.bell(f, i * 0.06, 0.12)); },
  crack() { this.burst(0.09, 3800, 0.8, 'highpass'); this.tone(1900, 0.07, 0.3, 'square', 0, 300); this.burst(0.2, 900, 0.4); },
  boing() { this.tone(200, 0.28, 0.4, 'triangle', 0, 620); },
  whistle(up, v = 0.16) { this.tone(up ? 500 : 2100, 0.7, v, 'sine', 0, up ? 2100 : 500); },
  bark() { for (const a of [0, 0.17]) { this.tone(420, 0.09, 0.4, 'sawtooth', a, 190); this.burst(0.05, 900, 0.3, 'bandpass', a); } },
  beep(n = 3) { for (let i = 0; i < n; i++) this.tone(1240, 0.06, 0.12, 'square', i * 0.13); this.tone(1660, 0.16, 0.12, 'square', n * 0.13); },
  drum(n = 12, d = 0.07) { for (let i = 0; i < n; i++) this.burst(0.05, 240, 0.35 + i / n * 0.5, 'lowpass', i * d); },
  cheer() { for (let i = 0; i < 34; i++) this.burst(0.03, 1100 + rnd(1300), 0.16 + rnd(0.2), 'bandpass', rnd(1.7)); for (const f of [330, 392, 494, 587]) this.tone(f * rnd(0.97, 1.03), 0.7, 0.07, 'sawtooth', rnd(0.12), f * 1.35); },
  fanfare() { [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.54], [1047, 0.66]].forEach(([f, a], i) => { const l = i > 4 ? 1.3 : 0.2; this.tone(f, l, 0.22, 'triangle', a); this.tone(f / 2, l, 0.14, 'square', a); this.tone(f * 1.5, l, 0.08, 'triangle', a); }); },
  tick(k = 1) { this.burst(0.02, 3200, 0.35 * k, 'bandpass'); this.tone(k > 1 ? 1500 : 1100, 0.03, 0.12 * k, 'square'); },
  /* the big clock: a low bell with a long tail */
  bong() { [[196, 0.5, 3.2], [392.7, 0.26, 2.4], [523, 0.16, 1.8], [784, 0.12, 1.2], [1177, 0.07, 0.7]].forEach(([f, v, l]) => this.tone(f, l, v, 'sine')); this.burst(0.04, 1500, 0.3); },
  /* mumbling, if a recording cannot be reached */
  babble(who, text) { if (!this.ac) return; const b = { MOM: 330, DAD: 130, SHAD: 165, CHENOA: 370, ANNIE: 350, KINAN: 440 }[who] || 260; let at = 0.02; for (let i = 0; i < text.length && at < 2.6; i += 2) { if (text[i] === ' ') { at += 0.045; continue; } this.tone(b * (0.85 + (text.charCodeAt(i) % 9) * 0.045), 0.062, 0.13, 'square', at); at += 0.068; } this.duck(at); },
  /* fetched and unpacked before the curtain goes up, so nobody waits for a voice */
  async load(name, url) { if (!this.ac) return; const ac = this.ac, r = await fetch(url); if (!r.ok) throw 0; const raw = await r.arrayBuffer(); this.buf[name] = await new Promise((ok, no) => { const p = ac.decodeAudioData(raw, ok, no); if (p && p.then) p.then(ok, no); }); },
  hum(s) { for (const [f, v] of [[98, 0.2], [147, 0.12], [196.6, 0.09], [294, 0.05]]) this.tone(f, s, v, 'triangle'); this.tone(1176, s * 0.8, 0.03, 'sine', 0.1, 1568); },
  off() { this.tone(300, 0.4, 0.3, 'sawtooth', 0, 40); this.burst(0.12, 500, 0.4, 'lowpass'); },
  creakC() { for (let i = 0; i < 5; i++) this.tone(260 - i * 24, 0.05, 0.14, 'sawtooth', i * 0.05, 200 - i * 20); },
  barkQ() { this.tone(330, 0.13, 0.4, 'sawtooth', 0, 620); this.burst(0.06, 900, 0.25); },
  voice(name, over) { if (!this.ac || !this.buf[name]) return 0; if (!over) this.hush1(); const b = this.buf[name], s = this.vs = this.ac.createBufferSource(), g = this.ac.createGain(); g.gain.value = 1.5; s.buffer = b; s.connect(g); g.connect(this.out); s.start(this.ac.currentTime); this.duck(b.duration); return b.duration; },
  /* old tunes that belong to everybody. m: [note, beats], h: [chord, beats] */
  songs: (() => {
    const n = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [+a, +(b || 1)]; }), h = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [a, +(b || 1)]; }), dA = '67:1.5 65:.5 64 62 60 62 64 60 62:.5 64:.5 65:.5 62:.5 64:1.5 62:.5 60 59 60:2', dB = '62:1.5 64:.5 65 62 64:1.5 65:.5 67 62 64:.5 66:.5 67 69:.5 71:.5 72 71 69 67:2', dC = '67:1.5 65:.5 64 62 60 62 64 60 69:.5 69:.5 69:.5 69:.5 67:1.5 65:.5 64 62 60:2';
    return {
      deck: { bar: 4, up: 0, m: n([dA, dA, dB, dC].join(' ')), h: h('C:4 C:4 G:2 C:2 C G C:2 C:4 C:4 G:2 C:2 C G C:2 G:4 C:2 G:2 D G D Am G D G:2 C:4 C:4 F:2 C:2 C G C:2') },
      /* Auld Lang Syne: the first half is quiet, under the card. The high part is midnight */
      auld: { bar: 4, up: 1, m: n('60 65:1.5 65:.5 65 69 67:1.5 65:.5 67 69 65:1.5 65:.5 69 72 74:3 74 72:1.5 69:.5 69 65 67:1.5 65:.5 67 69 65:1.5 62:.5 62 60 65:3 77:1 72:1.5 69:.5 69 65 67:1.5 65:.5 67 74 72:1.5 69:.5 69 72 74:3 77 72:1.5 69:.5 69 65 67:1.5 65:.5 67 69 65:1.5 62:.5 62 60 65:4'), h: h('- F:4 C:4 F:4 Bb:4 F:4 C:4 Dm:2 C:2 F:4 F:4 C:4 F:4 Bb:4 F:4 C:4 Dm:2 C:2 F:4') }
    };
  })(),
  chords: { C: [36, 0, 4, 7], G: [43, 0, 4, 7], F: [41, 0, 4, 7], D: [38, 0, 4, 7], Bb: [34, 0, 4, 7], Am: [45, 0, 3, 7], Dm: [38, 0, 3, 7] },
  lv: 0, mv: 0.32,
  music(song, bpm = 110) {
    clearInterval(this.mt); this.hs = false; if (!this.ac || !song) return; const f = (n) => 440 * Math.pow(2, (n - 69) / 12), M = this.mus, S = this.songs[song], ev = [], b = 60 / bpm; let i = 0, at = this.ac.currentTime + 0.1, t0 = 0;
    for (const [n, l] of S.m) { ev.push([t0, 'm', n, l]); t0 += l; } S.len = t0; t0 = 0; for (const [c, l] of S.h) { ev.push([t0, 'h', c, l]); t0 += l; } for (let k = S.up; k < S.len; k++) ev.push([k, 'b', (k - S.up) % S.bar]); ev.sort((a, c) => a[0] - c[0]);
    const go = () => { if (!this.ac) return clearInterval(this.mt); if (document.hidden) { at = Math.max(at, this.ac.currentTime + 0.2 - (ev[i] ? ev[i][0] * b : 0)); return; } const lv = this.lv; for (; ;) {
      const [bt, ty, n, l] = ev[i], t = at + bt * b - this.ac.currentTime; if (t > 0.4) break; if (t > -0.3) {
        if (ty === 'm') { this.tone(f(n + 12), 1.1, 0.46, 'sine', t, 0, M); this.tone(f(n + 24) * 1.003, 0.5, 0.14, 'sine', t, 0, M); if (lv > 2) { this.tone(f(n), l * b * 0.95, 0.24, 'triangle', t, 0, M); this.tone(f(n) * 1.004, l * b * 0.9, 0.09, 'sawtooth', t, 0, M); } }
        if (ty === 'h' && this.chords[n]) { const [r, ...c] = this.chords[n]; this.tone(f(r + 12), Math.max(0.5, l * b * 0.95), 0.34, 'triangle', t, 0, M); const up = c.map((x) => r + 24 + x); for (let k = 0; k < l * 2; k++) this.tone(f(up[[0, 1, 2, 1][k % 4]] + (k % 8 > 3 ? 12 : 0)), 0.34, 0.1 + 0.015 * lv, 'triangle', t + k * b / 2, 0, M); }
        if (ty === 'b') { if (lv > 0) { this.jing(t, n ? 0.08 : 0.14); } if (lv > 2) { this.jing(t + b / 2, 0.06); if (n % 2 === 0) this.tone(105, 0.16, 0.55, 'sine', t, 45, M); else this.burst(0.05, 1900, 0.1, 'bandpass', t, M); } }
      } if (++i >= ev.length) { at += S.len * b; i = 0; } } }; go(); this.mt = setInterval(go, 120);
  }
};

/* The living room from the 16-bit game: tree, fire, snow in the window, and the family on the couch */
const ROOM = {
  build(S) {
    const nar = S.w < S.h;
    S.backdrop([[0, '#2a1420'], [1, '#3a2018']]); S.hemi.color.set('#e8b8a8'); S.hemi.groundColor.set('#5a2430'); S.hemi.intensity = 0.62; S.sun.color.set('#ffd9a6'); S.sun.intensity = 2.55;
    const rim = new T.DirectionalLight('#7fa4ff', 1.1); rim.position.set(-4, 3.5, -5); S.scene.add(rim);
    /* a soft light from where he is sitting: nobody's face is ever in the dark, whichever way they turn */
    const fill = S.fill = new T.DirectionalLight('#ffdcc8', 0.7); fill.position.set(-1.6, 2, 8); S.scene.add(fill);
    /* the room, all in hard pixels */
    S.ground(pix(64, 64, (g) => { for (let r = 0; r < 4; r++) { px1(g, ['#87502f', '#784529', '#8f5835', '#7d4a2d'][r], 0, r * 16, 64, 16); px1(g, '#54301d', 0, r * 16 + 15, 64, 1); px1(g, '#a36c44', 0, r * 16, 64, 1); px1(g, '#6a3a1e', (r * 23 + 9) % 64, r * 16, 1, 16); for (let k = 0; k < 9; k++) px1(g, 'rgba(70,30,10,.35)', (k * 29 + r * 13) % 60, r * 16 + 3 + (k * 5) % 11, 5 + k % 4, 1); } }), 15, '#fff', 40);
    const rug = new T.Mesh(new T.PlaneGeometry(nar ? 7.4 : 6.4, nar ? 7.4 : 6.4), std({ transparent: true, alphaTest: 0.5, roughness: 1, map: pix(72, 72, (g) => { const C = ['#7d1f33', '#f0e2c8', '#2f6b3a', '#f0e2c8']; for (let y = 0; y < 72; y++) for (let x = 0; x < 72; x++) { const d = Math.hypot(x - 35.5, y - 35.5); if (d < 36) px1(g, d > 34.6 ? '#4a1020' : C[Math.floor(d / 4.6) % 4], x, y); } for (let i = 0; i < 260; i++) px1(g, 'rgba(0,0,0,.12)', rnd(72) | 0, rnd(72) | 0); }) })); rug.rotation.x = -PI / 2; rug.position.y = 0.012; rug.receiveShadow = true; S.scene.add(rug);
    const wall = new T.Mesh(new T.PlaneGeometry(26, 13), std({ roughness: 0.95, map: pix(32, 32, (g) => { px1(g, '#2a6b60', 0, 0, 32, 32); px1(g, '#24605a', 0, 0, 8, 32); px1(g, '#24605a', 16, 0, 8, 32); for (const [x, y] of [[4, 6], [20, 22]]) { px1(g, '#e8c25a', x - 1, y - 2, 2, 4); px1(g, '#e8c25a', x - 2, y - 1, 4, 2); } }, 13, 6.5) })); wall.position.set(0, 6.5, -4.6); wall.receiveShadow = true; S.scene.add(wall);
    S.add(box(26, 0.42, 0.12, '#f3e7cf'), 0, 0.21, -4.5); S.add(box(26, 0.08, 0.16, '#cdb894'), 0, 0.44, -4.5);
    /* the window: snow falling outside */
    const wc = canvas(40, 48, () => { }), wg = wc.getContext('2d'), wt = new T.CanvasTexture(wc); wt.colorSpace = T.SRGBColorSpace; wt.magFilter = wt.minFilter = T.NearestFilter; wt.generateMipmaps = false; const fl = Array.from({ length: 26 }, () => [rnd(40), rnd(48), rnd(5, 11)]); let wtT = 0;
    /* Edmonton outside: the towers with their lights on, a house, and Dad's gray truck, which drives up (S.truck: 0 not there yet, 1 parked) */
    const TOWER = [[0, 16, 4], [5, 11, 3], [9, 19, 4], [14, 13, 4], [19, 22, 3], [23, 15, 4], [28, 10, 3], [32, 17, 4], [37, 12, 3]], SCAPE = canvas(40, 48, (g) => { TOWER.forEach(([x, h, w], i) => { px1(g, i % 2 ? '#1a2456' : '#222e68', x, 35 - h, w, h); for (let y = 35 - h + 2; y < 33; y += 2) for (let k = 0; k < w - 1; k++) if ((x * 3 + y * 5 + k * 7) % 4 < 2) px1(g, '#ffd873', x + k + (y >> 1) % 2, y, 1, 1); }); px1(g, '#e8364b', 20, 12, 1, 1); px1(g, '#e8effc', 0, 34, 40, 14); px1(g, '#fff', 0, 34, 40, 1); px1(g, '#c3cfec', 0, 42, 40, 3); px1(g, '#1f5a4a', 1, 25, 5, 10); px1(g, '#1f5a4a', 2, 21, 3, 4); px1(g, '#fff', 2, 21, 3, 1); px1(g, '#fff', 1, 25, 5, 1); });
    const truckW = canvas(24, 13, (g) => { const A = '#8a9099', D = '#5c616b', K = '#1b1220'; px1(g, A, 0, 5, 24, 5); px1(g, A, 12, 1, 8, 5); px1(g, '#9fd0f0', 13, 2, 3, 3); px1(g, '#9fd0f0', 17, 2, 2, 3); px1(g, '#fff', 11, 0, 9, 1); px1(g, '#fff', 20, 4, 4, 1); px1(g, '#c9c9cf', 0, 5, 12, 1); px1(g, D, 0, 9, 24, 1); px1(g, '#ff4040', 0, 6, 1, 2); px1(g, '#fff2b8', 23, 6, 1, 2); px1(g, '#2f8a4a', 21, 6, 2, 2); px1(g, '#e8364b', 21, 8, 2, 1); px1(g, '#d8342c', 1, 2, 4, 3); px1(g, '#f6c445', 3, 2, 1, 3); px1(g, '#2f8a4a', 6, 3, 4, 2); px1(g, '#fff', 8, 3, 1, 2); for (const x of [3, 16]) { px1(g, K, x, 9, 5, 4); px1(g, '#c9c9cf', x + 2, 10, 1, 2); } });
    S.truck = 0; const paintW = (t) => { wg.imageSmoothingEnabled = false; if (S.sky) S.sky(wg, t); else { px1(wg, '#141c4a', 0, 0, 40, 48); px1(wg, '#20306e', 0, 14, 40, 34); px1(wg, '#33498f', 0, 27, 40, 21); px1(wg, '#fff6cf', 30, 4, 5, 5); } wg.drawImage(SCAPE, 0, 0); const tx = Math.round(-26 + S.truck * 34), ty = 34 + (S.truck < 1 && S.truck > 0 ? Math.floor(t * 12) % 2 : 0); wg.drawImage(truckW, tx, ty); if (S.truck < 1) { px1(wg, 'rgba(255,240,170,.45)', tx + 24, ty + 6, 9, 2); px1(wg, 'rgba(255,240,170,.25)', tx + 24, ty + 5, 13, 4); } if (!S.sky) for (const f of fl) px1(wg, '#fff', (f[0] + Math.sin(t + f[1]) * 2) | 0, ((f[1] + t * f[2]) % 48) | 0); wt.needsUpdate = true; }; paintW(0); S.tick((dt, t) => { if (t > wtT) { wtT = t + (S.sky || S.truck < 1 ? 0.05 : 0.09); paintW(t); } });
    const win = new T.Group(); win.add(new T.Mesh(new T.PlaneGeometry(1.9, 2.3), new T.MeshBasicMaterial({ map: wt }))); for (const [w, h, x, y] of [[2.2, 0.16, 0, 1.2], [2.4, 0.2, 0, -1.2], [0.16, 2.4, -1, 0], [0.16, 2.4, 1, 0], [0.09, 2.4, 0, 0], [2, 0.09, 0, 0.1]]) { const b = box(w, h, 0.14, '#f3e7cf'); b.position.set(x, y, 0.05); win.add(b); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const b = box(0.2, 2.9, 0.1, i % 2 ? '#a8203a' : '#c2304a'); b.position.set(s * (1.12 + i * 0.17), 0.1, 0.12 - (i % 2) * 0.05); win.add(b); } S.add(win, 0, 3.75, -4.5);
    /* the detective's board: four cases, four solved */
    { const pic = pix(46, 40, (g) => { px1(g, '#6b3f22', 0, 0, 46, 40); px1(g, '#c09058', 2, 2, 42, 36); for (let i = 0; i < 60; i++) px1(g, i % 2 ? '#a87a46' : '#d0a26a', 2 + (i * 17) % 41, 2 + (i * 29) % 35, 1, 1); const card = (x, y, c) => { px1(g, '#8a6238', x + 1, y + 1, 17, 14); px1(g, '#fff6dc', x, y, 17, 14); px1(g, c, x + 1, y + 1, 15, 9); px1(g, '#e8364b', x + 8, y - 1, 2, 2); /* a green tick: solved */ for (const [a, b] of [[10, 11], [11, 12], [12, 11], [13, 10], [14, 9], [15, 8]]) px1(g, '#1f9a4a', x + a, y + b, 1, 2); for (let k = 0; k < 7; k += 2) px1(g, '#8a7a68', x + 1 + k, y + 11, 1, 1); };
      card(4, 5, '#7fb0e8'); px1(g, '#fff', 9, 9, 5, 4); px1(g, '#fff', 10, 7, 3, 3); px1(g, '#1b1220', 10, 6, 3, 1); px1(g, '#ff8a3d', 12, 8, 2, 1); card(25, 5, '#2b3f7a'); px1(g, '#8a5a34', 30, 9, 6, 4); px1(g, '#c9a06a', 29, 6, 1, 3); px1(g, '#c9a06a', 36, 6, 1, 3); px1(g, '#e8364b', 32, 11, 2, 2); card(4, 22, '#bfe4ff'); px1(g, '#5b46a8', 9, 27, 7, 1); px1(g, '#5b46a8', 10, 25, 5, 2); px1(g, '#5b46a8', 12, 23, 2, 2); px1(g, '#f3a0c0', 10, 28, 5, 3); card(25, 22, '#1b2658'); px1(g, '#f3e7cf', 30, 24, 7, 7); px1(g, '#1b1220', 33, 25, 1, 3); px1(g, '#1b1220', 33, 27, 2, 1); px1(g, '#e8364b', 21, 11, 5, 1); px1(g, '#e8364b', 13, 19, 1, 3); px1(g, '#e8364b', 21, 28, 5, 1); }), b = new T.Mesh(new T.PlaneGeometry(1.26, 1.1), std({ map: pic, roughness: 0.9 })); S.add(b, 2.52, 3.42, -4.5); }
    /* a string of lights over the window */
    for (let i = 0; i < 15; i++) { const x = -2.1 + i * 0.3, y = 5.35 - Math.sin(i / 14 * PI * 2 + 0.2) ** 2 * 0.22, c = ['#ff4a5f', '#ffd04a', '#52dd72', '#4aa3ff'][i % 4]; S.add(box(0.1, 0.14, 0.1, new T.MeshBasicMaterial({ color: c })), x, y, -4.35); const s = S.glow(c, 0.5, x, y, -4.3, 0.9); S.tick((dt, t) => { s.material.opacity = 0.25 + 0.6 * (Math.sin(t * 2.6 + i * 1.6) > -0.2 ? 1 : 0); }); }
    /* fireplace, with a fire of moving pixels */
    const fp = new T.Group(), brick = std({ map: pix(32, 32, (g) => { px1(g, '#5e2f24', 0, 0, 32, 32); for (let y = 0; y < 4; y++) for (let x = -1; x < 2; x++) { const X = x * 16 + (y % 2) * 8; px1(g, ['#a8503a', '#97452f', '#b75c44'][(x + y * 2 + 3) % 3], X, y * 8, 15, 7); px1(g, 'rgba(255,220,190,.25)', X, y * 8, 15, 1); } }) }); for (const [w, h, d, x, y] of [[0.5, 1.7, 0.7, -0.95, 0.85], [0.5, 1.7, 0.7, 0.95, 0.85], [2.4, 0.4, 0.7, 0, 1.85], [1.9, 6, 0.55, 0, 5]]) { const b = box(w, h, d, brick); b.position.set(x, y, 0); fp.add(b); } const mt = box(2.8, 0.16, 0.95, '#6b3f22'); mt.position.set(0, 2.12, 0.05); fp.add(mt); const dark = box(1.5, 1.6, 0.1, '#160a08'); dark.position.set(0, 0.8, -0.25); fp.add(dark);
    ['#c22a3c', '#2f6b3a', '#7a4fc0'].forEach((k, i) => { const c = new T.Group(), a = box(0.26, 0.42, 0.1, k), f = box(0.4, 0.2, 0.1, k), w = box(0.32, 0.12, 0.13, '#fff'); f.position.set(0.07, -0.26, 0); w.position.y = 0.2; c.add(a, f, w); c.position.set(-0.75 + i * 0.75, 1.76, 0.5); fp.add(c); });
    const fc = canvas(20, 18, () => { }), fg = fc.getContext('2d'), ft = new T.CanvasTexture(fc); ft.colorSpace = T.SRGBColorSpace; ft.magFilter = ft.minFilter = T.NearestFilter; ft.generateMipmaps = false; const fm = new T.Mesh(new T.PlaneGeometry(1.35, 1.2), new T.MeshBasicMaterial({ map: ft, transparent: true, alphaTest: 0.3 })); fm.position.set(0, 0.66, 0.02); fp.add(fm); const paintF = (t) => { fg.clearRect(0, 0, 20, 18); px1(fg, '#5a3018', 2, 15, 16, 3); px1(fg, '#8a4a24', 4, 14, 12, 2); for (let x = 2; x < 18; x++) { const h = (1 - Math.abs(x - 9.5) / 9) * (9 + 4 * Math.sin(t * 9 + x * 1.7) + 3 * Math.sin(t * 15 + x * 2.9)); if (h < 1) continue; px1(fg, '#ff5a14', x, 15 - h, 1, h); if (h > 3) px1(fg, '#ffa422', x, 15 - h * 0.66, 1, h * 0.66); if (h > 6) px1(fg, '#fff0a0', x, 15 - h * 0.34, 1, h * 0.34); } ft.needsUpdate = true; }; paintF(0); let ftT = 0;
    S.add(fp, -3.8, 0, -4.1); const fire = S.add(new T.PointLight('#ff8a35', 18, 9, 1.7), -3.2, 0.9, -2.9); S.glow('#ff8a35', 3, -3.8, 0.8, -3.6, 0.35); S.tick((dt, t) => { fire.intensity = 17 + 5 * Math.sin(t * 11) + 3 * Math.sin(t * 23); if (t > ftT) { ftT = t + 0.08; paintF(t); } });
    ROOM.tree(S, 3.75, -3.1); S.spare = S.add(new T.PointLight('#ffcf70', 0, 9, 1.6), 0, 2, 0); /* one lamp kept in hand: adding a lamp half way through would make the phone prepare every material again */ S.add(new T.PointLight('#ffc36b', 9, 8, 1.8), 2.4, 2.6, -1.4);
    for (const [x, z, s, c, r] of [[2.9, -1.6, 0.55, '#2a5bd7', 0.4], [3.7, -1.2, 0.75, '#2f6b3a', -0.3], [4.6, -1.9, 0.55, '#f39ac0', 0.2]]) { const b = box(s, s * 0.8, s, c), a = box(s * 0.16, s * 0.82, s * 1.02, '#f6c445'), q = box(s * 1.02, s * 0.82, s * 0.16, '#f6c445'); b.add(a, q); b.rotation.y = r; S.add(b, x, s * 0.4, z); }
    /* the couch, and the people on it */
    const cz = -3, cw = nar ? 4.9 : 5.6, cm = std({ map: pix(16, 16, (g) => { px1(g, '#3b5f8a', 0, 0, 16, 16); for (let i = 0; i < 16; i += 4) px1(g, '#355680', i, 0, 1, 16); for (let i = 2; i < 16; i += 8) px1(g, '#5a82b0', i, i, 2, 2); }, 6, 2) }); for (const [w, h, d, x, y, z] of [[cw, 1.9, 0.4, 0, 1, -0.6], [cw - 0.5, 1.02, 0.42, 0, 0.51, 0.5], [0.46, 1.4, 1.3, -cw / 2, 0.7, 0], [0.46, 1.4, 1.3, cw / 2, 0.7, 0]]) S.add(box(w, h, d, cm), x, y, cz + z);
    S.seat = { z: cz + 0.02 };
    ROOM.mood(S, nar, cw, fire);
  },
  /* evening light: soft shadows where things meet the floor and the wall, a warm pool on the rug, firelight that breathes on the planks, dark corners, dust in the lamp light */
  mood(S, nar, cw, fire) {
    const soft = (w, h, x, y, z, up, draw, op = 1, add = false) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex(128, 128, draw), transparent: true, opacity: op, depthWrite: false, fog: false, blending: add ? T.AdditiveBlending : T.NormalBlending, polygonOffset: true, polygonOffsetFactor: -2 })); m.material.map.wrapS = m.material.map.wrapT = T.ClampToEdgeWrapping; if (!up) m.rotation.x = -PI / 2; m.position.set(x, y, z); S.scene.add(m); return m; };
    const spot = (c, a, b = 0) => (g) => { const q = g.createRadialGradient(64, 64, 64 * b, 64, 64, 64); q.addColorStop(0, 'rgba(' + c + ',' + a + ')'); q.addColorStop(0.5, 'rgba(' + c + ',' + a * 0.45 + ')'); q.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); };
    const slab = (c, a) => (g) => { g.filter = 'none'; for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(' + c + ',' + a / 9 + ')'; rr(g, 4 + i * 2.2, 4 + i * 2.6, 120 - i * 4.4, 120 - i * 5.2, 26); g.fill(); } };
    /* the floor goes dark away from the present */
    soft(26, 26, 0, 0.014, 1.2, false, (g) => { const q = g.createRadialGradient(64, 60, 11, 64, 60, 62); q.addColorStop(0, 'rgba(34,8,22,0)'); q.addColorStop(0.22, 'rgba(34,8,22,.46)'); q.addColorStop(0.55, 'rgba(26,6,22,.82)'); q.addColorStop(1, 'rgba(20,6,20,.95)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
    soft(7.4, 6.2, 0, 0.016, 0.5, false, spot('255,196,120', 0.34), 1, true);
    /* the present touches the floor: a dark edge that turns with it and lets go when it jumps */
    const ao = soft(3.7, 3.5, 0, 0.026, 0, false, (g) => { g.fillStyle = 'rgba(20,3,10,.8)'; g.shadowColor = 'rgba(20,3,10,1)'; g.shadowBlur = 24; for (let i = 0; i < 2; i++) g.fillRect(29, 31, 70, 66); }); S.tick(() => { const R = S.P && S.P.root; if (!R) return; ao.visible = R.visible; const up = Math.max(0, R.position.y - S.P.H / 2 - (S.P.o.y || 0)); ao.position.x = R.position.x; ao.position.z = R.position.z; ao.rotation.z = S.yaw; ao.material.opacity = 0.95 * clamp(1 - up * 1.3, 0.1, 1); ao.scale.setScalar(0.76 + up * 0.2); });
    /* where furniture stands */
    soft(cw + 1.5, 2.7, 0, 0.018, -2.75, false, slab('16,4,12', 1.1)); soft(cw + 1.6, 3.3, 0, 1.5, -4.52, true, slab('6,14,20', 0.8)); soft(4.6, 4.6, 3.75, 0.018, -3, false, spot('10,6,8', 0.95)); soft(3.6, 2.4, -3.8, 0.018, -3.8, false, slab('16,4,8', 1)); for (const [x, z, s] of [[2.9, -1.6, 0.55], [3.7, -1.2, 0.75], [4.6, -1.9, 0.55]]) soft(s * 1.9, s * 1.9, x, 0.02, z, false, spot('14,4,10', 1, 0.2));
    /* the wall: dark up high and in the corners */
    soft(26, 13, 0, 6.5, -4.56, true, (g) => { let q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, 'rgba(8,10,28,.86)'); q.addColorStop(0.62, 'rgba(8,10,28,.55)'); q.addColorStop(1, 'rgba(8,10,28,.3)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); q = g.createLinearGradient(0, 0, 128, 0); q.addColorStop(0.2, 'rgba(8,10,28,.5)'); q.addColorStop(0.42, 'rgba(8,10,28,0)'); q.addColorStop(0.58, 'rgba(8,10,28,0)'); q.addColorStop(0.8, 'rgba(8,10,28,.5)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
    /* fire on the planks, and the tree's glow */
    const fl = soft(6, 4.6, -3.3, 0.022, -1.9, false, spot('255,120,40', 0.75), 1, true); soft(5, 4, 3.2, 0.022, -1.5, false, spot('255,190,90', 0.4), 1, true); S.tick(() => { fl.material.opacity = 0.35 + fire.intensity * 0.026; });
    /* a little haze between the present and the couch */
    const F = S.scene.fog = new T.Fog('#2c1230', 5, 30); S.tick(() => { const d = S.cam.position.length(); F.near = d + 0.8; F.far = d + 13; });
    /* dust in the lamp light */
    const n = 46, g = new T.BufferGeometry(), p = new Float32Array(n * 3), ph = []; for (let i = 0; i < n; i++) { p[i * 3] = rnd(-3, 3); p[i * 3 + 1] = rnd(0.3, 4.4); p[i * 3 + 2] = rnd(-2, 2.6); ph.push(rnd(TAU)); } g.setAttribute('position', new T.BufferAttribute(p, 3)); const dm = new T.Points(g, new T.PointsMaterial({ map: S.glowTex, color: '#ffd9a0', size: 0.055, transparent: true, opacity: 0.6, depthWrite: false, blending: T.AdditiveBlending, fog: false })); dm.frustumCulled = false; S.scene.add(dm); if (!calm) S.tick((dt, t) => { for (let i = 0; i < n; i++) { p[i * 3] += Math.sin(t * 0.5 + ph[i]) * 0.09 * dt; p[i * 3 + 1] += (0.05 + 0.05 * Math.sin(t * 0.8 + ph[i] * 3)) * dt; if (p[i * 3 + 1] > 4.6) p[i * 3 + 1] = 0.3; } g.attributes.position.needsUpdate = true; });
  },
  tree(S, x, z) {
    const g = new T.Group(), leaf = [['#1d5a36', '#2a7a48'], ['#22663d', '#318a52'], ['#1a5231', '#277344']].map(([a, b]) => std({ map: pix(16, 8, (c) => { px1(c, a, 0, 0, 16, 8); for (let i = 0; i < 26; i++) px1(c, i % 3 ? b : '#143f26', (i * 7) % 16, (i * 5) % 8); for (let i = 0; i < 16; i += 2) px1(c, '#123a22', i, 7); }) }));
    const tr = box(0.4, 0.7, 0.4, '#5a3820'); tr.position.y = 0.35; g.add(tr);
    for (let i = 0; i < 8; i++) { const w = 3 - i * 0.36, b = box(w, 0.44, w, leaf[i % 3]); b.position.y = 0.85 + i * 0.46; b.rotation.y = i % 2 ? 0.12 : -0.08; g.add(b); const n = Math.max(2, Math.round(w * 1.6)); for (let k = 0; k < n; k++) for (const side of [0, 1]) { const u = (k + 0.5) / n * w - w / 2, c = ['#ff4a5f', '#ffd04a', '#4aa3ff', '#ff9ce0', '#fff'][(k + i * 2 + side) % 5], l = box(0.13, 0.13, 0.13, new T.MeshBasicMaterial({ color: c })), X = side ? -w / 2 - 0.05 : u, Z = side ? u : w / 2 + 0.05; l.castShadow = false; l.position.set(X, 0.72 + i * 0.46 + (k % 2) * 0.1, Z); g.add(l); if ((k + i) % 2 === 0) { const s = S.glow(c, 0.55, 0, 0, 0, 0.7); s.position.copy(l.position); g.add(s); S.tick((dt, t) => { s.material.opacity = Math.sin(t * 2.4 + k * 2.1 + i) > 0 ? 0.75 : 0.12; }); } } }
    ['..y..', '..y..', 'yyyyy', '.yyy.', '.y.y.'].forEach((r, j) => [...r].forEach((c, i) => { if (c === 'y') { const b = box(0.16, 0.16, 0.16, new T.MeshBasicMaterial({ color: '#ffe06a' })); b.position.set((i - 2) * 0.16, 5.05 - j * 0.16, 0); g.add(b); } })); const s = S.glow('#ffd76a', 2, 0, 0, 0, 0.7); s.position.set(0, 4.75, 0); g.add(s);
    g.rotation.y = -0.25; S.add(g, x, 0, z); return g;
  }
};

/* The last fifteen seconds: a hint at the next game, and nothing that says which story it will be. One light in the sky goes up without a bang and stays. The room goes green, then dark. When the lights come back, Kinan and Mom are wearing each other's hats, and the clock has gone back a minute.
   It stands by itself: XmasEnding.play({ hint: false }) leaves it out, and it can be used again as the start of the New Year's special. h: what it needs from the scene, at(s): seconds after the start */
const HINT_SECS = 14.2;
function newYearHint(S, h, at, over) {
  const { mom, kinan, dog, vader, topper, lamp, clock, face, jump } = h, L = S.odd = { up: 0, y: 34, ring: 0, blink: 1, gone: 0 }, X = 11, Y = 12, sun = S.sun.intensity, hemi = S.hemi.intensity, fill = S.fill.intensity, warm = S.hemi.color.clone(), green = new T.Color('#4dffa0');
  const light = (k) => { S.sun.intensity = sun * k; S.hemi.intensity = hemi * k; S.fill.intensity = fill * k; };
  /* two question marks, for over their heads */
  const Q = [[-1, 9, 4, 1.2], [1.6, 7, 1.4, 2.6], [-3, 8, 1.4, 1.6], [0.4, 5.4, 2.4, 1.6], [-0.4, 3.4, 1.4, 2.4], [-0.4, 0.6, 1.4, 1.6]], ask = [mom, kinan].map((who, i) => { const m = boxesMesh('ask', Q.map(([x, y, w, q]) => [w + 0.9, q + 0.9, 1.4, x, y - 0.45, -0.3, '#1b1220']).concat(Q.map(([x, y, w, q]) => [w, q, 1.6, x, y, 0.3, '#ffd84a']))); m.scale.setScalar(0.055); m.visible = false; m.castShadow = false; S.add(m); m.t0 = 0; S.tick((dt, t) => { const k = m.t0 ? (t - m.t0) / 2.2 : 2; m.visible = k > 0 && k < 1; if (m.visible) { m.position.set(who.position.x, who.position.y + (i ? 2.3 : 2.75) + Math.sin(t * 5) * 0.03, who.position.z + 0.1); m.scale.setScalar(0.055 * Math.min(1, k * 8) * Math.min(1, (1 - k) * 8)); } }); return m; });
  const pane = { x: 0, y: 3.72, z: -4.4, w: 4.8, h: 2.7, pw: 3.1, yaw: -0.05, pitch: 0.02, sub: 0 };
  /* the light itself, in the same pixels as the fireworks */
  const sky = (g, t) => { px1(g, 'rgba(8,8,34,.5)', 0, 0, 40, 33); if (L.gone > 1) return; const x = Math.round(X + L.gone * L.gone * 34), y = Math.round(L.y - L.gone * 14); if (!L.ring) { if (L.up) { px1(g, '#eafff2', x, y, 2, 3); px1(g, '#4dffa0', x, y + 3, 2, 3); } return; } const r = 6.5 * L.ring * (1 - L.gone * 0.75), on = L.blink > 0.5; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.5; px1(g, on ? (i % 3 ? '#4dffa0' : '#eafff2') : '#1f7a55', Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * 0.62), 2, 2); } px1(g, on ? '#ffffff' : '#2f9a6a', x - 1, y - 1, 4, 3); if (on) { px1(g, '#b8ffd8', x - 2, y, 6, 1); px1(g, '#b8ffd8', x, y - 2, 2, 5); } };
  at(0, () => { S.sky = sky; S.quiet = true; SND.hush(true); S.ui.title('', 0); L.up = 1; SND.whistle(true, 0.14); S.halo.material.color.set('#4dffa0'); S.halo.material.opacity = 0; S.shot(pane); S.shot(Object.assign({}, pane, { w: 4.1, h: 2.3, pw: 2.7 }), 3); S.anim(0.95, (k) => { L.y = lerp(33, Y, 1 - (1 - k) * (1 - k)); }, () => { /* and no bang */ SND.hum(3.4); S.anim(0.5, (k) => { L.ring = smooth(k); S.halo.material.opacity = 0.5 * k; }); }); });
  for (const s of [1.95, 2.35]) at(s, () => { L.blink = 0; SND.tone(1568, 0.16, 0.12, 'sine', 0, 1175); at(0.14, () => { L.blink = 1; }); });
  /* the room goes green. Nobody moves */
  at(3.0, () => { S.shot({ x: -0.95, y: 1.65, z: 1.1, w: 6.6, h: 3.7, pw: 3.9, yaw: -0.05, pitch: 0.1, sub: 0.04 }); S.shot({ x: -0.95, y: 1.6, z: 1.1, w: 5.6, h: 3.4, pw: 3.6, yaw: -0.05, pitch: 0.09, sub: 0.04 }, 3.4); lamp.position.set(-0.6, 3.4, 3.4); lamp.distance = 14; lamp.color.copy(green); S.anim(1.3, (k) => { S.hemi.color.copy(warm).lerp(green, k); S.sun.intensity = sun * (1 - 0.6 * k); S.fill.intensity = fill * (1 - 0.7 * k); lamp.intensity = 42 * k * k; }); });
  at(4.4, () => { light(0.015); lamp.intensity = 0; S.dim = true; SND.off(); topper.removeFromParent(); const cap = mom.userData.cap; cap.removeFromParent(); topper.position.set(0, 14.3, 0); mom.userData.body.add(topper); cap.position.set(0, 14.9, 0); kinan.userData.body.add(cap); });
  at(4.95, () => { light(1); S.hemi.color.copy(warm); S.dim = false; SND.tone(880, 0.12, 0.14, 'square', 0, 1175); SND.burst(0.05, 2400, 0.25); });
  at(5.6, () => { dog.rotation.z = 0; SND.barkQ(); jump(dog, 0.14, 0.24); vader.userData.happy = S.t + 0.3; }); at(5.7, () => S.shot({ x: -0.95, y: 1.85, z: 1.1, w: 6.4, h: 4.3, pw: 4.0, yaw: -0.05, pitch: 0.09, sub: 0.02 }, 0.5)); at(6.0, () => { face(mom, 2); face(kinan, -4); ask[0].t0 = S.t; at(0.2, () => { ask[1].t0 = S.t; jump(kinan, 0.2); }); SND.tone(520, 0.1, 0.16, 'triangle', 0, 780); SND.tone(520, 0.1, 0.16, 'triangle', 0.22, 780); });
  at(7.0, () => { S.say('nobody'); });
  /* and the clock goes back a minute: it is New Year's Eve again */
  at(8.5, () => { S.shot({ x: -3.7, y: 3.85, z: -3.7, w: 3.6, h: 2.3, pw: 2.7, yaw: 0.16, pitch: 0.03, sub: 0 }); clock.stuck = true; clock.sec = -0.4; SND.tick(1); }); at(9.1, () => { SND.creakC(); S.anim(0.22, (k) => { clock.mins = -k * 1.25; }, () => { SND.tick(1.4); SND.thud(0.5); S.anim(0.18, (k) => { clock.mins = -1.25 + 0.25 * k; }); clock.ring_ = 0.35; }); });
  at(10.1, () => { S.shot(pane); S.shot(Object.assign({}, pane, { w: 5.6, h: 3.1, pw: 3.5 }), 3.2); S.ui.title(WORDS.next, 9, true); for (const [f, s] of [[392, 0], [523, 0.22], [622, 0.44], [784, 0.7]]) SND.bell(f, s, 0.26); }); at(11.0, () => { L.blink = 0; at(0.12, () => { L.blink = 1; }); }); at(11.4, () => { SND.whistle(true, 0.1); S.anim(0.7, (k) => { L.gone = k * 1.1; S.halo.material.opacity = 0.5 * (1 - k); }); });
  at(HINT_SECS - 0.9, () => S.ui.dark(1)); at(HINT_SECS, over);
}

/* Who else came: Grandma, Grandpa, the pets, and two hats */
Object.assign(PAL, { B: '#3a4fb8' });
Object.assign(SPR, {
  grandma: { rows: ['....kkkkkkkk....', '...kaaaaaaaak...', '..kaaaaaaaaaak..', '..kaSSSSSSSSak..', '..kpkpSSpkpSak..', '..kaSSSSSSSSak..', '..kaSSmwwmSSak..', '...kaSSSSSSak...', '..keeyRbyRbyek..', '.keeeewwwweeeek.', '.keeeewwwweeeek.', 'kSeeeewwwweeeeSk', '.kppppppppppppk.', '..kpppppppppppk.', '..kpppp..ppppk..'].concat(LEG('S')) },
  grandpa: { rows: ['....y.y.y.y.....', '....yyyyyyyy....', '...kffffffffk...', '..kwffffffffwk..', '..kwkkkfkkkfwk..', '..kfkwkfkwkffk..', '..kffffffffffk..', '..kfwwwwwwwwfk..', '...kfffddfffk...', '..knnRRRRRRnnk..', '.knnnRwRRwRnnnk.', '.knnnRRRRRRnnnk.', 'kfnnnRRRRRRnnnfk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..'].concat(LEG('q')) },
  hunter: { rows: ['..........nk..', '.........nnnk.', 'W........nWnnk', '.n......knWWWk', '..knnnnnnnWWPk', '..knnnnnnnWWWk', '..kWWnnnnnnWWk', '..kWWWnnnnnWWk', '..kW.W....W.Wk', '..kk.k....k.kk'], map: { n: '#22222a', W: '#f7f4ee', P: '#e9737d' } },
  ginger: { rows: ['..k......k..', '.kak....kak.', '.kaPk..kPak.', '.kaAaaaaAaa.', '.kawkaakwak.', '.kaWWPPWWaak', '.kaWWWWWWAAk', '.kW.kWW.kWAk', '..k.k..k.k..'], map: { a: '#ec8f3a', A: '#c7652a', W: '#ffe7c8', w: '#79c24a' } },
  duchess: { rows: ['.ok......Hk.', 'kook.ww.kHHk', 'koowkwwwkHHk', 'kowwwwwwwwwk', 'kowYkwwkYwwk', 'wwwwwPPwwwwk', 'kooowwwwwHHw', 'wo.kow.kwHHk', '.k.k..k.k.w.'], map: { o: '#ec8f3a', H: '#2a2420', w: '#fbf6ee', Y: '#e0a63a' } },
  tuxedo: { rows: ['..k......k..', '.kak....kak.', '.kaPk..kPak.', '.kaaaaaaaaa.', '.kakkaakkak.', '.kaawPPwaaak', '.kaawwwwaAAk', '.kw.kww.kwAk', '..k.k..k.k..'], map: { a: '#26262e', A: '#1a1a20', w: '#f6f4ee', P: '#ff9fb0' } },
  topper: { rows: ['..kkkkkkkkkkkk..', '..kBBwBBBBBBBk..', '..kBBBBBBBwBBk..', '..kBBBBBBBBBBk..', '..kBBBBwBBBBBk..', '..kBBBBBBBBBBk..', '..kBBBBBBBBBBk..', '..kyyyyyyyyyyk..', '..kyyyyyyyyyyk..', 'kkkBBBBBBBBBBkkk', 'kBBBBBBBBBBBBBBk', 'kkkkkkkkkkkkkkkk'] },
  toque: { rows: ['....kkkk........', '...kwwwwk.......', '...kwwwwk.......', '...kwwwgk.......', '...kwgggkk......', '....kRRRRRk.....', '...kRhRRRRRk....', '...kRhRRRRdk....', '..kRRhRRRRRdk...', '..kRhRRRRRRRdk..', '.kRRRRRRRRRRddk.', 'kwwwwwwwwwwwwwwk', 'kwwwwwwwwwwwwwwk', 'kggggggggggggggk'], map: { g: '#c9d8ea', R: '#d8342c', h: '#f0685a', d: '#a82430' } }
});
Object.assign(FACE, { grandma: { e: [], m: [6, 9, 6], s: '#c98d63' }, grandpa: { e: [], m: [7, 8, 8], s: '#ecbd98' } }); Object.assign(NAMES, { grandma: 'GRANDMA', grandpa: 'GRANDPA' });

/* The game's own lines, word for word, and the recording of each. s: seconds */
const LINES = {
  annie: ['ANNIE', "One last box, detective! From everybody. I scanned it. It's NOT the cat. The cat is right there.", 10.54, '7d6804e4'],
  mom: ['MOM', "Oh, go ahead and shake it. It's a holiday.", 3.82, '4c153fa0'],
  dad: ['DAD', "It's barking, bud. I'd say this present is a little... RUFF.", 4.82, 'd86493ae'],
  kinan: ['KINAN', 'The DOG?! You too?! Who keeps putting PETS in my PRESENTS?!', 5.18, 'ece9056e'],
  shad: ['SHAD', 'A top hat for midnight. Every big detective needs one, bud.', 3.6, '7c08902b'],
  toque: ['MOM', "Mister... where's your TOQUE?", 2.71, '7015c2e7'],
  proud: ['SHAD', 'PROUD OF YOU, BUD.', 0.96, 'c45b18fa'],
  nobody: ['DAD', 'NOBODY SAW THAT.', 1.22, 'a72e3c15'],
  card: ['', 'Four cases, four solved. Come back soon. Love, everybody.', 6.19, '6dca39e9']
};
const WORDS = { place: "New Year's Eve at Shad's\u00a0place, Edmonton", next: "Kinan vs Mom: New\u00a0Year's\u00a0Eve", first: 'A box from everybody', wish: 'Happy New Year, Kinan!', card: 'Dear Kinan,<br>Four cases, four solved. The clocks can start again now.<br>We will keep your spot on the couch warm. (Vader is already on it.)<br><b>Come back soon. Love, everybody</b>' };

/* The stage: a camera that is told what to look at, light, sparks and confetti */
class Scene {
  constructor(r, w, h, ui) {
    Object.assign(this, { r, w, h, ui, t: 0, yaw: 0, timers: [], anims: [], ticks: [], shake: 0, dead: false, li: 0 });
    const s = this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(27, 1, 0.1, 120); s.add(this.cam); this.hemi = new T.HemisphereLight('#fff', '#888', 1); s.add(this.hemi);
    const d = this.sun = new T.DirectionalLight('#fff', 2.4); d.position.set(3.4, 7.5, 5.2); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -6.2, right: 6.2, top: 5.4, bottom: -5.4, near: 1, far: 20 }); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.03; d.shadow.radius = 4; s.add(d);
    const n = this.nb = 260, g = new T.PlaneGeometry(0.075, 0.055), m = new T.MeshLambertMaterial({ side: T.DoubleSide }); this.im = new T.InstancedMesh(g, m, n); this.im.frustumCulled = false; this.im.instanceMatrix.setUsage(T.DynamicDrawUsage); this.bp = Array.from({ length: n }, () => ({ life: 0, p: V3(0, -50, 0), v: V3(0, 0, 0), a: V3(0, 0, 0), w: V3(0, 0, 0), s: 1, g: 1 })); this.bi = 0; for (let i = 0; i < n; i++) this.im.setColorAt(i, new T.Color('#fff')); s.add(this.im); this.flushBits(0);
    this.glowTex = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); });
    this.c = { x: 0, y: 1.5, z: 0, w: 9, h: 5, pw: 5, yaw: 0, pitch: 0.18, sub: 0.07 }; this.fit(w, h);
  }
  fit(w, h) { this.w = w; this.h = h; this.cam.aspect = w / h; /* a phone held sideways: a strip more at the bottom, so the words lie under the feet, not on them */ if (w > h && h < 520) this.cam.setViewOffset(w, h, -w * 0.045, 0, w * 1.09, h * 1.09); else this.cam.clearViewOffset(); this.cam.updateProjectionMatrix(); }
  after(s, f) { this.timers.push({ t: this.t + s, f }); }
  tick(f) { this.ticks.push(f); return f; }
  anim(d, f, done) { const a = { t: 0, d, f, done }; this.anims.push(a); return a; }
  add(o, x, y, z) { if (x !== undefined) o.position.set(x, y, z); this.scene.add(o); return o; }
  glow(col, size, x, y, z, op = 0.8) { const s = new T.Sprite(new T.SpriteMaterial({ map: this.glowTex, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(size); return this.add(s, x, y, z); }
  backdrop(stops) { const m = new T.Mesh(new T.SphereGeometry(60, 24, 16), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, map: tex(4, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); stops.forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); }) })); this.scene.add(m); return m; }
  ground(map, rep, col = '#fff', size = 60) { map.repeat.set(rep, rep); const m = new T.Mesh(new T.PlaneGeometry(size, size), new T.MeshStandardMaterial({ map, color: col, roughness: 0.85 })); m.rotation.x = -PI / 2; m.receiveShadow = true; this.scene.add(m); return m; }
  bits(p, cols, n = 4, pow = 1, g = 1, size = 1) { const c = new T.Color(); for (let i = 0; i < n; i++) { const b = this.bp[this.bi]; b.p.copy(p); b.v.set(rnd(-1.6, 1.6), rnd(0.6, 3), rnd(-1.6, 1.6)).multiplyScalar(pow); b.a.set(rnd(TAU), rnd(TAU), rnd(TAU)); b.w.set(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)); b.life = rnd(2.2, 4); b.s = rnd(0.6, 1.5) * size; b.g = g; this.im.setColorAt(this.bi, c.set(pick(cols))); this.bi = (this.bi + 1) % this.nb; } this.im.instanceColor.needsUpdate = true; }
  confetti(n, y = 3.6) { for (let i = 0; i < n; i++) this.bits(V3(rnd(-4, 4), y + rnd(2), rnd(-2, 2.6)), ['#e8364b', '#f6c445', '#44c55a', '#2a9bd7', '#f39ac0', '#fff'], 1, 0.5, 0.3, 1.5); }
  flushBits(dt) { const m = this.mx || (this.mx = new T.Matrix4()), q = this.qx || (this.qx = new T.Quaternion()), e = this.ex || (this.ex = new T.Euler()), s = this.sx || (this.sx = V3(1, 1, 1)); for (let i = 0; i < this.nb; i++) { const b = this.bp[i]; if (b.life > 0) { b.life -= dt; b.v.y -= 6 * b.g * dt; b.v.multiplyScalar(Math.exp(-1.6 * dt)); b.p.addScaledVector(b.v, dt); if (b.p.y < 0.03) { b.p.y = 0.03; b.v.set(0, 0, 0); b.a.x = PI / 2; } else b.a.addScaledVector(b.w, dt); } m.compose(b.p, q.setFromEuler(e.set(b.a.x, b.a.y, b.a.z)), s.setScalar(b.life > 0 ? b.s * Math.min(1, b.life * 2) : 0)); this.im.setMatrixAt(i, m); } this.im.instanceMatrix.needsUpdate = true; }
  /* where to look. w, h: how much has to be in the picture; pw: how wide on a screen held upright; d: seconds to get there (0: a cut) */
  shot(o, d = 0) { const to = Object.assign({}, { yaw: 0, pitch: 0.16, z: 0, sub: 0.07 }, o), c = this.c, from = Object.assign({}, c); to.pw = to.pw || Math.min(to.w, 4.4); if (this.sa) this.sa.d = this.sa.t = 0, this.anims = this.anims.filter((a) => a !== this.sa); this.drift = 0; if (!d) { Object.assign(c, to); this.sa = null; return; } this.sa = this.anim(d, (k) => { const e = smooth(k); for (const q in to) c[q] = lerp(from[q] ?? to[q], to[q], e); }, () => { this.sa = null; }); }
  /* a voice without words on the screen */
  shout(id) { const [who, , secs] = LINES[id], f = this.folk && this.folk[who]; if (f) f.userData.talk = this.t + secs - 0.1; SND.voice(id, true); }
  say(id, then) { const [who, text, secs] = LINES[id], f = this.folk && this.folk[who]; if (f) f.userData.talk = this.t + secs - 0.25; if (!SND.voice(id)) SND.babble(who || 'KINAN', text); if (who) this.ui.say(who, text, secs + 0.35); if (then) this.after(secs, then); return secs; }
  step(dt) {
    if (this.dead) return; dt = Math.min(dt, 0.05); const sl = this.slow || 1; this.t += dt; const due = this.timers.filter((x) => x.t <= this.t).sort((a, b) => a.t - b.t); for (const x of due) { this.timers.splice(this.timers.indexOf(x), 1); x.f(); if (this.dead) return; }
    for (const a of this.anims.slice()) { a.t += dt * sl; const k = Math.min(1, a.t / a.d); a.f(k, dt); if (k >= 1) { const i = this.anims.indexOf(a); if (i >= 0) this.anims.splice(i, 1); a.done && a.done(); } }
    for (const f of this.ticks) f(dt * sl, this.t); this.flushBits(dt * sl);
    /* the camera is never quite still: it creeps in on whoever is talking */
    this.shake *= Math.exp(-6 * dt); this.drift = (this.drift || 0) + dt; const c = this.c, half = Math.tan(this.cam.fov * PI / 360), p = this.w / this.h, wd = p < 1 ? c.pw : c.w, D = Math.max(c.h / 2 / half, wd / 2 / (half * p)) * (calm ? 1 : 1 - Math.min(0.05, this.drift * 0.008)), k = calm ? 0 : this.shake * 0.25, sw = calm ? 0 : Math.sin(this.t * 0.35) * 0.012, cy = c.y - c.sub * 2 * half * D;
    this.cam.position.set(c.x + Math.sin(c.yaw + sw) * Math.cos(c.pitch) * D + rnd(-k, k), Math.max(0.3, cy + Math.sin(c.pitch) * D + rnd(-k, k)), c.z + Math.cos(c.yaw + sw) * Math.cos(c.pitch) * D); this.cam.lookAt(c.x, cy, c.z);
  }
  draw() { this.r.render(this.scene, this.cam); }
  dispose() { this.dead = true; this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); for (const m of o.material ? [].concat(o.material) : []) { if (m.map) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); if (o.shadow && o.shadow.dispose) o.shadow.dispose(); }); for (const k in GEO) { GEO[k].dispose(); delete GEO[k]; } }
}

/* The box: purple, with a tag from everybody, a gold ribbon and a bow */
function giftBox(S) {
  const W = 1.62, H = 1.16, D = 1.4, e = 0.06, g = new T.Group(), root = new T.Group(), gold = '#f6c445'; root.add(g); root.position.y = H / 2; S.add(root);
  const side = (seed) => pix(36, 26, (c) => { px1(c, '#6a3ab8', 0, 0, 36, 26); px1(c, '#8656d4', 0, 0, 36, 1); px1(c, '#8656d4', 0, 0, 1, 26); px1(c, '#502a90', 35, 0, 1, 26); px1(c, '#502a90', 0, 25, 36, 1); for (let y = 3; y < 24; y += 6) for (let x = 3 + (y % 4); x < 35; x += 6) { px1(c, '#7a48c8', x, y, 2, 2); } px1(c, gold, 15, 0, 6, 26); px1(c, '#ffe58a', 15, 0, 1, 26); px1(c, '#c99a1e', 20, 0, 1, 26); const T5 = [[3, 4, '#e8364b'], [25, 3, '#44c55a'], [5, 15, '#6fc8ff'], [26, 14, '#ffb02e'], [2, 21, '#ff6fae'], [24, 21, '#e8364b']]; for (const [x, y, q] of T5.slice(seed % 2, seed % 2 + 5)) { px1(c, '#1b1220', x - 1, y - 1, 9, 5); px1(c, '#fff6dc', x, y, 7, 3); px1(c, q, x + 1, y + 1, 5, 1); px1(c, gold, x + 3, y - 2, 1, 1); } });
  const inn = std({ color: '#3c1f70' }), wall = (n, w, h, x, z, ry, hx, hz) => { const p = new T.Group(); p.position.set(hx, -H / 2, hz); const b = new T.Mesh(new T.BoxGeometry(w, h, e), [inn, inn, inn, inn, std({ map: side(n) }), inn]); b.castShadow = b.receiveShadow = true; b.position.set(x - hx, H / 2, z - hz); b.rotation.y = ry; p.add(b); g.add(p); return p; };
  const w = { front: wall(0, W, H, 0, D / 2 - e / 2, 0, 0, D / 2), back: wall(1, W, H, 0, -D / 2 + e / 2, PI, 0, -D / 2), right: wall(3, D - e * 2, H, W / 2 - e / 2, 0, PI / 2, W / 2, 0), left: wall(2, D - e * 2, H, -W / 2 + e / 2, 0, -PI / 2, -W / 2, 0) };
  const topT = pix(36, 32, (c) => { px1(c, '#8656d4', 0, 0, 36, 32); px1(c, '#9a6ce4', 0, 0, 36, 1); px1(c, '#6a3ab8', 0, 31, 36, 1); px1(c, gold, 15, 0, 6, 32); px1(c, gold, 0, 13, 36, 6); px1(c, '#ffe58a', 15, 0, 1, 32); px1(c, '#ffe58a', 0, 13, 36, 1); }), rimT = pix(36, 6, (c) => { px1(c, '#8656d4', 0, 0, 36, 6); px1(c, '#9a6ce4', 0, 0, 36, 1); px1(c, '#502a90', 0, 5, 36, 1); px1(c, gold, 15, 0, 6, 6); px1(c, '#ffe58a', 15, 0, 1, 6); });
  const lid = new T.Group(), rim = std({ map: rimT }), lb = new T.Mesh(new T.BoxGeometry(W + 0.16, 0.3, D + 0.16), [rim, rim, std({ map: topT }), inn, rim, rim]); lb.castShadow = lb.receiveShadow = true; lid.add(lb); lid.position.y = H / 2 - 0.02; g.add(lid);
  /* the bow, in fat gold pixels: two loops, a knot and two tails */
  const bow = new T.Group(), gm = std({ color: gold, roughness: 0.5, emissive: '#5a3a00' }), gd = std({ color: '#c99a1e', roughness: 0.6 }); for (const s of [-1, 1]) for (const [x, y, a, b, m] of [[0.36, 0.42, 0.46, 0.12, gm], [0.62, 0.28, 0.12, 0.26, gm], [0.36, 0.13, 0.42, 0.1, gm], [0.36, 0.28, 0.36, 0.2, gd], [0.42, -0.02, 0.3, 0.07, gm]]) { const q = box(a, b, m === gd ? 0.12 : 0.24, m); q.position.set(s * x, y, m === gd ? -0.02 : 0); bow.add(q); } const kn = box(0.26, 0.26, 0.3, std({ color: '#ffe58a', roughness: 0.5 })); kn.position.set(0, 0.26, 0.02); bow.add(kn); bow.position.y = 0.17; lid.add(bow);
  const hole = new T.Mesh(new T.PlaneGeometry(W - 0.14, D - 0.14), new T.MeshBasicMaterial({ map: tex(128, 128, (c) => { const q = c.createRadialGradient(64, 64, 4, 64, 64, 86); q.addColorStop(0, '#fffbe0'); q.addColorStop(0.35, '#ffe07a'); q.addColorStop(0.75, '#f0a224'); q.addColorStop(1, '#9c4d0a'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); }), toneMapped: false })); hole.rotation.x = -PI / 2; hole.position.y = H / 2 - 0.4; hole.visible = false; g.add(hole);
  const beam = new T.Mesh(new T.CylinderGeometry(1.5, 0.8, 5, 32, 1, true), new T.MeshBasicMaterial({ color: '#ffd873', transparent: true, opacity: 0, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, map: tex(4, 64, (c, a, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#000'); q.addColorStop(0.55, '#777'); q.addColorStop(1, '#fff'); c.fillStyle = q; c.fillRect(0, 0, a, h); }) })); beam.material.map.wrapS = beam.material.map.wrapT = T.ClampToEdgeWrapping; beam.position.y = H / 2 + 2.4; beam.visible = false; g.add(beam);
  const B = { root, box: g, lid, bow, w, hole, beam, W, H, D, o: { y: 0 }, lift: 0, vl: 0, tilt: 0, rock: 0, vr: 0, sq: 0, vs: 0, rattle: 0, off: false };
  S.tick((dt, t) => {
    B.vr += (-B.rock * 190 - B.vr * 9) * dt; B.rock += B.vr * dt; B.vs += (-B.sq * 240 - B.vs * 11) * dt; B.sq += B.vs * dt; g.rotation.z = B.rock; g.scale.set(1 - B.sq * 0.5, 1 + B.sq, 1 - B.sq * 0.5); g.position.y = (B.sq * H) / 2; g.position.x = calm ? 0 : rnd(-1, 1) * 0.02 * B.rattle;
    if (!B.off) { B.vl += (-B.lift * 260 - B.vl * 13) * dt; B.lift = Math.max(0, B.lift + B.vl * dt); if (!B.lift && B.vl < 0) B.vl *= -0.2; lid.position.y = H / 2 - 0.02 + B.lift + (B.rattle ? Math.abs(Math.sin(t * 43)) * 0.05 * B.rattle : 0); lid.rotation.z = B.tilt * Math.min(1, B.lift * 5); }
  });
  B.bump = (k = 1) => { B.vs -= 1.6 * k; B.vl = Math.max(B.vl, 0.9 * k); B.tilt = rnd(0.05, 0.12) * (rnd() < 0.5 ? -1 : 1); }; return B;
}
/* the big clock over the fire. It has been stopped at one minute to midnight */
function bigClock(S) {
  const g = new T.Group(), f = new T.Mesh(new T.CircleGeometry(0.72, 40), std({ roughness: 0.7, map: tex(64, 64, (c) => { px1(c, '#f3e7cf', 0, 0, 64, 64); for (let i = 0; i < 12; i++) { const a = i * PI / 6, x = 32 + Math.sin(a) * 25, y = 32 - Math.cos(a) * 25, b = i % 3 ? 1 : 3; px1(c, i ? '#5a3420' : '#c2304a', Math.round(x - b / 2 - 0.5), Math.round(y - b / 2 - 0.5), b + 1, b + 1); } px1(c, '#e0cfa8', 20, 44, 24, 1); }, { pixel: true }) })); g.add(f);
  const r = new T.Mesh(new T.TorusGeometry(0.76, 0.085, 6, 24), std({ color: '#f6c445', roughness: 0.4, emissive: '#3a2400' })); r.castShadow = true; g.add(r); for (const s of [-1, 1]) { const b = box(0.2, 0.2, 0.2, '#f6c445'); b.position.set(s * 0.5, 0.78, 0); g.add(b); }
  const hand = (l, w, c, z) => { const p = new T.Group(), b = box(w, l, 0.04, c); b.position.y = l / 2 - 0.06; p.add(b); p.position.z = z; g.add(p); return p; }, H = hand(0.42, 0.085, '#1b1220', 0.05), M = hand(0.62, 0.06, '#1b1220', 0.09), s = hand(0.6, 0.025, '#e8364b', 0.12), pin = box(0.1, 0.1, 0.08, '#c2304a'); pin.position.z = 0.12; g.add(pin); S.add(g, -3.8, 4.0, -3.72);
  const C = { g, ring: r, mins: -1, stuck: true, sec: -0.4 }; S.tick((dt, t) => { M.rotation.z = -C.mins * PI / 30; H.rotation.z = -C.mins * PI / 360; if (C.stuck) { const k = (t * 1.1) % 1; s.rotation.z = -C.sec - 0.09 * (k < 0.12 ? k / 0.12 : k < 0.3 ? 1 - (k - 0.12) / 0.18 : 0); } else { C.sec += dt * PI * 1.4; s.rotation.z = -C.sec; } if (C.ring_ > 0) { C.ring_ = Math.max(0, C.ring_ - dt * 1.2); g.rotation.z = Math.sin(t * 46) * 0.05 * C.ring_; g.scale.setScalar(1 + 0.07 * C.ring_); } }); return C;
}
/* fireworks behind the glass, in the same pixels as the snow */
function fireworks(S) {
  const F = [], C = ['#ff4a5f', '#ffd04a', '#52dd72', '#6fc8ff', '#ff9ce0'], glow = S.halo; let nx = 0, n = 0; glow.visible = true; S.sky = (g, t) => {
    if (t > nx) { nx = t + rnd(0.2, 0.45); const c = C[n++ % 5]; F.push({ x: n % 2 ? rnd(5, 17) : rnd(23, 35), y: rnd(7, 22), t, c, n: 12, r: rnd(9, 13) }); glow.material.color.set(c); glow.material.opacity = 0.55; }
    px1(g, 'rgba(8,8,34,.62)', 0, 0, 40, 33); glow.material.opacity *= 0.9;
    for (const f of F.slice()) { const a = t - f.t; if (a > 1.3) { F.splice(F.indexOf(f), 1); continue; } const e = 1 - Math.pow(1 - Math.min(1, a / 0.7), 3), dy = a * a * 4; if (a < 0.16) { px1(g, '#fff', f.x - 2 | 0, f.y - 2 | 0, 5, 5); } for (let i = 0; i < f.n; i++) { const q = i / f.n * TAU; if (a > 0.85 && (i + (a * 18 | 0)) % 2) continue; for (const [k, c, z] of [[0.5, f.c, 1], [0.76, f.c, 1], [1, a < 0.55 ? '#fffbe0' : f.c, 2]]) px1(g, c, Math.round(f.x + Math.cos(q) * f.r * e * k), Math.round(f.y + Math.sin(q) * f.r * e * k + dy), z, z); } }
  };
}

/* Everybody, where they stand, and the whole scene second by second */
function theEnding(S, over, hint = true) {
  const nar = S.w < S.h; ROOM.build(S); const P = S.P = giftBox(S), clock = bigClock(S), cz = S.seat.z; S.r.shadowMap.needsUpdate = true;
  const who = (n, x, z, p, y = 0, hat = true) => { const m = puppet(S, n, x, z, p, hat); m.userData.y = m.position.y = y; m.rotation.y = -x * 0.09; return m; };
  const mom = who('mom', -3.15, 0.1, 0.1), chenoa = who('chenoa', -2.35, -1.35, 0.1), kinan = who('kinan', -1.75, 0.55, 0.092, 0, false), robin = who('robin', 1.95, -1.0, 0.108), shad = who('shad', 1.85, 0.75, 0.1), annie = who('annie', 3.25, 0.25, 0.096), gx = nar ? 1.45 : 1.7, gma = who('grandma', -gx, cz, 0.092, 0.66), gpa = who('grandpa', gx, cz, 0.094, 0.7, false), all = [mom, chenoa, kinan, robin, shad, annie, gma, gpa];
  { const c = boxesMesh('crown', CROWNB); c.position.set(0, 15.5, 0); gpa.userData.body.add(c); } mom.userData.cap = mom.userData.body.cap;
  const pet = (n, x, z, y = 0, p = 0.082) => { const m = figure(n, p, false, 3); m.userData.y = y; m.userData.home = [x, z]; return S.add(m, x, y, z); };
  const vader = pet('vader', 0, cz + 0.25, 1.02, 0.09), ginger = pet('ginger', -4.3, 1.0), duchess = pet('duchess', -3.05, 1.55), tux = pet('tuxedo', 2.75, 1.7), hunter = pet('hunter', 4.35, 1.25, 0, 0.088), dog = pet('dog', 0, 0, 0.2, 0.09), pets = [vader, ginger, duchess, tux, hunter]; dog.visible = false; for (const m of [tux, hunter]) m.rotation.y = -0.35; for (const m of [ginger, duchess]) m.rotation.y = 0.3;
  all.concat(pets, dog).forEach((m) => { const q = S.glow; if (all.indexOf(m) > 5 || m === vader) return; const b = new T.Mesh(S.blobG || (S.blobG = new T.PlaneGeometry(1, 1)), S.blobM || (S.blobM = new T.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, map: tex(64, 64, (c) => { const q2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); q2.addColorStop(0, 'rgba(20,6,4,1)'); q2.addColorStop(0.5, 'rgba(20,6,4,.55)'); q2.addColorStop(1, 'rgba(20,6,4,0)'); c.fillStyle = q2; c.fillRect(0, 0, 64, 64); }) }))); b.rotation.x = -PI / 2; b.position.y = 0.028; S.scene.add(b); const r = all.includes(m) ? 1.7 : 1.25; S.tick(() => { b.visible = m.visible; b.position.x = m.position.x; b.position.z = m.position.z + 0.04; b.scale.set(r, r * 0.5, 1); }); });
  /* tails and ears: the pets are never quite still */
  pets.concat(dog).forEach((m, i) => { S.tick((dt, t) => { const q = 1 + Math.sin(t * 2.4 + i * 2) * 0.02; m.scale.y = m.userData.px * q; if (m.userData.happy > t) m.rotation.z = Math.sin(t * 22) * 0.05; else m.rotation.z *= 0.8; }); });
  const topper = boxesMesh('top', TOPB); topper.scale.setScalar(0.1); topper.visible = false; S.add(topper, 0, 0.6, 0); const toque = boxesMesh('toque', TOQUEB); toque.scale.setScalar(0.092); toque.visible = false; S.add(toque, 0, 0, 0);
  const cardM = box(0.62, 0.44, 0.03, std({ map: pix(20, 14, (g) => { px1(g, '#fff6dc', 0, 0, 20, 14); px1(g, '#c2304a', 0, 0, 20, 1); px1(g, '#c2304a', 0, 13, 20, 1); px1(g, '#2f6b3a', 0, 0, 1, 14); px1(g, '#2f6b3a', 19, 0, 1, 14); for (let i = 0; i < 4; i++) px1(g, '#8a7a68', 3, 3 + i * 2, [13, 11, 14, 8][i], 1); }) })); cardM.visible = false; S.add(cardM);
  const scan = new T.Group(), sb = box(0.34, 0.24, 0.12, '#2b2f45'), ss = box(0.24, 0.13, 0.13, new T.MeshBasicMaterial({ color: '#52ff8a' })), sh = box(0.1, 0.22, 0.1, '#8a8a98'); sh.position.y = -0.2; scan.add(sb, ss, sh); S.add(scan, 2.6, 0.95, 0.75); const ray = new T.Mesh(new T.PlaneGeometry(1.9, 0.06), new T.MeshBasicMaterial({ color: '#7dffa8', transparent: true, opacity: 0.9, blending: T.AdditiveBlending, depthWrite: false, fog: false })); ray.visible = false; S.add(ray, 0, 0.6, 0.83); const flash = S.glow('#ffe08a', 0.1, 0, 1.5, 0.3, 1); flash.visible = false; S.halo = S.glow('#ffd04a', 5.5, 0, 3.75, -4.2, 0); S.halo.visible = false;
  const lamp = S.spare; lamp.position.set(0, 2.1, 0.4); S.folk.KINAN = kinan;
  const at = (s, f) => S.after(s, f), jump = (m, h = 0.35, d = 0.38) => { if (m.userData.air > S.t) return; m.userData.air = S.t + d; hop(S, m, h, d); }, cheer = (h, gap = 0.05) => all.forEach((m, i) => at(i * gap, () => jump(m, h))), face = (m, x) => { const a = m.rotation.y, b = clamp((x - m.position.x) * 0.16, -0.5, 0.5); S.anim(0.25, (k) => { m.rotation.y = lerp(a, b, k); }); };
  const walk = (m, x, z, d, done) => { const a = m.position.x, b = m.position.z, y = m.userData.y || 0, legs = m.userData.legs; if (legs) m.userData.walk = 1; m.userData.air = S.t + d; S.anim(d, (k) => { m.position.x = lerp(a, x, k); m.position.z = lerp(b, z, k); if (!legs) m.position.y = y + Math.abs(Math.sin(k * d * 9)) * 0.16; }, () => { if (legs) m.userData.walk = 0; m.position.y = y; m.userData.air = 0; done && done(); }); };
  const A = 3.5, wide = { x: 0, y: 1.6, z: 0.3, w: 10.6, h: 4.9, pw: 6.8, pitch: 0.17 };
  S.tapped = (m) => { if (m.userData.legs) { jump(m, 0.4); SND.boing(); } else { m.userData.happy = S.t + 0.8; jump(m, 0.3); m === dog || m === hunter ? SND.bark() : SND.tone(560, 0.22, 0.12, 'sawtooth', 0, 900); } }; S.tappable = all.concat(pets, dog);

  /* hint: 'only' (the New Year's Eve special's opening, 2026-12-25): none of the Christmas scene, only the last seconds, from a room where he already has his top hat on */
  if (hint === 'only') { P.root.visible = false; topper.visible = true; topper.position.set(0, 14.9, 0); topper.scale.setScalar(1); kinan.userData.body.add(topper); dog.visible = true; dog.userData.y = 0; dog.position.set(-0.75, 0, 1.65); SND.music('deck', 104); SND.lv = 0; newYearHint(S, { mom, kinan, dog, vader, topper, lamp, clock, face, jump }, at, over); S.length = HINT_SECS; return; }
  /* 0: the window. The gray truck has made it to Edmonton */
  S.shot({ x: 0.3, y: 3.5, z: -4.4, w: 5.2, h: 2.9, pw: 3.2, yaw: 0.1, pitch: 0.03, sub: 0 }); S.shot({ x: 0.2, y: 3.45, z: -4.4, w: 4.1, h: 2.4, pw: 2.7, yaw: 0.04, pitch: 0.03, sub: 0 }, 3.3); S.anim(1.7, (k) => { S.truck = 1 - (1 - k) * (1 - k); }, () => { SND.tone(392, 0.12, 0.12, 'square', 0); SND.tone(392, 0.2, 0.12, 'square', 0.18); }); at(0.35, () => S.ui.title(WORDS.place, 2.9));
  /* and the clock, stopped */
  at(A, () => S.shot({ x: -3.6, y: 3.7, z: -3.7, w: 3.4, h: 2.3, pw: 2.6, yaw: 0.2, pitch: 0.04, sub: 0 })); SND.music('deck', 104); SND.lv = 0; for (let i = 0; i < 3; i++) at(A + 0.35 + i * 0.91, () => SND.tick()); at(A + 0.5, () => S.shot({ x: -3.5, y: 3.4, z: -3.6, w: 4.6, h: 3, pw: 3.4, yaw: 0.14, pitch: 0.05, sub: 0 }, 2.2));
  at(A + 2.4, () => { S.shot(wide, 2); S.ui.title(WORDS.first, 2.6); });
  /* 1: Annie has scanned it */
  let t0 = A + 4.9; const Q = (s, f) => at(t0 + s, f);
  Q(-0.6, () => { walk(annie, 2.75, 0.85, 0.5); shad.userData.away = 1; walk(shad, 1.95, -0.05, 0.5); walk(robin, 3.15, -1.0, 0.5); scan.visible = false; at(0.5, () => { scan.visible = true; scan.position.set(2.0, 0.98, 1.25); SND.pop(); }); });
  Q(0, () => { S.say('annie'); S.shot({ x: 1.3, y: 1.25, z: 0.7, w: 6.4, h: 3.1, pw: 4.4, yaw: 0.16, pitch: 0.13 }, 1.1); }); Q(1.5, () => jump(kinan)); Q(3.1, () => [mom, chenoa, shad, robin].forEach((m, i) => at(i * 0.12, () => jump(m, 0.2))));
  Q(5.0, () => { SND.beep(4); ray.visible = true; S.anim(1.5, (k) => { ray.position.y = 0.15 + 1.1 * (0.5 - 0.5 * Math.cos(k * TAU * 1.5)); ray.material.opacity = 0.9 * Math.sin(Math.min(1, k * 4) * PI / 2) * (k > 0.9 ? (1 - k) * 10 : 1); }, () => { ray.visible = false; }); S.shot({ x: 0.85, y: 1.1, z: 0.7, w: 5.4, h: 2.75, pw: 4, yaw: 0.12, pitch: 0.14 }, 0.9); });
  Q(8.7, () => { S.shot({ x: 0, y: 1.5, z: cz, w: 4.4, h: 2.05, pw: 3, yaw: 0.05, pitch: 0.34 }); }); Q(9.4, () => { vader.userData.happy = S.t + 0.5; jump(vader, 0.12, 0.3); SND.tone(560, 0.2, 0.14, 'sawtooth', 0, 900); SND.tone(900, 0.28, 0.12, 'sawtooth', 0.18, 480); });
  /* 2: he is allowed to shake it */
  t0 = A + 15.7; Q(-0.2, () => { scan.visible = false; S.shot({ x: -1.5, y: 1.2, z: 0.6, w: 6.2, h: 3, pw: 4.4, yaw: -0.14, pitch: 0.12 }); face(mom, 0); }); Q(0, () => S.say('mom')); Q(0.8, () => { walk(kinan, -1.28, 1.0, 0.45); }); Q(1.9, () => { SND.rattle(); SND.thud(0.6); });
  for (let i = 0; i < 5; i++) Q(1.9 + i * 0.24, () => { P.vr += (i % 2 ? -1 : 1) * 3.2; P.bump(0.5); SND.rattle(); jump(kinan, 0.12, 0.2); });
  Q(3.5, () => { P.bump(2.2); SND.bark(); S.shake = 0.12; walk(kinan, -1.75, 1.0, 0.3); cheer(0.18, 0.02); });
  /* 3: it barks */
  t0 = A + 19.9; Q(-0.1, () => { S.shot({ x: 0.95, y: 1.25, z: 0.3, w: 6.2, h: 3.1, pw: 4.6, yaw: 0.12, pitch: 0.13 }); walk(robin, 2.15, 0.35, 0.4); walk(shad, 3.0, -0.75, 0.4); walk(annie, 3.75, 0.55, 0.4); }); Q(0, () => S.say('dad')); for (const [s, k] of [[1.3, 1.2], [1.62, 0.8], [3.55, 1.8], [4.6, 2.4]]) Q(s, () => { P.bump(k); P.vr += rnd(-2, 2); S.anim(0.26, (q) => { P.root.position.y = P.H / 2 + Math.sin(q * PI) * 0.16 * k; }); SND.thud(0.4 + k * 0.2); if (k > 1) SND.bark(); }); Q(4.75, () => { cheer(0.22, 0.03); SND.drum(4, 0.08); SND.burst(0.25, 5200, 0.3, 'highpass', 0.34); });
  /* 4: the ribbon, one breath, and out */
  t0 = A + 25.1; Q(0, () => { S.shot({ x: -0.2, y: 1.75, z: 0.4, w: 7.6, h: 3.9, pw: 5, yaw: -0.05, pitch: 0.17, sub: 0 }, 0.9); walk(kinan, -1.35, 1.0, 0.3); walk(robin, 2.6, -0.4, 0.4); }); Q(0.55, () => { SND.burst(0.3, 2600, 0.5); for (let i = 0; i < 3; i++) at(i * 0.16, () => { jump(kinan, 0.08, 0.14); P.bow.rotation.z = (i % 2 ? -1 : 1) * 0.16; P.bump(0.6); }); });
  Q(1.15, () => { SND.pop(); S.bits(V3(0, 1.8, 0.4), ['#f6c445', '#ffe58a', '#fff'], 16, 1.2); P.bow.rotation.z = 0; P.rattle = 1; SND.drum(12, 0.07); SND.hush(true); }); Q(2.05, () => { P.rattle = 0; P.vl = P.lift = 0; all.forEach((m) => { m.userData.air = 0; }); });
  Q(2.75, () => {
    P.off = true; P.hole.visible = P.beam.visible = flash.visible = true; SND.boom(); SND.pop(); SND.crack(); SND.whistle(true); SND.fanfare(); SND.hush(false); S.shake = 0.4; P.vs = 5; for (const n in P.w) { const g = P.w[n], ax = n === 'front' || n === 'back' ? 'x' : 'z', s = n === 'front' || n === 'left' ? 1 : -1; S.anim(0.5, (k) => { g.rotation[ax] = s * 0.13 * Math.sin(k * PI) * (1 - k * 0.5); }); }
    for (let i = 0; i < 3; i++) at(i * 0.08, () => S.bits(V3(0, 1.5, 0), ['#ffd95a', '#fff3b0', '#fff', '#ffb52e'], 30, 2.4)); const y = P.lid.position.y; S.anim(1.15, (k) => { P.lid.position.set(k * 2.35, y + 5.4 * k - 6.55 * k * k, -k * 1.45); P.lid.rotation.set(-k * PI * 2, 0, -k * PI * 4 + 0.0); }, () => { P.lid.rotation.set(0, 0.3, 0); P.lid.position.y = -P.H / 2 + 0.16; SND.thud(0.8); });
    S.anim(3.2, (k) => { const v = k < 0.06 ? k / 0.06 : lerp(1, 0.06, smooth((k - 0.06) / 0.94)); P.beam.material.opacity = 0.55 * v; lamp.intensity = 34 * v; }); S.anim(0.7, (k) => { flash.scale.setScalar(0.1 + 5.2 * Math.sin(k * PI)); }, () => { flash.visible = false; }); cheer(0.5, 0.02);
    /* out he comes, in slow motion */
    dog.visible = true; dog.scale.x = -dog.userData.px; S.slow = calm ? 1 : 0.5; at(1.0, () => { S.slow = 1; }); SND.bark(); S.anim(0.95, (k) => { dog.position.set(lerp(0, -0.35, k), lerp(0.7, 0, k) + 2.0 * Math.sin(k * PI) * (1 - k * 0.15), lerp(0, 1.75, k)); dog.rotation.x = -0.35 * Math.sin(k * PI); dog.rotation.z = Math.sin(k * TAU) * 0.4; }, () => { dog.userData.y = 0; dog.rotation.x = 0; dog.position.y = 0; SND.thud(0.6); S.shake = 0.1; S.bits(V3(-0.35, 0.1, 1.75), ['#fff', '#ffd95a'], 8, 0.8); dog.userData.happy = S.t + 5; });
  });
  /* 5: him too?! */
  t0 = A + 29.5; Q(0, () => { S.say('kinan'); S.shot({ x: -0.95, y: 0.95, z: 1.2, w: 5.4, h: 2.5, pw: 3.5, yaw: -0.1, pitch: 0.14, sub: 0.1 }, 0.5); jump(kinan, 0.4); }); Q(0.5, () => SND.bark()); Q(1.45, () => jump(kinan, 0.3)); Q(2.2, () => walk(dog, -0.75, 1.65, 0.3)); Q(2.85, () => { for (let i = 0; i < 5; i++) at(i * 0.4, () => jump(kinan, 0.12, 0.25)); }); Q(3.9, () => { S.shot(Object.assign({}, wide, { w: 9.6, h: 4.4 }), 1.2); vader.userData.happy = S.t + 1; });
  /* 6: and under the dog, a hat */
  t0 = A + 34.9; Q(-0.5, () => { walk(robin, 3.3, -1.1, 0.4); walk(shad, 1.75, 0.75, 0.45); }); Q(0, () => {
    S.say('shad'); S.shot({ x: 0.6, y: 1.72, z: 0.4, w: 6.6, h: 3.75, pw: 4.4, yaw: 0.1, pitch: 0.1 }, 0.9); SND.sparkle(); topper.visible = true; S.anim(1.5, (k) => { topper.position.set(0, lerp(0.5, 1.95, smooth(k)), 0.1); topper.rotation.y = k * TAU; }); lamp.intensity = 14; S.anim(3, (k) => { P.beam.material.opacity = 0.04 + 0.34 * Math.sin(k * PI); }, () => { S.anim(0.6, (k) => { P.beam.material.opacity = 0.04 * (1 - k); }, () => { P.beam.visible = false; }); });
  });
  Q(1.5, () => { S.anim(1.75, (k) => { topper.position.y = 1.95 + Math.sin(k * TAU) * 0.08; topper.rotation.y = Math.sin(k * TAU) * 0.3; }); for (let i = 0; i < 5; i++) at(i * 0.32, () => S.bits(topper.position.clone().add(V3(rnd(-0.6, 0.6), rnd(0, 1), 0.3)), ['#ffd95a', '#fff', '#9fb4ff'], 3, 0.3, 0.3, 0.7)); });
  /* it turns over in the air and lands on him */
  Q(3.3, () => { S.shot({ x: -0.95, y: 1.45, z: 1.0, w: 5.8, h: 3.1, pw: 3.8, yaw: -0.08, pitch: 0.12 }, 0.7); SND.whistle(false, 0.1); const a = topper.position.clone(), k0 = kinan.position.clone(), hy = kinan.userData.px * 14.9; S.anim(0.7, (k) => { topper.position.set(lerp(a.x, k0.x, k), lerp(a.y, hy, k) + Math.sin(k * PI) * 0.75, lerp(a.z, k0.z, k)); topper.rotation.z = k * TAU; topper.scale.setScalar(lerp(0.1, kinan.userData.px, k)); }, () => { topper.removeFromParent(); topper.rotation.set(0, 0, 0); topper.position.set(0, 14.9, 0); topper.scale.setScalar(1); kinan.userData.body.add(topper); SND.boing(); SND.sparkle(); jump(kinan, 0.3); S.bits(V3(k0.x, hy + 0.6, k0.z), ['#ffd95a', '#fff', '#9fb4ff'], 14, 0.8, 0.6, 0.8); }); });
  /* 7: Mom has a hat too */
  t0 = A + 39.6; Q(-0.3, () => { S.shot({ x: -1.75, y: 1.75, z: 0.9, w: 6, h: 4, pw: 3.9, yaw: -0.1, pitch: 0.1 }, 0.5); walk(mom, -2.55, 0.62, 0.7, () => face(mom, 3)); }); Q(0, () => S.say('toque')); Q(2.1, () => {
    toque.visible = true; const px = kinan.userData.px, a = mom.position.clone(), k0 = kinan.position.clone(), hy = px * 23.4; SND.whistle(true, 0.08); S.anim(0.55, (k) => { toque.position.set(lerp(a.x + 0.5, k0.x, k), lerp(1.3, hy, k) + Math.sin(k * PI) * 0.6, lerp(a.z + 0.3, k0.z, k)); toque.scale.setScalar(px); toque.rotation.z = (1 - k) * 0.8; }, () => { toque.removeFromParent(); toque.position.set(0, 23.4, 0); toque.scale.setScalar(1); toque.rotation.set(0, 0, 0); kinan.userData.body.add(toque); SND.pop(); SND.boing(); const b = kinan.userData.body; S.anim(0.3, (k) => { kinan.scale.y = kinan.userData.px * (1 - 0.14 * Math.sin(k * PI)); }); at(0.35, () => { [shad, robin, annie, chenoa, gma, gpa].forEach((m, i) => at(i * 0.05, () => jump(m, 0.2, 0.3))); SND.cheer(); }); });
  });
  /* 8: the card */
  t0 = A + 43.6; Q(-0.25, () => { cardM.visible = true; cardM.position.set(kinan.position.x + 0.5, 0.75, kinan.position.z + 0.45); cardM.rotation.x = -0.2; S.shot({ x: nar ? -1.4 : 0.1, y: nar ? 2.9 : 1.75, z: 0.9, w: 7.4, h: 4, pw: 4.2, yaw: -0.05, pitch: 0.1 }, 1); }); Q(0, () => { S.ui.card(WORDS.card); SND.sparkle(); SND.music('auld', 126); SND.lv = 0; }); Q(0.5, () => { S.say('card'); kinan.userData.talk = S.t + 6; });
  /* 9: midnight. The tune gets to its high note as the hand gets to twelve */
  const MID = t0 + 0.1 + 17 * 60 / 126; at(MID - 1.45, () => { S.ui.card(null); S.shot({ x: -3.7, y: 3.85, z: -3.7, w: 3.6, h: 2.3, pw: 2.7, yaw: 0.16, pitch: 0.03, sub: 0 }); cardM.visible = false; clock.stuck = false; for (let i = 0; i < 4; i++) at(i * 0.32, () => SND.tick(1.4)); S.anim(1.3, (k) => { clock.mins = -1 + k; }); });
  at(MID, () => { clock.mins = 0; clock.ring_ = 1; SND.bong(); S.shake = 0.08; SND.lv = 3; SND.mv = 0.85; SND.hush(false); }); at(MID + 0.5, () => {
    fireworks(S); S.shot({ x: 0, y: 3.72, z: -4.4, w: 5.4, h: 3, pw: 3.4, yaw: -0.05, pitch: 0.02, sub: 0 }); at(1.45, () => { S.shot({ x: 0.1, y: 2.0, z: 0.9, w: 9, h: 4.6, pw: 5.8, pitch: 0.1, sub: 0.02 }); S.shot({ x: 0.1, y: 2.05, z: 0.9, w: 11.2, h: 5.5, pw: 7, pitch: 0.12, sub: 0.04 }, 5); }); S.ui.title(WORDS.wish, hint ? 5.6 : 8, true); SND.cheer(); SND.boom(0.6); S.confetti(150); lamp.position.set(0, 3.2, -2.2); lamp.distance = 14;
    if (nar) { walk(kinan, -0.35, 1.7, 0.5); walk(mom, -1.75, 1.2, 0.5); walk(shad, 1.2, 1.3, 0.5); walk(annie, 2.45, 0.6, 0.5); walk(robin, 1.5, -0.9, 0.5); walk(chenoa, -2.45, -0.4, 0.5); } else { walk(kinan, -0.35, 1.5, 0.5); walk(mom, -2.3, 1.05, 0.5); walk(shad, 1.2, 1.1, 0.5); walk(annie, 2.7, 0.95, 0.5); walk(robin, 4.05, 0.55, 0.5); walk(chenoa, -3.7, 0.55, 0.5); } const dx = nar ? -1.0 : -1.1; walk(dog, dx, 2.25, 0.5); for (const m of [robin, annie]) m.userData.legs && at(0.6, () => face(m, 0)); { const wp = toque.getWorldPosition(V3(0, 0, 0)), ts = dog.userData.px * 0.46; toque.removeFromParent(); S.add(toque, wp.x, wp.y, wp.z); S.anim(0.8, (k) => { toque.position.set(lerp(wp.x, dx - 0.4, k), lerp(wp.y, dog.userData.px * 7.9, k) + Math.sin(k * PI) * 0.7, lerp(wp.z, 2.3, k)); toque.scale.setScalar(lerp(kinan.userData.px, ts, k)); toque.rotation.z = k * TAU; }, () => { toque.removeFromParent(); const q = 1 / dog.userData.px; toque.position.set(4.5, 7.9, 0); toque.scale.set(ts * q, ts * q, ts * q); toque.rotation.set(0, 0, 0); dog.add(toque); SND.boing(); }); }
    P.beam.visible = false; walk(hunter, nar ? 0.95 : 0.6, 2.35, 0.7); for (let i = 0; i < (hint ? 8 : 11); i++) at(0.6 + i * 0.62, () => { const m = [kinan, mom, shad, annie, dog, chenoa, robin, hunter, gpa, gma, ginger, vader, kinan, tux, shad, mom, duchess, dog]; for (let k = 0; k < 4; k++) { const q = m[(i * 4 + k) % m.length]; if (!q.userData.legs) q.userData.happy = S.t + 0.6; at(k * 0.09, () => jump(q, rnd(0.2, 0.42))); } S.confetti(14); });
    let nx = 0; S.tick((dt, t) => { if (S.quiet) return; if (t > nx) { nx = t + rnd(0.35, 0.7); lamp.color.set(pick(['#ff6a7a', '#ffd04a', '#7dff9a', '#7fc8ff', '#ff9ce0'])); lamp.intensity = 30; SND.boom(0.16); SND.burst(0.5, 3400, 0.09, 'bandpass', 0.05); } lamp.intensity *= Math.exp(-3.2 * dt); });
  }); at(MID + 1.75, () => { clock.ring_ = 0.8; SND.bong(); }); at(MID + 3.5, () => { clock.ring_ = 0.8; SND.bong(); }); at(MID + 4.3, () => S.shout('proud'));
  if (!hint) { at(MID + 7.6, () => S.ui.dark(1)); at(MID + 8.5, over); S.length = MID + 8.5; return; }
  const H0 = MID + 6.4; newYearHint(S, { mom, kinan, dog, vader, topper, lamp, clock, face, jump }, (s, f) => { if (S.t >= H0 - 0.02) at(s, f); else at(H0 + s, f); }, over); S.length = H0 + HINT_SECS;
}

/* The curtain, the words and the skip button, and one promise: `over` is called exactly once, whatever happens. */
const CSS = `.xe{position:absolute;inset:0;overflow:hidden;background:#07040d;color:#fff;font-family:'Pixelify Sans',var(--display,monospace),monospace;z-index:9000;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.xe.xe-top{position:fixed}.xe canvas.xe-gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.xe i{position:absolute;left:0;right:0;height:var(--bar,0px);background:#07040d;pointer-events:none}.xe i:first-of-type{top:0}.xe i:last-of-type{bottom:0}
.xe-say{position:absolute;left:50%;bottom:calc(var(--bar,0px) + 8px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(680px,calc(100% - 24px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));box-sizing:border-box;background:rgba(18,9,28,.9);border:3px solid #f6c445;border-radius:10px;padding:8px 14px;font-size:clamp(16px,2.6vmin + 6px,24px);line-height:1.28;text-align:center;pointer-events:none}
.xe-say b{color:#ffd95a;font-weight:600;margin-right:.35em}
.xe-title{position:absolute;left:0;right:0;bottom:calc(var(--bar,0px) - 1px);background:linear-gradient(rgba(7,4,13,0),rgba(7,4,13,.82) 62%);text-align:center;font-weight:700;font-size:clamp(24px,7vmin,58px);line-height:1.1;padding:1.1em 16px calc(5vmin + env(safe-area-inset-bottom,0px));text-shadow:0 3px 0 #5a1030,0 0 18px rgba(0,0,0,.8);pointer-events:none;color:#fff3c4;animation:xe-in .5s ease-out both}.xe-title.big{font-size:clamp(30px,9.4vmin,78px);color:#ffd95a}
.xe-card{position:absolute;top:47%;transform:translateY(-50%) rotate(-1.6deg);background:#fff6dc;color:#3a1a22;border:5px solid #c2304a;outline:4px solid #2f6b3a;outline-offset:-12px;border-radius:6px;font-family:'Pixelify Sans',var(--display,monospace),monospace;box-shadow:0 14px 40px rgba(0,0,0,.55);box-sizing:border-box;padding:clamp(18px,4.4vmin,34px) clamp(20px,5vmin,38px);line-height:1.38;font-size:clamp(16px,2.5vmin + 6px,24px);animation:xe-card .55s cubic-bezier(.2,1.3,.4,1) both;pointer-events:none}.xe-card b{color:#a3122b;font-weight:600}
.xe.wide .xe-card{right:calc(5% + env(safe-area-inset-right,0px));width:min(46%,560px)}.xe.tall .xe-card{left:6%;right:6%;top:26%}
.xe-skip{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));min-width:64px;min-height:44px;padding:0 16px;font:600 18px 'Pixelify Sans',var(--display,monospace),monospace;color:#fff;background:rgba(18,9,28,.72);border:2px solid rgba(255,255,255,.55);border-radius:10px;cursor:pointer;touch-action:manipulation}.xe-skip:focus-visible{outline:3px solid #ffd95a;outline-offset:2px}
.xe-dark{position:absolute;inset:0;background:#07040d;opacity:1;transition:opacity .8s linear;pointer-events:none}
@keyframes xe-in{from{opacity:0;transform:translateY(14px)}}@keyframes xe-card{from{opacity:0;transform:translateY(40%) rotate(5deg)}}
@media (prefers-reduced-motion:reduce){.xe-title,.xe-card{animation:none}}`;

function play(o, over, box) {
  const host = o.host || document.body, D = document, mk = (t, c, p = box) => { const e = D.createElement(t); if (c) e.className = c; p.appendChild(e); return e; };
  let R = null, S = null, raf = 0, last = 0, ended = false, sayT = 0, titT = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), pace = { t: 0, n: 0, bad: 0 }, W = 0, H = 0;
  const gl = mk('canvas', 'xe-gl'), b1 = mk('i'), b2 = mk('i'), say = mk('div', 'xe-say'), title = mk('div', 'xe-title'), dark = mk('div', 'xe-dark'), skip = mk('button', 'xe-skip'); skip.type = 'button'; skip.textContent = o.skipLabel || 'Skip'; say.setAttribute('aria-live', 'polite'); say.hidden = title.hidden = true; b1.setAttribute('aria-hidden', 'true'); b2.setAttribute('aria-hidden', 'true'); dark.style.zIndex = 1; skip.style.zIndex = 2; let card = null;
  const ui = {
    say(who, text, secs) { say.textContent = ''; const b = D.createElement('b'); b.textContent = who + ':'; say.append(b, text); say.hidden = false; sayT = S.t + secs; },
    title(t, secs, big) { title.hidden = true; title.className = 'xe-title' + (big ? ' big' : ''); title.textContent = t; void title.offsetWidth; title.hidden = false; titT = S.t + secs; },
    card(html) { if (card) { card.remove(); card = null; } if (html) { say.hidden = true; card = D.createElement('div'); card.className = 'xe-card'; card.innerHTML = html; box.insertBefore(card, dark); } },
    dark(v) { dark.style.opacity = v; }
  };
  const size = () => { const w = box.clientWidth || window.innerWidth, h = box.clientHeight || window.innerHeight; if (!w || !h) return; W = w; H = h; box.classList.toggle('wide', w >= h); box.classList.toggle('tall', w < h); if (R) { R.setPixelRatio(dpr); R.setSize(w, h, false); } if (S) S.fit(w, h); };
  const lost = (e) => { e.preventDefault(); finish('failed'); }, vis = () => { if (D.hidden) SND.hush1(); last = 0; }, key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish('skipped'); } else if (/^(Enter| |Arrow.*)$/.test(e.key) || e.code === 'Space') { if (e.target !== skip) e.stopPropagation(); } };
  function finish(how) {
    if (ended) return; ended = true; cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('orientationchange', size); D.removeEventListener('visibilitychange', vis); window.removeEventListener('keydown', key, true); gl.removeEventListener('webglcontextlost', lost); try { ro && ro.disconnect(); } catch (e) { /* fine */ }
    try { SND.end(); } catch (e) { /* silent already */ } try { if (S) S.dispose(); } catch (e) { /* the page is going anyway */ } try { if (R) { R.dispose(); R.forceContextLoss(); } } catch (e) { /* fine */ } S = R = null; box.remove(); over(how);
  }
  const fail = (e) => { if (window.console && !ended) console.warn('XmasEnding: ' + (e && e.stack || e)); finish('failed'); };
  let ro = null; try { ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(box); } catch (e) { ro = null; }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', size); D.addEventListener('visibilitychange', vis); window.addEventListener('keydown', key, true); gl.addEventListener('webglcontextlost', lost); skip.addEventListener('click', (e) => { e.stopPropagation(); finish('skipped'); });
  /* touches stay in here: the game underneath must not jump. A touch on somebody makes them hop */
  for (const n of ['pointerdown', 'pointerup', 'pointermove', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) box.addEventListener(n, (e) => { e.stopPropagation(); if ((n === 'touchmove' || n === 'contextmenu') && e.cancelable) e.preventDefault(); }, { passive: false });
  gl.addEventListener('pointerdown', (e) => {
    if (!S) return; const r = gl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = 1 - (e.clientY - r.top) / r.height * 2, q = V3(0, 0, 0); let best = null, bd = 0.2; for (const m of S.tappable || []) { if (!m.visible) continue; m.getWorldPosition(q); q.y += m.userData.legs ? 1 : 0.4; q.project(S.cam); const d = Math.hypot((q.x - x) * r.width / r.height, q.y - y) / (m.userData.legs ? 1.5 : 1); if (d < bd) { bd = d; best = m; } }
    if (best) S.tapped(best); const p = V3(x, y, 0.5).unproject(S.cam).sub(S.cam.position).normalize().multiplyScalar(5).add(S.cam.position); S.bits(p, ['#ffd95a', '#fff', '#ff9ce0'], 5, 0.4, 0.5, 0.6);
  });
  /* a phone that can't keep up gets less to draw, a step at a time: a smaller picture first, then shadows drawn less often, then smaller again */
  let step = 0, fr = 0; const lighter = () => { if (!S || step > 4) return; step++; if (dpr > 1.3) { dpr = Math.max(1, dpr - 0.5); size(); return; } if (step < 3) step = 3; if (step === 3) S.light = 4; else if (step === 4) { S.light = 10; dpr = 0.8; size(); } else { dpr = 0.62; size(); } };
  const loop = (t) => {
    if (ended) return; raf = requestAnimationFrame(loop); const dt = last ? (t - last) / 1000 : 0.016; last = t; if (D.hidden) return;
    try { for (let left = Math.min(dt, 0.4); left > 0.0005; left -= 0.05) { S.step(Math.min(left, 0.05)); if (ended) return; } /* a slow phone keeps up with the voices */ if (!say.hidden && S.t > sayT) say.hidden = true; if (!title.hidden && S.t > titT) title.hidden = true; if (S.light) { R.shadowMap.autoUpdate = false; if (fr++ % S.light === 0) R.shadowMap.needsUpdate = true; } S.draw(); } catch (e) { return fail(e); }
    if (dt < 0.4) { pace.t += dt; pace.n++; if (pace.t >= 1.5) { const f = pace.n / pace.t; pace.t = pace.n = 0; if (f < 26) { if (++pace.bad > (f < 16 ? 0 : 1)) { pace.bad = 0; lighter(); } } else pace.bad = 0; } }
  };
  (async () => {
    size(); SND.wake(o.audio, o.sound !== false);
    R = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; size();
    const clips = Object.keys(LINES).map((k) => SND.load(k, o.clip ? o.clip(LINES[k][0] || 'KINAN', LINES[k][1]) || '' : (o.audioBase || 'audio/') + LINES[k][3] + '.mp3').catch(() => { /* this one gets mumbled */ })), nap = (ms) => new Promise((r) => setTimeout(r, ms)); await nap(30); if (ended) return;
    S = new Scene(R, W, H, ui); theEnding(S, () => finish('done'), o.hint === 'only' ? 'only' : o.hint !== false); await nap(0); if (ended) return;
    /* everything is drawn once behind the curtain, so the phone has nothing left to prepare in the middle of the scene */
    S.step(0.001); const hid = [], fc = []; S.scene.traverse((q) => { if (q.isLight) return; if (!q.visible) { q.visible = true; hid.push(q); } if (q.frustumCulled) { q.frustumCulled = false; fc.push(q); } }); if (R.compileAsync && R.extensions.has('KHR_parallel_shader_compile')) await Promise.race([R.compileAsync(S.scene, S.cam), nap(3000)]); if (ended) return; S.draw(); hid.forEach((q) => { q.visible = false; }); fc.forEach((q) => { q.frustumCulled = true; });
    await Promise.race([Promise.all(clips), nap(3500)]); if (ended) return; clearTimeout(late); size(); dark.style.opacity = 0; if (o.onStart) try { o.onStart(); } catch (e) { /* theirs */ } raf = requestAnimationFrame(loop);
  })().catch(fail);
  /* a phone that has not got it going after 15 seconds goes back to the game */
  const late = setTimeout(() => { if (!raf) fail('too slow to start'); }, 15000);
  box.__xe = { get stage() { return S; }, ui, lighter }; return { stop: () => finish('skipped') };
}

return { play, CSS };
}
let made = 0;
function playIt(o) {
  o = o || {}; if (running) running.stop(); let told = false, inner = null, stopped = false; const box = document.createElement('div'), host = o.host || document.body, me = { stop: () => { if (inner) inner.stop(); else { stopped = true; end('skipped'); } } }, st = document.createElement('style'), back = document.activeElement;
  const end = (how) => { if (told) return; told = true; clearTimeout(slow); st.remove(); box.remove(); if (running === me) running = null; try { if (back && back.focus && back.isConnected) back.focus({ preventScroll: true }); } catch (e) { /* fine */ } if (o.onDone) o.onDone(how); };
  /* the 3D code has 10 seconds to arrive */
  const slow = setTimeout(() => { if (!inner) { stopped = true; end('failed'); } }, 10000); running = me; box.className = 'xe' + (host === document.body ? ' xe-top' : ''); box.style.cssText = 'background:#07040d;inset:0;position:' + (host === document.body ? 'fixed' : 'absolute'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'The Christmas ending'); host.appendChild(box); made++;
  load(o.three).then((T) => { if (stopped || told) return; const m = make(T); st.textContent = m.CSS; document.head.appendChild(st); inner = m.play(o, end, box); }).catch((e) => { stopped = true; if (window.console) console.warn('XmasEnding: ' + (e && e.message || e)); end('failed'); });
  return me;
}
window.XmasEnding = { play: playIt, prepare: (o) => load(o && o.three).then(() => true, () => false), get playing() { return !!running; } };
})();
