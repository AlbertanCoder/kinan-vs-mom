/* ============================================================================
   THE CHRISTMAS OPENING (before Christmas 1, "Snow day in Saskatoon"): an 84 second scene, the twin of xmas-ending.js: the same flat pixel people, on their own street, with depth.

     XmasOpening.play({
       host,                    // the element to cover (default: the whole window)
       three: 'path/three.min.js' or the path of three.module.js, or an already loaded THREE (r159/r160)
       clip: (who, text) => url // where a line's recording is; default: audioBase + '<hash>.mp3'
       audioBase: 'audio/talk/',
       audio: AudioSys.ctx,     // the game's own AudioContext, so an iPhone that already plays sound plays this too (optional)
       sound: true,             // false: silent, words only
       onStart: () => {},       // the picture is up
       onDone: (how) => {}      // ALWAYS called, exactly once: 'done', 'skipped' or 'failed' (no 3D, no file, too slow: carry on with the talk bubbles)
     })                         // gives back { stop() }
     XmasOpening.prepare({ three })   // optional: fetch the 3D code early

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
  snowman: { map: {"w": "#f8fbff", "b": "#b9cbe2", "e": "#1b1220", "o": "#ff8a3d", "h": "#2a2440", "r": "#e8364b", "t": "#7a4a2a", "k": "#3a4a6a"}, rows: [".....kkkkkk.....", ".....khhhhk.....", ".....krrrrk.....", "...kkhhhhhhkk...", "....kwwwwwwk....", "...kwwewwewwk...", "...kwwwwwooook..", "...kwweeeewwk...", "....krrrrrrk....", ".t.kwwwwrrwwk.t.", "..tkwwwewrwwkt..", "..kttwwwwwwttk..", "..kwwwwewwwwwk..", "..kwwwwwwwwwwk..", "..kbwwwewwwwbk..", "..kbbwwwwwwbbk..", "...kbbbbbbbbk...", "....kkkkkkkk...."] },
  magpie: { rows: ['..........kkk..', '.........kkekk.', '.........kkkkoo', 'k.......kkkkk..', 'kkk...wwwkkk...', '.bbkkwwwwwkk...', '...bbkkkwww....', '......kkwww....', '.......o.o.....'], map: { k: '#1b1626', w: '#f4f6fb', b: '#2f6fb8', o: '#6b6f7a', e: '#ffffff' } },
  dog: { rows: ['..........LL..', '.........LLWk.', 'L........LkLWk', '.k......kWLWWk', '..kWWWWWWWWWPk', '..kWWWLLWWWWWk', '..kWWWLWWWWWWk', '..kWWWWWWWWWWk', '..kW.W....W.Wk', '..kk.k....k.kk'], map: { W: '#f7f3ec', L: '#2e2420', P: '#e9737d' } },
};
const BACK = {
  kinan: { 2: '..khhhhhhhhhhk..', 3: '..khhhdhhdhhhk..', 4: '.kSshhhhhhhhsSk.', 5: '.kSshhdhhdhhsSk.', 6: '.hkhhhhhhhhhhk..', 7: '.dhksshhhhssk...', 9: 'dkrrrrrrrrrrrrk.', 10: 'hkrrrrrrrrrrrrk.', 11: 'Rsrrrrrrrrrrrrsk', 12: 'ksrrrrrrrrrrrrsk' },
  mom: { 2: '...kkHkkkkHkk...', 4: '..kHHHHXHHHHHk..', 5: '..kHHHHHXHHHHk..', 6: '..kHHHHXHHHHHk..', 7: '...kHHHHXHHHk...', 8: '..kvvkHXHHkvvk..', 9: '.kvvvvkHHkvvvvk.', 10: '.kvvvvvvvvvvvvk.', 11: 'kSvvvvvxxvvvvvSk', 12: 'kSvvvvvxxvvvvvSk', 14: '..kJzz....zzJk..' },
  robin: { 3: '..kqqqAAAAqqqkk.', 4: '..kaaakkkkaaak..', 5: '..kaaaaaaaaaak..', 6: '..kfaaaaaaaafk..', 7: '..kffaaaaaaffk..', 8: '...kffffffffk...', 10: 'kJJQQJJJJJJQQJJk', 11: 'kJJJJQQJJQQJJJJk', 14: '..kJzzJ..JzzJk..' },
  shad: { 4: '.nkhhhhhhhhhhk..', 5: '.nkhhhdhhdhhk...', 6: 'kQkhhhhhhhhhk...', 7: 'kQ.ksssssssk....', 8: 'kgkgoolooloogk..', 9: '.kggooolloooggk.', 10: '.kgggoolloogQgk.', 12: '..kLLLLLLLLkLk..', 14: '..kunnu..unnuk..' },
  annie: { 3: '.kHHHHHHHHHHHHk.', 4: 'kHHHXHHHHXHHHHk.', 5: 'kHHHXHHHHHXHHHHk', 6: 'kHHHHXHHHXHHHHHk', 7: 'kHHHHXHHHXHHHHk.', 8: 'kHHHHHHXHHHHHHk.', 9: '.kHHHHHXHHHHHk..', 10: '.kKnHHHHHHHnKk..', 11: '..knLHHHHHLnk...', 12: '..knnnnnnnnnk...', 13: '..knnnnnnnnnk...' },
  chenoa: { 3: '..kHHHXXXHHHHkHk', 4: '..kHHHHHHHHHHkHk', 5: '..kHHHHHHHHHHkHk', 6: '..kHHHHHHHHHHkk.', 7: '...kHHHHHHHHk...', 8: '..kHHHHHHHHHHk..', 9: '.kHHHHrrrrHHHHk.', 10: 'kHHHHHHrrHHHHHHk', 11: 'kHHkHHrwwrHHkHHk', 12: 'kSSkHHrrrrHHkSSk', 13: 'kSSkrJJJJJJrkSSk', 14: '..krJJJJJJJJrk..' },
  vader: { 2: '.kaak..kaak.', 4: '.kaaaaaaaak.', 5: '.kaaaaaaaaak' },
};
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
  const body = part(name + '_b', up, false, rear.slice(0, -nl)); body.position.y = nl; const b = new T.Group(); b.add(body); g.add(b); const cap = hat ? wear(b, name, all.length, all[0].length) : null; let sw = 0, sv = 0, oy = 0, ox = 0;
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
  hush1(ac = this.ac) { if (this.vs && ac) try { this.vs.stop(ac.currentTime); } catch (e) { /* already over */ } this.vs = null; if (this.vo && ac) try { this.vo.stop(ac.currentTime); } catch (e) { /* already over */ } this.vo = null; },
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
  phone() { for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) this.tone(i % 2 ? 1175 : 988, 0.06, 0.15, 'square', k * 0.5 + i * 0.06); },
  hang() { this.tone(620, 0.14, 0.16, 'square', 0, 420); this.tone(420, 0.2, 0.16, 'square', 0.16, 260); },
  gasp() { this.tone(660, 0.1, 0.2, 'square', 0, 990); this.tone(990, 0.22, 0.2, 'square', 0.09, 1320); },
  throwUp(i) { this.tone(240 + i * 22, 0.18, 0.12, 'triangle', 0, 520 + i * 30); this.burst(0.09, 1800, 0.08); },
  catch_(i) { this.tone([330, 392, 494][i], 0.1, 0.2, 'triangle'); this.burst(0.03, 900, 0.16, 'lowpass'); },
  whoosh() { this.burst(0.7, 900, 0.5, 'bandpass'); this.burst(0.5, 2200, 0.25, 'bandpass', 0.15); },
  kak() { for (const a of [0, 0.13, 0.26]) { this.tone(980, 0.08, 0.16, 'sawtooth', a, 620); this.burst(0.05, 2600, 0.16, 'bandpass', a); } },
  creak(at = 0) { for (let i = 0; i < 7; i++) this.tone(170 + i * 16, 0.045, 0.14, 'sawtooth', at + i * 0.045, 120 + i * 10); },
  pluck(i) { const f = [523, 494, 523, 440, 523, 494, 523, 440, 392, 784][i % 10]; this.tone(f, 0.22, 0.24, 'triangle'); this.tone(f * 2, 0.1, 0.08, 'sine'); },
  step(k = 1) { this.burst(0.07, 1500, 0.2 * k, 'bandpass'); this.tone(170, 0.09, 0.2 * k, 'sine', 0, 70); },
  poof() { this.burst(0.5, 700, 0.8, 'lowpass'); this.burst(0.35, 3000, 0.2, 'highpass', 0.03); },
  skid(k = 1) { this.burst(1.9 * k, 2300, 0.22, 'bandpass'); this.burst(1.6 * k, 700, 0.3, 'bandpass', 0.05); this.tone(900, 1.3 * k, 0.05, 'sawtooth', 0.05, 500); },
  barkQ() { this.tone(330, 0.13, 0.4, 'sawtooth', 0, 620); this.burst(0.06, 900, 0.25); },
  /* mumbling, if a recording cannot be reached */
  babble(who, text) { if (!this.ac) return; const b = { MOM: 330, DAD: 130, SHAD: 165, CHENOA: 370, ANNIE: 350, KINAN: 440 }[who] || 260; let at = 0.02; for (let i = 0; i < text.length && at < 2.6; i += 2) { if (text[i] === ' ') { at += 0.045; continue; } this.tone(b * (0.85 + (text.charCodeAt(i) % 9) * 0.045), 0.062, 0.13, 'square', at); at += 0.068; } this.duck(at); },
  /* fetched and unpacked before the curtain goes up, so nobody waits for a voice */
  async load(name, url) { if (!this.ac) return; const ac = this.ac, r = await fetch(url); if (!r.ok) throw 0; const raw = await r.arrayBuffer(); this.buf[name] = await new Promise((ok, no) => { const p = ac.decodeAudioData(raw, ok, no); if (p && p.then) p.then(ok, no); }); },
  voice(name, over) { if (!this.ac || !this.buf[name]) return 0; if (!over) this.hush1(); const b = this.buf[name], s = this.ac.createBufferSource(), g = this.ac.createGain(); if (!over) this.vs = s; else this.vo = s; g.gain.value = over ? 0.95 : 1.5; s.buffer = b; s.connect(g); g.connect(this.out); s.start(this.ac.currentTime); this.duck(b.duration); return b.duration; },
  /* old tunes that belong to everybody. m: [note, beats], h: [chord, beats] */
  songs: (() => {
    const n = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [+a, +(b || 1)]; }), h = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [a, +(b || 1)]; }), jA = '64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5', bA = '70 69:.5 70:.5 67', four = (x) => [x, x, x, x].join(' ');
    return {
      /* Jingle Bells, 1857 */
      jingle: { bar: 4, up: 0, m: n([jA, '64 62 62 64 62:2 67:2', jA, '67 67 65 62 60:4'].join(' ')), h: h('C:4 C:4 C:4 C:4 F:4 C:4 D:4 G:4 C:4 C:4 C:4 C:4 F:4 C:4 G:4 C:4') },
      /* Shchedryk, the bells carol, 1916: for tiptoeing */
      bells: { bar: 3, up: 0, m: n([four(bA), four(bA), '74 72:.5 74:.5 70 74 72:.5 74:.5 70', four(bA).split(' ').slice(0, 8).join(' ')].join(' ')), h: h('Gm:3 Gm:3 Eb:3 Eb:3 Cm:3 Cm:3 Gm:3 D:3 Gm:3 Eb:3 Cm:3 D:3') }
    };
  })(),
  chords: { C: [36, 0, 4, 7], G: [43, 0, 4, 7], F: [41, 0, 4, 7], D: [38, 0, 4, 7], Bb: [34, 0, 4, 7], Am: [45, 0, 3, 7], Dm: [38, 0, 3, 7], Gm: [31, 0, 3, 7], Eb: [39, 0, 4, 7], Cm: [36, 0, 3, 7] },
  lv: 0, mv: 0.34,
  music(song, bpm = 110) {
    clearInterval(this.mt); this.hs = false; if (!this.ac || !song) return; this.hush(false); const f = (n) => 440 * Math.pow(2, (n - 69) / 12), M = this.mus, S = this.songs[song], ev = [], b = 60 / bpm; let i = 0, at = this.ac.currentTime + 0.1, t0 = 0;
    for (const [n, l] of S.m) { ev.push([t0, 'm', n, l]); t0 += l; } S.len = t0; t0 = 0; for (const [c, l] of S.h) { ev.push([t0, 'h', c, l]); t0 += l; } for (let k = S.up; k < S.len; k++) ev.push([k, 'b', (k - S.up) % S.bar]); ev.sort((a, c) => a[0] - c[0]);
    const go = () => { if (!this.ac) return clearInterval(this.mt); if (document.hidden) { at = Math.max(at, this.ac.currentTime + 0.2 - (ev[i] ? ev[i][0] * b : 0)); return; } const lv = this.lv; for (; ;) {
      const [bt, ty, n, l] = ev[i], t = at + bt * b - this.ac.currentTime; if (t > 0.4) break; if (t > -0.3) {
        if (ty === 'm') { this.tone(f(n + 12), 1.1, 0.46, 'sine', t, 0, M); this.tone(f(n + 24) * 1.003, 0.5, 0.14, 'sine', t, 0, M); if (lv > 2) { this.tone(f(n), l * b * 0.95, 0.24, 'triangle', t, 0, M); this.tone(f(n) * 1.004, l * b * 0.9, 0.09, 'sawtooth', t, 0, M); } }
        if (ty === 'h' && this.chords[n]) { const [r, ...c] = this.chords[n]; this.tone(f(r + 12), Math.max(0.5, l * b * 0.95), 0.34, 'triangle', t, 0, M); const up = c.map((x) => r + 24 + x); for (let k = 0; k < l * 2; k++) this.tone(f(up[[0, 1, 2, 1][k % 4]] + (k % 8 > 3 ? 12 : 0)), 0.34, 0.1 + 0.015 * lv, 'triangle', t + k * b / 2, 0, M); }
        if (ty === 'b') { if (lv > 0) { this.jing(t, n ? 0.08 : 0.14); } if (lv > 2) { this.jing(t + b / 2, 0.06); if (n % 2 === 0) this.tone(105, 0.16, 0.55, 'sine', t, 45, M); else this.burst(0.05, 1900, 0.1, 'bandpass', t, M); } }
      } if (++i >= ev.length) { at += S.len * b; i = 0; } } }; go(); this.mt = setInterval(go, 120);
  }
};

