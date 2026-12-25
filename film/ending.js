/* ============================================================================
   THE ENDING OF WORLD 11 AND THE FINALE OF SEASON 2 AS FILMS, 3D that looks 2D (the third one after opening.js and xmas-*.js): the game's own flat pixel
   people, thick enough to turn round, in a deep, lit, blocky place.

   The game keeps the lead (index.html, block "THE ENDING"): its clock, its lines, its subtitles, SKIP, what is saved. This file only draws "beat number i,
   so many milliseconds in", so every beat can be jumped to, and the drawn scene can take over at any moment from the very same place.

     film = KvmEnding.play({
       host, before,            // the element to cover, and what it goes in front of (the game's subtitle)
       three: 'path of three.module.js', or an already loaded THREE (r160)
       beats: [{ name, dur, lines: [[ms, id, who, text, ms long]] }],
       last: false,             // true: the finale after World 15 (its globe is full of lights)
       words: { banner: [..], name: [..], party: '..', india: '..', tbc: '..', card: [..], cardAt: ms, credits: [[text, kind]], tap: '..' },
       audio, sound, vol,       // the game's AudioContext, is the sound on, how loud { voice, music, sfx }
       onReady: () => {},       // the first picture can be drawn
       onFail: () => {}         // no 3D, too slow, 3D lost halfway: draw it the old way from here on. Called once at most
     })
     film.frame(i, ms)          // draw beat i at that moment
     film.stop()                // take everything away
   Nothing here starts by itself, keeps anything, or stays behind.
   ============================================================================ */
