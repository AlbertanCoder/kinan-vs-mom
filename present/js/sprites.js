/* The family, the pets and Glitchy: the same pixels as in Kinan vs Mom, built here as little 3D figures. */
const PAL = { g: '#4a4f57', w: '#f4f1e8', h: '#4a2c1a', s: '#d9a27a', k: '#1b1220', r: '#c2414f', c: '#ece4d2', m: '#7d1f33', y: '#f6c445', j: '#3f63a8', H: '#2b2126', t: '#b88a3e', d: '#3b2618', p: '#9b2d6b', J: '#2b2f45', b: '#2a5bd7', o: '#ff8a3d', R: '#e8364b', P: '#f39ac0', u: '#7a3f26', E: '#44c55a', G: '#2f6b3a', T: '#c4ad84', V: '#8a8a98', q: '#6b6f7a', Q: '#c9c9cf', F: '#4f7a5a', a: '#9a9aa6', A: '#5e5e6a', n: '#a8692e', L: '#6b3f18', W: '#f0e2c8', Y: '#f3e6a6', S: '#c98d63', l: '#c6f03a', v: '#5b46a8', K: '#b97f57', x: '#43328a', X: '#7a5847', z: '#1f2236', f: '#ecbd98', e: '#2f9a95', i: '#b49ad8' };
/* A real Santa hat, all the way round the head: a thick fur band pulled down over the hair, a soft red crown that gets narrower and flops over, and a bobble.
   [where the band's middle is (columns from the left edge), half its width, the row its lower edge reaches (rows from the top of the head)] */