/* The stage: a camera that is told what to look at, light, sparks and confetti */
class Scene {
  constructor(r, w, h, ui) {
    Object.assign(this, { r, w, h, ui, t: 0, yaw: 0, timers: [], anims: [], ticks: [], shake: 0, dead: false, li: 0 });
    const s = this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(27, 1, 0.1, 120); s.add(this.cam); this.hemi = new T.HemisphereLight('#fff', '#888', 1); s.add(this.hemi);
    const d = this.sun = new T.DirectionalLight('#fff', 2.4); d.position.set(3.4, 7.5, 5.2); s.add(d.target); this.look0 = V3(0, 0, 0); this.look = V3(0, 0, 0); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -7, right: 7, top: 6.2, bottom: -6.2, near: 1, far: 24 }); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.03; d.shadow.radius = 4; s.add(d);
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
  confetti(n, y = 3.6) { for (let i = 0; i < n; i++) this.bits(V3(rnd(-4, 4), y + rnd(2), rnd(-2, 2.6)), ['#fff'], 1, 0.5, 0.3, 1.5); }
  flushBits(dt) { const m = this.mx || (this.mx = new T.Matrix4()), q = this.qx || (this.qx = new T.Quaternion()), e = this.ex || (this.ex = new T.Euler()), s = this.sx || (this.sx = V3(1, 1, 1)); for (let i = 0; i < this.nb; i++) { const b = this.bp[i]; if (b.life > 0) { b.life -= dt; b.v.y -= 6 * b.g * dt; b.v.multiplyScalar(Math.exp(-1.6 * dt)); b.p.addScaledVector(b.v, dt); if (b.p.y < 0.03) { b.p.y = 0.03; b.v.set(0, 0, 0); b.a.x = PI / 2; } else b.a.addScaledVector(b.w, dt); } m.compose(b.p, q.setFromEuler(e.set(b.a.x, b.a.y, b.a.z)), s.setScalar(b.life > 0 ? b.s * Math.min(1, b.life * 2) : 0)); this.im.setMatrixAt(i, m); } this.im.instanceMatrix.needsUpdate = true; }
  /* where to look. w, h: how much has to be in the picture; pw: how wide on a screen held upright; d: seconds to get there (0: a cut) */
  shot(o, d = 0) { const to = Object.assign({}, { yaw: 0, pitch: 0.16, z: 0, sub: 0.07 }, o), c = this.c, from = Object.assign({}, c); to.pw = to.pw || Math.min(to.w, 4.4); if (to.pyaw === undefined) to.pyaw = to.yaw; if (this.sa) this.sa.d = this.sa.t = 0, this.anims = this.anims.filter((a) => a !== this.sa); this.drift = 0; if (!d) { Object.assign(c, to); this.sa = null; return; } this.sa = this.anim(d, (k) => { const e = smooth(k); for (const q in to) c[q] = lerp(from[q] ?? to[q], to[q], e); }, () => { this.sa = null; }); }
  /* a voice over a voice: no words on the screen */
  shout(id) { const [who, , secs] = LINES[id], f = this.folk && this.folk[who]; if (f) f.userData.talk = this.t + secs - 0.1; SND.voice(id, true); }
  say(id, then) { const [who, text, secs] = LINES[id], f = this.folk && this.folk[who]; if (f) f.userData.talk = this.t + secs - 0.25; if (!SND.voice(id)) SND.babble(who || 'KINAN', text); if (who) this.ui.say(who, text.replace(/^\([^)]*\) /, ''), secs + 0.35); if (then) this.after(secs, then); return secs; }
  step(dt) {
    if (this.dead) return; dt = Math.min(dt, 0.05); const sl = this.slow || 1; this.t += dt; const due = this.timers.filter((x) => x.t <= this.t).sort((a, b) => a.t - b.t); for (const x of due) { this.timers.splice(this.timers.indexOf(x), 1); x.f(); if (this.dead) return; }
    for (const a of this.anims.slice()) { a.t += dt * sl; const k = Math.min(1, a.t / a.d); a.f(k, dt); if (k >= 1) { const i = this.anims.indexOf(a); if (i >= 0) this.anims.splice(i, 1); a.done && a.done(); } }
    for (const f of this.ticks) f(dt * sl, this.t); this.flushBits(dt * sl);
    /* the camera is never quite still: it creeps in on whoever is talking */
    this.shake *= Math.exp(-6 * dt); this.drift = (this.drift || 0) + dt; const c = this.c, half = Math.tan(this.cam.fov * PI / 360), p = this.w / this.h, wd = p < 1 ? c.pw : c.w, D = Math.max(c.h / 2 / half, wd / 2 / (half * p)) * (calm ? 1 : 1 - Math.min(0.05, this.drift * 0.008)), k = calm ? 0 : this.shake * 0.25, sw = calm ? 0 : Math.sin(this.t * 0.35) * 0.012, cy = c.y - (c.sub - 0.15 * clamp((0.95 - p) * 3, 0, 1)) * 2 * half * D; /* on a phone held upright: more sky, less snow */
    const yw = p < 1 ? c.pyaw || 0 : c.yaw; this.cam.position.set(c.x + Math.sin(yw + sw) * Math.cos(c.pitch) * D + rnd(-k, k), Math.max(0.3, cy + Math.sin(c.pitch) * D + rnd(-k, k)), c.z + Math.cos(yw + sw) * Math.cos(c.pitch) * D); this.look.set(c.x, cy, c.z); this.cam.lookAt(c.x, cy, c.z); const q = 0.25, lx = Math.round((c.x + (c.lx || 0)) / q) * q, lz = Math.round(Math.max(-3, c.z) / q) * q; this.sun.target.position.set(lx, 0, lz); this.sun.position.set(lx + 3.4, 7.5, lz + 5.2);
  }
  draw() { this.r.render(this.scene, this.cam); }
  dispose() { this.dead = true; this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); for (const m of o.material ? [].concat(o.material) : []) { if (m.map) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); if (o.shadow && o.shadow.dispose) o.shadow.dispose(); }); for (const k in GEO) { GEO[k].dispose(); delete GEO[k]; } }
}