(function () {
'use strict';
let THREE_ = null, loading = null, running = null;
function load(src) {
  if (THREE_) return Promise.resolve(THREE_);
  if (src && typeof src === 'object') return Promise.resolve(THREE_ = src);
  if (!loading) { loading = import(new URL(src, document.baseURI).href).then((t) => (THREE_ = t)); loading.catch(() => { loading = null; }); }
  return loading;
}
/* everything below is made fresh for each showing and thrown away after it */
function make(T) {

const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, out = (x) => 1 - (1 - clamp(x, 0, 1)) ** 3, inn = (x) => clamp(x, 0, 1) ** 2.4;
const back = (x) => { x = clamp(x, 0, 1) - 1; return 1 + 2.7 * x * x * x + 1.7 * x * x; };   /* a little too far, and back */
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const V3 = (x, y, z) => new T.Vector3(x, y, z);
const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const near = (rate, dt) => 1 - Math.exp(-rate * dt);

/* ---------- drawing textures ---------- */
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function tex(w, h, draw, o = {}) {
  const t = new T.CanvasTexture(canvas(w, h, draw)); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  if (o.pixel) { t.magFilter = T.NearestFilter; t.minFilter = T.NearestFilter; t.generateMipmaps = false; }
  return t;
}
/* pixels that stay sharp up close and do not shimmer far away: every one is painted k times as big */
const pixS = (w, h, k, draw) => tex(w * k, h * k, (g) => { g.imageSmoothingEnabled = false; g.scale(k, k); draw(g, w, h); });
const px1 = (g, c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const mixc = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
const FONT = "'Pixelify Sans', monospace";

/* ---------- the people: the same pixels as in the game (index.html, the family's sprites), built here as little solid figures ---------- */
const PAL = { g: '#4a4f57', w: '#f4f1e8', h: '#4a2c1a', s: '#d9a27a', k: '#1b1220', r: '#c2414f', c: '#ece4d2', m: '#7d1f33', y: '#f6c445', j: '#3f63a8', H: '#2b2126', t: '#b88a3e', d: '#3b2618', p: '#9b2d6b', J: '#2b2f45', b: '#2a5bd7', o: '#ff8a3d', R: '#e8364b', P: '#f39ac0', u: '#7a3f26', E: '#44c55a', G: '#2f6b3a', T: '#c4ad84', V: '#8a8a98', q: '#6b6f7a', Q: '#c9c9cf', F: '#4f7a5a', a: '#9a9aa6', A: '#5e5e6a', n: '#a8692e', L: '#6b3f18', W: '#f0e2c8', Y: '#f3e6a6', S: '#c98d63', l: '#c6f03a', v: '#5b46a8', K: '#b97f57', x: '#43328a', X: '#473539', z: '#1f2236', f: '#ecbd98', e: '#2f9a95', i: '#b49ad8' };
const SPR = {
  kinan: { rows: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhsssssshhk..', '..khsddssddshk..', '.kSssskssksssSk.', '.kSssssssssssSk.', '.hksssussusssk..', '.dhksssuusssk...', '.hkrrrrrrrrrrk..', 'dkrrrrryyrrrrrk.', 'hkrrrrrwwrrrrrk.', 'Rsrrrrrwwrrrrrsk', 'ksrrrrmmmrrrrrsk', '..kjjjjjjjjjjk..', '..kjjjj..jjjjk..', '....jjj..jjj....', '...JRJJ..JJRJ...', '...wwww..wwww...'] },
  mom: { rows: ['......kkkk......', '.....kHHHHk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHk..', '..kHSkSSSSkSHk..', '..kHSSSSSSSSHk..', '..kHSSmwwmSSHk..', '...kHSSSSSSHk...', '..kvvSSSSSSvvk..', '.kvvvvwSSwvvvvk.', '.kvvvvvwwvvvvvk.', 'kSvvvvvvvvvvvvSk', 'kSvvvvvvvvvvvvSk', '..kJJJJJJJJJJk..', '..kJJJ....JJJk..', '....JJJ..JJJ....', '....JJJ..JJJ....', '...kkkk..kkkk...'] },
  dad: { rows: ['....kkkkkkk.....', '...kqqqqqqqk....', '..kqqqqqqqqqk...', '..kAAAAAAAAAAAk.', '..kaffffffffak..', '..kafkffffkfak..', '..kffffffffffk..', '..kffddddddffk..', '...kffmmmmffk...', '.kJJJJJJJJJJJJk.', 'kJJQJJJJJJJJQJJk', 'kJJQJJJJJJJJQJJk', 'kfQQQQQQQQQQQQfk', 'kfJJJJJJJJJJJJfk', '..kJJJJ..JJJJk..', '....JJJ..JJJ....', '....JJJ..JJJ....', '...kkkk..kkkk...'] },
  chenoa: { rows: ['....kkkkkkk.....', '...kHHHHHHHk.kk.', '..kHHHHHHHHHkHHk', '..kHHHHHHHHkyHHk', '..kHHSSSSSHHkHHk', '..kHSkSSSSkSkkHk', '..kHSSSSSSSSk.kk', '..kSSSmwwmSSk...', '...kSSSSSSSk....', '..kHHHrSSrHHHk..', '.kHHHHrrrrHHHHk.', 'kHHHHwrrrrrHHHHk', 'kHHHrrrrrrrrHHHk', 'kSSkrrrrrrrrkSSk', 'kSSkrrrrrrrrkSSk', 'kSSkrrrmrrrrkSSk', '.kkkrrrmwrrrkkk.', '..krrrrrrrrrrk..', '..kJJJJJJJJJJk..', '..kJJJJ..JJJJk..', '..kJJJk..kJJJk..', '...VVVV..VVVV...', '..VVVVV..VVVVV..'] },
  annie: { rows: ['...kkkkkkkkk....', '..kHHHHHHHHHHk..', '.kHHHHHHHHHHHHk.', '.kHHKKKKKKKHHHk.', 'kHHKkKKKkKKHHHk.', 'kHHKKKKKKKKHHHHk', 'kHHKKmwwmKKHHHHk', 'kHHHKKKKKKHHHHk.', 'kHHknnHHnnkHHHk.', '.kHknnnHnnnkHk..', '.kKnnnnLnnnnKk..', '..knLLLLLLLnk...', '..knnnnLnnnnk...', '..knnnnLnnnnk...', '..kHHHH..HHHHk..', '....kkk..kkk....', '....kkk..kkk....', '...kkkk..kkkk...'] },
  shad: { rows: ['QQQ..kkkkkk.....', 'an.kkbbbbbbkk...', '.nkbbbbbbbbbbk..', '.nbbbbbbbbbbbbk.', '.nkhHHHsHHHshk..', '.nkhssssssssk...', 'kQkhsLLLLsshk...', 'kQ.kswwwwssk....', 'kgkgoloooologk..', '.kggoloooologgk.', '.kgggloooolgQgk.', '.kgggllllllQQQk.', '..kLLLyLLLykLk..', '..knnnnnnnnnnk..', '..knnnn..nnnnk..', '....nnn..nnn....', '....nnn..nnn....', '...kkkk..kkkk...'] },
  oma: { rows: ['....kkkkkkkk....', '...kaaaaaaaak...', '..kaaaaaaaaaak..', '..kaSSSSSSSSak..', '..kpkpSSpkpSak..', '..kaSSSSSSSSak..', '..kaSSmwwmSSak..', '...kaSSSSSSaQk..', '..keeyRbyRbyeQk.', '.keeeewwwweeeQk.', '.keeeewwwweeeek.', 'kSeeeewwwweeeeSk', 'QkppppppppppppkQ', 'Q.kpppppppppppkQ', 'Q.kpppp..ppppk.Q', '....qqq..qqq....', '....qqq..qqq....', '...kkkk..kkkk...'] },
  nana: { rows: ['...kwkwkwkwk....', '..kwwwwwwwwwwk..', '.kwwwwwwwwwwwwk.', '.kwwffffffffwwk.', '.kwykyffykyfwwk.', '..kwffffffffwk..', '..kwffPmmPffwk..', '...kwffffffwk...', '..kiiiiLLiiiik..', '.kiiiiLiiLiiiik.', '.kiiikAAkAAkiiik', 'kfiiikAAkAAkiifk', 'kfiiiiiiiiiiiifk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..', '....qqq..qqq....', '....qqq..qqq....', '...kkkk..kkkk...'] },
  grandpa: { rows: ['....y.y.y.y.....', '....yyyyyyyy....', '...kffffffffk...', '..kwffffffffwk..', '..kwkkkfkkkfwk..', '..kfkwkfkwkffk..', '..kffffffffffk..', '..kfwwwwwwwwfk..', '...kfffddfffk...', '..knnRRRRRRnnk..', '.knnnRwRRwRnnnk.', '.knnnRRRRRRnnnk.', 'kfnnnRRRRRRnnnfk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..', '....qqq..qqq....', '....qqq..qqq....', '...kkkk..kkkk...'] },
  sabumnim: { rows: ['....kkkkkkkk....', '...kHHHHHHHHk...', '..kQHHHHHHHHQk..', '..kQssssssssQk..', '..ksaassssaask..', '..kssksssskssk..', '..kssssSSssssk..', '..kssssddssssk..', '...kssssssssk...', '.....kssssk.....', '..kwwwkwwkwwwk..', '.kwwwwwkkwwwwwk.', '.kwwwwwwkwwwwwk.', 'kswwwwwwwkwwwwsk', 'ksHHHHHHHHHHHHsk', '..kwwwwHwHwwwk..', '..kwwwwwwwwwwk..', '..kwwww..wwwwk..', '...wwww..wwww...', '...wwww..wwww...', '...ssss..ssss...'] },
  drizzle: { rows: ['....kkkk..kkk...', '...kaaaakkaaak..', '..kaaaaaaaaaaak.', '.kaaaaaaaaaaaaak', 'kaaawkaaaawkaaak', 'kaaawkaaaawkaaak', 'kaaaaaaaaaaaaaak', 'kaaaaakkkkaaaaak', 'kAaaaaaaaaaaaaAk', '.kAAAAAAAAAAAAk.', '..kkkkkkkkkkkk..', '...j..j..j..j...'] },
  ginger: { map: { a: '#ec8f3a', A: '#c7652a', W: '#ffe7c8', w: '#79c24a' }, rows: ['..k......k..', '.kak....kak.', '.kaPk..kPak.', '.kaAaaaaAaa.', '.kawkaakwak.', '.kaWWPPWWaak', '.kaWWWWWWAAk', '.kW.kWW.kWAk', '..k.k..k.k..'] },
  chikastino: { map: { W: '#f7f3ec', L: '#2e2420', P: '#e9737d' }, rows: ['..........LL..', '.........LLWk.', 'L........LkLWk', '.k......kWLWWk', '..kWWWWWWWWWPk', '..kWWWLLWWWWWk', '..kWWWLWWWWWWk', '..kWWWWWWWWWWk', '..kW.W....W.Wk', '..kk.k....k.kk'] },
  vader: { map: { a: '#2c2c36', A: '#1e1e26', y: '#d8d24a', P: '#7a5a6a' }, rows: ['..k......k..', '.kak....kak.', '.kaPk..kPak.', '.kaaaaaaaaa.', '.kaykaakyak.', '.kaaaPPaaaak', '.kaaaaaaaAAk', '.ka.kaa.kAAk', '..k.k..k.k..'] },
  hunter: { map: { n: '#22222a', W: '#f7f4ee', P: '#e9737d' }, rows: ['..........nk..', '.........nnnk.', 'W........nWnnk', '.n......knWWWk', '..knnnnnnnWWPk', '..knnnnnnnWWWk', '..kWWnnnnnnWWk', '..kWWWnnnnnWWk', '..kW.W....W.Wk', '..kk.k....k.kk'] },
  duchess: { map: { o: '#ec8f3a', H: '#2a2420', w: '#fbf6ee', Y: '#e0a63a' }, rows: ['.ok......Hk.', 'kook.ww.kHHk', 'koowkwwwkHHk', 'kowwwwwwwwwk', 'kowYkwwkYwwk', 'wwwwwPPwwwwk', 'kooowwwwwHHw', 'wo.kow.kwHHk', '.k.k..k.k.w.'] },
  tuxedo: { map: { a: '#26262e', A: '#1a1a20', w: '#f6f4ee', P: '#ff9fb0' }, rows: ['..k......k..', '.kak....kak.', '.kaPk..kPak.', '.kaaaaaaaaa.', '.kakkaakkak.', '.kaawPPwaaak', '.kaawwwwaAAk', '.kw.kww.kwAk', '..k.k..k.k..'] },
  glitchy: { map: { M: '#ff3df0', v: '#7a2fd0', V: '#8f45e6', c: '#00ffd0' }, rows: ['kkkkkkkkkkkkkkkk', 'kMMMMMMMMMMMMMMk', 'kMMMMMMMMMMMMMMk', 'kVvvvvvvvvvvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kVvvvwwwwwwvvvvk', 'kvvvvkkkkkkvvvvk', 'kcccccccccccccck', 'kcccccccccccccck', 'kvvvvvvvvvvvvvvk', 'kkkkkkkkkkkkkkkk'] }
};
/* rows as they are from behind, in the front's own columns (never a hole and never an extra pixel, so the outline stays the same) */
const BACK = {
  kinan: { 2: '..khhhhhhhhhhk..', 3: '..khhhdhhdhhhk..', 4: '.kSshhhhhhhhsSk.', 5: '.kSshhdhhdhhsSk.', 6: '.hkhhhhhhhhhhk..', 7: '.dhksshhhhssk...', 9: 'dkrrrrrrrrrrrrk.', 10: 'hkrrrrrrrrrrrrk.', 11: 'Rsrrrrrrrrrrrrsk', 12: 'ksrrrrrrrrrrrrsk' },
  mom: { 2: '...kkHkkkkHkk...', 4: '..kHHHHXHHHHHk..', 5: '..kHHHHHXHHHHk..', 6: '..kHHHHXHHHHHk..', 7: '...kHHHHXHHHk...', 8: '..kvvkHXHHkvvk..', 9: '.kvvvvkHHkvvvvk.', 10: '.kvvvvvvvvvvvvk.', 11: 'kSvvvvvxxvvvvvSk', 12: 'kSvvvvvxxvvvvvSk', 14: '..kJzz....zzJk..' },
  shad: { 4: '.nkhhhhhhhhhhk..', 5: '.nkhhhdhhdhhk...', 6: 'kQkhhhhhhhhhk...', 7: 'kQ.ksssssssk....', 8: 'kgkgoolooloogk..', 9: '.kggooolloooggk.', 10: '.kgggoolloogQgk.', 12: '..kLLLLLLLLkLk..', 14: '..kunnu..unnuk..' },
  dad: { 3: '..kqqqqAAqqqqqk.', 4: '..kaaaaaaaaaak..', 5: '..kaaaaaaaaaak..', 6: '..kaaaaaaaaaak..', 7: '..kffffffffffk..', 8: '...kffffffffk...', 10: 'kJJJJJJJJJJJJJJk', 11: 'kJJJJJJJJJJJJJJk' },
  annie: { 3: '.kHHHHHHHHHHHHk.', 4: 'kHHHHHHHHHHHHHHk', 5: 'kHHHHHXHHHXHHHHk', 6: 'kHHHHHHHHHHHHHHk', 7: 'kHHHHXHHHXHHHHk.', 8: 'kHHHHHHHHHHHHHk.', 9: '.kHHHHHHHHHHHk..', 10: '.kKnHHHHHHnnKk..', 11: '..knLLLLLLLnk...', 12: '..knnnnnnnnnk...', 13: '..knnnnnnnnnk...' },
  chenoa: { 4: '..kHHHHHHHHHkHHk', 5: '..kHHHXHHHHkkkHk', 6: '..kHHHHHXHHHk.kk', 7: '..kkHHHHHHHkk...', 8: '...kSSSSSSSk....', 9: '..kHHHrHHrHHHk..', 10: '.kHHHHrHHrHHHHk.', 11: 'kHHHHHHrrHHHHHHk', 12: 'kHHHrrrrrrrrHHHk', 13: 'kSSkHHrrrrHHkSSk', 14: 'kSSkHHrHHrHHkSSk', 15: 'kSSkHHHHHHHHkSSk', 16: '.kkkJJJJJJJJkkk.', 17: '..kJJJJJJJJJJk..' },
  grandpa: { 3: '..kwwwwwwwwwwk..', 4: '..kwwwwwwwwwwk..', 5: '..kwwwwwwwwwwk..', 6: '..kffffffffffk..', 7: '..kffffffffffk..', 8: '...kffffffffk...', 9: '..knnnnnnnnnnk..', 10: '.knnnnnnnnnnnnk.', 11: '.knnnnnnnnnnnnk.', 12: 'kfnnnnnnnnnnnnfk' }
};
function backRows(name) { const s = SPR[name]; if (s.back) return s.back; const b = BACK[name] || {}; return (s.back = s.rows.map((r, y) => { const q = b[y]; return q ? [...r].map((c, x) => (c === '.' ? '.' : q[x] && q[x] !== '.' ? q[x] : c)).join('') : r; })); }
/* the same rows without the arms: for whoever is using them */
const NOARM = { chenoa: { 11: '.kHHHwrrrrrHHHk.', 12: '..kHrrrrrrrrHk..', 13: '...krrrrrrrrk...', 14: '...krrrrrrrrk...', 15: '...krrrmrrrrk...', 16: '...krrrmwrrrk...' }, annie: { 10: '..knnnnLnnnnk...' }, shad: { 10: '.kgggloooolggk..', 11: '.kgggllllllggk..' } }, NOARMB = { chenoa: { 11: '.kHHHHHrrHHHHHk.', 12: '..kHrrrrrrrrHk..', 13: '...kHHrrrrHHk...', 14: '...kHHrHHrHHk...', 15: '...kHHHHHHHHk...', 16: '...kJJJJJJJJk...' }, annie: { 10: '..knHHHHHHnnk...' }, shad: { 10: '.kgggoollooggk..', 11: '.kgggllllllggk..' } };
function armless(name, rows, rear) { const fix = (rear ? NOARMB : NOARM)[name]; return rows.map((r, y) => { if (fix && fix[y]) return fix[y]; if (fix || y < 9) return r; const a = [...r], sk = /[sSfK]/; for (let i = 0; i < 3; i++) if (sk.test(a[i]) && a[i + 1] !== 'k') { a[i] = 'k'; if (a[i - 1] === 'k') a[i - 1] = '.'; break; } for (let i = 15; i > 12; i--) if (sk.test(a[i])) { a[i] = 'k'; if (a[i + 1] === 'k') a[i + 1] = '.'; break; } return a.join(''); }); }
/* rows as a solid body: thickest in the middle, its dark edge one step thinner, only the outside faces built. One pixel is one unit, its feet are at 0 */
const GEO = {};
function solid(key, rows, map, behind, deep = 6.4) {
  let g = GEO[key]; if (g) return g; behind = behind || rows;
  const H = rows.length, W = rows[0].length, P = [], Nn = [], C = [], I = [], k = new T.Color(), at = (q, x, y) => { const c = q[y] && q[y][x]; return !c || c === '.' ? null : (map && map[c]) || PAL[c]; };
  const edge = (x, y) => !at(rows, x - 1, y) || !at(rows, x + 1, y) || !at(rows, x, y - 1) || !at(rows, x, y + 1), hd = (x, y) => (edge(x, y) ? deep / 2 - 0.8 : deep / 2);
  const quad = (a, b, c, d, n, col) => { k.set(col); const i = P.length / 3; for (const v of [a, b, c, d]) { P.push(v[0], v[1], v[2]); Nn.push(n[0], n[1], n[2]); C.push(k.r, k.g, k.b); } I.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(rows, x, y); if (!c) continue; const cb = at(behind, x, y) || c, x0 = x - W / 2, x1 = x0 + 1, y1 = H - y, y0 = y1 - 1, z = hd(x, y);
    quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1], c); quad([x1, y0, -z], [x0, y0, -z], [x0, y1, -z], [x1, y1, -z], [0, 0, -1], cb);
    /* seen from the side: the colour next to the dark edge, so nobody turns into a black bar */
    const inside = (q, own, dx, dy) => { if (own !== PAL.k) return own; for (let i = 1; i < 4; i++) { const w = at(q, x + dx * i, y + dy * i); if (!w) break; if (w !== PAL.k) return w; } return own; };
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const n = at(rows, x + dx, y + dy), nz = n ? hd(x + dx, y + dy) : -1; if (nz >= z) continue; const bits = nz < 0 ? [[-z, 0, 1], [0, z, 0]] : [[nz, z, 0], [-z, -nz, 1]];
      for (const [a, b, rear] of bits) { const col = nz < 0 ? inside(rear ? behind : rows, rear ? cb : c, -dx, -dy) : rear ? cb : c;
        if (dx < 0) quad([x0, y0, a], [x0, y0, b], [x0, y1, b], [x0, y1, a], [-1, 0, 0], col); else if (dx > 0) quad([x1, y0, b], [x1, y0, a], [x1, y1, a], [x1, y1, b], [1, 0, 0], col);
        else if (dy < 0) quad([x0, y1, b], [x1, y1, b], [x1, y1, a], [x0, y1, a], [0, 1, 0], col); else quad([x0, y0, a], [x1, y0, a], [x1, y0, b], [x0, y0, b], [0, -1, 0], col); }
    }
  }
  g = GEO[key] = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
const boxG = (w, h, d) => new T.BoxGeometry(w, h, d), lamb = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: c }, o)), flat = (c, o) => new T.MeshBasicMaterial(Object.assign({ color: c, toneMapped: false }, o));
/* e: eyes, m: mouth [from, to, row], s: skin. a: where an arm begins [beside the middle, row], how long, sleeve, hand. n: how many rows are legs, c: the middle of the body. hat: [its middle, the row it sits on, how wide] */
const WHO = {
  kinan: { say: 'KINAN', e: [[6, 4], [9, 4]], m: [7, 8, 7], s: '#d9a27a', a: [5.7, 9.2, 4.4, '#c2414f', '#d9a27a'], hat: [0, 2, 10] },
  mom: { say: 'MOM', e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63', a: [6, 9.4, 4.4, '#5b46a8', '#c98d63'], hat: [0, 2.6, 11] },
  dad: { say: 'DAD', e: [[5, 5], [10, 5]], m: [6, 9, 8], s: '#ecbd98', a: [6.4, 10, 4.4, '#2b2f45', '#ecbd98'], hat: [-0.5, 2, 11] },
  chenoa: { say: 'CHENOA', e: [[5, 5], [10, 5]], m: [6, 9, 7], s: '#c98d63', a: [6.2, 10.4, 5.4, '#2b2126', '#c98d63'], n: 4, hat: [-0.6, 2.4, 10] },
  annie: { say: 'ANNIE', e: [[4, 4], [8, 4]], m: [5, 8, 6], s: '#b97f57', a: [5, 9.6, 4.2, '#a8692e', '#b97f57'], c: -1, hat: [-0.6, 2, 12] },
  shad: { say: 'SHAD', e: [[7, 4], [11, 4]], m: [5, 8, 7], s: '#d9a27a', a: [5.8, 9, 4.6, '#4a4f57', '#d9a27a'], hat: [0, 1.6, 11], blind: true },
  oma: { say: 'GRANDMA', e: [[4, 4], [9, 4]], m: [6, 9, 6], s: '#c98d63', a: [6, 9.4, 4.4, '#2f9a95', '#c98d63'], blind: true },
  nana: { say: 'GRANDMA OL', e: [[5, 4], [9, 4]], m: [6, 7, 6], s: '#ecbd98', a: [6, 9.4, 4.4, '#b49ad8', '#ecbd98'], blind: true },
  grandpa: { say: 'GRANDPA', e: [[5, 5], [9, 5]], m: [6, 8, 8], s: '#ecbd98', a: [6, 10, 4.4, '#a8692e', '#ecbd98'], blind: true },
  sabumnim: { say: 'SABUMNIM', e: [[5, 5], [10, 5]], m: [6, 9, 8], s: '#d9a27a', a: [6.2, 11.6, 4.6, '#f4f1e8', '#d9a27a'], n: 5 }
};
/* what somebody is doing. Every beat starts from this */
const still = () => ({ turn: 0, ry: 0, walk: 0, w: 0, gait: 16, lean: 0, tip: 0, sq: 0, sqv: 0, talk: 0, joy: false, gasp: false, sleep: false, wide: false, armL: null, armR: null, waveL: 0, waveR: 0, kick: 0, sit: 0, hopT: 0, sway: 0, says: null, up: 0, look: 0 });
function puppet(S, name, px = 0.08) {
  const F = WHO[name], rows = SPR[name].rows, rear = backRows(name), nl = F.n || 3, N = rows.length, up = rows.slice(0, -nl), low = rows.slice(-nl), M = lamb('#ffffff', { vertexColors: true }), g = new T.Group(), b = new T.Group(), y0 = (r) => N - 1 - r, X = (u) => u + 0.5 - 8;
  const m0 = new T.Mesh(solid(name + '_b', up, null, rear.slice(0, -nl)), M), m1 = new T.Mesh(solid(name + '_a', armless(name, up, false), null, armless(name, rear.slice(0, -nl), true)), M); for (const m of [m0, m1]) { m.position.y = nl; m.castShadow = m.receiveShadow = true; b.add(m); } m1.visible = false; g.add(b);
  const legs = [0, 1].map((k) => { const half = (r) => [...r].map((c, i) => ((i < 8) === (k === 0) ? c : '.')).join(''), m = new T.Mesh(solid(name + '_l' + k, low.map(half), null, rear.slice(-nl).map(half), 5), M), h = new T.Group(); m.position.y = -nl; m.castShadow = true; h.position.y = nl; h.add(m); g.add(h); return h; });
  const zf = 3.2, bx = (w, h, c, d = 0.3) => new T.Mesh(boxG(w, h, d), lamb(c)), put = (m, x, y, z) => { m.position.set(x, y, z); m.visible = false; b.add(m); return m; };
  /* eyes that blink, that are closed for joy or for sleep, and that pop */
  const lids = F.blind ? [] : F.e.map(([ex, ey]) => put(bx(1.04, 1.04, F.s), X(ex), y0(ey) + 0.5, zf)), lash = F.blind ? [] : F.e.map(([ex, ey], i) => put(bx(2.1, 0.5, '#2a1620', 0.36), X(ex) + (i ? 0.2 : -0.2), y0(ey) + 0.3, zf + 0.02)), joy = F.blind ? [] : F.e.map(([ex, ey]) => { const q = new T.Group(); for (const [u, v] of [[-0.85, -0.3], [0, 0.35], [0.85, -0.3]]) { const m = bx(0.9, 0.6, '#1b1220', 0.36); m.position.set(u, v, 0); q.add(m); } return put(q, X(ex), y0(ey) + 0.55, zf + 0.02); });
  const pop = F.blind ? [] : F.e.map(([ex, ey]) => { const q = new T.Group(), a = new T.Mesh(boxG(2.5, 2.7, 0.3), flat('#ffffff')), p = new T.Mesh(boxG(1.05, 1.2, 0.3), flat('#1b1220')), e = bx(3.1, 3.3, '#1b1220', 0.2); p.position.z = 0.12; q.add(e, a, p); return put(q, X(ex), y0(ey) + 0.6, zf + 0.05); });
  const mo = new T.Group(), mw = F.m[1] - F.m[0] + 1, m2 = bx(mw + 0.5, 1, '#3a0a18'), tg = bx(mw - 0.4, 0.4, '#e0607a', 0.34); tg.position.set(0, -0.28, 0.02); mo.add(m2, tg); put(mo, X((F.m[0] + F.m[1]) / 2), y0(F.m[2]) + 0.2, zf);
  /* arms: a sleeve and a hand with a dark edge, that turn at the shoulder. Only there while they do something */
  const arms = [-1, 1].map((s) => { const [ax, ar, len, cs, ch] = F.a, h = new T.Group(), B = new Bat(); B.box(3.4, len + 2.4, 2, 0, -len - 1.9, 0, PAL.k, 1).box(2.1, len, 3, 0, -len, 0, cs, 1).box(2.1, 1.5, 3, 0, -len - 1.5, 0, ch, 1); const m = B.mesh(M, true, false); h.add(m); h.position.set((F.c || 0) + s * ax, y0(ar) + 0.6, 0.6); h.visible = false; b.add(h); h.userData = { a: 0, f: 0, s }; return h; });
  const hat = new T.Group(), [hx, hy] = F.hat || [0, 2, 10]; hat.position.set(hx, y0(hy) + 0.5, 0); b.add(hat);
  g.scale.setScalar(px); S.scene.add(g); g.visible = false; const u = g.userData = Object.assign(still(), { px, name, body: b, hat, arms, tall: N * px }); let bl = rnd(1, 4); const ph = rnd(9); S.folk[F.say] = S.cast[name] = g;
  S.tick((dt, t) => {
    if (!g.visible) return; bl -= dt; if (bl < 0) bl = rnd(1.6, 5); const tk = S.talking(u, t), shut = u.sleep, big = u.wide && !shut, glad = u.joy && !big && !shut; lids.forEach((l) => { l.visible = shut || glad || (bl < 0.12 && !big); }); lash.forEach((l) => { l.visible = shut; }); joy.forEach((l) => { l.visible = glad; }); pop.forEach((l) => { l.visible = big; if (big) l.children[2].position.set(u.look * 0.6, 0, 0.12); });
    const open = tk ? 0.8 + 1.1 * Math.abs(Math.sin(t * 15 + ph)) : u.gasp ? 2 : glad && !u.hum ? 1.5 : 0; mo.visible = open > 0; mo.scale.y = open || 1; mo.position.y = y0(F.m[2]) + 0.7 - 0.5 * open * 0.9;
    /* a turn is quick, and never stops halfway: nobody is thin */
    const d = u.turn - u.ry; u.ry = Math.abs(d) < 0.01 ? u.turn : u.ry + d * near(24, dt); g.rotation.y = u.ry;
    u.sqv += (-u.sq * 260 - u.sqv * 13) * dt; u.sq += u.sqv * dt; const s0 = clamp(u.sq, -0.45, 0.45); b.rotation.z = (tk && !calm ? Math.sin(t * 11) * 0.03 : 0) + u.lean + u.sway * Math.sin(t * 5 + ph); b.rotation.x = u.tip;
    u.w = lerp(u.w, u.walk, near(14, dt)); const s = Math.sin(t * u.gait + ph), kick = u.kick; legs[0].rotation.x = s * 0.8 * u.w - u.sit * 1.45; legs[1].rotation.x = -s * 0.8 * u.w - u.sit * 1.45; legs[0].rotation.z = -kick; legs[1].rotation.z = kick; b.position.y = Math.abs(s) * 0.9 * u.w; b.scale.set(1 - s0 * 0.5, 1 + s0 + Math.sin(t * 2.2 + ph) * 0.012 + (tk ? Math.sin(t * 19) * 0.018 : 0), 1 - s0 * 0.5);
    const use = !!(u.armL || u.armR); m0.visible = !use; m1.visible = use; arms.forEach((h, i) => { h.visible = use; const q = h.userData, want = (i ? u.armR : u.armL) || [0.1, 0], wv = i ? u.waveR : u.waveL, e = near(18, dt); if (!use) { q.a = q.f = 0; return; } q.a += (want[0] - q.a) * e; q.f += (want[1] - q.f) * e; h.rotation.z = q.s * (q.a + (wv ? Math.sin(t * 14) * 0.45 * wv : 0) + (u.w > 0.3 ? s * 0.3 : 0)); h.rotation.x = -q.f; h.position.z = 0.6 + Math.min(2.2, q.f * 1.6); });
    if (u.hops) { const k = (t * u.hops.r + u.hops.p) % 1, y = Math.sin(k * PI); g.position.y = u.up + y * u.hops.h; } else g.position.y = u.up;
  });
  return g;
}
/* the pets: one solid piece each, with a tail end that wags by the whole body, as in the game */
function pet(S, name, px = 0.062) {
  const s = SPR[name], g = new T.Group(), b = new T.Mesh(solid(name + '_p', s.rows, s.map, null, 5.4), lamb('#ffffff', { vertexColors: true })); b.castShadow = b.receiveShadow = true; g.add(b); g.scale.setScalar(px); g.visible = false; S.scene.add(g); const ph = rnd(9), hat = new T.Group(); hat.position.set(/chik|hunt/.test(name) ? 4.6 : 0, s.rows.length - 1.4, 0); b.add(hat);
  const u = g.userData = Object.assign(still(), { px, name, body: b, hat, tall: s.rows.length * px }); S.cast[name] = g;
  S.tick((dt, t) => { if (!g.visible) return; const d = u.turn - u.ry; u.ry = Math.abs(d) < 0.01 ? u.turn : u.ry + d * near(24, dt); g.rotation.y = u.ry; u.sqv += (-u.sq * 260 - u.sqv * 13) * dt; u.sq += u.sqv * dt; const s0 = clamp(u.sq, -0.45, 0.45); u.w = lerp(u.w, u.walk, near(14, dt)); const q = Math.sin(t * u.gait + ph); b.rotation.z = u.lean + q * 0.12 * u.w + (u.wag ? Math.sin(t * 20) * 0.06 * u.wag : 0); b.rotation.x = u.tip; b.position.y = Math.abs(q) * 1.6 * u.w; b.scale.set(1 - s0 * 0.5, 1 + s0 + Math.sin(t * 2.6 + ph) * 0.02, 1 - s0 * 0.5); if (u.hops) { const k = (t * u.hops.r + u.hops.p) % 1; g.position.y = u.up + Math.sin(k * PI) * u.hops.h; } else g.position.y = u.up; });
  return g;
}

/* ---------- all sound is made here, with the game's own sound system (so an iPhone that already plays the game plays this too) ---------- */
const SND = {
  ac: null, vol: { voice: 1, music: 1, sfx: 1 }, mv: 0.34, lv: 0,
  wake(ac, on) {
    if (!on || !ac) return;
    try {
      this.ac = ac; if (ac.state !== 'running' && ac.resume) { const p = ac.resume(); if (p && p.catch) p.catch(() => { }); }
      this.out = ac.createGain(); this.out.gain.value = 0.9; const c = ac.createDynamicsCompressor(), lim = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12; const post = this.post = ac.createGain(); post.gain.value = 0.62; this.out.connect(c); c.connect(lim); lim.connect(post); post.connect(ac.destination);
      this.mus = ac.createGain(); this.mus.gain.value = this.mv; const mg = ac.createGain(); mg.gain.value = this.vol.music; this.mus.connect(mg); mg.connect(this.out); this.fx = ac.createGain(); const fg = ac.createGain(); fg.gain.value = this.vol.sfx; this.fx.connect(fg); fg.connect(this.out);
      const n = this.noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { this.ac = null; }
  },
  end() { clearInterval(this.mt); const ac = this.ac; this.ac = null; if (!ac) return; try { this.post.gain.setTargetAtTime(0, ac.currentTime, 0.05); } catch (e) { /* gone */ } const p = this.post; setTimeout(() => { try { p.disconnect(); } catch (e) { /* gone */ } }, 400); },
  /* a jump to another beat: what was still to sound does not */
  cut() { clearInterval(this.mt); if (!this.ac) return; const t = this.ac.currentTime; for (const n of ['fx', 'mus']) { const old = this[n], g = this.ac.createGain(), to = this.ac.createGain(); old.gain.cancelScheduledValues(t); old.gain.setTargetAtTime(0, t, 0.05); setTimeout(() => { try { old.disconnect(); } catch (e) { /* gone */ } }, 500); g.gain.value = n === 'mus' ? this.mv : 1; to.gain.value = n === 'mus' ? this.vol.music : this.vol.sfx; g.connect(to); to.connect(this.out); this[n] = g; } },
  /* the music makes room while somebody speaks */
  duck(s) { if (!this.ac) return; const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.mv * 0.6, t, 0.08); g.setTargetAtTime(this.mv, t + s, 0.3); },
  burst(len, f, v, type = 'bandpass', at = 0, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + Math.max(0, at), s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); s.connect(b); b.connect(g); g.connect(dest || this.fx); s.start(t, Math.random() * 0.2); s.stop(t + len + 0.02); },
  tone(f, len, v, type = 'sine', at = 0, to, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + Math.max(0, at), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + len + 0.02); },
  /* a sound that swells and goes: wind, a hum, a roll. [from Hz, to Hz], how loud */
  swell(len, f, f2, v, type = 'bandpass', at = 0, peak = 0.5) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; s.loop = true; b.type = type; b.Q.value = 0.9; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + len * peak); g.gain.linearRampToValueAtTime(0.0001, t + len); s.connect(b); b.connect(g); g.connect(this.fx); s.start(t); s.stop(t + len + 0.02); },
  thud(k = 1, at = 0) { this.tone(130, 0.22, 0.6 * k, 'sine', at, 45); this.burst(0.05, 700, 0.25 * k, 'lowpass', at); },
  slam(k = 1) { this.tone(95, 0.45, 0.9 * k, 'sine', 0, 34); this.tone(190, 0.12, 0.35 * k, 'triangle', 0, 70); this.burst(0.3, 420, 0.7 * k, 'lowpass'); this.burst(0.06, 2600, 0.3 * k); },
  pop(k = 1, at = 0) { this.tone(260, 0.12, 0.5 * k, 'sine', at, 900); this.burst(0.05, 2400, 0.4 * k, 'bandpass', at); },
  boom(k = 1, at = 0) { this.tone(110, 0.7, 0.9 * k, 'sine', at, 32); this.burst(0.6, 260, 0.9 * k, 'lowpass', at); this.burst(0.9, 3600, 0.12 * k, 'highpass', at + 0.12); },
  bell(f = 1318, at = 0, v = 0.22) { this.tone(f, 1.1, v, 'sine', at); this.tone(f * 2.76, 0.5, v * 0.35, 'sine', at); },
  sparkle(k = 1) { [1568, 1976, 2349, 3136].forEach((f, i) => this.bell(f, i * 0.06, 0.12 * k)); },
  /* a wave of little bells, up and up: the floor turning over */
  shimmer(len = 1.6, k = 1) { const s = [523, 659, 784, 988, 1175, 1319, 1568, 1976, 2349, 2637]; for (let i = 0; i < 22; i++) this.bell(s[Math.min(9, Math.floor(i / 2.2))] * (i % 2 ? 1 : 1.5), i * len / 22, 0.07 * k); },
  boing() { this.tone(200, 0.28, 0.4, 'triangle', 0, 620); },
  whoosh(k = 1, at = 0) { this.burst(0.7, 900, 0.5 * k, 'bandpass', at); this.burst(0.5, 2200, 0.25 * k, 'bandpass', at + 0.15); },
  step(k = 1) { this.burst(0.07, 1500, 0.2 * k); this.tone(170, 0.09, 0.2 * k, 'sine', 0, 70); },
  poof(k = 1) { this.burst(0.5, 700, 0.8 * k, 'lowpass'); this.burst(0.35, 3000, 0.2 * k, 'highpass', 0.03); },
  gasp() { this.tone(660, 0.1, 0.16, 'square', 0, 990); this.tone(990, 0.22, 0.16, 'square', 0.09, 1320); },
  zap(k = 1) { for (let i = 0; i < 5; i++) { this.tone(rnd(300, 2400), 0.05, 0.16 * k, 'square', i * 0.05, rnd(200, 3000)); this.burst(0.05, rnd(2000, 6000), 0.25 * k, 'highpass', i * 0.05); } },
  whistle(up, v = 0.16, at = 0, len = 0.7) { this.tone(up ? 500 : 2100, len, v, 'sine', at, up ? 2100 : 500); },
  leaves(k = 1) { for (let i = 0; i < 9; i++) this.burst(0.07, 2600 + rnd(3400), 0.16 * k, 'highpass', i * 0.04 + rnd(0.03)); },
  thump(k = 1, at = 0) { this.tone(160, 0.12, 0.3 * k, 'sine', at, 60); this.burst(0.05, 900, 0.18 * k, 'lowpass', at); },
  ding() { this.bell(1047, 0, 0.16); this.bell(1319, 0.09, 0.16); this.bell(1568, 0.18, 0.16); },
  tada(k = 1) { [[523, 0], [659, 0], [784, 0], [523, 0.16], [659, 0.16], [784, 0.16], [1047, 0.16]].forEach(([f, at], i) => { this.tone(f, i < 3 ? 0.14 : 0.9, 0.16 * k, 'triangle', at); this.tone(f * 2, i < 3 ? 0.1 : 0.6, 0.05 * k, 'square', at); }); this.burst(0.5, 6000, 0.12 * k, 'highpass', 0.16); },
  roll(len = 1.4, k = 1) { for (let i = 0, t = 0; t < len; i++, t += 0.045) this.burst(0.05, 1800, (0.04 + 0.13 * t / len) * k, 'bandpass', t); },
  blow() { this.swell(0.9, 900, 420, 0.5, 'bandpass', 0, 0.25); },
  flame(k = 1) { this.burst(0.2, 1900, 0.22 * k); this.tone(520, 0.12, 0.1 * k, 'sine', 0, 1040); },
  bark(at = 0) { this.tone(420, 0.1, 0.22, 'sawtooth', at, 210); this.burst(0.07, 1300, 0.2, 'bandpass', at); },
  /* the whole family is glad */
  cheer(k = 1) { this.swell(1.7, 1100, 900, 0.3 * k, 'bandpass', 0, 0.2); for (let i = 0; i < 12; i++) this.tone(rnd(320, 760), 0.3, 0.035 * k, 'sawtooth', rnd(0.5), rnd(420, 940)); for (let i = 0; i < 24; i++) this.burst(0.03, rnd(1200, 2600), 0.1 * k, 'bandpass', 0.1 + rnd(1.5)); },
  /* the tunes. m: [note, beats] (0: silence), h: [chord, beats]. Ours, except the birthday one (Good Morning to All, 1893: it belongs to everybody) */
  songs: (() => {
    const n = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [+a, +(b || 1)]; }), h = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [a, +(b || 1)]; });
    return {
      friend: { bar: 4, up: 0, m: n('0:1 67 72 74 76:3 74:.5 72:.5 74:2 69:2 67:4 0:1 67 72 74 79:3 76:.5 74:.5 76:2 74:2 72:4'), h: h('C:4 Am:4 F:4 G:4 C:4 Am:4 F:2 G:2 C:4') },
      sign: { bar: 4, up: 0, m: n('60:.5 0:.5 60:.5 0:.5 63:.5 0:.5 60:.5 0:.5 65:.5 0:.5 60:.5 0:.5 66:.5 65:.5 63:.5 0:.5'), h: h('Cm:4 Cm:4') },
      gold: { bar: 4, up: 0, m: n('72:.75 72:.25 76 79 84 83:.75 81:.25 79 76 79 81:.75 79:.25 77 81 79 76:.75 77:.25 79 84:2'), h: h('C:4 G:4 F:4 C:4') },
      home: { bar: 3, up: 0, m: n('67 72 76 79:2 76 77 76 74 71:3 65 69 74 77:2 74 76 74 71 72:3'), h: h('C:3 C:3 F:3 G:3 Dm:3 Dm:3 G:3 C:3') },
      bday: { bar: 3, up: 1, m: n('67:.75 67:.25 69 67 72 71:2 67:.75 67:.25 69 67 74 72:2 67:.75 67:.25 79 76 72 71 69 77:.75 77:.25 76 72 74 72:2'), h: h('G:1 C:3 G:3 G:3 C:3 C:3 F:3 C:1 G:2 C:2') },
      wonder: { bar: 4, up: 0, m: n('76:1.5 75:.5 76 71 0 74 72:2 69:1.5 68:.5 69 64 0 67 65:2'), h: h('Am:4 Am:4 F:4 E:4') },
      india: { bar: 4, up: 0, m: n('67:.5 72:.5 73:.5 76:.5 77:1 76:.5 73:.5 72:1 0:.5 76:.5 77:.5 79:.5 80:.5 79:.5 77:.5 76:.5 77:.5 79:.5 80:1 83:.5 84:1.5 83:.5 80:.5 79:.5 77:.5 76:.5 77:.5 73:.5 72:2'), h: h('Sa:4 Sa:4 Sa:4 Sa:4') },
      go: { bar: 4, up: 0, m: n('64:.5 67:.5 72 72:.5 74:.5 76 74:.5 72:.5 74 67:2 65:.5 69:.5 72 72:.5 74:.5 77 76:.5 74:.5 76 79:2'), h: h('C:4 G:4 F:4 C:2 G:2') }
    };
  })(),
  chords: { C: [36, 0, 4, 7], G: [43, 0, 4, 7], F: [41, 0, 4, 7], Am: [45, 0, 3, 7], Dm: [38, 0, 3, 7], E: [40, 0, 4, 7], Cm: [36, 0, 3, 7], Sa: [36, 0, 7, 12] },
  /* lv 0: a music box alone. 1: with something warm under it. 2: plucked, with a small drum. 3: long strings with a buzz, and hand drums */
  music(song, bpm = 110, lv = 0) {
    clearInterval(this.mt); this.lv = lv; if (!this.ac || !song) return; const f = (n) => 440 * Math.pow(2, (n - 69) / 12), S = this.songs[song], ev = [], b = 60 / bpm; let i = 0, at = this.ac.currentTime + 0.08, t0 = 0;
    for (const [n, l] of S.m) { if (n) ev.push([t0, 'm', n, l]); t0 += l; } S.len = t0; t0 = 0; for (const [c, l] of S.h) { ev.push([t0, 'h', c, l]); t0 += l; } for (let k = S.up; k < S.len; k++) ev.push([k, 'b', (k - S.up) % S.bar]); ev.sort((a, c) => a[0] - c[0]);
    const go = () => { if (!this.ac) return clearInterval(this.mt); if (document.hidden) { at = Math.max(at, this.ac.currentTime + 0.2 - (ev[i] ? ev[i][0] * b : 0)); return; } const lv = this.lv, M = this.mus; for (; ;) {
      const [bt, ty, n, l] = ev[i], t = at + bt * b - this.ac.currentTime; if (t > 0.4) break; if (t > -0.3) {
        if (ty === 'm') { if (lv < 2) { this.tone(f(n + 12), 1.3, 0.42, 'sine', t, 0, M); this.tone(f(n + 24) * 1.003, 0.6, 0.13, 'sine', t, 0, M); this.tone(f(n + 31), 0.2, 0.05, 'sine', t, 0, M); if (lv) this.tone(f(n), l * b * 1.1, 0.16, 'triangle', t, 0, M); } else if (lv === 2) { this.tone(f(n), 0.24, 0.42, 'triangle', t, 0, M); this.tone(f(n + 12), 0.14, 0.13, 'square', t, 0, M); } else { this.tone(f(n - 1), 0.09, 0.2, 'triangle', t, f(n), M); this.tone(f(n), 0.55 + l * b * 0.6, 0.26, 'sawtooth', t + 0.05, 0, M); this.tone(f(n) * 1.004, 0.4 + l * b * 0.5, 0.16, 'square', t + 0.05, 0, M); this.tone(f(n + 12), 0.25, 0.1, 'triangle', t + 0.05, 0, M); } }
        if (ty === 'h') { const [r, ...c] = this.chords[n]; if (lv < 2) { this.tone(f(r + 12), Math.max(0.5, l * b * 0.95), 0.26, 'triangle', t, 0, M); for (let k = 1; k < l; k++) this.tone(f(r + 24 + c[k % 3]), 0.5, 0.09, 'sine', t + k * b, 0, M); if (lv) for (const q of c) this.tone(f(r + 24 + q), l * b, 0.07, 'triangle', t, 0, M); } else if (lv === 2) for (let k = 0; k < l; k++) this.tone(f(r + (k % 2 ? 19 : 12)), 0.2, 0.5, 'triangle', t + k * b, 0, M); else { this.tone(f(r + 12), l * b * 1.05, 0.2, 'sawtooth', t, 0, M); this.tone(f(r + 19), l * b * 1.05, 0.12, 'sawtooth', t, 0, M); this.tone(f(r + 24) * 1.003, l * b, 0.08, 'triangle', t, 0, M); } }
        if (ty === 'b' && lv === 2) { this.burst(0.03, 5200, 0.1, 'highpass', Math.max(0, t + b / 2), M); if (n % 2) this.burst(0.06, 1900, 0.16, 'bandpass', Math.max(0, t), M); else this.tone(110, 0.14, 0.5, 'sine', t, 45, M); }
        if (ty === 'b' && lv === 3) { this.tone(95, 0.3, 0.55, 'sine', t, n === 2 ? 150 : 70, M); this.tone(420, 0.08, 0.2, 'sine', t + b / 2, 400, M); if (n !== 1) this.tone(420, 0.07, 0.16, 'sine', t + b * 0.75, 380, M); this.burst(0.03, 3200, 0.1, 'bandpass', Math.max(0, t + b / 2), M); }
      } if (++i >= ev.length) { at += S.len * b; i = 0; } } }; go(); this.mt = setInterval(go, 120);
  }
};