const HATS = { mom: [8, 6.1, 4], robin: [8, 5.6, 3], shad: [8.4, 5.9, 3], annie: [7.6, 6, 3], chenoa: [8, 6, 3], kinan: [8, 5.3, 3] };
/* the hat as blocks: [x0, x1, y0, y1, half its depth, colour], y counted up from the lower edge of the band. deep: how thick the head is */
function hatBlocks(name, deep = 4) {
  const [cx, hw] = HATS[name] || [SPR[name].rows[0].length / 2, 5.5], d = deep / 2, B = [], fur = '#f7f4ec', fur2 = '#e6e1d3', red = '#e8364b', red2 = '#cf2a3f', red3 = '#b52236', on = (a, b, y0, y1, z, c) => B.push([cx + a, cx + b, y0, y1, z, c]);
  /* the band: two boxes across each other, so its corners look round, and little tufts */
  on(-hw - 0.6, hw + 0.6, 0, 2.2, d + 0.55, fur); on(-hw - 0.2, hw + 0.2, 0.1, 2.1, d + 1.15, fur); for (const k of [-0.72, -0.26, 0.2, 0.66]) { on(hw * k - 0.7, hw * k + 0.7, -0.18, 1.1, d + 1.32, fur); on(hw * k + 0.75, hw * k + 1.75, 1.2, 2.35, d + 1.26, fur2); }
  /* the crown */
  on(-hw + 0.7, hw - 0.5, 2.1, 3.3, d + 0.55, red); on(-hw + 1.6, hw - 0.9, 3.3, 4.6, d + 0.3, red); on(-hw + 2.7, hw - 1.3, 4.6, 5.9, d, red); on(-hw + 3.9, hw - 1.3, 5.9, 7.1, d - 0.35, red); on(-hw + 5.1, hw - 0.8, 7.1, 8, d - 0.65, red);
  /* a fold across the front, and the tip that hangs down at the side */
  on(-hw + 3, hw - 2.4, 3.75, 4.2, d + 0.4, red2); on(-hw + 4, hw - 1.8, 5.2, 5.6, d + 0.1, red2); on(hw - 0.9, hw + 0.7, 6.3, 7.9, d - 0.75, red2); on(hw - 0.1, hw + 1.5, 4.9, 6.9, d - 0.85, red3);
  /* the bobble */
  on(hw - 0.35, hw + 2.25, 3, 5.2, 1.3, fur); on(hw + 0.05, hw + 1.85, 2.65, 5.55, 1, fur); on(hw + 0.05, hw + 1.85, 3.35, 4.85, 1.65, fur2);
  return B;
}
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
  glitchy: { rows: ['.....g...g...g....', '.....g...g...g....', '..kkkkkkkkkkkkkk..', '..kMMMMMMMMMMMMk..', '..kMMMMMMMMMMMMk..', '..kpppppppppppk'.padEnd(16, 'k') + '..', '..kppppwwwwwwppk..', 'pppppppwwwwwwppppp', 'pppppppwwkkwwppppp', '..kppppwwkkwwppk..', '..kppppwwwwwwppk..', '..kppppkkkkkkppk..', '..kggggggggggggk..', '..kggggggggggggk..', '..kppppppppppppk..', '...kkkk....kkkk...'], map: { p: '#7a2fd0', M: '#ff3df0', g: '#00ffd0', w: '#ffffff' } },
  wizard: { rows: ['..y.............', '..bb............', '...bbb..........', '...bbbb.........', '....bbbbb.......', '...bbbbbbb......', '...yyyyyyy......', '.kkkkkkkkkkk....', '...fffkffkP.....', '...ffffffPP.....', '..wwwwwwwww.....', '..bwwwwwwwb.....', '.bbbwwwwwbbb....', '.bbbbwwwbbbbf...', '.bbcbbwbbbbbf...', '.bbbbbbbbcbb....', '.bbbbbbbbbbb....', '.bbcbbbbbbbb....', '.bbbbbbcbbbb....', '.wwwwwwwwwww....'], map: { b: '#2f62c9', c: '#a9dcff', f: '#ecbd98', P: '#f08a8a' } }
};
/* What they look like from behind: the same outline, but the backs of their heads, coats and legs. Only the rows that differ are here */
const BACK = {
  kinan: { 2: '..khhhhhhhhhhk..', 3: '..khhhdhhdhhhk..', 4: '.kSshhhhhhhhsSk.', 5: '.kSshhdhhdhhsSk.', 6: '.hkhhhhhhhhhhk..', 7: '.dhksshhhhssk...', 9: 'dkrrrrrrrrrrrrk.', 10: 'hkrrrrrrrrrrrrk.', 11: 'Rsrrrrrrrrrrrrsk', 12: 'ksrrrrrrrrrrrrsk' },
  mom: { 2: '...kkHkkkkHkk...', 4: '..kHHHHXHHHHHk..', 5: '..kHHHHHXHHHHk..', 6: '..kHHHHXHHHHHk..', 7: '...kHHHHXHHHk...', 8: '..kvvkHXHHkvvk..', 9: '.kvvvvkHHkvvvvk.', 10: '.kvvvvvvvvvvvvk.', 11: 'kSvvvvvxxvvvvvSk', 12: 'kSvvvvvxxvvvvvSk', 14: '..kJzz....zzJk..' },
  robin: { 3: '..kqqqAAAAqqqkk.', 4: '..kaaakkkkaaak..', 5: '..kaaaaaaaaaak..', 6: '..kfaaaaaaaafk..', 7: '..kffaaaaaaffk..', 8: '...kffffffffk...', 10: 'kJJQQJJJJJJQQJJk', 11: 'kJJJJQQJJQQJJJJk', 14: '..kJzzJ..JzzJk..' },
  shad: { 4: '.nkhhhhhhhhhhk..', 5: '.nkhhhdhhdhhk...', 6: 'kQkhhhhhhhhhk...', 7: 'kQ.ksssssssk....', 8: 'kgkgoolooloogk..', 9: '.kggooolloooggk.', 10: '.kgggoolloogQgk.', 12: '..kLLLLLLLLkLk..', 14: '..kunnu..unnuk..' },
  annie: { 3: '.kHHHHHHHHHHHHk.', 4: 'kHHHXHHHHXHHHHk.', 5: 'kHHHXHHHHHXHHHHk', 6: 'kHHHHXHHHXHHHHHk', 7: 'kHHHHXHHHXHHHHk.', 8: 'kHHHHHHXHHHHHHk.', 9: '.kHHHHHXHHHHHk..', 10: '.kKnHHHHHHHnKk..', 11: '..knLHHHHHLnk...', 12: '..knnnnnnnnnk...', 13: '..knnnnnnnnnk...' },
  chenoa: { 3: '..kHHHXXXHHHHkHk', 4: '..kHHHHHHHHHHkHk', 5: '..kHHHHHHHHHHkHk', 6: '..kHHHHHHHHHHkk.', 7: '...kHHHHHHHHk...', 8: '..kHHHHHHHHHHk..', 9: '.kHHHHrrrrHHHHk.', 10: 'kHHHHHHrrHHHHHHk', 11: 'kHHkHHrwwrHHkHHk', 12: 'kSSkHHrrrrHHkSSk', 13: 'kSSkrJJJJJJrkSSk', 14: '..krJJJJJJJJrk..' },
  vader: { 2: '.kaak..kaak.', 4: '.kaaaaaaaak.', 5: '.kaaaaaaaaak' },
  glitchy: { 6: '..kppppppppppppk..', 7: 'pppppMppppppMppppp', 8: 'pppppppMppMppppppp', 9: '..kppppMppMppppk..', 10: '..kppppppppppppk..', 11: '..kppppppppppppk..' },
  wizard: { 8: '...ffwwwwfP.....', 9: '...fwwwwwfw.....', 10: '..bbbwwwbbb.....', 11: '..bbbbbbbbb.....', 12: '.bbbbbbbbbbb....', 13: '.bbbbbbbbbbbf...', 14: '.bbcbbbbbbbbf...' }
};
/* the rows seen from behind, in the front's own columns. Never a hole and never an extra pixel, so the outline stays the same */
function backRows(name) { const s = SPR[name]; if (s.back) return s.back; const b = BACK[name] || {}; return (s.back = s.rows.map((r, y) => { const q = b[y]; return q ? [...r].map((c, x) => (c === '.' ? '.' : q[x] && q[x] !== '.' ? q[x] : c)).join('') : r; })); }
/* a flat picture of a character, for speech bubbles */
function face2d(name) { const s = SPR[name]; return canvas(s.rows[0].length, s.rows.length, (g) => s.rows.forEach((r, y) => [...r].forEach((c, x) => { const k = (s.map && s.map[c]) || PAL[c]; if (c !== '.' && k) { g.fillStyle = k; g.fillRect(x, y, 1, 1); } }))); }
/* a character as a solid little figure: only the outside faces of its pixels are built */
const GEO = {};
function figure(name, px = 0.055, hat = false, deep = 4) {
  const key = name + hat + deep; let g = GEO[key];
  if (!g) {
    const s = SPR[name], who = name.replace(/_b$/, ''), rows = s.rows, behind = backRows(name), H = rows.length, W = rows[0].length, P = [], Nn = [], C = [], I = [];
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
    if (hat) { const up = H - (HATS[who] || [0, 0, 3])[2]; for (const [a, b, c, d, z, q] of hatBlocks(who, deep)) { const x0 = a - W / 2, x1 = b - W / 2, y0 = up + c, y1 = up + d; k.set(q);
      quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1]); quad([x1, y0, -z], [x0, y0, -z], [x0, y1, -z], [x1, y1, -z], [0, 0, -1]); quad([x0, y0, -z], [x0, y0, z], [x0, y1, z], [x0, y1, -z], [-1, 0, 0]); quad([x1, y0, z], [x1, y0, -z], [x1, y1, -z], [x1, y1, z], [1, 0, 0]); quad([x0, y1, z], [x1, y1, z], [x1, y1, -z], [x0, y1, -z], [0, 1, 0]); quad([x0, y0, -z], [x1, y0, -z], [x1, y0, z], [x0, y0, z], [0, -1, 0]); } }
    g = GEO[key] = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I);
  }
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true })); m.scale.setScalar(px); m.castShadow = true; m.userData.px = px; m.userData.name = name; return m;
}