/* The street from Christmas 1, "Snow day in Saskatoon": the same night sky, moon, coloured houses and striped poles, built with depth */
class Bat {
  constructor() { this.P = []; this.N = []; this.C = []; this.I = []; this.k = new T.Color(); }
  quad(a, b, c, d, n, col, lo = 1) { const i = this.P.length / 3, k = this.k.set(col); [a, b, c, d].forEach((v, j) => { const q = j < 2 ? lo : 1; this.P.push(v[0], v[1], v[2]); this.N.push(n[0], n[1], n[2]); this.C.push(k.r * q, k.g * q, k.b * q); }); this.I.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /* a box standing on y. lo: how dark its foot is */
  box(w, h, d, x, y, z, col, lo = 0.78, skip = '') {
    const a = x - w / 2, b = x + w / 2, e = y, f = y + h, g = z - d / 2, m = z + d / 2;
    this.quad([a, e, m], [b, e, m], [b, f, m], [a, f, m], [0, 0, 1], col, lo); if (!skip.includes('b')) this.quad([b, e, g], [a, e, g], [a, f, g], [b, f, g], [0, 0, -1], col, lo);
    this.quad([b, e, m], [b, e, g], [b, f, g], [b, f, m], [1, 0, 0], col, lo); this.quad([a, e, g], [a, e, m], [a, f, m], [a, f, g], [-1, 0, 0], col, lo); this.quad([a, f, m], [b, f, m], [b, f, g], [a, f, g], [0, 1, 0], col); if (!skip.includes('d')) this.quad([a, e, g], [b, e, g], [b, e, m], [a, e, m], [0, -1, 0], col, lo); return this;
  }
  mesh(mat, cast = true, get = true) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3)); g.setIndex(this.I); const m = new T.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = get; return m; }
}
const HOUSE = ['#8a6238', '#8a2f4a', '#34619f', '#5b8a4a', '#8a6238', '#8a2f4a', '#34619f'], BULB = ['#ff4a5f', '#ffd04a', '#52dd72', '#6fc8ff'], SNOWW = '#f4f7ff', SNOWS = '#c3cbea';
const STREET = {
  mats() { return { vc: new T.MeshLambertMaterial({ vertexColors: true }), lit: new T.MeshBasicMaterial({ vertexColors: true, fog: true, toneMapped: false }) }; },
  house(B, L, blink, glow, i, x, z, w, h, s = 1) {
    const col = HOUSE[i % HOUSE.length], dk = new T.Color(col).multiplyScalar(0.62), dc = '#' + dk.getHexString(), f = z + 1.6 * s, F = (d) => f + d * s;
    B.box(w, h, 3.2, x, 0, z, col, 0.6); for (let y = 0.32; y < h - 0.1; y += 0.32) B.box(w + 0.02, 0.035, 0.03, x, y, F(0.012), dc, 1, s > 0 ? 'b' : '');
    /* the roof: snow, in steps */
    const n = 8, rw = w + 0.9; for (let k = 0; k < n; k++) { const q = rw * (1 - k / n), y = h + k * 0.26; B.box(q, k ? 0.27 : 0.2, 3.9 - k * 0.04, x, y, z + 0.05 * s, k ? SNOWW : SNOWS, k ? 0.93 : 0.8); } B.box(rw + 0.04, 0.1, 3.96, x, h - 0.08, z + 0.05 * s, '#8d97c4', 1);
    B.box(0.6, 1.5, 0.6, x + w * 0.27, h + 0.9, z - 0.5 * s, '#5b3a30', 0.8); B.box(0.76, 0.18, 0.76, x + w * 0.27, h + 2.4, z - 0.5 * s, SNOWW, 1);
    /* door, wreath, step */
    const dx = x + (i % 2 ? 0.0 : 0.25), dh = 1.75; B.box(1.12, dh + 0.1, 0.08, dx, 0, F(0.03), '#2a1810', 1); B.box(0.94, dh, 0.1, dx, 0, F(0.05), '#5f3420', 0.8); B.box(0.09, 0.09, 0.08, dx + 0.32, 0.8, F(0.12), '#f6c445', 1); for (const [a, b] of [[0, 0.17], [0.17, 0], [0, -0.17], [-0.17, 0], [0.13, 0.13], [-0.13, 0.13], [0.13, -0.13], [-0.13, -0.13]]) B.box(0.15, 0.15, 0.09, dx + a, 1.18 + b, F(0.12), '#2f8a4a', 1); B.box(0.13, 0.13, 0.1, dx, 1.0, F(0.16), '#e8364b', 1); B.box(1.5, 0.16, 0.7, dx, 0, F(0.35), SNOWW, 0.85);
    /* windows */
    for (const sd of [-1, 1]) { const X = x + sd * w * 0.31, Y = h * 0.5; B.box(0.98, 0.98, 0.08, X, Y, F(0.02), '#f3e7cf', 1); L.box(0.8, 0.8, 0.06, X, Y + 0.09, F(0.05), '#ffd873', 0.8); B.box(0.07, 0.82, 0.1, X, Y + 0.08, F(0.06), '#8a5a34', 1); B.box(0.82, 0.07, 0.1, X, Y + 0.46, F(0.06), '#8a5a34', 1); B.box(1.16, 0.13, 0.2, X, Y - 0.1, F(0.08), SNOWW, 1); glow.push([X, Y + 0.5, F(0.35)]); }
    /* lights along the eave */
    const m = Math.floor(rw / 0.42); for (let k = 0; k <= m; k++) blink.push([x - rw / 2 + 0.05 + k * ((rw - 0.1) / m), h - 0.24 - (k % 2) * 0.06, F(0.42), (k + i) % 4]);
  },
  pine(B, x, z, h, a = '#24506a', b = '#2c5f76') { const n = Math.round(h / 0.5); B.box(0.3, 0.6, 0.3, x, 0, z, '#4a3324'); for (let k = 0; k < n; k++) { const w = (1 - k / n) * h * 0.52 + 0.24; B.box(w, 0.5, w, x, 0.45 + k * 0.5, z, k % 2 ? a : b, 0.7); B.box(w * 0.8, 0.09, w * 0.8, x, 0.95 + k * 0.5 - 0.02, z, SNOWS, 1); } },
  cane(B, x, z, s = 1, f = 1) { for (let k = 0; k < 6; k++) B.box(0.11 * s, 0.13 * s, 0.11 * s, x, k * 0.13 * s, z, k % 2 ? '#e8364b' : '#ffffff', 1); [[0.1, 0.78, 1], [0.21, 0.8, 0], [0.3, 0.7, 1]].forEach(([a, y, r]) => B.box(0.11 * s, 0.13 * s, 0.11 * s, x + a * s * f, y * s, z, r ? '#ffffff' : '#e8364b', 1)); },
  pole(B, x, z, h) { const n = Math.round(h / 0.3); for (let k = 0; k < n; k++) B.box(0.17, 0.3, 0.17, x, k * 0.3, z, k % 2 ? '#ffffff' : '#e8364b', 1); B.box(0.32, 0.32, 0.32, x, h, z, '#e8364b', 0.8); B.box(0.36, 0.1, 0.36, x, h + 0.3, z, SNOWW, 1); B.box(0.7, 0.2, 0.7, x, 0, z, SNOWW, 0.85); },
  build(S) {
    const M = S.M = STREET.mats(), sc = S.scene, B = new Bat(), L = new Bat(), N = new Bat(), NL = new Bat(), blink = [], nblink = [], glow = [], nglow = [];
    S.hemi.color.set('#a9b6ff'); S.hemi.groundColor.set('#6a5a9a'); S.hemi.intensity = 1.25; S.sun.color.set('#dfe6ff'); S.sun.intensity = 1.9; const fill = new T.DirectionalLight('#ffd2a0', 0.95); fill.position.set(-3, 2.4, 8); sc.add(fill);
    /* sky, stars, moon */
    S.backdrop([[0, '#101838'], [0.3, '#1b2658'], [0.42, '#2e3372'], [0.5, '#544b8c'], [0.56, '#6a5a98'], [1, '#6a5a98']]);
    { const n = 150, g = new T.BufferGeometry(), p = []; for (let i = 0; i < n; i++) { const a = rnd(TAU), e = rnd(0.1, 1.1); p.push(Math.sin(a) * Math.cos(e) * 55, Math.sin(e) * 55, Math.cos(a) * Math.cos(e) * 55); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); const st = new T.Points(g, new T.PointsMaterial({ color: '#dfe6ff', size: 0.28, fog: false, transparent: true, opacity: 0.9, depthWrite: false })); st.frustumCulled = false; sc.add(st); S.tick(() => st.position.set(S.cam.position.x, 0, S.cam.position.z)); }
    { const mo = S.moon = new T.Mesh(new T.CircleGeometry(2.1, 40), new T.MeshBasicMaterial({ fog: false, toneMapped: false, map: tex(48, 48, (c) => { px1(c, '#e6e2d4', 0, 0, 48, 48); c.fillStyle = '#cfcabb'; for (const [x, y, r] of [[14, 16, 5], [30, 12, 3], [33, 30, 6], [16, 34, 4], [24, 23, 3]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }, { pixel: true }) })); S.add(mo, 11, 13.2, -44); S.glow('#bfcaff', 11, 11, 13.2, -43.5, 0.5); }
    /* snow, and the icy road through it */
    S.ground(pix(64, 64, (g) => { px1(g, '#dfe5fb', 0, 0, 64, 64); for (let i = 0; i < 130; i++) px1(g, i % 3 ? '#cfd7f4' : '#f7f9ff', (i * 37) % 64, (i * 23 + (i >> 3) * 7) % 64, 1 + i % 3, 1); }), 34, '#fff', 190);
    const road = new T.Mesh(new T.PlaneGeometry(190, 4.5), new T.MeshStandardMaterial({ roughness: 0.42, metalness: 0, map: (() => { const t = pix(64, 48, (g) => { px1(g, '#8f9ccb', 0, 0, 64, 48); for (let i = 0; i < 90; i++) px1(g, i % 2 ? '#8592c3' : '#9ba8d6', (i * 29) % 64, (i * 13) % 48, 3 + i % 5, 1); for (const y of [13, 14, 31, 32]) for (let x = 0; x < 64; x += 2) px1(g, '#7683b6', x + (y % 2), y, 1, 1); for (let i = 0; i < 9; i++) px1(g, '#c4d0f2', (i * 23) % 60, (i * 17 + 4) % 46, 5, 1); for (let x = 0; x < 64; x++) { px1(g, '#dfe5fb', x, 0, 1, 1 + (x * 7) % 3); px1(g, '#dfe5fb', x, 47 - (x * 5) % 3, 1, 3); } }); t.repeat.set(30, 1); return t; })() })); road.rotation.x = -PI / 2; road.position.y = 0.012; road.receiveShadow = true; sc.add(road);
    /* far side: houses in a row, trees behind, poles with lights between them */
    for (let i = -5; i < 14; i++) { const x = -2.4 + i * 6.1, k = (i + 35) % 7, tall = [3.1, 2.7, 3, 3.3, 2.7, 2.9, 3.2][k]; STREET.house(B, L, blink, glow, k, x, -7.4, 4.3, tall); STREET.pine(B, x + 3.05, -9.6, 4.6 + (i * 7 % 3), '#23406c', '#2a4a78'); STREET.pine(B, x + 2.2, -12.5, 5.6 + (i * 5 % 3), '#25356a', '#2b3d74'); }
    for (let i = 0; i < 70; i++) { const x = -34 + i * 1.6; B.box(1.7, 0.1 + (i * 7 % 5) * 0.035, 0.5 + (i * 3 % 4) * 0.08, x, 0, -2.62, SNOWW, 0.82, 'bd'); }
    const px = (i) => -8.45 + i * 6.1; for (let i = -4; i < 14; i++) { STREET.pole(B, px(i), -3.2, 3.6); for (let k = 0; k < 14; k++) { const u = k / 14, q = Math.sin(u * PI) * 0.85; blink.push([px(i) + u * 6.1, 3.7 - q, -3.2, k % 4]); } for (const u of [0.2, 0.36, 0.64, 0.8]) STREET.cane(B, px(i) + u * 6.1, -3.05, 1, u < 0.5 ? 1 : -1); }
    /* near side: only for the look down the road (it would stand in front of the camera otherwise) */
    for (let i = 0; i < 9; i++) { const x = 13 + i * 6.1, k = (i * 3 + 1) % 7; STREET.house(N, NL, nblink, nglow, k, x, 7.4, 4.3, [3.1, 2.7, 3, 3.3, 2.7, 2.9, 3.2][k], -1); STREET.pine(N, x + 3, 9.6, 5); if (i !== 5) STREET.pole(N, x - 3, 3.2, 3.6); /* the road sign stands there */ for (let q = 0; q < 14; q++) { const u = q / 14; nblink.push([x - 3 + u * 6.1, 3.7 - Math.sin(u * PI) * 0.85, 3.2, q % 4]); } for (const u of [0.2, 0.36, 0.64, 0.8]) STREET.cane(N, x - 3 + u * 6.1, 3.05); }
    for (let i = 0; i < 40; i++) N.box(1.7, 0.12 + (i * 7 % 5) * 0.035, 0.6, 6 + i * 1.6, 0, 2.7, SNOWW, 0.82);
    const near = S.near = new T.Group(), lights = (list, to) => { for (let c = 0; c < 4; c++) { const b = new Bat(); for (const [x, y, z, k] of list) if (k === c) b.box(0.13, 0.16, 0.13, x, y, z, BULB[c], 1); const m = b.mesh(new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), false, false); m.matrixAutoUpdate = false; to.add(m); S.tick((dt, t) => { m.material.color.setScalar(Math.sin(t * 2.6 + c * 1.6) > -0.35 ? 1 : 0.34); }); } }, halo = (list, col, size, op, to) => { const g = new T.BufferGeometry(), p = [], q = [], k = new T.Color(); for (const [x, y, z, c] of list) { p.push(x, y, z); k.set(col || BULB[c]); q.push(k.r, k.g, k.b); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(q, 3)); const m = new T.Points(g, new T.PointsMaterial({ map: S.glowTex, vertexColors: true, size, transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending, fog: true })); to.add(m); S.extra.push(m); return m; };
    S.extra = []; const far = new T.Group(); far.add(B.mesh(M.vc), L.mesh(M.lit, false, false)); lights(blink, far); halo(blink, null, 0.62, 0.6, far); halo(glow, '#ffb84a', 2.5, 0.36, far); near.add(N.mesh(M.vc, false), NL.mesh(M.lit, false, false)); lights(nblink, near); halo(nblink, null, 0.62, 0.6, near); halo(nglow, '#ffb84a', 2.5, 0.36, near); sc.add(far, near); near.visible = false;
    /* warm light on the snow under the windows */
    const wl = new T.Mesh(new T.PlaneGeometry(60, 2.6), new T.MeshBasicMaterial({ transparent: true, opacity: 0.34, depthWrite: false, blending: T.AdditiveBlending, map: (() => { const t = tex(128, 32, (g, w, h) => { for (const x of [28, 90]) { const q = g.createRadialGradient(x, 4, 1, x, 4, 26); q.addColorStop(0, '#ffb04a'); q.addColorStop(1, '#000'); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(0, 0, w, h); } }); t.repeat.set(60 / 6.1, 1); t.offset.set(0.42, 0); return t; })() })); wl.rotation.x = -PI / 2; wl.position.set(0, 0.02, -4.6); sc.add(wl);
    /* falling snow, in square pixels, always around whatever the camera looks at */
    const n = 420, g = new T.BufferGeometry(), p = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { p[i * 3] = rnd(-13, 13); p[i * 3 + 1] = rnd(0, 9); p[i * 3 + 2] = rnd(-9, 7); v.push([rnd(0.5, 1.1), rnd(TAU)]); } g.setAttribute('position', new T.BufferAttribute(p, 3)); const fl = S.flakes = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', size: 0.085, transparent: true, opacity: 0.85, depthWrite: false, fog: false })); fl.frustumCulled = false; sc.add(fl);
    S.tick((dt, t) => { const cx = S.c.x, cz = S.c.z; for (let i = 0; i < n; i++) { let x = p[i * 3] + Math.sin(t * 0.7 + v[i][1]) * 0.3 * dt - 0.22 * dt, y = p[i * 3 + 1] - v[i][0] * dt, z = p[i * 3 + 2]; if (y < 0) y += 9; if (x < cx - 13) x += 26; else if (x > cx + 13) x -= 26; if (z < cz - 9) z += 16; else if (z > cz + 7) z -= 16; p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z; } g.attributes.position.needsUpdate = true; });
    const F = sc.fog = new T.Fog('#4a4688', 10, 60); S.tick(() => { const d = S.cam.position.distanceTo(S.look || S.look0); F.near = d + 7; F.far = d + 62; });
  }
};

/* a present: paper, ribbon, bow. All of them share one material */
const PAPER = [['#d8342c', '#f6c445'], ['#2f8a4a', '#ffffff'], ['#2a6fd7', '#f6c445'], ['#7a4fc0', '#ffd95a'], ['#f39ac0', '#ffffff'], ['#f6c445', '#d8342c'], ['#2f9a95', '#ffe9b0'], ['#ffffff', '#d8342c'], ['#e8763a', '#fff3c4'], ['#d8342c', '#ffffff']];
function gift(S, w, h, d, k) {
  const [a, r] = PAPER[k % PAPER.length], B = new Bat(), dot = '#' + new T.Color(a).lerp(new T.Color('#ffffff'), 0.32).getHexString(), rd = '#' + new T.Color(r).multiplyScalar(0.72).getHexString(); B.box(w, h, d, 0, 0, 0, a, 0.72);
  if (k % 3 !== 1) for (let i = 0; i < 6; i++) { const u = ((i * 0.37 + 0.1) % 1 - 0.5) * w * 0.84, y = ((i * 0.53) % 0.8 + 0.06) * h, q = 0.07; if (Math.abs(u) > w * 0.12) { B.box(q, q, 0.012, u, y, d / 2, dot, 1, 'b'); B.box(0.012, q, q, w / 2, y, u * d / w, dot, 1); B.box(0.012, q, q, -w / 2, y, u * d / w, dot, 1); } } else for (const s of [-0.34, 0.34]) { B.box(0.05, h + 0.01, d + 0.014, s * w, 0, 0, dot, 0.8); }
  B.box(w * 0.18, h + 0.02, d + 0.03, 0, -0.004, 0, r, 0.8); B.box(w + 0.03, h + 0.02, d * 0.18, 0, -0.004, 0, r, 0.8); const b = Math.min(w, d) * 0.3; for (const s of [-1, 1]) { B.box(b, b * 0.7, b * 0.55, s * b * 0.62, h, 0, r, 0.8); B.box(b * 0.5, b * 0.32, b * 0.58, s * b * 0.62, h + b * 0.16, 0.002, rd, 1); } B.box(b * 0.45, b * 0.5, b * 0.62, 0, h + 0.005, 0, rd, 1);
  const m = B.mesh(S.M.vc); m.userData = { w, h, d, y: 0 }; return S.add(m, 0, 0, 0);
}

/* Dad's pickup. It is gray, like the real one. Its nose points to +x, its feet stand on y 0, the back door hangs at x -2.72 */
const BED = { x0: -2.66, x1: 0.02, z: 0.94, floor: 0.8, rail: 1.36 };
function pickup(S) {
  const g = new T.Group(), body = new T.Group(), B = new Bat(), L = new Bat(), A = '#8a9099', D = '#5c616b', H = '#a3a9b3', K = '#1b1220', C = '#c9c9cf'; g.add(body);
  B.box(5.5, 0.34, 2.0, 0, 0.46, 0, D, 0.6); /* under */
  for (const s of [-1, 1]) { const z = s * 1.02; B.box(2.72, 0.62, 0.12, -1.32, 0.74, z, A, 0.86); B.box(2.76, 0.09, 0.17, -1.32, 1.34, z, C, 1); B.box(2.66, 0.1, 0.03, -1.32, 0.98, z + s * 0.07, D, 1); B.box(2.7, 0.78, 0.1, 1.4, 0.56, z - s * 0.02, A, 0.84); B.box(1.5, 0.08, 0.03, 0.85, 1.0, z + s * 0.045, D, 1); B.box(0.26, 0.07, 0.05, 1.32, 1.1, z + s * 0.05, C, 1); B.box(0.03, 0.6, 0.03, 0.1, 0.7, z + s * 0.045, D, 1); B.box(0.03, 0.6, 0.03, 1.62, 0.7, z + s * 0.045, D, 1); B.box(0.16, 0.2, 0.24, 1.72, 1.36, s * 1.2, D, 0.8); }
  B.box(2.7, 0.06, 1.9, -1.32, 0.76, 0, '#4a4e57', 1); B.box(0.12, 0.62, 2.0, 0.06, 0.74, 0, A, 0.86); /* bed */
  B.box(1.72, 0.62, 2.06, 0.94, 0.74, 0, A, 0.9); B.box(1.02, 0.52, 2.02, 2.24, 0.74, 0, A, 0.9); B.box(1.0, 0.05, 1.86, 2.24, 1.26, 0, H, 1); /* cab and nose */
  B.box(1.6, 0.12, 1.84, 0.9, 1.98, 0, A, 1); for (const s of [-1, 1]) { for (const x of [0.16, 0.92, 1.62]) B.box(0.12, 0.64, 0.1, x, 1.36, s * 0.86, A, 1); } B.box(0.1, 0.64, 1.74, 0.16, 1.36, 0, A, 1); B.box(1.5, 0.6, 1.62, 0.9, 1.36, 0, '#7fb6dc', 0.75); for (const s of [-1, 1]) { B.box(0.5, 0.05, 0.02, 0.5, 1.72, s * 0.822, '#d8f0ff', 1); B.box(0.36, 0.05, 0.02, 1.2, 1.62, s * 0.822, '#d8f0ff', 1); } B.box(0.02, 0.05, 0.7, 1.655, 1.74, -0.2, '#d8f0ff', 1);
  B.box(0.14, 0.24, 2.14, 2.78, 0.5, 0, C, 0.85); B.box(0.14, 0.2, 2.1, -2.76, 0.5, 0, C, 0.85); B.box(0.06, 0.36, 1.2, 2.77, 0.82, 0, K, 1); for (let i = 0; i < 4; i++) B.box(0.08, 0.04, 1.2, 2.78, 0.86 + i * 0.085, 0, C, 1); for (const [a, b] of [[0, 0.2], [0.2, 0], [0, -0.2], [-0.2, 0], [0.15, 0.15], [-0.15, 0.15], [0.15, -0.15], [-0.15, -0.15]]) B.box(0.1, 0.17, 0.17, 2.84, 0.92 + b, a, '#2f8a4a', 1); B.box(0.12, 0.13, 0.16, 2.87, 0.74, 0, '#e8364b', 1);
  for (const s of [-1, 1]) { L.box(0.06, 0.24, 0.34, 2.77, 0.88, s * 0.82, '#fff2b8', 1); L.box(0.05, 0.3, 0.16, -2.75, 0.86, s * 0.98, '#ff4040', 1); for (const x of [-1.72, 1.78]) B.box(1.02, 0.44, 0.08, x, 0.5, s * 1.07, K, 1); }
  body.add(B.mesh(S.M.vc), L.mesh(S.M.lit, false, false)); const E = new T.Group(); body.add(E);
  /* the back door, and the snow on the roof */
  const gate = new T.Group(), G = new Bat(); G.box(0.11, 0.62, 1.92, 0, 0, 0, A, 0.88); G.box(0.14, 0.08, 1.96, 0, 0.58, 0, C, 1); G.box(0.05, 0.08, 0.4, -0.06, 0.34, 0, D, 1); gate.add(G.mesh(S.M.vc)); gate.position.set(-2.7, 0.76, 0); body.add(gate);
  const cap = new T.Group(), P = new Bat(); P.box(1.62, 0.2, 1.88, 0, 0, 0, SNOWW, 0.85); P.box(1.2, 0.14, 1.4, 0.05, 0.2, 0, SNOWW, 0.95); P.box(0.7, 0.1, 0.8, -0.1, 0.34, 0.1, SNOWW, 1); cap.add(P.mesh(S.M.vc)); cap.position.set(0.9, 2.1, 0); body.add(cap);
  const wheels = [], wg = new T.CylinderGeometry(0.43, 0.43, 0.28, 14), wt = tex(32, 32, (c) => { px1(c, '#1b1a24', 0, 0, 32, 32); c.fillStyle = '#c9c9cf'; c.beginPath(); c.arc(16, 16, 8, 0, 7); c.fill(); c.fillStyle = '#6b6f7a'; for (let i = 0; i < 5; i++) { const a = i * TAU / 5; c.fillRect(16 + Math.sin(a) * 5 - 1, 16 + Math.cos(a) * 5 - 1, 3, 3); } }, { pixel: true }), wm = [new T.MeshLambertMaterial({ color: '#1b1a24' }), new T.MeshLambertMaterial({ map: wt }), new T.MeshLambertMaterial({ map: wt })]; for (const x of [-1.72, 1.78]) for (const s of [-1, 1]) { const h = new T.Group(), m = new T.Mesh(wg, wm); m.rotation.x = PI / 2; m.castShadow = true; h.add(m); h.position.set(x, 0.43, s * 0.98); g.add(h); wheels.push(h); }
  const gl = (c, s, x, y, z, o) => { const q = S.glow(c, s, 0, 0, 0, o); q.position.set(x, y, z); body.add(q); return q; }; const hl = [-0.82, 0.82].map((z) => gl('#ffe9a0', 1.5, 2.95, 1.0, z, 0.55)), tl = [-0.98, 0.98].map((z) => gl('#ff3a3a', 1.0, -2.92, 1.0, z, 0.5));
  const V = { g, body, gate, cap, wheels, hl, tl, dip: 0, vd: 0, roll: 0, vr: 0, spin: 0, gateA: 0, buzz: 0 }; S.add(g);
  S.tick((dt, t) => { V.vd += (-V.dip * 170 - V.vd * 9) * dt; V.dip += V.vd * dt; V.vr += (-V.roll * 120 - V.vr * 7) * dt; V.roll += V.vr * dt; body.position.y = V.dip * 0.5 + (V.buzz ? Math.sin(t * 60) * 0.008 * V.buzz : 0); body.rotation.z = -V.dip * 0.06; body.rotation.x = V.roll; for (const w of wheels) w.rotation.z = -V.spin; gate.rotation.z = V.gateA; }); return V;
}

/* the blue tarp over the presents. It lies on whatever is under it, so it goes flat, lump by lump, when somebody takes them */
function tarp(S, V, load) {
  const nx = 30, nz = 20, X0 = BED.x0 - 0.2, X1 = BED.x1 + 0.1, Z = 1.24, P = new Float32Array(nx * nz * 3), U = [], I = [], cur = new Float32Array(nx * nz), vel = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { U.push(i / (nx - 1), 1 - j / (nz - 1)); if (i < nx - 1 && j < nz - 1) { const a = j * nx + i; I.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); const map = pix(48, 32, (c) => { px1(c, '#2f6fd0', 0, 0, 48, 32); for (let x = 0; x < 48; x += 4) px1(c, '#3a7cdf', x, 0, 1, 32); for (let y = 0; y < 32; y += 4) px1(c, '#2864c0', 0, y, 48, 1); px1(c, '#7fb0f0', 0, 0, 48, 1); px1(c, '#7fb0f0', 0, 31, 48, 1); px1(c, '#7fb0f0', 0, 0, 1, 32); px1(c, '#7fb0f0', 47, 0, 1, 32); for (let x = 3; x < 48; x += 8) { px1(c, '#f6c445', x, 1); px1(c, '#f6c445', x, 30); } });
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ map, side: T.DoubleSide })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.visible = false; V.body.add(m);
  const Q = { m, k: 0, flap: 0, bump: null, top: () => cur[Math.floor(nz / 2) * nx + Math.floor(nx * 0.42)] };
  const aim = (x, z) => { const out = Math.max(Math.abs(z) - 1.06, BED.x0 - x - 0.02, 0), any = load.reduce((a, b) => a + b.act, 0) / load.length; let h = BED.rail + 0.05 - 0.2 * (1 - any * 0.6) * Math.max(0, 1 - (z / 0.95) ** 2) * Math.max(0, 1 - ((x + 1.3) / 1.45) ** 2); for (const b of load) { if (b.act <= 0.01) continue; const d = Math.max(Math.abs(x - b.x) - b.w / 2, Math.abs(z - b.z) - b.d / 2, 0), f = clamp(1 - d * 1.9, 0, 1); h = Math.max(h, lerp(BED.rail, b.y + b.h + 0.05, b.act * (f * f * (3 - 2 * f)))); } if (Q.bump) { const [bx, bz, a] = Q.bump, d = Math.hypot(x - bx, z - bz); h += a * Math.max(0, 1 - d / 0.6); } return h - Math.min(0.5, out * 2.4); };
  S.tick((dt, t) => {
    if (!m.visible) return; let moved = 0; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * nx + i, u = i / (nx - 1), x = lerp(X0, X1, u), z = lerp(-Z, Z, j / (nz - 1)), go = aim(x, z); if (Q.k < 1 || Q.snap) { cur[a] = go; vel[a] = 0; } else { vel[a] += ((go - cur[a]) * 150 - vel[a] * 13) * dt; cur[a] += vel[a] * dt; }
      /* it comes flying over from the cab */
      const q = smooth(clamp(Q.k * 1.9 - (1 - u) * 0.9, 0, 1)), w = Q.flap * Math.sin(t * 15 + x * 3 + z * 2) * 0.07 * (0.3 + (1 - u)), fy = 3.0 + Math.sin(t * 9 + j * 0.8) * 0.12, y = lerp(fy + (1 - u) * 0.3, cur[a] + w, q) + Math.sin(q * PI) * 0.9; P[a * 3] = lerp(0.35 - (1 - u) * 0.4, x, q); P[a * 3 + 1] = y; P[a * 3 + 2] = lerp(z * 0.8, z, q);
    } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); });
  return Q;
}

