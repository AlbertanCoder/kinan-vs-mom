/* THE COVER PICTURES OF THE FRONT PAGE: one little stage for every game, built with the kit of the ending film (film/ending.js: its people, pets, house, party and
   light). render.cjs opens this in a browser and takes the pictures; nothing in here is part of the game itself. */
window.KEYART = (K) => {
  const { T, Bat, V3, lamb, flat, mixc, SETS, DARK, HOME1, NIGHT, BEDTIME, PARTY, partyHat, nightcap, pyjamas, balloon, sky, boxG } = K, TAU = Math.PI * 2;
  const seed = (n) => () => { n = (n * 16807) % 2147483647; return (n - 1) / 2147483646; };
  const mesh = (S, B, m = 'vc', cast = true) => B.mesh(S.M[m], cast, m === 'vc');
  /* things to hold: they hang on an arm, at the hand */
  const hold = (S, name, side, B, turn = 0, at = [0, -6.2, 1.2]) => { const a = S.cast[name].userData.arms[side], m = mesh(S, B); m.position.set(...at); m.rotation.z = turn; a.add(m); S.ui.off.push(() => a.remove(m)); return m; };
  const broom = () => { const B = new Bat(); B.box(1.1, 17, 1.1, 0, -5, 0, '#c98f4a', 1).box(1.5, 1, 1.5, 0, 12, 0, '#8a3a30', 1); for (let i = 0; i < 6; i++) B.box(1.15, 5 + (i % 2) * 0.8, 2.4, -2.9 + i * 1.16, 13, 0, i % 2 ? '#f0c04a' : '#d8a02c', 1); B.box(7, 0.9, 2.7, 0, 14.4, 0, '#c2414f', 1); return B; };
  const santa = (S, k = 1) => { const B = new Bat(); B.drum(5.9, 1.9, 0, -0.4, 0, '#ffffff', 10, 5.9, 1); for (let j = 0; j < 6; j++) B.drum(5.2 - j * 0.85, 1.1, j * 0.42, 1.4 + j, 0, j % 2 ? '#d8283c' : '#e8364b', 10, 4.6 - j * 0.85, 1); B.box(2.4, 2.4, 2.4, 3.4, 6.4, 0, '#ffffff', 1); const m = mesh(S, B); m.scale.setScalar(k); m.position.y = -0.8; return m; };
  const skyOf = (S, G, stops, y = 26, z = -60, w = 260) => { const m = sky(stops, w, 90); m.position.set(0, y, z); m.renderOrder = -9; G.add(m); return m; };
  const snowman = (B, x, z, s = 1) => { B.drum(0.62 * s, 0.9 * s, x, 0, z, '#f4f8ff', 10, 0.55 * s, 0.85).drum(0.46 * s, 0.7 * s, x, 0.85 * s, z, '#ffffff', 10, 0.4 * s, 0.9).drum(0.32 * s, 0.52 * s, x, 1.5 * s, z, '#ffffff', 10, 0.3 * s, 0.92).box(0.1 * s, 0.1 * s, 0.3 * s, x, 1.7 * s, z + 0.36 * s, '#ff8a3d', 1); for (const q of [-1, 1]) B.box(0.08 * s, 0.08 * s, 0.06, x + q * 0.13 * s, 1.85 * s, z + 0.3 * s, '#1b1220', 1); B.drum(0.4 * s, 0.07 * s, x, 2.0 * s, z, '#2b2f45', 10).drum(0.25 * s, 0.36 * s, x, 2.05 * s, z, '#2b2f45', 10); };
  const gift = (B, x, y, z, w, h, c, d) => { B.box(w, h, w, x, y, z, c, 0.86).box(w * 0.18, h + 0.02, w + 0.03, x, y, z, d, 1).box(w + 0.03, h + 0.02, w * 0.18, x, y, z, d, 1).box(w * 0.42, w * 0.16, w * 0.16, x - w * 0.16, y + h, z, d, 1).box(w * 0.42, w * 0.16, w * 0.16, x + w * 0.16, y + h, z, d, 1); };
  /* a toy brick, n studs wide and d deep */
  const brick = (B, x, y, z, n, d, c, u = 0.5) => { B.box(n * u - 0.02, u * 0.96, d * u - 0.02, x, y, z, c, 0.86); for (let i = 0; i < n; i++) for (let j = 0; j < d; j++) B.drum(u * 0.3, u * 0.2, x + (i - (n - 1) / 2) * u, y + u * 0.96, z + (j - (d - 1) / 2) * u, mixc(c, '#ffffff', 0.12), 10, u * 0.3, 0.95); };
  const wheel = (B, x, y, z, r, w = 0.3) => { for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; B.box(w, r * 0.68, r * 0.68, x, y + Math.sin(a) * r * 0.66 - r * 0.34, z + Math.cos(a) * r * 0.66, '#241c2c', 1); } B.box(w + 0.05, r * 0.8, r * 0.8, x, y - r * 0.4, z, '#c8ccd8', 1).box(w + 0.09, r * 0.3, r * 0.3, x, y - r * 0.15, z, '#f6c445', 1); };
  const star = (S, x, y, z, s, c = '#ffd95a') => { const B = new Bat(); B.vox(['.....y.....', '.....y.....', '....yyy....', '....yyy....', 'yyyyyyyyyyy', '.yyyyyyyyy.', '..yyyyyyy..', '..yyyyyyy..', '.yyyy.yyyy.', '.yyy...yyy.', '.y.......y.'], { y: c }, s, 2, 0, 0, 0); const m = mesh(S, B, 'lit', false); m.position.set(x, y, z); m.rotation.z = 0.2; return m; };
  const put = (S, G) => { S.scene.add(G); S.ui.off.push(() => S.scene.remove(G)); return G; };
  const glitchy = (S, x, y, z, size, o = {}) => { const g = S.cast.glitchy; g.visible = true; g.position.set(x, y, z); Object.assign(g.userData, { size, flap: 0.3, wild: 0.1, halo: 0.4, eye: [-0.6, -0.1] }, o); return g; };

  /* where each picture is taken from: [x in the middle, how wide, how far down the ground lies (0..1), yaw, pitch, z]. wide: a phone on its side, desk: tablet and computer, tall: held upright. The people stand on the
     right with room for the name on the left, the ground runs on under the cards. face: the game's card */
  const CAM = {
    mom: { wide: [0.75, 8.8, 0.7, 0.06, 0.07, 2.4], desk: [1.0, 7.9, 0.69, 0.06, 0.07, 2.4], tall: [2.55, 4.5, 0.535, 0, 0.08, 2.6], face: { x: 2.7, y: 1.28, z: 2.8, w: 3.1, h: 2.3, pitch: 0.03 } },
    xmas: { wide: [1.0, 9.2, 0.69, 0.05, 0.07, 0.8], desk: [1.45, 8.2, 0.68, 0.05, 0.07, 0.8], tall: [2.95, 4.9, 0.535, 0, 0.07, 0.8], face: { x: 2.75, y: 1.3, z: 1.6, w: 3.2, h: 2.4, pitch: 0.02 } },
    kart: { wide: [-0.4, 10.2, 0.62, -0.1, 0.12, 1], desk: [-0.1, 9.2, 0.6, -0.1, 0.12, 1], tall: [2.0, 5.3, 0.535, -0.06, 0.12, 1.2], face: { x: 1.75, y: 1.0, z: 2.2, w: 3.9, h: 2.9, yaw: 0.02, pitch: 0.08 } },
    brawl: { wide: [1.0, 9.6, 0.71, 0.02, 0.06, 0.4], desk: [1.35, 8.6, 0.69, 0.02, 0.06, 0.4], tall: [2.85, 5.7, 0.535, 0, 0.06, 0.4], face: { x: 3.0, y: 1.72, z: 0.9, w: 3.5, h: 2.62, pitch: 0.03 } },
    build: { wide: [0.7, 9.0, 0.68, 0.06, 0.12, 0.6], desk: [1.0, 8.2, 0.67, 0.06, 0.12, 0.6], tall: [2.75, 5.0, 0.535, 0, 0.12, 0.6], face: { x: 2.6, y: 1.35, z: 1.2, w: 3.7, h: 2.75, pitch: 0.05 } },
    classic: { wide: [0.9, 9.4, 0.69, 0.05, 0.07, 0.8], desk: [1.15, 8.3, 0.68, 0.05, 0.07, 0.8], tall: [2.85, 5.3, 0.535, 0, 0.08, 0.8], face: { x: 2.3, y: 1.45, z: 1.0, w: 3.7, h: 2.75, pitch: 0.04 } },
    nye: { wide: [-0.05, 9.0, 0.7, 0.05, 0.07, 0.9], desk: [0.35, 7.9, 0.69, 0.05, 0.07, 0.9], tall: [1.3, 5.2, 0.535, 0, 0.08, 1], face: { x: 2.6, y: 0.95, z: 2.4, w: 2.9, h: 2.15, pitch: 0.03 } },
    shopin: { wide: [1.45, 12.2, 0.82, 0.05, 0.07, 0.4], tall: [3.75, 5.6, 0.84, 0.03, 0.08, 0.4] },
    petsin: { wide: [1.45, 12.2, 0.82, 0.05, 0.07, 1.2], tall: [3.75, 5.6, 0.84, 0.03, 0.08, 1.2] },
    setin: { wide: [1.45, 12.2, 0.82, 0.05, 0.07, 0.4], tall: [3.75, 5.6, 0.84, 0.03, 0.08, 0.4] },
    shut: { wide: [0.9, 9.0, 0.7, 0.04, 0.06, 0.4], desk: [1.3, 7.9, 0.69, 0.04, 0.06, 0.4], tall: [2.9, 5.2, 0.535, 0, 0.06, 0.4], face: { x: 3.0, y: 1.5, z: 0, w: 4.0, h: 3.0, pitch: 0.02 } }
  }, ASPECT = { wide: 2.16, desk: 1.6, tall: 0.62 };
  return {
    cam: (n, shape) => { const c = CAM[{ shop: 'classic', room: 'nye', pets: 'mom' }[n] || n][shape], o = { sub: 0, yaw: 0, z: 0, roll: 0 }; if (!Array.isArray(c)) return Object.assign(o, c); const [x, w, low, yaw, pitch, z] = c, h = w / ASPECT[shape]; return Object.assign(o, { x, w, h, y: h * (low - 0.5) + 0.06, yaw, pitch, z }); },
    /* KINAN VS. MOM: out of the door, over the leaves, and she is right behind him */
    mom(S, up) {
      const Y = S.sets.yard.userData, F = S.sets.far.userData; S.show('far', 'yard'); S.on(F.draw); S.on(Y.draw); F.windows = 1; F.gold = 0; S.look(Object.assign({}, DARK, HOME1, { hi: 1.3, ki: 1.35, si: 2.7 }));
      S.lampA.color.set('#ffb860'); S.lampA.position.set(-2.4, 2, -2.4); S.lampA.intensity = 9; S.lampB.color.set('#ffd0a0'); S.lampB.position.set(2.6, 2.4, 5.2); S.lampB.intensity = 7;
      S.who('kinan', 1.75, 3.3, { up: 0.5, turn: 0.28, joy: true, armL: [2.35, 0.2], armR: [2.5, 0.2], kick: 0.42, roll: -0.1 });
      S.who('mom', 3.5, 2.0, { turn: -0.42, gasp: true, armL: [0.7, 0.9], armR: [2.55, 0.3], lean: 0.08, walk: 1, gait: 9 }); hold(S, 'mom', 1, broom(), Math.PI + 0.55);
      if (up === 'tall') { glitchy(S, 2.72, 1.85, 0.4, 0.5, { eye: [-0.2, -0.8], halo: 0.35 }); } else { S.who('chikastino', 4.45, 3.1, { turn: -0.35 }); glitchy(S, 0.62, 2.35, 0.6, 0.6, { eye: [0.9, -0.5], halo: 0.35 }); }
      Y.burst(0.9, 2.2, 1.1, 1.4); for (const m of Y.bal) m.visible = false; S.ui.off.push(() => Y.bal.forEach((m) => { m.visible = true; }));
      return 0.75;
    },
    /* THE CHRISTMAS SPECIAL: the tree, the snow, and nobody may open anything yet */
    xmas(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), W = new Bat(), r = seed(7); skyOf(S, G, [[0, '#0b1240'], [0.45, '#1c2f7c'], [0.75, '#3f5fb0'], [0.95, '#8fa8e8'], [1, '#a8bcf0']]);
      for (let i = -18; i < 18; i++) for (let j = -14; j < 17; j++) { const h = 0.02 + Math.max(0, -j - 7) * 0.12 + r() * 0.05; B.box(1.02, h + 0.4, 1.02, i, -0.4, j, ['#e8f0ff', '#dde8fb', '#f2f7ff'][(i * 7 + j * 5 + 700) % 3], 1, 'bd'); }
      const pine = (x, z, s, lit) => { B.box(0.5 * s, 0.9 * s, 0.5 * s, x, 0, z, '#6a4a34', 0.8); for (let k = 0; k < 9; k++) { const w = (1.75 - k * 0.185) * s; B.drum(w, 0.42 * s, x, (0.7 + k * 0.42) * s, z, k % 2 ? '#2f8a5a' : '#257a4c', 14, w * 0.78, 0.8); if (!lit) B.drum(w * 0.8, 0.1 * s, x, (1.08 + k * 0.42) * s, z, '#ffffff', 14, w * 0.7, 1); } };
      pine(3.0, -1.9, 1.16, true); for (const [x, z, s] of [[-9, -8, 1], [-6.6, -9.4, 1.3], [7.6, -8, 1.2], [10, -9.5, 1.5], [-12, -9, 1.4], [5.2, -10, 1.1]]) pine(x, z, s);
      /* the lights go round the tree */
      for (let i = 0; i < 74; i++) { const k = i / 74, a = k * 7.2 * TAU, w = (1.72 - k * 1.62) * 1.16, y = (0.86 + k * 3.72) * 1.16, c = ['#ffd95a', '#ff5a6e', '#7be3ff', '#8dff9a', '#ff9ae0'][i % 5]; const x = 3.0 + Math.sin(a) * w, z = -1.9 + Math.cos(a) * w; W.box(0.15, 0.15, 0.15, x, y, z, c, 1); if (i % 4 === 0 && Math.cos(a) > 0) S.glow(c, 0.9, x, y, z + 0.1, 0.55, G); }
      G.add(star(S, 3.0, 5.15, -1.9, 0.085)); S.glow('#ffe9a0', 4.2, 3.0, 5.6, -1.7, 0.75, G);
      /* the house in the snow, everybody's lights on */
      { const x = -5.2, z = -8.2; for (let k = 0; k < 9; k++) B.box(7, 0.34, 4, x, k * 0.34, z, k % 2 ? '#a8654a' : '#98583f', 0.95, 'bd'); for (let k = 0; k < 7; k++) B.box(7.9 - k * 0.62, 0.34, 4.8 - k * 0.6, x, 3.06 + k * 0.33, z, k ? '#f4f8ff' : '#ffffff', 1, 'b'); B.box(0.8, 1.9, 0.8, x + 2, 4.2, z, '#98583f', 1).box(1, 0.26, 1, x + 2, 6.1, z, '#ffffff', 1); for (const u of [-2.3, 0.1]) { B.box(1.5, 1.4, 0.1, x + u, 1.0, z + 2.02, '#ffffff', 1); W.box(1.2, 1.1, 0.12, x + u, 1.15, z + 2.04, '#ffd982', 1); B.box(0.09, 1.1, 0.16, x + u, 1.15, z + 2.06, '#ffffff', 1).box(1.2, 0.09, 0.16, x + u, 1.65, z + 2.06, '#ffffff', 1); S.glow('#ffc870', 3.4, x + u, 1.7, z + 2.4, 0.5, G); } W.box(1.0, 1.9, 0.1, x + 2.2, 0.1, z + 2.04, '#c2414f', 1); for (let i = 0; i < 17; i++) W.box(0.14, 0.16, 0.14, x - 3.8 + i * 0.47, 2.92 - Math.abs(Math.sin(i * 0.9)) * 0.16, z + 2.5, ['#ffd95a', '#ff5a6e', '#7be3ff', '#8dff9a'][i % 4], 1); }
      snowman(B, -1.7, -3.2, 1.1); gift(B, 4.35, 0, 0.6, 0.95, 0.8, '#e8364b', '#ffe9a8'); gift(B, 5.15, 0, -0.2, 0.75, 1.05, '#3f8ae0', '#ffffff'); gift(B, 1.35, 0, -0.35, 0.8, 0.62, '#8a5ad8', '#ffd95a'); gift(B, 4.4, 0.82, 0.55, 0.6, 0.45, '#3fae6a', '#ffffff');
      G.add(mesh(S, B), mesh(S, W, 'lit', false));
      S.look(Object.assign({}, DARK, NIGHT, { hs: '#9ab4ff', hg: '#5a6ab0', hi: 1.35, kc: '#ffe2b8', ki: 1.0, rc: '#8fb0ff', ri: 1.4, sc: '#cfdcff', si: 1.6, sp: [-7, 12, 7], bg: '#5a78c8', fog: [34, 90] })); S.lampA.color.set('#ffc870'); S.lampA.position.set(3.0, 1.8, 1.4); S.lampA.intensity = 14; S.lampB.color.set('#ff9ab0'); S.lampB.position.set(4.8, 2.4, 2.2); S.lampB.intensity = 5;
      S.who('kinan', 2.0, 2.0, { turn: 0.16, joy: true, armL: [2.4, 0.2], armR: [2.4, 0.2], up: 0.24, kick: 0.25 }); S.cast.kinan.userData.hat.add(santa(S)); S.who('mom', 3.95, 1.5, { turn: -0.3, gasp: true, armL: [0.5, 1.5], armR: [2.3, 0.2] }); S.cast.mom.userData.hat.add(santa(S)); if (up !== 'tall') S.who('ginger', 3.0, 2.5, { turn: -0.2 });
      S.on(() => { if (S.t < 6) S.toss(S.light, V3((Math.random() - 0.4) * 17, 3 + Math.random() * 5, -4 + Math.random() * 8), ['#ffffff'], 2, { pow: 0.12, g: 0.06, size: 0.42, life: 9, drag: 1 }); });
      return 5;
    },
    /* FAMILY KART: his red one in front, and Mom in the washing machine */
    kart(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), r = seed(11); skyOf(S, G, [[0, '#2f7be0'], [0.45, '#5fb0f4'], [0.78, '#bfe8ff'], [1, '#e8f8ff']]);
      for (let i = -26; i < 26; i++) for (let j = -46; j < 17; j++) { if (Math.abs(i * 1.0 - 0) < 5 && j > -46) continue; B.box(1.02, 0.4, 1.02, i, -0.42, j, ['#5fbe4a', '#57b244', '#69c853'][(i * 5 + j * 3 + 900) % 3], 1, 'bd'); }
      for (let j = -46; j < 17; j++) { for (let i = -4; i <= 4; i++) B.box(1.02, 0.4, 1.02, i, -0.42, j, ['#5a5f74', '#565b70', '#5f647a'][(i * 7 + j * 5 + 900) % 3], 1, 'bd'); for (const s of [-1, 1]) B.box(0.62, 0.2, 1.0, s * 4.75, -0.06, j, j & 1 ? '#e8364b' : '#ffffff', 1); if (((j % 4) + 4) % 4 < 2) B.box(0.22, 0.03, 1.02, 0, 0, j, '#fff4d8', 1); }
      for (let i = 0; i < 26; i++) { const x = (r() < 0.5 ? -1 : 1) * (7 + r() * 15), z = -6 - r() * 34, s = 0.8 + r() * 0.7; B.box(0.5 * s, 1.4 * s, 0.5 * s, x, 0, z, '#8a5a34', 0.8); for (const [a, y, b, w] of [[0, 1.2, 0, 2.2], [0.5, 1.9, 0.2, 1.6], [-0.5, 2.1, -0.2, 1.5], [0, 2.7, 0, 1.2]]) B.box(w * s, 0.95 * s, w * s, x + a * s, y * s, z + b * s, ['#3f9a44', '#4aaa4c', '#55b856'][(i + (y * 10 | 0)) % 3], 0.9); }
      for (let i = 0; i < 9; i++) { const x = -34 + i * 8.6; for (let k = 0; k < 5; k++) B.box(9 - k * 1.7, 1.2, 3, x, k * 1.2, -44, ['#6fb0a8', '#7cbcb0'][k & 1], 1, 'b'); }
      /* clouds, and the banner over the road */
      const C = new Bat(); for (const [x, y, s] of [[-15, 11, 1.2], [3, 14, 1.4], [18, 11.5, 1.1], [-27, 14, 1.3]]) for (const [a, b, w, h] of [[0, 0, 7, 1.1], [-0.8, 1.1, 4.6, 1.1], [1.6, 1.1, 1.8, 0.8], [0, 2.2, 2.2, 0.9]]) C.box(w * s, h * s, 1, x + a * s, y + b * s, -48, b ? '#ffffff' : '#e4f4ff', 1); G.add(mesh(S, C, 'out', false));
      for (const s of [-1, 1]) B.box(0.4, 5.6, 0.4, s * 5.5, 0, -13, '#e8364b', 1); for (let i = 0; i < 24; i++) for (let j = 0; j < 3; j++) B.box(0.47, 0.47, 0.2, -5.4 + i * 0.47, 4.2 + j * 0.47, -13, (i + j) & 1 ? '#1b1220' : '#ffffff', 1);
      G.add(mesh(S, B));
      const ride = (x, z, turn, f) => { const g = new T.Group(), A = new Bat(); f(A); g.add(mesh(S, A)); g.position.set(x, 0, z); g.rotation.y = turn; G.add(g); return g; };
      const seat = (g, name, x, y, z, o = {}) => { const m = S.who(name, 0, 0, Object.assign({ sit: 1, up: y }, o)); const q = V3(x, 0, z).applyAxisAngle(V3(0, 1, 0), g.rotation.y); m.position.x = g.position.x + q.x; m.position.z = g.position.z + q.z; Object.assign(m.userData, { turn: g.rotation.y + (o.look1 || 0), ry: g.rotation.y + (o.look1 || 0) }); };
      const k1 = ride(1.45, 2.2, 0.36, (A) => { A.box(1.5, 0.3, 2.7, 0, 0.26, 0.1, '#d8283c', 0.8).box(1.0, 0.34, 0.9, 0, 0.5, 1.25, '#e8364b', 0.95).box(0.34, 0.03, 0.92, 0, 0.84, 1.25, '#ffd95a', 1).box(1.9, 0.16, 0.36, 0, 0.26, 1.74, '#ffd95a', 1).box(1.2, 0.8, 0.24, 0, 0.5, -0.75, '#2b2f45', 0.9).box(1.5, 0.12, 0.44, 0, 1.12, -1.15, '#e8364b', 1).box(0.12, 0.6, 0.12, -0.5, 0.52, -1.15, '#ffffff', 1).box(0.12, 0.6, 0.12, 0.5, 0.52, -1.15, '#ffffff', 1).box(0.66, 0.12, 0.12, 0, 1.0, 0.62, '#1b1220', 1).box(0.5, 0.42, 0.04, 0, 0.42, 1.73, '#ffffff', 1).box(0.12, 0.32, 0.05, -0.1, 0.47, 1.74, '#1b1220', 1).box(0.12, 0.32, 0.05, 0.1, 0.47, 1.74, '#1b1220', 1); for (const s of [-1, 1]) { wheel(A, s * 0.94, 0.38, 1.1, 0.38, 0.34); wheel(A, s * 0.98, 0.44, -0.85, 0.44, 0.42); } });
      seat(k1, 'kinan', 0, 0.52, -0.2, { joy: true, armL: [0.3, 1.35], armR: [2.45, 0.3], look1: -0.08 });
      const k2 = ride(3.65, -1.7, 0.12, (A) => { A.box(1.9, 0.3, 2.5, 0, 0.28, 0, '#c8d0e0', 0.8).box(1.8, 2.5, 1.0, 0, 0.58, -0.72, '#f4f8ff', 0.86).box(1.82, 0.42, 1.02, 0, 2.64, -0.72, '#d4deee', 1).box(0.24, 0.24, 0.06, -0.6, 2.72, -0.2, '#e8364b', 1).box(0.24, 0.24, 0.06, -0.25, 2.72, -0.2, '#3f8ae0', 1).box(0.6, 0.2, 0.06, 0.42, 2.74, -0.2, '#1b1220', 1).box(1.8, 0.62, 0.3, 0, 0.4, 1.24, '#f4f8ff', 0.9).box(0.62, 0.12, 0.12, 0, 1.14, 0.8, '#1b1220', 1); for (const s of [-1, 1]) { A.box(0.3, 0.24, 0.06, s * 0.6, 0.66, 1.4, '#ffe9a0', 1); wheel(A, s * 1.06, 0.4, 0.86, 0.4, 0.34); wheel(A, s * 1.06, 0.4, -0.86, 0.4, 0.34); } });
      seat(k2, 'mom', 0, 0.62, 0.22, { gasp: true, armL: [0.3, 1.3], armR: [0.3, 1.3], look1: -0.25 });
      ride(-1.7, -7.4, 0.2, (A) => { A.box(2.2, 0.4, 5, 0, 0.5, 0, '#5a6072', 0.8).box(2.1, 1.5, 1.5, 0, 0.8, 1.7, '#8a93a3', 0.9).box(1.8, 0.7, 0.06, 0, 1.5, 2.47, '#bfe8ff', 1).box(2.14, 0.14, 1.54, 0, 2.3, 1.7, '#a3acbc', 1).box(2.2, 0.34, 0.2, 0, 0.5, 2.5, '#d8dce8', 1); for (let i = 0; i < 9; i++) { const v = (i - 4) / 4.4, w = Math.sqrt(1 - v * v); A.box(2.1 * w, 0.24, 3.0, 0, 1.0 + i * 0.22, -0.7, i % 3 ? '#f6c445' : '#e8b03a', 1); } for (const s of [-1, 1]) for (const z of [1.7, -0.6, -1.7]) wheel(A, s * 1.08, 0.5, z, 0.5, 0.36); for (const s of [-1, 1]) A.box(0.34, 0.26, 0.06, s * 0.75, 0.94, 2.48, '#ffe9a0', 1); });
      ride(2.1, -11.5, -0.02, (A) => { A.box(2.3, 2.5, 5.4, 0, 0.5, 0, '#f4f8ff', 0.9).box(2.34, 0.5, 5.44, 0, 0.9, 0, '#3f7ad0', 1).box(2.0, 1.0, 0.06, 0, 1.7, 2.72, '#9fd4f0', 1).box(1.6, 0.3, 0.06, 0, 2.72, 2.73, '#1b1220', 1); for (const s of [-1, 1]) for (const z of [1.7, -1.7]) wheel(A, s * 1.1, 0.5, z, 0.5, 0.3); });
      const bal = (x, y, z, c) => { const m = mesh(S, balloon(c, 0.1, 1.2)); m.position.set(x, y, z); m.rotation.z = 0.35; G.add(m); }; bal(0.35, 1.9, 0.9, '#ff8ad0');
      S.look(Object.assign({}, DARK, { hs: '#b8dcff', hg: '#5a9058', hi: 1.35, kc: '#fff0d8', ki: 1.05, rc: '#bfe0ff', ri: 0.9, sc: '#fff4d8', si: 2.6, sp: [-8, 13, 9], st: [0, 0, -2], ss: 15, bg: '#cfeeff', fog: [30, 85] })); 
      S.on(() => { if (S.t < 1.4) { S.toss(S.paper, V3(1.0, 0.2, 0.4), ['#d8d0c0', '#ffffff', '#c8c0b0'], 1, { pow: 0.7, g: 0.2, size: 1.7, life: 1.2, v: V3(-0.6, 0.6, -2.4) }); S.toss(S.paper, V3(3.6, 0.2, -3.4), ['#ffffff', '#cfe8ff'], 1, { pow: 0.7, g: -0.1, size: 2.2, life: 1.3, v: V3(0, 1.2, -2) }); } });
      return 1.4;
    },
    /* FAMILY BRAWL: everybody at once, on the kitchen's brick stage in the sky */
    brawl(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), r = seed(5); skyOf(S, G, [[0, '#7a1f5a'], [0.4, '#d8405a'], [0.72, '#ff8a4a'], [1, '#ffd070']]);
      const rays = new T.Group(); for (let i = 0; i < 18; i++) { const s = new T.Shape(), a = i / 18 * TAU, b = a + TAU / 36; s.moveTo(0, 0); s.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); s.lineTo(Math.cos(b) * 60, Math.sin(b) * 60); rays.add(new T.Mesh(new T.ShapeGeometry(s), flat('#ffe08a', { transparent: true, opacity: 0.34, fog: false, depthWrite: false }))); } rays.position.set(2.8, 2.4, -42); G.add(rays); S.glow('#fff0b8', 26, 2.8, 2.6, -40, 0.75, G);
      const cols = ['#e8364b', '#3f7ad0', '#f6c445', '#3fae5a', '#ff8a3d', '#8a5ad8']; for (let i = -7; i < 8; i++) for (let j = 0; j < 3; j++) brick(B, i * 1.0 + (j & 1) * 0.5 + 1.6, -0.6, -1.6 + j * 1.0 + 0.5, 2, 2, cols[(i * 5 + j * 2 + 60) % 6]);
      for (let i = -6; i < 7; i++) brick(B, i * 1.0 + 1.6, -1.1, -0.1, 2, 4, cols[(i * 3 + 61) % 6]); for (let i = -4; i < 5; i++) brick(B, i * 1.0 + 1.6, -1.6, -0.1, 2, 3, cols[(i * 7 + 62) % 6]);
      for (const [x, y, z, n] of [[-5.6, 2.5, -7, 6], [8.4, 3.4, -8, 6], [5.6, 5.6, -12, 5]]) for (let i = 0; i < n; i++) brick(B, x + i - n / 2, y, z, 2, 2, cols[(i + n) % 6]);
      G.add(mesh(S, B)); S.floor = -0.1;
      S.look(Object.assign({}, DARK, { hs: '#ffd8b0', hg: '#b04a6a', hi: 1.4, kc: '#fff0d8', ki: 1.35, rc: '#ffb040', ri: 1.9, rp: [5, 6, -8], sc: '#fff0d0', si: 2.3, sp: [-7, 12, 8], st: [1, 0, 0], ss: 9, bg: '#ff8a5a', fog: [40, 160] }));
      S.who('kinan', up === 'tall' ? 2.95 : 2.75, 1.2, { up: up === 'tall' ? 0.96 : 1.05, turn: 0.4, joy: true, armL: [1.9, 0.2], armR: [2.6, 0.2], kick: 0.6, roll: -0.24 });
      S.who('mom', 4.25, 0.7, { turn: -0.45, gasp: true, armL: [0.9, 0.9], armR: [2.55, 0.3], lean: 0.06 }); hold(S, 'mom', 1, broom(), Math.PI + 0.55);
      S.who('dad', 5.15, -1.0, { turn: -0.35, joy: true, armL: [2.4, 0.2], armR: [2.4, 0.2], up: 0.5, kick: 0.3 }); const tl = up === 'tall'; S.who('shad', tl ? 1.7 : 1.35, 0.6, { turn: 0.4, armL: [0.6, 1.0], armR: [2.4, 0.3], up: 0.08 }); S.who('chenoa', tl ? 0.45 : 1.55, tl ? -1.6 : -1.35, { turn: 0.15, up: tl ? 0.72 : 1.5, joy: true, armL: [2.5, 0.2], armR: [2.5, 0.2], kick: 0.35 });
      for (const [x, y, z, s, c] of [[3.62, 1.2, 1.45, 0.034, '#ffffff'], [3.62, 1.08, 1.35, 0.055, '#ffd95a'], [3.7, 2.75, 0.2, 0.04, '#ffffff'], [0.5, 2.5, 0.4, 0.035, '#ffffff']]) G.add(star(S, x, y, z, s, c));
      return 0.6;
    },
    /* WORLD BUILDER: a green island of toy bricks, half a castle, and one more brick on the hook */
    build(S, up) {
      const G = put(S, new T.Group()), B = new Bat(); skyOf(S, G, [[0, '#2a8fd0'], [0.5, '#63c4ec'], [0.85, '#c8f4f0'], [1, '#e8fff4']]);
      for (let i = -9; i < 11; i++) for (let j = -5; j < 4; j++) { const d = Math.hypot((i - 1.5) / 9, (j + 0.5) / 4.4); if (d > 1.06) continue; brick(B, i, -0.5, j, 2, 2, (i + j) & 1 ? '#4ab552' : '#55c25c'); if (d < 0.95) B.box(1, 0.6, 1, i, -1.1, j, '#a8683c', 1); if (d < 0.75) B.box(1, 0.7, 1, i, -1.8, j, '#8a5230', 1); }
      const R = '#e8364b', Y = '#f6c445', U = '#3f7ad0', W0 = '#f4f1e8'; const wall = (x, z, n, h, a, b) => { for (let k = 0; k < h; k++) for (let i = 0; i < n; i++) brick(B, x + i * 1.0 + (k & 1 ? 0.5 : 0), k * 0.48, z, 2, 2, (i + k) & 1 ? a : b); };
      wall(2.9, -2.6, 4, 4, R, '#d42c42'); for (const x of [2.4, 7.4]) for (let k = 0; k < 8; k++) brick(B, x, k * 0.48, -2.6, 3, 3, k === 7 ? Y : k & 1 ? U : '#4a88de'); for (let i = 0; i < 4; i++) brick(B, 2.9 + i * 1.3, 4 * 0.48, -2.6, 1, 2, Y); B.box(1.0, 1.3, 0.2, 4.9, 0, -2.0, '#5a3420', 1);
      for (let k = 0; k < 4; k++) brick(B, -4.6 + k * 0.5, k * 0.48, -3.4, 4 - k, 2, ['#ff8a3d', Y, R, U][k]); brick(B, 0.3, 0, 0.2, 2, 2, Y); brick(B, 0.35, 0.48, 0.2, 2, 2, U); brick(B, 5.6, 0, 1.4, 3, 2, U); brick(B, 5.4, 0.48, 1.4, 2, 2, W0);
      for (const [x, z, s] of [[-6.4, -2, 1], [9.4, -1.6, 0.9]]) { B.box(0.4 * s, 1.1 * s, 0.4 * s, x, 0, z, '#8a5a34', 0.9); for (let k = 0; k < 3; k++) brick(B, x, (1.0 + k * 0.48) * s, z, 4 - k, 4 - k, k & 1 ? '#3f9a44' : '#2f8a3c'); }
      G.add(mesh(S, B)); const C = new Bat(); for (const [x, y, s] of [[-13, 7, 1.1], [2, 11.5, 1.2], [17, 8.5, 1.2]]) for (const [a, b, w, h] of [[0, 0, 7, 1.1], [-0.8, 1.1, 4.6, 1.1], [1.6, 1.1, 1.8, 0.8], [0, 2.2, 2.2, 0.9]]) C.box(w * s, h * s, 1, x + a * s, y + b * s, -34, b ? '#ffffff' : '#dff4ff', 1); G.add(mesh(S, C, 'out', false));
      const H = new Bat(); H.box(0.06, 5, 0.06, 0, 0.66, 0, '#5a5f74', 1).box(0.5, 0.16, 0.5, 0, 0.6, 0, '#5a5f74', 1); brick(H, 0, 0, 0, 4, 2, Y); const h = mesh(S, H); h.position.set(4.9, 2.9, -2.4); h.rotation.set(0.05, 0.3, 0.09); G.add(h);
      S.look(Object.assign({}, DARK, { hs: '#a8d4f4', hg: '#4a8848', hi: 1.15, kc: '#fff4dc', ki: 0.85, rc: '#bff0ff', ri: 1.0, sc: '#fff4d8', si: 2.5, sp: [-7, 13, 9], st: [2, 0, 0], ss: 12, bg: '#bfeef4', fog: [40, 140] }));
      S.who('kinan', 1.9, 1.5, { turn: 0.22, joy: true, armL: [2.6, 0.2], armR: [2.6, 0.2] }); { const q = new Bat(); brick(q, 0, 0, 0, 4, 2, R, 4.4); const m = mesh(S, q); m.position.set(0.2, 18.4, 0.6); S.cast.kinan.add(m); S.ui.off.push(() => S.cast.kinan.remove(m)); }
      { const q = new Bat(); q.drum(5.2, 1, 0, 0, 0, '#ffd23a', 12, 5.2, 1).drum(4.1, 3.2, 0, 1, 0, '#f6c445', 12, 3, 1).box(1.4, 3.8, 8, 0, 0.8, 0, '#ffe07a', 1); const m = mesh(S, q); m.scale.setScalar(0.8); m.position.y = -1; const g = glitchy(S, 3.75, 1.35, 1.0, 0.78, { eye: [-0.7, 0.2], halo: 0.12 }); g.userData.hat.add(m); }
      if (up !== 'tall') S.who('chikastino', 3.05, 2.1, { turn: -0.25 });
      return 0.4;
    },
    /* THE 2026 ORIGINAL: the very first birthday, eleven candles */
    classic(S, up) {
      const Q = S.sets.terrace.userData; S.show('terrace'); if (Q.reset) Q.reset(); S.on(Q.draw); S.look(Object.assign({}, DARK, NIGHT, { hi: 1.25, ki: 1.5 })); Q.table.visible = false; Q.things.visible = false; Q.present.visible = false; Q.cart.visible = true; Q.lid.visible = false; Q.cart.position.set(2.85, 0, 0.6); Q.cart.scale.setScalar(1.25); Q.roll = 0;
      S.lampA.color.set('#ffb860'); S.lampA.position.set(2.8, 2.9, 1.9); S.lampA.intensity = 15; S.lampB.color.set('#ff9ad0'); S.lampB.position.set(4.6, 1.8, 3); S.lampB.intensity = 5;
      S.who('kinan', 1.3, 1.6, { turn: 0.38, joy: true, armL: [2.4, 0.2], armR: [2.2, 0.3], up: 0.2, kick: 0.2 }); S.cast.kinan.userData.hat.add(partyHat(S, 0)); S.who('mom', 4.4, 1.3, { turn: -0.4, joy: true, armL: [0.8, 0.8], armR: [2.2, 0.2] }); S.cast.mom.userData.hat.add(partyHat(S, 1)); if (up !== 'tall') S.who('ginger', 2.75, 2.7, { turn: 0.1 }); S.cast.ginger.userData.hat.add(partyHat(S, 2, 0.75));
      for (let i = 0; i < 26; i++) S.toss(S.paper, V3((Math.random() - 0.3) * 9, 2 + Math.random() * 3.5, Math.random() * 3 - 1), PARTY, 1, { pow: 0.3, g: 0.12, size: 1.3, life: 6 });
      return 0.6;
    },
    /* a door that is still shut: nothing says what is behind it */
    shut(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), W = new Bat(); for (let i = -14; i < 18; i++) for (let j = -2; j < 16; j++) B.box(1.0, 0.2, 1.0, i, -0.2, j, ['#3a3068', '#352b60', '#403670'][(i * 7 + j * 5 + 700) % 3], 1, 'bd'); for (let k = 0; k < 18; k++) B.box(36, 0.5, 0.3, 2, k * 0.5, -2.4, k % 2 ? '#2c2458' : '#30285e', 1); B.box(36, 0.3, 0.12, 2, 0, -2.2, '#4a3e80', 1);
      W.box(3.0, 3.72, 0.1, 3.1, 0, -2.2, '#ffe9a0', 1); B.box(2.76, 3.6, 0.24, 3.1, 0.02, -2.1, '#7a52b4', 0.96); for (const [x, y] of [[-0.68, 0.35], [0.68, 0.35], [-0.68, 2.0], [0.68, 2.0]]) B.box(1.05, 1.3, 0.12, 3.1 + x, y, -1.95, '#6a45a2', 1).box(0.85, 1.1, 0.05, 3.1 + x, y + 0.1, -1.88, '#8a62c4', 1); for (const x of [-1.62, 1.62]) B.box(0.28, 4.0, 0.42, 3.1 + x, 0, -2.05, '#4c3488', 1); B.box(3.7, 0.34, 0.46, 3.1, 3.8, -2.05, '#583e98', 1);
      B.box(0.9, 0.78, 0.36, 3.1, 1.52, -1.72, '#ffc53d', 0.9).box(0.9, 0.12, 0.38, 3.1, 2.2, -1.72, '#ffe28a', 1).box(0.16, 0.34, 0.06, 3.1, 1.72, -1.5, '#1b1220', 1).box(0.26, 0.2, 0.06, 3.1, 1.96, -1.5, '#1b1220', 1); for (const x of [-0.28, 0.28]) B.box(0.14, 0.5, 0.2, 3.1 + x, 2.3, -1.72, '#dfe4f0', 1); B.box(0.7, 0.14, 0.2, 3.1, 2.76, -1.72, '#dfe4f0', 1);
      G.add(mesh(S, B), mesh(S, W, 'lit', false)); S.glow('#ffd982', 7, 3.1, 1.9, -1.7, 0.42, G); for (const [x, y] of [[1.2, 0.4], [5.0, 0.4]]) S.glow('#ffd982', 2.4, x, y, -1.4, 0.5, G);
      S.look(Object.assign({}, DARK, NIGHT, { hs: '#8a8aff', hg: '#4a3a80', hi: 1.2, kc: '#c8c0ff', ki: 0.75, sc: '#c8c8ff', si: 0.9, sp: [-5, 9, 8], bg: '#1a1440', fog: [30, 80] })); S.lampA.color.set('#ffd070'); S.lampA.position.set(3.1, 1.6, 0.4); S.lampA.intensity = 16; S.lampB.color.set('#ffd070'); S.lampB.position.set(3.1, 3.2, 1.5); S.lampB.intensity = 6;
      S.who('kinan', 1.35, 0.9, { turn: 0.5, wide: true, look: 0.4, armL: [0.3, 1.2], armR: [0.5, 0.3] }); S.who('ginger', 4.7, 0.9, { turn: -0.5 }); return 0.4;
    },
    /* THE PARTY SHOP: shelves full of hats, and one that is far too big for him */
    shopin(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), W = new Bat(), r = seed(9), PC = ['#ffd23a', '#ff5a8a', '#4ac8f0', '#7ee08a', '#ff8a3d', '#b07af0'];
      for (let i = -12; i < 18; i++) for (let j = -4; j < 12; j++) B.box(1, 0.2, 1, i, -0.2, j, (i + j) & 1 ? '#f0cfa0' : '#c8568e', 1, 'bd');
      for (let i = -24; i < 36; i++) B.box(0.52, 7.4, 0.3, i * 0.52, 1.1, -3.9, i & 1 ? '#b8407e' : '#c9528e', 1); B.box(34, 1.1, 0.42, 3, 0, -3.86, '#7a2c60', 0.9).box(34, 0.16, 0.56, 3, 1.04, -3.84, '#ffd08a', 1);
      const cone = (x, y, z, c, d, k = 1) => { for (let q = 0; q < 6; q++) B.drum(0.27 * k * (1 - q / 6.6), 0.13 * k, x, y + q * 0.13 * k, z, q & 1 ? c : d, 10, 0.27 * k * (1 - (q + 1) / 6.6), 1); B.box(0.15 * k, 0.15 * k, 0.15 * k, x, y + 0.78 * k, z, '#ffffff', 1); };
      const topHat = (x, y, z, c, d) => B.drum(0.4, 0.07, x, y, z, c, 12, 0.4, 1).drum(0.27, 0.5, x, y + 0.07, z, c, 12, 0.29, 0.95).drum(0.285, 0.12, x, y + 0.1, z, d, 12, 0.285, 1);
      const crown = (x, y, z) => { B.drum(0.31, 0.2, x, y, z, '#ffc53d', 10, 0.31, 1); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; B.box(0.12, 0.26, 0.12, x + Math.sin(a) * 0.26, y + 0.2, z + Math.cos(a) * 0.26, '#ffd95a', 1).box(0.09, 0.09, 0.09, x + Math.sin(a) * 0.26, y + 0.46, z + Math.cos(a) * 0.26, k & 1 ? '#ff5a6e' : '#4ac8f0', 1); } };
      const toque = (x, y, z, c, d) => B.drum(0.31, 0.16, x, y, z, d, 10, 0.31, 1).drum(0.28, 0.22, x, y + 0.16, z, c, 10, 0.24, 1).drum(0.24, 0.14, x, y + 0.38, z, c, 10, 0.12, 1).box(0.2, 0.2, 0.2, x, y + 0.5, z, '#ffffff', 1);
      const shirt = (x, y, z, c, d) => B.box(0.72, 0.13, 0.5, x, y, z, c, 1).box(0.72, 0.13, 0.5, x, y + 0.14, z, d, 1).box(0.72, 0.13, 0.5, x, y + 0.28, z, c, 1).box(0.2, 0.44, 0.52, x, y, z, mixc(c, '#ffffff', 0.45), 1);
      for (const [x0, n] of [[-7.4, 6], [-0.6, 7]]) { const w = n * 0.98 + 0.3; for (const s of [0, 1]) B.box(0.18, 4.5, 0.9, x0 - 0.6 + s * w, 0, -3.3, '#7a4a2a', 0.9);
        for (let j = 0; j < 4; j++) { const y = 0.9 + j * 1.12; B.box(w + 0.14, 0.14, 0.94, x0 - 0.6 + w / 2, y, -3.3, '#a8683c', 1).box(w + 0.16, 0.05, 0.98, x0 - 0.6 + w / 2, y + 0.12, -3.3, '#c98a50', 1);
          for (let i = 0; i < n; i++) { const x = x0 + i * 0.98, c = PC[(i * 2 + j * 3 + (n & 1)) % 6], d = PC[(i + j * 5 + 2) % 6], y2 = y + 0.17, q = (i * 5 + j * 7 + n) % 6; if (q === 0) topHat(x, y2, -3.25, '#3a2c5a', c); else if (q === 1) crown(x, y2, -3.25); else if (q === 2) toque(x, y2, -3.25, c, '#ffffff'); else if (q === 3) shirt(x, y2, -3.25, c, d); else cone(x, y2, -3.25, c, '#ffffff'); } } }
      /* the counter, the till and a jar of candles */
      for (let i = 0; i < 9; i++) B.box(0.42, 1.12, 1.0, 5.0 + i * 0.42, 0, -1.3, i & 1 ? '#ffe9c0' : '#e0487e', 0.9); B.box(4.0, 0.16, 1.2, 6.68, 1.12, -1.3, '#a8683c', 1);
      B.box(0.9, 0.5, 0.7, 5.6, 1.28, -1.3, '#4a5a8a', 1).box(0.9, 0.34, 0.3, 5.6, 1.78, -1.5, '#5a6ca0', 1).box(0.62, 0.2, 0.05, 5.6, 1.85, -1.33, '#aef0c0', 1); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) B.box(0.14, 0.07, 0.12, 5.38 + a * 0.22, 1.78, -1.12 + b * 0.16, ['#ffd23a', '#ff5a6e', '#ffffff'][a], 1);
      for (let i = 0; i < 26; i++) { const x = -8 + i * 0.62, y = 6.05 - Math.abs(Math.sin(i * 0.52)) * 0.5, c = PC[i % 6]; for (let k = 0; k < 4; k++) B.box(0.42 - k * 0.12, 0.14, 0.06, x, y - k * 0.14, -3.0, c, 1); }
      for (const [x, z] of [[-2.2, -1.2], [3.2, -1.0], [7.4, -0.8]]) { B.box(0.05, 2, 0.05, x, 5.4, z, '#3a1c34', 1).drum(0.52, 0.3, x, 5.1, z, '#ffd23a', 12, 0.2, 1); W.box(0.3, 0.2, 0.3, x, 4.92, z, '#fff4c8', 1); S.glow('#ffd890', 3.2, x, 4.9, z + 0.2, 0.55, G); }
      gift(B, 0.4, 0, -1.7, 0.9, 0.8, '#4ac8f0', '#ffffff'); gift(B, 1.35, 0, -2.0, 0.75, 1.1, '#ffd23a', '#e0487e'); gift(B, 0.55, 0.82, -1.75, 0.55, 0.42, '#ff5a8a', '#ffe9a8'); gift(B, -4.6, 0, -1.4, 1.0, 0.85, '#7ee08a', '#ffffff');
      G.add(mesh(S, B), mesh(S, W, 'lit', false)); [[2.35, 3.7, -1.9, '#ff5a8a'], [1.95, 4.15, -2.1, '#ffd23a'], [2.75, 4.2, -2.2, '#4ac8f0'], [8.0, 3.9, -1.7, '#7ee08a'], [8.4, 4.4, -1.8, '#ff8a3d']].forEach(([x, y, z, c], i) => { const m = mesh(S, balloon(c, 0.13, 1.6)); m.position.set(x, y, z); m.rotation.z = (i % 3 - 1) * 0.12; G.add(m); });
      S.look(Object.assign({}, DARK, HOME1, { hs: '#ffc8e0', hg: '#8a4a5a', hi: 1.25, kc: '#ffe4c0', ki: 1.2, sc: '#ffdca8', si: 1.5, sp: [-5, 12, 9], bg: '#a83a74', fog: [40, 160] })); S.lampA.color.set('#ffd08a'); S.lampA.position.set(3.4, 3.4, 1.2); S.lampA.intensity = 12; S.lampB.color.set('#ffb0c8'); S.lampB.position.set(6.4, 2.4, 1.4); S.lampB.intensity = 6;
      S.who('kinan', up === 'tall' ? 4.6 : 6.0, up === 'tall' ? 1.6 : 1.9, { turn: -0.3, joy: true, armL: [2.5, 0.25], armR: [2.5, 0.25], up: 0.14, kick: 0.2 }); { const q = new Bat(); q.drum(8.6, 1.3, 0, 0, 0, '#3a2c5a', 14, 8.6, 1).drum(5.6, 9.4, 0, 1.3, 0, '#46366c', 14, 6.2, 0.95).drum(5.75, 2.2, 0, 1.9, 0, '#ffd23a', 14, 5.85, 1); const m = mesh(S, q); m.position.y = -2.2; m.rotation.z = 0.13; S.cast.kinan.userData.hat.add(m); }
      if (up !== 'tall') { const g = S.who('ginger', 7.1, -1.15, { up: 1.28, turn: -0.4 }); g.visible = true; } return 0.5;
    },
    /* THE PETS' YARD: two little houses, two bowls and a ball. The pets hide in the worlds: none of them stands here */
    petsin(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), W = new Bat(), r = seed(21); skyOf(S, G, [[0, '#5a3a8a'], [0.4, '#c8609a'], [0.72, '#ff9a6a'], [0.94, '#ffd08a'], [1, '#ffe0a8']]);
      for (let i = -14; i < 20; i++) for (let j = -12; j < 12; j++) B.box(1.02, 0.4 + r() * 0.05, 1.02, i, -0.42, j, ['#6a9a4a', '#629044', '#74a652'][(i * 7 + j * 5 + 700) % 3], 1, 'bd');
      for (let i = -22; i < 40; i++) { const h = 1.9 + (i & 1) * 0.08; B.box(0.46, h, 0.14, i * 0.52, 0, -5.2, i & 1 ? '#e8c89a' : '#dcb888', 0.85).box(0.24, 0.16, 0.14, i * 0.52, h, -5.2, '#e8c89a', 1); } for (const y of [0.5, 1.4]) B.box(34, 0.16, 0.1, 4.6, y, -5.05, '#b88e5e', 1);
      const tree = (x, z, s, cs) => { B.box(0.6 * s, 2.6 * s, 0.6 * s, x, 0, z, '#7a4a30', 0.8).box(0.34 * s, 0.34 * s, 1.5 * s, x + 0.3 * s, 2.0 * s, z, '#7a4a30', 0.8); for (let k = 0; k < 150; k++) { const a = r() * TAU, v = r() * 2 - 1, q = Math.sqrt(1 - v * v) * (0.75 + r() * 0.35), w = (0.5 + r() * 0.35) * s; B.box(w, w, w, x + Math.cos(a) * q * 2.0 * s, (3.4 + v * 1.45) * s, z + Math.sin(a) * q * 1.3 * s, cs[(k + (v > 0.2 ? 1 : 0)) % 3], 0.94); } };
      tree(-6.2, -7, 1.3, ['#e88a2c', '#f0a03a', '#d8702a']); tree(9.8, -7.4, 1.5, ['#d8502c', '#e8703a', '#c8442a']); tree(1.6, -9, 1.25, ['#f0b03a', '#e8982c', '#f6c04a']);
      /* the dog's house and the cat's */
      const hut = (x, z, w, h, c, d, roof, paw) => { for (let k = 0; k < 5; k++) B.box(w, h / 5, w * 0.9, x, k * h / 5, z, k & 1 ? c : d, 0.95); for (let k = 0; k < 6; k++) B.box(w * 1.24 - k * w * 0.2, 0.2, w * 1.1, x, h + k * 0.2, z, k & 1 ? roof : mixc(roof, '#ffffff', 0.14), 1); B.box(w * 0.5, h * 0.7, 0.1, x, 0.04, z + w * 0.45, '#2a1830', 1).box(w * 0.36, h * 0.12, 0.1, x, h * 0.72, z + w * 0.45, '#2a1830', 1); if (paw) { B.box(0.24, 0.2, 0.08, x, h + 0.34, z + w * 0.56, '#ffffff', 1); for (const q of [-0.18, 0, 0.18]) B.box(0.1, 0.12, 0.08, x + q, h + 0.6 - Math.abs(q) * 0.3, z + w * 0.56, '#ffffff', 1); } };
      hut(7.0, -1.9, 2.1, 1.6, '#e8505a', '#d8404e', '#5a6ca8', true); hut(1.9, -2.6, 1.7, 1.35, '#4ab0d8', '#3e9cc8', '#f0a03a', true);
      const bowl = (x, z, c, f) => { B.drum(0.42, 0.22, x, 0, z, c, 12, 0.36, 0.95); for (let k = 0; k < 9; k++) { const a = k * 2.4, q = 0.06 + k * 0.026; B.box(0.12, 0.1, 0.12, x + Math.sin(a) * q, 0.2 + (k % 3) * 0.04, z + Math.cos(a) * q, f, 1); } }; bowl(5.5, 0.2, '#ffd23a', '#a8683c'); bowl(2.75, -0.7, '#ff7aa8', '#e8b060');
      B.box(0.16, 0.16, 0.8, 6.6, 0.02, 1.4, '#fff4dc', 1); for (const q of [-0.4, 0.4]) for (const e of [-0.1, 0.1]) B.box(0.18, 0.18, 0.18, 6.6 + e, 0.02, 1.4 + q, '#fff4dc', 1);
      for (let i = 0; i < 90; i++) { const x = -8 + r() * 20, z = -4.6 + r() * 11; B.box(0.2, 0.04, 0.16, x, 0.02 + r() * 0.03, z, ['#f0a03a', '#e8703a', '#d8502c', '#f6c445'][i % 4], 1); }
      for (let i = 0; i < 30; i++) { const x = -9 + i * 0.72, y = 3.7 - Math.abs(Math.sin(i * 0.5)) * 0.55, c = ['#ffe28a', '#ffb0c8', '#a8ecff'][i % 3]; W.box(0.15, 0.18, 0.15, x, y, -4.4, c, 1); if (i % 2 === 0) S.glow(c, 0.9, x, y, -4.2, 0.45, G); }
      G.add(mesh(S, B), mesh(S, W, 'lit', false));
      S.look(Object.assign({}, DARK, HOME1, { hi: 1.3, ki: 1.2, si: 2.5, bg: '#e8907a', fog: [40, 160] })); S.lampA.color.set('#ffb860'); S.lampA.position.set(4.4, 2.6, 2.6); S.lampA.intensity = 7; S.lampB.color.set('#ffd0a0'); S.lampB.position.set(7, 2, 1.6); S.lampB.intensity = 5;
      { const q = new Bat(); q.drum(0.16, 0.12, 4.3, 0, 1.6, '#c8f04a', 10, 0.24, 1).drum(0.24, 0.16, 4.3, 0.12, 1.6, '#d4f85a', 10, 0.24, 1).drum(0.24, 0.12, 4.3, 0.28, 1.6, '#c8f04a', 10, 0.16, 1); G.add(mesh(S, q)); }
      return 0.4;
    },
    /* SETTINGS: the workshop. Shad has the wrench, and one of the screens has an eye */
    setin(S, up) {
      const G = put(S, new T.Group()), B = new Bat(), W = new Bat(), r = seed(33);
      for (let i = -12; i < 18; i++) for (let j = -4; j < 12; j++) B.box(1, 0.2, 1, i, -0.2, j, ['#4a4a7a', '#444472', '#505084'][(i * 7 + j * 5 + 700) % 3], 1, 'bd'); for (let i = -12; i < 18; i++) if (i % 4 === 0) B.box(0.12, 0.02, 16, i + 0.5, 0, 4, '#3a3a64', 1);
      for (let k = 0; k < 15; k++) B.box(34, 0.5, 0.3, 3, k * 0.5, -3.9, k & 1 ? '#3f3a86' : '#46418f', 1); B.box(34, 0.24, 0.4, 3, 0, -3.8, '#2a2560', 1);
      /* the board with the tools, and the wheels that turn everything */
      B.box(5.2, 2.7, 0.12, 0.6, 2.3, -3.68, '#c9935a', 1).box(5.4, 0.14, 0.2, 0.6, 2.2, -3.66, '#8a5a34', 1).box(5.4, 0.14, 0.2, 0.6, 5.0, -3.66, '#8a5a34', 1); for (let a = 0; a < 13; a++) for (let b = 0; b < 6; b++) B.box(0.05, 0.05, 0.02, -1.8 + a * 0.4, 2.55 + b * 0.42, -3.6, '#a8743f', 1);
      const wrench = (x, y, s) => B.box(0.18 * s, 1.1 * s, 0.1, x, y, -3.52, '#c8d0e4', 1).box(0.5 * s, 0.2 * s, 0.1, x, y + 1.1 * s, -3.52, '#c8d0e4', 1).box(0.16 * s, 0.24 * s, 0.1, x - 0.17 * s, y + 1.3 * s, -3.52, '#c8d0e4', 1).box(0.16 * s, 0.24 * s, 0.1, x + 0.17 * s, y + 1.3 * s, -3.52, '#c8d0e4', 1); wrench(-1.5, 2.8, 1); wrench(-0.75, 2.9, 0.8);
      B.box(0.16, 1.2, 0.12, 0.2, 2.75, -3.52, '#e8a04a', 1).box(0.72, 0.34, 0.2, 0.2, 3.95, -3.5, '#8a93a8', 1); B.box(0.2, 0.7, 0.12, 1.1, 2.75, -3.52, '#e8364b', 1).box(0.1, 0.8, 0.1, 1.1, 3.45, -3.52, '#c8d0e4', 1); B.box(0.2, 0.7, 0.12, 1.7, 2.75, -3.52, '#3f8ae0', 1).box(0.1, 0.8, 0.1, 1.7, 3.45, -3.52, '#c8d0e4', 1); B.box(1.0, 0.5, 0.12, 2.5, 3.6, -3.52, '#d8dce8', 1).box(0.26, 0.6, 0.14, 2.9, 3.3, -3.52, '#c98f4a', 1);
      const gear = (x, y, z, R, c, a0) => { const g = new Bat(); g.drum(R * 0.8, 0.3, 0, 0, 0, c, 18, R * 0.8, 1).drum(R * 0.36, 0.42, 0, 0, 0, mixc(c, '#1b1240', 0.45), 14, R * 0.36, 1); const m = mesh(S, g), q = new T.Group(); q.add(m); for (let k = 0; k < 10; k++) { const t = new Bat(); t.box(R * 0.3, 0.3, R * 0.34, 0, 0, R * 0.88, c, 1); const n = mesh(S, t); n.rotation.y = k / 10 * TAU + a0; q.add(n); } q.position.set(x, y, z); q.rotation.x = Math.PI / 2; G.add(q); };
      gear(-4.6, 3.5, -3.7, 1.7, '#ffc53d', 0); gear(-2.55, 5.1, -3.7, 1.05, '#ff7a5a', 0.3); gear(8.6, 5.2, -3.7, 1.8, '#4ac8f0', 0.1); gear(6.55, 6.4, -3.7, 1.0, '#ffc53d', 0.2);
      /* the bench, and the big old machine that is every game at once */
      B.box(5.4, 0.2, 1.3, 0.4, 1.25, -2.7, '#a8683c', 1); for (const x of [-2.0, 2.8]) B.box(0.26, 1.25, 1.0, x, 0, -2.7, '#7a4a2a', 0.85); B.box(1.2, 0.5, 0.8, -1.2, 1.45, -2.7, '#e8364b', 1).box(0.5, 0.1, 0.12, -1.2, 1.95, -2.7, '#8a93a8', 1); B.drum(0.3, 0.55, 0.4, 1.45, -2.6, '#4ac8f0', 10, 0.3, 1); for (let k = 0; k < 4; k++) B.box(0.07, 0.6, 0.07, 0.28 + k * 0.08, 1.9, -2.6 + (k % 2) * 0.1, ['#ffd23a', '#ff5a6e', '#7ee08a', '#ffffff'][k], 1); B.box(0.9, 0.1, 0.62, 1.7, 1.45, -2.55, '#7ee08a', 1).box(0.2, 0.08, 0.2, 1.5, 1.55, -2.5, '#1b1240', 1).box(0.2, 0.08, 0.2, 1.86, 1.55, -2.6, '#ffc53d', 1);
      const mx = 6.3, mz = -1.5; B.box(2.3, 1.5, 1.7, mx, 0, mz, '#7a3fb8', 0.85).box(2.3, 1.7, 1.2, mx, 1.5, mz - 0.25, '#8a4cc8', 1).box(2.5, 0.62, 1.5, mx, 3.2, mz - 0.1, '#5a2c98', 1).box(1.84, 1.34, 0.08, mx, 1.7, mz + 0.37, '#140c2c', 1).box(2.3, 0.18, 0.7, mx, 1.42, mz + 0.62, '#ffc53d', 1); W.box(2.1, 0.4, 0.06, mx, 3.3, mz + 0.68, '#ff7ac0', 1); W.box(1.6, 1.1, 0.04, mx, 1.82, mz + 0.42, '#35e0d0', 1);
      B.box(0.09, 0.34, 0.09, mx - 0.6, 1.6, mz + 0.72, '#1b1220', 1); B.box(0.22, 0.2, 0.22, mx - 0.6, 1.9, mz + 0.72, '#e8364b', 1); for (const [i, c] of [[0, '#ff5a6e'], [1, '#7ee08a'], [2, '#4ac8f0']]) B.drum(0.11, 0.1, mx + 0.05 + i * 0.3, 1.6, mz + 0.78, c, 10, 0.11, 1); W.box(0.84, 0.62, 0.05, mx, 2.06, mz + 0.46, '#ffffff', 1); W.box(0.3, 0.36, 0.05, mx - 0.08, 2.14, mz + 0.5, '#1b1220', 1);
      for (let i = 0; i < 4; i++) B.box(0.09, 0.09, 1.4, 5.0 + i * 0.13, 0.02, -2.2 + i * 0.1, ['#ff5a6e', '#ffd23a', '#7ee08a', '#4ac8f0'][i], 1); B.box(1.1, 0.6, 0.62, 2.55, 0, 0.6, '#e8364b', 0.95).box(1.14, 0.1, 0.66, 2.55, 0.6, 0.6, '#ff6a6a', 1).box(0.5, 0.12, 0.1, 2.55, 0.78, 0.6, '#c8d0e4', 1).box(0.2, 0.16, 0.06, 2.55, 0.42, 0.93, '#ffd23a', 1);
      for (const [x, z] of [[-1.6, -1.2], [4.0, -1.0]]) { B.box(0.05, 2.2, 0.05, x, 5.4, z, '#1b1440', 1).drum(0.62, 0.3, x, 5.1, z, '#ffc53d', 12, 0.2, 1); W.box(0.34, 0.2, 0.34, x, 4.92, z, '#fff4c8', 1); S.glow('#ffe0a0', 3.6, x, 4.9, z + 0.2, 0.5, G); } S.glow('#35e0d0', 3.4, mx, 2.3, mz + 0.8, 0.4, G);
      G.add(mesh(S, B), mesh(S, W, 'lit', false));
      S.look(Object.assign({}, DARK, NIGHT, { hs: '#a8b0ff', hg: '#5a4a8a', hi: 1.35, kc: '#ffe6c0', ki: 1.15, sc: '#ffe0b0', si: 1.3, sp: [-4, 12, 9], bg: '#2c2870', fog: [40, 160] })); S.lampA.color.set('#ffd08a'); S.lampA.position.set(3.6, 3.6, 1.4); S.lampA.intensity = 11; S.lampB.color.set('#5af0e0'); S.lampB.position.set(5.9, 2.2, 1.0); S.lampB.intensity = 6;
      S.who('shad', 4.15, 1.0, { turn: 0.42, joy: true, armL: [0.5, 0.6], armR: [2.3, 0.35] }); { const q = new Bat(); q.box(1.5, 9, 1.2, 0, -3, 0, '#d8dcec', 1).box(4.4, 1.7, 1.2, 0, 6, 0, '#d8dcec', 1).box(1.4, 2.2, 1.2, -1.5, 7.6, 0, '#d8dcec', 1).box(1.4, 2.2, 1.2, 1.5, 7.6, 0, '#d8dcec', 1); hold(S, 'shad', 1, q, Math.PI + 0.5); }
      return 0.4;
    },
    /* what lies behind the shop, the room and the pets, out of focus: a place without anybody in it */
    shop(S) { this.classic(S, 'tall'); for (const n of ['kinan', 'mom']) S.cast[n].visible = false; return 0.6; },
    room(S) { this.nye(S, 'tall'); for (const n of ['kinan', 'mom', 'dad']) S.cast[n].visible = false; return 0.5; },
    pets(S) { this.mom(S, 'tall'); for (const n of ['kinan', 'mom', 'glitchy']) S.cast[n].visible = false; return 0.75; },
    /* PAST MOM'S BEDTIME: everybody is asleep. Nearly everybody */
    nye(S, up) {
      const Q = S.sets.room.userData; S.show('room'); S.on(Q.draw); S.look(Object.assign({}, DARK, BEDTIME, { hi: (BEDTIME.hi || 1) * 1.45 })); S.lampA.position.set(-3, 3, 2.5); S.lampA.color.set('#7a90ff'); S.lampA.intensity = 8; S.lampB.position.set(3.2, 2.6, 3); S.lampB.color.set('#ffd45a'); S.lampB.intensity = 9; S.lampB.distance = 11;
      const sz = Q.cz + 0.32; ['mom', 'dad'].forEach((n, i) => { S.cast[n].userData.hat.add(nightcap(S, i + 1)); pyjamas(S, n); }); S.who('dad', Q.cx + 0.95, sz, { up: 0.42, sit: 1, sleep: true, turn: 0.1, roll: 0.1 }); S.who('mom', Q.cx + 2.35 - 1.05 + 0.75, sz + 0.02, { up: 0.42, sit: 1, sleep: true, turn: -0.1, roll: -0.1 });
      S.cast.kinan.userData.hat.add(nightcap(S, 0)); pyjamas(S, 'kinan'); S.who('kinan', 2.6, 2.6, { turn: 0.35, wide: true, armL: [0.4, 0.9], armR: [0.4, 0.9], look: 0.4 });
      return 0.5;
    }
  };
};