/* the same characters with legs that run, a mouth that talks and eyes that blink */
const FACE = { mom: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63' }, robin: { e: [[5, 5], [10, 5]], m: [6, 9, 8], s: '#ecbd98' }, shad: { e: [], m: [5, 8, 7], s: '#d9a27a' }, annie: { e: [[4, 4], [8, 4]], m: [5, 8, 6], s: '#b97f57' }, chenoa: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63', legs: 4 }, kinan: { e: [[6, 4], [9, 4]], m: [7, 8, 7], s: '#d9a27a' } };
const NAMES = { mom: 'MOM', robin: 'DAD', shad: 'SHAD', annie: 'ANNIE', chenoa: 'CHENOA', kinan: 'KINAN' };
function puppet(S, name, x, z, px = 0.08, hat = true) {
  const sp = SPR[name], F = FACE[name], nl = F.legs || 3, all = sp.rows, rear = backRows(name), up = all.slice(0, -nl), low = all.slice(-nl), g = new T.Group(), part = (id, rows, h, back) => { if (!SPR[id]) SPR[id] = { rows, map: sp.map, back }; const m = figure(id, 1, h); m.userData = {}; return m; };
  const body = part(name + '_b', up, hat, rear.slice(0, -nl)); body.position.y = nl; const b = new T.Group(); b.add(body); g.add(b);
  const legs = [0, 1].map((k) => { const m = part(name + '_l' + k, low.map((r) => [...r].map((c, i) => ((i < 8) === (k === 0) ? c : '.')).join('')), false, rear.slice(-nl).map((r) => [...r].map((c, i) => ((i < 8) === (k === 0) ? c : '.')).join(''))), h = new T.Group(); m.position.y = -nl; h.position.y = nl; h.add(m); g.add(h); return h; });
  const y0 = (r) => nl + up.length - 1 - r, bx = (w, h, c) => new T.Mesh(new T.BoxGeometry(w, h, 0.3), new T.MeshLambertMaterial({ color: c })), lids = F.e.map(([ex, ey]) => { const m = bx(1.02, 1.02, F.s); m.position.set(ex - 7.5, y0(ey) + 0.5, 2); m.visible = false; b.add(m); return m; });
  const mo = bx(F.m[1] - F.m[0] + 1, 1, '#4a1020'); mo.position.set((F.m[0] + F.m[1]) / 2 - 7.5, y0(F.m[2]) + 0.2, 2); mo.visible = false; b.add(mo);
  g.scale.setScalar(px); g.position.set(x, 0, z); S.scene.add(g); const u = g.userData = { px, y: 0, name, walk: 0, talk: 0, legs, body: b, head: y0(F.m[2]) * px }; let bl = rnd(1, 4), ph = rnd(9);
  (S.folk = S.folk || {})[NAMES[name]] = g;
  S.tick((dt, t) => {
    bl -= dt; if (bl < 0) bl = rnd(1.6, 5); lids.forEach((l) => { l.visible = bl < 0.12; });
    const tk = u.talk > t; mo.visible = tk && Math.sin(t * 24 + ph) > -0.2; if (tk) mo.scale.y = 0.7 + 0.8 * Math.abs(Math.sin(t * 17)); b.rotation.z = tk ? Math.sin(t * 12) * 0.035 : 0;
    u.w = lerp(u.w || 0, u.walk, 1 - Math.exp(-12 * dt)); const s = Math.sin(t * (u.gait || 16)); legs[0].rotation.x = s * 0.75 * u.w; legs[1].rotation.x = -s * 0.75 * u.w; b.position.y = Math.abs(s) * 0.9 * u.w; b.scale.y = 1 + Math.sin(t * 2.2 + ph) * 0.012 + (tk ? Math.sin(t * 20) * 0.02 : 0);
  });
  return g;
}