/* The game's own lines, word for word, and the recording of each. [who, words, seconds, recording] */
const LINES = {
  call: ['SHAD', 'Merry Christmas, bud! Everybody is coming to my place. Pack the truck, and bring the PRESENTS!', 5.35, 'b6620a12'],
  love: ['SHAD', 'LOVE YOU, BUD.', 0.86, 'f03191e1'],
  touch: ['CHENOA', "Little bro, don't touch anything!", 2.28, 'dfabbe0a'],
  cookie: ['CHENOA', 'WE SAVED YOU A COOKIE.', 1.42, '35832340'],
  older: ['CHENOA', '(from far away) Dad, that joke is older than ME.', 2.09, '12fb3115'],
  back: ['DAD', 'OH, MY BACK!', 1.15, 'e72e0ae5'],
  hands: ['MOM', 'Mister! Hands OFF that box until you unwrap it properly.', 4.37, 'ff12b290'],
  wraps: ['DAD', "I can't tell you what's inside, bud. It's under WRAPS.", 4.39, '5b048189'],
  hee: ['DAD', 'HEE HEE HEE!', 1.03, 'd838a3c7'],
  toque: ['MOM', "Kinan! Where's your toque?! Stay close, sweetie, it's minus thirty out there!", 6.58, '1ed19cd5'],
  honey: ['MOM', 'OH, HONEY.', 1.2, 'b326151c'],
  spin: ['DAD', 'What did the icy road say to my truck, bud? Want to go for a SPIN?', 4.97, 'cf45291a'],
  oops: ['DAD', 'OOPS.', 0.65, '5eed63c9'],
  slide: ['KINAN', "He's sliding. Mom! Dad is laughing AND sliding!", 5.23, '2fbf4e9b'],
  catchit: ['KINAN', "Hold on! I'll catch it for you!", 2.98, '8c8523da']
};
const WORDS = { first: 'Snow day in Saskatoon', last: 'The Case of the Missing Presents', call1: 'Calling from Edmonton: Shad and Annie', call2: 'Calling from Edmonton: Chenoa', pack: 'Saskatoon: packing to drive to Edmonton', sign: 'EDMONTON' };

/* the tablet Kinan holds up. Shad and Annie call from Edmonton and hang up, and then Chenoa calls from Edmonton too. V.on: '' (ringing), 'shad', 'bye' or 'chenoa' */
function videoCall(S) {
  const c = canvas(84, 56, () => { }), g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false;
  const hatOn = (n) => { const f = face2d(n); return canvas(60, (f.height + 8) * 3, (q) => { q.imageSmoothingEnabled = false; q.drawImage(f, 3, 24, 48, f.height * 3); hat2d(q, n, 3, 8, 1); }); }, sh = hatOn('shad'), an = hatOn('annie'), ch = hatOn('chenoa'), G = new T.Group(), V = { g: G, ring: 0, on: '', held: null }, who = { SHAD: { userData: { talk: 0 } }, CHENOA: { userData: { talk: 0 } } };
  S.folk.SHAD = who.SHAD; S.folk.CHENOA = who.CHENOA;
  /* a window with the lights of the big city in it */
  const city = (x, y, w, h) => { px1(g, '#f3e7cf', x - 1, y - 1, w + 2, h + 2); px1(g, '#16204e', x, y, w, h); [5, 9, 7, 12, 6, 10, 8].forEach((b, i) => { const X = x + i * 4, B = Math.min(b, h - 1); if (X + 3 > x + w) return; px1(g, i % 2 ? '#2c3a78' : '#24306a', X, y + h - B, 3, B); for (let k = 1; k < B - 1; k += 2) px1(g, (i + k) % 3 ? '#ffd95a' : '#2c3a78', X + (k + i) % 3, y + h - B + k, 1, 1); }); };
  const paint = (tm) => { g.imageSmoothingEnabled = false; const b = Math.floor(tm * 9) % 2, talks = (q) => q.userData.talk > S.t, lips = (q, x, y) => { if (talks(q) && Math.sin(tm * 24) > -0.2) px1(g, '#4a1020', x, y, 12, 3 + (Math.floor(tm * 13) % 2) * 2); };
    if (!V.on) { px1(g, '#1b2a55', 0, 0, 84, 56); const r = Math.floor(tm * 7) % 2; px1(g, '#52dd72', 34 + r, 20, 16, 16); px1(g, '#fff', 38 + r, 25, 3, 6); px1(g, '#fff', 38 + r, 30, 8, 3); px1(g, '#fff', 44 + r, 26, 2, 4); for (let i = 0; i < 2; i++) { px1(g, '#8fb0ff', 26 - i * 6 - r, 22 - i * 2, 2, 12 + i * 4); px1(g, '#8fb0ff', 56 + i * 6 + r, 22 - i * 2, 2, 12 + i * 4); } }
    else if (V.on === 'bye') { px1(g, '#141a36', 0, 0, 84, 56); px1(g, '#e8364b', 32, 18, 20, 20); px1(g, '#fff', 35, 26, 14, 3); px1(g, '#fff', 35, 27, 4, 5); px1(g, '#fff', 45, 27, 4, 5); }
    else if (V.on === 'shad') { px1(g, '#2a6b60', 0, 0, 84, 56); for (let x = 0; x < 84; x += 12) px1(g, '#24605a', x, 0, 6, 56); city(3, 3, 22, 14);
      for (let i = 0; i < 6; i++) { px1(g, i % 2 ? '#2a7a48' : '#1d5a36', 72 - i * 2.4, 8 + i * 7, i * 5 + 4, 7); px1(g, BULB[(i + Math.floor(tm * 3)) % 4], 71 - i + (i * 5) % 7, 11 + i * 7, 2, 2); } px1(g, '#ffe06a', 72, 4, 4, 4);
      const wave = Math.floor(tm * 5) % 2, bob = talks(who.SHAD) ? b : 0; g.drawImage(an, -1, 11 - wave, 40, 52); g.drawImage(sh, 25, -6 - bob); lips(who.SHAD, 43, 39 - bob); if (wave) px1(g, '#b97f57', 30, 34, 5, 6); else px1(g, '#b97f57', 28, 30, 5, 6); }
    else { px1(g, '#7a4a3a', 0, 0, 84, 56); for (let y = 0; y < 56; y += 6) for (let x = (y / 6 % 2) * 6 - 6; x < 84; x += 12) px1(g, '#8a5644', x, y, 11, 5); city(3, 3, 18, 14); px1(g, '#5a3420', 60, 14, 24, 2); px1(g, '#5a3420', 60, 28, 24, 2); for (let i = 0; i < 3; i++) { px1(g, '#fff', 62 + i * 7, 10, 6, 4); px1(g, '#cfd6ea', 63 + i * 7, 11, 4, 2); px1(g, ['#c98a4a', '#e8b25a', '#c98a4a'][i], 62 + i * 7, 24, 5, 4); px1(g, '#5a3018', 63 + i * 7, 25, 1, 1); px1(g, '#5a3018', 65 + i * 7, 26, 1, 1); }
      const bob = talks(who.CHENOA) ? b : 0; g.drawImage(ch, 15, -6 - bob); lips(who.CHENOA, 36, 36 - bob); const y = 40 - (V.cookie ? Math.abs(Math.sin(tm * 6)) * 5 + 6 : -20); px1(g, '#c98d63', 64, y + 6, 7, 12); px1(g, '#b8743a', 62, y - 3, 12, 11); px1(g, '#d9924a', 63, y - 4, 10, 12); for (const [a, q] of [[1, 1], [6, 0], [4, 4], [8, 4], [2, 6]]) px1(g, '#4a2412', 63 + a, y - 2 + q, 2, 2); }
    t.needsUpdate = true; };
  const fr = box(1.86, 1.3, 0.09, '#23202e'), scr = new T.Mesh(new T.PlaneGeometry(1.68, 1.12), new T.MeshBasicMaterial({ map: t, toneMapped: false })); scr.position.z = 0.062; const led = box(0.05, 0.05, 0.02, new T.MeshBasicMaterial({ color: '#52ff8a' })); led.position.set(0, 0.605, 0.056); G.add(fr, scr, led); paint(0); let nx = 0; S.tick((dt, tm) => { if (!G.visible) return; if (tm > nx) { nx = tm + 0.06; paint(tm); } G.rotation.z = V.ring ? Math.sin(tm * 50) * 0.05 : Math.sin(tm * 2) * 0.012; if (V.held) { const p = V.held.position; G.position.set(p.x - 1.12, p.y + 1.24 + Math.sin(tm * 3) * 0.015, p.z + 0.3); G.rotation.y = 0.06; } }); S.add(G); return V;
}