/* ---------- the stage: a camera that is told what to look at, light that is told what to feel, and bits that fly ---------- */
const DARK = { hs: '#5d5ac0', hg: '#3a2a5a', hi: 1, kc: '#ffffff', ki: 1, kp: [-3, 5, 9], rc: '#8f7cff', ri: 0.5, rp: [-8, 4, -4], sc: '#ffd09a', si: 0, sp: [-6, 14, 8], st: [0, 0, 0], ss: 9, bg: '#05060f', fog: [400, 900], out: '#ffffff', lit: '#ffffff', ex: 1.12 };
class Scene {
  constructor(r, w, h, ui) {
    Object.assign(this, { r, w, h, ui, t: 0, timers: [], anims: [], ticks: [], beat: [], shake: 0, dead: false, folk: {}, cast: {}, sets: {}, floor: 0, wall: -1e9, roof: 1e9, bi: -1, low: 0.3 });
    const s = this.scene = new T.Scene(); s.background = new T.Color('#05060f'); s.fog = new T.Fog('#05060f', 400, 900); this.cam = new T.PerspectiveCamera(27, 1, 0.3, 400); s.add(this.cam); this.eye = V3(0, 0, 0);
    this.hemi = new T.HemisphereLight('#fff', '#888', 1); this.key = new T.DirectionalLight('#fff', 1); this.rim = new T.DirectionalLight('#8f7cff', 0.5); s.add(this.hemi, this.key, this.key.target, this.rim, this.rim.target);
    const d = this.sun = new T.DirectionalLight('#ffd09a', 4); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.camera.near = 1; d.shadow.camera.far = 60; d.shadow.bias = -0.0008; d.shadow.normalBias = 0.03; d.shadow.radius = 4; s.add(d, d.target);
    this.lampA = new T.PointLight('#ffffff', 0, 14, 1.5); this.lampB = new T.PointLight('#ffffff', 0, 14, 1.5); s.add(this.lampA, this.lampB);
    const pool = (n, geo, mat) => { const im = new T.InstancedMesh(geo, mat, n); im.frustumCulled = false; im.instanceMatrix.setUsage(T.DynamicDrawUsage); for (let i = 0; i < n; i++) im.setColorAt(i, new T.Color('#fff')); s.add(im); return { im, n, i: 0, p: Array.from({ length: n }, () => ({ life: 0, p: V3(0, -50, 0), v: V3(0, 0, 0), a: V3(0, 0, 0), w: V3(0, 0, 0), s: 1, g: 1 })) }; };
    this.paper = pool(260, new T.PlaneGeometry(0.1, 0.075), lamb('#ffffff', { side: T.DoubleSide })); this.light = pool(260, boxG(0.075, 0.075, 0.075), flat('#ffffff'));
    const H = new Bat(); ['.rr.rr.', 'rwrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'].forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') H.box(0.05, 0.05, 0.08, (i - 3) * 0.05, (2.5 - j) * 0.05, 0, c === 'w' ? '#ffffff' : '#ff6fa8', 1); })); this.heart = pool(46, H.geo(), flat('#ffffff', { vertexColors: true })); this.pools = [this.paper, this.light, this.heart]; this.flushBits(0);
    this.glowTex = tex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); });
    /* vc: lit by the lamps. lit: shines by itself. out: painted by hand, far away */
    this.M = { vc: lamb('#ffffff', { vertexColors: true }), lit: flat('#ffffff', { vertexColors: true }), out: flat('#ffffff', { vertexColors: true }) };
    this.L = {}; this.c = {}; this.look(DARK); this.shot({ x: 0, y: 1.5, w: 9, h: 5 }); this.fit(w, h);
  }
  fit(w, h) { this.w = w; this.h = h; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  /* tick: as long as the film runs. on, after, anim: until the next beat begins */
  after(s, f) { this.timers.push({ t: this.t + s, f }); }
  at(s, f) { this.timers.push({ t: Math.max(s, 0), f }); }
  tick(f) { this.ticks.push(f); return f; }
  on(f) { this.beat.push(f); return f; }
  anim(d, f, done) { const a = { t: 0, d, f, done }; this.anims.push(a); return a; }
  add(o, x, y, z) { if (x !== undefined) o.position.set(x, y, z); this.scene.add(o); return o; }
  glow(col, size, x, y, z, op = 0.8, into) { const s = new T.Sprite(new T.SpriteMaterial({ map: this.glowTex, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); s.scale.setScalar(size); s.position.set(x, y, z); (into || this.scene).add(s); return s; }
  /* the light. look: at once. lookTo: in d seconds */
  look(o) { this.la = null; const l = this.L; for (const k in o) l[k] = Array.isArray(o[k]) ? o[k].slice() : /^(hs|hg|kc|rc|sc|bg|out|lit)$/.test(k) ? new T.Color(o[k]) : o[k]; this.lit = true; }
  lookTo(o, d) { const l = this.L, from = {}, to = {}; for (const k in o) { from[k] = l[k].clone ? l[k].clone() : Array.isArray(l[k]) ? l[k].slice() : l[k]; to[k] = Array.isArray(o[k]) ? o[k] : typeof o[k] === 'string' ? new T.Color(o[k]) : o[k]; } this.anim(d, (q) => { const e = smooth(q); for (const k in to) { if (Array.isArray(to[k])) l[k] = to[k].map((v, i) => lerp(from[k][i], v, e)); else if (to[k].isColor) l[k].copy(from[k]).lerp(to[k], e); else l[k] = lerp(from[k], to[k], e); } this.lit = true; }); }
  shine() { const l = this.L; this.hemi.color.copy(l.hs); this.hemi.groundColor.copy(l.hg); this.hemi.intensity = l.hi; this.key.color.copy(l.kc); this.key.intensity = l.ki; this.rim.color.copy(l.rc); this.rim.intensity = l.ri; this.sun.color.copy(l.sc); this.sun.intensity = l.si; const p = l.st; this.key.target.position.set(...p); this.rim.target.position.set(...p); this.sun.target.position.set(...p); this.key.position.set(p[0] + l.kp[0], p[1] + l.kp[1], p[2] + l.kp[2]); this.rim.position.set(p[0] + l.rp[0], p[1] + l.rp[1], p[2] + l.rp[2]); this.sun.position.set(p[0] + l.sp[0], p[1] + l.sp[1], p[2] + l.sp[2]); const c = this.sun.shadow.camera; if (c.right !== l.ss) { c.left = -l.ss; c.right = l.ss; c.top = l.ss; c.bottom = -l.ss; c.updateProjectionMatrix(); } this.scene.background.copy(l.bg); this.scene.fog.color.copy(l.bg); this.scene.fog.near = l.fog[0]; this.scene.fog.far = l.fog[1]; this.M.out.color.copy(l.out); this.M.lit.color.copy(l.lit); this.r.toneMappingExposure = l.ex; }
  /* throw some bits (q: S.paper, S.light, S.heart) */
  toss(q, p, cols, n = 4, o = {}) { const c = new T.Color(), pow = o.pow === undefined ? 1 : o.pow; for (let i = 0; i < n; i++) { const b = q.p[q.i]; b.p.copy(p); if (o.wide) b.p.add(V3(rnd(-o.wide, o.wide), rnd(-o.wide, o.wide) * (o.flat === undefined ? 1 : o.flat), rnd(-o.wide, o.wide))); b.v.set(rnd(-1.6, 1.6), rnd(o.low === undefined ? 0.6 : o.low, 3), rnd(-1.6, 1.6)).multiplyScalar(pow); if (o.v) b.v.addScaledVector(o.v, o.vk || 1); const up = q === this.heart; b.a.set(up ? 0 : rnd(TAU), up ? 0 : rnd(TAU), up ? rnd(-0.4, 0.4) : rnd(TAU)); b.w.set(up ? 0 : rnd(-9, 9), up ? rnd(-1, 1) : rnd(-9, 9), up ? 0 : rnd(-9, 9)); b.life = o.life ? rnd(o.life * 0.6, o.life) : rnd(2.4, 4.4); b.s = rnd(0.6, 1.5) * (o.size || 1); b.g = o.g === undefined ? 1 : o.g; b.dr = o.drag === undefined ? 1.6 : o.drag; b.lie = !!o.lie; q.im.setColorAt(q.i, c.set(pick(cols))); q.i = (q.i + 1) % q.n; } q.im.instanceColor.needsUpdate = true; }
  flushBits(dt) { const m = this.mx || (this.mx = new T.Matrix4()), r = this.qx || (this.qx = new T.Quaternion()), e = this.ex || (this.ex = new T.Euler()), s = this.sx || (this.sx = V3(1, 1, 1)); for (const q of this.pools) { for (let i = 0; i < q.n; i++) { const b = q.p[i]; if (b.life > 0) { b.life -= dt; b.v.y -= 6 * b.g * dt; b.v.multiplyScalar(Math.exp(-b.dr * dt)); if (this.draw1) this.draw1(b, dt); b.p.addScaledVector(b.v, dt); if (b.p.y < this.floor + 0.03 && b.v.y < 0 && b.g > 0) { b.p.y = this.floor + 0.03; b.v.set(0, 0, 0); b.a.x = PI / 2; } else b.a.addScaledVector(b.w, dt); } m.compose(b.p, r.setFromEuler(e.set(b.a.x, b.a.y, b.a.z)), s.setScalar(b.life > 0 ? b.s * Math.min(1, b.life * 2) : 0)); q.im.setMatrixAt(i, m); } q.im.instanceMatrix.needsUpdate = true; } }
  /* where to look. w, h: how much has to be in the picture; pw, ph: the same on a screen held upright (px, py, pz, pyaw, ppitch: from where, there); sub: how far up, to keep faces above the words. d: seconds to get there (0: a cut) */
  shot(o, d = 0, ease = smooth) { const to = Object.assign({}, { yaw: 0, pitch: 0.1, z: 0, sub: 0.05, roll: 0 }, o), c = this.c, from = Object.assign({}, c); to.pw = to.pw || Math.min(to.w, 4.4); if (to.pyaw === undefined) to.pyaw = to.yaw; if (to.px === undefined) to.px = to.x; if (to.py === undefined) to.py = to.y; if (to.ph === undefined) to.ph = 0; if (to.pz === undefined) to.pz = to.z; if (to.ppitch === undefined) to.ppitch = to.pitch + 0.17; if (this.sa) this.anims = this.anims.filter((a) => a !== this.sa); this.drift = 0; if (!d) { Object.assign(c, to); this.sa = null; return; } this.sa = this.anim(d, (k) => { const e = ease(k); for (const q in to) c[q] = lerp(from[q] === undefined ? to[q] : from[q], to[q], e); }, () => { this.sa = null; }); }
  /* somebody has something to say. The mouth moves for every word, and rests at a comma or three dots */
  talking(u, t) { const q = u.says; if (!q) return false; const s = t - q.t; if (s > q.len) { u.says = null; return false; } return q.at.some(([a, b]) => s >= a && s < b); }
  said(who, at, secs) { const f = this.folk[who]; if (f) f.userData.says = { t: this.t, len: secs, at }; SND.duck(secs); }
  /* a new beat: whatever was going on is over */
  fresh() { this.timers = []; this.anims = []; this.beat = []; this.sa = null; this.shake = 0; this.t = 0; this.floor = 0; this.low = 0.3; this.draw1 = null; for (const q of this.pools) for (const b of q.p) b.life = 0; for (const k in this.sets) this.sets[k].visible = false; for (const k in this.cast) { const g = this.cast[k], u = g.userData; g.visible = false; g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(u.px); Object.assign(u, still(), { hops: null, wag: 0, hum: false }); if (u.hat) { u.hat.clear(); u.hat.rotation.set(0, 0, 0); } if (u.reset) u.reset(); } for (const l of [this.lampA, this.lampB]) { l.intensity = 0; l.distance = 14; } this.look(DARK); this.ui.clear(); }
  show(...names) { for (const n of names) if (this.sets[n]) this.sets[n].visible = true; }
  step(dt) {
    if (this.dead) return; dt = Math.min(dt, 0.05); this.t += dt; const due = this.timers.filter((x) => x.t <= this.t).sort((a, b) => a.t - b.t); for (const x of due) { const i = this.timers.indexOf(x); if (i < 0) continue; this.timers.splice(i, 1); x.f(); if (this.dead) return; }
    for (const a of this.anims.slice()) { if (!this.anims.includes(a)) continue; a.t += dt; const k = Math.min(1, a.t / a.d); a.f(k, dt); if (k >= 1) { const i = this.anims.indexOf(a); if (i >= 0) this.anims.splice(i, 1); if (a.done) a.done(); } }
    for (const f of this.beat) f(dt, this.t); for (const f of this.ticks) f(dt, this.t); this.flushBits(dt); if (this.lit) { this.lit = false; this.shine(); }
    /* the camera is never quite still: it creeps in */
    const c = this.c; this.shake *= Math.exp(-6 * dt); this.drift = (this.drift || 0) + dt; const half = Math.tan(this.cam.fov * PI / 360), p = this.w / this.h, up = p < 1, wd = up ? c.pw : c.w, DD = Math.max((up ? c.ph || c.h * 0.8 : c.h) / 2 / half, wd / 2 / (half * p)) * (calm ? 1 : 1 - Math.min(0.05, this.drift * 0.008)), k = calm ? 0 : this.shake * 0.25, sw = calm ? 0 : Math.sin(this.t * 0.35) * 0.012, X = up ? c.px : c.x, cy = (up ? c.py : c.y) - c.sub * 2 * half * DD;
    const yw = up ? c.pyaw : c.yaw, z = up ? c.pz : c.z, pt = up ? c.ppitch : c.pitch; this.cam.position.set(X + Math.sin(yw + sw) * Math.cos(pt) * DD + rnd(-k, k), Math.max(this.low, cy + Math.sin(pt) * DD + rnd(-k, k)), z + Math.cos(yw + sw) * Math.cos(pt) * DD); this.eye.set(X, cy, z); this.cam.lookAt(X, cy, z); if (c.roll && !calm) this.cam.rotateZ(c.roll);
  }
  draw() { this.r.render(this.scene, this.cam); }
  dispose() { this.dead = true; this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); for (const m of o.material ? [].concat(o.material) : []) { if (m.map) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); if (o.shadow && o.shadow.dispose) o.shadow.dispose(); }); for (const k in GEO) { GEO[k].dispose(); delete GEO[k]; } }

  /* ---- telling people what to do ---- */
  /* here they are. o: turn, and anything else of still() */
  who(name, x, z, o = {}) { const g = this.cast[name], u = g.userData; g.visible = true; g.position.set(x, o.up || 0, z); Object.assign(u, o); u.ry = u.turn; g.rotation.y = u.ry; return g; }
  /* to somewhere, on their feet, looking where they go (never quite from the side) */
  go(name, x, z, d, done, o = {}) { const g = this.cast[name], u = g.userData, p = g.position, a = [p.x, p.z], dx = x - a[0], dz = z - a[1]; if (o.turn === undefined) { let q = Math.atan2(dx, dz); for (const s of [-1, 1]) if (Math.abs(q - s * PI / 2) < 0.6) q = s * (Math.abs(q) > PI / 2 ? PI / 2 + 0.6 : PI / 2 - 0.6); u.turn = q; } else u.turn = o.turn; u.walk = o.walk === undefined ? 1 : o.walk; u.gait = o.gait || 18; return this.anim(d, (k) => { const e = (o.ease || ((v) => v))(k); p.x = lerp(a[0], x, e); p.z = lerp(a[1], z, e); if (o.jump) u.up = lerp(o.up0 || 0, o.up1 || 0, e) + 4 * o.jump * k * (1 - k); }, () => { u.walk = 0; if (o.end !== undefined) u.turn = o.end; if (done) done(); }); }
  hop(name, h = 0.4, d = 0.36, done) { const u = this.cast[name].userData, y = u.up; u.sq = -0.16; this.anim(d, (k) => { u.up = y + 4 * h * k * (1 - k); }, () => { u.sq = -0.2; if (done) done(); }); }
  party(names, h = 0.3, r = 2.4) { names.forEach((n, i) => { this.cast[n].userData.hops = { h: h * rnd(0.8, 1.2), r: r * rnd(0.9, 1.1), p: i * 0.37 }; this.cast[n].userData.joy = true; }); }
  rest(names) { names.forEach((n) => { this.cast[n].userData.hops = null; }); }
}

