/* ============================================================================
   THE ENDING, 1 to 3: THE END OF THE ROPE. THE EASIEST JOKE THERE IS. ONE LEFT (a played scene; it follows the castle of World 20)
   A small purple back. He takes the mittens off, one at a time; the messages come out; the card goes across the snow; a joke that one of them can't finish. And then somebody has sat up.
   The people and the machine that runs it are F.cast, in the kit (space/moon-q.js). The next part is w20-wait.js.
   ============================================================================ */
(function () {
  'use strict';
  const F = window.KV_DARK, C = F.cast, { ease } = C, O = F.O, clamp = F.clamp, hash = F.hash, sin = Math.sin, cos = Math.cos, PI = Math.PI, abs = Math.abs, B = () => F.B;
  /* ---- WHAT HE SENT. Every flag of Worlds 18 to 20 had three buttons: a joke, what it's like here, or sorry. The first one is always the same */
  const YELLOW = {
    joke: ['I found one sock. It says the other one\'s still looking.', 'Knock knock. Who\'s there? Mitten. Mitten who? Mitten you a lot.', 'I got hit by a couch. I took it sitting down.', 'Dad found all forty-seven sockets. We have to call them by their names now.', 'This book\'s forty years late. It says a dog ate the library.', '...I haven\'t got one right now.', 'I climbed up a million keys. The door was open.', 'It\'s so dark that I said sorry to a chimney. It was very nice about it.', 'Knock knock. ...The owl just said shhh. It\'s a very long joke.'],
    here: ['There are eleven couches here, and not one TV.', 'Everybody loses mittens. Even the ones on strings.', 'Was that you laughing?', 'Dad says it\'s the dust. There\'s no dust.', 'The books in here are ticklish.', 'It\'s really quiet.', 'I can see your nest from here. It looks warm.', 'There\'s snow. There are footprints. I hope that one of them\'s you.', 'They won\'t tell me what they\'re hiding. I know how that is.'],
    sorry: ['Sorry I put my toque over the globe.', 'Sorry I didn\'t come and look with you.', 'I should\'ve asked who was sad.', 'Nobody took you. You went to help. I should\'ve been proud.', 'I should\'ve asked you. I never asked you anything.', 'Please listen to a yellow one. Just one. Please.', 'You had my name up. I saw it.', 'I\'m nearly there. You don\'t have to do anything.', 'I\'m coming anyway. Even if it\'s no.']
  }, KINDS = ['joke', 'here', 'sorry'];
  const V1 = 'KINAN\'S VOICE', DV = 'DAD\'S VOICE', rows = [], row = {}, add = (id, who, w, s) => { row[id] = rows.length; rows.push([who, w, s]); };
  add('hi', 'KINAN', 'Hi.', 0.9); add('sad', 'KINAN', 'You said that somebody was sad. And you were right.', 3); add('yellow', 'KINAN', '...You didn\'t listen to the yellow ones.', 2.6);
  add('m1', V1, 'That was me. In the song. Glitchy, I didn\'t mean it.', 3); add('m2', V1, 'You DID answer. I just couldn\'t hear you.', 2.6);
  add('jokes1', 'GLITCHY', 'All jokes. No sorry.', 1.8); add('jokes2', 'KINAN', 'I know. I wanted to say that one with a face.', 2.8); add('none1', 'GLITCHY', 'No jokes?', 1.4); add('none2', 'KINAN', 'I didn\'t feel very funny.', 2); add('one1', 'GLITCHY', 'Only one?', 1.4); add('one2', 'KINAN', 'I kept starting.', 1.8);
  add('late', 'GLITCHY', '...Yes came late?', 1.8); add('hum', 'KINAN', 'Same was on the button. It only hummed.', 2.6); add('need', 'KINAN', 'I do need you.', 1.5); add('sorry', 'KINAN', 'I\'m sorry.', 1.4);
  add('joke1', 'KINAN', 'I\'ve got a joke.', 1.3); add('joke2', 'KINAN', 'Why did the cookie go to the...', 2); add('joke3', 'KINAN', 'Why did the cookie go to the...', 2.2); add('cant', 'KINAN', '...I can\'t.', 1.8); add('doctor', 'GLITCHY', '...To the doctor.', 2); add('crummy', 'GLITCHY', 'Because it felt crummy.', 2.2); add('me', 'GLITCHY', 'Crummy. Me.', 1.6); add('metoo', 'KINAN', 'Me too.', 1.3);
  add('bye', 'GLITCHY', 'You knocked. I thought: goodbye knocks.', 2.6); add('hello', 'KINAN', 'They were HELLO knocks! They\'re the same knocks!', 2.6); add('more', 'GLITCHY', '...We need more knocks.', 2);
  add('d1', DV, 'Hey, little buddy! Why did the snowman... hoo...', 2.8); add('d2', DV, '...why did the snowman go to the... hee hee...', 2.6); add('d3', DV, 'I can\'t... I CAN\'T...', 2); add('what', 'GLITCHY', 'To the what?', 1.2); add('never', 'KINAN', 'He never SAYS! He never gets to the END!', 2.4);
  for (const k of KINDS) YELLOW[k].forEach((w, i) => add('y' + k + i, V1, w));
  /* the player's own messages: index.html would hand them over as F.B.yellow() = [['joke', 2], ['sorry', 4], ...] (kind, number of the flag, from 0). It doesn't yet: then it's one of each */
  function picks() {
    let q = null; try { q = F.B.yellow ? F.B.yellow() : null; } catch (e) { q = null; } if (Array.isArray(q)) q = q.filter((v) => Array.isArray(v) && YELLOW[v[0]] && YELLOW[v[0]][v[1]]); else return { all: 10, p: [['joke', 0], ['here', 7], ['sorry', 1]], kind: 'mix' };
    const by = {}, p = []; for (const k of KINDS) by[k] = q.filter((v) => v[0] === k); for (const k of KINDS) if (by[k].length) p.push(by[k].pop()); for (const k of ['sorry', 'here', 'joke']) while (p.length < 3 && by[k].length) p.push(by[k].pop()); p.sort((a, b) => KINDS.indexOf(a[0]) - KINDS.indexOf(b[0]));
    return { all: q.length + 1, p: p, kind: !q.length ? 'one' : q.every((v) => v[0] === 'joke') ? 'jokes' : q.every((v) => v[0] !== 'joke') ? 'none' : 'mix' };
  }

  /* ---- WHERE THEY ARE. Glitchy sits at 0. On his left Pim, and then the rope with everybody on it. On his right the mittens, and further on Kinan */
  const KX = 76, PILE = 40, seat = (i) => (i ? -58 - 27 * (i - 1) : -30), sy = (i) => (i ? 5 + (i % 2) * 8 : 3);
  /* the pile: x, y, turn, which, size, pattern. The last one is on top */
  const HEAP = [[-9, 5, 0.3, 0, 1.1, 0], [8, 6, 2.8, 1, 1.1, 1], [-1, 8, -0.3, 6, 1, 2], [-12, 0, 1, 4, 1, 0], [11, 1, 2.2, 3, 1.35, 3], [-3, 1, 0.2, 5, 0.95, 1], [4, -3, 3.4, 2, 1.1, 0], [-7, -4, 0.7, 7, 1, 1], [1, -8, -0.2, 0, 0.55, 2], [5, -9, 2.7, 1, 1, 0], [-1, -13, 0.4, 4, 1.05, 2]];
  const gliOpt = (S) => { const v = S.v, t = S.v('sayGLITCHY'); return { a: v('gA'), ears: [v('gE') + v('gE1'), v('gE') + v('gE2')], sad: v('gS'), lid: v('gLid'), lx: v('gLx'), ly: v('gLy'), smile: v('gSm'), open: Math.max(t, v('gO')), joy: v('gJ'), tall: v('gT'), glitch: v('gG'), wet: v('gW'), tilt: v('gR'), sway: v('gSw'), n: v('gN'), hL: [-15 - 1 * v('gH'), -8 - 4 * v('gH')], hR: v('gHx') > 0.01 ? [14 + v('gHx'), -7 + v('gHy')] : [15, -5], up: v('gUp') }; };
  const kinOpt = (S) => { const v = S.v, t = v('sayKINAN'); return { pose: S.kp || 'sit', a: v('kA'), b: v('kB'), lean: v('kLn'), lx: v('kLx'), ly: v('kLy'), lid: v('kLid'), brow: v('kBr'), up: v('kUp'), smile: v('kSm'), open: Math.max(t * (1 - v('kQ')), v('kO')), wet: v('kW'), joy: v('kJ'), tilt: v('kR'), sad: v('kS'), wob: v('kWob'), tear: S.tear || 0, tied: 1, lamp: 1, hL: S.hL, hR: S.hR, w: S.kw }; };
  const kinAt = (S) => [S.v('kX'), 6];
  /* a glove that is under way: from the heap over to a neat row on Kinan's other side */
  const laid = (j) => [KX + 26 + (j % 4) * 12, 8 + (j >> 2) * 9 + (j % 4) * 1.2, -0.2 + (j % 3) * 0.2];
  function glovePos(S, i) { const n = HEAP.length - 1 - i, h = HEAP[i], q = S.gone[n]; if (q == null) return [PILE + h[0], 4 + h[1], h[2]]; const u = ease(0, 26, S.t - q), L = laid(n); return [PILE + h[0] + (L[0] - PILE - h[0]) * u, 4 + h[1] + (L[1] - 4 - h[1]) * u - sin(u * PI) * 24, h[2] + (L[2] - h[2]) * u]; }
  function people(S, p, V) {
    /* the hill: it breathes */
    const near = S.c[2] < 1.7; if (near) { p.push(); p.move(-230, -4); C.tally(p, { up: 0 }); p.pop(); }   /* (as w20-wait.js has her) */
    C.snow(p, V, { below: 1 });
    if (S.track) for (let x = seat(18) - 30; x < S.track - 6; x += 9) { const o = Math.round(x / 9) % 2; p.oval('#8fb0e6', x, 27 + o * 4, 2.6, 1.2); }
    /* the rope, from hand to hand */
    const r = []; for (let i = 18; i >= 0; i--) { r.push([seat(i) - 11, sy(i) - 5], [seat(i), sy(i) - 3.4], [seat(i) + 11, sy(i) - 5]); } r.push([-14, -2], [6, 1]); if (V.wx(V.x0) < 10) { p.limb('#8a6a44', r, 2.6, 1); p.limb('#d8b47c', r.map((q) => [q[0], q[1] - 0.5]), 1.1); }
    for (let i = 18; i >= 0; i--) { const x = seat(i); if (V.sx(x) < V.x0 - 40 * V.c[2] || V.sx(x) > V.x1 + 40 * V.c[2]) continue; const w = S.woke[i], u = w == null ? 0 : ease(0, 26, S.t - w), up = u > 0.02; p.push(); p.move(x, sy(i)); p.oval('rgba(40,70,140,.45)', 0, 0.6, 12, 2.4); if (up && u < 1) p.move(0, -sin(u * PI) * 4); C.small(p, { i: i, pose: up ? 'sit' : 'sleep', a: up ? 0.6 * u : 0.2, lx: 0.6, lid: up ? 1 - u : 1, open: up ? 0.25 : 0, smile: up ? 0.1 : 0.35, hR: i ? null : [15.5, -11], hL: null, tilt: i || up ? 0 : 0.12, torch: 1 }); p.pop(); }
  }
  function draw(S, p, V, g) {
    if (S.pic && PIC[S.pic]) { PIC[S.pic](S, p, V, g); return; }
    C.sky(g, V); people(S, p, V); const k = kinAt(S), gl = gliOpt(S), kO = kinOpt(S), z = V.c[2];
    p.oval('rgba(40,70,140,.5)', 0, 1, 17, 3); if (!S.fell) { p.push(); C.glitchy(p, gl); p.pop(); }
    /* the walkie-talkie, and the heap that he has put on top of it */
    if (S.wk !== 0) { const sh = S.v('shake'); C.walkie(p, PILE + sin(S.t * 1.7) * sh * 1.4, 9 - abs(sin(S.t * 0.8)) * sh * 2, 1.2 + sin(S.t * 1.3) * sh * 0.16, 0.86, S.lampOn()); }
    HEAP.forEach((h, i) => { const n = HEAP.length - 1 - i, q = S.gone[n]; if (q != null && S.t - q < 26) return; const L = glovePos(S, i); C.mitten(p, L[0], L[1], L[2], h[3], h[4], h[5]); });
    if (S.card != null) { p.push(); p.move(S.card, 17); if (S.card < 62) p.limb('#8fb0e6', [[S.card + 7, 0.4], [Math.max(S.card + 7, 62), 0.4]], 5.4); p.size(1, 0.55); p.turn(-0.06 + S.v('cardR')); C.card(p, 19, 1, 1); p.pop(); }
    p.push(); p.move(k[0], k[1]); if (S.kp !== 'fall') p.oval('rgba(40,70,140,.5)', 0, 1, 21, 3.4); C.kinan(p, kO); p.pop();
    HEAP.forEach((h, i) => { const n = HEAP.length - 1 - i, q = S.gone[n]; if (q == null || S.t - q >= 26) return; const L = glovePos(S, i); C.mitten(p, L[0], L[1], L[2], h[3], h[4], h[5]); });
    /* the yellow ones: small lights that wait their turn */
    if (S.flies) S.flies.forEach((f, i) => { if (f.a <= 0) return; const a = -PI * (0.12 + 0.76 * (i + 0.5) / S.flies.length), x = PILE + cos(a) * 26 * f.u, y = 6 + sin(a) * 30 * f.u + sin(S.t / 22 + i) * 1.2; f.x = x; f.y = y; p.oval('#ffd23c', x, y, 1.7, 1.7, '#7a5a14'); p.oval('#fffbe0', x - 0.4, y - 0.4, 0.8, 0.8); });
  }
  const night = (S, V, g, a, L) => C.dark(g, V, a, L);
  function after(S, p, V, g) {
    if (S.pic) { if (PIC[S.pic].after) PIC[S.pic].after(S, p, V, g); return; }
    const l = S.lampOn(), open = clamp(Object.keys(S.gone).length / HEAP.length, 0, 1), k = kinAt(S), z = V.c[2];
    night(S, V, g, 0.5 - S.v('light') * 0.18, [[4, -16, 80, 0.66 + 0.2 * S.v('light')], [k[0], -36, 90, 0.74 + 0.16 * S.v('light')], [PILE, 2, 40 + open * 60, l * (0.3 + 0.6 * open)], [-230, -60, 230, S.v('dawn') * 0.6], [-480, -30, 160, S.v('dawn') * 0.6]].concat(S.woke.map((w, i) => [seat(i), -14, 42, w == null ? 0 : 0.5])));
    C.glow(V, PILE, 6, 26 + open * 26, 'rgba(255,214,80,.9)', l * (0.35 + 0.4 * open)); if (S.flies) S.flies.forEach((f) => { if (f.a > 0 && f.x != null) C.glow(V, f.x, f.y, 9, 'rgba(255,220,90,.9)', 0.6 * f.a); });
    if (S.wave > 0) for (let i = 0; i < 3; i++) { const u = ((S.t + i * 26) % 78) / 78, r = 8 + u * 40; g.globalAlpha = (1 - u) * 0.8 * S.wave; g.strokeStyle = '#ffe27a'; g.lineWidth = Math.max(1, z * 0.5); g.beginPath(); g.ellipse(V.sx(PILE), V.sy(4), r * z, r * z * 0.72, 0, PI * 1.08, PI * 1.92); g.stroke(); g.globalAlpha = 1; }
  }
  /* ---- PICTURES OF THEIR OWN ---- */
  const full = (V, g, c0, c1) => { const k = g.createLinearGradient(0, V.y0, 0, V.y1); k.addColorStop(0, c0); k.addColorStop(1, c1); g.fillStyle = k; g.fillRect(V.x0, V.y0, V.W, V.H); };
  /* inside a picture the pen starts in its middle, and one unit is one pixel */
  const mid = (S, V, f, z) => { const p = new C.Pen(V.g || S.g, [V.x0, V.y0, V.x1, V.y1]); p.move(V.x0 + V.W / 2, V.y0 + V.H * (V.tall ? 0.42 : 0.5)); if (z) p.size(z); f(p); return p; };
  const PIC = {
    /* the first yellow one: how it was, with a microphone, in front of everybody. (He stood on the ceiling. Here he's the right way up: it's his face that matters) */
    mic(S, p0, V, g) {
      S.g = g; full(V, g, '#04060f', '#1a1408'); const t = S.pt, cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.4 : 0.44), u = ease(0, 110, t); mid(S, V, (p) => {
        p.move(0, -14); p.size(1.12); const c = p.oval('#33205c', 0, 0, 92, 84, '#ffd23c'); p.within(c, () => { p.push(); p.size(1 + 0.24 * u); p.move(0, 5 * u); p.oval('#4c307c', 0, 20, 100, 74); for (let i = 0; i < 9; i++) p.limb('#6a4aa4', [[-100 + i * 25, -90], [-120 + i * 30, 90]], 1.4);
          /* one light on him, and everybody looks */
          p.poly('rgba(255,236,170,.34)', [[-10, -100], [10, -100], [46, 52], [-46, 52]]); p.box_('#241446', -110, 48, 220, 60, 0, 1); p.oval('#8a6cc0', 0, 50, 46, 6);
          p.push(); p.move(-5, 50); p.size(1.42); C.kinan(p, { pose: 'stand', a: 0.35 - 0.3 * u, b: 0.2, brow: 1, lid: 0.12, lx: 0.5 - 0.6 * u, ly: 0.1 + 0.5 * u, wet: 0.6, open: B().line() ? 0.12 + 0.2 * abs(sin(S.t * 0.3)) : 0, smile: -0.4, hR: [13, -37], hL: [-12, -20], tied: 0 }); p.pop();
          p.limb('#8b98ac', [[22, 50], [20, 4]], 3, 1); p.oval('#c9d4dc', 18, -2, 6, 6, 1); p.oval('#ffffff', 16, -4, 1.8, 1.8); p.pop();
          for (let i = 0; i < 9; i++) { const x = -88 + i * 22, y = 78 - (i % 2) * 8, q = ['#241c50', '#2c2048', '#1e1c4a'][i % 3]; p.oval(q, x, y, 13, 13, 1); p.oval('#4a3a7c', x - 4, y - 7, 4, 2.6); if (i % 3 === 1) for (const e of [-1, 1]) p.limb(q, [[x + e * 7, y - 9], [x + e * 10, y - 18]], 4, 1); }
          p.box_('rgba(255,200,40,.13)', -110, -100, 220, 200, 0); if (S.t % 47 < 3) p.box_('rgba(255,240,160,.35)', -100, -60 + S.t * 3 % 100, 200, 5, 0); });
        for (let i = 0; i < 26; i++) { const a = i * 0.2417 + S.t / 90; p.oval(i % 3 ? '#ffd23c' : '#fff2a8', cos(a) * 97, sin(a) * 89, 2, 2); } });
      B().glowDisc(cx, cy, 160, 'rgba(255,205,70,.8)', 0.24);
    },
    /* where he was when he said it: among the lost things, between the shelves, or up on the dark roofs. Yellow, and a bit crackly */
    mem(S, p0, V, g) {
      S.g = g; full(V, g, '#04060f', '#1a1408'); const q = S.now || ['joke', 0], kd = q[0], w = Math.floor(q[1] / 3), t = S.pt, cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.4 : 0.44), tk = B().line() ? 0.18 + 0.34 * abs(sin(S.t * 0.31) * sin(S.t * 0.12 + 1)) : 0; mid(S, V, (p) => {
        p.move(0, -14); p.size(1 + t * 0.0009); const c = p.oval(['#5a2c6c', '#4c2a44', '#182250'][w], 0, 0, 92, 84, '#ffd23c'); p.within(c, () => {
          if (w === 0) { p.oval('#7c4084', 0, 40, 110, 50); for (let i = 0; i < 9; i++) { p.push(); p.move(-84 + i * 21, -44 + (i * 37) % 46 + sin(S.t / 30 + i) * 3); C.mitten(p, 0, 0, i * 1.3 + S.t / 160, i, 1, i % 3); p.pop(); } p.box_('#b0506c', -70, 26, 140, 40, 10, 1); p.box_('#d87890', -78, 34, 156, 26, 8, 1); for (const e of [-1, 1]) p.box_('#c0607c', e * 76 - 12, 20, 24, 46, 8, 1); p.box_('#5c3468', -110, 62, 220, 60, 0, 1); }
          else if (w === 1) { for (let r = 0; r < 4; r++) { p.box_('#2c1830', -100, -84 + r * 34, 200, 34, 0); p.box_('#8a5a3c', -100, -52 + r * 34, 200, 4, 0); for (let i = 0; i < 17; i++) { const h = 16 + hash(i, r + 3) % 12; if (hash(i, r) % 7) p.box_(['#b8505c', '#4c78a8', '#58906c', '#c89848', '#8c64a8'][hash(i, r + 9) % 5], -98 + i * 12, -52 + r * 34 - h, 9, h, 1); } } p.box_('#6a4434', -110, 60, 220, 60, 0, 1); }
          else { for (let i = 0; i < 16; i++) p.box_('#c8d8ff', -84 + (i * 53) % 168, -78 + (i * 31) % 70, 1.6, 1.6, 0); for (let i = 0; i < 4; i++) p.poly('#101a40', [[-110 + i * 56, 60], [-110 + i * 56, 22], [-82 + i * 56, 0 - i % 2 * 10], [-54 + i * 56, 22], [-54 + i * 56, 60]], '#2c3c78'); p.box_('#a8c4f0', -110, 58, 220, 60, 0, 1); p.box_('#f0f6ff', -110, 58, 220, 5, 0); }
          p.push(); p.move(-4, 64); p.size(1.42); const o = { joke: { a: 0.45, smile: 0.7, up: 0.8, lx: 0.4, hL: [-22, -26 + sin(S.t * 0.2) * 3] }, here: { a: 0.75, smile: 0.2, up: 0.9, lx: 0.8, ly: -0.7 }, sorry: { a: 0.3, smile: -0.3, brow: 1, lid: 0.2, lx: 0.1, ly: 0.8, wet: 0.5, sad: 0.6 } }[kd]; C.kinan(p, Object.assign({ pose: 'sit', b: 0.2, open: tk * (kd === 'sorry' ? 0.6 : 1), hR: [17, -34], tied: 1, lamp: w === 2 ? 2 : 1 }, o)); C.walkie(p, 18, -36, 0.12, 0.62, 1); p.pop();
          p.box_('rgba(255,200,40,.17)', -100, -100, 200, 200, 0); if (S.t % 47 < 3) p.box_('rgba(255,240,160,.35)', -100, -60 + S.t * 3 % 100, 200, 5, 0); });
        for (let i = 0; i < 26; i++) { const a = i * 0.2417 + S.t / 90; p.oval(i % 3 ? '#ffd23c' : '#fff2a8', cos(a) * 97, sin(a) * 89, 2, 2); } });
      B().glowDisc(cx, cy, 150, 'rgba(255,205,70,.8)', 0.24);
    },
    /* the card, on his knee: one word crossed out, and one written over it */
    card(S, p0, V, g) {
      S.g = g; full(V, g, '#1c2f5c', '#0c1636'); const t = S.pt, n = ease(66, 126, t), m = clamp((t - 150) / 105, 0, 1); mid(S, V, (p) => {
        p.move(0, -2); p.size(1 + ease(40, 280, t) * 0.12); p.blob('#46689e', [[-190, 60], [-120, 10], [-40, 26], [60, 14], [170, 22], [220, 90], [200, 180], [-200, 180]], 1); p.blob('#6488be', [[-170, 62], [-110, 22], [-50, 34], [-90, 60]]);
        p.push(); p.move(0, -16 + (1 - ease(0, 24, t)) * 120); p.turn(-0.045); card(p, 236, n, m); p.pop();
        /* the hand that holds it, and the hand with the stub of pencil */
        p.push(); p.move(0, (1 - ease(0, 24, t)) * 120); hand(p, -122, 58, 2.3, 0.5, -1); p.pop(); const w = t < 60 ? 0 : t < 130 ? n : 1, tx = t < 132 ? -104 + (n < 0.5 ? n * 2 : 2 - n * 2) * 58 : -100 + m * 60, ty = t < 132 ? 28 + sin(t * 0.8) * 1 : 13 + sin(t * 0.75) * 4 * (m < 1 && t > 148 ? 1 : 0), off = (1 - ease(34, 62, t)) + ease(268, 300, t);
        p.push(); p.move(tx + off * 150, ty + off * 110); p.limb('#f0b444', [[5, -6], [26, -30]], 8, 1); p.limb('#ffdc84', [[4, -9], [23, -31]], 2); p.limb('#f0a0b8', [[26, -30], [29, -33.4]], 8, 1); p.poly('#f4dcb4', [[1, 0], [1.4, -7.6], [8.4, -2]], 1); p.poly('#3a3248', [[0, 1], [0.8, -2.8], [4, -0.4]]); p.push(); p.move(30, 8); hand(p, 0, 0, 2.3, -0.9, 1); p.pop(); p.pop(); });
      B().glowDisc(V.x0 + V.W / 2, V.y0 + V.H * 0.44, 170, 'rgba(255,220,120,.7)', 0.16);
    },
    /* on the snow: KINAN HAS ASKED FOR IT. A small purple hand comes, and it takes its time */
    takes(S, p0, V, g) {
      S.g = g; full(V, g, '#b4ccf2', '#7c9cdc'); const t = S.pt; mid(S, V, (p) => {
        for (let i = 0; i < 26; i++) p.oval(i % 2 ? '#cfe0fa' : '#a4c0ee', hash(i, 3) % 600 - 300, hash(i, 9) % 560 - 280, 26 + hash(i, 5) % 30, 4); p.blob('#8fb0e6', [[96, -46], [340, -60], [340, 86], [96, 64], [84, 10]]); p.blob('#a8c4f0', [[104, -36], [340, -48], [340, 66], [104, 50], [94, 8]]);
        const u = ease(150, 196, t), pull = ease(236, 300, t), x = -30 - pull * 330, y = 4 + pull * 26; p.push(); p.move(x, y); p.turn(-0.05 - pull * 0.3); p.push(); p.move(3, 5); p.box_('rgba(50,80,150,.45)', -108, -61, 216, 122, 3); p.pop(); card(p, 216, 1, 1); p.pop();
        const hx = -330 + u * 196 - (t > 100 && t < 130 ? 0 : 0) + (ease(60, 86, t) - ease(104, 122, t)) * 70 - pull * 330, hy = 58 + pull * 26, cl = ease(206, 230, t); p.limb(C.GP[1], [[hx - 190, hy + 46], [hx - 60, hy + 16], [hx - 10, hy]], [54, 50, 46], 1); p.limb(C.GP[0], [[hx - 190, hy + 40], [hx - 60, hy + 10], [hx - 10, hy - 4]], 38); p.oval(C.GP[0], hx, hy, 33, 31, 1); p.oval(C.GP[2], hx - 9, hy - 12, 14, 9);
        for (let i = 0; i < 3; i++) { const fy = hy - 18 + i * 17; p.limb(C.GP[0], [[hx + 14, fy], [hx + 40 - cl * 6, fy - 1 + i]], 15, 1); p.limb(C.GP[2], [[hx + 16, fy - 4], [hx + 34 - cl * 6, fy - 5 + i]], 3); } p.limb(C.GP[0], [[hx - 2, hy + 22], [hx + 18, hy + 40 - cl * 10]], 14, 1); });
      C.dark(g, V, 0.4, []); B().glowDisc(V.x0 + V.W / 2 - 20, V.y0 + V.H * 0.44, 190, 'rgba(255,222,120,.8)', 0.28);
    },
    /* two heads on one walkie-talkie */
    two(S, p0, V, g) {
      S.g = g; C.sky(g, Object.assign({}, V, { c: [0, -50, 2] })); const t = S.pt, d = S.v('dadShake'), l = S.lampOn(); mid(S, V, (p) => {
        p.blob('#c9dcf8', [[-420, 96], [-200, 74], [0, 86], [220, 70], [420, 92], [420, 700], [-420, 700]]); p.blob('#eef5ff', [[-420, 98], [-200, 78], [0, 90], [220, 75], [420, 96], [420, 110], [-420, 112]]);
        const gig = S.v('gig'), b = abs(sin(S.t * 0.42)) * gig * 5; p.push(); p.move(98, 178 + b * 0.8); p.size(3.9); C.kinan(p, Object.assign(kinOpt(S), { pose: 'sit', hL: [-18, -16], hR: [14, -10] })); p.pop();
        p.push(); p.move(-86, 128 + abs(sin(S.t * 0.42 + 1)) * gig * 5); p.size(5); const q = gliOpt(S); q.hR = [15, -10]; q.hL = [-15, -6]; C.glitchy(p, q); p.pop();
        C.walkie(p, 6 + sin(S.t * 1.9) * d * 3, 72 - abs(sin(S.t * 0.9)) * d * 3, 0.05 + sin(S.t * 1.4) * d * 0.13, 2.7, l); });
      const cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.42 : 0.5); C.shade(g, V, 0.5, [[cx, cy + 10, 250, 0.35 + 0.6 * l]]); const D = [[cx + 8, cy + 44, 170, 0.9 * (0.3 + l)]]; for (const q of D) B().glowDisc(q[0], q[1], q[2], 'rgba(255,220,100,.8)', 0.34 * q[3]);
      if (S.wave > 0) for (let i = 0; i < 3; i++) { const u = ((S.t + i * 20) % 60) / 60; g.globalAlpha = (1 - u) * 0.8; g.strokeStyle = '#ffe27a'; g.lineWidth = 2; g.beginPath(); g.arc(cx + 10, cy + 66, 30 + u * 70, PI * 1.15, PI * 1.85); g.stroke(); g.globalAlpha = 1; }
    },
    /* on their backs, seen from the sky */
    stars(S, p0, V, g) {
      S.g = g; full(V, g, '#b4cef6', '#8cb0ee'); const t = S.pt; mid(S, V, (p) => {
        p.turn(0.12 - t * 0.0004); p.size(1.2 - ease(0, 420, t) * 0.2); for (let i = 0; i < 44; i++) p.oval(i % 2 ? '#c4d8f8' : '#98b6ea', hash(i, 3) % 760 - 380, hash(i, 9) % 760 - 380, 20 + hash(i, 5) % 36, 4 + i % 3);
        /* two dents in the snow, and they in them: heads together */
        const L = S.v('laugh'), h = S.t / 5; p.push(); p.move(140, 76); p.turn(-0.95); p.blob('#7f9fdc', [[-46, -34], [-62, -90], [-30, -96], [-34, -150], [0, -172], [34, -150], [30, -96], [62, -90], [46, -34], [30, 14], [-30, 14]]); p.move(sin(h * 1.3) * L * 1.5, sin(h) * L * 2); p.size(2.35); const k = kinOpt(S); Object.assign(k, { pose: 'stand', b: 0.05, lean: 0, hL: [-25, -38 + sin(h) * L * 2], hR: [25, -31 - sin(h) * L * 2] }); C.kinan(p, k); p.pop();
        p.push(); p.move(-138, 56); p.turn(0.9); p.blob('#7f9fdc', [[-46, -4], [-66, -52], [-44, -84], [0, -100], [44, -84], [66, -52], [46, -4], [0, 10]]); p.move(sin(h * 1.2) * L * 1.5, sin(h + 1) * L * 2); p.size(2.5); const q = gliOpt(S); Object.assign(q, { stand: 1, hL: [-24, -24 + sin(h) * L * 3], hR: [23, -17 - sin(h) * L * 3], tilt: 0 }); C.glitchy(p, q); p.pop(); C.walkie(p, -6, 84, 1.1, 1.15, S.lampOn()); });
      const l = S.lampOn(); { const cx = V.x0 + V.W / 2, cy = V.y0 + V.H * (V.tall ? 0.42 : 0.5); C.shade(g, V, 0.4, [[cx, cy + 10, 260, 0.4 + 0.5 * l]]); } B().glowDisc(V.x0 + V.W / 2 - 8, V.y0 + V.H * (V.tall ? 0.42 : 0.5) + 78, 100, 'rgba(255,220,100,.8)', 0.5 * l);
    }
  };
  /* the card, and on it the same thing in small pictures: somebody purple; nobody, crossed out; and him */
  function card(p, w, n, m) {
    C.card(p, w, n, m); p.push(); p.size(w / 236); p.move(0, -13); const K = '#6a6480', arc = (x, y, r, a, b, sx) => Array.from({ length: 9 }, (z, i) => { const q = a + (b - a) * i / 8; return [x + cos(q) * r * (sx || 1), y + sin(q) * r]; });
    { const x = -20; p.box_('#b47cf0', x - 11, -9, 22, 19, 3, '#7a3cc8'); p.oval('#ffffff', x + 3, -1, 6, 6, '#7a3cc8'); p.oval('#3a2a60', x + 4, 0, 2.4, 2.4); for (const e of [-1, 0, 1]) { p.limb('#2aa898', [[x + e * 6, -9], [x + e * 9, -17]], 1.8); p.oval('#2aa898', x + e * 9, -18, 1.8, 1.8); } p.limb('#7a3cc8', [[x - 6, 6], [x - 2, 7], [x + 2, 6]], 1.4); }
    /* nobody: a head with dots for a line, and nothing in it */ for (let i = 0; i < 12; i++) p.oval('#9a94ac', 32 + cos(i / 12 * 2 * PI) * 13, sin(i / 12 * 2 * PI) * 13, 1.5, 1.5);
    if (n > 0) p.limb('#3a3248', [[20, -12], [20 + 24 * Math.min(1, n * 2), -12 + 24 * Math.min(1, n * 2)]], 3); if (n > 0.5) p.limb('#3a3248', [[44, -12], [44 - 24 * (n * 2 - 1), -12 + 24 * (n * 2 - 1)]], 3);
    /* him: hair, eyes, a smile; as well as he can draw */
    if (m > 0) { const x = 84, u = (a, b) => clamp((m - a) / (b - a), 0, 1), cut = (q, v) => q.slice(0, Math.max(1, Math.ceil(q.length * v))), R_ = '#c03a4c'; if (m > 0.3) p.oval('#ffe0c0', x, 1, 11, 11); p.limb(R_, cut(arc(x, 0, 13, -PI * 0.5, PI * 1.5), u(0, 0.32)), 2.2); if (m > 0.32) p.limb('#6a3c22', cut([[x - 14, 9], [x - 14, -5], [x - 9, -13], [x, -15], [x + 9, -13], [x + 14, -5], [x + 14, 9]], u(0.32, 0.55)), 5); if (m > 0.55) p.limb('#6a3c22', cut([[x - 10, -8], [x - 4, -5], [x + 2, -8], [x + 9, -5]], u(0.55, 0.64)), 3.4); if (m > 0.64) p.oval('#3a2a40', x - 4.4, 1, 1.8, 2.2); if (m > 0.7) p.oval('#3a2a40', x + 4.4, 1, 1.8, 2.2); if (m > 0.76) p.limb(R_, cut(arc(x, 3, 5.4, PI * 0.9, PI * 0.1), u(0.76, 0.86)), 1.8);
      if (m > 0.88) { const z = 1.1 * ease(0.88, 1, m); p.push(); p.move(32, -21); p.size(z); p.oval('#e8506a', -3, -2, 3.6, 3.4); p.oval('#e8506a', 3, -2, 3.6, 3.4); p.poly('#e8506a', [[-6.3, -0.6], [6.3, -0.6], [0, 7]]); p.pop(); } } p.pop();
  }
  /* a big hand of his: s: which way the arm goes */
  function hand(p, x, y, z, r, s) { const K = C.SK, D = C.RED; p.push(); p.move(x, y); p.size(z * s, z); p.turn(r * s); p.limb(D[0], [[16, 26], [40, 70]], 34, 1); p.limb(D[2], [[8, 28], [28, 70]], 4); p.limb(C.GOLD, [[8, 20], [22, 13]], 8, 1); p.blob(K[0], [[-8, -6], [4, -10], [14, -2], [17, 10], [8, 18], [-6, 14], [-12, 4]], 1); p.oval(K[3], 0, -2, 6, 4); for (let i = 0; i < 3; i++) { p.limb(K[0], [[-3 + i * 2, -5 + i * 6], [-14 + i * 2, -7 + i * 6]], 6, 1); p.limb(K[3], [[-4 + i * 2, -6.4 + i * 6], [-12 + i * 2, -8.2 + i * 6]], 1.4); } p.pop(); }

  /* ---- THE PLAY ---- */
  const TWO = [38, -20, 2.35], WIDE = [-128, -44, 0.76], GB = [6, -18, 5.4], KF = [56, -39, 4.7], PL = [46, -10, 3.3];
  const START = { gA: PI, gE: 0.12, gS: 0.9, gLid: 0.35, gLy: 0.5, gH: 1, kX: -150, kA: 1.1, kB: 1.1, kLid: 0.1, kBr: 0.5, kW: 0, light: 0 };
  /* the lamp in the heap: on, off, and a bit like somebody who's knocking */
  const blink = (t) => { const u = t % 96; return u < 10 || u > 20 && u < 30 || u > 40 && u < 50 || u > 66 && u < 84 ? 1 : 0.12; };
  const take = (S) => { const n = S.took++; S.gone[n] = S.t; S.grabT = S.t; S.tone(150 - n * 3, 0.12, 'sine', 0.05, 110); S.note([55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79][n], 0.34); F.B.haptic(6); S.to('gE1', n === 4 ? 0.5 : n > 7 ? 0.25 : 0, 0.05); if (n === 4) S.back1 = 60; };
  const say = (id) => row[id], laughs = ['HA!', 'HA HA!', 'HEE HEE!', 'HA HA HA!', 'BEEP HA!', 'HOO!'];
  const steps = [
    /* he comes along the rope, on tiptoe. The player can walk him there; if nobody does, he goes by himself */
    { id: 'walk', play: 1, cut: 1, cam: (S) => [Math.min(-20, S.v('kX') * 0.6 - 20), -44, 0.76 + ease(-60, 76, S.v('kX')) * 0.5], slow: 0.006, do(S, k) {
      if (k === 0) { S.kp = 'walk'; S.track = -150; } const x = S.v('kX'), d = S.dir, auto = k > 150 && !S.moved || k > 700; if (d) S.moved = 1; let v = d > 0 ? 0.92 : d < 0 && x > -170 ? -0.7 : auto || S.moved && (S.still = d ? 0 : (S.still || 0) + 1) > 170 ? 0.8 : 0; v *= clamp(k / 30, 0, 1); S.set('kX', Math.min(KX, x + v)); S.track = Math.max(S.track, x); if (v) { S.kw = (S.kw || 0) + v * 0.15; const f = Math.floor(S.kw / PI); if (f !== S.ft) { S.ft = f; S.tone(210 + f % 2 * 24, 0.05, 'sine', 0.025, 140); } S.go({ kA: [v > 0 ? 1.1 : -1.1, 0.05], kB: [v > 0 ? 1.2 : -1.2, 0.05] }); } S.kp = v ? 'walk' : 'stand'; if (!v) S.go({ kA: [0.8, 0.02], kB: [0.7, 0.02] });
      if (k > 50 && !v && x < KX - 4) S.tag = [x, -96, 'GO TO HIM', '\u2192']; if (x >= KX - 0.5) { S.kp = 'stand'; return true; } } },
    { id: 'sit', n: 84, cam: TWO, slow: 0.0026, do(S, k) { if (k === 0) { S.sent = picks(); S.go({ kA: [-1, 0.012], kB: [-0.5, 0.02], kLy: 0.3, kLx: -0.4 }); } if (k === 34) { S.kp = 'sit'; S.dust(KX, 4, 12, 0.8); S.tone(120, 0.16, 'sine', 0.06, 70); S.go({ kS: [0.4, 0.05], kB: [-0.7, 0.05] }); } } },
    { id: 'hi', say: say('hi'), n: 70, cam: TWO, do(S, k) { if (k === 0) S.go({ kLx: [-0.8, 0.04], kLy: [0, 0.04], kUp: [0.6, 0.04], kSm: [0.15, 0.03] }); } },
    { id: 'nothing', n: 120, cam: GB, cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kUp: 0, kSm: 0 }); if (k === 46) S.to('gE2', 0.22, 0.09); if (k === 58) S.to('gE2', 0, 0.03); } },
    { id: 'sad', say: say('sad'), n: 130, cam: KF, cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kA: [-0.75, 1], kLx: -0.7, kBr: [1, 0.03], kLy: [0.1, 0.03] }); if (k === 90) S.go({ kLy: [0.8, 0.02], kLx: [-0.1, 0.02], kLid: [0.3, 0.02] }); } },
    { id: 'yellow', say: say('yellow'), n: 110, cam: TWO, cut: 1, slow: 0.0014, do(S, k) { if (k === 0) S.go({ kLy: [0.8, 0.03], kLx: [-0.6, 0.03], kLid: 0.15 }); if (k === 70) S.go({ kLy: [0, 0.03], kLx: -0.8 }); } },
    { id: 'shake', n: 104, cam: GB, cut: 1, do(S, k) { S.set('gA', PI + sin(clamp((k - 14) / 56, 0, 1) * PI * 4) * 0.36 * (1 - clamp((k - 14) / 90, 0, 1))); S.set('gSw', -cos(clamp((k - 14) / 56, 0, 1) * PI * 4) * 0.24 * ease(8, 20, k) * (1 - ease(60, 90, k))); if (k === 103) S.set('gSw', 0); } },
    /* one at a time, very gently */
    { id: 'mittens', play: 1, cam: (S) => [PL[0], PL[1], 3.1 + S.took * 0.05], cut: 1, slow: 0.004, do(S, k, press) {
      if (k === 0) S.go({ kA: [-0.95, 1], kLn: [-0.22, 0.02], kLy: [0.8, 0.05], kLx: -0.5, kLid: 0.2, kBr: 0.5 }); const N = HEAP.length, rest = S.t - (S.grabT || -99), idle = S.took ? 210 : 420; S.wait = press ? 0 : (S.wait || 0) + 1;
      if (S.took < N && k > 24 && rest > 20 && (press || S.want || S.wait > idle)) { S.want = 0; if (S.wait > idle) S.wait = idle - 70; take(S); } else if (press && rest <= 20) S.want = 1; if (S.back1 > 0) S.back1--;
      /* his hand: to the next one, up with it, over, and back */
      const i = N - S.took, u = rest < 26 ? 1 : 0, g = u ? glovePos(S, i) : S.took < N ? glovePos(S, i - 1) : [KX - 20, 0]; const w = S.hand || (S.hand = [KX - 14, -6]); const f = u ? 0.5 : 0.16; w[0] += (g[0] - w[0]) * f; w[1] += (g[1] - 3 - w[1]) * f; S.hL = [w[0] - KX, w[1] - 6]; S.to('kLn', u ? -0.22 + 0.3 * ease(6, 26, rest) : S.took < N ? -0.4 : -0.1, 0.05); S.to('kLy', S.took === 5 && rest < 60 ? 0 : 0.8, 0.05);
      if (S.took < N && rest > 26 && k > 40) S.tag = [PILE + HEAP[i - 1][0], HEAP[i - 1][1] - 22, 'GENTLY']; if (S.took >= N && rest > 74) { S.hL = null; return true; } } },
    { id: 'found', n: 84, cam: [22, -9, 3.9], slow: 0.006, do(S, k) { if (k === 0) { S.hL = null; S.go({ kLn: [0, 0.02], gE1: 0 }); S.flies = Array.from({ length: S.sent.all }, () => ({ a: 0, u: 0 })); S.note(67, 0.5); } S.flies.forEach((f, i) => { f.a = ease(14 + i * 5, 30 + i * 5, k); f.u = f.a; }); if (k % 5 === 0 && k > 14 && k < 14 + S.flies.length * 5) S.note(72 + [0, 2, 4, 7, 9][(k / 5 | 0) % 5], 0.2); } },
    { id: 'm1', say: say('m1'), n: 178, cam: [4, -17, 5], cut: 1, slow: 0.001, do(S, k) { S.pic = k < 118 ? 'mic' : null; if (k === 0) { S.wave = 1; S.pt = 0; } if (k === 124) S.to('gE2', 0.3, 0.09); if (k === 140) S.to('gE1', 0.24, 0.09); if (k === 160) { S.to('gE1', 0, 0.02); S.to('gE2', 0, 0.02); } } },
    { id: 'm2', say: say('m2'), n: 150, cam: [20, -13, 3.4], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.played(); } if (k === 50) S.go({ gE: [0.34, 0.02], gS: [0.7, 0.01], gG: [0.7, 0.2] }); if (k === 74) S.to('gG', 0, 0.2); } },
    ...[0, 1, 2].map((n) => ({ id: 'p' + n, when: (S) => !!S.sent.p[n], say: (S) => row['y' + S.sent.p[n].join('')], n: 172, cut: 1, slow: 0.0012, cam: (S) => ({ joke: [6, -24, 4.8], here: TWO, sorry: [10, -17, 4.2] })[S.sent.p[n][0]], do(S, k) {
      const kd = S.sent.p[n][0]; S.now = S.sent.p[n]; S.pic = k < 92 ? 'mem' : null; if (k === 0) { S.pt = 0; S.wave = 1; S.go({ kLy: [0.3, 0.02], kLx: -0.8, kLid: 0.1 }); } if (k === 24) S.played();
      if (kd === 'joke') { if (k === 104) { S.go({ gE: [1.05, 0.12] }); S.tone(880, 0.06, 'sine', 0.03, 1320); } if (k === 146) S.go({ gE: [0.5, 0.02] }); } if (kd === 'here' && k === 98) S.go({ gA: [PI - 0.62, 0.006], gE: [0.45, 0.02] }); if (kd === 'sorry') { if (k === 98) { S.go({ gS: [-0.2, 0.006], gE: [0.3, 0.01], gG: [1, 0.2] }); } if (k === 124) { S.to('gG', 0, 0.2); S.puff(-2, -34, -0.6, 3); } } if (k === 148) S.go({ gA: [[PI - 0.3, PI - 0.9, PI - 1.35][n], 0.006] }); } })),
    { id: 'wink', n: 96, cam: [44, -22, 2.7], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.wave = 0; S.go({ gA: [1.42, 0.004], gLy: 0.2, gLx: -0.2, gLid: 0.3, gE: 0.35, kLy: 0.1 }); } const L = S.flies.filter((f) => f.a > 0.01), n = 14 + 7 * (S.fw || 0); if (k > n && L.length > (S.one ? 0 : 0)) { const f = L[L.length - 1]; f.a = Math.max(0, f.a - 0.25); if (f.a === 0) { S.fw = (S.fw || 0) + 1; S.note(84 - S.fw * 2, 0.16); } } } },
    /* he's counted them */
    { id: 'count', when: (S) => S.sent.kind === 'mix', n: 140, cam: [12, -24, 4.3], cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ gA: [1.05, 1], gHx: [9, 0.03], gHy: [-16, 0.03], gLy: [-0.1, 0.03], gLx: 0.3 }); for (let i = 1; i < 5; i++) if (k === 12 + i * 18) { S.to('gN', i, 0.08); S.note([67, 69, 72, 76][i - 1], 0.35); } if (k === 110) S.go({ gLx: [0.7, 0.05] }); } },
    { id: 'nod', when: (S) => S.sent.kind === 'mix', n: 80, cam: [40, -27, 2.9], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kA: [-0.8, 1], kLy: 0, kLx: -0.8, kBr: 0.6 }); if (k === 24) S.go({ kLy: [0.6, 0.06], kR: [0.05, 0.05], kSm: [0.25, 0.03] }); if (k === 44) S.go({ kLy: [0, 0.06], kR: [0, 0.05] }); } },
    ...['jokes', 'none', 'one'].flatMap((w) => [{ id: w + 1, when: (S) => S.sent.kind === w, say: say(w + 1), n: 90, cam: [12, -22, 4.3], cut: 1, do(S, k) { if (k === 0) S.go({ gA: [1.05, 1], gLx: 0.5 }); } }, { id: w + 2, when: (S) => S.sent.kind === w, say: say(w + 2), n: 110, cam: KF, cut: 1, do(S, k) { if (k === 0) S.go({ kA: [-0.7, 1], kLy: [0.4, 0.03], kSm: [w === 'one' ? 0 : 0.2, 0.03] }); } }]),
    { id: 'late', say: say('late'), n: 110, cam: [14, -19, 4.6], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ gN: [0, 0.05], gHx: [0, 0.03], gHy: [0, 0.03], gA: [1.12, 0.02], gLy: [0.7, 0.03], gLid: [0.42, 0.02], gE: 0.2, gLx: 0, kSm: 0 }); if (k === 60) S.go({ gLy: [-0.1, 0.03], gLx: [0.8, 0.03] }); } },
    { id: 'hum', say: say('hum'), n: 130, cam: TWO, cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ kA: [-0.7, 1], kLx: -0.8, kLy: 0, kBr: 1 }); if (k === 76) S.go({ kA: [-0.25, 0.01], kLy: [1, 0.02], kLx: 0, kLid: [0.35, 0.02], kR: [-0.08, 0.01], kS: [0.9, 0.01], kW: [0.6, 0.01] }); } },
    { id: 'need', say: say('need'), n: 90, cam: [62, -40, 5], cut: 1, slow: 0.0014, do(S, k) { if (k === 0) S.go({ kA: [-0.62, 0.02], kLx: [-0.8, 0.03], kLy: [0, 0.03], kLid: [0.08, 0.03], kR: 0, kW: 0.8, kSm: -0.15, kQ: [0.45, 1] }); } },
    { id: 'sorry', say: say('sorry'), n: 110, cam: [66, -41, 5.8], slow: 0.0014, do(S, k) { if (k === 0) S.go({ kQ: [0.66, 0.1], kSm: [-0.75, 0.05], kLy: [0.9, 0.04], kLx: [-0.2, 0.03], kLid: [0.42, 0.04], kBr: [1.3, 0.04], kR: [-0.05, 0.02] }); if (k === 84) S.go({ kLy: [0.1, 0.03], kLx: [-0.8, 0.03], kLid: [0.15, 0.03] }); } },
    { id: 'pocket', n: 90, cam: [70, -30, 3.4], cut: 1, do(S, k) { if (k === 0) { S.go({ kQ: 0, kSm: -0.2, kA: [-0.4, 0.02], kLy: [0.9, 0.03], kR: 0, kLx: 0 }); } const u = ease(6, 34, k), w = ease(46, 74, k); S.hR = [12 - 4 * u - 12 * w, -7 + 3 * u - 12 * w]; S.crd = k > 40; } },
    { id: 'write', n: 296, pic: 'card', do(S, k) { if (k === 0) S.pt = 0; if (k > 66 && k < 126 && k % 7 === 0) S.tone(900 + hash(k, 1) % 300, 0.04, 'triangle', 0.018); if (k > 150 && k < 256 && k % 9 === 0) S.tone(700 + hash(k, 2) % 400, 0.05, 'triangle', 0.02); if (k === 258) S.note(76, 0.4); } },
    /* across the snow, a bit at a time */
    { id: 'push', play: 1, cam: (S) => [Math.min(44, 26 + (S.card || 56) * 0.3), -14, 2.75], cut: 1, slow: 0.006, do(S, k, press) {
      if (k === 0) { S.card = S.to_ = 58; S.hR = null; S.crd = 0; S.go({ kA: [-0.95, 1], kLy: [0.7, 0.05], kLx: -0.7, kLn: [-0.2, 0.03], gA: [1.42, 1], gLx: 0.2, gLy: 0.5, gLid: 0.3 }); } S.wait = press || S.dir < 0 ? 0 : (S.wait || 0) + 1; const end = 21;
      if (S.to_ > end && k > 20) { if (press && abs(S.to_ - S.card) < 3 || S.wait > 300) { S.to_ = Math.max(end, S.to_ - 6.4); S.pushN = (S.pushN || 0) + 1; if (S.wait > 300) S.wait = 210; S.tone(300, 0.22, 'sine', 0.035, 210); S.note([60, 62, 64, 65, 67, 69][Math.min(5, S.pushN - 1)], 0.26); S.dust(S.card - 9, 18, 3, 0.4); if (S.pushN === 3) S.go({ gLx: [0.75, 0.06], gLid: [0.12, 0.05] }); if (S.pushN === 5) S.go({ gE: [0.6, 0.05] }); } else if (S.dir < 0) S.to_ = Math.max(end, S.to_ - 0.2); }
      S.card += (S.to_ - S.card) * 0.12; S.go({ kLn: [-0.16 - (58 - S.card) * 0.0235, 0.06] }); S.hL = [S.card + 9 - KX, 10]; if (k > 30 && S.to_ > end) S.tag = [S.card, -14, 'PUSH IT']; if (S.card < end + 0.4) { S.dn2 = (S.dn2 || 0) + 1; if (S.dn2 > 20) { S.hL = null; return true; } } } },
    { id: 'back', n: 120, cam: TWO, slow: 0.003, do(S, k) { if (k === 0) S.go({ kLn: [0, 0.008], kLx: -0.8, kLy: [0.2, 0.02], kS: 0.5 }); if (k === 60) S.go({ gLy: [0.8, 0.02], gLx: 0.6 }); if (k === 110) S.go({ gE: [0.2, 0.02] }); } },
    { id: 'takes', n: 304, lock: 1, pic: 'takes', do(S, k) { if (k === 0) S.pt = 0; if (k === 150) S.tone(220, 0.1, 'sine', 0.03, 180); if (k === 226) S.tone(520, 0.06, 'triangle', 0.03, 380); } },
    /* a long time before anything else happens */
    { id: 'long', n: 210, cam: [30, -22, 2], cut: 1, slow: 0.0007, do(S, k) { if (k === 0) { S.card = null; S.held = 1; S.go({ gA: [2.5, 1], gE: [0.15, 1], gS: 0.4, kLy: 0.1, kLx: -0.9, kA: [-1, 1], kLid: 0.1 }); } if (k === 120) S.go({ kLy: [0.7, 0.02] }); if (k === 170) S.go({ kLy: [0, 0.02] }); } },
    /* ---- the easiest joke there is ---- */
    { id: 'joke1', say: say('joke1'), n: 76, cam: [44, -30, 3.1], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ kA: [-0.7, 1], kBr: [0.7, 0.04], kSm: [0.45, 0.04], kUp: [0.6, 0.04], kLy: 0, kLx: -0.7, kW: 0.4, kS: 0 }); } },
    { id: 'joke2', say: say('joke2'), n: 120, cam: [50, -34, 3.7], slow: 0.002, do(S, k) { if (k === 100) S.go({ kSm: [0.1, 0.03] }); } },
    { id: 'joke3', say: say('joke3'), n: 140, cam: [64, -41, 5.4], cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ kA: [-0.6, 1], kUp: 0, kBr: [1.2, 0.02], kW: [1, 0.02], kSm: [0.05, 0.03] }); if (k === 80) S.go({ kWob: [0.5, 0.05], kSm: [-0.5, 0.02] }); } },
    { id: 'cant', say: say('cant'), n: 120, cam: [66, -42, 6], slow: 0.001, do(S, k) { if (k === 0) { S.go({ kLid: [0.3, 0.03], kLy: [0.6, 0.02] }); } if (k > 20) S.tear = ease(20, 110, k) * 0.99; if (k === 70) S.go({ kA: [0.2, 0.006], kLid: [0.6, 0.02], kR: [0.06, 0.02] }); } },
    /* it's quiet. There's no button here */
    { id: 'quiet', n: 240, lock: 1, cam: [-40, -46, 0.94], cut: 1, slow: 0.0005, do(S, k) { if (k === 0) { S.tear = 0; S.go({ kA: [0.5, 1], kLy: 1, kS: 1.2, kWob: 0, kLid: [0.9, 1], gE: [0.2, 0.02] }); } } },
    { id: 'quiet2', n: 100, lock: 1, cam: [14, -20, 4.4], cut: 1, slow: 0.0006, do(S, k) { if (k === 0) S.go({ gA: [1.9, 1] }); if (k === 24) S.go({ gA: [1.25, 0.004], gLy: [0.6, 0.02], gLx: 0.2, gLid: 0.3 }); } },
    { id: 'doctor', say: say('doctor'), n: 130, cam: [14, -20, 4.6], slow: 0.001, do(S, k) { if (k === 0) S.go({ gE: [0.3, 0.03] }); if (k === 60) S.go({ gLx: [0.8, 0.02], gLy: [0, 0.02] }); } },
    { id: 'hears', n: 64, cam: [62, -41, 5.2], cut: 1, do(S, k) { if (k === 0) S.go({ kA: [0.3, 1], kLid: [0.9, 1] }); if (k === 12) S.go({ kLid: [0, 0.08], kLy: [0.2, 0.05], kUp: [1, 0.05] }); if (k === 30) S.go({ kA: [-0.7, 0.03], kLx: [-0.8, 0.05], kLy: [0, 0.05], kR: 0, kS: 0 }); } },
    /* he turns all the way round */
    { id: 'round', n: 150, lock: 1, cam: [26, -21, 2.9], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.go({ gA: [0.42, 0.0045], gE: [0.62, 0.006], gS: [0, 0.01], gLid: [0.08, 0.01], gLx: [0.8, 0.01], gLy: 0 }); S.to('light', 1, 0.003); } for (const [f, m] of [[20, 60], [44, 64], [68, 67], [98, 72]]) if (k === f) S.note(m, 0.5); if (k === 40) S.dust(0, 2, 6, 0.4); } },
    { id: 'crummy', say: say('crummy'), n: 120, cam: [6, -20, 5], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ gA: [0.42, 1], gSm: [0.1, 0.02] }); } },
    { id: 'gaze', n: 130, cam: [38, -24, 2.6], cut: 1, slow: 0.0012, do(S, k) { if (k === 0) S.go({ kA: [-0.8, 1], kSm: [0.1, 0.02], kLid: 0, kUp: 0, kBr: 0.6 }); if (k === 50) S.go({ gE: [0.75, 0.02], kSm: [0.3, 0.01] }); } },
    { id: 'me', say: say('me'), n: 96, cam: [6, -20, 5], cut: 1, do(S, k) { if (k === 0) S.go({ gLy: [0.6, 0.03], gLid: 0.25 }); if (k === 60) S.go({ gLy: [0, 0.03] }); } },
    { id: 'metoo', say: say('metoo'), n: 90, cam: [40, -28, 3], cut: 1, do(S, k) { if (k === 0) S.go({ kSm: [0.35, 0.03], kW: 0.6 }); } },
    { id: 'bye', say: say('bye'), n: 140, cam: [6, -20, 4.6], cut: 1, slow: 0.001, do(S, k) { if (k === 0) S.go({ gHx: [4, 0.05], gHy: [-14, 0.05], gLx: 0.8, gLid: 0.12, gLy: 0 }); if (k > 14 && k < 60 && [16, 24, 32, 48].includes(k)) { S.to('gHy', -17, 0.4); S.tone(300, 0.05, 'triangle', 0.06, 200); S.word(24, -34, 'knock', '#c79cff', 30, 10); } if ([19, 27, 35, 51].includes(k)) S.to('gHy', -12, 0.3); if (k === 90) S.go({ gE: [0.3, 0.04], gLy: 0.5, gHx: [0, 0.03], gHy: 0 }); } },
    { id: 'hello', say: say('hello'), n: 140, cam: [46, -27, 2.7], cut: 1, do(S, k) { if (k === 0) { S.go({ kUp: [1.4, 0.1], kBr: 0.2, kSm: [0.4, 0.06], kA: [-0.55, 0.05], gLy: 0, gLid: 0 }); } const u = ease(4, 16, k), w = sin(k * 0.3) * 3 * (1 - ease(70, 120, k)); S.hL = [-15 - 7 * u, -8 - 24 * u + w]; S.hR = [14 + 8 * u, -8 - 25 * u - w]; if (k === 70) S.go({ gE: [1, 0.06], gLid: 0 }); if (k === 139) S.hL = S.hR = null; } },
    { id: 'more', say: say('more'), n: 120, cam: [6, -20, 5], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.hL = S.hR = null; S.go({ gE: [0.8, 0.03], gSm: [0.6, 0.02], gLx: 0.8 }); } if (k === 70) S.go({ gJ: [0.3, 0.02] }); } },
    /* ---- one left ---- */
    { id: 'one', n: 110, cam: [40, -4, 5], cut: 1, do(S, k) { if (k === 0) { S.one = 1; S.go({ shake: [1, 0.05], gJ: 0, kUp: 0 }); S.flies = null; } if (k % 12 === 0) S.tone(200 + k % 24 * 4, 0.05, 'square', 0.02); } },
    { id: 'd1', say: say('d1'), n: 150, pic: 'two', do(S, k) { if (k === 0) { S.pt = 0; S.wave = 1; S.go({ dadShake: [0.4, 0.05], kA: [-0.42, 1], kB: [-0.2, 1], kLx: -0.3, kLy: [0.95, 1], kBr: 0, kSm: 0.1, kW: 0.3, kR: [-0.12, 1], gA: [0.55, 1], gLy: [0.8, 1], gLx: 0.6, gLid: 0, gSm: 0.1, gE: 0.7 }); } } },
    { id: 'd2', say: say('d2'), n: 140, pic: 'two', do(S, k) { if (k === 0) S.go({ dadShake: [0.8, 0.05], kSm: [0.5, 0.02], gSm: [0.5, 0.02] }); if (k === 90) S.go({ kLx: [-1, 0.05], kLy: [0.1, 0.05], gLx: 1, gLy: 0 }); } },
    { id: 'd3', say: say('d3'), n: 110, pic: 'two', do(S, k) { if (k === 0) S.go({ dadShake: [1.4, 0.1], kSm: 0.8, gSm: 0.8, kJ: [0.3, 0.03], kLy: 0.6, gLy: 0.6, gig: [0.3, 0.02] }); } },
    { id: 'what', say: say('what'), n: 70, pic: 'two', do(S, k) { if (k === 0) { S.wave = 0; S.go({ gLy: [-0.1, 0.06], gLx: 1, gE: [1.1, 0.08], dadShake: 0.2 }); } } },
    { id: 'never', say: say('never'), n: 110, pic: 'two', do(S, k) { if (k === 0) S.go({ kLy: [-0.1, 0.06], kUp: [1.2, 0.06], kA: [-0.6, 0.05], gig: [0.7, 0.05], kJ: 0.2 }); } },
    /* they can't stop. Every press is one more */
    { id: 'laugh', play: 1, cam: [38, -24, 2.6], cut: 1, slow: 0.004, do(S, k, press) {
      if (k === 0) { S.go({ gig: [0, 1], kA: [-0.7, 1], kB: [-0.6, 1], kR: 0, kJ: [1, 0.1], gJ: [1, 0.1], kO: 0.6, gO: 0.6, kSm: 1, gSm: 1, shake: 0.3, gA: [0.42, 1], kLy: 0, gLy: 0 }); S.ha = 0; S.wait = 0; } S.wait = press ? 0 : S.wait + 1; const q = S.haT == null ? 99 : S.t - S.haT, a = 0.3 + S.ha * 0.18;
      if (k > 10 && q > 9 && (press || S.wait > (S.ha ? 50 : 150))) { if (!press) S.wait = 10; S.haT = S.t; const i = S.ha++; S.word(i % 2 ? 4 : KX, i % 2 ? -52 - i * 2 : -78, laughs[i % 6], i % 2 ? '#d9b4ff' : '#ffe27a', 46, 11 + i); for (let j = 0; j < 3; j++) S.tone((i % 2 ? 620 : 400) + i * 26 - j * 40, 0.07, 'triangle', 0.05); F.B.haptic(8); }
      S.set('kR', sin(S.t * 0.5) * 0.08 * a); S.set('gR', sin(S.t * 0.55 + 1) * 0.12 * a); S.set('kLn', -0.05 + sin(S.t * 0.45) * 0.08 * a + ease(4, 6, S.ha) * 0.3); S.set('kO', 0.45 + 0.4 * abs(sin(S.t * 0.4))); S.set('gO', 0.45 + 0.4 * abs(sin(S.t * 0.43 + 1))); S.set('gUp', abs(sin(S.t * 0.4)) * 2.4 * a);
      if (S.ha < 6 && k > 20) S.tag = [38, -92, 'LAUGH']; return S.ha >= 6 && q > 18; } },
    { id: 'over', n: 34, lock: 1, cam: [38, -24, 2.6], do(S, k) { if (k === 0) { S.go({ gUp: 0 }); } S.set('kLn', 0.25 + ease(0, 22, k) * 1.2); S.set('gR', -ease(0, 22, k) * 1.3); if (k === 18) { S.dust(KX + 24, 4, 26, 2); S.dust(-20, 4, 20, 2); S.tone(90, 0.3, 'sine', 0.12, 50); F.B.shake(4); S.word(38, -60, 'FLUMP.', '#eef5ff', 40, 16); } } },
    { id: 'stars', n: 200, pic: 'stars', do(S, k) { if (k === 0) { S.pt = 0; S.go({ kLn: [0, 1], gR: [0, 1], kR: [0, 1], kB: [0, 1], laugh: [1, 1], kA: [-0.15, 1], gA: [0.1, 1], shake: 0 }); S.laughing = 1; } if (k % 26 === 4 && k < 150) S.word2 = 1; if (k === 150) { S.go({ laugh: [0, 0.01] }); } if (k === 196) S.laughing = 0; } },
    { id: 'out', n: 150, lock: 1, pic: 'stars', do(S, k) { if (k === 0) { S.laughing = 0; S.go({ kO: [0, 0.05], gO: [0, 0.05], kJ: [0, 0.03], gJ: [0, 0.03], kSm: 0.4, gSm: 0.4, kLy: [-0.3, 1], gLy: [-0.3, 1], kLx: 0, gLx: 0, kLid: 0, gLid: 0 }); } if (k === 16) S.lampF = 'last'; if (k === 48) { S.lampF = 'dead'; S.tone(500, 0.5, 'sine', 0.05, 120); } if (k === 104) S.go({ kLx: [-0.9, 0.1], gLx: [-0.9, 0.1], kUp: [1, 0.1] }); } },
    /* nineteen people have sat up */
    { id: 'pim', n: 70, lock: 1, cam: [-30, -20, 5], cut: 1, slow: 0.001, do(S, k) { if (k === 0) { S.fell = 0; S.kp = 'sit'; S.kX = 0; S.go({ gA: [-1.1, 1], kA: [-1.1, 1], kB: [-0.7, 1], kO: 0, gE: 1, gH: 0, kJ: 0, dawn: [1, 0.004] }); } if (k === 22) { S.woke[0] = S.t; S.note(67, 0.5); } } },
    { id: 'nineteen', n: 330, lock: 1, cam: [-262, -54, 0.73], slow: 0.0022, do(S, k) { for (let i = 1; i < 19; i++) if (k === 26 + i * 8 && S.woke[i] == null) { S.woke[i] = S.t; S.note([64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 72][i - 1], 0.34); } } },
    { id: 'end', n: 100, lock: 1, do(S, k) { S.out = 0.012; } }
  ];
  C.scene('20-hello', { name: 'THE END OF THE ROPE', rows: rows, steps: steps, draw: draw, after: after,
    init(S) {
      for (const n in START) S.set(n, START[n]); S.gone = {}; S.took = 0; S.woke = Array(19).fill(null); S.kp = 'walk'; S.sent = picks(); S.lampF = ''; S.pt = 0;
      S.lampOn = () => (S.lampF === 'dead' ? 0 : S.lampF === 'last' ? (S.t % 14 < 8 ? 1 : 0) : S.wave > 0 ? 0.75 + 0.25 * sin(S.t / 3) : S.took >= HEAP.length ? 0.4 + 0.6 * blink(S.t) : blink(S.t) * (0.55 + S.took / HEAP.length * 0.45)); S.played = () => { const L = S.flies ? S.flies.filter((f) => f.a > 0.01) : []; if (L.length) L[0].a = 0; };
    },
    tick(S, R, k) {
      S.pt++; if (S.pic) return; const kh = [S.v('kX') + S.v('kLn') * 34 + 12 * sin(S.v('kA')), -42], c = S.t % 170; if (c === 20 || c === 26) S.puff(kh[0], kh[1], S.v('kA') < 0 ? -1 : 1, 2); if (S.t % 210 === 90) S.puff(14 * sin(S.v('gA')), -13, sin(S.v('gA')), 2); if (S.laughing || R.id === 'laugh') if (S.t % 16 === 0) S.puff(kh[0], kh[1], -1, 2);
    },
    look: (S) => ({ took: S.took, card: S.card == null ? null : Math.round(S.card), ha: S.ha || 0, kx: Math.round(S.v('kX')), kind: S.sent.kind })
  });
})();