/* Everybody, where they stand, and the whole scene second by second */
function theOpening(S, over) {
  const nar = S.w < S.h; STREET.build(S);
  const V = pickup(S), TX = 1.9, TZ = -0.55; V.g.position.set(TX, 0, TZ);
  const who = (n, x, z, p, hat = true) => { const m = puppet(S, n, x, z, p, hat); m.rotation.y = -x * 0.04; return m; };
  const mom = who('mom', -3.3, 1.15, 0.1), kinan = who('kinan', -1.9, 1.5, 0.092, false), robin = who('robin', -0.2, 1.2, 0.108), folk = [mom, kinan, robin];
  const pet = (n, x, z, p = 0.086, d = 3) => { const m = figure(n, p, false, d); m.userData.y = 0; return S.add(m, x, 0, z); }, dog = pet('dog', -5.9, 1.5, 0.092), vader = pet('vader', 0.4, 0.5, 0.09); const snowman = pet('snowman', -5.9, -3.95, 0.105, 9); snowman.rotation.y = 0.25;
  /* soft shadows where they stand */
  { const G = new T.PlaneGeometry(1, 1), blob = (o) => { const m = new T.Mesh(G, new T.MeshBasicMaterial({ transparent: true, opacity: o, depthWrite: false, fog: false, map: S.blobT || (S.blobT = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(26,20,60,1)'); q.addColorStop(0.5, 'rgba(26,20,60,.55)'); q.addColorStop(1, 'rgba(26,20,60,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); })), polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -PI / 2; m.position.y = 0.03; S.scene.add(m); return m; }; S.blob = blob;
    for (const m of folk.concat(dog, vader, snowman)) { const b = blob(0.55), r = folk.includes(m) ? 1.7 : m === snowman ? 2.1 : 1.2; b.scale.set(r, r * 0.5, 1); S.tick(() => { b.visible = m.visible && m.parent === S.scene; b.position.x = m.position.x; b.position.z = m.position.z + 0.04; b.material.opacity = 0.55 * clamp(1 - (m.position.y - (m.userData.floor || 0)) * 0.7, 0, 1); }); }
    const tb = blob(0.85); tb.renderOrder = -1; S.tick(() => { tb.position.set(V.g.position.x, 0.024, V.g.position.z + 0.1); tb.rotation.z = V.g.rotation.y; tb.scale.set(7.2, 3.5, 1); }); }
  [dog, vader].forEach((m, i) => S.tick((dt, t) => { m.scale.y = m.userData.px * (1 + Math.sin(t * 2.4 + i * 2) * 0.02); if (m.userData.happy > t) m.rotation.z = Math.sin(t * 22) * 0.06; else m.rotation.z *= 0.8; }));

  const at = (s, f) => S.after(s, f), jump = (m, h = 0.35, d = 0.38) => { if (m.userData.air > S.t) return; m.userData.air = S.t + d; hop(S, m, h, d); }, cheer = (h, gap = 0.05) => folk.forEach((m, i) => at(i * gap, () => jump(m, h)));
  const turn = (m, a, d = 0.25) => { if (m.userData.ta) m.userData.ta.f = () => { }; const b = m.rotation.y; m.userData.ta = S.anim(d, (k) => { m.rotation.y = lerp(b, a, smooth(k)); }); }, lookAt = (m, x, z, d) => { let a = Math.atan2(x - m.position.x, z - m.position.z), b = m.rotation.y; const e = Math.abs(a); if (e > 1 && e < 2.15) a = Math.sign(a) * (e < 1.62 ? 1 : 2.15); while (a - b > PI) a -= TAU; while (a - b < -PI) a += TAU; turn(m, a, d); }, front = (m, a = 0, d) => { let b = m.rotation.y; while (a - b > PI) a -= TAU; while (a - b < -PI) a += TAU; turn(m, a, d); };
  const walk = (m, x, z, d, done, o = {}) => { const a = m.position.x, b = m.position.z, legs = m.userData.legs; if (legs) { m.userData.walk = 1; if (!o.side) front(m, clamp(Math.atan2(x - a, Math.max(0.35, z - b)), -1.15, 1.15), 0.15); } else m.scale.x = (x < a ? -1 : 1) * m.userData.px * (m === dog ? 1 : 1); m.userData.air = S.t + d; S.anim(d, (k) => { m.position.x = lerp(a, x, k); m.position.z = lerp(b, z, k); if (!legs) m.position.y = Math.abs(Math.sin(k * d * 9)) * 0.16; }, () => { if (legs) m.userData.walk = 0; m.position.y = 0; m.userData.air = 0; if (legs && !o.keep) front(m, o.end || 0); done && done(); }); };
  S.tapped = (m) => { if (m.userData.legs) { jump(m, 0.4); SND.boing(); } else { m.userData.happy = S.t + 0.8; jump(m, 0.3); m === dog ? SND.bark() : SND.tone(560, 0.22, 0.12, 'sawtooth', 0, 900); } }; S.tappable = folk.concat(dog, vader);

  /* the presents, and where each one goes in the back of the truck (from the truck's middle) */
  const PACK = [[-2.2, 0.48, 0.8, 0.64, 0.84], [-2.2, -0.46, 0.82, 0.64, 0.86], [-1.36, 0.47, 0.8, 0.64, 0.84], [-1.36, -0.47, 0.8, 0.64, 0.84], [-2.1, 0.4, 0.68, 0.5, 0.68, 0.65], [-2.12, -0.42, 0.7, 0.5, 0.66, 0.65], [-1.3, 0.4, 0.7, 0.5, 0.7, 0.65], [-1.3, -0.42, 0.68, 0.5, 0.68, 0.65], [-1.7, 0, 1.24, 0.8, 1.08, 1.16], [-0.5, 0.3, 0.56, 0.5, 0.56]];
  /* before that they wait in a heap by the front step */
  const PILE = [[-5.75, 1.15, -0.1], [-6.2, 0.51, -0.12], [-5.3, 0.51, -0.08], [-4.75, 0, 0.62], [-6.6, 0, -0.15], [-5.8, 0, -0.1], [-4.98, 0, -0.2], [-5.7, 0, 0.75], [-7.6, 0, -0.9], null];
  const G = PACK.map(([x, z, w, h, d, y = 0], i) => { const m = gift(S, w, h, d, i); m.userData.slot = [x, BED.floor + 0.02 + y, z]; const p = PILE[i]; m.visible = !!p; if (p) { m.position.set(...p); m.rotation.y = ((i * 7) % 5 - 2) * 0.06; } return m; }), load = PACK.map(([x, z, w, h, d, y = 0]) => ({ x, z, w, h, d, y: BED.floor + 0.02 + y, act: 1 })), cloth = tarp(S, V, load), small = G[9];
  const intoBed = (m) => { m.removeFromParent(); m.position.set(...m.userData.slot); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); V.body.add(m); };
  const toss = (m, a, b, d, up, sp = 1, done) => { m.visible = true; S.anim(d, (k) => { m.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * up * k * (1 - k), lerp(a[2], b[2], k)); m.rotation.set(sp * k * TAU * 0.5 * (1 - k) * 2, sp * k * TAU, 0); const q = 1 + Math.sin(k * PI) * 0.12; m.scale.set(1 / q, q, 1 / q); }, done); };

  /* small things: the star, the black bird, a feather, the tablet, snow for Kinan's head */
  const star = (() => { const B = new Bat(), r = ['....y....', '....y....', '...yyy...', 'yyyyyyyyy', '.yyyyyyy.', '..yyyyy..', '..yyyyy..', '.yyy.yyy.', '.y.....y.']; r.forEach((q, j) => [...q].forEach((c, i) => { if (c === 'y') B.box(0.085, 0.085, 0.16, (i - 4) * 0.085, (8 - j) * 0.085, 0, (i + j) % 4 ? '#ffd84a' : '#fff0a0', 1); })); const m = B.mesh(S.M.lit, true, false), g = new T.Group(), s = S.glow('#ffd84a', 1.7, 0, 0, 0, 0.6); s.position.set(0, 0.35, 0); g.add(m, s); g.visible = false; return S.add(g); })();
  const bird = new T.Group(), bb = figure('magpie', 0.075, false, 3), wing = [1, -1].map((s) => { const p = new T.Group(), B = new Bat(); B.box(0.42, 0.05, 0.5, 0, 0, s * 0.25, '#1b1626', 1); B.box(0.3, 0.052, 0.26, -0.04, 0, s * 0.52, '#2f6fb8', 1); B.box(0.24, 0.054, 0.16, 0.02, 0, s * 0.22, '#f4f6fb', 1); p.add(B.mesh(S.M.vc)); p.position.set(0, 0.36, s * 0.1); bird.add(p); return p; }); bird.add(bb); bird.visible = false; S.add(bird); S.tick((dt, t) => { if (!bird.visible) return; const q = Math.sin(t * 19); wing[0].rotation.x = -q * 0.8; wing[1].rotation.x = q * 0.8; });
  const feather = (() => { const B = new Bat(); for (let i = 0; i < 9; i++) B.box(0.05, 0.02, 0.05 + 0.11 * Math.sin((i + 1) / 10 * PI), i * 0.05 - 0.2, 0, 0, i % 3 ? '#15121f' : '#2f4a7a', 1); B.box(0.16, 0.022, 0.022, -0.29, 0, 0, '#d8dcea', 1); const m = B.mesh(S.M.vc); m.visible = false; return S.add(m); })();
  const call = videoCall(S); call.g.visible = false; const lump = new T.Group(); { const B = new Bat(); B.box(1.5, 0.5, 0.95, 0, 0, 0, SNOWW, 0.8); B.box(1.24, 0.5, 0.84, 0, 0.5, 0, SNOWW, 0.95); B.box(1.02, 0.42, 0.72, 0.03, 1.0, 0, SNOWW, 1); B.box(0.6, 0.26, 0.5, -0.05, 1.42, 0, SNOWW, 1); lump.add(B.mesh(S.M.vc)); const E = new Bat(); for (const s of [-1, 1]) { E.box(0.2, 0.2, 0.05, s * 0.19, 1.13, 0.37, '#ffffff', 1); E.box(0.11, 0.13, 0.06, s * 0.19, 1.14, 0.38, '#1b1220', 1); } const e = lump.eyes = E.mesh(S.M.lit, false, false); lump.add(e); lump.visible = false; S.add(lump); let bl = 0; S.tick((dt, t) => { if (lump.visible) e.visible = Math.sin(t * 5.2) < 0.86; }); }
  /* a big yellow ! over everybody who has seen it */
  const marks = folk.map(() => { const B = new Bat(); for (const [y, h] of [[0, 0.17], [0.27, 0.5]]) { B.box(0.27, h + 0.1, 0.16, 0, y - 0.05, -0.02, '#1b1220', 1); B.box(0.17, h, 0.2, 0, y, 0, '#ffd84a', 1); } const m = S.add(B.mesh(S.M.lit, false, false)); m.visible = false; const o = { at: null, t: 0 }; S.tick((dt, t) => { const k = o.at ? (t - o.t) / 1.15 : 2; m.visible = k > 0 && k < 1; if (m.visible) { m.position.set(o.at.position.x - 0.1, o.at.position.y + 2.5 + 0.2 * Math.sin(Math.min(1, k * 4) * PI / 2), o.at.position.z); m.scale.setScalar(Math.min(1, k * 7) * Math.min(1, (1 - k) * 7)); } }); return o; });
  const cap2 = (() => { const B = new Bat(); B.box(9.4, 1.4, 6, 0, 0, 0, SNOWW, 0.85); B.box(6.4, 1.6, 5, -0.4, 1.4, 0, SNOWW, 0.95); B.box(3, 1.2, 3, 0.2, 3, 0, SNOWW, 1); const m = B.mesh(S.M.vc); m.visible = false; return m; })(); cap2.position.set(0, 18, 0); kinan.userData.body.add(cap2);
  const dark = S.blob(0); dark.scale.set(4.6, 2.4, 1); dark.position.set(-9, 0.034, 0.4); dark.visible = false; const lamp = S.add(new T.PointLight('#ffc36b', 0, 9, 1.6), 0, 2, 2);
  /* where the road goes: a green sign. Only there for the look down the road */
  { const B = new Bat(), t = pix(96, 40, (g) => { px1(g, '#ffffff', 0, 0, 96, 40); px1(g, '#1f7a4a', 2, 2, 92, 36); g.fillStyle = '#fff'; g.font = "700 17px 'Pixelify Sans',monospace"; g.textAlign = 'center'; g.fillText(WORDS.sign, 48, 18); for (let i = 0; i < 5; i++) px1(g, '#fff', 47 - i, 22 + i, 2 + i * 2, 1); px1(g, '#fff', 46, 27, 4, 8); }), m = new T.Mesh(new T.PlaneGeometry(3.1, 1.29), new T.MeshBasicMaterial({ map: t, toneMapped: false })); B.box(0.12, 1.4, 3.2, 0, 0.85, 0, '#c9d0e6', 1); for (const z of [-1.1, 1.1]) B.box(0.14, 1.2, 0.14, 0.06, 0, z, '#8a90a4', 0.7); B.box(0.3, 0.14, 3.3, 0, 2.25, 0, SNOWW, 1); const g = new T.Group(); m.rotation.y = -PI / 2; m.position.set(-0.09, 1.55, 0); g.add(m, B.mesh(S.M.vc)); g.position.set(40.5, 0, nar ? 1.7 : 3.0); g.rotation.y = -0.2; S.near.add(g); }
  const home = { x: -0.7, y: 1.75, z: 0, w: 11.4, h: 5.0, pw: 7.4, pitch: 0.12 }, tail = () => TX + BED.x0;

  /* 0: the moon, the street, the truck. Everybody is up to something */
  SND.mv = 0.42; let t0 = 0; const Q = (s, f) => at(t0 + s, f); SND.music('jingle', 176); SND.lv = 1;
  S.shot({ x: 2.6, y: 6.4, z: -7, w: 13, h: 6.5, pw: 7, yaw: 0.14, pitch: -0.02, sub: 0 }); at(0.2, () => { S.shot(Object.assign({}, home, { w: 12.4, h: 5.4 }), 3.1); }); at(0.5, () => S.ui.title(WORDS.first, 3.0));
  at(0.6, () => { walk(vader, 1.6, 0.95, 1.6); }); at(1.6, () => jump(mom, 0.15)); at(1.9, () => walk(dog, -3.9, 1.9, 1.3, () => { dog.userData.happy = S.t + 1; }));
  /* 1: Shad is calling */
  t0 = 3.7; Q(0, () => { call.g.visible = true; call.ring = 1; call.g.position.set(-1.15, 0.2, 1.75); call.g.scale.setScalar(0.1); S.anim(0.3, (k) => { call.g.scale.setScalar(0.1 + 0.9 * smooth(k)); call.g.position.y = lerp(0.3, 1.3, smooth(k)); }); SND.phone(); SND.lv = 0; SND.mv = 0.34; jump(kinan, 0.25); S.shot({ x: -1.5, y: 1.35, z: 1.6, w: 5.0, h: 2.55, pw: 3.1, yaw: -0.06, pitch: 0.07, sub: 0.07 }, 0.55); walk(kinan, -2.35, 1.55, 0.3); walk(mom, -2.9, 0.75, 0.6, null, { end: 0.35 }); walk(robin, -0.15, 0.95, 0.4, null, { end: -0.35 }); });
  Q(1.05, () => { call.on = 'shad'; call.ring = 0; SND.pop(); S.ui.place(WORDS.call1, 5.4); }); Q(1.2, () => S.say('call')); Q(4.5, () => { S.shot({ x: -1.35, y: 1.3, z: 1.6, w: 4.2, h: 2.2, pw: 2.7, yaw: -0.04, pitch: 0.06, sub: 0.07 }, 1.6); }); Q(6.2, () => { cheer(0.3, 0.04); SND.cheer(); dog.userData.happy = S.t + 1; }); Q(6.7, () => S.say('love'));
  /* they hang up, and it rings again at once: Chenoa, from her kitchen */
  Q(7.6, () => { call.on = 'bye'; SND.hang(); }); Q(8.1, () => { call.on = ''; call.ring = 1; SND.phone(); jump(kinan, 0.2); }); Q(9.0, () => { call.on = 'chenoa'; call.ring = 0; SND.pop(); S.ui.place(WORDS.call2, 3.9); }); Q(9.1, () => S.say('touch')); Q(10.4, () => { jump(kinan, 0.12, 0.2); front(mom, 0.5); }); Q(11.5, () => { call.cookie = true; S.say('cookie'); SND.sparkle(); }); Q(12.3, () => cheer(0.22, 0.04));
  /* 2: so they pack. One, two, three, and into the truck */
  t0 = 16.80; const st = [[-3.65, 1.05, 1.15], [-1.5, 1.0, 1.4]];
  Q(-0.1, () => { S.anim(0.25, (k) => { call.g.scale.setScalar(1 - k * 0.98); call.g.position.y = lerp(1.3, 0.8, k); }, () => { call.g.visible = false; }); S.ui.place(WORDS.pack, 4.2); SND.lv = 3; S.shot(Object.assign({}, home, { x: -1.0, w: 12 }), 0.7); walk(mom, -3.7, 0.6, 0.45, null, { end: -0.35 }); walk(kinan, -1.5, 0.9, 0.4, null, { end: -0.3 }); walk(vader, 4.9, 1.3, 1.5); walk(dog, -2.6, 2.1, 0.8);
    /* Dad gets up in the back */ const a = robin.position.clone(); robin.userData.air = S.t + 9; S.anim(0.5, (k) => { robin.position.set(lerp(a.x, TX - 0.42, k), lerp(0, BED.floor, k) + Math.sin(k * PI) * 1.1, lerp(a.z, TZ, k)); }, () => { V.vd -= 1.6; SND.thud(0.8); robin.userData.y = BED.floor; robin.userData.floor = BED.floor; front(robin, -0.5); }); });
  for (let i = 0; i < 8; i++) Q(0.55 + i * 0.46, () => {
    const m = G[i], s = m.userData.slot, end = [TX + s[0], s[1], TZ + s[2]]; SND.throwUp(i); toss(m, m.position.toArray(), st[0], 0.36, 0.5, 1, () => { jump(mom, 0.14, 0.24); SND.catch_(0); toss(m, st[0], st[1], 0.38, 0.75, -1, () => { jump(kinan, 0.16, 0.24); SND.catch_(2); toss(m, st[1], end, 0.42, 1.1, 1, () => { intoBed(m); V.vd -= 0.7; SND.thud(0.5); S.bits(V3(end[0], end[1] + 0.2, end[2] + 0.4), ['#fff'], 4, 0.5); }); }); }); });
  /* and then the big one */
  Q(4.75, () => { const m = G[8], end = [TX - 0.75, 2.05, TZ + 0.5]; SND.throwUp(0); walk(mom, -4.4, 0.55, 0.3, null, { end: -0.35 }); toss(m, m.position.toArray(), [-4.4, 1.85, 0.75], 0.7, 0.6, 1, () => { SND.thud(0.9); S.shake = 0.14; S.anim(0.4, (k) => { mom.scale.y = lerp(0.078, 0.1, k); }); toss(m, [-4.4, 1.85, 0.75], end, 0.95, 1.5, 1, () => { SND.thud(1.4); SND.boing(); S.shake = 0.3; V.vd -= 4.4; S.say('back'); S.anim(0.95, (k) => { m.position.set(lerp(end[0], TX - 1.7, smooth(k)), lerp(end[1], 1.98, smooth(k)) + Math.sin(k * 30) * 0.03, lerp(end[2], TZ, smooth(k))); robin.scale.y = 0.108 * (1 - 0.2 * Math.sin(Math.min(1, k * 1.6) * PI)); }, () => { intoBed(m); V.vd -= 1.8; SND.thud(1); robin.scale.y = 0.108; }); }); }); });
  Q(5.6, () => S.shot({ x: 0.2, y: 1.95, z: 0, w: 8, h: 4.3, pw: 5, pitch: 0.12, yaw: -0.08 }, 0.6));
  /* 3: one box left, and Kinan has it */
  t0 = 24.40; Q(0, () => { SND.lv = 1; small.visible = true; small.position.set(-1.85, 0.95, 1.95); small.rotation.set(0, 0.2, 0); walk(kinan, -1.85, 1.35, 0.3); walk(mom, -3.35, 0.9, 0.4, null, { end: 0.6 }); S.shot({ x: -2.1, y: 1.3, z: 1.2, w: 5.2, h: 2.8, pw: 3.4, yaw: 0.05, pitch: 0.09 }, 0.6); });
  for (let i = 0; i < 6; i++) Q(0.7 + i * 0.2, () => { SND.rattle(); const s = i % 2 ? 1 : -1; S.anim(0.19, (k) => { small.position.x = -1.85 + s * Math.sin(k * PI) * 0.16; small.rotation.z = s * Math.sin(k * PI) * 0.4; }); jump(kinan, 0.07, 0.17); });
  Q(1.95, () => { S.say('hands'); jump(mom, 0.35); walk(mom, -2.95, 1.1, 0.25, null, { end: 0.7 }); front(kinan, -0.4); S.anim(0.4, (k) => { small.position.y = lerp(1.0, 0.78, k); }); S.shake = 0.08; }); Q(3.2, () => S.shot({ x: -2.3, y: 1.4, z: 1.1, w: 4.4, h: 2.4, pw: 3.2, yaw: 0.1, pitch: 0.07 }, 1.8));
  Q(5.2, () => { front(kinan, 0.6); SND.throwUp(4); toss(small, [-1.85, 0.78, 1.95], [TX - 0.5, 0.95, TZ + 0.3], 0.6, 1.4, 1, () => { intoBed(small); V.vd -= 0.6; SND.thud(0.5); }); S.shot({ x: 0.1, y: 1.95, z: 0, w: 8.6, h: 4.3, pw: 6.4, yaw: 0.02, pitch: 0.13 }, 0.7); });
  /* 4: under wraps */
  t0 = 30.90; Q(0, () => { S.say('wraps'); robin.userData.floor = 0; walk(mom, -3.35, 1.15, 0.6, null, { end: 0.6 }); walk(kinan, -1.75, 1.2, 0.5, null, { end: 0.6 }); front(robin, -0.15); });
  Q(2.0, () => { const a = robin.position.clone(); robin.userData.y = 0; robin.userData.air = S.t + 0.9; S.anim(0.65, (k) => { robin.position.set(lerp(a.x, 2.75, k), lerp(a.y, 0, k) + Math.sin(k * PI) * 1.5, lerp(a.z, 1.3, k)); }, () => { V.vd += 1.2; SND.thud(0.7); front(robin, -0.2); }); });
  Q(3.3, () => { cloth.m.visible = true; cloth.snap = true; cloth.flap = 1; SND.whoosh(); S.anim(0.85, (k) => { cloth.k = k; }, () => { cloth.k = 1; cloth.snap = false; cloth.flap = 0.12; G.forEach((m) => { m.visible = false; }); V.vd -= 1; SND.thud(0.6); S.bits(V3(0.2, 2.6, 0.4), ['#fff'], 14, 1); }); }); Q(4.45, () => { S.say('hee'); jump(robin, 0.12, 0.2); at(0.3, () => jump(robin, 0.12, 0.2)); at(0.6, () => jump(robin, 0.12, 0.2)); });
  /* Kinan puts the star on top */
  Q(5.0, () => { star.visible = true; const a = kinan.position; SND.sparkle(); jump(kinan, 0.3); S.anim(0.7, (k) => { star.position.set(lerp(a.x, TX - 1.7, smooth(k)), lerp(1.2, 2.86, smooth(k)) + Math.sin(k * PI) * 0.8, lerp(a.z + 0.3, TZ, smooth(k))); star.rotation.y = k * TAU; }, () => { SND.pop(); S.bits(V3(TX - 1.7, 3.1, TZ), ['#ffd84a', '#fff'], 12, 0.8); cheer(0.18, 0.03); }); S.shot({ x: 0.1, y: 2.35, z: -0.2, w: 8.4, h: 4.6, pw: 6.2, yaw: -0.03, pitch: 0.08 }, 0.8); });
  /* 5: something black comes out of the sky */
  t0 = 37.40; const home2 = V3(TX - 1.7, 3.2, TZ), fly = (pts, d, done) => { const c = new T.CatmullRomCurve3(pts.map((p) => V3(...p))), v = V3(0, 0, 0); S.anim(d, (k) => { c.getPoint(k, bird.position); c.getTangent(Math.min(0.999, k), v); bird.scale.x = v.x < 0 ? -1 : 1; bird.rotation.z = clamp(v.y, -0.7, 0.7) * (v.x < 0 ? -0.8 : 0.8); if (bird.carry) { star.position.set(bird.position.x + 0.5 * bird.scale.x, bird.position.y - 0.35, bird.position.z + 0.05); star.rotation.y = 0; star.rotation.z = Math.sin(S.t * 9) * 0.3; } }, done); };
  Q(0, () => { bird.visible = true; SND.lv = 0; SND.hush(true); SND.whistle(false, 0.12); fly([[-8, 7, -3], [-4, 5.4, -1.6], [home2.x - 0.45, home2.y + 0.1, TZ + 0.05]], 0.85, () => { bird.carry = true; SND.kak(); SND.pop(); cloth.bump = [-1.7, 0, -0.3]; at(0.2, () => { cloth.bump = null; }); S.bits(home2, ['#15121f', '#ffd84a', '#fff'], 14, 1.2); fly([[home2.x - 0.4, home2.y + 0.1, TZ], [3.2, 4.0, 0], [6.4, 4.1, -0.6], [7.8, 4.9, -1.4], [6.2, 4.6, -2], [7.4, 4.0, -0.6], [8.4, 5.0, -1.8], [6.4, 4.9, -2.2], [7.2, 4.2, -0.8], [8.6, 4.8, -1.2], [7, 4.8, -2], [12, 7, -5], [20, 11, -9]], 9.4, () => { bird.visible = star.visible = false; }); }); });
  Q(1.05, () => { folk.forEach((m, i) => { marks[i].at = m; marks[i].t = S.t + i * 0.07; jump(m, 0.4); }); SND.gasp(); S.shot({ x: 3.6, y: 2.75, z: 0, w: 11, h: 5.7, pw: 6.2, yaw: 0.0, pitch: 0.05 }, 0.6); folk.forEach((m) => lookAt(m, 7, -1.2, 0.2)); SND.kak(); });
  Q(1.5, () => { folk.forEach((m, i) => at(i * 0.08, () => { const e = [[4.9, 1.5], [6.0, 1.75], [4.05, 1.0]][i]; walk(m, e[0], e[1], 1.15, () => lookAt(m, 7.4, -1.6, 0.2), { keep: true }); })); vader.scale.x = vader.userData.px; walk(vader, 7.0, 1.2, 1.0); SND.bark(); }); Q(2.7, () => SND.kak());
  for (let i = 0; i < 16; i++) Q(3.2 + i * 0.4, () => jump(folk[(i * 2) % 3], 0.22, 0.32));
  /* 6: and nobody is looking at the truck */
  t0 = 40.50; const road = [[-1.75, 0, 0.35], [-2.75, 0, 0.0], [-3.75, 0, -0.5], [-4.8, 0, -1.1], [-6.0, 0, -1.9], [-7.4, 0, -2.6]];
  Q(-0.1, () => { snowman.visible = false; SND.mv = 0.62; SND.music('bells', 152); SND.lv = 0; S.shot({ x: -1.35, y: 1.42, z: 0, w: 6.6, h: 3.6, pw: 4.0, yaw: -0.36, pitch: 0.13, sub: 0 }); dog.position.set(-0.15, 0, 1.15); dog.scale.x = -dog.userData.px; dark.visible = true; S.anim(1.1, (k) => { dark.position.x = lerp(-8, -4.3, smooth(k)); dark.material.opacity = 0.75 * smooth(k); }); });
  Q(0.55, () => { SND.creak(); S.anim(0.35, (k) => { V.gateA = 1.75 * smooth(k); }, () => { SND.thud(0.4); V.vd -= 0.4; }); });
  const steal = [1, 0, 5, 4, 3, 2, 7, 8, 6];
  steal.forEach((n, i) => { const w = 1.0 + (i < 3 ? i * 0.62 : 1.86 + (i - 3) * 0.36); Q(w, () => {
    const m = G[n], z = PACK[n][1] * 0.6, big = n === 8; S.scene.add(m); m.visible = true; m.rotation.set(0, 0, 0); S.anim(0.32, (k) => { load[n].act = 1 - k; }); cloth.bump = [-2.3, z, 0.3]; at(0.22, () => { cloth.bump = null; }); V.vd += big ? 1.6 : 0.6; SND.pluck(i);
    let a = [tail() + 0.35, 1.0, TZ + z], j = 0; const go = () => { if (j >= road.length) { m.visible = false; return; } const b = road[j], f = a, d = j ? 0.27 : 0.34, up = j ? 0.42 : 0.5; j++; S.anim(d, (k) => { m.position.set(lerp(f[0], b[0], k), lerp(f[1], b[1], k) + 4 * up * k * (1 - k), lerp(f[2], b[2], k)); const q = k < 0.2 ? 0.8 + k : 1.05 - 0.25 * Math.max(0, k - 0.8) * 5 * 0.8; m.scale.set(1 / Math.sqrt(q), q, 1 / Math.sqrt(q)); m.rotation.z = Math.sin(k * PI) * 0.18; m.rotation.y = -0.3 * k; }, () => { a = b; if (j < 5) { SND.step(big ? 1.6 : 0.7); S.bits(V3(b[0], 0.05, b[2]), ['#fff'], big ? 5 : 2, 0.4); } go(); }); }; go(); }); });
  /* the dog sees everything */
  Q(1.3, () => { front(dog, 0); jump(dog, 0.12); }); for (let i = 0; i < 7; i++) Q(1.5 + i * 0.42, () => { dog.scale.x = (i % 2 ? 1 : -1) * dog.userData.px; }); Q(3.0, () => { SND.bark(); jump(dog, 0.2); }); Q(3.9, () => { SND.bark(); jump(dog, 0.25); });
  /* the last little one stops, looks at the dog, and goes too */
  Q(5.05, () => { load[9].act = 1; const m = small; S.scene.add(m); m.visible = true; m.scale.set(1, 1, 1); SND.pluck(9); const hopTo = (a, b, d, u, f) => S.anim(d, (k) => { m.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * u * k * (1 - k), lerp(a[2], b[2], k)); m.rotation.y = lerp(m.rotation.y, 0.5, k); }, f); S.anim(0.3, (k) => { load[9].act = 1 - k; }); dog.scale.x = -dog.userData.px; hopTo([tail() + 0.3, 1, TZ + 0.2], [-1.6, 0, 1.0], 0.36, 0.5, () => { SND.step(0.7); at(0.45, () => { SND.tone(880, 0.09, 0.16, 'sine', 0, 1320); S.anim(0.2, (k) => { m.rotation.z = Math.sin(k * PI) * 0.25; }); jump(dog, 0.1, 0.2); }); at(0.95, () => { let a = [-1.6, 0, 1.0]; [[-2.6, 0, 0.5], [-3.5, 0, -0.1], [-4.5, 0, -0.8], [-5.8, 0, -1.6]].forEach((b, i) => at(i * 0.22, () => { const f = a; a = b; SND.step(0.5); hopTo(f, b, 0.2, 0.32, i === 3 ? () => { m.visible = false; } : null); })); }); }); });
  Q(7.0, () => { SND.creak(); S.anim(0.3, (k) => { V.gateA = 1.75 * (1 - smooth(k)); }, () => { SND.thud(0.6); V.vd -= 0.5; }); S.anim(1.0, (k) => { dark.position.x = lerp(-4.3, -9, k * k); dark.material.opacity = 0.75 * (1 - k); }, () => { dark.visible = false; }); });
  Q(7.35, () => { dog.scale.x = -dog.userData.px; dog.rotation.y = 0; S.shot({ x: -0.45, y: 0.8, z: 1.0, w: 3.6, h: 2.0, pw: 2.4, yaw: -0.2, pitch: 0.12, sub: 0 }, 0.45); S.anim(0.25, (k) => { dog.rotation.y = 0.7 * smooth(k); }); }); Q(7.95, () => { SND.hush(true); SND.barkQ(); jump(dog, 0.12, 0.2); });
  /* 7: Mom has seen something else */
  t0 = 49.20; Q(-0.05, () => { SND.mv = 0.34; SND.music('jingle', 160); SND.lv = 1; front(dog, 0); const P = [[2.35, 1.6], [3.75, 1.45], [0.85, 1.0]]; folk.forEach((m, i) => { m.position.set(P[i][0] + 1.4, 0, P[i][1]); m.userData.air = 0; walk(m, P[i][0], P[i][1], 0.5, null, { end: [0.5, -0.45, 0.15][i] }); }); vader.position.set(5.6, 0, 1.5); vader.scale.x = vader.userData.px; dog.position.set(-1.9, 0, 1.9); S.shot({ x: 2.6, y: 1.4, z: 0.8, w: 6.2, h: 3.3, pw: 3.9, yaw: 0.06, pitch: 0.09, sub: 0.11 }); S.shot({ x: 3.0, y: 1.45, z: 1, w: 5.4, h: 3.05, pw: 3.5, yaw: 0.02, pitch: 0.08, sub: 0.12 }, 5.5); });
  Q(0.15, () => S.say('toque')); Q(1.2, () => jump(kinan, 0.12, 0.2)); Q(5.0, () => { S.shake = 0.1; V.vr += 0.35; SND.creak(); }); Q(5.7, () => { V.vr += 0.6; S.shake = 0.12; });
  /* the snow on the roof has heard her */
  Q(6.35, () => { const w = V3(0, 0, 0); V.cap.getWorldPosition(w); S.scene.add(V.cap); SND.whistle(false, 0.1); S.anim(0.5, (k) => { V.cap.position.set(lerp(w.x, kinan.position.x, smooth(k)), k < 0.45 ? w.y + 0.1 : lerp(w.y + 0.1, 0.9, ((k - 0.45) / 0.55) ** 2), lerp(w.z, kinan.position.z, k)); V.cap.rotation.x = k * 0.5; }, () => { V.cap.visible = false; kinan.visible = false; lump.visible = true; lump.position.copy(kinan.position); SND.thud(1.3); SND.poof(); S.shake = 0.3; S.bits(V3(lump.position.x, 1.2, lump.position.z), ['#fff', '#dfe6ff'], 50, 1.5, 1, 1.6); S.anim(0.35, (k) => { lump.scale.set(1 + 0.2 * (1 - k), 0.75 + 0.25 * k + Math.sin(k * PI) * 0.12, 1); }); folk.forEach((m) => m !== kinan && jump(m, 0.25)); }); });
  Q(7.85, () => { S.say('honey'); front(mom, 0.7); }); for (let i = 0; i < 5; i++) Q(8.35 + i * 0.09, () => { lump.rotation.z = (i % 2 ? -1 : 1) * 0.07; SND.rattle(); });
  Q(8.85, () => { lump.visible = false; kinan.visible = true; cap2.visible = true; SND.pop(); SND.poof(); S.bits(V3(kinan.position.x, 1.0, kinan.position.z), ['#fff', '#dfe6ff'], 60, 1.9, 1, 1.5); kinan.userData.air = 0; jump(kinan, 0.5); front(kinan, 0); });
  /* 8: Dad has one more */
  t0 = 58.70; Q(0, () => { walk(robin, -1.95, 0.55, 0.7, null, { end: 0.25 }); S.shot({ x: -0.6, y: 1.55, z: 0.2, w: 6.8, h: 3.6, pw: 4.1, yaw: -0.16, pitch: 0.1 }, 0.6); S.say('spin'); }); Q(1.5, () => { /* he comes to listen, with Chenoa still on the call */ call.on = 'chenoa'; call.cookie = false; call.ring = 0; call.held = kinan; call.g.visible = true; call.g.scale.setScalar(0.74); walk(kinan, 0.75, 1.6, 0.95, null, { end: -0.3 }); }); Q(2.0, () => walk(mom, 2.3, 1.2, 0.5, null, { end: -0.6 }));
  Q(5.05, () => { S.say('older'); S.ui.place(WORDS.call2, 2.0); jump(kinan, 0.14, 0.24); S.shot({ x: -0.3, y: 1.4, z: 1, w: 4.6, h: 2.6, pw: 3.1, yaw: -0.05, pitch: 0.07, sub: 0.08 }, 0.35); }); Q(6.95, () => S.shot({ x: -0.6, y: 1.55, z: 0.2, w: 6.8, h: 3.6, pw: 4.1, yaw: -0.16, pitch: 0.1 }, 0.4));
  Q(3.9, () => { V.vd -= 0.5; SND.thud(0.5); }); Q(4.35, () => { V.vd -= 0.7; V.vr += 0.3; SND.thud(0.7); jump(robin, 0.1, 0.2); });
  /* ...and the road says yes */
  const pos = { x: TX, v: 0, on: false, yaw: 0, vy: 0 }; S.tick((dt) => { if (!pos.on) return; pos.v = Math.min(pos.max, pos.v + pos.acc * dt); pos.x += pos.v * dt; pos.yaw += pos.vy * dt; V.spin += pos.v * dt / 0.43 * 0.4; V.g.position.x = pos.x; V.g.position.z = TZ + (pos.z || 0) + Math.sin(pos.yaw) * 0.25; V.g.rotation.y = pos.yaw; if (rnd() < dt * 26) S.bits(V3(pos.x + rnd(-2.4, 2.4), 0.1, V.g.position.z + rnd(-1, 1)), ['#fff', '#dfe6ff'], 1, 0.7, 0.7, 1.2); });
  Q(7.4, () => { SND.creak(); SND.creak(0.35); pos.on = true; pos.acc = 0.5; pos.max = 0.5; SND.music(null); SND.hush(true); }); Q(7.9, () => { S.say('oops'); });
  /* 9: laughing and sliding */
  t0 = 67.50; Q(0, () => {
    call.held = null; call.g.visible = false; pos.acc = 2.2; pos.max = 2.1; SND.skid(); SND.music('jingle', 208); SND.lv = 3; pos.z = 0; S.anim(5, (k) => { pos.z = 0.45 * smooth(k); }); S.anim(4.9, (k) => { pos.yaw = TAU * smooth(k); });
    /* Dad did not let go */ robin.removeFromParent(); V.g.add(robin); robin.userData.air = S.t + 99; robin.rotation.order = 'ZYX'; robin.userData.walk = 1; robin.userData.gait = 9; robin.position.set(-4.3, 0.55, 0); S.tick((dt, t) => { if (robin.parent !== V.g) return; robin.rotation.set(0, PI / 2, -0.92 + Math.sin(t * 7) * 0.07); robin.position.y = 0.42 + Math.abs(Math.sin(t * 8)) * 0.1; });
    S.shot({ x: 2.2, y: 1.7, z: 0.4, w: 9.6, h: 4.5, pw: 6.2, yaw: -0.14, pitch: 0.16, lx: 0 }, 0.5); at(0.55, () => S.shot({ x: 7.6, y: 1.7, z: 0.4, w: 11, h: 5.0, pw: 7.2, yaw: 0.05, pitch: 0.17, lx: 1 }, 4.5)); folk.forEach((m) => m !== robin && jump(m, 0.4)); lookAt(mom, 6, 0.5); lookAt(kinan, 6, 0.9); });
  Q(0.3, () => { S.say('slide'); SND.boing(); }); Q(1.1, () => { walk(kinan, 3.6, 2.1, 1.6, () => front(kinan, 0.5)); walk(mom, 2.6, 1.7, 1.5, () => front(mom, 0.6), {}); walk(vader, 1.1, 1.5, 1.8); walk(dog, 1.9, 2.4, 1.6); }); Q(2.75, () => S.shout('hee')); Q(4.35, () => S.shout('hee')); Q(3.2, () => { [kinan, mom].forEach((m, i) => { m.userData.air = 0; at(i * 0.1, () => jump(m, 0.3)); }); });
  /* 10: down the road after it. First their faces, then where they are going */
  t0 = 73.25; let run = 0; const runners = [[kinan, 0.9, 0.55, 0], [mom, -0.5, -0.75, 1], [dog, 2.2, -0.55, 2], [vader, 1.5, 1.5, 3]]; S.tick((dt, t) => { if (!run) return; run += dt; for (const [m, dx, z, i] of runners) { m.position.x = 24 + dx + Math.sin(t * 1.3 + i * 2) * 0.12 + run * 3.4; m.position.z = z; if (!m.userData.legs) m.position.y = Math.abs(Math.sin(t * 9 + i)) * 0.22; } });
  Q(0, () => {
    S.near.visible = true; run = 0.001; for (const [m] of runners) { m.userData.ta && (m.userData.ta.f = () => { }); m.userData.air = S.t + 99; m.rotation.set(0, m.userData.legs ? 1.42 : m === dog ? -0.5 : 1.1, 0); if (m.userData.legs) { m.userData.walk = 1; m.userData.gait = 19; m.position.y = 0; } else m.scale.x = m.userData.px; } pos.on = false; V.g.position.x = 90;
    S.shot({ x: 25.4, y: 1.35, z: 0.35, w: 4.9, h: 2.9, pw: 3.5, yaw: 1.3, pyaw: 1.48, pitch: 0.1, sub: 0.06, lx: 0 }); S.shot({ x: 25.4 + 2.35 * 3.4, y: 1.35, z: 0.35, w: 4.5, h: 2.7, pw: 3.4, yaw: 1.36, pyaw: 1.5, pitch: 0.1, sub: 0.07, lx: 0 }, 2.35); });
  Q(0.35, () => { S.say('catchit'); }); Q(1.7, () => SND.bark());
  Q(2.35, () => { pos.on = true; pos.x = 24 + run * 3.4 + 7; pos.v = pos.max = 6.6; pos.acc = 0; pos.yaw = 0.6; pos.vy = 2.3; pos.z = 0.4; SND.skid(0.6); const x = 24 + run * 3.4; S.shot({ x: x + 1.2, y: 1.95, z: 0.2, w: 8, h: 4.5, pw: 4.6, yaw: -1.36, pyaw: -1.5, pitch: 0.24, sub: 0.1, lx: 2.5 }); S.shot({ x: x + 1.2 + 2.3 * 3.0, y: 2.1, z: 0.2, w: 8.4, h: 4.7, pw: 4.8, yaw: -1.4, pyaw: -1.53, pitch: 0.24, sub: 0.1, lx: 2.5 }, 2.3); }); Q(3.4, () => S.shout('hee'));
  /* 11: and it is quiet again. Nearly */
  t0 = 77.75; Q(0, () => {
    run = 0; pos.on = false; S.near.visible = false; V.g.position.x = 90; for (const m of [mom, kinan, vader]) m.visible = false; dog.position.set(2.5, 0, -1.6); dog.visible = false; SND.mv = 0.6; SND.music('bells', 126); SND.lv = 0; S.shot({ x: -4.75, y: 1.5, z: -2.6, w: 7, h: 3.7, pw: 3.9, yaw: 0.06, pitch: 0.16, sub: 0.06 }); S.shot({ x: -4.65, y: 1.05, z: -2.0, w: 5.2, h: 2.8, pw: 3.2, yaw: 0.06, pitch: 0.22, sub: 0.2 }, 3.4); feather.scale.setScalar(2);
    feather.visible = true; S.anim(2.6, (k) => { const q = Math.sin(k * 11) * (1 - k); feather.position.set(-5.25 + q * 0.7, 0.07 + 2.8 * (1 - k), -1.35); feather.rotation.set(q * 0.7, 0.4 + k, q * 0.9); }, () => { SND.tone(1568, 0.5, 0.1, 'sine'); }); });
  Q(1.5, () => { S.ui.title(WORDS.last, 9, true); SND.bell(392, 0, 0.3); SND.bell(311, 0.32, 0.3); }); Q(2.5, () => { dog.visible = true; dog.position.set(-1.2, 0, -1.25); walk(dog, -3.95, -1.35, 0.95, () => { dog.userData.happy = 0; S.anim(0.5, (k) => { dog.rotation.z = Math.sin(k * PI * 2) * 0.08; }); }); });
  Q(4.35, () => { S.anim(0.2, (k) => { dog.rotation.y = 0.7 * smooth(k); }); SND.hush(true); at(0.3, () => { SND.barkQ(); jump(dog, 0.14, 0.22); }); }); Q(5.6, () => S.ui.dark(1)); Q(6.5, over); S.length = t0 + 6.5;
}