/* ---------- many coloured boxes in one mesh ---------- */
class Bat {
  constructor() { this.P = []; this.N = []; this.C = []; this.I = []; this.k = new T.Color(); }
  quad(a, b, c, d, n, col, lo = 1) { const i = this.P.length / 3, k = this.k.set(col); [a, b, c, d].forEach((v, j) => { const q = j < 2 ? lo : 1; this.P.push(v[0], v[1], v[2]); this.N.push(n[0], n[1], n[2]); this.C.push(k.r * q, k.g * q, k.b * q); }); this.I.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /* a box standing on y. lo: how dark its foot is. sh: for things that no lamp shines on: [front, side, top] are painted lighter and darker by hand */
  box(w, h, d, x, y, z, col, lo = 0.8, skip = '', sh = null) {
    const a = x - w / 2, b = x + w / 2, e = y, f = y + h, g = z - d / 2, m = z + d / 2, q = sh ? sh.map((s) => mixc(col, s < 1 ? '#2a1c50' : '#fff0c8', s < 1 ? 1 - s : s - 1)) : [col, col, col];
    this.quad([a, e, m], [b, e, m], [b, f, m], [a, f, m], [0, 0, 1], q[0], lo); if (!skip.includes('b')) this.quad([b, e, g], [a, e, g], [a, f, g], [b, f, g], [0, 0, -1], q[0], lo);
    this.quad([b, e, m], [b, e, g], [b, f, g], [b, f, m], [1, 0, 0], q[1], lo); this.quad([a, e, g], [a, e, m], [a, f, m], [a, f, g], [-1, 0, 0], q[1], lo); this.quad([a, f, m], [b, f, m], [b, f, g], [a, f, g], [0, 1, 0], q[2]); if (!skip.includes('d')) this.quad([a, e, g], [b, e, g], [b, e, m], [a, e, m], [0, -1, 0], q[1], lo); return this;
  }
  /* a round thing in steps: a ring of boxes for each height would be many, so it is n flat sides */
  drum(r, h, x, y, z, col, n = 12, r2 = r, lo = 0.8) { const p = (k, q) => [x + Math.sin(k / n * TAU + PI / n) * q, z + Math.cos(k / n * TAU + PI / n) * q]; for (let k = 0; k < n; k++) { const a = p(k, r), b = p(k + 1, r), c = p(k + 1, r2), d = p(k, r2), m = (k + 1) / n * TAU; this.quad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y + h, c[1]], [d[0], y + h, d[1]], [Math.sin(m), (r - r2) / h, Math.cos(m)], col, lo); const i = this.P.length / 3, q = this.k.set(col); for (const v of [[x, y + h, z], [d[0], y + h, d[1]], [c[0], y + h, c[1]]]) { this.P.push(...v); this.N.push(0, 1, 0); this.C.push(q.r, q.g, q.b); } this.I.push(i, i + 1, i + 2); } return this; }
  /* pixel art with a body: every row's runs of one colour are boxes, thicker in the middle if it is round. x, y, z: the middle of its foot; s: how big a pixel is; D: how many pixels deep */
  vox(rows, map, s, D, x, y, z, round = false, sh = null) {
    const H = rows.length, W = rows[0].length; rows.forEach((r, j) => { let i = 0; const deep = (q) => { if (!round) return D; const u = (q + 0.5 - W / 2) / (W / 2), v = (j + 0.5 - H / 2) / (H / 2); return Math.max(2, 2 * Math.round(D / 2 * Math.sqrt(Math.max(0, 1 - u * u * 0.95 - v * v * 0.95)))); }; while (i < W) { const c = r[i]; if (c === '.') { i++; continue; } const d = deep(i); let n = 1; while (i + n < W && r[i + n] === c && deep(i + n) === d) n++; this.box(n * s, s, d * s, x + (i + n / 2 - W / 2) * s, y + (H - 1 - j) * s, z, (map && map[c]) || PAL[c], 1, '', sh); i += n; } }); return this;
  }
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3)); g.setIndex(this.I); return g; }
  mesh(mat, cast = true, get = true) { const m = new T.Mesh(this.geo(), mat); m.castShadow = cast; m.receiveShadow = get; return m; }
}
/* the same small box many times, each with its own place and colour */
function many(S, into, n, geo, mat, cast = false, get = true) { const im = new T.InstancedMesh(geo, mat, n); im.castShadow = cast; im.receiveShadow = get; im.frustumCulled = false; const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = V3(0, 0, 0), s = V3(1, 1, 1), c = new T.Color(); for (let i = 0; i < n; i++) im.setColorAt(i, c.set('#fff')); into.add(im); return { im, n, put(i, x, y, z, k = 1, rx = 0, ry = 0, rz = 0, sy) { m.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s.set(k, sy === undefined ? k : sy, k)); im.setMatrixAt(i, m); }, col(i, v) { im.setColorAt(i, c.set(v)); }, done(colours) { im.instanceMatrix.needsUpdate = true; if (colours) im.instanceColor.needsUpdate = true; } }; }
const sky = (stops, w = 420, h = 160) => new T.Mesh(new T.PlaneGeometry(w, h), flat('#ffffff', { map: tex(4, 256, (g, a, b) => { const q = g.createLinearGradient(0, 0, 0, b); stops.forEach(([p, c]) => q.addColorStop(p, c)); g.fillStyle = q; g.fillRect(0, 0, a, b); }), depthWrite: false, fog: false, transparent: true }));

