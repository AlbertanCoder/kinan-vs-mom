/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-5 THE SLOOP RACE: Man-O-War Cay in the Abacos, afternoon, wind. Captain Ruth builds wooden
   boats by hand; hers is called NOT YET, because for eleven years everybody asked if she was finished. Five boats, one race, and Kinan is the ballast.
   The race is seen from behind the boat, so the picture leans when she leans: ◀ ▶ he runs out on the long board (the pry) against the wind, dark water ahead is wind
   that comes, ▼ under the boom at every turn. A flat boat is a fast boat. Leg 1: the gusts. Leg 2: the other side, a pelican who thinks he is crew, a borrowed wind.
   Leg 3: the wind falls asleep, all five boats side by side, and then the big one comes. Nobody can lose: a boat that tips over is pulled up again and goes on.
   One file holds the whole level: the data, the yard, the sea of the race (painted, not built of blocks), the boats, the wind, the tune. */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  /* the ground, column by column: [how many columns, first row, last row] */
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };
  run(6, -1); run(2, -1.5, -2); run(4, -2); run(2, -1.5, -1); run(21, -1);          /* 0 the dune, the yard */
  run(9, 0, 8); run(78, 8); run(18, 7.5, -1);                                        /* 35 down into the harbour; 58 the sea of the race; 122 the beach comes up */
  run(9, -1); run(2, -1.5, -2); run(5, -2); run(2, -1.5, -1); run(14, -1);          /* 140 the finish */

  KinanLevels.register({
    id: '12-5', world: 12, slot: 6, name: 'THE SLOOP RACE', theme: 305, up: 14, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 2, row: -2 }, goal: { col: 166, row: -2 }, s2checkpoints: [[2, -2], [50, -2], [127, -2]],
    solid: [[35, -1, 43, -1], [46, -1, 58, -1], [119, -1, 127, -1], [131, -1, 139, -1]],                              /* the long dock with its ladder hole; the dock at the finish with a gap for the dinghies */
    tiles: { shelf: [[16, -4], [17, -4], [18, -4], [20, -6], [21, -6], [22, -6], [31, -9], [32, -9], [33, -9], [34, -9], [128, -8], [129, -8], [130, -8]] },
    foes: [],
    candles: [
      [7, -3], [9, -4], [11, -3], [16, -5], [18, -5], [20, -7], [22, -7], [25, -4], [37, -2], [39, -3], [41, -3], [44, -4], [45, -4], [48, -3], [50, -2], [52, -3],
      [44, 1], [45, 3], [46, 5], [49, 6], [56, 6], [57, 4],
      [121, -2], [123, -3], [125, -3], [129, -4], [129, -6], [130, 2], [133, -3], [135, -3], [137, -2], [143, -2], [145, -3], [151, -4], [153, -4], [160, -2], [162, -3]
    ],
    goldenCandle: { col: 53, row: 6 },
    secrets: [{ kind: 'visible', col: 33, row: -10, prize: 'heart+candles' }, { kind: 'hidden', col: 53, row: 6, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 129, row: -9, prize: 'heart+candles' }],
    talk: [
      [3, 'MOM', 'Good morning! It is the afternoon, I know. I am on holiday. It is morning until I say so.'],
      [5, 'MOM', 'I will stay here. On land. In my chair. That is my whole plan.'],
      [12, 'KINAN', 'Good morning! Are you Captain Ruth?'],
      [13, 'CAPTAIN RUTH', 'Good morning! I am. This island has built wooden boats by hand since the 1880s. I have helped a little.'],
      [18, 'KINAN', 'Is this one finished?'],
      [19, 'CAPTAIN RUTH', 'Not yet. For eleven years they asked me that about my racing boat. So now it is her name: NOT YET.'],
      [24, 'CAPTAIN RUTH', 'Walk out on that plank until it is level. I am looking for somebody.', null, 'now'],
      [37, 'CAPTAIN RUTH', 'My first boat was called FINISHED. She is down there. I have learned something about names.'],
      [48, 'CAPTAIN RUTH', 'Five boats, one race. You are sitting on mine.'],
      [145, 'MOM', 'I was ballast. I was GOOD at it. I did not move once.'],
      [148, 'DAD', 'I asked her to be on my team. She said she would sit on it.'],
      [156, 'CAPTAIN RUTH', 'You want to sail it again? Kick the bell. The sea has time.'],
      [162, 'KINAN', 'Captain Ruth, when will the new boat be finished?'],
      [163, 'CAPTAIN RUTH', 'You know what I will say.']
    ],
    sea: {
      water: [[35, 0, 139, 14]], hide: [[35, -1, 58, -1], [119, -1, 139, -1]],
      folk: [[135, -2, 'zoe', { wave: true }], [148, -2, 'dad'], [157, -2, 'ruth', { wave: true }], [161, -2, 'desmond', { wave: true }], [151, -3, 'shad'], [153, -3, 'annie']],
      fish: [[46, 3, 'silver', 9], [54, 5, 'yellow', 6], [41, 2, 'blue', 5], [52, 2, 'striped', 5], [126, 4, 'silver', 9], [131, 3, 'yellow', 5]],
      grass: [[43, 46, 5, 12], [54, 57, 8, 16], [121, 125, 7, 14]], bubbles: [[56, 8, 260, 40], [124, 7, 260]],
      things: THINGS(),
      toys: [
        ['sloop-chair', { at: [5, 6], col: 5, end: 146 }],
        ['sloop-plank', { at: [27, 34], col: 30, ruth: [16, 25, 52] }],
        ['sloop-sail', { at: [128, 130], from: 128, to: 131 }],
        ['sloop-race', { at: [57, 121], dock: 59, from: 80, to: 98, land: 123, bell: 159, cup: 155 }],
        ['sloop-horn', { at: [159, 163], col: 163 }]
      ]
    }
  });

  /* ================================================================ SMALL HELPERS ================================================================ */
  if (!SEA) return;
  var T = 16, PIC = {}, INK = '#1b1a34';
  function cache(id, w, h, f) { return PIC[id] || (PIC[id] = SEA.canvas(w, h, f)); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function mod(a, n) { return ((a % n) + n) % n; }
  function soft(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  /* five boats full of thin slanting lines: the same brush, but steps that belong together become one stroke */
  var PEN = null, PENG = null;
  function pen(K) {
    if (PENG !== K.ctx) { PENG = K.ctx; PEN = quick(K.pen); } return PEN;
  }
  function quick(P0) {
    var P = Object.create(P0), g = P0.g;
    P.ln = function (c, x0, y0, x1, y1, ww) {
      ww = ww || 1; var dx = x1 - x0, dy = y1 - y0, n = Math.max(Math.abs(dx), Math.abs(dy), 1), k = ww > 1 ? ww / 2 : 0, w = Math.round(ww), flat = Math.abs(dx) >= Math.abs(dy), i, a, b, r = null, lo = 0, hi = 0; g.fillStyle = c;
      for (i = 0; i <= n; i++) { a = Math.round(x0 + dx * i / n - k); b = Math.round(y0 + dy * i / n - k); if (!flat) { var z = a; a = b; b = z; } if (b === r) { if (a < lo) lo = a; if (a > hi) hi = a; continue; } if (r !== null) { if (flat) g.fillRect(lo, r, hi - lo + w, w); else g.fillRect(r, lo, w, hi - lo + w); } r = b; lo = hi = a; }
      if (flat) g.fillRect(lo, r, hi - lo + w, w); else g.fillRect(r, lo, w, hi - lo + w);
    };
    P.poly = function (c, a) {
      var y0 = 1e9, y1 = -1e9, n = a.length, i, y, p0 = 0, Q0 = 0, from = 0, open = false; for (i = 1; i < n; i += 2) { if (a[i] < y0) y0 = a[i]; if (a[i] > y1) y1 = a[i]; } g.fillStyle = c;
      for (y = Math.floor(y0); y < y1; y++) {
        var m = y + 0.5, xs = [], one; for (i = 0; i < n; i += 2) { var b0 = a[i + 1], j = (i + 2) % n, b1 = a[j + 1]; if ((b0 <= m) !== (b1 <= m)) xs.push(a[i] + (m - b0) / (b1 - b0) * (a[j] - a[i])); }
        if (xs.length > 2) xs.sort(function (p, q) { return p - q; }); one = xs.length === 2; var p = one ? Math.round(Math.min(xs[0], xs[1])) : 0, q = one ? Math.round(Math.max(xs[0], xs[1])) : 0;
        if (open && one && p === p0 && q === Q0) continue; if (open) { g.fillRect(p0, from, Q0 - p0, y - from); open = false; }
        if (one) { if (q > p) { open = true; p0 = p; Q0 = q; from = y; } } else for (i = 0; i + 1 < xs.length; i += 2) { p = Math.round(xs[i]); q = Math.round(xs[i + 1]); if (q > p) g.fillRect(p, y, q - p, 1); }
      }
      if (open) g.fillRect(p0, from, Q0 - p0, y - from);
    };
    return P;
  }
  /* letters he can read on a phone: 5 x 7 dots, drawn a little bolder, a dark edge round them */
  var ABC = { A: 'EHHVHHH', B: 'UHHUHHU', C: 'EHGGGHE', D: 'UHHHHHU', E: 'VGGUGGV', F: 'VGGUGGG', G: 'EHGNHHE', H: 'HHHVHHH', I: 'E44444E', J: '72222IC', K: 'HIKOKIH', L: 'GGGGGGV', M: 'HRLLHHH', N: 'HPLLJHH', O: 'EHHHHHE', P: 'UHHUGGG', R: 'UHHUKIH', S: 'FGGE11U', T: 'V444444', U: 'HHHHHHE', V: 'HHHHHA4', W: 'HHHLLRH', Y: 'HHA4444', 0: 'EHJLPHE', 1: '4C4444E', 2: 'EH168GV', 3: 'U11E11U', 4: '26AIV22', 5: 'VGU11HE', 6: 'EGGUHHE', 7: 'V124444', 8: 'EHHEHHE', 9: 'EHHF11E', '.': '0000004', '!': '4444404' };
  function letters(P, s, x0, y0, c) { for (var i = 0; i < s.length; i++) { var f = ABC[s[i]]; if (!f) continue; for (var q = 0; q < 7; q++) { var b = parseInt(f[q], 32); for (var k = 0; k < 5; k++) if (b & (16 >> k)) P.R(c, x0 + i * 7 + k, y0 + q, 2, 1); } } }
  function word(K, s, mx, y, c, edge, big) { var w = s.length * 7 + 3, im = cache('w' + s + c + (edge || ''), w, 11, function (P) { if (edge !== 'no') [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 2], [0, 2]].forEach(function (d) { letters(P, s, 1 + d[0], 1 + d[1], INK); }); letters(P, s, 1, 1, c); }); big = big || 1; K.ctx.drawImage(im, Math.round(mx - w * big / 2), Math.round(y), w * big, 11 * big); }
  function key(K, m, x, y, st) {   /* a button as he sees it: J JUMP, L R D the cross; st 1: pressed */
    var P = pen(K), w = m === 'J' ? 36 : 20, X = Math.round(x - w / 2), Y = Math.round(y - 9), ink = m === 'J' ? '#1b1220' : '#fff6e0'; P.round(st > 0 ? '#fff6c0' : INK, X - 2, Y - 2, w + 4, 22); P.round(m === 'J' ? '#ffd052' : '#2a3470', X, Y + (st > 0 ? 1 : 0), w, 18); P.R('rgba(255,255,255,.28)', X + 1, Y + (st > 0 ? 1 : 0), w - 2, 2); x = Math.round(x); y = Math.round(y) + (st > 0 ? 1 : 0);
    if (m === 'J') word(K, 'JUMP', x + 1, y - 4, ink, 'no'); else if (m === 'R') P.poly(ink, [x - 4, y - 6, x + 6, y, x - 4, y + 6]); else if (m === 'L') P.poly(ink, [x + 4, y - 6, x - 6, y, x + 4, y + 6]); else P.poly(ink, [x - 6, y - 4, x + 6, y - 4, x, y + 6]);
  }
  function sheet(id, w, h, stops, tones) { return cache(id + w + 'x' + h, w, h, function (P) { P.fadeV(0, 0, w, h, stops, tones); }); }
  function pixels(P, rows, pal, x, y, s) { for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++) { var c = pal[rows[j][i]]; if (c) P.R(c, x + i * s, y + j * s, s, s); } }

  /* ================================================================ THE BOATS ====================================================================
     A sloop from behind, painted with every frame, so that she can lean: u is to the right, v is up, 0 0 is the middle of her waterline. h: how far the mast leans to
     the right (radians). boom -1..1: on which side the sail stands. up 0..1: how much of it is pulled up. full 0..1: wind in it. ------------------------------- */
  var SAIL = { cream: ['#fffaf0', '#fbeed6', '#f0dcba', '#dcc49e', '#b79c80'], coral: ['#fff2ea', '#ffd9cc', '#ffb8a4', '#ef9484', '#c86e6c'], green: ['#f6fbea', '#dff0cc', '#bfe0aa', '#98c48c', '#6f9c74'], blue: ['#f0f8ff', '#d2e6f8', '#aecfee', '#86aedb', '#6284b4'], yellow: ['#fffae0', '#fff0b4', '#ffe082', '#eec25c', '#c0934a'] };
  var FLEET = [
    { name: 'NOT YET', sail: 'cream', stripe: '#1fa3a3', hull: '#fffaf2' },
    { name: 'SORRY GRANDMA', sail: 'coral', stripe: '#e8506a', hull: '#fff4ee', helm: 'market', out: 'zoe', dot: '#ff7a68', lane: 118, v: 0.925 },
    { name: 'SNACK TIME', sail: 'green', stripe: '#3f8f5a', hull: '#f6f8ea', helm: 'desmond', out: 'pig', dot: '#8fd06a', lane: -128, v: 0.86 },
    { name: 'HER IDEA', sail: 'blue', stripe: '#3f6fc0', hull: '#f2f6ff', helm: 'dad', out: 'mom', dot: '#6fa8ff', lane: 214, v: 0.8 },
    { name: 'WE ARE WINNING', sail: 'yellow', stripe: '#e0a020', hull: '#fffbe8', helm: 'shad', out: 'annie', dot: '#ffd84a', lane: -222, v: 0.74 }
  ];
  var SNAIL = ['.....aaaa......', '....abbbba.....', '...abbccbba..d.', '...abcaacba..d.', '...abcbacbadd..', '...abbbbcbadeed', '....abbbbaddddd', '..dddddddddddd.', '.ddddddddddd...'];
  var CAT = ['k....k...', 'kk..kk...', 'kkkkkk...', 'kykkyk...', 'kkkkkk...', '.kkkkkk.k', '.kkkkkkk.', '.kkkkkk..'], DOG = ['.kk..kk..', 'kwwwwwwk.', 'kwkwwkwk.', '.wwkkww..', '..wwww...', '.wwwwwwk.', '.wwwkkw..', '.wwwwww..'];
  function sloop(K, P, cx, wy, s, b) {
    var h = b.h, C = Math.cos(h), N = Math.sin(h), F = b.f, S = SAIL[F.sail], lee = b.boom >= 0 ? 1 : -1, near = s > 0.5, up = b.up == null ? 1 : b.up, g = P.g;
    var X = function (u, v) { return cx + s * (u * C + v * N); }, Y = function (u, v) { return wy - s * (v * C - u * N); }, L = function (c, a, q, d, e, w) { P.ln(c, X(a, q), Y(a, q), X(d, e), Y(d, e), w || 1); };
    var G = function (c, a) { var o = []; for (var i = 0; i < a.length; i += 2) { o.push(X(a[i], a[i + 1]), Y(a[i], a[i + 1])); } P.poly(c, o); };
    /* what is under the water stays under the water */
    g.save(); g.beginPath(); g.rect(-600, -900, 3000, wy + 900 + Math.round(2 * s)); g.clip();
    /* the board (the pry) lies across her; its far half is behind the mast */
    /* the hull: a wineglass from behind, the deck runs away to the bow */
    G(INK, [-30, 27, -31, 20, -26, 9, -14, 1, -6, -8, -4, -20, 4, -20, 6, -8, 14, 1, 26, 9, 31, 20, 30, 27, 33, 32, 21, 43, 0, 51, -21, 43, -33, 32]);
    G(F.hull, [-28, 25, -29, 20, -24, 10, -12, 2, -4, -7, -3, -19, 3, -19, 4, -7, 12, 2, 24, 10, 29, 20, 28, 25]); G(P.lit(F.hull, -0.2), lee > 0 ? [0, 25, 0, -19, 3, -19, 4, -7, 12, 2, 24, 10, 29, 20, 28, 25] : [0, 25, 0, -19, -3, -19, -4, -7, -12, 2, -24, 10, -29, 20, -28, 25]);
    G(F.stripe, [-29, 21, -28.6, 18, 28.6, 18, 29, 21]); if (near) { L(P.lit(F.hull, -0.12), -20, 8, 20, 8, 1); G('#6a4430', [-1.8, 7.5, 1.8, 7.5, 2.4, -19, -2.4, -19]); G('#8a5c3e', [-1.8, 7.5, 0, 7.5, 0, -19, -2.4, -19]); }
    G('#c08a56', [-28, 25, -31, 32, -20, 42, 0, 49, 20, 42, 31, 32, 28, 25]); G('#e6bc84', [-25, 26, -27, 32, -18, 40, 0, 47, 18, 40, 27, 32, 25, 26]);
    if (near) { for (var i = -3; i <= 3; i++) L('#c99c66', i * 7, 26, i * 3.2, 44, 1); G('#5a3a34', [-14, 27, -12, 35, 12, 35, 14, 27]); G('#3a2430', [-12, 28, -10.5, 34, 10.5, 34, 12, 28]); L('#f4dcb0', -14, 27, 14, 27, 1); L('#fff6e6', -28, 25.5, 28, 25.5, 1); }
    else G('#5a3a34', [-13, 28, -11, 35, 11, 35, 13, 28]);
    if (b.name !== 0 && s > 0.42) { var n = F.name, tag = cache('n' + n, n.length * 4 + 1, 6, function (Q) { Q.text(n, 1, 0, '#2a3a5a', 1); }), k = Math.min(1, 50 / tag.width) * s; g.save(); g.translate(X(0, 13.5), Y(0, 13.5)); g.rotate(h); g.drawImage(tag, -tag.width * k / 2, -3 * k, tag.width * k, 6 * k); g.restore(); }
    g.restore();
    /* the mast and what holds it */
    var top = 134; if (near) { L('rgba(60,50,70,.55)', 0, 118, -29, 31, 1); L('rgba(60,50,70,.55)', 0, 118, 29, 31, 1); }
    if (up > 0.6 && b.jib !== 0) { var jb = lee * (10 + 14 * b.full); G(S[3], [0, 112 * up, jb, 58, lee * 2, 47]); G(S[1], [0, 108 * up, jb - lee * 2, 60, lee * 1.5, 52]); }
    L(INK, 0, 40, 0, top + 1, s > 0.7 ? 5 : s > 0.4 ? 3 : 2); L('#c98a50', 0, 40, 0, top, s > 0.7 ? 3 : 1); if (near) L('#f0c088', -0.8, 41, -0.8, top - 1, 1);
    /* the sail: boom, belly, seams, the light on it */
    var bx = b.boom * 80, by = 43 - (1 - Math.abs(b.boom)) * 9, hy = 52 + (top - 54) * up, f = b.full, wob = f < 0.35 ? Math.sin((b.t || 0) / 2.2) * 5 * (1 - f) : Math.sin((b.t || 0) / 17) * 0.8, bel = b.boom * 15 * f + wob, foot = 47, side = Math.max(0.12, Math.abs(b.boom)) * lee;
    if (up > 0.05) {
      var row = function (a, w0) { var q = [], j, m = near ? 7 : 4; for (j = 0; j <= m; j++) { var e = j / m, y = foot + (hy - foot) * e, edge = (1 - e) * bx + (e > 0.93 ? lee * 3 : 0) + Math.sin(e * Math.PI) * (bel + side * 9); q.push([edge * a + (a > 0 && a < 1 ? Math.sin(e * Math.PI) * bel * 0.35 * Math.sin(a * Math.PI) : 0) + lee * 1.5, y + (w0 || 0) - (1 - e) * a * (foot - by - 3)]); } return q; };
      var strip = function (c, a0, a1) { var p = row(a0), q = row(a1), o = [], j; for (j = 0; j < p.length; j++) o.push(p[j][0], p[j][1]); for (j = q.length - 1; j >= 0; j--) o.push(q[j][0], q[j][1]); G(c, o); };
      var e1 = row(1), o1 = [lee * 0.5, foot - 2, lee * 0.5, hy + 3]; for (i = e1.length - 1; i >= 0; i--) o1.push(e1[i][0] + lee * 2, e1[i][1] + (i ? 0 : -2)); G(INK, o1);
      var tone = near ? [3, 2, 1, 0, 0, 1, 2] : [2, 1, 0, 1], m = tone.length; for (i = 0; i < m; i++) strip(S[tone[i]], i / m, (i + 1) / m);
      if (near) { for (i = 1; i < 6; i++) { var r0 = row(0), r1 = row(1), e = i / 6; var pt = function (r) { var z = e * (r.length - 1), z0 = Math.floor(z), w = z - z0, A = r[z0], B = r[Math.min(r.length - 1, z0 + 1)]; return [A[0] + (B[0] - A[0]) * w, A[1] + (B[1] - A[1]) * w]; }, A0 = pt(r0), A1 = pt(r1); L('rgba(150,110,80,.30)', A0[0], A0[1], A1[0], A1[1] - 2 * (1 - e), 1); } }
      if (b.snail && up > 0.9 && Math.abs(b.boom) > 0.5) { var pal = { a: '#8a4a5a', b: '#f0a070', c: '#d87858', d: '#2f9a9a', e: '#ffffff' }, ox = (lee > 0 ? 16 : -40), z; for (var j2 = 0; j2 < SNAIL.length; j2++) for (var i2 = 0; i2 < 15; i2++) { z = pal[SNAIL[j2][i2]]; if (z) P.R(z, X(ox + bel * 0.7 + i2 * 1.7, 88 - j2 * 1.7), Y(ox + bel * 0.7 + i2 * 1.7, 88 - j2 * 1.7), 2, 2); } }
      else if (s > 0.2 && Math.abs(b.boom) > 0.5) { G(F.stripe, [lee * 4 + bel * 0.7, 84, lee * 22 + bel * 0.7, 80, lee * 22 + bel * 0.7, 74, lee * 4 + bel * 0.7, 78]); }
    } else if (near) { for (i = 0; i < 6; i++) { G(S[i % 2 ? 1 : 2], [i * 13 * b.boom, 47 + (i % 2), (i + 1) * 13 * b.boom, 47, (i + 1) * 13 * b.boom, 53 + (i % 2) * 2, i * 13 * b.boom, 54]); } }
    b.end = [X(bx, by), Y(bx, by)]; if (!b.noboom) spar(P, X, Y, b, bx, by, s);
    return { X: X, Y: Y, G: G, L: L };
  }
  function spar(P, X, Y, b, bx, by, s) { var w = s > 0.7 ? 5 : s > 0.4 ? 3 : 2, a = by - 45; P.ln(INK, X(0, 45), Y(0, 45), X(bx * 1.05, 45 + a * 1.05), Y(bx * 1.05, 45 + a * 1.05), w); P.ln('#b87844', X(0, 45), Y(0, 45), X(bx * 1.03, 45 + a * 1.03), Y(bx * 1.03, 45 + a * 1.03), Math.max(1, w - 2)); if (s > 0.7) P.ln('#e8b47a', X(0, 46), Y(0, 46), X(bx, by + 1), Y(bx, by + 1), 1); }
  /* the pry: a long board that sticks out to the side the wind comes from. at -1..1: which side it is out on */
  function pry(B, at, s) { var c = at * 43, a = c - 53, e = c + 53, r = function (u) { return 36 + Math.abs(u) * 0.035; }; B.G(INK, [a - 1, r(a) + 1.5, e + 1, r(e) + 1.5, e + 1, r(e) - 4.5, a - 1, r(a) - 4.5]); B.G('#a8683a', [a, r(a) - 0.5, e, r(e) - 0.5, e, r(e) - 3.5, a, r(a) - 3.5]); B.G('#f0c07c', [a, r(a) + 0.6, e, r(e) + 0.6, e, r(e) - 1.4, a, r(a) - 1.4]); if (s > 0.7) { for (var i = -40; i < 50; i += 14) B.L('#c88a4c', c + i, r(c + i) - 0.4, c + i + 7, r(c + i + 7) - 0.4, 1); [-1, 1].forEach(function (k) { B.L('#33405a', k * 26, 33, k * 26, 38.5, 2); B.L('#8fa0ba', k * 26 - 1, 33, k * 26 - 1, 38, 1); }); } B.G('#e8506a', at > 0 ? [e - 6, r(e) + 0.6, e, r(e) + 0.6, e, r(e) - 3.4, e - 6, r(e) - 3.4] : [a, r(a) + 0.6, a + 6, r(a) + 0.6, a + 6, r(a) - 3.4, a, r(a) - 3.4]); }
  /* somebody of another boat, small as the boat is far (feet at x y) */
  function crew(K, who, x, y, s, f, o) {
    var g = K.ctx, P = pen(K); g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    if (who === 'pig') { P.R(INK, -9, -11, 18, 9); P.R('#ffb0b8', -8, -10, 16, 7); P.R('#ffd0d4', -7, -10, 13, 2); P.R('#ff9a2e', -4, -11, 9, 9); P.R('#ffd08a', -4, -11, 9, 1); P.R('#ffb0b8', f * 8 - 3, -13, 7, 7); P.R('#f08898', f * 12 - 2, -10, 3, 3); P.R(INK, f * 9 - 1, -11, 1, 2); P.R('#f08898', f * 7 - 2, -15, 2, 3); P.R('#d87888', -6, -3, 2, 3); P.R('#d87888', 4, -3, 2, 3); }
    else { if (who === 'mom') seat(P, -1, -1, -f); K.person(who, K.camX, who === 'mom' ? -5 : 0, { f: f, wave: o && o.wave, hop: o && o.hop, talk: o && o.talk }); }
    g.restore();
  }
  function seat(P, x, y, f) { P.ln('#6a4038', x - 11, y, x + 7, y - 9, 2); P.ln('#6a4038', x + 10, y, x - 7, y - 9, 2); for (var i = 0; i < 9; i++) { var c = i % 3 === 1 ? '#ff8468' : '#fff8ea'; P.R(c, x - 9 + i * 1.8, y - 10, 2, 3); P.R(c, x + (f || 1) * (6 + i * 0.9), y - 10 - i * 1.6, 3, 2); } P.R('#6a4038', x - 11, y - 8, 20, 1); }

  /* ================================================================ THE COURSE ===================================================================
     Everything on it has a place d: dots along the way (one a frame when she sails well). SEC: from turn to turn; win: the side the wind comes from (-1 left).
     GUST: [from, how long, how strong]. 0.34 is the everyday wind; 1 wants him right at the end of the board; more than 1 wants more than him. -------------- */
  var SEC = [{ b: 1500, win: -1 }, { b: 2700, win: 1, mark: 1 }, { b: 4000, win: -1 }, { b: 5200, win: 1, mark: 1 }, { b: 9999, win: -1 }], FIN = 7560, BASE = 0.34, CALM = [5270, 5590];
  var GUST = [[270, 230, 0.68], [650, 250, 0.82], [1050, 280, 1], [1760, 200, 0.78], [2030, 190, 1.02], [2255, 95, 0.05], [2400, 210, 0.92], [3030, 230, 0.88], [3340, 130, 0.04], [3560, 270, 1.05], [4170, 170, 0.95], [4390, 110, 0.05], [4560, 190, 1.05], [4800, 100, 0.05], [4940, 170, 0.95], [CALM[0], CALM[1] - CALM[0], 0.03], [5620, 640, 1.02], [6320, 110, 0.45], [6470, 1010, 1.34]];
  SEC.forEach(function (s, i) { s.a = i ? SEC[i - 1].b : 0; s.H = i ? SEC[i - 1].H + SEC[i - 1].win * 470 : 900; });
  function secAt(d) { for (var i = 0; i < SEC.length; i++) if (d < SEC[i].b) return i; return SEC.length - 1; }
  function windAt(d) { var F = BASE; for (var i = 0; i < GUST.length; i++) { var q = GUST[i]; if (d > q[0] && d < q[0] + q[1]) { var r = soft((d - q[0]) / 34) * soft((q[0] + q[1] - d) / 34); F += (q[2] - F) * r; } } return F; }
  function seat01(F) { return clamp((F - 0.169) / 0.875, 0, 1.02); }   /* where on the board he is just right for this wind: 0 the mast, 1 the end */
  function ideal(F) { return 0.42 + 0.78 * Math.min(1.15, F); }
  var TRAIL = []; GUST.forEach(function (q) { if (q[2] < 0.5) return; for (var d = q[0] + 30; d < q[0] + q[1] - 20; d += 44) TRAIL.push([d, seat01(windAt(d))]); });

  /* ================================================================ THE PICTURE ==================================================================
     z: how far (1 is his own boat). A thing z away stands at hz + HC / z, and is 1 / z as big. What he sees is as wide as the picture; a turn moves it sideways. -- */
  var WLW = 0, DZ = 92, REACH = 84, PAN = 2820, SUNH = 760;
  var SKY = [[0, '#1f6cc8'], [0.55, '#2a86d8'], [0.8, '#46a6ea'], [0.88, '#74c6f2'], [0.95, '#b8e4ee'], [0.985, '#f6ecc8'], [1, '#ffe2a8']], WATER = [[0, '#bfeadf'], [0.02, '#86dcd6'], [0.09, '#41c6cb'], [0.22, '#1fa9c0'], [0.42, '#1689b2'], [1, '#0f5f94']];
  function wrap(a) { return mod(a + PAN / 2, PAN) - PAN / 2; }
  /* all round the horizon: cays with palms and little houses, the striped lighthouse of Hope Town, towers of cloud */
  function panorama(paper) {
    return cache('pan' + paper, PAN, 150, function (P, w, h) {
      var A = SEA.art, r = P.rnd(8), i, k, y = 148, puff = function (x, yy, s, c) { P.oval(c, x, yy, s, s * 0.72); };
      for (i = 0; i < 15; i++) { var x = i * w / 15 + r(120), n = 4 + Math.floor(r(5)), hh = 24 + r(58), base = y - 8 - r(16); for (var pass = 0; pass < 3; pass++) for (k = 0; k < n; k++) { var q = (k + 0.5) / n, s = (7 + r(9)) * (1 - Math.abs(q - 0.5)), top = Math.sin(q * Math.PI) * hh; for (var j = 0; j < 4; j++) puff(x + (q - 0.5) * n * 17 + pass * 3, base - top * j / 4 - (pass === 2 ? 3 : 0), s * (1.25 - j * 0.16), P.fade(['#b9cfe6', '#f4e4dc', '#fffaf0'][pass], paper ? 0.8 : 1)); } P.R(P.fade('#b9cfe6', 0.55), x - n * 10, base + 5, n * 20, 2); }
      for (i = 0; i < 40; i++) P.R('rgba(255,250,236,.55)', r(w), 60 + r(74), 20 + r(70), 1 + (i % 3 === 0));
      var cay = function (cx, ww, hh, c, houses, palms) { for (var a = 0; a < ww; a += 2) { var u = a / ww * 2 - 1, e = Math.pow(1 - u * u, 0.6) * hh * (0.72 + 0.28 * Math.sin(a / 9) * Math.sin(a / 23)); P.R(P.lit(c, -0.28), cx - ww / 2 + a, y - e, 2, e); P.R(c, cx - ww / 2 + a, y - e, 2, e * 0.6); P.R(P.lit(c, 0.3), cx - ww / 2 + a, y - e, 2, 1); } P.R('#fff0c8', cx - ww / 2 + 6, y - 2, ww - 12, 2); for (a = 0; a < palms; a++) { var px = cx - ww * 0.4 + (a + 0.5) / palms * ww * 0.8 + r(8); A.palm(P, px, y - hh * 0.4, 13 + r(9), r(-5, 5)); } for (a = 0; a < houses; a++) { px = cx - ww * 0.3 + a * ww * 0.6 / houses; var c2 = ['#ffb3a0', '#ffe08a', '#a8dfd0', '#fff6ea', '#b9d4f4'][a % 5]; P.R(P.lit(c2, -0.3), px - 1, y - 10, 12, 9); P.R(c2, px, y - 9, 10, 8); P.poly('#e4ecee', [px - 2, y - 9, px + 5, y - 14, px + 12, y - 9]); P.R('#3f7a8a', px + 2, y - 6, 2, 3); P.R('#3f7a8a', px + 6, y - 6, 2, 3); } };
      cay(330, 210, 13, '#4f9a72', 0, 7); cay(620, 90, 8, '#6aa88c', 0, 3); cay(1000, 330, 16, '#3f8f68', 9, 6); cay(1420, 120, 9, '#6aa88c', 0, 4); cay(1760, 250, 14, '#4f9a72', 4, 5); cay(2180, 80, 7, '#7ab49a', 0, 2); cay(2470, 270, 15, '#3f8f68', 6, 6);
      for (i = 0; i < 6; i++) P.poly(i % 2 ? '#fffaf0' : '#d8404e', [1812 - 5 + i * 0.4, y - 12 - i * 5, 1812 + 5 - i * 0.4, y - 12 - i * 5, 1812 + 4.6 - i * 0.4, y - 17 - i * 5, 1812 - 4.6 + i * 0.4, y - 17 - i * 5]); P.R('#fff0a0', 1809, y - 46, 6, 4); P.R('#8a2f3c', 1808, y - 49, 8, 3); P.R('#8a2f3c', 1808, y - 42, 8, 1);
      P.R('rgba(255,255,255,.7)', 0, y, w, 1); void h;
    });
  }
  function ripples(k, c) { return cache('rp' + k + c, 512, 7, function (P, w) { var r = P.rnd(k * 13 + c * 5 + 2), n = 16 - c * 2, i, q = [0.35, 0.6, 1, 1.7, 2.6][c]; for (i = 0; i < n; i++) { var x = i * w / n + r(w / n), l = (7 + r(16)) * q, y = 2 + Math.floor(r(3)); P.R('rgba(9,74,124,.34)', x + 2, y + (c > 1 ? 2 : 1), l, c > 2 ? 2 : 1); P.R('rgba(236,255,246,' + (0.42 + 0.1 * (i % 3)) + ')', x, y, l * 0.8, c > 2 ? 2 : 1); if (c > 1) P.R('rgba(236,255,246,.3)', x + l * 0.2, y - 1, l * 0.35, 1); } }); }

  /* the race is another world, and painting it for the first time takes a while. So it is painted ahead, one piece for each picture, while he is still on the land (and the rest under the cloth) */
  function ready(o, K) {
    var J = o.jobs, f, as = K.paper + ' ' + K.W; if (!J || o.jobsAs !== as) { o.jobsAs = as; J = o.jobs = []; f = function (n) { J.push(n); };
      f(function () { sheet('sky' + K.paper, K.W, 430, SKY, K.paper ? 70 : 24); }); f(function () { sheet('wat' + K.paper, K.W, 560, WATER, K.paper ? 70 : 24); }); f(function () { panorama(K.paper); });
      [0, 1, 2, 3, 4].forEach(function (c) { f(function () { for (var k = 0; k < 4; k++) ripples(k, c); }); }); ['bar', 'bar2', 'post', 'mail'].forEach(function (k) { f(function () { sightPic(k); }); });
      [1, 2, 3, 4].forEach(function (i) { f(function () { var q = paper4(i); sloop(K, q.pen, 210, 215, 0.7, { f: FLEET[i], h: 0.1, boom: 0.9, full: 0.6, up: 1, t: 0 }); }); f(function () { crew(K, FLEET[i].helm, -400, -400, 0.7, 1, { wave: true }); crew(K, FLEET[i].out, -400, -400, 0.7, 1, { wave: true }); }); });
    }
    if (J.length) J.shift()();
  }
  function scene(o, K) {
    var g = K.ctx, P = pen(K), W = K.W, H = K.H, cy = K.camY, t = K.t, paper = K.paper, lite = K.lite, i, k, x, y, z, tn = paper ? 70 : 24;
    var wl0 = WLW - cy, pitch = Math.sin(o.dist / 23) * (0.8 + o.v), hz0 = Math.round(82 + (wl0 - 196) * 0.6 + pitch), HC = wl0 - hz0, cx = K.X(o.bx), sh = cx - W / 2, bot = H + 6, yaw = o.yaw;
    var ZY = function (z) { return hz0 + HC / z; }, ZD = function (d) { return 1 + (d - o.dist) / DZ; }, SX = function (X, z, d) { return W / 2 + (sh + X) / z + (d == null ? 0 : SEC[secAt(d)].H - yaw); };
    g.save(); g.translate(0, cy);
    g.drawImage(sheet('sky' + paper, W, 430, SKY, tn), 0, hz0 - 430); var sx = W / 2 + wrap(SUNH - yaw);
    if (Math.abs(sx - W / 2) < W) { P.glow('#ffd890', sx, hz0 - 34, 110, 0.34); P.glow('#fff4c8', sx, hz0 - 34, 38, 0.8); P.disc('#fffbe4', sx, hz0 - 34, 12); }
    if (o.dark > 0.02) { P.R('rgba(28,52,110,' + (0.3 * o.dark).toFixed(3) + ')', 0, hz0 - 430, W, 430); }
    var pan = panorama(paper), px = Math.round(W / 2 - mod(yaw, PAN)); for (x = px - PAN; x < W; x += PAN) if (x + PAN > 0) g.drawImage(pan, x, hz0 - 148);
    /* the sea: bright over the bank, darker where it is deep; sand and grass on the ground shine through */
    g.drawImage(sheet('wat' + paper, W, 560, WATER, tn), 0, hz0);
    for (k = Math.floor((o.dist - 130) / 74); k < (o.dist + (lite ? 500 : 900)) / 74; k++) {
      var h1 = K.hash(k, 3) % 1000 / 1000, h2 = K.hash(k, 7) % 1000 / 1000, d = k * 74 + h1 * 40, rX = 90 + h2 * 150, rd = 26 + h1 * 40, sand = k % 3 !== 1, Xc = (h2 - 0.5) * 900 * (0.6 + h1), y0 = ZY(Math.max(0.12, ZD(d + rd))), y1 = Math.min(bot, ZY(Math.max(0.12, ZD(d - rd)))); if (y0 > bot) continue;
      for (y = Math.round(y0); y < y1; y += 2) { z = HC / (y + 1 - hz0); var f = ((z - 1) * DZ + o.dist - d) / rd, hw = Math.sqrt(Math.max(0, 1 - f * f)) * rX / z * (0.9 + 0.1 * Math.sin(k + y / 3)); if (hw > 2) { x = SX(Xc, z, d); P.R(sand ? 'rgba(176,255,226,.17)' : 'rgba(6,66,96,.15)', x - hw, y, hw * 2, 2); P.R(sand ? 'rgba(214,255,232,.15)' : 'rgba(6,66,96,.13)', x - hw * 0.6, y, hw * 1.2, 2); } }
    }
    /* the waves: rows of short lines that come nearer and grow */
    var stp = lite ? 44 : 22; for (k = Math.ceil((o.dist - 58) / stp); k < (o.dist + 1100) / stp; k++) { z = ZD(k * stp); if (z < 0.36 || z > 8 && k % 2) continue; var c = z > 5 ? 0 : z > 2.6 ? 1 : z > 1.35 ? 2 : z > 0.75 ? 3 : 4; y = Math.round(ZY(z) + Math.sin(k * 1.3 + t / 21) * 1.6 / z); if (y > bot) continue; var im = ripples(k & 3, c), off = Math.round(mod((K.hash(k, 1) % 512) + SX(0, z) - yaw * 1 + Math.sin(t / 40 + k) * 4 / z, 512)); g.globalAlpha = z > 6 ? 0.5 : 0.85; for (x = off - 512; x < W; x += 512) g.drawImage(im, x, y); } g.globalAlpha = 1;
    /* the sun's road */
    if (!lite) for (i = 0; i < 34; i++) { var q = i / 34; y = hz0 + 2 + q * q * (bot - hz0); var gl = Math.sin(t / 7 + i * 2.7); if (gl < -0.2) continue; var gw = (3 + q * 40) * (0.5 + 0.5 * gl); x = sx + Math.sin(t / 19 + i * 1.9) * (4 + q * 30); if (x > -60 && x < W + 60) P.R('rgba(255,246,206,' + (0.6 - q * 0.42) + ')', x - gw / 2, y, gw, q > 0.5 ? 2 : 1); }
    /* THE WIND: you cannot see it, but the water shows where it is. Dark and rough: a gust. Smooth and shining: nothing at all */
    GUST.forEach(function (q, n) { var a = q[0], b = q[0] + q[1]; if (b < o.dist - 50 || a > o.dist + 1000 || secAt(a) !== o.sec && !(o.tk && o.tk.f > 0 && secAt(a) === o.sec + 1) && secAt(a) !== o.sec) return; gust(o, K, P, q, n, { ZY: ZY, ZD: ZD, SX: SX, HC: HC, hz: hz0, bot: bot, W: W, lite: lite, t: t }); });
    /* candles that hang where a good sailor would be */
    TRAIL.forEach(function (q, n) { if (o.got[n] || q[0] < o.dist - 6 || q[0] > o.dist + 520 || secAt(q[0]) !== o.sec || o.tk && o.tk.f > 0) return; z = ZD(q[0]); x = SX(o.win * (8 + q[1] * REACH), z); y = ZY(z) - 58 / z + Math.sin(t / 14 + n) * 1.5 / z; candle(P, x, y, 1 / z, t + n * 7); });
    /* far to near: the buoys, the other boats, the finish */
    var list = []; SEC.forEach(function (s, n) { if (s.mark) list.push([s.b + 30, 'mark', s, n]); }); list.push([FIN, 'fin']); SIGHTS.forEach(function (q) { if (q[3] === o.sec || o.tk && o.tk.f > 0 && Math.abs(q[3] - o.sec) === 1) list.push([q[0], 'sight', q]); }); if (o.r) o.r.forEach(function (r) { list.push([r.d, 'boat', r]); });
    list.sort(function (a, b) { return b[0] - a[0]; }).forEach(function (q) {
      z = q[1] === 'boat' && q[0] < o.dist ? 1 - (o.dist - q[0]) / DZ * 0.27 : ZD(q[0]); if (z < 0.5 || z > 11) return; var s = 1 / z; if (q[1] === 'sight') return sight(o, K, P, q[2], z, SX, ZY);
      if (q[1] === 'boat') return rival(o, K, P, q[2], z, SX, ZY);
      if (q[1] === 'mark') { if (o.sec !== q[3]) return; x = W / 2 + (sh - q[2].win * 118) / z + SEC[q[3]].H - yaw; y = ZY(z) + Math.sin(t / 18) * 1.5 * s; buoy(P, x, y, s, t); return; }
      if (o.sec !== SEC.length - 1) return; finish(K, P, o, SX, y = ZY(z), z, s, t);
    });
    wildlife(o, K, P, cx, wl0, t); ours(o, K, P, cx, wl0, W, H, t);
    g.restore();
  }
  /* a patch of wind on the water, from the far end to the near one */
  function gust(o, K, P, q, n, V) {
    var F = q[2], calm = F < 0.2, a = q[0], b = q[0] + q[1], step = V.lite ? 3 : 2, y0 = Math.round(V.ZY(Math.max(0.3, V.ZD(b)))), y1 = Math.min(V.bot, V.ZY(Math.max(0.12, V.ZD(a)))), y, z, big = F > 1.2, half = big || calm ? 900 : 210 + (n * 37) % 60, X0 = big || calm ? 0 : ((n * 53) % 90 - 45);
    for (y = y0; y < y1; y += step) { z = V.HC / (y + 1 - V.hz); var d = (z - 1) * DZ + o.dist, e = Math.min(d - a, b - d); if (e <= 0) continue; var w = half * Math.sqrt(soft(e / 60)) * (0.92 + 0.08 * Math.sin(d / 9 + n)) / z, x = V.SX(X0, z, a); if (x + w < 0 || x - w > V.W) continue; P.R(calm ? 'rgba(206,248,240,.30)' : 'rgba(8,46,104,' + (big ? 0.42 : 0.2 + F * 0.16) + ')', x - w, y, w * 2, step); if (!calm) P.R('rgba(8,40,96,.16)', x - w * 0.72, y, w * 1.44, step); }
    var tex = calm ? 26 : V.lite ? 13 : 7, k; for (k = Math.ceil(Math.max(a, o.dist - 50) / tex); k * tex < Math.min(b, o.dist + (V.lite ? 420 : 760)); k++) {
      z = V.ZD(k * tex); if (z < 0.36) continue; y = V.ZY(z); if (y > V.bot) continue; var m = calm ? 2 : z > 3 ? 4 : 7, j; e = Math.min(k * tex - a, b - k * tex); w = half * Math.sqrt(soft(e / 60)); if (big || calm) w = Math.min(w, V.W * 0.6 * z);
      for (j = 0; j < m; j++) { var h = K.hash(k * 7 + j, n), X = X0 + ((h % 1000) / 500 - 1) * w * 0.94 - o.win * (V.t * 0.5 + h) % 60, l = (6 + h % 12) / z; x = V.SX(X, z, a); if (calm) P.R('rgba(255,255,246,.4)', x, y, l * 4, 1); else { P.R('rgba(6,30,84,.55)', x, y, l, z < 1.3 ? 2 : 1); P.R((h >> 3) % (F > 0.95 ? 3 : 7) === 0 ? 'rgba(255,255,255,.85)' : 'rgba(120,196,226,.45)', x + 1, y - 1, l * 0.6, z < 1 ? 2 : 1); } }
    }
  }
  function candle(P, x, y, s, t) { var w = Math.max(1, 4 * s), h = Math.max(2, 9 * s), f = Math.floor(t / 5) % 3; if (s > 0.4) P.glow('#ffdf80', x, y - h * 0.4, 11 * s, 0.5); P.R(INK, x - w / 2 - 1, y - 1, w + 2, h + 2); P.R('#ff9ab4', x - w / 2, y, w, h); P.R('#ffffff', x - w / 2, y + h * 0.3, w, Math.max(1, 1.6 * s)); P.R('#ffffff', x - w / 2, y + h * 0.7, w, Math.max(1, 1.6 * s)); P.oval('#ffb02e', x, y - 3 * s, 2 * s, (3 + f * 0.5) * s); P.oval('#fff4b0', x, y - 2.4 * s, 1 * s, 1.6 * s); }
  function buoy(P, x, y, s, t) { var X = function (a) { return x + a * s; }, Y = function (a) { return y - a * s; }, l = Math.sin(t / 21) * 3; P.oval('rgba(8,46,90,.3)', x, y + 2 * s, 24 * s, 4 * s); P.poly(INK, [X(-19), Y(0), X(-13), Y(23), X(13), Y(23), X(19), Y(0)]); P.poly('#ff7a3a', [X(-17), Y(1), X(-12), Y(22), X(12), Y(22), X(17), Y(1)]); P.poly('#fffaf0', [X(-15.6), Y(8), X(-14), Y(15), X(14), Y(15), X(15.6), Y(8)]); P.poly('rgba(255,255,255,.3)', [X(4), Y(1), X(4), Y(22), X(9), Y(22), X(12), Y(1)]); P.ln(INK, x, Y(22), X(l), Y(64), Math.max(1, 3 * s)); P.poly(INK, [X(l), Y(66), X(l + 27), Y(58), X(l), Y(47)]); P.poly('#ffd052', [X(l + 1), Y(64), X(l + 24), Y(58), X(l + 1), Y(49)]); P.R('#ffffff', X(-20), y - 1, 40 * s, Math.max(1, 2 * s)); }
  function finish(K, P, o, SX, y, z, s, t) {
    var xl = SX(-190, z), xr = SX(190, z), top = y - 128 * s, i, n = 17, col = ['#ff7a68', '#ffd052', '#35c4bc', '#f48aa8', '#fffaf0'];
    [[xl, 1], [xr, -1]].forEach(function (q) { P.oval('rgba(8,46,90,.3)', q[0], y + 2 * s, 26 * s, 4 * s); P.poly(INK, [q[0] - 22 * s, y - 14 * s, q[0] + 22 * s, y - 14 * s, q[0] + 16 * s, y + 1, q[0] - 16 * s, y + 1]); P.poly('#fffaf0', [q[0] - 20 * s, y - 13 * s, q[0] + 20 * s, y - 13 * s, q[0] + 15 * s, y, q[0] - 15 * s, y]); P.R('#e8506a', q[0] - 19 * s, y - 10 * s, 38 * s, Math.max(1, 3 * s)); P.ln(INK, q[0], y - 12 * s, q[0], top, Math.max(1, 4 * s)); P.ln('#ffd890', q[0], y - 12 * s, q[0], top, Math.max(1, 2 * s)); });
    crew(K, 'nia', xl + 9 * s, y - 13 * s, s, 1, { wave: true }); crew(K, 'sam', xr - 9 * s, y - 13 * s, s, -1, { wave: true });
    for (i = 0; i <= n; i++) { var f = i / n, x = xl + (xr - xl) * f, sag = Math.sin(f * Math.PI) * 18 * s; if (i < n) P.ln('#fff6e0', x, top + sag, xl + (xr - xl) * (i + 1) / n, top + Math.sin((i + 1) / n * Math.PI) * 18 * s, 1); if (i && i < n) P.poly(col[i % 5], [x - 6 * s, top + sag, x + 6 * s, top + sag, x + Math.sin(t / 9 + i) * 2 * s, top + sag + 13 * s]); }
  }
  /* what they sail past: [where, how far to the side, what, on which leg] */
  var SIGHTS = [[330, 290, 'bar', 0], [560, -330, 'post', 0], [860, 250, 'fisher', 0], [1180, -360, 'bar', 0], [1420, 320, 'post', 0], [1760, -300, 'bar2', 1], [2060, 330, 'turtle', 1], [2300, -330, 'post', 1], [2480, 340, 'bar', 1], [2830, 70, 'mail', 1], [3010, 330, 'turtle', 2], [3260, -340, 'bar2', 2], [3640, 300, 'post', 2], [3850, -360, 'bar', 2], [4240, 320, 'bar2', 3], [4500, -320, 'fisher', 3], [4780, 330, 'post', 3], [5010, -350, 'bar', 3], [5700, 360, 'bar2', 4], [6050, -370, 'post', 4], [6500, 370, 'bar', 4], [6900, -350, 'bar2', 4], [7250, 330, 'post', 4]];
  function sightPic(kind) {
    var A = SEA.art;
    return cache('sight' + kind, 260, 150, function (P, w) {
      var i, y = 140;
      if (kind === 'post') { P.oval('rgba(8,46,90,.3)', 130, y + 1, 22, 4); P.R(INK, 124, 62, 12, 78); P.R('#8f6b4a', 126, 63, 8, 77); P.R('#c09a70', 126, 63, 3, 77); P.R('#3f7a64', 126, 122, 8, 18); P.R(INK, 112, 72, 36, 24); P.R('#3f9a6a', 114, 74, 32, 20); P.R('#fff6e4', 116, 76, 28, 16); P.poly('#3f9a6a', [130, 78, 137, 85, 130, 91, 123, 85]); P.oval(INK, 131, 52, 11, 8); P.oval('#5a4a58', 131, 52, 10, 7); P.oval('#8a7482', 129, 50, 6, 4); P.R(INK, 138, 36, 5, 14); P.oval(INK, 141, 35, 5, 5); P.oval('#fff6e0', 141, 35, 4, 4); P.poly('#f0a050', [144, 35, 159, 41, 144, 40]); P.R(INK, 142, 34, 1, 2); P.R('#ffffff', 108, y - 1, 44, 2); }
      else if (kind === 'mail') { P.oval('rgba(8,46,90,.3)', 130, y + 2, 108, 6); P.poly(INK, [20, y - 38, 246, y - 34, 236, y + 2, 44, y + 2, 30, y - 8]); P.poly('#fff8ea', [23, y - 36, 243, y - 32, 238, y - 12, 33, y - 12]); P.poly('#3f7fb8', [34, y - 12, 238, y - 12, 235, y, 45, y]); P.R('#e8506a', 33, y - 14, 205, 3); P.text('MAIL', 52, y - 28, '#2b3a5a', 2); P.R(INK, 158, y - 82, 70, 48); P.R('#fff8ea', 160, y - 80, 66, 46); for (i = 0; i < 4; i++) { P.R(INK, 165 + i * 15, y - 74, 11, 11); P.R('#7fd0e8', 166 + i * 15, y - 73, 9, 9); } P.R('#e8506a', 154, y - 84, 78, 4); P.R(INK, 196, y - 104, 18, 21); P.R('#f8a03c', 198, y - 102, 14, 19); P.R('#fff4e0', 198, y - 97, 14, 5); P.R(INK, 90, y - 100, 4, 66); P.R('#8a6a4e', 91, y - 100, 2, 66); for (i = 0; i < 4; i++) P.box(['#c99a62', '#8fb8d8', '#d8ab72', '#e8a060'][i], 100 + i * 14, y - 48 - (i % 2) * 5, 12, 12, '#5a3a22'); P.R('#ffffff', 24, y, 214, 2); }
      else { var W = kind === 'bar' ? 112 : 84; P.oval('#7fe0d0', 130, y - 1, W + 14, 9); P.oval('#ffffff', 130, y - 3, W + 4, 8); P.oval('#dcb67c', 130, y - 5, W, 8); P.oval('#fff0c8', 130, y - 7, W - 3, 7); if (kind === 'bar') { A.palm(P, 104, y - 10, 92, -20); A.palm(P, 122, y - 11, 66, 16); P.oval('#2f7a4a', 150, y - 15, 17, 9); P.oval('#4aa866', 147, y - 18, 12, 6); P.ln('#9a7a5a', 170, y - 10, 200, y - 15, 3); } else { P.oval('#2f7a4a', 96, y - 14, 13, 8); P.oval('#4aa866', 93, y - 17, 9, 5); for (i = 0; i < 3; i++) { var x = 132 + i * 20, k = 34 + (i % 2) * 5; P.ln('#ff8a8a', x, y - 11, x, y - 26, 1); P.ln('#ff8a8a', x + 3, y - 11, x + 3, y - 26, 1); P.oval('#d85a70', x + 1, y - 29, 8, 5); P.oval('#ff9aa4', x, y - 30, 7, 4); P.ln('#ff9aa4', x + 6, y - 31, x + 9, y - k - 5, 2); P.R('#ff9aa4', x + 8, y - k - 8, 4, 3); P.R(INK, x + 12, y - k - 7, 2, 2); } } }
      void w;
    });
  }
  function sight(o, K, P, q, z, SX, ZY) {
    var t = K.t, kind = q[2], s = 1 / z, x = W2(K) + (SX(q[1], z) - W2(K)) + SEC[q[3]].H - o.yaw, y = ZY(z), g = K.ctx, im, A = SEA.art; if (x < -260 * s || x > K.W + 260 * s) return;
    if (kind === 'turtle') { var b = Math.sin(t / 26) * 2 * s; P.oval('rgba(8,46,90,.25)', x, y + 3 * s, 26 * s, 4 * s); P.oval(INK, x, y - 2 * s + b, 17 * s, 8 * s); P.oval('#7a8a4a', x, y - 2 * s + b, 15.5 * s, 7 * s); P.oval('#a8b46a', x - 3 * s, y - 4 * s + b, 9 * s, 3.4 * s); P.oval(INK, x + 21 * s, y - 5 * s + b, 6 * s, 4.6 * s); P.oval('#c8c884', x + 21 * s, y - 5 * s + b, 5 * s, 3.6 * s); P.R(INK, x + 23 * s, y - 7 * s + b, 1.6 * s, 1.6 * s); P.R('rgba(255,255,255,.8)', x - 24 * s, y + 3 * s + b * 0.3, 48 * s, Math.max(1, 1.6 * s)); return; }
    if (kind === 'fisher') { y += Math.sin(t / 21) * 1.4 * s; P.oval('rgba(8,46,90,.28)', x, y + 3 * s, 40 * s, 5 * s); crew(K, 'fisher', x - 6 * s, y - 4 * s, s, x < K.W / 2 ? 1 : -1, { wave: true }); P.poly(INK, [x - 36 * s, y - 14 * s, x + 38 * s, y - 14 * s, x + 28 * s, y + 3 * s, x - 26 * s, y + 3 * s]); P.poly('#ff8468', [x - 33 * s, y - 12 * s, x + 35 * s, y - 12 * s, x + 26 * s, y + 1 * s, x - 24 * s, y + 1 * s]); P.R('#fff6e4', x - 33 * s, y - 12 * s, 68 * s, 3 * s); P.ln('#6a4a34', x + 4 * s, y - 24 * s, x + 44 * s, y - 52 * s, Math.max(1, 1.6 * s)); P.ln('rgba(255,255,255,.7)', x + 44 * s, y - 52 * s, x + 50 * s, y + 2 * s, 1); return; }
    im = sightPic(kind);
    g.save(); g.imageSmoothingEnabled = false; g.drawImage(im, Math.round(x - 130 * s + (kind === 'mail' ? Math.sin(t / 60) * 3 * s : 0)), Math.round(y - 140 * s), Math.round(260 * s), Math.round(150 * s)); g.restore();
  }
  function W2(K) { return K.W / 2; }
  /* flying fish beside her, gulls over the sail */
  function wildlife(o, K, P, cx, wl, t) {
    var k = Math.floor(o.dist / 340), u = (o.dist - k * 340) / 74, d = k % 2 ? 1 : -1, i; if (k > 0 && u < 1.4 && o.v > 0.5 && !o.tk) for (i = 0; i < 4; i++) { var a = u - i * 0.12; if (a < 0 || a > 1) continue; var x = cx + d * (70 + a * 170 + i * 9), y = wl + 26 + i * 7 - Math.sin(a * Math.PI) * (34 + i * 5); P.poly(INK, [x - d * 8, y - 2, x + d * 6, y - 3, x + d * 8, y, x + d * 5, y + 2, x - d * 6, y + 2, x - d * 11, y + 4, x - d * 9, y]); P.poly('#7fd0f0', [x - d * 7, y - 1, x + d * 5, y - 2, x + d * 7, y, x + d * 5, y + 1, x - d * 6, y + 1]); P.R('#f4ffff', x - 4, y + 1, 8, 1); P.poly('rgba(220,248,255,.9)', [x + d * 3, y - 1, x - d * 5, y - 9 + (t >> 1) % 2 * 2, x - d * 3, y]); if (a < 0.1 || a > 0.9) { P.R('#ffffff', x - 4, wl + 26 + i * 7, 3, 3); P.R('#ffffff', x + 3, wl + 23 + i * 7, 2, 4); } }
    for (i = 0; i < 3; i++) { var gx = mod(i * 190 + t * (0.4 + i * 0.1) - o.yaw * 0.5, K.W + 80) - 40, gy = 50 + i * 13 + Math.sin(t / 50 + i * 2) * 8, w = Math.sin(t / 7 + i * 2) * 3; P.ln('#4a5a78', gx - 7, gy - 2 - w, gx, gy + 1, 2); P.ln('#4a5a78', gx, gy + 1, gx + 7, gy - 2 - w, 2); P.ln('#ffffff', gx - 6, gy - 3 - w, gx, gy, 1); P.ln('#ffffff', gx, gy, gx + 6, gy - 3 - w, 1); }
  }
  /* the sheet each of the other boats is painted on; kept from race to race */
  var OWN = []; function paper4(i) { if (!OWN[i]) { OWN[i] = {}; OWN[i].im = SEA.canvas(420, 330, function (p) { OWN[i].pen = quick(p); }); } return OWN[i]; }
  /* another boat: she sails, leans, waves */
  function rival(o, K, P, r, z, SX, ZY) {
    var s = 0.98 / z, x = SX(r.x * (z < 1 ? 1 + (1 / z - 1) * 1.3 : 1), z) + r.yaw - o.yaw, y = ZY(z) + Math.sin(K.t / 16 + r.i * 2) * 1.6 * s, t = K.t, F = FLEET[r.i], win = r.win; if (x < -130 * s || x > K.W + 130 * s) return;
    P.oval('rgba(8,46,90,.28)', x - win * 16 * s, y + 4 * s, 52 * s, 5 * s); for (var i = 0; i < 6; i++) { var a = (i + (t * r.v * 0.12) % 1) * 7; P.R('rgba(255,255,255,' + (0.7 - i * 0.1) * Math.min(1, r.v) + ')', x - (22 + a) * s, y + a * 0.35 * s, 9 * s, Math.max(1, 2 * s)); P.R('rgba(255,255,255,' + (0.7 - i * 0.1) * Math.min(1, r.v) + ')', x + (13 + a) * s, y + a * 0.35 * s, 9 * s, Math.max(1, 2 * s)); }
    var b = { f: F, h: r.h, boom: r.boom, full: r.full, up: r.up, t: t + r.i * 9 }, key = Math.round(s * 40), im = r.im, every = K.lite ? 3 : 2, X, Y, B;
    /* she is painted on a sheet of her own, and only every second picture: four boats would cost more than all the sea */
    if (!im) { var own = paper4(r.i); r.im = im = own.im; r.pen = own.pen; r.n = -1; } X = Math.round(x); Y = Math.round(y);
    if (r.n < 0 || r.key !== key || r.n >= every) { r.pen.g.clearRect(0, 0, 420, 330); r.B = sloop(K, r.pen, 210, 215, s, b); pry(r.B, r.pry, s); r.key = key; r.n = r.n < 0 ? r.i % 2 : 0; r.pp = r.p; } r.n++;
    K.ctx.drawImage(im, X - 210, Y - 215); B = { X: function (u, v) { return X - 210 + r.B.X(u, v); }, Y: function (u, v) { return Y - 215 + r.B.Y(u, v); } };
    crew(K, F.helm, B.X(-win * 11, 31), B.Y(-win * 11, 31), s, win < 0 ? -1 : 1, { wave: r.wave > 0 }); var u = win * r.p * REACH; crew(K, F.out, B.X(u, 40), B.Y(u, 40), s, win < 0 ? 1 : -1, { wave: r.wave > 0 });
    P.R('rgba(255,255,255,.9)', x - 30 * s, y, 60 * s, Math.max(1, 2 * s)); P.R('rgba(200,250,240,.6)', x - 25 * s, y + 2 * s, 50 * s, Math.max(1, 2 * s)); r.sx = x; r.sy = y - 150 * s;
  }
  /* NOT YET, and everybody on her except Kinan (the game draws him, on top) */
  function ours(o, K, P, cx, wl, W, H, t) {
    var lee = -o.win, y = Math.round(wl + o.bob), v = o.v, i, h = o.th * Math.PI / 180 * -o.win, a; o.h = h;
    P.oval('rgba(6,44,92,.30)', cx + lee * (22 + o.th * 0.5), y + 6, 62, 7); P.oval('rgba(6,44,92,.22)', cx + lee * (40 + o.th), y + 10, 60, 6);
    /* the wake: white water behind her, wider and wider, down to the picture's foot */
    for (i = 0; i < 13; i++) { a = (i + (o.dist / 9) % 1) / 13; var ww = 16 + a * a * 120, yy = y + 3 + a * a * (H - y + 30), al = (1 - a) * Math.min(1, v * 1.1), th = 1 + a * 4; if (yy > H + 6) break; P.R('rgba(255,255,255,' + 0.75 * al + ')', cx - ww - 10 * a, yy, 12 + a * 24, th); P.R('rgba(255,255,255,' + 0.75 * al + ')', cx + ww - 4, yy, 12 + a * 24, th); P.R('rgba(190,250,240,' + 0.5 * al + ')', cx - ww * 0.6 + Math.sin(i * 2.4 + Math.floor(o.dist / 9)) * 9, yy + 2, ww * 1.1, th); if (i % 2) P.R('rgba(255,255,255,' + 0.55 * al + ')', cx - ww * 0.3 + Math.sin(i * 5) * 12, yy + 1, ww * 0.5, th * 0.7); }
    var b = o.b = { f: FLEET[0], h: h, boom: o.boom, full: o.full, up: o.up, t: t, snail: true, noboom: false }, B, g = K.ctx;
    if (o.tip) { g.save(); g.globalAlpha = 0.3; g.beginPath(); g.rect(-50, y + 5, W + 100, 500); g.clip(); sloop(K, P, cx, y, 1, b); g.restore(); g.save(); g.beginPath(); g.rect(-50, -500, W + 100, y + 505); g.clip(); B = o.B = sloop(K, P, cx, y, 1, b); g.restore(); } else B = o.B = sloop(K, P, cx, y, 1, b);
    /* the ropes: from the boom to her stern; from the mast to his hands */
    P.ln('#f4e6c8', b.end[0] - (b.end[0] - B.X(0, 45)) * 0.18, b.end[1], B.X(0, 29), B.Y(0, 29), 1);
    pixels(P, DOG, { k: '#2e2420', w: '#f7f3ec' }, B.X(lee * 17, 46) - 4, B.Y(lee * 17, 46) - 5, 1); if (!o.catHelm) pixels(P, CAT, { k: '#1c1a26', y: '#ffd84a' }, B.X(-lee * 9, 48) - 4, B.Y(-lee * 9, 48) - 6, 1);
    pry(B, o.pry, 1);
    if (o.guide != null && !o.tk && !o.tip) { var gu = o.win * (8 + o.guide * REACH) - o.win * 8, gx = B.X(gu, 41), gy = B.Y(gu, 41), pu = Math.sin(t / 8) * 0.25 + 0.6; P.glow('#ffd84a', gx, gy, 16, pu); P.oval('#fff2a0', gx - 4, gy, 3, 1.4); P.oval('#fff2a0', gx + 4, gy, 3, 1.4); P.poly('#ffd84a', [gx - 5, gy - 38 + Math.sin(t / 8) * 2, gx + 5, gy - 38 + Math.sin(t / 8) * 2, gx, gy - 32 + Math.sin(t / 8) * 2]); }
    /* Captain Ruth at the tiller. She looks at her ballast, not at the way */
    if (o.tip) { var a2 = Math.abs(h), rx = cx + lee * (22 * Math.sin(a2) - 26 * Math.cos(a2)); K.person('ruth', K.camX + rx, y - 26 * Math.sin(a2) - 27 * Math.cos(a2), { f: o.win < 0 ? -1 : 1 }); }
    else { var ru = o.ruth > 0 ? o.win * (lerp(-10, 58, soft(o.ruth))) : lee * 12, rv = o.ruth > 0.1 ? 40 : 30; P.ln('#8a5a34', B.X(0, 27), B.Y(0, 27), B.X(lee * 9, 38), B.Y(lee * 9, 38), 2); K.person('ruth', K.camX + B.X(ru, rv), B.Y(ru, rv), { f: o.win < 0 ? -1 : 1, hop: o.st === 'fin' ? (t % 40) / 40 : 0 }); if (o.catHelm) pixels(P, CAT, { k: '#1c1a26', y: '#ffd84a' }, B.X(lee * 10, 40) - 5, B.Y(lee * 10, 40) - 7, 1); }
    /* her cup of tea stands on the edge of the cockpit: it is the best instrument on board */
    if (!o.tip) { var tx = B.X(-lee * 20 + o.slide, 34), ty = B.Y(-lee * 20 + o.slide, 34); P.R(INK, tx - 4, ty - 7, 8, 8); P.R('#ffffff', tx - 3, ty - 6, 6, 6); P.R('#e8506a', tx - 3, ty - 3, 6, 1); P.R(INK, tx + 4, ty - 5, 2, 4); if (o.tea > 0.1) P.R('#b8682e', tx - 3, ty - 6, 6, 1); if (o.tea > 0.1 && t % 40 < 26) P.R('rgba(255,255,255,.7)', tx - 1 + Math.sin(t / 7) * 1.5, ty - 11 - (t % 40) / 6, 1, 2); }
    if (o.pel) pelican(P, o, B, t);
    if (o.st === 'anchor' || o.st === 'crab') anchorRope(o, K, P, B, t);
    if (o.up < 1 && o.st === 'hoist') P.ln('#fff2d0', B.X(-1, 132), B.Y(-1, 132), B.X(-14, 62 + o.heave * 0.7), B.Y(-14, 62 + o.heave * 0.7), 1);
    if (o.st === 'go' && !o.tk && !o.hang && !o.tip && o.p > 0.25) P.ln('#fff2d0', B.X(0, 100), B.Y(0, 100), B.X(o.win * (o.p * REACH - 5), 53 + o.jy), B.Y(o.win * (o.p * REACH - 5), 53 + o.jy), 1);
    if (o.flatN > 200) dolphins(P, o, cx, y, W, t);
  }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function anchorRope(o, K, P, B, t) {
    var hx = B.X(-14, 60 - o.heave * 0.7), hy = B.Y(-14, 60 - o.heave * 0.7), x = B.X(-20 - o.rope * 14, 58 + o.rope * 26), y = B.Y(-20 - o.rope * 14, 58 + o.rope * 26); P.ln('#fff2d0', hx, hy, B.X(-12, 50), B.Y(-12, 50), 1);
    if (o.st === 'anchor') { P.ln('#fff2d0', B.X(-12, 51), B.Y(-12, 51), x, y, 1); P.oval('rgba(255,255,255,.7)', x, y, 5 + (t >> 3) % 3, 2); P.oval('#2fb0bc', x, y, 3, 1); }
    else { var up = Math.min(1, o.ct / 22), cy = B.Y(-26, 46 + up * 14), ax = B.X(-26, 0); P.R(INK, ax - 1, cy - 14, 4, 16); P.R('#8fa0ba', ax, cy - 13, 2, 14); P.ln('#8fa0ba', ax + 1, cy + 1, ax - 7, cy - 4, 2); P.ln('#8fa0ba', ax + 1, cy + 1, ax + 9, cy - 4, 2); K.ctx.save(); var fall = Math.max(0, o.ct - 96); K.crab(K.camX + ax + 2 - fall * 0.7, cy - 14 + fall * fall * 0.06 - fall * 0.8, t, '#ff8a4a', 1); K.ctx.restore(); }
    for (var i = 0; i < Math.round((1 - o.rope) * 5); i++) { P.oval(INK, B.X(-24, 38), B.Y(-24, 38) - i * 2, 7, 2.4); P.oval('#f4dcb0', B.X(-24, 38), B.Y(-24, 38) - i * 2, 6, 1.6); }
  }
  /* he sits on the end of the board. He had a big lunch */
  function pelican(P, o, B, t) {
    var q = o.pel, f = q.s === 'sit' ? 0 : 1 - Math.min(1, q.t / 60), u = o.win * 88, x = B.X(u, 40) + (q.s === 'sit' ? 0 : q.s === 'come' ? o.win * f * 260 : o.win * q.t * 3), y = B.Y(u, 40) - (q.s === 'sit' ? 0 : q.s === 'come' ? f * f * 130 : q.t * 1.3 + q.t * q.t * 0.01), k = o.win < 0 ? 1 : -1, X = function (a) { return x + a * k; };
    if (q.s !== 'sit') { var w = Math.sin(t / 4) * 9; P.poly(INK, [X(-4), y - 9, X(-22), y - 13 - w, X(-26), y - 10 - w, X(-6), y - 4]); P.poly('#9a7a68', [X(-4), y - 8, X(-21), y - 12 - w, X(-6), y - 5]); P.poly(INK, [X(2), y - 9, X(18), y - 15 - w, X(22), y - 12 - w, X(4), y - 4]); P.poly('#c8a890', [X(2), y - 8, X(18), y - 14 - w, X(4), y - 5]); }
    P.oval(INK, x, y - 7, 10, 7); P.oval('#a8866e', x, y - 7, 9, 6); P.oval('#d8bca4', X(1), y - 9, 6, 3); P.poly('#6a5048', [X(-6), y - 7, X(-13), y - 4, X(-5), y - 4]); P.ln(INK, X(6), y - 10, X(8), y - 19, 5); P.ln('#fff6e0', X(6), y - 10, X(8), y - 19, 3); P.oval(INK, X(9), y - 21, 4, 4); P.oval('#fff6e0', X(9), y - 21, 3, 3); P.R('#ffd052', X(7) - 1, y - 24, 3, 1); P.R(INK, X(10), y - 22, 1, 1); var s = q.s === 'sit' && t % 170 < 24 ? 2 : 0; P.poly(INK, [X(11), y - 23, X(26), y - 17 + s, X(25), y - 14 + s, X(11), y - 15 + s]); P.poly('#ffb060', [X(11), y - 21, X(25), y - 17 + s, X(11), y - 18]); P.poly('#ff8a5a', [X(11), y - 18, X(24), y - 16 + s, X(12), y - 15 + s]); P.R('#e88a4a', x - 3, y - 1, 2, 2); P.R('#e88a4a', x + 2, y - 1, 2, 2);
  }
  /* they come when a boat runs flat for a while */
  function dolphins(P, o, cx, wl, W, t) { var n = o.flatN - 200; [[-1, 0, 132], [1, 34, 146], [-1, 52, 168]].forEach(function (q) { var a = ((n + 150 - q[1]) % 104) / 52; if (n + 150 - q[1] < 150 && n < 60 || a > 1) return; var x = cx + q[0] * q[2] + (a - 0.5) * 26, y = wl - 6 - Math.sin(a * Math.PI) * 38, r = (a - 0.5) * 2.2, C = Math.cos(r), N = Math.sin(r), f = function (c, l) { var z = []; for (var i = 0; i < l.length; i += 2) z.push(x + l[i] * C + l[i + 1] * N, y + l[i] * N - l[i + 1] * C); P.poly(c, z); }; if (a < 0.12 || a > 0.88) { for (var i = 0; i < 7; i++) P.R('#ffffff', x + (i - 3) * 5, wl - 8 - (i * 7) % 11, 2, 3); } P.clip(-400, -900, 2400, wl + 898, function () { f(INK, [-19, -1, -26, 5, -27, -6, -18, -3, -6, -7, 8, -6, 17, -2, 23, 0, 17, 4, 8, 7, 3, 8, -2, 13, -4, 7, -12, 4]); f('#5a86a8', [-18, -1, -24, 3, -25, -4, -17, -2, -6, -5, 8, -4, 16, -1, 21, 0, 16, 3, 8, 6, 2, 7, -2, 11, -3, 6, -12, 3]); f('#d8ecf0', [-10, -3, 0, -5, 9, -4, 15, -1, 8, 0, -2, -1]); P.R(INK, x + 13 * C, y + 13 * N - 1, 1, 1); }); }); }

  /* ================================================================ THE RACE =====================================================================
     wait (he is still on the dock) > anchor > crab > hoist > go > fin > done. A piece of sailcloth is pulled over the picture whenever the place changes (wipe).
     th: how far she leans away from the wind, in degrees; p: where on the board he stands (0 the mast, 1 the end). ------------------------------------------ */
  var RUTHS = /* CAPTAIN RUTH says */ { slam: ['That was the boom. It is called the boom because of the sound.', 'He looks like my washing.', 'The boom has met you before. You could say good morning.'], bath: ['Come in when the dark water ends. Or have a bath. You decide.', 'The board is not a diving board. I can see why you ask.'], tip: ['This is not bad sailing. This is slow swimming.', 'The sail was thirsty. It happens. Pull!'] };
  var LINES = [   /* [where, who, what, 1: how to do it: at once, over any joke]: a line is said for about a second every fifteen letters, and they are set so that each has its time */
    [24, 'CAPTAIN RUTH', 'The wind pushes, she leans. Run out on the board and hold her flat!', 1], [232, 'CAPTAIN RUTH', 'Dark water is wind. Be out there BEFORE it is here.', 1],
    [530, 'CAPTAIN RUTH', 'I have not lost a race since 1998.'], [560, 'KINAN', 'What happened in 1998?'], [590, 'CAPTAIN RUTH', 'I sneezed.'],
    [930, 'KINAN', 'How am I doing?'], [950, 'CAPTAIN RUTH', function (o) { return o.tea > 0.6 ? 'My tea is still in the cup. That is the only prize I give.' : 'My tea is in my shoe. We will practise.'; }],
    [1246, 'CAPTAIN RUTH', 'Now we turn. The boom comes over, and it does not look. When I call: DOWN!', 1],
    [1640, 'KINAN', 'Why is there a snail on the sail?'], [1670, 'CAPTAIN RUTH', 'He has never lost a race. He has also never been in one.'],
    [2235, 'CAPTAIN RUTH', 'No wind here. Come in, or meet the fish!', 1], [2400, 'KINAN', 'The mail boat is in the way!'], [2430, 'CAPTAIN RUTH', 'It is always in the way. We turn before it.'],
    [2850, 'KINAN', 'There is a pelican on our board!'], [2880, 'CAPTAIN RUTH', 'He had a big lunch. Stand further in. He thinks he is crew.'],
    [3300, 'DAD', 'Sorry, Kinan! We are only borrowing your wind!'], [3330, 'MOM', 'Do not say anything, Kinan. This chair is EXCELLENT ballast.'],
    [3670, 'KINAN', 'You never look where we are going.'], [3700, 'CAPTAIN RUTH', 'The island has not moved since 1998. I look at my ballast.'],
    [4100, 'ANNIE', 'We are winning! It says so on the boat!'], [4560, 'DESMOND', 'Good afternoon! The pig wanted to come. He asked very nicely.'],
    [5290, 'CAPTAIN RUTH', 'The wind has gone to sleep. Everybody waits. Quietly.'], [5385, 'DAD', 'What do you call a boat with a hole in the bottom? A SINK!'],
    [5470, 'KINAN', '...Everybody heard that, Dad.'], [5510, 'CAPTAIN RUTH', 'The wind heard it too. It is coming to complain. LOOK.'],
    [6000, 'ZOE', 'Good afternoon, Grandma! See you at the finish! I will be the one in front!'],
    [6440, 'CAPTAIN RUTH', 'That is a LOT of wind. Move over.'], [6540, 'KINAN', 'Who is steering?!'], [6580, 'CAPTAIN RUTH', 'The cat. He has a calm face.'], [7120, 'CAPTAIN RUTH', 'Hold on, ballast! This is the good part!']
  ];
  var PLACE = [null,
    ['1ST', /* CAPTAIN RUTH says */ 'First! The last time I lost was 1998. It still is. ...You may touch the snail.', 'ZOE', 'I was THIS close, Grandma! Good race, Kinan!'],
    ['2ND', /* CAPTAIN RUTH says */ 'Second! I had forgotten what that feels like. It is very restful.', 'ZOE', 'I won against my GRANDMA! ...She let me have the wind for one minute. In my whole life.'],
    ['3RD', /* CAPTAIN RUTH says */ 'Third. There is a cup for third. It is a real cup. You can drink tea from it.', 'KINAN', 'It is a good cup.'],
    ['4TH', /* CAPTAIN RUTH says */ 'Fourth! Nobody remembers who was fourth. So nobody will ask you to make a speech.', 'KINAN', 'That is the best prize of all.'],
    ['5TH', /* CAPTAIN RUTH says */ 'Fifth! The others sailed for two minutes. We sailed the longest. More sea for the same money.', 'KINAN', 'I feel like I won something.']];
  function fresh(o) {
    o.dist = 0; o.kept = false; o.v = 0; o.th = 0; o.om = 0; o.p = 0; o.pv = 0; o.win = -1; o.boom = 0.96; o.pry = -1; o.yaw = SEC[0].H; o.sec = 0; o.tk = null; o.F = BASE; o.up = 0; o.full = 0; o.rope = 1; o.heave = 0; o.pull = 0; o.ct = 0; o.hang = null; o.tip = null; o.pel = null; o.ruth = 0; o.catHelm = false; o.tea = 1; o.slide = 0; o.flatN = 0; o.flat = 1; o.jy = 0; o.jv = 0; o.bob = 0; o.help = 0; o.lazy = 0; o.dark = 0; o.eye = null; o.guide = null; o.said = {}; o.got = {}; o.sp = []; o.wind = []; o.grace = 0; o.wet = 0; o.place = 5; o.fin = 0; o.big = null; o.h = 0; o.duck = false; o.stat = { slam: 0, duck: 0, tip: 0, bath: 0, flat: 0, n: 0, got: 0 };
    o.r = FLEET.slice(1).map(function (F, i) { return { i: i + 1, d: [46, 34, 52, 24][i], v: 0, x: F.lane, h: 0, boom: 0.95, pry: -1, win: -1, p: 0, up: 0, full: 0, yaw: SEC[0].H, tk: 0, wave: 0, sec: 0, fin: 0, F: BASE }; });
  }
  function told(o, id) { if (o.said[id]) return false; o.said[id] = 1; return true; }
  function tell(o, K, kind) { var l = RUTHS[kind], n = o.said[kind] = (o.said[kind] || 0) + 1; if (n <= l.length) K.say('CAPTAIN RUTH', l[n - 1], 3.2); }
  function big(o, s, c, t) { o.big = { s: s, c: c || '#ffffff', t: t || 70, n: t || 70 }; }
  function spray(o, x, y, n, v, c) { if (o.sp.length > 90) return; for (var i = 0; i < n; i++) { o.sn = (o.sn || 0) + 1; var a = (o.sn * 97 % 100) / 100, b = (o.sn * 57 % 100) / 100; o.sp.push({ x: x + (a - 0.5) * 14, y: y, vx: (a - 0.5) * 2.6 * v, vy: -(0.8 + b * 1.7) * v, t: 0, s: b > 0.6 ? 2 : 1, c: c || (a > 0.4 ? '#ffffff' : '#c8f8f0') }); } }

  SEA.toy('sloop-race', {
    build: function (d, base, K) { var o = { dock: (base + d.dock) * T, x0: (base + d.from) * T, x1: (base + d.to) * T, land: (base + d.land) * T, bell: (base + d.bell) * T + 8, cup: (base + d.cup) * T, st: 'wait', wipe: 0, next: null, was: false, held: 0, best: 9, amb: 0, on: false, ring: 0 }; if (K.S.def) K.S.def.song = 'sloop race'; o.bellO = { x: o.bell, y: -38 }; fresh(o); o.bx = o.x0; return o; },
    pre: function (o, K) { if (o.climb) { K.P.s2climb = null; o.climb = false; } if (o.rope2) { K.P.s2rope = null; o.rope2 = false; } if (o.swam) { K.P.s2swim = false; o.swam = false; } },
    move: function (o, K, left, right, hold) {
      var I = K.input, q = K.q; o.dir = (right ? 1 : 0) - (left ? 1 : 0); o.duck = q.hy > 0; o.press = false; if (!o.on && !o.wipe) return false;
      if (I.jumpBuf > 0) o.press = true; o.held = hold ? o.held + 1 : 0; I.jumpBuf = 0; I.fireBuf = 0; K.P.vy = 0; if (o.wipe && !o.on) K.P.vx = 0; return true;
    },
    tick: function (o, K) {
      var P = K.P; o.amb++; if (P.dead) return;
      if (!o.on && !o.wipe && o.st === 'wait' && K.cx() > o.dock && K.cx() < o.x1) { o.wipe = 1; o.next = 'race'; cloth(K); }
      if (o.ring > 0) o.ring--; if (o.st === 'done' && !o.wipe && !o.on && K.kicked(o.bellO, 34, 44) && !(o.ring > 0)) { o.ring = 90; K.snd.bell(523); o.wipe = 1; o.next = 'again'; cloth(K); }
      if (o.wipe) { o.wipe++; if (o.wipe === 34) change(o, K); if (o.wipe > 96) o.wipe = 0; }
      if (o.on) { race(o, K); K.L.xcast = [['cat1', 0], ['cat2', 0], ['dog1', 0]].map(function (q) { return { who: q[0], x: P.x, dx: 0, y: 9999, o: {} }; }); } else if (K.L.xcast) K.L.xcast = null;   /* (his pets sit in the boat and are painted there: they do not walk behind him as well) */
      K.bodies().forEach(function (b) { if (b.sl == null) b.sl = b.y0; b.y0 = o.on ? 9999 : b.sl; });   /* the sea of the race is painted: the real one steps aside, or its blue would lie over the boats that are near */
      tune(o, K);
    },
    mid: function (o, K) { var under = hidden(o); if (!o.on || under) ready(o, K); if (under && o.wipe !== 58) return; if (o.on) return scene(o, K); shoreSide(o, K); },
    front: function (o, K) {
      if (!o.on || hidden(o)) return; var P = pen(K), cy = K.camY, g = K.ctx, t = K.t, i; g.save(); g.translate(0, cy); var wl = Math.round(WLW - cy + o.bob), cx = K.X(o.bx), lee = -o.win;
      if (o.tk && o.b && Math.abs(o.boom) < 0.9) spar(P, o.B.X, o.B.Y, o.b, o.boom * 80, 43 - (1 - Math.abs(o.boom)) * 9, 1);
      /* white water along her side: the lower she lies, the more of it */
      var v = o.v, lean = clamp(o.th / 40, 0, 1); for (i = 0; i < 9; i++) { var a = (i / 9 + (o.dist * 0.05) % 0.111) , s = Math.sin(i * 3 + t / 5) * 1.5; P.R('rgba(255,255,255,.92)', cx - 33 + i * 7.4, wl + 1 + s * 0.4, 8, 2); P.R('rgba(178,246,236,.8)', cx - 30 + i * 7, wl + 3 + s * 0.6, 7, 2); if (lean > 0.2) P.R('rgba(255,255,255,.85)', cx + lee * (18 + i * 4.4), wl - lean * 9 + s + Math.abs(i - 4) * 0.8, 6, 3); void a; }
      for (i = 0; i < 7; i++) { var k = i * 6 + (o.dist * 1.4 % 6), y = wl + 1 + k * 0.42; P.R('rgba(255,255,255,' + (0.95 - i * 0.12) * Math.min(1, v * 1.2) + ')', cx - 32 - k, y, 7, 2); P.R('rgba(255,255,255,' + (0.95 - i * 0.12) * Math.min(1, v * 1.2) + ')', cx + 26 + k, y, 7, 2); }
      for (i = 0; i < o.sp.length; i++) { var q = o.sp[i]; P.R(q.c, cx + q.x, wl + q.y, q.s, q.s); }
      if (o.F > 0.6 && !K.lite) for (i = 0; i < 7; i++) { var z = K.hash(i, 5) % 1000, w = K.W + 160, sp = 5 + z % 4, px = mod(z * 3 + t * sp, w), py = 44 + z % 96 + Math.sin(px / 44 + i) * 6, x = o.win < 0 ? px - 80 : K.W + 80 - px; P.R('rgba(255,255,255,' + 0.34 * Math.min(1, o.F) + ')', x, py, 26 + z % 20, 1); P.R('rgba(255,255,255,' + 0.2 * Math.min(1, o.F) + ')', x + (o.win < 0 ? -14 : 18), py + 1, 20, 1); }
      if (o.st === 'fin') for (i = 0; i < 60; i++) { var h = K.hash(i, 9), fx = mod(h * 7 + Math.sin(t / 20 + i) * 14, K.W), fy = mod(h % 300 + t * (0.7 + (h % 7) * 0.1), 300) - 40; P.R(['#ff7a68', '#ffd052', '#35c4bc', '#f48aa8', '#ffffff', '#8fd06a'][i % 6], fx, fy, 3, (t + i) % 12 < 6 ? 3 : 1); }
      g.restore();
    },
    over: function (o, K) { var g = K.ctx; g.save(); g.translate(0, K.camY); if (o.on) board(o, K); if (o.wipe) wipe(o, K); g.restore(); },
    cam: function (o, K, want) { return o.on ? WLW - 196 : K.swim() ? null : Math.min(want, -188); },
    again: function (o, K) { if (o.st === 'done') { o.on = false; o.wipe = 0; return; } fresh(o); o.st = 'wait'; o.on = false; o.wipe = 0; if (K.L) K.L.xcast = null; },
    state: function (o) {
      var ah = windAt(o.dist + 14 * Math.max(0.5, o.v)) - (o.pel && o.pel.s === 'sit' ? 0.3 : 0) - (o.ruth > 0.5 ? 0.34 : 0); return { st: o.st, on: o.on, tips: o.stat.tip, wipe: o.wipe, dist: Math.round(o.dist), v: +o.v.toFixed(2), F: +o.F.toFixed(2), th: Math.round(o.th), p: +o.p.toFixed(2), want: +seat01(ah).toFixed(2), win: o.win, sec: o.sec, duck: !!(o.tk && o.tk.f > -20 && o.tk.f < 72), tk: o.tk ? o.tk.f : null, tip: !!o.tip, hang: !!o.hang, place: o.st === 'fin' || o.st === 'done' ? o.place : placeNow(o), tea: +o.tea.toFixed(2), stat: o.stat, r: o.r.map(function (r) { return Math.round(r.d - o.dist); }), best: o.best };
    }
  });
  function placeNow(o) { var n = 1; o.r.forEach(function (r) { if (r.d > o.dist) n++; }); return n; }
  function change(o, K) {   /* under the cloth */
    if (o.next === 'shore') { o.on = false; o.st = 'done'; K.P.x = o.land; K.P.y = -T - K.P.h; K.P.vx = 0; K.P.face = 1; K.P.onGround = true; prize(o, K); return; }
    var re = o.next === 'again'; fresh(o); o.on = true; o.bx = re ? o.x1 : o.x0; o.st = re ? 'hoist' : 'anchor'; if (re) o.rope = 0; K.P.vx = 0;
    if (!re) K.now('CAPTAIN RUTH', 'Sails down, anchors down. Now pull! Hand over hand!', 3); else K.now('CAPTAIN RUTH', 'Again! I like you. Pull up the sail.', 2.4);
  }
  function prize(o, K) {
    var q = PLACE[o.place], n = [0, 20, 14, 10, 8, 8][o.place]; o.best = Math.min(o.best, o.place); K.candles(n); if (o.place === 1) K.prize('heart', o.land + 70, -40); K.say('CAPTAIN RUTH', q[1], 4); K.say(q[2], q[3], 3.2);
    if (o.tea > 0.55 && told(o, 'tea')) { K.say('CAPTAIN RUTH', 'And there is still tea in my cup! That is five more candles.', 2.8); K.candles(5); }
  }

  /* one frame of it */
  function race(o, K) {
    var P = K.P, k = K.tough, easy = !!k.soft, hard = !!k.more, t = K.t, wl = WLW, i; o.bob = Math.sin(o.dist / 23 + 1) * (1 + o.v * 0.9) + Math.sin(t / 31) * 0.8; if (o.heave > 0) o.heave--; if (o.grace > 0) o.grace--; if (o.big && --o.big.t <= 0) o.big = null;
    if (o.st === 'anchor' || o.st === 'hoist') {
      var auto = o.held > 8 && o.held % (easy ? 14 : 20) === 0, go = o.press && o.heave < 6 || auto; o.lazy = o.press || auto ? 0 : (o.lazy || 0) + 1; if (o.lazy > 330 && o.lazy % 24 === 0) { go = true; if (told(o, 'lazy')) K.say('CAPTAIN RUTH', 'You watch, I pull. Next year we change places.', 2.6); } if (o.wipe && o.wipe < 60) go = false;
      if (go) { o.pull++; o.heave = 13; P.anim = (P.anim || 0) + 0.5; K.haptic(6); K.noise(0.08, { filter: 'bandpass', freq: 500 + (o.pull % 2) * 180, vol: 0.1 }); K.tone(hz(43 + o.pull % 12), 0.09, { wave: 'pluck', vol: 0.09 }); if (o.st === 'anchor') { o.rope -= easy ? 0.13 : 0.1; o.dist += 0.9; } else { o.up = Math.min(1, o.up + (easy ? 0.12 : 0.09)); K.noise(0.12, { filter: 'highpass', freq: 2200, vol: 0.05 }); } }
      if (o.st === 'anchor' && o.rope <= 0.001) { o.rope = 0; o.st = 'crab'; o.ct = 0; K.say('CAPTAIN RUTH', 'Herbert holds on to my anchor every year. Good afternoon, Herbert!', 3.4); spray(o, -20, -44, 10, 1); }
      if (o.st === 'hoist' && o.up >= 1) { o.st = 'go'; big(o, 'GO!', '#ffe27a', 60); K.snd.bell(660); K.noise(0.5, { filter: 'lowpass', freq: 500, vol: 0.22 }); K.tone(90, 0.3, { type: 'sine', slide: 50, vol: 0.2 }); K.haptic(20); o.om = 0.55; }
    }
    if (o.st === 'crab' && ++o.ct > 150) { o.st = 'hoist'; K.now('CAPTAIN RUTH', 'Now the sail! Pull!', 2); }
    if (o.st === 'crab' && o.ct === 112) { K.snd.splash && K.snd.splash(0.4); }
    var sail = o.st === 'go' || o.st === 'fin'; o.full += ((sail ? clamp(o.F * 1.25, 0, 1) : 0) - o.full) * 0.06;
    /* the wind here and now */
    var F = sail ? windAt(o.dist) : 0.2; if (o.tk && o.tk.f > 6 && o.tk.f < 92) F = 0.08; if (o.st === 'fin') F = 0.36; if (o.grace > 0) F = Math.min(F, 0.5); if (sail && o.dist < 40) F = Math.min(F, BASE); o.F += (F - o.F) * 0.09;
    for (i = 0; i < LINES.length; i++) if (o.st === 'go' && o.dist >= LINES[i][0] && o.dist < LINES[i][0] + 60 && told(o, 'l' + i)) (LINES[i][3] ? K.now : K.say)(LINES[i][1], typeof LINES[i][2] === 'string' ? LINES[i][2] : LINES[i][2](o), 2.4);
    if (o.st === 'go') turns(o, K, easy); crewEvents(o, K);
    /* where he stands */
    var out = o.dir * o.win, free = sail && !o.tip && !o.hang && !(o.tk && o.tk.f >= 0 && o.tk.f < 84); if (o.st === 'fin') { out = 0; o.p += (0.02 - o.p) * 0.05; }
    if (free) { var sl = o.th > 0 ? o.th / 70 : 0, max = 0.0225 * (out > 0 ? 1 - sl : 1 + sl * 0.6); if (o.duck) max *= 0.35; o.pv += (out * max - o.pv) * 0.24; o.p = clamp(o.p + o.pv - (o.th > 24 ? (o.th - 24) * 0.0004 : 0), -0.24, o.ruth > 0.3 ? 1.06 : 1.02); if (o.ruth > 0.3) o.p = Math.max(o.p, -0.2); }
    else if (sail && !o.hang) { o.pv = 0; o.p += clamp(0.02 - o.p, -0.03, 0.03); }
    if (free && o.press && o.jy === 0) { o.jv = 3.5; o.jy = 0.01; K.SFX && K.SFX.jump && K.SFX.jump(); }
    if (o.jy > 0) { o.jy += o.jv; o.jv -= 0.3; if (o.jy <= 0) { o.jy = 0; o.om -= 0.3 * Math.max(0, o.p); K.noise(0.07, { filter: 'lowpass', freq: 300, vol: 0.12 }); K.haptic(8); } }
    /* how she leans: the wind pushes, he holds against it, she herself wants to stand up */
    if (!o.tip) {
      var W = 0.875 * o.p * (o.jy > 0 ? 0.25 : 1) + 0.169 * Math.min(1, o.F / 0.22) + (o.pel && o.pel.s === 'sit' ? 0.3 : 0) + (o.ruth > 0 ? 0.34 * o.ruth : 0), m = o.F * (1 - 0.42 * o.help) - W; if (m < 0 && o.th < -3) m *= easy ? 0.4 : hard ? 1 : 0.7; if (o.hang) m = o.F - 0.1; if (!sail) m = 0;
      o.om += 0.127 * (easy ? 0.62 : hard ? 1.12 : 1) * (1 - 0.5 * o.help) * m * Math.cos(o.th * 0.017) * 1 - 0.00162 * o.th - (0.03 + 0.07 * o.help) * o.om + Math.sin(o.dist / 23) * 0.004 * o.v; o.th += o.om;
      if (o.th < -11) { o.om += (-11 - o.th) * 0.022 - o.om * 0.12; if (o.p > 0.62 && o.th < -14.5 && !(o.wet > 0) && !o.pel) { o.wet = easy ? 420 : 240; o.stat.bath++; K.snd.splash ? K.snd.splash(1) : 0; K.haptic(14); spray(o, o.win * o.p * REACH, 0, 26, 1.5); K.pop(K.cx() - 14, P.y - 12, 'COLD!', 50, '#c8f8ff'); if (o.stat.bath < 3 && !(o.pel)) tell(o, K, 'bath'); o.v *= easy ? 0.85 : 0.75; } }
      if (o.th > 56 && !easy) tipOver(o, K); if (easy) { o.th = Math.min(o.th, 46); }
    } else tipped(o, K, easy);
    if (o.wet > 0) { o.wet--; if (o.wet % 9 === 0 && o.wet > (easy ? 270 : 90)) spray(o, o.win * o.p * REACH, -44, 1, 0.3, '#c8f8ff'); }
    /* flat is fast */
    o.flat = clamp(1 - (Math.abs(o.th - 3) - 7) / 20, 0, 1); if (o.st === 'go') { o.stat.n++; o.stat.flat += o.flat; }
    if (o.flat > 0.9 && o.v > 0.6 && o.st === 'go') o.flatN = Math.min(420, o.flatN + 1); else if (o.flat < 0.7) o.flatN = 0; if (o.flatN === 420) o.flatN = 211;
    var vt = o.st === 'go' ? ideal(o.F) * (0.5 + 0.5 * o.flat) : o.st === 'fin' ? 0.3 : 0; if (o.tk && o.tk.f > 0 && o.tk.f < 90) vt = 0.62; if (o.tip) vt = 0.2; o.v += (vt - o.v) * (o.tip ? 0.06 : 0.022); if (o.help > 0) o.help = Math.max(0, o.help - (o.flat > 0.8 && o.stat.tip < 3 ? 0.0004 : 0)); if (sail) o.dist += o.v;
    o.slide += ((-o.win) * clamp(o.th - 12, 0, 30) * 0.3 - o.slide) * 0.06; if (o.th > 27 || o.tip) { o.tea = Math.max(0, o.tea - (o.tip ? 0.02 : 0.004)); if (o.tea > 0.05 && t % 6 === 0) spray(o, o.win * 20 + o.slide, -36, 1, 0.3, '#b8682e'); }
    if (o.v > 0.75 && t % 9 === 0) spray(o, (t % 18 ? -1 : 1) * 32, -2, 2, 0.7 + o.v * 0.5); if (sail && Math.sin(o.dist / 23) > 0.97 && o.v > 0.6 && t % 3 === 0) { spray(o, -30, -8, 3, 1.1 * o.v); spray(o, 30, -8, 3, 1.1 * o.v); }
    o.dark = (o.dark || 0) + ((o.st === 'go' && o.dist > CALM[1] - 60 && o.dist < FIN - 260 ? 1 : 0) - (o.dark || 0)) * 0.012;
    o.sp = o.sp.filter(function (q) { q.x += q.vx; q.y += q.vy; q.vy += 0.13; return ++q.t < 46 && q.y < 26; });
    /* the candles on the way */
    if (o.st === 'go') TRAIL.forEach(function (q, n) { if (!o.got[n] && Math.abs(q[0] - o.dist) < 7 && Math.abs(q[1] - o.p) < (easy ? 0.26 : 0.19) && !o.tip) { o.got[n] = 1; o.stat.got++; K.candles(1); spray(o, o.win * o.p * REACH, -58, 5, 0.8, '#ffe27a'); } });
    others(o, K, easy, hard);
    /* the shaft of the finish */
    if (o.st === 'go' && o.dist >= FIN) { o.place = 1; o.r.forEach(function (r) { if (r.fin || r.d > o.dist) o.place++; }); o.st = 'fin'; o.fin = 0; big(o, PLACE[o.place][0] + '!', o.place === 1 ? '#ffd052' : '#ffffff', 200); [0, 1, 2, 3].forEach(function (n) { K.tone(hz([67, 71, 74, 79][n]), 0.5, { wave: 'bell', vol: 0.1, at: n * 0.13 }); K.tone(hz([55, 59, 62, 67][n]), 0.5, { wave: 'horn', vol: 0.07, at: n * 0.13 }); }); K.haptic(30); o.r.forEach(function (r) { r.wave = 400; }); }
    if (o.st === 'fin') { o.fin++; if (o.fin === 210 && !o.wipe) { o.wipe = 1; o.next = 'shore'; cloth(K); } }
    if (o.st !== 'fin' && o.bx < o.x1) o.bx = Math.max(o.bx, o.x0 + (o.x1 - o.x0) * clamp(o.dist / FIN, 0, 1));
    /* which place on the board would be right: shown while he learns it */
    var show = o.st === 'go' && !o.tip && !o.hang && (easy || (!hard && o.dist < 2200)); o.guide = show ? seat01(windAt(o.dist + 26) - (o.pel && o.pel.s === 'sit' ? 0.3 : 0) - (o.ruth > 0.5 ? 0.34 : 0)) : null;
    body(o, K); void wl; void i;
  }
  /* the end of the boom, seen from the middle of her waterline: [to the right, up] */
  function boomEnd(o) { var h = o.th * Math.PI / 180 * -o.win, u = o.boom * 80, v = 43 - (1 - Math.abs(o.boom)) * 9; return [u * Math.cos(h) + v * Math.sin(h), v * Math.cos(h) - u * Math.sin(h)]; }
  /* Kinan himself: put exactly where the boat has him */
  function body(o, K) {
    var P = K.P, h = o.th * Math.PI / 180 * -o.win, C = Math.cos(h), N = Math.sin(h), u, v, at; P.vx = 0; P.vy = 0; P.face = -o.win; P.s2bow = 0;
    if (o.st === 'anchor' || o.st === 'hoist' || o.st === 'crab') { u = -14; v = 39; at = [u * C + v * N, v * C - u * N]; P.s2climb = o.st !== 'crab' ? { hold: 1 } : null; o.climb = !!P.s2climb; P.face = 1; }
    else if (o.tip && o.tip.s !== 'up') { at = [-o.win * -34 + Math.sin(K.t / 24) * 3, -8 + Math.sin(K.t / 13) * 2]; P.s2swim = true; o.swam = true; }
    else if (o.hang) { var q = o.hang; if (q.s === 'on') { var be = boomEnd(o); at = [be[0], be[1] - 20 + Math.sin(q.t / 7) * 2]; P.s2rope = { hang: 1 }; o.rope2 = true; P.onGround = false; } else { var f = q.t / 24; at = [lerp(q.x, 0, f), lerp(q.y, 40, f) + Math.sin(f * Math.PI) * 26]; } }
    else { u = o.win * o.p * REACH; v = 39.5 + Math.abs(u) * 0.03 + o.jy; at = [u * C + v * N, v * C - u * N]; if (o.duck) P.s2bow = 8; if (Math.abs(o.pv) > 0.004 && o.jy === 0) { P.vx = P.face * 0.9; } }
    P.x = o.bx + at[0] - P.w / 2; P.y = WLW + o.bob - at[1] - P.h; if (!o.hang && !(o.tip && o.tip.s !== 'up')) P.onGround = !(o.jy > 0); if (o.jy > 0) P.vy = -o.jv; if (P.vx) { P.anim = (P.anim || 0) + 0.02; }
  }
  /* she turns: everybody to the middle, the boom comes over, down with the head, out on the other side */
  function turns(o, K, easy) {
    var s = SEC[o.sec]; if (!o.tk && o.sec < SEC.length - 1 && o.dist > s.b - 128 * Math.max(0.6, o.v)) { o.tk = { f: -128, hit: false }; if (o.sec > 1) K.now('CAPTAIN RUTH', o.sec === 2 ? 'Turning! Good flight, pelican!' : 'The second buoy! Turning!', 2.2); }
    var k = o.tk; if (!k) return; k.f += easy && k.f > 20 && k.f < 62 ? 0.6 : 1; var f = k.f; if (k.f0 == null) k.f0 = -999; var pass = function (a) { return k.f0 < a && f >= a; };
    if (pass(-24)) { big(o, 'DOWN!', '#ffe27a', 86); K.tone(hz(74), 0.3, { wave: 'horn', vol: 0.12 }); K.tone(hz(67), 0.3, { wave: 'horn', vol: 0.12, at: 0.16 }); }
    if (f > 0 && f < 112 && o.sec === (k.sec == null ? (k.sec = o.sec) : k.sec)) o.yaw = lerp(SEC[k.sec].H, SEC[k.sec + 1].H, soft(f / 112));
    if (pass(26)) { K.noise(0.7, { filter: 'bandpass', freq: 420, vol: 0.12 }); }
    var from = -SEC[k.sec == null ? o.sec : k.sec].win; o.boom = 0.96 * from * Math.cos(Math.PI * soft((f - 26) / 44)); if (f > 40 && f < 90) o.pry = SEC[k.sec].win * (1 - 2 * soft((f - 40) / 44));
    if (f >= 42 && f <= 56 && !k.hit && !k.ok) { if (o.duck) { k.ok = true; o.stat.duck++; K.pop(K.cx() - 12, K.P.y - 26, 'WHOOSH', 40, '#ffffff'); K.candles(1); K.noise(0.25, { filter: 'highpass', freq: 1500, vol: 0.07 }); } else if (f >= 50) { k.hit = true; o.stat.slam++; o.hang = { t: 0, s: 'on' }; K.snd.bonk ? K.snd.bonk() : 0; K.haptic(24); K.pop(K.cx() - 10, K.P.y - 26, 'BOOM', 60, '#ffe27a'); tell(o, K, 'slam'); } }
    if (pass(52)) { o.win = -o.win; o.p = -o.p; o.th = -o.th * 0.4; o.om = 0; if (o.pel) { o.pel.s = 'go'; o.pel.t = 0; } o.sec++; }
    if (pass(70)) { K.noise(0.2, { filter: 'lowpass', freq: 600, vol: 0.2 }); K.tone(84, 0.2, { type: 'sine', slide: 52, vol: 0.16 }); }
    k.f0 = f; if (f > 116) { o.tk = null; o.boom = -o.win * 0.96; o.pry = o.win; o.yaw = SEC[o.sec].H; }
    void K;
  }
  /* he hangs on the boom like washing; a jump, or a little patience, and he is back on deck. The pelican comes and goes. The last gust: Captain Ruth helps */
  function crewEvents(o, K) {
    var q = o.hang; if (q) { q.t++; if (q.s === 'on' && (q.t > 150 || q.t > 34 && o.press)) { q.s = 'back'; q.t = 0; var be = boomEnd(o); q.x = be[0]; q.y = be[1] - 20; K.snd.boing && K.snd.boing(); } else if (q.s === 'back' && q.t >= 24) { o.hang = null; o.p = 0; } }
    if (o.st === 'go' && o.sec === 2 && o.dist > 2790 && !o.pel && told(o, 'pel')) o.pel = { s: 'come', t: 0 };
    if (o.pel) { o.pel.t++; if (o.pel.s === 'come' && o.pel.t >= 60) { o.pel.s = 'sit'; K.tone(210, 0.16, { wave: 'nasal', vol: 0.09, slide: 150 }); } if (o.pel.s === 'go' && o.pel.t > 110) o.pel = null; }
    if (o.dist > 6500 && o.st === 'go') { o.ruth = Math.min(1, o.ruth + 0.014); o.catHelm = true; } if (o.st === 'fin' && o.ruth > 0) o.ruth = Math.max(0, o.ruth - 0.02);
  }
  function tipOver(o, K) { o.tip = { s: 'fall', t: 0, pull: 0 }; o.stat.tip++; o.pel = null; o.flatN = 0; big(o, 'SPLASH!', '#c8f8ff', 44); K.snd.splash ? K.snd.splash(1.5) : 0; K.noise(0.8, { filter: 'lowpass', freq: 900, vol: 0.25 }); K.haptic(40); spray(o, -o.win * 34, 0, 40, 1.8); o.help = Math.min(1, o.help + 0.34); if (o.stat.tip === 2) K.say('CAPTAIN RUTH', 'I will lean out a little too. Nobody needs to know.', 2.8); else tell(o, K, 'tip'); K.sting(); }
  function tipped(o, K, easy) {
    var q = o.tip; q.t++; if (q.s === 'fall') { o.th += (84 - o.th) * 0.12; if (q.t > 38) { q.s = 'wet'; q.t = 0; } } else if (q.s === 'wet') { o.th = 84 - q.pull * 14 + Math.sin(K.t / 20) * 1.5; if (o.press || o.held > 8 && o.held % 16 === 0) { q.pull += 0.17; K.tone(hz(45 + Math.round(q.pull * 10)), 0.1, { wave: 'pluck', vol: 0.09 }); K.haptic(8); spray(o, -o.win * 30, -2, 4, 0.8); } q.pull += q.t > 70 ? 0.011 : 0.003; if (q.pull >= 1) { q.s = 'up'; q.t = 0; spray(o, -o.win * 40, -10, 24, 1.4); } } else { o.th += (0 - o.th) * 0.09; if (q.t > 46) { o.tip = null; o.th = 2; o.om = 0; o.p = 0.2; o.grace = 110; } }
    o.om = 0; void easy;
  }
  /* the other four: they sail well, but not perfectly; before the last leg the sleeping wind brings everybody together */
  /* the calm brings everybody together, but not all the way: who sailed well keeps a part of it, and who slept has somebody to catch.
     One boat always waits within a shout, so the last leg is never sailed alone; keep: how far ahead of him each one lies in the calm; lo..hi: how far the last leg lets them go */
  function keep(o, easy, hard) {
    o.kept = true; var share = easy ? 0.2 : hard ? 0.8 : 0.6, best = null; o.r.forEach(function (r, i) { var g = r.d - o.dist; r.was = g; r.keep = clamp(g * share, -150, hard ? 230 : 170) + [6, -2, 10, 0][i]; if (!best || Math.abs(r.keep) < Math.abs(best.keep)) best = r; });
    best.keep = clamp(best.keep, -70, o.r.every(function (r) { return r.was < 0; }) ? -46 : 46);   /* (who leads into the calm leads out of it, by a boat's length at least) */
    o.r.forEach(function (r, i) { r.lo = Math.min(-34 - i * 9, r.keep); r.lo2 = r === best ? -26 : r.i === 1 ? -44 : r.lo; r.hi = Math.max(70 - i * 12, r.keep + 14); });
  }
  function others(o, K, easy, hard) {
    var lane = [96, -104, 176, -184], w = clamp(K.W / 480, 0.9, 1.15), gone = o.st === 'go' || o.st === 'fin', way = clamp((o.dist - CALM[1] - 60) / (FIN - CALM[1] - 60), 0, 1);
    if (o.st === 'go' && !o.kept && o.dist > CALM[0] - 60) keep(o, easy, hard);
    if (o.st === 'go' && o.kept && o.dist > CALM[1] + 74 && told(o, 'chase')) big(o, placeNow(o) === 1 ? 'STAY AHEAD!' : 'CATCH THEM!', '#ffe27a', 96);
    o.r.forEach(function (r, i) {
      var F = FLEET[r.i], gap = r.d - o.dist, calm = gone && o.dist > CALM[0] - 60 && o.dist < CALM[1] + 60, last = o.dist >= CALM[1] + 60, sk = F.v * (easy ? 0.84 : hard ? 1.02 : 1) + Math.sin(o.dist / 170 + r.i * 2) * 0.03, Fr = gone ? windAt(r.d) : 0.2, k; r.F += (Fr - r.F) * 0.06;
      if (!gone) { if (o.st === 'hoist') { r.up = Math.min(o.up > 0.6 ? 1 : 0.7, r.up + 0.0035); } r.v = 0; r.full = 0; }
      else { r.up = Math.min(1, r.up + 0.012); r.full += (clamp(r.F * 1.25, 0, 1) - r.full) * 0.05; k = sk; if (!last) { if (gap > 210) k *= 0.8; else if (gap > 110) k *= 0.93; if (gap < -230) k *= 1.2; else if (gap < -110) k *= 1.07; } else if (gap < -240) k *= 1.1; var vt = ideal(r.F) * k; if (o.st === 'fin') vt *= r.fin ? 0.3 : 1; if (calm) vt = o.v + (r.keep - gap) * 0.012; else if (last && o.st === 'go') vt = clamp(vt, o.v + (r.lo + (r.lo2 - r.lo) * way - gap) * 0.02, o.v + (r.hi - gap) * 0.02); if (o.tip && gap > 120) vt *= 0.35; if (o.dist > 3290 && o.dist < 3480 && r.i === 3) vt = o.v + (88 - gap) * 0.02; r.v += (vt - r.v) * 0.04; if (r.up >= 1) r.d += Math.max(0, r.v); if (r.d > FIN && !r.fin) r.fin = 1; }
      var sec = secAt(r.d); if (sec !== r.sec) { r.sec = sec; r.tk = 1; } if (r.tk) { r.tk++; if (r.tk > 110) r.tk = 0; } var win = SEC[sec].win; r.yaw += clamp(SEC[sec].H - r.yaw, -5, 5); r.boom += (-win * 0.95 - r.boom) * 0.06; r.pry += (win - r.pry) * 0.05; r.win = win;
      var th = r.tk || !gone ? 0 : clamp((r.F - 0.34) * 0.16 + Math.sin(o.dist / 60 + r.i * 3) * 0.05 * (1 + r.i * 0.25), -0.12, 0.5); r.h += (-win * th - r.h) * 0.06; r.p += ((r.tk ? 0.1 : seat01(r.F)) - r.p) * 0.05;
      var X = lane[i] * w; if (calm || last) X = [122, -126, 236, -240][i] * w; if (o.dist > 3270 && o.dist < 3500 && r.i === 3) X = o.win * 62; r.x += (X - r.x) * 0.02; if (r.wave > 0) r.wave--; else if (gone && Math.abs(gap) < 90 && K.hash(Math.floor(o.dist / 200), r.i) % 5 === 0) r.wave = 90;
    });
  }

  /* ---- what stands over the picture: the word of the moment, the buttons he needs, and the race as a line with five boats ---- */
  function board(o, K) {
    var P = pen(K), W = K.W, tall = K.H > 400, t = K.t, kx = K.X(K.cx()), ky = K.P.y - K.camY, eye = kx + 44 * K.P.face, mx = Math.round(tall ? (o.eye = o.eye == null ? eye : o.eye + clamp((eye - o.eye) * 0.08, -4, 4)) : W / 2), y = Math.round(Math.min(K.H - 22, WLW - K.camY + 66)), i, x, m = o.win < 0 ? 'L' : 'R', m2 = o.win < 0 ? 'R' : 'L';
    if (o.st === 'anchor' || o.st === 'hoist') { var pr = o.st === 'anchor' ? 1 - o.rope : o.up; key(K, 'J', mx, y - 24, o.heave > 6 ? 1 : 0); word(K, 'PULL!', mx, y - 48, '#ffe27a'); P.round(INK, mx - 52, y - 10, 104, 9); P.R('#35508a', mx - 50, y - 8, 100, 5); P.R('#ffd052', mx - 50, y - 8, 100 * pr, 5); P.R('#fff2b0', mx - 50, y - 8, 100 * pr, 1); }
    if (o.st === 'go' || o.st === 'fin') {
      var w = tall ? 96 : 146, x0 = tall ? mx - 31 : mx - 54, n = placeNow(o); if (o.st === 'fin') n = o.place; P.round(INK, x0 - 46, y - 10, w + 58, 21); P.round('#fff6e4', x0 - 45, y - 9, 40, 19); word(K, ['1ST', '2ND', '3RD', '4TH', '5TH'][n - 1], x0 - 25, y - 4, n === 1 ? '#d8860a' : '#2a3a6a', 'no'); P.R('#35508a', x0 + 2, y, w - 4, 2); [2700 / FIN, 5200 / FIN].forEach(function (f) { P.R('#ff7a3a', x0 + f * (w - 6), y - 6, 2, 12); }); P.R('#ffffff', x0 + w - 5, y - 7, 2, 14); for (i = 0; i < 4; i++) P.R(i % 2 ? '#ffffff' : '#ff7a68', x0 + w - 3, y - 7 + i * 2, 5, 2);
      var dot = function (d, c, me) { x = x0 + 2 + clamp(d / FIN, 0, 1) * (w - 8); if (me) { P.poly(INK, [x - 5, y + 6, x + 1, y - 8, x + 8, y + 6]); P.poly('#ffffff', [x - 3, y + 4, x + 1, y - 5, x + 5, y + 4]); P.R('#1fa3a3', x - 3, y + 4, 9, 2); } else { P.R(INK, x - 2, y - 4, 5, 8); P.R(c, x - 1, y - 3, 3, 6); } }; o.r.forEach(function (r) { dot(r.d + (r.d - o.dist) * 1.4, FLEET[r.i].dot); }); dot(o.dist, '', true);
    }
    if (o.tip && o.tip.s === 'wet') { key(K, 'J', mx, 88, t % 20 < 8 ? 1 : 0); word(K, 'PULL HER UP!', mx, 63, '#ffe27a'); P.round(INK, mx - 42, 101, 84, 8); P.R('#35508a', mx - 40, 103, 80, 4); P.R('#ffd052', mx - 40, 103, 80 * Math.min(1, o.tip.pull), 4); }
    if (o.hang && o.hang.s === 'on' && o.hang.t > 34) key(K, 'J', kx, ky - 24, t % 20 < 8 ? 1 : 0);
    if (o.tk && o.tk.f > -28 && o.tk.f < 58 && !o.hang) key(K, 'D', kx, ky - 22 + (o.duck ? 0 : Math.sin(t / 4) * 3), o.duck ? 1 : 0);
    /* out, or in: only while he learns it, and when it is late */
    if (o.st === 'go' && !o.tk && !o.tip && !o.hang && o.guide != null) { var df = o.guide - o.p; if (df > 0.2) key(K, m, kx, ky - 14 + Math.sin(t / 5) * 2, 0); else if (df < -0.3) key(K, m2, kx, ky - 14 + Math.sin(t / 5) * 2, 0); }
    if (o.big) { var b = o.big, a = Math.min(1, (b.n - b.t) / 8), s = 2 + (1 - a) * 1.4; K.ctx.globalAlpha = Math.min(1, b.t / 12); word(K, b.s, mx, (K.touch || W < 450 ? 54 : 50) - (s - 2) * 4, b.c, '', s); K.ctx.globalAlpha = 1; }
  }
  function cloth(K) { K.noise(0.9, { filter: 'bandpass', freq: 700, vol: 0.14 }); K.noise(0.3, { filter: 'highpass', freq: 2500, vol: 0.05, at: 0.1 }); }
  function hidden(o) { return o.wipe > 31 && o.wipe < 61; }   /* the cloth lies over everything: nothing under it needs to be painted */
  function wipe(o, K) {
    var P = pen(K), W = K.W, t = o.wipe, a = t < 30 ? -140 + soft(t / 30) * (W + 380) : W + 400, b = t < 62 ? -500 : -240 + soft((t - 62) / 32) * (W + 520), H = K.H + 10, top = -340, S = ['#fffaf0', '#fbeed6', '#f4e2c4', '#fbeed6']; if (b > W + 200) return; var n = 9, i, sl = 130;
    /* slanting strips of cloth: plain rectangles, and the picture is pushed over */
    var g = K.ctx, R = function (c, x, w) { g.fillStyle = c; g.fillRect(x, top, w, H - top); }, tilt = (sl + 40) / (H - top); g.save(); g.transform(1, 0, -tilt, 1, sl + tilt * top, 0);
    for (i = 0; i < n; i++) { var p = b + (a - b) * i / n, q = b + (a - b) * (i + 1) / n; R(S[i % 4], p, q - p + 1); R('rgba(150,110,80,.35)', q - 2, 2); }
    R(INK, a, 5); R('#c98a50', a + 1, 3); g.restore(); void P;
  }

  /* ---- THE HORN on the shore. Kick it, and every boat answers. The mail boat is always the last one ---- */
  var TOOT = [[40, -30, 'TOOT!', 62, '#ffd88a'], [66, 44, 'TOOT!', 67, '#c8f0c8'], [92, -96, 'TOOT!', 59, '#ffc8c8'], [118, 86, 'TOOT!', 64, '#cfe0ff'], [186, -10, 'MAAAIL!', 38, '#ffffff']];
  SEA.toy('sloop-horn', {
    build: function (d, base) { return { x: (base + d.col) * T + 6, y: -40, t: 0, n: 0 }; },
    tick: function (o, K) {
      if (o.t > 0 && ++o.t > 250) o.t = 0; if (o.t) TOOT.forEach(function (q) { if (o.t === q[0]) { K.pop(o.x + q[1] - 14, -104 - (q[0] % 3) * 9, q[2], q[0] > 150 ? 90 : 56, q[4]); K.tone(hz(q[3]), q[0] > 150 ? 1.1 : 0.3, { wave: 'horn', vol: q[0] > 150 ? 0.09 : 0.05 }); if (q[0] > 150) K.tone(hz(q[3] - 12), 1.1, { wave: 'horn', vol: 0.07 }); } });
      if (K.kicked(o, 26, 34) && !(o.t > 0 && o.t < 30)) { o.t = 1; o.n++; K.haptic(16); K.tone(hz(55), 0.42, { wave: 'horn', vol: 0.12 }); K.tone(hz(43), 0.42, { wave: 'horn', vol: 0.09 }); K.pop(o.x + 4, o.y - 58, 'HOOONK!', 56, '#ffe27a'); if (o.n === 1) { K.candles(3, o.x, o.y - 14); } if (o.n === 3) K.say('DESMOND', 'Good afternoon to you too! And to you! And to... Kinan, they will do this all day.', 3.4); }
    },
    mid: function (o, K) { if (!K.seen(o.x, 40)) return; var P = pen(K), X = K.X(o.x), a = o.t > 0 && o.t < 24 ? Math.sin(o.t / 24 * Math.PI) : 0, y = -46; P.R(INK, X - 3, y + 2, 6, 29); P.R('#c98a50', X - 2, y + 2, 4, 28); P.R('#f0c088', X - 2, y + 2, 1, 28); P.poly(INK, [X - 2, y - 5, X + 17 + a * 3, y - 13 - a * 3, X + 17 + a * 3, y + 9 + a * 3, X - 2, y + 3]); P.poly('#ffd052', [X - 1, y - 3, X + 15 + a * 3, y - 11 - a * 3, X + 15 + a * 3, y + 7 + a * 3, X - 1, y + 1]); P.poly('#fff0b0', [X - 1, y - 3, X + 15 + a * 3, y - 11 - a * 3, X + 15 + a * 3, y - 6 - a * 2, X - 1, y - 1]); P.R('#a86a1a', X + 13 + a * 3, y - 8 - a * 3, 2, 13 + a * 6); P.oval(INK, X - 9 + a * 2, y - 1, 9 - a * 3, 8 + a); P.oval('#e8506a', X - 9 + a * 2, y - 1, 7.5 - a * 3, 6.5 + a); P.oval('#ff9aa8', X - 11 + a * 2, y - 4, 3, 2); },
    state: function (o) { return { n: o.n }; }
  });

  /* ---- THE TUNE: a jig of our own, in six. In the yard only a few plucked notes; the whole band when she sails; and when the wind sleeps, nothing at all ---- */
  var JIG = [[67, 71, 74, 74, 71, 74], [76, 74, 71, 74, 0, 71], [72, 76, 79, 79, 76, 72], [74, 71, 67, 69, 0, 0], [67, 71, 74, 74, 71, 74], [76, 79, 78, 76, 74, 71], [72, 71, 69, 74, 72, 69], [67, 0, 67, 67, 0, 0], [79, 78, 76, 74, 0, 71], [72, 74, 76, 74, 0, 0], [76, 79, 83, 81, 79, 76], [78, 74, 69, 74, 0, 0], [79, 78, 76, 74, 71, 67], [72, 76, 79, 76, 72, 69], [71, 74, 71, 69, 72, 69], [67, 0, 67, 67, 0, 0]], ROOT = [43, 43, 48, 50, 43, 40, 50, 43, 43, 48, 40, 50, 43, 48, 50, 43], THIRD = { 43: [59, 62], 48: [60, 64], 50: [57, 66], 40: [59, 64] };
  function tune(o, K) {
    var sail = o.on && (o.st === 'go' || o.st === 'fin'), calm = o.on && o.st === 'go' && o.dist > CALM[0] + 20 && o.dist < CALM[1] + 30, h = sail ? (o.sec === 4 ? 9 : 10) : o.on ? 13 : 16; o.beat = (o.beat || 0) + 1;
    if (o.on) { if (o.beat % 11 === 0 && !calm) K.noise(0.26, { filter: 'bandpass', freq: 380 + o.F * 520 + Math.sin(o.beat / 60) * 90, vol: 0.012 + o.F * 0.035 }); if (o.beat % 7 === 0 && o.v > 0.4) K.noise(0.12, { filter: 'highpass', freq: 3200, vol: 0.006 + o.v * 0.012 }); if (Math.abs(o.om) > 0.32 && o.beat % 23 === 0) K.tone(120 + Math.abs(o.th) * 2, 0.18, { wave: 'bow', vol: 0.035, slide: 96 }); }
    if (calm) { o.step = 0; if (o.beat % 74 === 0) K.noise(0.18, { filter: 'lowpass', freq: 500, vol: 0.03 }); return; }
    if (++o.tick2 < h && o.tick2 > 0) return; o.tick2 = 0; var s = o.step = ((o.step || 0) + 1) % 96, bar = Math.floor(s / 6), e = s % 6, n = JIG[bar][e], r = ROOT[bar], c = THIRD[r], lead = sail ? ['flute', 'reed', 'flute', 'bow', 'reed'][o.sec] : 'pluck';
    if (n) K.tone(hz(n + (sail && o.sec === 4 ? 0 : 0)), sail ? 0.2 : 0.3, { wave: lead, vol: sail ? 0.05 : 0.032, env: [0.01, 0.12, 0.5, 0.07] }); if (n && sail && o.sec >= 2) K.tone(hz(n + 12), 0.1, { wave: 'pluck', vol: 0.025 });
    if (e === 0 || e === 3 && sail) K.tone(hz(r - (e ? 0 : 0)), sail ? 0.22 : 0.5, { wave: 'bass', vol: sail ? 0.1 : 0.05 }); if (sail && (e === 2 || e === 5)) { K.tone(hz(c[0]), 0.09, { wave: 'pluck', vol: 0.045 }); K.tone(hz(c[1]), 0.09, { wave: 'pluck', vol: 0.045 }); }
    if (sail) { K.noise(0.03, { filter: 'highpass', freq: 6000, vol: e % 3 ? 0.012 : 0.028 }); if (e === 0) K.tone(110, 0.1, { type: 'sine', slide: 52, vol: 0.14 }); if (e === 3 && o.sec > 0) K.noise(0.05, { filter: 'bandpass', freq: 1700, vol: 0.05 }); }
  }

  /* ================================================================ ON LAND ======================================================================
     Mom and her chair ---- */
  SEA.toy('sloop-chair', {
    build: function (d, base, K) { return { x: (base + d.col) * T + 8, end: (base + d.end) * T + 8 }; },
    mid: function (o, K) { var P = pen(K); [[o.x, -16], [o.end, -16]].forEach(function (q) { if (!K.seen(q[0])) return; var X = K.X(q[0]); seat(P, X, q[1], 1); K.person('mom', q[0] - 1, q[1] - 5, { f: 1 }); for (var i = 0; i < 8; i++) P.R(i % 3 === 1 ? '#ff8468' : '#fff8ea', X - 9 + i * 2, q[1] - 9, 2, 4); P.R('#6a4038', X - 11, q[1] - 6, 20, 2); P.ln('#6a4038', X - 9, q[1] - 5, X - 11, q[1], 2); P.ln('#6a4038', X + 7, q[1] - 5, X + 9, q[1], 2); }); if (K.seen(o.x)) { var x = K.X(o.x) - 20; P.ln(INK, x, -16, x, -84, 4); P.ln('#fff6e0', x, -16, x, -84, 2); umbrella(P, x, -84); } },
    state: function () { return {}; }
  });
  function umbrella(P, x, y) { for (var i = 0; i < 6; i++) { var a = -32 + i * 64 / 6, b = a + 64 / 6, Y = function (q) { return y + 14 * (q / 32) * (q / 32); }; P.poly(i % 2 ? '#fff8ea' : '#ff8468', [x, y - 13, x + a * 0.66, Y(a * 0.66) - 7, x + a, Y(a) + 1, x + b, Y(b) + 1, x + b * 0.66, Y(b * 0.66) - 7]); } P.R(INK, x - 1, y - 16, 3, 4); for (i = 0; i < 6; i++) P.oval(i % 2 ? '#e4dcc8' : '#d8604c', x - 26.6 + i * 10.6, y + 14 - Math.abs(i - 2.5) * -0.6, 5, 2); }

  /* ---- THE PLANK: the race, dry. He walks out until it is level. (And whoever kicks the red rope visits the sail loft) ---- */
  SEA.toy('sloop-plank', {
    build: function (d, base, K) {
      var o = { x: (base + d.col) * T + 8, a: -0.34, v: 0, lev: 0, ok: false, sack: 0, sy: 0, sv: 0, fly: 0, ruth: d.ruth.map(function (c) { return (base + c) * T; }), rx: (base + d.ruth[0]) * T, ri: 0, m: 0, y: 0, told: 0 };
      o.rope = { x: o.x + 66, y: -44 }; o.sackY = -112; o.pad = K.pad(108, { x: o.x - 54, y: -30, look: 'none', own: true, f: function (m) { m.x = o.x - 54; m.y = -36 + Math.sin(o.a) * clamp(K.cx() - o.x, -54, 54) - 2; } }); return o;
    },
    tick: function (o, K) {
      var P = K.P, on = K.on(o.pad), top = o.pad.y - P.y - P.h; if (!on && P.onGround && Math.abs(K.cx() - o.x) < 53 && top < 0 && top > -8) P.y = o.pad.y - P.h; var p = clamp((K.cx() - o.x) / 54, -1, 1), want = o.sack === 2 ? -0.36 : on ? clamp((p - 0.5) * 0.55, -0.36, 0.36) : -0.34; o.v += (want - o.a) * 0.03 - o.v * 0.24; o.a += o.v;
      if (on && Math.abs(o.a) < 0.1 && p > 0.2 && !o.sack) { if (++o.lev === 46 && !o.ok) { o.ok = true; K.candles(5); K.snd.bell(784); K.say('CAPTAIN RUTH', 'There! Level. You are my new ballast.', 2.6); K.say('KINAN', 'Is that a job?', 1.6); K.say('CAPTAIN RUTH', 'It is the best seat on the boat. It is also the wettest.', 2.8); K.say('CAPTAIN RUTH', 'And do not kick the red rope. My cousin did. He came down on Tuesday.', 3.4); } } else if (!on) o.lev = 0;
      if (o.sack === 0 && K.kicked(o.rope, 26, 40)) { o.sack = 1; o.sv = 0; K.snd.boing(); K.haptic(8); }
      if (o.sack === 1) { o.sv += 0.5; o.sackY += o.sv; if (o.sackY >= -44) { o.sack = 2; o.sackY = -40; o.a = Math.min(o.a, 0.1); o.v = -0.2; K.snd.bonk(); K.haptic(20); K.noise(0.2, { filter: 'lowpass', freq: 300, vol: 0.2 }); K.sparks(o.x - 50, -20, 8, '#f0dcb0'); if (on && p > 0) { P.vy = -11; P.onGround = false; o.fly = 60; K.pop(K.cx() - 14, P.y - 14, 'WHEEE!', 50, '#ffe27a'); K.tone(260, 0.5, { type: 'sine', vol: 0.13, slide: 1100 }); if (!o.told) { o.told = 1; K.say('CAPTAIN RUTH', 'Good morning, Tuesday.', 2.2); } } } }
      if (o.sack === 2) { o.sy++; if (o.sy < 170) o.sackY = -36 - 50 * Math.sin(o.a) - 16; if (o.sy > 170) { o.sackY -= 0.9; if (o.sackY <= -112) { o.sackY = -112; o.sack = 0; o.sy = 0; } } if (o.sy > 170 && o.sy < 174) o.a = Math.max(o.a, -0.34); }
      if (o.fly > 0) { o.fly--; P.vx = clamp(o.x + 44 - K.cx(), -1, 1) * 0.6; }
      /* Captain Ruth walks along with him: to the plank, and then out on the dock (one little jump over the ladder hole) */
      if (o.ri === 0 && K.cx() > o.ruth[0] + 60) o.ri = 1; if (o.ri === 1 && K.cx() > o.x + 90) o.ri = 2; var to = o.ruth[o.ri], d = to - o.rx; o.m = Math.abs(d) > 2 ? 1 : 0; if (o.m) o.rx += clamp(d, -2.3, 2.3); else o.rx = to;
    },
    mid: function (o, K) {
      var P = pen(K), x = K.X(o.x), t = K.t, C = Math.cos(o.a), N = Math.sin(o.a), i; if (K.seen(o.x - 60, 200)) {
        /* the red rope: from its cleat up the shed, along the beam, down to the sack */
        var rx = K.X(o.rope.x), sx = x - 46, wig = o.sack ? 0 : Math.sin(t / 9) * 1.2; P.ln('#8a1f30', rx + 1, -40, rx + 1 + wig, -134, 2); P.ln('#ff5a6a', rx, -40, rx + wig, -134, 2); P.ln('#ff5a6a', rx, -134, sx + 4, -134, 1); P.R(INK, sx + 1, -137, 7, 7); P.disc('#ffd052', sx + 4, -134, 2); P.ln('#ff5a6a', sx + 4, -132, sx + 4, o.sackY - 14, 2);
        P.R(INK, rx - 7, -45, 15, 9); P.R('#ffd052', rx - 6, -44, 13, 3); P.R('#d8963a', rx - 6, -41, 13, 4); for (i = 0; i < 3; i++) P.R('#ff5a6a', rx - 3 + i * 2, -46 + i, 3, 8); if (!o.sack && t % 80 < 22) P.star('#ffffff', rx + 8, -50, t % 80 < 11 ? 1 : 2);
        P.oval(INK, sx + 4, o.sackY - 1, 11, 13); P.oval('#d8b88a', sx + 4, o.sackY - 1, 10, 12); P.oval('#f0d8ac', sx + 1, o.sackY - 4, 6, 7); P.R('#a8845a', sx - 1, o.sackY - 14, 10, 3); P.text('NAILS', sx - 5, o.sackY - 2, '#7a5838', 1);
        /* the trestle and the plank */
        P.poly(INK, [x - 13, -15, x - 3, -37, x + 3, -37, x + 13, -15]); P.poly('#c98a50', [x - 11, -16, x - 2, -36, x + 2, -36, x + 11, -16]); P.poly('#8a5a34', [x - 5, -16, x, -29, x + 5, -16]);
        var G = function (c, a, b, u, v) { P.poly(c, [x + a * C - v * N, -36 + a * N + v * C, x + b * C - v * N, -36 + b * N + v * C, x + b * C - u * N, -36 + b * N + u * C, x + a * C - u * N, -36 + a * N + u * C]); }; G(INK, -57, 57, -3.5, 3.5); G('#a8683a', -56, 56, -2.5, 2.5); G('#f0c07c', -56, 56, -2.5, 0.5); G('#e8506a', 50, 56, -2.5, 2.5); G('#ffe27a', 24, 30, -2.5, 0.5);
        if (!o.ok) { var gx = x + 27 * C, gy = -36 + 27 * N; P.glow('#ffd84a', gx, gy, 15, 0.45 + Math.sin(t / 8) * 0.2); P.poly('#ffd84a', [gx - 5, gy - 34 + Math.sin(t / 8) * 2, gx + 5, gy - 34 + Math.sin(t / 8) * 2, gx, gy - 28 + Math.sin(t / 8) * 2]); }
        var bub = clamp(o.a / 0.36, -1, 1) * 11; P.round(INK, x - 16, -62, 32, 11); P.round('#bff06a', x - 14, -60, 28, 7); P.R('#6aa83a', x - 5, -60, 1, 7); P.R('#6aa83a', x + 4, -60, 1, 7); P.oval('#f4ffd8', x + bub, -57, 4, 2.4); P.R(INK, x - 1, -51, 2, 12);
      }
      var r = o.rx, hole = r > 44 * T - 14 && r < 46 * T + 6, y = -16 - (hole ? Math.sin((r - 44 * T + 14) / 52 * Math.PI) * 16 : 0) - (o.m && !hole ? Math.abs(Math.sin(t / 5)) * 2 : 0); if (K.seen(r, 10)) K.person('ruth', r, y, { f: o.m ? 1 : undefined, wave: !o.m && o.ri !== 1 });
    },
    again: function (o) { o.a = -0.34; o.v = 0; }, state: function (o) { return { lev: o.lev, ok: o.ok, a: +o.a.toFixed(2), sack: o.sack, ruth: o.ri }; }
  });

  /* ---- A SAIL, HUNG UP TO DRY over the hole in the dock. Whoever holds JUMP goes higher every time ---- */
  SEA.toy('sloop-sail', {
    build: function (d, base, K) { return { x0: (base + d.from) * T, x1: (base + d.to) * T, n: 0, dip: 0, v: 0, hold: false, best: 0, px: 0 }; },
    move: function (o, K, l, r, hold) { o.hold = !!hold; return false; },
    tick: function (o, K) {
      var P = K.P, x = K.cx(), feet = P.y + P.h; o.v += -o.dip * 0.16 - o.v * 0.16; o.dip += o.v; if (P.onGround) o.n = 0;
      if (x > o.x0 + 1 && x < o.x1 - 1 && P.vy >= 0 && feet >= -17 && feet < 14 && !P.onGround) { o.n = o.hold ? Math.min(4, o.n + 1) : 0; o.best = Math.max(o.best, o.n); o.px = x; P.y = -17 - P.h; P.vy = -[3.4, 5.4, 7.2, 8.9, 10.2][o.n]; o.dip = 0; o.v = 3 + o.n; K.tone(170 + o.n * 60, 0.2, { type: 'sine', vol: 0.13, slide: 420 + o.n * 170 }); K.noise(0.1, { filter: 'lowpass', freq: 700, vol: 0.1 }); K.haptic(6 + o.n * 3); if (o.n > 1) K.sparks(x, -18, o.n * 3, '#fff6c8'); if (K.once('sail-up')) K.toast(K.key('Hold <b>JUMP</b> on the sail: higher every time', 'Hold <b>SPACE</b> on the sail: higher every time'), 3200); }
    },
    mid: function (o, K) {
      if (!K.seen(o.x0, 60)) return; var P = pen(K), a = K.X(o.x0), b = K.X(o.x1), m = clamp(K.X(o.px || (o.x0 + 24)), a + 8, b - 8), i, n = 14, y = function (f) { var x = a + (b - a) * f, q = Math.max(0, 1 - Math.abs(x - m) / (x < m ? m - a : b - m)); return -17 + Math.sin(f * Math.PI) * 4 + Math.pow(q, 0.8) * Math.max(-3, o.dip); };
      for (i = 0; i < n; i++) { var x0 = a + (b - a) * i / n, x1 = a + (b - a) * (i + 1) / n, y0 = y(i / n), y1 = y((i + 1) / n), h = 9 + Math.sin(i / n * Math.PI) * 9; P.poly(INK, [x0, y0 - 1, x1, y1 - 1, x1, y1 + h + 1, x0, y0 + h + 1]); P.poly(i % 4 === 1 ? '#ffb4a4' : i % 2 ? '#fbeed6' : '#fffaf0', [x0, y0, x1, y1, x1, y1 + h, x0, y0 + h]); P.poly('rgba(180,140,110,.35)', [x0, y0 + h - 4, x1, y1 + h - 4, x1, y1 + h, x0, y0 + h]); } P.ln('#ffffff', a, y(0), m, y((m - a) / (b - a)), 1); P.ln('#ffffff', m, y((m - a) / (b - a)), b, y(1), 1);
    },
    again: function (o) { o.n = 0; }, state: function (o) { return { n: o.n, best: o.best }; }
  });

  /* ---- a sloop from the side, at rest: her sail is folded on the boom. x: her stern, y: the water, k: how big ---- */
  function side(F, k) {
    return cache('side' + F.name + k, Math.ceil(176 * k), Math.ceil(168 * k), function (P) {
      var X = function (a) { return (52 + a) * k; }, Y = function (b) { return (150 - b) * k; }, G = function (c, a) { var o = []; for (var i = 0; i < a.length; i += 2) o.push(X(a[i]), Y(a[i + 1])); P.poly(c, o); }, L = function (c, a, b, d, e, w) { P.ln(c, X(a), Y(b), X(d), Y(e), Math.max(1, w * k)); }, S = SAIL[F.sail], i;
      L('rgba(60,50,70,.6)', 64, 138, 112, 24, 1); L('rgba(60,50,70,.6)', 64, 138, 4, 20, 1); L(INK, 64, 18, 64, 146, 5); L('#c98a50', 64, 18, 64, 145, 3); L('#f0c088', 63, 18, 63, 145, 1); L(INK, 64, 34, -48, 28, 5); L('#c98a50', 64, 34, -47, 28, 3);
      for (i = 0; i < 15; i++) { var a = 60 - i * 7, y = 36 - i * 0.4; G(INK, [a + 1, y - 1, a + 1, y + 11 - i * 0.3, a - 8, y + 10 - i * 0.3, a - 8, y - 1]); G(S[i % 3], [a, y, a, y + 10 - i * 0.3, a - 7, y + 9 - i * 0.3, a - 7, y]); L('#e8506a', a - 3, y, a - 3, y + 9 - i * 0.3, 1); }
      G(INK, [-6, 21, 104, 29, 114, 30, 100, 6, 92, -4, 8, -4, -3, 5]); G(F.hull, [-4, 19, 104, 27, 110, 28, 98, 6, 91, -3, 9, -3, -1, 6]); G(P.lit(F.hull, -0.16), [-1, 7, 98, 7, 91, -3, 9, -3]); G(F.stripe, [-4, 18, 107, 26, 106, 22, -3, 14]); G('#e6bc84', [-4, 19, 110, 28, 110, 30, -4, 21]); G('#ffffff', [-3, 13.6, 104, 21, 104, 20, -3, 12.6]);
      for (i = 0; i < 5; i++) L(P.lit(F.hull, -0.1), 6 + i * 20, 8, 14 + i * 20, 8.6, 1); L('#8fa0ba', 104, 27, 122, -4, 1); if (k > 0.8) P.text(F.name, X(6), Y(11), '#2a3a5a', 1);
      if (F.name === 'NOT YET') { var pal = { a: '#8a4a5a', b: '#f0a070', c: '#d87858', d: '#2f9a9a', e: '#ffffff' }; pixels(P, SNAIL, pal, X(-38), Y(42), 1); }
    });
  }
  function shoreSide(o, K) {
    var P = pen(K), g = K.ctx, t = K.t, X, i, end = o.st === 'done', at = end ? o.land - 190 : o.dock + 22; if (K.seen(at - 60, 480)) {
      [[4, 330, 0.62, 3], [3, 236, 0.7, 5], [2, 160, 0.66, 2], [1, 96, 0.78, 6]].forEach(function (q) { var im = side(FLEET[q[0]], q[2]); X = K.X(at + (end ? -q[1] * 0.8 - 60 : q[1] + 30)); g.drawImage(im, Math.round(X), Math.round(4 - 150 * q[2] + q[3] * -0.6 + Math.sin(t / 26 + q[0] * 2) * 1.4)); });
      X = K.X(at); g.drawImage(side(FLEET[0], 1), X - 52, Math.round(6 - 150 + Math.sin(t / 30) * 1.6)); P.ln('#f4e6c8', X - 2, -12, X - 18, -17, 1);
      if (!end) { var y = -176 + Math.sin(t / 9) * 3; X = K.X(o.dock + 6); if (o.st === 'wait') { P.poly(INK, [X - 9, y + 98, X + 9, y + 98, X, y + 110]); P.poly('#ffd84a', [X - 7, y + 99, X + 7, y + 99, X, y + 108]); } }
    }
    if (K.seen(o.bell)) { X = K.X(o.bell); var sw = o.ring > 0 ? Math.sin(o.ring / 3) * o.ring * 0.08 : 0; P.R(INK, X - 15, -72, 4, 56); P.R('#c98a50', X - 14, -71, 2, 55); P.R(INK, X + 11, -72, 4, 56); P.R('#c98a50', X + 12, -71, 2, 55); P.R(INK, X - 18, -76, 37, 6); P.R('#f0c07c', X - 17, -75, 35, 3); P.poly(INK, [X - 4 + sw, -68, X + 4 + sw, -68, X + 8 + sw * 2, -44, X - 8 + sw * 2, -44]); P.poly('#ffd052', [X - 3 + sw, -67, X + 3 + sw, -67, X + 6 + sw * 2, -46, X - 6 + sw * 2, -46]); P.poly('#fff2b0', [X - 2 + sw, -66, X + sw, -66, X - 2 + sw * 2, -48, X - 5 + sw * 2, -48]); P.disc(INK, X + sw * 2.4, -43, 2); P.ln('#ff5a6a', X + sw * 2.4, -42, X + sw * 2.6, -30, 2); word(K, 'SAIL AGAIN', X, -92, '#fff6e4'); }
    if (o.best < 9 && K.seen(o.cup)) { X = K.X(o.cup); i = Math.min(4, o.best); var c = ['', '#ffd052', '#dfe6f0', '#e8a060', '#8fd0c8'][i]; P.R(INK, X - 15, -50, 30, 5); P.R('#fff6e4', X - 14, -49, 28, 3); P.R('#8a5a34', X - 11, -45, 3, 13); P.R('#8a5a34', X + 8, -45, 3, 13); P.glow(c, X, -60, 26, 0.5); P.ln(INK, X - 10, -66, X - 5, -58, 3); P.ln(INK, X + 10, -66, X + 5, -58, 3); P.poly(INK, [X - 9, -72, X + 9, -72, X + 5, -58, X + 2, -50, X - 2, -50, X - 5, -58]); P.poly(c, [X - 8, -71, X + 8, -71, X + 4, -59, X - 4, -59]); P.R(c, X - 5, -53, 10, 3); P.poly('rgba(255,255,255,.55)', [X - 6, -70, X - 3, -70, X - 2, -61, X - 4, -61]); word(K, PLACE[o.best][0], X, -88, '#fff6e4'); }
  }

  /* ---- WHAT STANDS THERE, painted once, for both looks ------------------------------------------------------------------------------------------- */
  function THINGS() {
    var A = SEA && SEA.art; if (!A) return [];
    var bush = function (P, x, y, c) { P.oval('#2f7a4a', x, y - 5, 11, 7); P.oval('#4aa866', x - 2, y - 7, 8, 5); for (var i = 0; i < 7; i++) P.R(c, x - 8 + i * 2.6, y - 11 + (i * 5) % 7, 2, 2); };
    var fence = function (P, x, y, w) { P.R('#d8d2c2', x, y - 11, w, 2); P.R('#d8d2c2', x, y - 5, w, 2); for (var i = 0; i < w; i += 6) { P.R('#ffffff', x + i, y - 14, 3, 14); P.R('#d8d2c2', x + i + 2, y - 13, 1, 13); } };
    var planks = function (P, x, y, w) { P.R('#4a2f1c', x, y - 1, w, 13); for (var i = 0; i * 9 < w; i++) { P.R(['#d8ab72', '#c99a62', '#e2b880'][i % 3], x + i * 9, y, Math.min(8, w - i * 9), 8); P.R('#f4d8a4', x + i * 9, y, Math.min(8, w - i * 9), 1); P.R('#8a5c34', x + i * 9 + 3, y + 3, 1, 1); } P.R('#7a5230', x, y + 8, w, 4); P.R('#9a6a3e', x, y + 8, w, 1); };
    var dock = function (c, n, rope) { var w = n * 16; list.push({ at: [c, -1], w: w, h: 260, m: [4, 4, 4, 0], in: 'back', paint: function (P) { for (var x = 14; x < w; x += 46) { A.post(P, x + 4, 4, 260, 26, '#a87c54'); if (x + 46 < w) { P.ln('#6a4a34', x + 6, 18, x + 48, 58, 3); P.ln('#a87c54', x + 6, 18, x + 48, 58, 1); } } } }); list.push({ at: [c, -1], w: w, h: 16, m: [2, 20, 2, 0], in: 'mid', paint: function (P) { planks(P, 2, 20, w); for (var x = 12, k = 0; x < w; x += 46, k++) { P.R('#4a2f1c', x - 1, 7, 9, 14); P.R('#c99a62', x, 8, 7, 12); P.R('#f4d8a4', x, 8, 7, 1); if (rope && x + 46 < w) P.hang('#fff0d0', x + 7, 10, x + 46, 10, 5); } } }); };
    var list = [
      /* the way in: a palm grove on the dune, a white fence, two houses of the village */
      { at: [0, -1], w: 240, h: 1, m: [30, 130, 20, 0], in: 'back', paint: function (P) { var y = 130; A.house(P, 150, y, 62, 50, { wall: '#ffb3a0', roof: '#dfe6ea', porch: true, door: '#2f8fa8', shut: '#ffffff' }); A.palm(P, 44, y - 16, 92, -16); A.palm(P, 60, y - 18, 66, 14); A.palm(P, 134, y - 14, 78, 12); bush(P, 26, y - 6, '#ff6a9a'); bush(P, 98, y, '#ffd24a'); bush(P, 222, y, '#ff6a9a'); fence(P, 230, y, 48); } },
      /* a boat that is not finished: ribs, half of her planks, a cradle, shavings on the sand */
      { at: [15, -1], w: 160, h: 1, m: [16, 128, 26, 2], in: 'back', paint: function (P) {
        var y = 126, X = function (u) { return 12 + u * 1.62; }, Y = function (v) { return y - 14 - v * 1.5; }, i, W = ['#e6b87c', '#dba968', '#efc890'], sheer = function (u) { return 34 + Math.pow((u - 42) / 58, 2) * 15; }, keel = function (u) { return u < 10 ? 20 - u * 1.6 : u > 74 ? 2 + Math.pow((u - 74) / 26, 2) * 36 : 4 - (u - 10) * 0.03; };
        A.house(P, 176, y, 1, 1, { wall: '#fff', n: 1 }); P.R('#6a4a34', X(18), y - 22, 5, 22); P.R('#6a4a34', X(66), y - 22, 5, 22); P.R('#a87c54', X(18) + 1, y - 22, 2, 22); P.R('#a87c54', X(66) + 1, y - 22, 2, 22); P.R('#6a4a34', X(10), y - 5, 122, 5); P.R('#c99a62', X(10), y - 5, 122, 2);
        for (i = 4; i < 100; i += 6) { P.ln('#7a4a28', X(i), Y(keel(i)), X(i), Y(sheer(i) + 5), 4); P.ln('#c98a50', X(i), Y(keel(i)), X(i), Y(sheer(i) + 5), 2); }
        for (var k = 0; k < 9; k++) { var far = [100, 100, 98, 92, 84, 70, 52, 46, 40][k]; for (i = 0; i < far; i += 1) { var a = keel(i), b = sheer(i), f0 = k / 9, f1 = (k + 1) / 9, y0 = Y(a + (b - a) * f1), h = Y(a + (b - a) * f0) - y0; P.R(W[(k + (i / 34 | 0)) % 3], X(i), y0, 2, h); P.R('#a8743e', X(i), y0 + h - 1, 2, 1); } }
        P.ln('#7a4a28', X(0), Y(sheer(0)), X(0), Y(20), 4); P.ln('#7a4a28', X(100), Y(sheer(100) + 6), X(92), Y(20), 4); P.ln('#e8c08a', X(100), Y(sheer(100) + 6), X(92), Y(20), 1); for (i = 0; i < 40; i++) P.R('#1fa3a3', X(i), Y(sheer(i)) + 1, 2, 3);
        for (i = 0; i < 26; i++) P.R(['#ffe8bc', '#e6b87c'][i % 2], 10 + (i * 47) % 170, y - 2 - (i * 5) % 3, 3, 1);
        /* the scaffold his ledges lie on */
        [[16, 3], [20, 5]].forEach(function (q, n) { var x0 = 16 + (q[0] - 15) * 16, top = y - 2 - q[1] * 16 + (n ? 0 : 0); [x0 + 2, x0 + 43].forEach(function (x) { P.R('#4a2f1c', x - 1, top + 4, 5, y - top - 4); P.R('#b98a54', x, top + 4, 2, y - top - 4); }); P.ln('#8a5c34', x0 + 4, y - 8, x0 + 43, top + 12, 2); }); } },
      /* the boat shed with its sail loft: open below, a balcony above, and a beam with a pulley */
      { at: [28, -1], w: 128, h: 1, m: [40, 210, 20, 0], in: 'back', paint: function (P) {
        var y = 210, x = 48, w = 112, i, top = y - 172, fl = y - 128;
        P.R(INK, x - 2, top + 8, w + 4, y - top - 8); for (i = 0; i < w; i += 7) { P.R(['#7cc4c0', '#74bab8', '#84ccc6'][(i / 7) % 3], x + i, top + 9, 7, y - top - 9); P.R('#5c9ea0', x + i, top + 9, 1, y - top - 9); } P.R('rgba(20,40,70,.25)', x, top + 9, w, 8);
        P.poly(INK, [x - 13, top + 12, x + 12, top - 26, x + w - 12, top - 26, x + w + 13, top + 12]); P.poly('#e8846a', [x - 11, top + 10, x + 13, top - 24, x + w - 13, top - 24, x + w + 11, top + 10]); for (i = 0; i < 8; i++) P.R('#c86a54', x + 10 - i * 3, top - 20 + i * 4, w - 20 + i * 6, 1); P.R('#ffb8a0', x + 13, top - 24, w - 26, 2);
        /* below: the big door, wide open; sails, ropes, a workbench and a lamp in the dark */
        P.R(INK, x + 10, y - 92, 76, 92); P.R('#3a4a68', x + 12, y - 90, 72, 90); P.R('#4c5f80', x + 12, y - 90, 72, 30); P.glow('#ffd890', x + 48, y - 66, 44, 0.6); P.R('#ffe8a8', x + 46, y - 72, 5, 6); P.R(INK, x + 48, y - 90, 1, 18); for (i = 0; i < 4; i++) { P.poly(['#fffaf0', '#fbeed6', '#ffd9cc', '#d2e6f8'][i], [x + 16 + i * 17, y - 88, x + 29 + i * 17, y - 88, x + 26 + i * 17, y - 52 + (i % 2) * 8, x + 19 + i * 17, y - 56 + (i % 2) * 8]); P.R('rgba(40,50,80,.25)', x + 25 + i * 17, y - 88, 3, 30); } P.R('#8a5c34', x + 16, y - 26, 40, 4); P.R('#6a4426', x + 19, y - 22, 3, 22); P.R('#6a4426', x + 50, y - 22, 3, 22); P.R('#c8ccd8', x + 22, y - 31, 14, 3); P.R('#8a5c34', x + 34, y - 34, 4, 7); P.oval('#d8b88a', x + 70, y - 9, 11, 8); P.oval('#3a4a68', x + 70, y - 9, 4, 3); P.oval('#e8c898', x + 70, y - 14, 10, 4);
        P.R('#ffffff', x + 6, y - 94, 84, 4); P.R('#d8d2c2', x + 6, y - 91, 84, 1); P.R(INK, x + 5, y - 116, 86, 21); P.R('#fff8ea', x + 6, y - 115, 84, 19); P.text('BOATS BY HAND', x + 22, y - 111, '#2b3a5a', 1); P.text('SINCE THE 1880S', x + 19, y - 104, '#d8604a', 1);
        /* the loft */
        P.R(INK, x + 40, fl - 36, 34, 36); P.R('#33405e', x + 42, fl - 34, 30, 34); P.poly('#fffaf0', [x + 44, fl - 32, x + 58, fl - 32, x + 54, fl - 8, x + 46, fl - 10]); P.poly('#ffd9cc', [x + 59, fl - 32, x + 70, fl - 32, x + 68, fl - 12, x + 61, fl - 9]); P.R('#ffffff', x + 38, fl - 38, 38, 3); P.R(INK, x + 12, fl - 28, 16, 18); P.R('#8fd8ec', x + 13, fl - 27, 14, 16); P.R('#ffffff', x + 19, fl - 27, 2, 16); P.R('#ffffff', x + 13, fl - 20, 14, 2); P.R(INK, x + 86, fl - 28, 16, 18); P.R('#8fd8ec', x + 87, fl - 27, 14, 16); P.R('#ffffff', x + 93, fl - 27, 2, 16); P.R('#ffffff', x + 87, fl - 20, 14, 2);
        P.R('#4a2f1c', x + 6, fl, 98, 7); P.R('#c99a62', x + 6, fl, 98, 4); [x + 14, x + 94].forEach(function (q, n) { P.ln('#6a4a34', q, fl + 22, q + (n ? 8 : -8), fl + 6, 3); });
        /* the beam that carries the sack */
        P.R('#4a2f1c', x - 34, y - 127, 40, 7); P.R('#b98a54', x - 33, y - 126, 38, 3); P.ln('#4a2f1c', x - 16, y - 121, x - 1, y - 107, 3); bush(P, x + 104, y, '#ff6a9a'); P.oval('#8a5c34', x + 98, y - 6, 9, 6); P.oval('#c99a62', x + 98, y - 8, 9, 4); } },
      /* crates, a coil of rope, lobster traps on the dock; the start line's flags at its end */
      { at: [47, -1], w: 176, h: 1, m: [0, 86, 10, 0], in: 'back', paint: function (P, w) { var y = 86, i, box = function (x, h, c) { P.R(INK, x - 1, y - h - 1, h + 6, h + 1); P.R(c, x, y - h, h + 4, h); P.R(P.lit(c, 0.3), x, y - h, h + 4, 1); for (var k = 4; k < h; k += 5) P.R(P.lit(c, -0.25), x, y - h + k, h + 4, 1); }; box(6, 18, '#c99a62'); box(12, 0, '#c99a62'); P.R(INK, 8, y - 31, 18, 12); P.R('#e0a870', 9, y - 30, 16, 11); P.R('#a87848', 9, y - 25, 16, 1); box(108, 14, '#8fb8d8'); P.oval('#a87c54', 142, y - 4, 10, 4); P.oval('#f4dcb0', 142, y - 6, 10, 4); P.oval('#a87c54', 142, y - 6, 4, 1.6);
        [38, 172].forEach(function (x) { P.R(INK, x - 2, 6, 5, y - 6); P.R('#ffffff', x - 1, 7, 3, y - 7); P.R('#e8506a', x - 1, 7, 3, 9); P.R('#e8506a', x - 1, 27, 3, 9); P.R('#e8506a', x - 1, 47, 3, 9); }); P.hang('#fff6e0', 38, 9, 172, 9, 15, 12, function (x, yy, k) { P.poly(['#ff7a68', '#ffd052', '#35c4bc', '#f48aa8', '#fffaf0'][k % 5], [x - 5, yy, x + 5, yy, x, yy + 9]); }); void w; } },
      /* FINISHED: Captain Ruth's first boat. The fish have finished her */
      { at: [47, 7], w: 176, h: 16, m: [10, 70, 10, 0], in: 'back', paint: function (P) {
        var y = 85, i, c = '#8aa6a0', d = '#4f706e'; P.poly('#2c4a50', [2, y - 34, 158, y - 47, 176, y - 50, 160, y - 14, 146, y + 1, 26, y + 1, 8, y - 14]); P.poly(c, [4, y - 32, 158, y - 45, 172, y - 47, 157, y - 14, 144, y, 28, y, 10, y - 14]); for (i = 0; i < 5; i++) P.ln(d, 8 + i * 3, y - 27 + i * 6, 162 - i * 3, y - 39 + i * 8, 1); P.poly('#c86a6a', [4, y - 32, 170, y - 46, 169, y - 41, 5, y - 27]); P.poly('#16303c', [66, y - 28, 104, y - 31, 100, y - 2, 70, y - 2]); P.ln('#c8dcc8', 66, y - 28, 104, y - 31, 2); for (i = 0; i < 3; i++) P.ln(d, 74 + i * 10, y - 29, 74 + i * 9, y - 2, 2);
        P.text('FINISHED', 18, y - 21, '#fff6e4', 1); P.R('#6f8e88', 52, 4, 5, y - 36); P.R(c, 53, 4, 2, y - 36); A.fan(P, 120, y - 36, 30, '#e070b8'); A.tubes(P, 150, y - 40, 18, '#ffb04a', 4); A.brain(P, 32, y - 33, 9, '#ffc05a'); A.fan(P, 12, y, 22, '#a25ad8'); A.star(P, 88, y - 1, '#ff8a4a'); for (i = 0; i < 22; i++) P.R('#6fc49a', 12 + (i * 37) % 150, y - 6 - (i * 13) % 26, 3, 2); } },
      /* the finish: the judges' mast with its little platform over the sail */
      { at: [127, -1], w: 80, h: 1, m: [6, 170, 6, 0], in: 'back', paint: function (P) { var y = 170, i; [20, 70].forEach(function (x) { P.R(INK, x - 3, 18, 7, y - 16); P.R('#c98a50', x - 2, 19, 5, y - 18); P.R('#f0c088', x - 2, 19, 1, y - 18); }); P.poly(INK, [8, 26, 45, 2, 82, 26]); P.poly('#35b8b0', [12, 24, 45, 4, 78, 24]); P.poly('#8fe4dc', [12, 24, 45, 4, 45, 6, 16, 24]); P.R(INK, 12, 24, 66, 4); P.R('#fff8ea', 13, 25, 64, 2); for (i = 0; i < 4; i++) P.ln('#8a5c34', 22, 78 + i * 22, 68, 64 + i * 22, 1); P.hang('#fff6e0', 20, 30, 70, 30, 8, 9, function (x, yy, k) { P.poly(['#ff7a68', '#ffd052', '#f48aa8'][k % 3], [x - 4, yy, x + 4, yy, x, yy + 8]); }); P.R('#4a2f1c', 20, 58, 50, 5); } },
      /* the beach of the finish: two houses, a long table with a cloth, lanterns for the evening */
      { at: [140, -1], w: 512, h: 1, m: [10, 120, 20, 0], in: 'back', paint: function (P, w) { var y = 120, i; A.house(P, 84, y - 8, 70, 54, { wall: '#ffe08a', roof: '#9fc4c0', porch: true, door: '#d8604a', shut: '#2f9a9a' }); A.house(P, 262, y - 6, 58, 48, { wall: '#ffc2d8', roof: '#dfe6ea', door: '#3f7a5a' }); A.palm(P, 26, y, 88, 14); A.palm(P, 184, y - 14, 74, -12); A.palm(P, 340, y, 96, 18); A.palm(P, 362, y, 62, -12); A.palm(P, 500, y, 84, -16); [[60, '#ff6a9a'], [172, '#ffd24a'], [250, '#ff6a9a'], [336, '#ffd24a'], [470, '#ff6a9a']].forEach(function (q) { bush(P, q[0], y - (q[0] > 150 && q[0] < 240 ? 14 : 0), q[1]); }); P.hang('#5a4636', 30, 60, 184, 56, 18, 17, function (x, yy, k) { P.R(INK, x - 3, yy, 7, 9); P.R(['#ff8468', '#ffd052', '#35c4bc', '#f48aa8'][k % 4], x - 2, yy + 1, 5, 7); P.R('#fff6d0', x - 1, yy + 2, 2, 4); }); P.hang('#5a4636', 196, 56, 344, 40, 18, 17, function (x, yy, k) { P.R(INK, x - 3, yy, 7, 9); P.R(['#ffd052', '#35c4bc', '#f48aa8', '#ff8468'][k % 4], x - 2, yy + 1, 5, 7); P.R('#fff6d0', x - 1, yy + 2, 2, 4); }); fence(P, 396, y, 60); void w; void i; } }
    ];
    dock(35, 9, true); dock(46, 13, false); dock(119, 9, true); dock(131, 9, true);
    [[60, 8, 34, 24], [115, 8, 30, 20], [124, 6, 20, 12]].forEach(function (q) { list.push({ at: [q[0], q[1]], w: 1, h: 1, m: [30, 40, 30, 2], in: 'back', paint: function (P) { A.rock(P, 30, 42, q[2], q[3], '#8fb0b0'); A.fan(P, 30 - q[2] * 0.4, 42, 22, '#d870b0'); A.brain(P, 30 + q[2] * 0.4, 42, 8, '#ffc05a'); } }); });
    list.forEach(function (o) { var p = o.paint, m = o.m || [0, 0, 0, 0]; o.paint = function (P, w, h, paper) { P.g.translate(-m[0], -m[1]); p(P, w + m[0] + m[2], h + m[1] + m[3], paper); }; });   /* (here everything is painted from the picture's own corner) */
    return list;
  }

  /* ---- THE PLACE behind the yard, in the original look (the new one is made from it): the same bank, the same clouds and cays as in the race ---- */
  SEA.place(305, { water: 'turquoise' }, function (scene, A) {
    var HZ = 86, pan = panorama(0); scene.layers = [
      { p: 0, w: 640, y: -260, h: 260 + HZ + 2, paint: function (P, w) { P.fadeV(0, -260, w, 260 + HZ + 2, SKY, 48); P.glow('#ffe0a0', 470, HZ - 40, 90, 0.35); P.glow('#fff4c8', 470, HZ - 40, 34, 0.7); P.disc('#fffbe4', 470, HZ - 40, 11); } },
      { p: 0.05, w: PAN, y: HZ - 148, h: 150, drift: 0.02, paint: function (P) { P.g.drawImage(pan, 0, HZ - 148); } },
      { p: 0.1, w: 640, y: HZ, h: 190, paint: function (P, w) { P.fadeV(0, HZ, w, 190, [[0, '#c4eee0'], [0.04, '#86dcd6'], [0.2, '#41c6cb'], [0.5, '#1fa9c0'], [1, '#1689b2']], 40); var r = P.rnd(4), i, y, g; for (y = 3, g = 3; y < 188; y += g, g *= 1.14) for (i = 0; i < 9; i++) { var l = 4 + y * 0.22 * r(0.5, 1.4), x = r(w - 40); P.R('rgba(9,74,124,.25)', x + 2, HZ + y + 1, l, 1); P.R('rgba(236,255,246,.5)', x, HZ + y, l, 1); } } },
      { p: 0.24, w: 900, y: 20, h: 230, paint: function (P) { [[90, 100, 0.55, '#ffd9cc'], [330, 112, 0.8, null], [560, 98, 0.5, '#d2e6f8'], [760, 118, 0.95, '#fff0b4']].forEach(function (q) { P.oval('rgba(8,46,90,.2)', q[0] + 18 * q[2], q[1] + 2, 24 * q[2], 2); A.sloop(P, q[0], q[1], q[2], q[3] ? { sail: q[3] } : {}); }); [[210, 134], [470, 142], [660, 130], [850, 146]].forEach(function (q, i) { P.oval('rgba(8,46,90,.2)', q[0] + 13, q[1] + 2, 17, 2); A.dinghy(P, q[0], q[1], 26 + i * 2, ['#ff8468', '#3fa9c8', '#ffd052', '#6fc49a'][i]); }); } }
    ]; return scene;
  });
})();