/* The curtain, the words and the skip button, and one promise: `over` is called exactly once, whatever happens. */
const CSS = `.xo{position:absolute;inset:0;overflow:hidden;background:#07040d;color:#fff;font-family:'Pixelify Sans',var(--display,monospace),monospace;z-index:9000;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.xo.xo-top{position:fixed}.xo canvas.xo-gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.xo i{position:absolute;left:0;right:0;height:var(--bar,0px);background:#07040d;pointer-events:none}.xo i:first-of-type{top:0}.xo i:last-of-type{bottom:0}
.xo-say{position:absolute;left:50%;bottom:calc(var(--bar,0px) + 8px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(680px,calc(100% - 24px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));box-sizing:border-box;background:rgba(18,9,28,.9);border:3px solid #f6c445;border-radius:10px;padding:8px 14px;font-size:clamp(16px,2.6vmin + 6px,24px);line-height:1.28;text-align:center;pointer-events:none}
.xo-say b{color:#ffd95a;font-weight:600;margin-right:.35em}
.xo-title{position:absolute;left:0;right:0;bottom:calc(var(--bar,0px) - 1px);background:linear-gradient(rgba(7,4,13,0),rgba(7,4,13,.82) 62%);text-align:center;font-weight:700;font-size:clamp(24px,7vmin,58px);line-height:1.1;padding:1.1em 16px calc(5vmin + env(safe-area-inset-bottom,0px));text-shadow:0 3px 0 #5a1030,0 0 18px rgba(0,0,0,.8);pointer-events:none;color:#fff3c4;animation:xo-in .5s ease-out both}.xo-title.big{font-size:clamp(30px,9.4vmin,78px);color:#ffd95a}
.xo-card{position:absolute;top:47%;transform:translateY(-50%) rotate(-1.6deg);background:#fff6dc;color:#3a1a22;border:5px solid #c2304a;outline:4px solid #2f6b3a;outline-offset:-12px;border-radius:6px;font-family:'Pixelify Sans',var(--display,monospace),monospace;box-shadow:0 14px 40px rgba(0,0,0,.55);box-sizing:border-box;padding:clamp(18px,4.4vmin,34px) clamp(20px,5vmin,38px);line-height:1.38;font-size:clamp(16px,2.5vmin + 6px,24px);animation:xo-card .55s cubic-bezier(.2,1.3,.4,1) both;pointer-events:none}.xo-card b{color:#a3122b;font-weight:600}
.xo.wide .xo-card{right:calc(5% + env(safe-area-inset-right,0px));width:min(46%,560px)}.xo.tall .xo-card{left:6%;right:6%;top:26%}
.xo-skip{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));min-width:64px;min-height:44px;padding:0 16px;font:600 18px 'Pixelify Sans',var(--display,monospace),monospace;color:#fff;background:rgba(18,9,28,.72);border:2px solid rgba(255,255,255,.55);border-radius:10px;cursor:pointer;touch-action:manipulation}.xo-skip:focus-visible{outline:3px solid #ffd95a;outline-offset:2px}
.xo-place{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));max-width:calc(100% - 120px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));box-sizing:border-box;min-height:44px;display:flex;align-items:center;padding:6px 14px;background:rgba(18,9,28,.82);border-left:5px solid #52dd72;border-radius:6px;font-weight:600;font-size:clamp(15px,2.3vmin + 6px,22px);line-height:1.2;pointer-events:none;animation:xo-in .35s ease-out both}.xo-place[hidden]{display:none}
.xo-dark{position:absolute;inset:0;background:#07040d;opacity:1;transition:opacity .8s linear;pointer-events:none}
@keyframes xo-in{from{opacity:0;transform:translateY(14px)}}@keyframes xo-card{from{opacity:0;transform:translateY(40%) rotate(5deg)}}
@media (prefers-reduced-motion:reduce){.xo-title,.xo-card,.xo-place{animation:none}}`;