/* ---------- Glitchy: purple, a magenta top, a cyan band, one big eye, three antennae, and never quite in one place. Here he learns to use his hands ---------- */
function makeGlitchy(S) {
  const g = new T.Group(), b = new T.Group(), px = 0.076, W = 16, H = 14, body = new T.Mesh(solid('glitchy', SPR.glitchy.rows, SPR.glitchy.map, null, 9), lamb('#ffffff', { vertexColors: true })), lit = new Bat(), X = (u) => u + 1 - W / 2, Y = (v) => H - 1 - v; body.material.emissive.set('#2c0a5a'); g.add(b); b.add(body); body.castShadow = true;
  lit.box(14.2, 2.1, 9.2, 0, Y(2), 0, '#ff3df0', 1).box(14.2, 2.05, 9.2, 0, Y(11), 0, '#00ffd0', 1).box(6, 5, 0.3, 0, Y(8), 4.6, '#ffffff', 1); const bands = lit.mesh(S.M.lit, false, false); b.add(bands);
  const eye = new T.Group(), E = new Bat(); E.box(2.6, 2.8, 0.3, 0, -1.4, 0, '#1b1220', 1).box(0.9, 0.9, 0.1, -0.7, 0.3, 0.2, '#ffffff', 1); const pupil = E.mesh(S.M.lit, false, false), LB = new Bat(); ['rr.rr', 'rrrrr', 'rrrrr', '.rrr.', '..r..'].forEach((r, j) => [...r].forEach((c, i) => { if (c === 'r') LB.box(0.86, 0.86, 0.3, (i - 2) * 0.86, (1.6 - j) * 0.86, 0.02, i === 1 && !j ? '#ffd0e4' : '#ff3d8a', 1); })); const love = LB.mesh(S.M.lit, false, false); eye.add(pupil, love); eye.position.set(0, Y(5) + 0.5, 4.8); b.add(eye);
  const lid = new T.Mesh(boxG(6.1, 5.1, 0.6), lamb('#8f45e6', { emissive: '#2c0a5a' })); lid.position.set(0, Y(5) + 0.5, 4.75); b.add(lid); const jo = new Bat(); for (const [x, y] of [[-2, -0.9], [-1, 0], [0, 0.6], [1, 0], [2, -0.9]]) jo.box(1.15, 1, 0.3, x, y, 0, '#1b1220', 1); const arc = jo.mesh(S.M.lit, false, false); arc.position.set(0, Y(5) + 0.1, 5.1); b.add(arc);
  const droop = new T.Mesh(boxG(6.1, 2.2, 0.6), lid.material); droop.position.set(0, Y(3) - 0.9, 4.8); b.add(droop);
  const mouth = new T.Mesh(boxG(5, 2, 0.4), flat('#4a0a2a')); mouth.position.set(0, Y(8.6), 4.75); const tongue = new T.Mesh(boxG(3, 0.7, 0.1), flat('#ff6fa8')); tongue.position.set(0, -0.55, 0.2); mouth.add(tongue); b.add(mouth); const smile = new Bat(); smile.box(6, 0.9, 0.3, 0, Y(9) + 0.05, 4.65, '#1b1220', 1).box(1, 0.9, 0.3, -3.4, Y(9) + 0.85, 4.65, '#1b1220', 1).box(1, 0.9, 0.3, 3.4, Y(9) + 0.85, 4.65, '#1b1220', 1); b.add(smile.mesh(S.M.lit, false, false));
  const arm = [-1, 1].map((s) => { const q = new T.Group(), k = new T.Group(), A = new Bat(), D = new Bat(); A.box(3.4, 2.2, 3, s * 1.7, -1.1, 0, '#7a2fd0', 1); D.box(1.9, 2.8, 3.4, s * 0.9, -1.4, 0, '#00ffd0', 1).box(0.8, 0.9, 0.9, s * 2, 0.4, 0.6, '#00ffd0', 1).box(0.8, 0.9, 0.9, s * 2.1, -0.9, 0.6, '#7bffe6', 1); const a = A.mesh(S.M.vc, true, false), h = D.mesh(S.M.lit, false, false); k.add(a); q.add(k, h); q.position.set(s * 7.4, Y(6), 0); b.add(q); q.userData = { s, k, h, a: 0, e: 1, f: 0 }; return q; });
  const ant = [2, 6.5, 11].map((u, i) => { const q = new T.Group(), A = new Bat(); A.box(0.8, i === 1 ? 4 : 3, 0.8, 0, 0, 0, '#00c8a8', 1).box(1.7, 1.7, 1.7, 0, i === 1 ? 4 : 3, 0, '#7bffe6', 1); q.add(A.mesh(S.M.lit, false, false)); q.position.set(X(u) + 0.4, H, 0); b.add(q); return q; });
  const ghost = ['#ff3df0', '#00ffd0'].map((c) => { const m = new T.Mesh(body.geometry, flat(c, { transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false })); m.visible = false; b.add(m); return m; }), bar = ['#ff3df0', '#00ffd0'].map((c) => { const m = new T.Mesh(boxG(24, 0.9, 10), flat(c, { transparent: true, opacity: 0.8 })); m.visible = false; b.add(m); return m; });
  const hat = new T.Group(); hat.position.set(0, H, 0); b.add(hat); b.children.forEach((c) => { c.position.y -= H / 2; }); b.scale.setScalar(px); const halo = S.glow('#9a4bff', 3, 0, 0, 0, 0.5, g); g.visible = false; S.scene.add(g);
  const own = () => ({ px: 1, name: 'glitchy', vel: V3(0, 0, 0), eye: [0, 0], size: 1, flap: 1, spin: 0, trail: 0, wild: 0.25, love: false, droop: 0, reach: null, reachL: null, pull: 1, halo: 0.42, still: false, face: null });
  const u = g.userData = Object.assign(still(), own(), { hat, body: b, tall: 1.1 }), last = V3(0, 0, 0), eye0 = eye.position.clone(), droop0 = droop.position.y; S.folk.GLITCHY = S.cast.glitchy = g; let bl = 1.5, gl = 0, was = false;
  /* what he leaves behind him in the air: a ribbon in his colours */
  const N = 30, P = new Float32Array(N * 12), C = new Float32Array(N * 12), I = [], hist = []; for (let i = 0; i < N - 1; i++) for (let k = 0; k < 3; k++) { const a = i * 4 + k; I.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); } const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(P, 3)); rg.setAttribute('color', new T.BufferAttribute(C, 3)); rg.setIndex(I); const rib = new T.Mesh(rg, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false, fog: false })); rib.frustumCulled = false; rib.visible = false; rib.renderOrder = 7; S.scene.add(rib); const tone = [[1, 0.24, 0.94], [0.62, 0.3, 1], [0.3, 0.55, 1], [0, 1, 0.82]]; let ht = 0;
  u.reset = () => { Object.assign(u, own()); was = false; hist.length = 0; };
  S.tick((dt, t) => {
    if (!g.visible) { rib.visible = false; was = false; hist.length = 0; return; } const p = g.position; if (!was) { last.copy(p); was = true; } if (dt > 0) u.vel.lerp(V3((p.x - last.x) / dt, (p.y - last.y) / dt, (p.z - last.z) / dt), near(14, dt)); last.copy(p); const v = u.vel, sp = v.length();
    u.sqv += (-u.sq * 260 - u.sqv * 13) * dt; u.sq += u.sqv * dt; const s0 = clamp(u.sq, -0.5, 0.5); b.rotation.z = clamp(-v.x * 0.05, -0.5, 0.5) + (u.still ? 0 : Math.sin(t * 3.1) * 0.05) + u.lean; b.rotation.x = clamp(v.y * 0.03 + v.z * 0.03, -0.4, 0.4) + u.tip; b.rotation.y = u.spin + u.turn + clamp(v.x * 0.07, -0.75, 0.75); const st = Math.min(0.25, sp * 0.016), q = u.size * px; b.scale.set(q * (1 + st - s0 * 0.5) / Math.sqrt(u.pull), q * (1 - st * 0.55 + s0) * u.pull, q / Math.sqrt(u.pull));
    bl -= dt; if (bl < 0) bl = rnd(1.4, 3.6); const shut = u.sleep || (bl < 0.11 && !u.love && !u.wide); lid.visible = shut || u.joy; arc.visible = u.joy && !u.sleep; droop.visible = u.droop > 0.05 && !lid.visible; droop.position.y = droop0 + (1 - u.droop) * 2; pupil.visible = !u.love; love.visible = u.love; const es = u.wide ? 1.45 : 1; eye.scale.setScalar(u.love ? 1 + Math.sin(t * 9) * 0.12 : es); eye.position.x += (eye0.x + clamp(u.eye[0], -1, 1) * 1.7 - eye.position.x) * near(16, dt); eye.position.y += (eye0.y + clamp(u.eye[1], -1, 1) * 1.0 - eye.position.y) * near(16, dt); const tk = S.talking(u, t); mouth.visible = tk ? Math.sin(t * 26) > -0.4 : u.gasp || u.joy; mouth.scale.y = tk ? 0.6 + 0.7 * Math.abs(Math.sin(t * 19)) : u.gasp ? 1.5 : 1.15;
    arm.forEach((a, i) => { const q = a.userData, w = i ? u.reach : u.reachL, e = near(12, dt); q.e += ((w ? w[1] : 1) - q.e) * e; q.f += ((w ? w[2] || 0 : 0) - q.f) * e; const wave = (i ? u.waveR : u.waveL), rest = Math.sin(t * 17 + i) * 0.5 * u.flap + 0.15; q.a += ((w ? w[0] : 0) - q.a) * e; a.rotation.z = q.s * (w ? q.a + (wave ? Math.sin(t * 14) * 0.4 * wave : 0) : wave ? 0.9 + Math.sin(t * 15) * 0.5 : rest); a.rotation.y = -q.s * q.f; q.k.scale.x = q.e; q.h.position.x = q.s * 3.4 * q.e; });
    ant.forEach((a, i) => { a.rotation.z = Math.sin(t * 9 + i * 1.4) * 0.16 * (u.still ? 0.2 : 1) + clamp(v.x * 0.05, -0.8, 0.8) + (i - 1) * -0.5 * u.droop; a.rotation.x = clamp(-v.z * 0.04, -0.6, 0.6) + u.droop * 0.9; });
    /* now and then the picture slips */
    gl -= dt; if (gl < -0.09) gl = rnd(0.35, 1.2) / (0.4 + u.wild); const slip = gl < 0 && !calm && u.wild > 0; ghost.forEach((m, i) => { m.visible = slip; m.position.x = (i ? 1 : -1) * 1.6; }); bar.forEach((m, i) => { m.visible = slip; m.position.y = (i ? 4 : 9.4) - H / 2; m.position.x = i ? 2 : -2; }); body.position.x = bands.position.x = slip ? 1 : 0; halo.scale.setScalar(3 * u.size * (1 + Math.sin(t * 6) * 0.06)); halo.material.opacity = u.halo;
    ht -= dt; if (ht <= 0 || !hist.length) { hist.unshift(p.clone()); if (hist.length > N) hist.pop(); ht = 0.022; } else hist[0].copy(p); rib.visible = u.trail > 0.02 && hist.length > 2; if (rib.visible) { for (let i = 0; i < N; i++) { const h = hist[Math.min(i, hist.length - 1)], k = 1 - i / (N - 1), w = 0.46 * u.size * Math.pow(k, 0.6), wob = Math.sin(t * 22 - i * 0.7) * 0.05 * (1 - k); for (let j = 0; j < 4; j++) { const e = (i * 4 + j) * 3, f = k * k * u.trail; P[e] = h.x; P[e + 1] = h.y + (1.5 - j) / 1.5 * w * 0.9 + wob; P[e + 2] = h.z - 0.12; C[e] = tone[j][0] * f; C[e + 1] = tone[j][1] * f; C[e + 2] = tone[j][2] * f; } } rg.attributes.position.needsUpdate = rg.attributes.color.needsUpdate = true; }
    if (u.trail > 0.2 && rnd() < dt * 42 * Math.min(1, sp / 5)) S.toss(S.light, p, ['#ff3df0', '#00ffd0', '#b88aff'], 1, { pow: 0.3, g: 0.05, life: 1.1, size: u.size, wide: 0.25 * u.size });
  });
  return g;
}

/* ============================================================================
   1. FRIEND. The middle of the console after the storm: a dark round floor of tiles, a broken heart of pixels, and somebody very small in the only light.
   His hand meets Kinan's, and every tile turns over
   ============================================================================ */
const SETS = {}, BEATS = {};
const ISLES = [
  { p: [-9.5, 1.0, -13], s: 0.42, b: (B) => { B.box(7, 1, 4, 0, 0, 0, '#44c55a').box(5, 1, 3.4, 0, -1, 0, '#2a5bd7').box(2.6, 1, 2.6, 0.4, -2, 0, '#e8364b'); for (let i = 0; i < 6; i++) B.box(0.6, 0.3, 0.6, -2.9 + i * 1.15, 1, 1.2, '#57d06d', 1); for (const [x, h, c] of [[-2, 2.6, '#e8364b'], [2, 2.6, '#e8364b'], [0, 1.6, '#f6c445']]) { B.box(1.3, h, 1.3, x, 1, -0.4, c); for (const u of [-0.35, 0.35]) B.box(0.42, 0.42, 0.42, x + u, 1 + h, -0.1, '#ffffff', 1); } } },
  { p: [9.6, 2.6, -14], s: 0.44, b: (B) => { B.box(7, 1.2, 4, 0, 0, 0, '#8a5a3a').box(4.4, 1.2, 3, 0.3, -1.2, 0, '#6b4028'); for (let i = 0; i < 5; i++) B.box(3.6 - i * 0.62, 0.62, 3 - i * 0.5, 1, 1.2 + i * 0.62, -0.3, i === 4 ? '#ff6a2a' : ['#7a4a34', '#8a5a3a'][i % 2]); B.box(0.4, 1.8, 0.4, -2.2, 1.2, 0.4, '#a8733a'); for (const [a, c, w] of [[-3, 3, 1], [-1.5, 3, 1], [-2.2, 3.1, 1.2], [-3.6, 2.6, 0.6], [-0.9, 2.6, 0.6]]) B.box(w, 0.4, 0.7, a, c, 0.4, '#3fa34a', 1); } },
  { p: [-6.4, 6.2, -17], s: 0.42, b: (B) => { B.box(5, 1.5, 4, 0, 0, 0, '#f0c088').box(5.2, 0.5, 4.2, 0, 1.5, 0, '#ff9ac8').box(5, 1.5, 4, 0, 2, 0, '#8a4a2a').box(5.2, 0.6, 4.2, 0, 3.5, 0, '#fff0f6'); for (const x of [-1.7, -0.4, 1.1, 2.1]) B.box(0.7, 0.8, 0.3, x, 2.8, 2.05, '#fff0f6', 1); B.box(1.1, 1.1, 1.1, 0.4, 4.1, 0.3, '#e8364b', 1).box(0.2, 0.9, 0.2, 0.5, 5.1, 0.3, '#5a8a3a', 1); } },
  { p: [6.6, 7.4, -18], s: 0.46, b: (B) => { B.box(4.6, 4.8, 0.9, 0, 0, 0, '#2a5bd7').box(3.2, 2.1, 1, 0, 0.1, 0.05, '#f4f1e8', 1).box(2.4, 1.5, 1.05, 0, 3.3, 0.05, '#c9c9cf', 1).box(0.6, 1.1, 1.1, 0.6, 3.5, 0.05, '#2b2f45', 1); for (let i = 0; i < 3; i++) B.box(2.4, 0.18, 1.06, 0, 0.5 + i * 0.5, 0.05, '#7ec8ff', 1); } },
  { p: [-13, 4.4, -22], s: 0.5, b: (B) => { B.box(7, 1, 4, 0, 0, 0, '#5e6778').box(4.2, 1, 3, 0, -1, 0, '#3a5a7a'); B.drum(1.9, 1, -1.2, 1, 0, '#dfe5ee', 10, 1.6).drum(1.6, 0.8, -1.2, 2, 0, '#c9d4e4', 10, 0.8); B.box(0.3, 2.4, 0.3, 2, 1, 0, '#8a93a6').box(2, 0.3, 1.4, 2, 3.4, 0, '#dfe5ee').box(0.4, 0.8, 0.4, 2, 3.7, 0, '#ff8a3d', 1); } },
  { p: [13.4, 6.0, -23], s: 0.5, b: (B) => { B.box(6, 1, 4, 0, 0, 0, '#3a3f4a'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; B.box(0.75, 0.75, 1, Math.cos(a) * 2.1, 3.1 + Math.sin(a) * 2.1, 0, i % 2 ? '#ff3df0' : '#00ffd0', 1); } } }
];
SETS.core = (S) => {
  const G = new T.Group(), K = {};
  /* two skies: the storm and the morning after */
  const mk = (a, b, c, d, spots) => { const m = new T.Mesh(new T.PlaneGeometry(130, 65), flat('#ffffff', { map: pixS(128, 64, 4, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, a); q.addColorStop(0.45, b); q.addColorStop(0.72, c); q.addColorStop(1, d); g.fillStyle = q; g.fillRect(0, 0, w, h); for (const [x, y, r, col] of spots) for (let j = -r; j <= r; j++) for (let i = -r * 2; i <= r * 2; i++) { const v = 1 - Math.hypot(i / 2, j) / r + Math.sin(i * 1.7 + j * 2.3) * 0.12; if (v > 0.15) { g.globalAlpha = Math.min(0.5, Math.floor(v * 5) / 9); px1(g, col, x + i, y + j); } } g.globalAlpha = 1; }), transparent: true, depthWrite: false, fog: false })); m.position.set(0, 7, -46); G.add(m); return m; };
  const storm = mk('#0a0620', '#1a0e40', '#2c1560', '#120a2c', [[30, 20, 13, '#3a1a78'], [92, 26, 15, '#331566'], [62, 40, 10, '#4a1f7a'], [110, 10, 9, '#22104a']]), dawn = mk('#2b2a86', '#5a4fc0', '#ff9ac0', '#ffd890', [[26, 22, 13, '#8f7af0'], [96, 18, 15, '#7a8af4'], [60, 34, 12, '#ffb8d8'], [108, 38, 11, '#ffe0b0'], [14, 40, 9, '#ffc0d0']]); storm.renderOrder = -9; dawn.renderOrder = -8;
  const st = many(S, G, 90, boxG(0.13, 0.13, 0.05), flat('#ffffff', { fog: false }), false, false), sp = []; for (let i = 0; i < 90; i++) { sp.push([rnd(-34, 34), rnd(-6, 26), rnd(-44, -30), rnd(0.5, 1.5), rnd(TAU)]); st.col(i, pick(['#ffffff', '#cfd8ff', '#9fffee', '#ffc0f4'])); } st.done(true);
  /* the floor: 240 tiles on a round rock, dark on one side and alive on the other */
  const tiles = [], R = 5.7, q = 0.66; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const x = i * q, z = j * q, r = Math.hypot(x, z); if (r > R) continue; tiles.push({ x, z, r, i, j }); }
  const fl = many(S, G, tiles.length, boxG(0.6, 0.16, 0.6), lamb('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0 })), dk = ['#3a2a78', '#33246c', '#453290', '#2e2062'], heart = ['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];
  tiles.forEach((t, k) => { t.a = dk[(t.i * 7 + t.j * 5 + 90) % 4]; const h = heart[t.j + 3] && heart[t.j + 3][t.i + 3] === 'x'; t.b = h ? ((t.i + t.j) & 1 ? '#ff7ab8' : '#ff94c8') : t.r > R - 0.62 ? '#ffd45a' : (t.i + t.j) & 1 ? '#3fe0c4' : '#8ff2de'; t.off = (k * 37 % 11 === 0) ? -0.1 : 0; });
  const rock = new Bat(); for (let k = 0; k < 7; k++) { const r = (R - 0.1) * [1, 0.98, 0.86, 0.68, 0.5, 0.3, 0.14][k]; rock.drum(r, 0.62, 0, -0.1 - (k + 1) * 0.62, 0, ['#4a3596', '#3f2d84', '#352672', '#2c1f60', '#251a52', '#1e1546', '#181038'][k], 18, r * 1.02); } for (let k = 0; k < 18; k++) { const a = k / 18 * TAU; rock.box(0.5, 0.3 + (k % 3) * 0.3, 0.5, Math.sin(a) * (R - 0.35), -0.9, Math.cos(a) * (R - 0.35), '#5a42b0'); } G.add(rock.mesh(S.M.vc, false, true));
  /* the big heart in the middle of everything, and the two rings of blocks around it, in pieces */
  const hb = new Bat(), hl = new Bat(), HR = ['..kkkk...kkkk..', '.krrrrk.krrrrk.', 'krwwrrrkrrrrrrk', 'krwrrrrrrrrrrrk', 'krrrrrrrrrrrrrk', 'krrrrrrrrrrrrdk', '.krrrrrrrrrrdk.', '..krrrrrrrrdk..', '...krrrrrrdk...', '....krrrrdk....', '.....krrdk.....', '......kdk......', '.......k.......'];
  hb.vox(HR, { k: '#1c1138', r: '#5a4a86', w: '#8a7ab8', d: '#443670' }, 0.27, 4, 0, -1.75, 0, true); hl.vox(HR, { k: '#6a1450', r: '#ff4f94', w: '#ffe6f2', d: '#d82a78' }, 0.27, 4, 0, -1.75, 0, true); const H = new T.Group(), h0 = hb.mesh(S.M.vc, false, false), h1 = hl.mesh(S.M.lit, false, false); H.add(h0, h1); H.position.set(0, 4.3, -8.6); G.add(H);
  const n1 = 30, n2 = 22, ring = many(S, G, n1 + n2, boxG(0.52, 0.52, 0.52), flat('#ffffff', { fog: false }), false, false), rp = Array.from({ length: n1 + n2 }, (_, i) => ({ out: i < n1, k: i < n1 ? i / n1 : (i - n1) / n2, d: [rnd(-1.6, 1.6), rnd(-1.8, 1.2), rnd(-1.4, 1.4)], r: rnd(-1, 1) }));
  const gA = S.glow('#ff5aa8', 13, 0, 4.4, -9.2, 0, G), gB = S.glow('#fff0c0', 8, 0, 4.4, -9.1, 0, G), rays = new T.Group(); for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.PlaneGeometry(0.9 + (i % 2) * 0.7, 26), flat('#ffd8a8', { map: tex(4, 64, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.rotation.z = i / 12 * PI; rays.add(m); } rays.position.set(0, 4.4, -10.4); G.add(rays);
  /* little unfinished worlds, floating about */
  const isl = ISLES.map((q, i) => { const B = new Bat(); q.b(B); const m = B.mesh(lamb('#ffffff', { vertexColors: true, emissive: '#ffffff', emissiveIntensity: 0 }), false, false); m.scale.setScalar(q.s); m.position.set(...q.p); G.add(m); return { m, y: q.p[1], i, d: Math.hypot(q.p[0], q.p[2]) }; });
  /* the one light from above */
  const cone = new T.Mesh(new T.CylinderGeometry(0.4, 2.1, 9, 28, 1, true), flat('#b8a8ff', { map: tex(4, 64, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(0.6, 'rgba(255,255,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }), transparent: true, opacity: 0.13, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); cone.position.set(0, 4.5, 0); G.add(cone);
  K.wave = -1; K.from = [0, 0]; K.lit = 0; const cd = new T.Color(), cl = new T.Color(), w1 = new T.Color('#ffffff');
  K.draw = (dt, t) => {
    const w = K.wave < 0 ? -1 : (t - K.wave) * 7.5, L = K.lit = K.wave < 0 ? 0 : smooth((t - K.wave) / 1.5);
    tiles.forEach((q, i) => { const d = Math.hypot(q.x - K.from[0], q.z - K.from[1]), k = clamp((w - d) / 2.4, 0, 1), a = k * PI, up = Math.sin(a); fl.put(i, q.x, -0.08 + q.off * (1 - k) + up * 0.5 + (k >= 1 ? 0.02 * Math.sin(t * 2.4 - d) : 0), q.z, 1, a, 0, 0); cd.set(q.a); cl.set(q.b); if (k > 0.5) cd.copy(cl); if (up > 0.2) cd.lerp(w1, up * 0.5); fl.im.setColorAt(i, cd); }); fl.done(true);
    storm.material.opacity = 1; dawn.material.opacity = L; st.im.visible = true; for (let i = 0; i < 90; i++) { const s = sp[i]; st.put(i, s[0], s[1] + Math.sin(t * 0.4 + s[4]) * 0.2, s[2], s[3] * (0.75 + 0.35 * Math.sin(t * 3 + s[4]))); } st.done();
    const beat = 1 + Math.max(0, Math.sin(t * 5.2)) ** 6 * 0.1 * L; H.scale.setScalar(beat * (0.9 + 0.1 * L)); H.rotation.z = lerp(0.16, 0, L) + Math.sin(t * 0.9) * 0.02; H.rotation.y = Math.sin(t * 0.7) * 0.22; H.position.y = 4.3 + Math.sin(t * 0.8) * 0.12 - (1 - L) * 1.0; h1.visible = L > 0.5; h0.visible = !h1.visible; gA.material.opacity = 0.75 * L; gB.material.opacity = 0.5 * L * (beat - 0.6) * 2; gA.scale.setScalar(14 + (beat - 1) * 26);
    rp.forEach((q, i) => { const a = q.k * TAU + t * (q.out ? 0.16 : -0.22) * (0.25 + 0.75 * L), r = q.out ? 4.3 : 3.2, e = 1 - back(clamp((t - K.wave - 0.35 - q.k * 0.5) / 0.6, 0, K.wave < 0 ? 0 : 1)); ring.put(i, Math.cos(a) * r + q.d[0] * e, 4.35 + Math.sin(a) * r + q.d[1] * e - e * 0.8, -8.9 + q.d[2] * e, 1 - 0.25 * (q.out ? 0 : 1), q.r * e, q.r * e, a + q.r * 2 * e); cd.set('#3c2c7c').lerp(cl.set(q.out ? ['#ffd45a', '#ff9a4a'][i % 2] : ['#3fe0c4', '#8ff2de'][i % 2]), clamp(1 - e, 0, 1) * L); ring.im.setColorAt(i, cd); }); ring.done(true);
    rays.rotation.z = t * 0.07; rays.children.forEach((m, i) => { m.material.opacity = L * (0.16 + 0.1 * Math.sin(t * 1.3 + i * 2)); });
    isl.forEach((q) => { const k = K.wave < 0 ? 0 : smooth((t - K.wave - 0.2 - q.d * 0.03) / 0.5); q.m.position.y = q.y + Math.sin(t * 0.7 + q.i * 1.9) * 0.22; q.m.rotation.y = Math.sin(t * 0.3 + q.i) * 0.4; q.m.material.color.set('#584a90').lerp(w1, k); q.m.material.emissiveIntensity = 0.12 * k; }); cone.material.opacity = 0.15 * (1 - L); cone.position.x = K.from[0];
  };
  G.userData = K; return G;
};
const CORE0 = { hs: '#4a3c98', hg: '#241748', hi: 1.05, kc: '#b8a4ff', ki: 0.5, kp: [-4, 7, 8], rc: '#7a5cff', ri: 0.9, rp: [5, 5, -9], sc: '#cfc4ff', si: 2.2, sp: [1.5, 14, 4], st: [0, 0, 0], ss: 7, bg: '#140b34', fog: [24, 60] }, CORE1 = { hs: '#cfd4ff', hg: '#c87aa0', hi: 1.55, kc: '#ffe6cc', ki: 1.5, rc: '#ff9ad0', ri: 1.5, sc: '#fff0d4', si: 2.6, sp: [-5, 13, 7], bg: '#a87ac0', fog: [40, 120] };
BEATS.friend = (S, b) => {
  const K = S.sets.core.userData, C = S.cast, g = C.glitchy, u = g.userData, gl = b.at[0], ki = b.at[1], bump = b.cue(1, 1, 1) - 0.1, real = b.cue(1, 3), mo = b.at[2], every = b.cue(2, 1), you = b.cue(2, 2), pull = b.cue(2, 4) + 0.1, folk = ['kinan', 'mom', 'dad', 'chenoa', 'annie', 'shad']; S.show('core'); K.wave = -1; K.from = [-0.4, 0.5]; S.on(K.draw); S.look(Object.assign({}, DARK, CORE0)); SND.music('friend', 92, 0);
  /* he sits on the floor, very small, looking at his feet */
  g.visible = true; g.position.set(0, 0.4, 0.4); Object.assign(u, { size: 0.7, droop: 0.9, eye: [0, -1], flap: 0.1, wild: 0.1, halo: 0.2, still: true }); let base = 0.4, float = 0; S.on((dt, t) => { g.position.y = base + Math.sin(t * 2.6) * 0.09 * float; });
  S.lampA.color.set('#b79aff'); S.lampA.position.set(0, 2.2, 1.6); S.lampA.intensity = 7; S.lampB.color.set('#ffd9a0');
  S.who('kinan', -3.3, 1.5, { turn: 0.9 }); S.who('mom', -4.0, -0.9, { turn: 0.8 }); S.who('dad', -2.4, -2.6, { turn: 0.45 }); S.who('chenoa', 0.9, -3.3, { turn: -0.2 }); S.who('annie', 2.9, -2.1, { turn: -0.55 }); S.who('shad', 4.1, -0.5, { turn: -0.8 });
  S.shot({ x: 0, y: 2.0, w: 11.5, h: 5.6, pw: 6.6, ph: 7.4, yaw: 0.16, pitch: 0.2, sub: 0.02 }); S.shot({ x: 0, y: 0.8, z: 0.4, w: 4.2, h: 2.1, pw: 2.7, ph: 2.4, yaw: 0.05, pitch: 0.12, sub: 0.1 }, 2.4);
  /* "Fr... friends?" */
  S.at(gl - 0.1, () => { u.eye = [0, 0.5]; u.droop = 0.5; float = 0.4; SND.bell(1568, 0, 0.1); }); S.at(gl + 0.8, () => { u.eye = [-0.9, 0.25]; }); S.at(b.cue(0, 1), () => { u.eye = [0, 0.7]; u.droop = 0.2; u.sq = 0.15; }); S.at(b.cue(0, 1) + 0.45, () => { u.eye = [-1, 0.1]; u.reachL = [0.1, 1.9, -0.35]; SND.boing(); }); S.at(b.cue(0, 1) + 0.9, () => { u.waveL = 0.35; });
  /* Kinan comes running */
  S.at(ki - 0.65, () => { C.kinan.userData.joy = true; S.go('kinan', -1.62, 0.7, 0.75, () => { S.hop('kinan', 0.6, 0.45); C.kinan.userData.armL = C.kinan.userData.armR = [2.5, 0.2]; }, { turn: 0.55 }); for (let i = 0; i < 4; i++) S.after(i * 0.17, () => SND.step(0.8)); });
  S.at(ki - 0.5, () => S.shot({ x: -0.85, y: 0.95, z: 0.5, w: 5, h: 2.95, pw: 3.3, ph: 3.2, yaw: -0.12, pitch: 0.06, sub: 0.05, py: 1.1 }, 0.6)); S.at(ki - 0.1, () => { u.wide = true; u.waveL = 0; u.eye = [-1, 0.3]; u.sq = 0.25; base = 0.7; float = 1; u.still = false; });
  S.at(ki + 1.3, () => { const k = C.kinan.userData; k.joy = false; k.armL = [0.2, 0]; k.armR = [1.2, 0]; u.reachL = [0.12, 1.3, -0.1]; u.wide = false; u.droop = 0; });
  /* hand on hand: and everything turns over */
  S.at(bump, () => { C.kinan.userData.armR = [1.62, 0]; u.reachL = [0.12, 1.95, -0.1]; K.wave = S.t; K.from = [-0.75, 0.5]; S.shake = 0.7; SND.pop(1.2); SND.boom(0.7); SND.shimmer(1.7); SND.lv = 1; const p = V3(-0.72, 0.95, 0.75); S.toss(S.light, p, ['#ffffff', '#ffd45a', '#00ffd0', '#ff3df0'], 46, { pow: 1.7, g: 0.5, life: 1.3 }); S.ui.flash(0.5, '#fff4d8'); S.lookTo(CORE1, 1.1); u.love = true; u.halo = 0.4; S.anim(0.4, (q) => { u.size = lerp(0.7, 0.92, back(q)); }); S.lampB.position.set(-0.7, 1.4, 1.6); S.anim(1.2, (q) => { S.lampB.intensity = 26 * (1 - q); S.lampA.intensity = 7 * (1 - q); });
    S.shot({ x: 0, y: 2.75, z: 0, w: 13.5, h: 7.4, pw: 7.2, ph: 10, py: 3, pitch: 0.17, yaw: -0.05, sub: 0.03 }, 1.0, out); S.party(folk, 0.32, 2.2); for (const n of folk) if (n !== 'kinan') C[n].userData.armL = C[n].userData.armR = [2.5, 0]; });
  S.at(bump + 0.4, () => { S.ui.banner(b.words.banner[0], b.words.banner[1], mo - bump + 0.4); SND.tada(0.9); }); S.at(bump + 0.6, () => { SND.cheer(0.8); const k = C.kinan.userData; k.armL = k.armR = [2.6, 0]; u.reachL = [0.9, 1.3]; u.reach = [0.9, 1.3]; base = 1.1; u.sq = 0.3; });
  S.on((dt, t) => { if (t > bump + 0.4 && rnd() < dt * 7) S.toss(S.light, V3(rnd(-6, 6), rnd(-0.5, 0.4), rnd(-4, 3)), ['#ffd45a', '#8ff2de', '#ffb0dc', '#ffffff'], 1, { pow: 0.25, g: -0.22, life: 3.4, size: 0.9 }); });
  /* "For real": an arm round him */
  S.at(real - 0.35, () => { const k = C.kinan.userData; k.hops = null; k.joy = false; k.armL = [0.15, 0]; k.armR = [1.75, 0.1]; k.turn = 0.12; C.kinan.position.set(-1.0, 0, 0.85); base = 0.82; u.reachL = [0.9, 1.1, -0.2]; u.reach = null; u.eye = [-1, 0.3]; S.shot({ x: -0.5, y: 0.98, z: 0.6, w: 4.9, h: 2.75, pw: 3.1, ph: 3.2, yaw: 0.05, pitch: 0.05, sub: 0.02 }, 0.45); }); S.at(real + 0.6, () => { C.kinan.userData.joy = true; u.joy = true; u.love = false; u.sq = 0.2; SND.sparkle(0.6); S.toss(S.heart, V3(-0.4, 1.8, 0.7), ['#ffffff'], 7, { pow: 0.5, g: -0.1, life: 2, size: 1, wide: 0.7, flat: 0.3 }); });
  /* the group hug. Mom opens her arms, and everybody arrives: Shad last, and on top */
  const spot = { mom: [-0.62, 0.35, 0.3], kinan: [0.42, 0.75, -0.2], dad: [-1.5, -0.1, 0.42], annie: [1.42, 0.1, -0.42], chenoa: [-0.1, -0.6, -0.1] }, hugs = { mom: [[1.4, 0], [1.4, 0]], kinan: [[2.35, 0], [2.35, 0]], dad: [[0.3, 0], [1.4, 0.1]], annie: [[1.4, 0.1], [0.3, 0]], chenoa: [[1.45, 0.3], [1.45, 0.3]] }; let wob = 0, w0 = 0;
  S.at(mo - 0.25, () => { S.rest(folk); for (const n of folk) { const q = C[n].userData; q.up = 0; q.joy = n !== 'mom'; q.armL = q.armR = null; } u.joy = false; u.eye = [-0.9, 0]; u.reachL = null; C.mom.position.set(-3.4, 0, 0); S.go('mom', -2.15, 0.6, 0.4, () => { C.mom.userData.armL = C.mom.userData.armR = [1.5, 0.35]; C.mom.userData.sq = 0.12; }, { turn: 0.25 }); C.kinan.userData.turn = -0.5; S.shot({ x: -1.35, y: 1.0, z: 0.4, w: 5, h: 2.7, pw: 3.5, ph: 3.2, pitch: 0.06, yaw: 0.1, sub: 0.08 }, 0.4); });
  S.at(every - 0.1, () => { for (const n of ['dad', 'annie', 'chenoa', 'kinan']) { const q = C[n].userData; q.armL = q.armR = [1.7, 0.6]; const s = spot[n]; S.go(n, s[0], s[1], { kinan: 0.42, dad: 0.62, annie: 0.7, chenoa: 0.8 }[n], () => { q.turn = s[2]; q.sq = -0.28; [q.armL, q.armR] = hugs[n]; SND.thump(0.9); S.shake = Math.max(S.shake, 0.2); }, { gait: 24 }); } S.go('mom', spot.mom[0], spot.mom[1], 0.42, () => { C.mom.userData.joy = true; [C.mom.userData.armL, C.mom.userData.armR] = hugs.mom; }, { turn: 0.3 }); u.eye = [0, 0.2]; S.anim(0.5, (q) => { g.position.x = lerp(0, 2.55, smooth(q)); g.position.z = 0.4 + 0.5 * q; base = lerp(0.82, 0.95, q); }); S.shot({ x: 0.3, y: 1.5, z: 0.2, w: 6.6, h: 4.0, pw: 5.7, ph: 5, px: 0.42, pitch: 0.07, sub: 0.06 }, 0.7); C.shad.position.set(-6.4, 0, 0.3); });
  S.at(every + 0.75, () => { const s = C.shad, q = s.userData; q.armL = q.armR = [2.7, 0.2]; q.joy = true; S.go('shad', -4.2, 0.35, 0.36, () => { SND.whoosh(0.7); q.turn = 0.4; S.anim(0.44, (k) => { s.position.x = lerp(-4.2, -2.05, k); s.position.z = 0.35 - 0.2 * k; q.up = 1.95 * k + 2.2 * k * (1 - k); q.lean = lerp(0, -1.4, smooth(k * 1.3)); }, () => { SND.slam(0.45); S.shake = 0.5; q.kick = 0.35; for (const n of Object.keys(spot)) C[n].userData.sq = -0.42; u.sq = 0.4; u.wide = true; S.toss(S.light, V3(-1.2, 2.0, 0.6), ['#ffd45a', '#ffffff', '#ffb0dc'], 20, { pow: 1.3, life: 1.2 }); wob = 1; }); }, { gait: 26 }); });
  /* "Yes, you too, Glitchy": Who, me? */
  S.at(you - 0.2, () => { u.eye = [-1, 0]; C.mom.userData.joy = false; C.mom.userData.turn = 0.5; C.mom.userData.armR = [1.75, 0]; }); S.at(you + 0.35, () => { u.reach = u.reachL = [-0.75, 1, 1.25]; u.eye = [0, -0.9]; SND.tone(900, 0.12, 0.07, 'square', 0, 1300); }); S.at(you + 0.85, () => { u.eye = [-1, 0.2]; });
  S.at(pull, () => { u.reach = u.reachL = null; SND.whistle(true, 0.09, 0, 0.3); const x0 = g.position.x; S.anim(0.26, (q) => { g.position.x = lerp(x0, 0.9, q); g.position.z = lerp(0.9, 0.35, q); base = lerp(0.95, 1.92, q) + 0.5 * Math.sin(q * PI); }, () => { u.sq = -0.5; u.wide = false; u.joy = true; SND.pop(1); u.size = 0.8; S.toss(S.heart, V3(0, 2.0, 0.6), ['#ffffff'], 16, { pow: 0.7, g: -0.14, life: 2.4, size: 1.15, wide: 1.6, flat: 0.3 }); for (const n of Object.keys(spot)) { C[n].userData.sq = -0.25; C[n].userData.joy = true; } C.mom.userData.armR = [1.4, 0]; SND.sparkle(); SND.cheer(0.5); inHeap = true; h0 = [0.9, 1.92]; }); });
  /* and the whole heap sways, further and further... */
  let inHeap = false, h0 = null; const all = Object.keys(spot).concat('shad'), px0 = {}; S.on((dt, t) => { if (!wob) return; if (wob === 1) { wob = 2; w0 = t; for (const n of all) px0[n] = [C[n].position.x, C[n].userData.lean, C[n].userData.up]; } const q = t - w0, end = b.dur - w0 - 0.75, fall = smooth((q - end) / 0.6), a = Math.sin(q * 3.1) * Math.min(0.11, 0.03 + q * 0.03) + fall * 0.95; for (const n of all) { const [x, l, y] = px0[n], h = y + 0.2; C[n].userData.lean = l - a; C[n].position.x = x + Math.sin(a) * h * 1.1; } if (inHeap) { g.position.x = h0[0] + Math.sin(a) * 1.9; u.lean = -a; } if (fall > 0.02 && wob === 2) { wob = 3; SND.whistle(false, 0.1, 0, 0.45); for (const n of all) { C[n].userData.joy = false; C[n].userData.gasp = C[n].userData.wide = true; } u.joy = false; u.wide = true; } });
};

/* ============================================================================
   2. THE NAME. The title of the game is a real sign in a real theatre, with bulbs. Glitchy, on the team now, pokes it: MOM spins into WOW, the last letter
   comes loose (Mom keeps it: it is an M again), and R, L, D and S come down from the ceiling
   ============================================================================ */
const ABC = { K: ['x...x', 'x..x.', 'x.x..', 'xx...', 'x.x..', 'x..x.', 'x...x'], I: ['xxx', '.x.', '.x.', '.x.', '.x.', '.x.', 'xxx'], N: ['x...x', 'xx..x', 'xx..x', 'x.x.x', 'x..xx', 'x..xx', 'x...x'], A: ['.xxx.', 'x...x', 'x...x', 'xxxxx', 'x...x', 'x...x', 'x...x'], M: ['x...x', 'xx.xx', 'x.x.x', 'x.x.x', 'x...x', 'x...x', 'x...x'], O: ['.xxx.', 'x...x', 'x...x', 'x...x', 'x...x', 'x...x', '.xxx.'], R: ['xxxx.', 'x...x', 'x...x', 'xxxx.', 'x.x..', 'x..x.', 'x...x'], L: ['x....', 'x....', 'x....', 'x....', 'x....', 'x....', 'xxxxx'], D: ['xxxx.', 'x...x', 'x...x', 'x...x', 'x...x', 'x...x', 'xxxx.'], S: ['.xxxx', 'x....', 'x....', '.xxx.', '....x', '....x', 'xxxx.'], v: ['.....', '.....', 'x...x', 'x...x', 'x...x', '.x.x.', '..x..'], s: ['....', '....', '.xxx', 'x...', '.xx.', '...x', 'xxx.'], '.': ['.', '.', '.', '.', '.', '.', 'x'] };
/* a letter with a dark edge all round it */
function outlined(rows) { const W = rows[0].length, H = rows.length, on = (x, y) => rows[y] && rows[y][x] === 'x'; return Array.from({ length: H + 2 }, (_, j) => Array.from({ length: W + 2 }, (_, i) => { const x = i - 1, y = j - 1; if (on(x, y)) return 'x'; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (on(x + a, y + b)) return 'k'; return '.'; }).join('')); }
SETS.sign = (S) => {
  const G = new T.Group(), K = {}, B = new Bat(), px = 0.21, wood = ['#a8683e', '#9c5e38', '#b27246', '#a46440'];
  for (let i = 0; i < 26; i++) { const x = -12.5 + i; for (let j = 0; j < 3; j++) B.box(0.97, 0.2, 3.9, x, -0.2, -2 + j * 4 - (i % 3) * 1.3, wood[(i * 5 + j * 3) % 4], 0.9, 'bd'); } B.box(27, 1.6, 0.4, 0, -1.75, 8.2, '#5a2f24', 0.7).box(27, 0.14, 0.6, 0, -0.18, 8.2, '#e0a83a', 1);
  /* the curtains: heavy folds, a gold hem, and a frill along the top */
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const x = s * (7.2 + i * 0.62), z = 0.6 + (i % 2 ? 0.35 : 0), c = ['#b3203c', '#8f1730', '#c62a48'][i % 3]; B.box(0.66, 16, 0.6, x, 0.32, z, c, 0.55).box(0.68, 0.26, 0.66, x, 0.06, z, '#e0a83a', 0.8); } for (let i = 0; i < 25; i++) { const x = -9.6 + i * 0.8, d = [0, 0.35, 0.6, 0.35][i % 4]; B.box(0.82, 7 + d, 0.5, x, 8.6 - d, 1.5 + (i % 2) * 0.16, ['#b3203c', '#a01c36'][i % 2], 0.6).box(0.84, 0.2, 0.56, x, 8.44 - d, 1.5 + (i % 2) * 0.16, '#e0a83a', 1); }
  /* cardboard scenery on sticks: hills, a castle, trees */
  const hill = (x, z, w, h, c) => { for (let i = 0; i < 9; i++) { const u = (i - 4) / 4.5, y = h * Math.sqrt(1 - u * u); B.box(w / 9 + 0.01, y, 0.14, x + u * w / 2, 0, z, c, 0.8); } }; hill(-5.4, -4.3, 7, 1.9, '#3f8f5a'); hill(5.2, -4.5, 8, 2.3, '#357a50'); hill(0.6, -4.9, 9, 1.3, '#4aa565'); for (const [x, h] of [[-3.1, 2.6], [-1.7, 2.1]]) B.box(0.8, h, 0.12, x - 1.8, 0, -5.4, '#8f8ac8', 0.8); G.add(B.mesh(S.M.vc, false, true));
  /* the painted cloth at the back */
  const cloth = new T.Mesh(new T.PlaneGeometry(32, 16), lamb('#ffffff', { map: pixS(200, 100, 4, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#1c2466'); q.addColorStop(0.6, '#4a3a96'); q.addColorStop(1, '#8a5ab0'); g.fillStyle = q; g.fillRect(0, 0, w, h); for (let i = 0; i < 150; i++) { px1(g, i % 9 ? '#cfd8ff' : '#ffe9a0', (i * 53 + 7) % w, (i * 31 + (i >> 3) * 7) % 72, i % 13 ? 1 : 2, i % 13 ? 1 : 2); } }) })); cloth.position.set(0, 5.6, -6.4); cloth.receiveShadow = true; G.add(cloth);
  const hang = (rows, map, s, x, y, z) => { const b = new Bat(); b.vox(rows, map, s, 1, 0, 0, 0).box(0.03, 9, 0.03, 0, rows.length * s, 0, '#d8c8a8', 1); const m = b.mesh(S.M.vc, true, true); m.position.set(x, y, z); G.add(m); return m; };
  const props = [hang(['...www....', '.wwwwwww..', 'wwwwwwwwww', 'cccccccccc'], { w: '#f4f1ff', c: '#c8c4e8' }, 0.24, -5.2, 5.6, -4.4), hang(['....wwww..', '..wwwwwww.', 'wwwwwwwwww', '.cccccccc.'], { w: '#f4f1ff', c: '#c8c4e8' }, 0.2, 5.4, 6.6, -4.9), hang(['..yyy..', '.yyyYy.', 'yyyyyyy', 'yYyyyyy', 'yyyyyYy', '.yyyyy.', '..yyy..'], { y: '#ffe08a', Y: '#e8b850' }, 0.22, 6.2, 4.0, -5.6)];
  /* the footlights */
  const F = new Bat(); for (let i = 0; i < 11; i++) { const x = -7.5 + i * 1.5; F.drum(0.26, 0.3, x, -0.02, 7.7, '#e0a83a', 8, 0.32); S.glow('#ffd890', 1.5, x, 0.36, 7.4, 0.5, G); } G.add(F.mesh(S.M.vc, false, false));
  const beams = [-1, 1].map((s) => { const m = new T.Mesh(new T.CylinderGeometry(0.2, 1.7, 11, 20, 1, true), flat('#fff0c8', { map: tex(4, 64, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }), transparent: true, opacity: 0.14, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); m.geometry.translate(0, -5.5, 0); m.position.set(s * 7, 9.8, -1.4); G.add(m); return m; });
  /* the letters, and a bulb for every pixel of theirs */
  const mk = (c) => { const g = new T.Group(), R = ABC[c], e = new T.Mesh(solid('abc' + c, outlined(R), { x: '#3a1c40', k: '#2a1430' }, null, 3.4), S.M.vc), f = new Bat(); e.castShadow = e.receiveShadow = true; e.scale.setScalar(px); e.position.y = -4.5 * px; R.forEach((r, j) => { let i = 0; while (i < r.length) { if (r[i] !== 'x') { i++; continue; } let n = 1; while (r[i + n] === 'x') n++; f.box(n * px, px * 1.001, 0.1, (i + n / 2 - r.length / 2) * px, (2.5 - j) * px, 1.7 * px, j < 2 ? '#ffffff' : j < 5 ? '#f3ece4' : '#dccfc8', 1, 'b'); i += n; } }); const m = f.mesh(flat('#f6ead2', { vertexColors: true }), false, false); g.add(e, m); G.add(g); const dots = []; R.forEach((r, j) => [...r].forEach((q, i) => { if (q === 'x') dots.push([(i + 0.5 - r.length / 2) * px, (3 - j) * px, 1.7 * px + 0.07]); })); return { c, g, m, dots, w: R[0].length, x: 0, y: 0, z: 0, rz: 0, ry: 0, rx: 0, k: 1, gold: 0, jit: 0 }; };
  const word = (t) => [...t].map(mk), w1 = word('KINAN'), w2 = word('vs.'), w3 = word('MOMRLDS'), all = w1.concat(w2, w3), nD = all.reduce((n, l) => n + l.dots.length, 0), bulbs = many(S, G, nD, boxG(0.085, 0.085, 0.07), flat('#ffffff'), false, false), row = (ls) => { const W = ls.reduce((n, l) => n + l.w + 1, -1) * px; let x = -W / 2; return ls.map((l) => { const c = x + l.w * px / 2; x += (l.w + 1) * px; return c; }); };
  const bars = [0, 1].map((i) => { const b = new Bat(); b.box(8.6, 0.12, 0.12, 0, 0.45, -0.5, '#3a3048', 1).box(8.6, 0.12, 0.12, 0, -0.45, -0.5, '#3a3048', 1); for (let k = 0; k < 9; k++) b.box(0.08, 0.9, 0.08, -4.2 + k * 1.05, -0.45, -0.5, '#4a405c', 1); for (const x of [-3.6, 3.6]) b.box(0.05, 9, 0.05, x, 0.5, -0.5, '#d8c8a8', 1); const m = b.mesh(S.M.vc, false, true); G.add(m); return m; });
  /* the little board under it: one side says one thing, the other side the other */
  const face = (t, a, c) => tex(512, 56, (g, w, h) => { px1(g, '#2a1430', 0, 0, w, h); px1(g, a, 5, 5, w - 10, h - 10); g.font = '700 32px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText(t, w / 2 + 2, h / 2 + 3); g.fillStyle = c; g.fillText(t, w / 2, h / 2 + 1); }); const board = new T.Group(); K.board = board; G.add(board); K.write = (t0, t1) => { if (board.children.length) return; const e = lamb('#2a1430'), m = new T.Mesh(boxG(4.6, 0.5, 0.14), [e, e, e, e, flat('#ffffff', { map: face(t0, '#5a3a9a', '#e8dcff') }), flat('#ffffff', { map: face(t1, '#1f7a52', '#d8ffe4') })]); m.material[5].map.center.set(0.5, 0.5); m.material[5].map.rotation = PI; m.castShadow = true; board.add(m); };
  const cA = new T.Color(), cB = new T.Color(), gold = new T.Color('#ffb428'), cream = new T.Color('#e6d6c0'), M4 = new T.Matrix4(), v = V3(0, 0, 0), q4 = new T.Quaternion(), on = new T.Color('#fffdf0'), off = new T.Color('#b08a62');
  Object.assign(K, { w1, w2, w3, all, row, px, up: 0, now: w3.slice(0, 3), places: null, swing: 0, sv: 0, chase: 0, dim: 1, beams, turn: 0 });
  K.draw = (dt, t) => {
    K.up = S.w < S.h ? 1 : 0; const y1 = 3.05, y2 = K.up ? 5.0 : 5.0, y3 = 6.75, x1 = row(w1), x2 = row(w2); K.sv += (-K.swing * 60 - K.sv * 3) * dt; K.swing += K.sv * dt; const sw = K.swing;
    w1.forEach((l, i) => { l.tx = x1[i] + (K.up ? 0 : -1.3); l.ty = K.up ? y3 : y2; }); w2.forEach((l, i) => { l.tx = x2[i] * 0.9 + (K.up ? 0 : 3.2); l.ty = y2 - (K.up ? 0.1 : 0.1); l.k = 0.85; });
    for (const l of w1.concat(w2)) { l.x = l.tx; l.y = l.ty; l.rz = sw * 0.12; } bars[0].position.set(0, K.up ? y3 : y2, 0); bars[1].position.set(0, y1, 0); bars[0].rotation.z = sw * 0.03; bars[1].rotation.z = -sw * 0.05; board.position.set(0, y1 - 1.24, 0.35); board.rotation.x = K.turn + sw * 0.25;
    let n = 0; all.forEach((l, i) => { const j = l.jit && !calm ? l.jit : 0, s = Math.floor(t * 22) + i * 3, jx = j * (((s * 7) % 5) / 5 - 0.4) * 0.7, jy = j * (((s * 11) % 7) / 7 - 0.4) * 0.3; l.g.position.set(l.x + jx, l.y + jy, l.z); l.g.rotation.set(l.rx, l.ry, l.rz); l.g.scale.setScalar(l.k); cA.copy(cream).lerp(gold, l.gold); if (j && s % 3 === 0) cA.set(s % 2 ? '#00ffd0' : '#ff3df0'); l.m.material.color.copy(cA);
      l.g.updateMatrix(); l.dots.forEach((d, k) => { v.set(d[0], d[1], d[2]).applyMatrix4(l.g.matrix); const lit = l.gold > 0.5 ? (Math.floor(t * 9) + k + i) % 4 !== 0 : ((Math.floor(t * 5) + k) % 7 !== 0) && !(j && (s + k) % 3 === 0); M4.compose(v, l.g.quaternion, S.sx.setScalar(l.g.visible === false ? 0 : l.k)); bulbs.im.setMatrixAt(n, M4); bulbs.im.setColorAt(n, lit ? on : off); n++; }); }); bulbs.done(true); void q4; void cB;
    props.forEach((p, i) => { p.rotation.z = Math.sin(t * 0.8 + i * 2) * 0.05; }); beams.forEach((m, i) => { const s = i ? 1 : -1; m.rotation.z = s * (-0.72 + Math.sin(t * 0.7 + i) * 0.12); m.material.opacity = 0.16 * K.dim; });
  };
  G.userData = K; return G;
};
BEATS.name = (S, b) => {
  const K = S.sets.sign.userData, C = S.cast, g = C.glitchy, u = g.userData, say = b.at[0], look = b.cue(0, 1), neu = b.cue(0, 2), up = S.w < S.h, [M1, O, M2, R, L, D, E] = K.w3; S.show('sign'); K.write(b.words.name[0], b.words.name[1]); S.low = -0.4;
  S.look({ hs: '#8a86d8', hg: '#6a3a3a', hi: 0.95, kc: '#ffe2b8', ki: 1.0, kp: [-3, 6, 10], rc: '#8f7cff', ri: 1.1, rp: [6, 7, -5], sc: '#fff0d0', si: 2.6, sp: [4, 13, 11], st: [0, 2, 0], ss: 9.5, bg: '#140a24', fog: [60, 140] }); S.on(K.draw); SND.music('sign', 104, 2);
  /* the sign as it was */
  for (const l of K.all) Object.assign(l, { gold: 0, jit: 0, rx: 0, ry: 0, rz: 0, z: 0, k: 1 }); K.turn = 0; K.swing = 0; K.sv = 0; const y1 = 3.05, x3 = K.row([M1, O, M2]), x6 = K.row([M1, O, R, L, D, E]); [M1, O, M2].forEach((l, i) => { l.x = x3[i]; l.y = y1; l.g.visible = true; }); [R, L, D, E].forEach((l) => { l.y = 13; l.x = 0; });
  const q = up ? 0.6 : 1, put = { dad: [-3.6, 0.9], mom: [-1.9, 1.4], kinan: [-0.45, 2.1], shad: [1.05, 2.0], annie: [2.6, 1.4], chenoa: [3.9, 0.7] }, folk = Object.keys(put); for (const n of folk) { S.who(n, put[n][0] * q, put[n][1] + (up && /mom|annie/.test(n) ? -0.7 : 0), { turn: PI + (put[n][0] > 0 ? 0.3 : -0.3) }); } const hopAll = (h) => folk.forEach((n, i) => S.after(i * 0.02, () => S.hop(n, h, 0.26)));
  /* Glitchy up at the sign */
  g.visible = true; Object.assign(u, { size: 0.72, wild: 0.4, trail: 0.7, halo: 0.35, eye: [-0.8, 0] }); g.position.set(up ? 3.4 : 5.2, 4.2, 1.2); const fly = (x, y, z, d, f) => { const p = g.position.clone(); S.anim(d, (k) => { const e = smooth(k); g.position.set(lerp(p.x, x, e), lerp(p.y, y, e) + Math.sin(k * PI) * 0.4, lerp(p.z, z, e)); }, f); }; let bob = 0; S.on((dt, t) => { bob = Math.sin(t * 2.8) * 0.1; g.position.y += (bob - (g.userData.b0 || 0)); g.userData.b0 = bob; });
  S.shot({ x: 0, y: 3.1, w: 14.4, h: 7.5, pw: 8.4, ph: 10, py: 4.1, pitch: -0.05, ppitch: 0.02, sub: 0.02, yaw: 0.1 }); S.shot({ x: 0, y: 3.1, w: 13.4, h: 7.1, pw: 8.0, ph: 9.4, py: 4.0, pitch: -0.05, ppitch: 0.02, sub: 0.02, yaw: 0 }, 2.8);
  /* one careful poke */
  S.at(0.6, () => { SND.whistle(true, 0.05); fly(up ? 2.0 : 2.5, 3.5, 1.1, 0.8, () => { u.reachL = [0.2, 2.1, 0]; u.eye = [-1, -0.2]; }); }); S.at(1.6, () => { [M1, O, M2].forEach((l) => { l.jit = 1; }); SND.zap(1); S.shake = 0.3; S.toss(S.light, V3(1.2, 3.2, 0.7), ['#ff3df0', '#00ffd0', '#ffffff'], 24, { pow: 1.2, life: 0.9 }); u.reachL = null; u.gasp = true; u.wide = true; for (const l of K.w1.concat(K.w2)) l.jit = 0.35; }); S.at(1.95, () => { SND.zap(0.8); for (const l of K.w1.concat(K.w2)) l.jit = 0; });
  /* MOM, upside down */
  S.at(2.1, () => { [M1, O, M2].forEach((l, i) => S.after(i * 0.16, () => { l.jit = 0; SND.whoosh(0.4); S.anim(0.42, (k) => { l.rz = -PI * back(k); l.z = Math.sin(k * PI) * 0.8; }, () => { l.rz = -PI; SND.pop(0.7); }); })); }); S.at(2.75, () => { K.swing = 0.5; hopAll(0.3); SND.tada(0.45); u.gasp = false; u.wide = false; });
  /* "Hey bud..." */
  S.at(say - 0.1, () => { const s = C.shad.userData, k = C.kinan.userData; s.turn = -0.65; k.turn = 0.75; S.shot({ x: 0.3 * q, y: 1.05, z: 2, w: 6.2, h: 3.0, pw: 3.8, ph: 4.2, yaw: 0, pitch: 0.05, sub: 0.06, py: 1.2 }, 0.45); C.mom.userData.turn = 0.8; }); S.at(say + 0.5, () => { C.shad.userData.armL = [1.25, 0.2]; C.kinan.userData.sq = -0.12; });
  S.at(look - 0.12, () => { C.shad.userData.armL = [2.5, 0.2]; C.shad.userData.armR = [0.1, 0]; C.kinan.userData.turn = PI - 0.4; S.shot({ x: 0, y: 2.95, w: 13, h: 7, pw: 8.0, ph: 9.4, py: 4.0, pitch: -0.05, ppitch: 0.02, sub: 0.02 }, 0.55); });
  /* the last letter wants to go home with Mom */
  const mx = C.mom.position.x, land = look + 1.05; S.at(look + 0.15, () => { S.anim(0.32, (k) => { M2.rz = -PI + Math.sin(k * PI * 4) * 0.22; }); SND.zap(0.4); }); S.at(look + 0.45, () => { const x0 = M2.x, tx = mx - (up ? 0.72 : 1.25); C.mom.userData.armL = C.mom.userData.armR = [2.4, 0.2]; C.mom.userData.gasp = true; C.dad.userData.gasp = true; if (!up) S.go('dad', put.dad[0] - 1.1, 0.6, 0.45, null, { turn: 0.5 }); SND.whistle(false, 0.1, 0, 0.55); S.anim(0.6, (k) => { M2.x = lerp(x0, tx, smooth(k)); M2.y = lerp(y1, 0.82, k * k) + Math.sin(k * PI) * 0.7; M2.z = lerp(0, up ? 2.6 : 1.7, k); M2.rz = lerp(-PI, -TAU, smooth(k)); M2.rx = -Math.sin(k * PI) * 0.4; M2.k = lerp(1, up ? 0.5 : 0.84, k); if (up) M2.y = lerp(y1, 0.5, k * k) + Math.sin(k * PI) * 0.7; }, () => { SND.slam(0.7); S.shake = 0.6; hopAll(0.18); S.toss(S.paper, V3(tx, 0.1, 2), ['#d8b890', '#c09a70'], 16, { pow: 0.9, life: 1 }); const m = C.mom.userData; m.gasp = false; m.joy = true; m.turn = -0.45; m.armL = [1.35, 0.4]; m.armR = [0.2, 0]; const y = M2.y; S.anim(0.4, (k) => { M2.y = y + Math.sin(k * PI) * 0.22 * (1 - k); M2.rz = Math.sin(k * PI * 2) * 0.12 * (1 - k); }); }); });
  /* room for the new ones */
  S.at(look + 0.75, () => { const a = M1.x, c = O.x; S.anim(0.4, (k) => { M1.x = lerp(a, x6[0], back(k)); O.x = lerp(c, x6[1], back(k)); }); SND.boing(); }); [R, L, D, E].forEach((l, i) => S.at(land + 0.28 + i * 0.3, () => { l.x = x6[i + 2]; l.rz = 0; S.anim(0.2, (k) => { l.y = lerp(9.6, y1, k * k); }, () => { l.y = y1; SND.slam(0.75 + i * 0.1); SND.bell([523, 659, 784, 1047][i], 0, 0.2); S.shake = 0.55; K.sv = (i % 2 ? 1 : -1) * 3; hopAll(0.16); S.toss(S.light, V3(l.x, y1 - 0.7, 0.5), ['#ffd45a', '#fff6d0', '#ff9a4a'], 12, { pow: 1.1, life: 0.8 }); S.anim(0.25, (k) => { l.k = 1 + Math.sin(k * PI) * 0.16; }); }); }));
  /* gold */
  const gold = land + 1.75; S.at(gold - 0.2, () => { fly(0, up ? 5.2 : 4.05, 1.6, 0.3); }); S.at(gold, () => { [...K.w1, ...K.w2, M1, O, R, L, D, E].forEach((l, i) => S.after(i * 0.045, () => S.anim(0.3, (k) => { l.gold = k; l.k = (K.w2.includes(l) ? 0.85 : 1) * (1 + Math.sin(k * PI) * 0.22); }))); SND.music('gold', 150, 2); SND.shimmer(0.9, 0.9); SND.cheer(0.7); S.ui.flash(0.45, '#fff0c0'); S.lookTo({ kc: '#ffdf9a', ki: 1.6, hi: 1.25, rc: '#ffb45a', ri: 1.6 }, 0.5); u.joy = true; u.trail = 0; u.waveL = u.waveR = 1; fly(up ? 0 : 5.35, up ? 5.95 : 3.9, 1.5, 0.45);
    for (let i = 0; i < 5; i++) S.after(i * 0.4, () => S.toss(S.paper, V3(rnd(-5, 5) * q, 8, 1.6), ['#ffd45a', '#ff6fa8', '#00d8c0', '#7ec8ff', '#ffffff'], 30, { pow: 0.6, wide: 2.4, g: 0.35, low: -0.5, life: 4 })); S.shot({ x: 0, y: 2.95, w: 14, h: 7.3, pw: 8.2, ph: 9.8, py: 3.9, pitch: -0.03, ppitch: 0.04, sub: 0.02 }, 0.9, out);
    folk.forEach((n, i) => S.after(0.25 + i * 0.05, () => { const w = C[n].userData; w.turn = put[n][0] * -0.06; w.joy = n !== 'shad' ? true : false; if (n !== 'mom') { w.armL = w.armR = [2.5, 0]; } S.party([n], 0.26, 2.1); })); S.after(0.5, () => { const m = C.mom.userData; m.hops = null; m.up = 0; m.turn = -0.3; }); });
  S.at(gold + 0.75, () => { SND.whoosh(0.4); S.anim(0.45, (k) => { K.turn = PI * back(k); }, () => { SND.ding(); }); });
};

/* when the words of each recording are to be heard, in seconds (measured from the recordings): mouths move then, and things happen on the word. A line that was
   recorded again and is longer or shorter now, or has no recording, goes by its letters instead */
const TALK = {
  end_glitchy_01: [2.08, [[0.18, 0.54], [1.5, 1.76]]],
  end_kinan_01: [5.51, [[0.22, 0.8], [1.72, 2.94], [3.28, 3.72], [4.74, 5.26]]],
  end_mom_01: [5.73, [[0.24, 0.76], [1.84, 2.48], [3.54, 4], [4.16, 4.76], [4.96, 5.48]]],
  end_shad_01: [4.85, [[0.14, 0.62], [1.4, 2.26], [2.72, 4.6]]],
  s2e_kinan_01: [4.86, [[0.2, 0.8], [1.74, 1.98], [3, 4.5]]],
  s2e_mom_01: [4.16, [[0.2, 1.28], [2.34, 3.9]]],
  s2e_dad_01: [5.36, [[0.24, 1.48], [2.26, 3.08], [3.66, 3.86], [4, 5.08]]],
  s2e_chenoa_01: [1.91, [[0.2, 1.64]]],
  s2e_glitchy_01: [4.43, [[0.24, 0.4], [1.44, 1.84], [2.72, 2.94], [3.88, 4.18]]],
  s2e_shad_01: [4.92, [[0.12, 0.98], [1.56, 1.78], [2.3, 3.06], [3.52, 4.66]]],
  s2e_kinan_02: [6.07, [[0.18, 0.9], [1.82, 2.52], [3.44, 3.88], [4.78, 5.28], [5.48, 5.82]]],
  s2e_glitchy_02: [3.17, [[0.2, 0.52], [1.4, 1.86], [2.74, 2.92]]],
  s2e_kinan_03: [0.88, [[0.18, 0.62]]],
  s2e_annie_01: [8.89, [[0.26, 1.14], [2.16, 2.9], [4.04, 4.62], [4.76, 5.06], [6.1, 6.74], [7.84, 8.58]]],
  s2e_shad_02: [3.08, [[0.1, 1.5], [1.94, 2.82]]],
  s2f_kinan_01: [4.91, [[0.22, 0.54], [1.56, 2.66], [3.6, 3.84], [4.24, 4.66]]],
  s2f_glitchy_01: [8.17, [[0.18, 0.84], [1.72, 2.82], [3.68, 4.08], [4.9, 5.36], [6.34, 6.7], [7.64, 7.92]]],
  s2f_mom_01: [5.13, [[0.2, 1.3], [2.4, 3.06], [3.28, 4.84]]],
  s2f_shad_01: [2.83, [[0.12, 0.32], [0.76, 1.72], [2.28, 2.58]]],
  s2f_annie_01: [5.65, [[0.26, 1.24], [2.3, 3.34], [4.38, 5.38]]],
  s2f_kinan_02: [1.42, [[0.22, 1.16]]]
};
const byLetters = (text, secs) => { const parts = text.split(/(?<=[.,!?]) |(?<=\.\.\.)/).filter((x) => x.trim()), sum = parts.reduce((n, x) => n + x.length + 3, 0) || 1; let a = 0.04; return parts.map((x) => { const d = (x.length + 3) / sum * secs * 0.94, q = [a, a + d * x.length / (x.length + 4.5)]; a += d; return q; }); };
const heard = (id, text, secs) => { const q = TALK[id]; return q && Math.abs(Math.max(q[0] + 0.4, secs) - secs) < 0.1 && q[0] > secs - 1.6 ? q[1] : byLetters(text, secs); };
/* ---------- on the screen ---------- */
/* the words of the drawn scene (index.html endingPaint) */
const WORDS = { banner: ['GLITCHY JOINED THE TEAM!', 'He is calm at last, and he spoke his first real words.'], name: ['Birthday Remaster', 'THE NEW NAME IS SAVED'], party: 'HAPPY 11TH BIRTHDAY, KINAN!', india: 'INDIA', tbc: 'TO BE CONTINUED...', tap: 'TAP FOR THE NEXT PART' };
const CSS = `.ke{position:absolute;inset:0;overflow:hidden;background:#05060f;color:#fff;font-family:'Pixelify Sans',var(--display,monospace),monospace;user-select:none;-webkit-user-select:none;pointer-events:none}
.cut .ke canvas.ke-gl,.ke canvas.ke-gl{position:absolute;inset:0;width:100%;height:100%;display:block;aspect-ratio:auto;image-rendering:auto}
.ke>*{position:absolute;margin:0}.ke [hidden]{display:none!important}
.ke-vig{inset:0;background:radial-gradient(ellipse at 50% 46%,rgba(10,4,34,0) 58%,rgba(10,4,34,.36) 100%)}
.ke-flash{inset:0;opacity:0}.ke-dark{inset:0;background:#05060f;opacity:1}
.ke-top{left:0;right:0;top:0;padding:calc(12px + env(safe-area-inset-top,0px)) calc(116px + env(safe-area-inset-right,0px)) 1.6em calc(116px + env(safe-area-inset-left,0px));text-align:center;background:linear-gradient(rgba(11,8,30,.8),rgba(11,8,30,.45) 55%,rgba(11,8,30,0));animation:ke-in .45s cubic-bezier(.2,1.5,.5,1) both}
.ke-top b{display:block;color:#ffd95a;font-weight:700;font-size:clamp(22px,7.4vmin,58px);line-height:1.08;text-shadow:0 .06em 0 #5a1a4a,0 0 .4em rgba(0,0,0,.6)}.ke-top span{display:block;margin-top:.35em;font-weight:700;font-size:clamp(13px,3.2vmin,24px);line-height:1.25;text-shadow:0 2px 0 rgba(27,18,32,.8)}
.ke-top.off{opacity:0;transition:opacity .35s}
@media (max-aspect-ratio:1/1){.ke-top{padding:calc(64px + env(safe-area-inset-top,0px)) 14px 3em;background:linear-gradient(rgba(11,8,30,.85),rgba(11,8,30,.7) 60%,rgba(11,8,30,0))}}
.ke-tap{right:calc(12px + env(safe-area-inset-right,0px));bottom:calc(6px + env(safe-area-inset-bottom,0px));font-weight:700;font-size:11px;letter-spacing:.04em;color:rgba(244,241,232,.62);text-shadow:0 1px 2px rgba(0,0,0,.7)}
@keyframes ke-in{from{opacity:0;transform:translateY(-22px)}}
@media (max-aspect-ratio:1/1){.ke-tap{right:auto;left:14px;top:calc(23px + env(safe-area-inset-top,0px));bottom:auto}}
@media (prefers-reduced-motion:reduce){.ke-top{animation:none}}`;

function play(o, box, fail0) {
  const D = document, mk = (t, c, p = box) => { const e = D.createElement(t); if (c) e.className = c; p.appendChild(e); return e; }, beats = o.beats, words = Object.assign({}, WORDS, o.words);
  let RR = null, S = null, ended = false, up = false, weak = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 3, dpr = Math.min(window.devicePixelRatio || 1, weak ? 1.25 : 2), pace = { t: 0, n: 0, bad: 0, last: 0 }, W = 0, H = 0, topT = 0, flT = -9, flK = 0, late = 0;
  const gl = mk('canvas', 'ke-gl'), vig = mk('div', 'ke-vig'), flash = mk('div', 'ke-flash'), top = mk('div', 'ke-top'), tb = mk('b', '', top), ts = mk('span', '', top), dark = mk('div', 'ke-dark'), tap = mk('p', 'ke-tap'); vig.setAttribute('aria-hidden', 'true'); top.hidden = true; tap.textContent = words.tap || ''; tap.hidden = true; top.setAttribute('aria-live', 'polite');
  const ui = {
    clear() { top.hidden = true; topT = 0; flT = -9; flash.style.opacity = 0; for (const f of ui.off.splice(0)) f(); }, off: [],
    banner(t, sub, secs) { top.hidden = true; void top.offsetWidth; top.className = 'ke-top'; tb.textContent = t; ts.textContent = sub || ''; ts.hidden = !sub; top.hidden = false; topT = S.t + secs; },
    flash(k = 0.8, col = '#ffffff') { flT = S.t; flK = calm ? 0 : k; flash.style.background = col; },
    mk, box
  };
  const size = () => { const w = box.clientWidth || window.innerWidth, h = box.clientHeight || window.innerHeight; if (!w || !h) return; W = w; H = h; if (RR) { RR.setPixelRatio(dpr); RR.setSize(w, h, false); } if (S) S.fit(w, h); };
  const lost = (e) => { e.preventDefault(); fail('the 3D was lost'); };
  function stop() {
    if (ended) return; ended = true; clearTimeout(late); window.removeEventListener('resize', size); window.removeEventListener('orientationchange', size); gl.removeEventListener('webglcontextlost', lost); try { if (ro) ro.disconnect(); } catch (e) { /* fine */ }
    try { SND.end(); } catch (e) { /* silent already */ } try { if (S) S.dispose(); } catch (e) { /* the page goes on anyway */ } try { if (RR) { RR.dispose(); RR.forceContextLoss(); } } catch (e) { /* fine */ } S = RR = null; box.remove();
  }
  const fail = (e) => { if (ended) return; if (window.console) console.warn('KvmEnding: ' + (e && e.stack || e)); stop(); fail0(); };
  let ro = null; try { ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(box); } catch (e) { ro = null; }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', size); gl.addEventListener('webglcontextlost', lost);
  /* a phone that can't keep up gets less to draw, a step at a time: a smaller picture first, then the shadows drawn less often */
  let step = 0, light1 = 0, fr = 0; const lighter = () => { if (!S || step > 5) return false; step++; if (dpr > 1.3) { dpr = Math.max(1, dpr - 0.5); size(); return true; } if (step < 3) step = 3; if (step === 3) light1 = 3; else if (step === 4) { light1 = 10; dpr = Math.min(dpr, 0.8); size(); } else { dpr = 0.62; size(); } return true; };
  const show = () => { if (light1) { RR.shadowMap.autoUpdate = false; if (fr++ % light1 === 0) RR.shadowMap.needsUpdate = true; } S.draw(); };
  function open(i) {
    const q = beats[i]; S.fresh(); S.bi = i; SND.cut(); if (!q || !BEATS[q.name]) return; const b = { name: q.name, dur: q.dur / 1000, at: q.lines.map((l) => l[0] / 1000), len: q.lines.map((l) => l[4] / 1000), cue: (i, k, end) => { const l = q.lines[i], w = heard(l[1], l[3], l[4] / 1000), v = w[Math.min(k, w.length - 1)]; return l[0] / 1000 + v[end ? 1 : 0]; }, words, last: !!o.last };
    q.lines.forEach((l) => S.at(l[0] / 1000, () => S.said(l[2], heard(l[1], l[3], l[4] / 1000), l[4] / 1000))); BEATS[q.name](S, b); S.b = b;
  }
  /* the game says where we are, and we go there */
  function frame(i, ms) {
    if (ended || !up || i >= beats.length) return;
    try {
      const t = ms / 1000; if (S.bi !== i || t < S.t - 0.2) open(i); let n = 0; while (S.t < t - 0.0005 && n++ < 60) S.step(Math.min(0.05, t - S.t));
      const f = flK * Math.max(0, 1 - (S.t - flT) / 0.5) ** 1.6, dur = S.b ? S.b.dur : 9, d = 1 - clamp(Math.min(S.t / 0.35, (dur - S.t) / 0.35), 0, 1); flash.style.opacity = f.toFixed(3); dark.style.opacity = d.toFixed(3); if (!top.hidden && S.t > topT) top.classList.add('off'); tap.hidden = false;
      if (box.__ke.quiet || D.hidden) return; show();
    } catch (e) { return fail(e); }
    const now = performance.now(), gap = (now - pace.last) / 1000; pace.last = now; if (!o.anyway && gap > 0 && gap < 1.2) { pace.t += gap; pace.n++; if (pace.t >= 1.5) { const f = pace.n / pace.t; pace.t = pace.n = 0; if (f < 26) { if (++pace.bad > (f < 16 ? 0 : 1)) { pace.bad = 0; if (lighter()) show(); /* (a new size wipes the picture) */ else if (f < 6) fail('too slow'); } } else pace.bad = 0; } }
  }
  (async () => {
    Object.assign(SND.vol, { voice: 1, music: 1, sfx: 1 }, o.vol || {}); size(); SND.wake(o.audio, o.sound !== false);
    RR = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' }); RR.shadowMap.enabled = true; RR.shadowMap.type = T.PCFSoftShadowMap; RR.toneMapping = T.ACESFilmicToneMapping; size();
    const nap = (ms) => new Promise((r) => setTimeout(r, ms)); await nap(20); if (ended) return; try { await Promise.race([D.fonts.load('700 24px ' + FONT), nap(800)]); } catch (e) { /* another font then */ } if (ended) return;
    S = new Scene(RR, W, H, ui); if (weak) S.sun.shadow.mapSize.set(1024, 1024); for (const n of Object.keys(WHO)) puppet(S, n, n === 'kinan' ? 0.076 : 0.08); for (const n of ['ginger', 'chikastino', 'vader', 'hunter', 'duchess', 'tuxedo']) pet(S, n); makeGlitchy(S); await nap(0); if (ended) return;
    /* only the places these beats need, one at a time, so the page never stands still for long */
    const need = new Set(); for (const q of beats) for (const n of NEED[q.name] || []) need.add(n); for (const n of need) { if (!SETS[n]) continue; const g = SETS[n](S, !!o.last); g.visible = false; S.sets[n] = g; S.scene.add(g); await nap(0); if (ended) return; }
    /* everything is drawn once behind the curtain, so the phone has nothing left to prepare in the middle of a beat */
    S.fresh(); S.step(0.001); const hid = [], fc = []; S.scene.traverse((q) => { if (q.isLight) return; if (!q.visible) { q.visible = true; hid.push(q); } if (q.frustumCulled) { q.frustumCulled = false; fc.push(q); } }); if (RR.compileAsync && RR.extensions.has('KHR_parallel_shader_compile')) await Promise.race([RR.compileAsync(S.scene, S.cam), nap(3000)]); if (ended) return; RR.setPixelRatio(0.25); S.draw(); size(); hid.forEach((q) => { q.visible = false; }); fc.forEach((q) => { q.frustumCulled = true; });
    /* still behind the curtain: how long does one picture take here? Too long at its smallest: the drawn scene it is */
    open(0); S.step(0.02); if (!o.anyway) { const g = RR.getContext(), px = new Uint8Array(4), one = () => { const a = performance.now(); show(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); return performance.now() - a; }; one(); for (let i = 0; i < 8; i++) { let ms = one(); if (ms > 45) ms = Math.min(ms, one()); if (ms > 45 && ms < 350) ms = Math.min(ms, one(), one()); if (ms < 45) break; if (ms > 350) while (step < 4 && lighter()); if (!lighter()) { if (ms > 170) throw new Error('too slow (' + Math.round(ms) + ' ms a picture)'); break; } await nap(0); if (ended) return; } }
    S.bi = -1; SND.cut(); up = true; box.__ke.up = true; clearTimeout(late); if (o.onReady) o.onReady();
  })().catch(fail);
  late = setTimeout(() => { if (!up) fail('too slow to start'); }, 15000);
  box.__ke = { get stage() { return S; }, beats, ui, lighter, SND, up: false, quiet: false }; return { frame, stop };
}
return { play, CSS };
}
/* which places a beat plays in */
const NEED = { friend: ['core'], name: ['sign'], s2home: ['far', 'yard'], s2party: ['terrace'], s2globe: ['terrace'], s2india: ['globe', 'terrace'], tbc: ['globe', 'space'], credits: ['planet', 'space'], s2fin: ['far', 'yard'], s2glow: ['room', 'globe'] };
function playIt(o) {
  if (running) running.stop(); let inner = null, over = false; const box = document.createElement('div'), st = document.createElement('style'), me = { frame(i, ms) { if (inner) inner.frame(i, ms); }, stop() { if (over) return; over = true; clearTimeout(slow); if (inner) inner.stop(); box.remove(); st.remove(); if (running === me) running = null; } };
  const bad = (e) => { if (over) return; if (e && window.console) console.warn('KvmEnding: ' + (e.message || e)); me.stop(); if (o.onFail) o.onFail(); };
  const slow = setTimeout(() => { if (!inner) bad(new Error('the 3D code did not come')); }, 10000); running = me; box.className = 'ke'; box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'The ending'); box.style.cssText = 'position:absolute;inset:0'; o.host.insertBefore(box, o.before && o.before.parentNode === o.host ? o.before : null);
  load(o.three).then((T) => { if (over) return; clearTimeout(slow); const m = make(T); st.textContent = m.CSS; document.head.appendChild(st); inner = m.play(o, box, () => bad()); }).catch(bad);
  return me;
}
window.KvmEnding = { play: playIt, prepare: (o) => load(o.three).then(() => true, () => false), get playing() { return !!running; } };
})();