function play(o, over, box) {
  const host = o.host || document.body, D = document, mk = (t, c, p = box) => { const e = D.createElement(t); if (c) e.className = c; p.appendChild(e); return e; };
  let R = null, S = null, raf = 0, last = 0, ended = false, sayT = 0, titT = 0, plT = 0, weak = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 3, dpr = Math.min(window.devicePixelRatio || 1, weak ? 1.25 : 2), pace = { t: 0, n: 0, bad: 0 }, W = 0, H = 0;
  const gl = mk('canvas', 'xo-gl'), b1 = mk('i'), b2 = mk('i'), say = mk('div', 'xo-say'), title = mk('div', 'xo-title'), place = mk('div', 'xo-place'), dark = mk('div', 'xo-dark'), skip = mk('button', 'xo-skip'); skip.type = 'button'; skip.textContent = o.skipLabel || 'Skip'; say.setAttribute('aria-live', 'polite'); say.hidden = title.hidden = place.hidden = true; b1.setAttribute('aria-hidden', 'true'); b2.setAttribute('aria-hidden', 'true'); dark.style.zIndex = 1; skip.style.zIndex = 2; let card = null;
  const ui = {
    say(who, text, secs) { say.textContent = ''; const b = D.createElement('b'); b.textContent = who + ':'; say.append(b, text); say.hidden = false; sayT = S.t + secs; },
    title(t, secs, big) { title.hidden = true; title.className = 'xo-title' + (big ? ' big' : ''); title.textContent = t; void title.offsetWidth; title.hidden = false; titT = S.t + secs; },
    /* where somebody is, in the corner */
    place(t, secs) { place.hidden = true; place.textContent = t; void place.offsetWidth; place.hidden = false; plT = S.t + secs; },
    card(html) { if (card) { card.remove(); card = null; } if (html) { say.hidden = true; card = D.createElement('div'); card.className = 'xo-card'; card.innerHTML = html; box.insertBefore(card, dark); } },
    dark(v) { dark.style.opacity = v; }
  };
  const size = () => { const w = box.clientWidth || window.innerWidth, h = box.clientHeight || window.innerHeight; if (!w || !h) return; W = w; H = h; box.classList.toggle('wide', w >= h); box.classList.toggle('tall', w < h); if (R) { R.setPixelRatio(dpr); R.setSize(w, h, false); } if (S) S.fit(w, h); };
  const lost = (e) => { e.preventDefault(); finish('failed'); }, vis = () => { if (D.hidden) SND.hush1(); last = 0; }, key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish('skipped'); } else if (/^(Enter| |Arrow.*)$/.test(e.key) || e.code === 'Space') { if (e.target !== skip) e.stopPropagation(); } };
  function finish(how) {
    if (ended) return; ended = true; cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('orientationchange', size); D.removeEventListener('visibilitychange', vis); window.removeEventListener('keydown', key, true); gl.removeEventListener('webglcontextlost', lost); try { ro && ro.disconnect(); } catch (e) { /* fine */ }
    try { SND.end(); } catch (e) { /* silent already */ } try { if (S) S.dispose(); } catch (e) { /* the page is going anyway */ } try { if (R) { R.dispose(); R.forceContextLoss(); } } catch (e) { /* fine */ } S = R = null; box.remove(); over(how);
  }
  const fail = (e) => { if (window.console && !ended) console.warn('XmasOpening: ' + (e && e.stack || e)); finish('failed'); };
  let ro = null; try { ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(box); } catch (e) { ro = null; }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', size); D.addEventListener('visibilitychange', vis); window.addEventListener('keydown', key, true); gl.addEventListener('webglcontextlost', lost); skip.addEventListener('click', (e) => { e.stopPropagation(); finish('skipped'); });
  /* touches stay in here: the game underneath must not jump. A touch on somebody makes them hop */
  for (const n of ['pointerdown', 'pointerup', 'pointermove', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) box.addEventListener(n, (e) => { e.stopPropagation(); if ((n === 'touchmove' || n === 'contextmenu') && e.cancelable) e.preventDefault(); }, { passive: false });
  gl.addEventListener('pointerdown', (e) => {
    if (!S) return; const r = gl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = 1 - (e.clientY - r.top) / r.height * 2, q = V3(0, 0, 0); let best = null, bd = 0.2; for (const m of S.tappable || []) { if (!m.visible) continue; m.getWorldPosition(q); q.y += m.userData.legs ? 1 : 0.4; q.project(S.cam); const d = Math.hypot((q.x - x) * r.width / r.height, q.y - y) / (m.userData.legs ? 1.5 : 1); if (d < bd) { bd = d; best = m; } }
    if (best) S.tapped(best); const p = V3(x, y, 0.5).unproject(S.cam).sub(S.cam.position).normalize().multiplyScalar(5).add(S.cam.position); S.bits(p, ['#ffd95a', '#fff', '#ff9ce0'], 5, 0.4, 0.5, 0.6);
  });
  /* a phone that can't keep up gets less to draw, a step at a time: a smaller picture first, then fewer flakes and shadows drawn less often, then no halos */
  let step = 0; const lighter = () => { if (!S || step > 4) return; step++; if (dpr > 1.3) { dpr = Math.max(1, dpr - 0.5); size(); return; } if (step < 3) step = 3; if (step === 3) { S.light = 3; S.flakes.geometry.setDrawRange(0, 170); } else if (step === 4) { S.light = 8; S.extra.forEach((m) => { m.visible = false; }); dpr = 0.8; size(); } else { dpr = 0.62; size(); } };
  let fr = 0; const loop = (t) => {
    if (ended) return; raf = requestAnimationFrame(loop); const dt = last ? (t - last) / 1000 : 0.016; last = t; if (D.hidden) return;
    try { for (let left = Math.min(dt, 0.4); left > 0.0005; left -= 0.05) { S.step(Math.min(left, 0.05)); if (ended) return; } /* a slow phone keeps up with the voices */ if (!say.hidden && S.t > sayT) say.hidden = true; if (!title.hidden && S.t > titT) title.hidden = true; if (!place.hidden && S.t > plT) place.hidden = true; if (S.light) { R.shadowMap.autoUpdate = false; if (fr++ % S.light === 0) R.shadowMap.needsUpdate = true; } S.draw(); } catch (e) { return fail(e); }
    if (dt < 0.4) { pace.t += dt; pace.n++; if (pace.t >= 1.5) { const f = pace.n / pace.t; pace.t = pace.n = 0; if (f < 26) { if (++pace.bad > (f < 16 ? 0 : 1)) { pace.bad = 0; lighter(); } } else pace.bad = 0; } }
  };
  (async () => {
    size(); SND.wake(o.audio, o.sound !== false);
    R = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; size();
    const clips = Object.keys(LINES).map((k) => SND.load(k, o.clip ? o.clip(LINES[k][0] || 'KINAN', LINES[k][1]) || '' : (o.audioBase || 'audio/') + LINES[k][3] + '.mp3').catch(() => { /* this one gets mumbled */ })), nap = (ms) => new Promise((r) => setTimeout(r, ms)); await nap(30); if (ended) return;
    S = new Scene(R, W, H, ui); theOpening(S, () => finish('done')); await nap(0); if (ended) return;
    /* everything is drawn once behind the curtain, so the phone has nothing left to prepare in the middle of the scene */
    S.step(0.001); const hid = [], fc = []; S.scene.traverse((q) => { if (q.isLight) return; if (!q.visible) { q.visible = true; hid.push(q); } if (q.frustumCulled) { q.frustumCulled = false; fc.push(q); } }); if (R.compileAsync && R.extensions.has('KHR_parallel_shader_compile')) await Promise.race([R.compileAsync(S.scene, S.cam), nap(3000)]); if (ended) return; S.draw(); hid.forEach((q) => { q.visible = false; }); fc.forEach((q) => { q.frustumCulled = true; });
    await Promise.race([Promise.all(clips), nap(3500)]); if (ended) return; clearTimeout(late); size(); dark.style.opacity = 0; if (o.onStart) try { o.onStart(); } catch (e) { /* theirs */ } raf = requestAnimationFrame(loop);
  })().catch(fail);
  /* a phone that has not got it going after 15 seconds goes back to the game */
  const late = setTimeout(() => { if (!raf) fail('too slow to start'); }, 15000);
  box.__xo = { get stage() { return S; }, ui, lighter }; return { stop: () => finish('skipped') };
}

return { play, CSS };
}
let made = 0;
function playIt(o) {
  o = o || {}; if (running) running.stop(); let told = false, inner = null, stopped = false; const box = document.createElement('div'), host = o.host || document.body, me = { stop: () => { if (inner) inner.stop(); else { stopped = true; end('skipped'); } } }, st = document.createElement('style'), back = document.activeElement;
  const end = (how) => { if (told) return; told = true; clearTimeout(slow); st.remove(); box.remove(); if (running === me) running = null; try { if (back && back.focus && back.isConnected) back.focus({ preventScroll: true }); } catch (e) { /* fine */ } if (o.onDone) o.onDone(how); };
  /* the 3D code has 10 seconds to arrive */
  const slow = setTimeout(() => { if (!inner) { stopped = true; end('failed'); } }, 10000); running = me; box.className = 'xo' + (host === document.body ? ' xo-top' : ''); box.style.cssText = 'background:#07040d;inset:0;position:' + (host === document.body ? 'fixed' : 'absolute'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'The Christmas opening'); host.appendChild(box); made++;
  load(o.three).then((T) => { if (stopped || told) return; const m = make(T); st.textContent = m.CSS; document.head.appendChild(st); inner = m.play(o, end, box); }).catch((e) => { stopped = true; if (window.console) console.warn('XmasOpening: ' + (e && e.message || e)); end('failed'); });
  return me;
}
window.XmasOpening = { play: playIt, prepare: (o) => load(o && o.three).then(() => true, () => false), get playing() { return !!running; } };
})();
