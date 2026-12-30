/* THE NAMES OF THE GAMES as signs built out of blocks: every letter is drawn here on a grid of 7 rows, stands out of a dark plate, and is lit like the people in the films. */
window.KEYLOGO = (() => {
  const G = {
    A: '.XXXX.|XXXXXX|XX..XX|XX..XX|XXXXXX|XX..XX|XX..XX', B: 'XXXXX.|XX..XX|XX..XX|XXXXX.|XX..XX|XX..XX|XXXXX.', C: '.XXXXX|XXXXXX|XX....|XX....|XX....|XXXXXX|.XXXXX', D: 'XXXXX.|XXXXXX|XX..XX|XX..XX|XX..XX|XXXXXX|XXXXX.',
    E: 'XXXXX|XXXXX|XX...|XXXX.|XX...|XXXXX|XXXXX', F: 'XXXXX|XXXXX|XX...|XXXX.|XX...|XX...|XX...', G: '.XXXXX|XXXXXX|XX....|XX.XXX|XX..XX|XXXXXX|.XXXXX', H: 'XX..XX|XX..XX|XX..XX|XXXXXX|XX..XX|XX..XX|XX..XX',
    I: 'XX|XX|XX|XX|XX|XX|XX', K: 'XX..XX|XX.XXX|XXXXX.|XXXX..|XXXXX.|XX.XXX|XX..XX', L: 'XX...|XX...|XX...|XX...|XX...|XXXXX|XXXXX', M: 'XX...XX|XXX.XXX|XXXXXXX|XXXXXXX|XX.X.XX|XX...XX|XX...XX',
    N: 'XX..XX|XXX.XX|XXXXXX|XXXXXX|XX.XXX|XX..XX|XX..XX', O: '.XXXX.|XXXXXX|XX..XX|XX..XX|XX..XX|XXXXXX|.XXXX.', P: 'XXXXX.|XXXXXX|XX..XX|XXXXXX|XXXXX.|XX....|XX....', R: 'XXXXX.|XXXXXX|XX..XX|XXXXX.|XXXXX.|XX.XXX|XX..XX',
    S: '.XXXXX|XXXXXX|XX....|XXXXX.|....XX|XXXXXX|XXXXX.', T: 'XXXXXX|XXXXXX|..XX..|..XX..|..XX..|..XX..|..XX..', U: 'XX..XX|XX..XX|XX..XX|XX..XX|XX..XX|XXXXXX|.XXXX.', V: 'XX..XX|XX..XX|XX..XX|XX..XX|XXXXXX|.XXXX.|..XX..',
    W: 'XX...XX|XX...XX|XX.X.XX|XXXXXXX|XXXXXXX|XXX.XXX|XX...XX', Y: 'XX..XX|XX..XX|XXXXXX|.XXXX.|..XX..|..XX..|..XX..', 0: '.XXXX.|XXXXXX|XX..XX|XX..XX|XX..XX|XXXXXX|.XXXX.', 2: 'XXXXX.|XXXXXX|...XXX|..XXX.|.XXX..|XXXXXX|XXXXXX',
    6: '.XXXX.|XXXXX.|XX....|XXXXX.|XX..XX|XXXXXX|.XXXX.', '.': '..|..|..|..|..|XX|XX', "'": 'XX|XX|X.|..|..|..|..', ' ': '...|...|...|...|...|...|...'
  };
  const YEL = ['#fff2a0', '#ffe25a', '#ffd23a', '#ffc22c', '#ffb024', '#ff9c1e', '#f5871a'], WHI = ['#ffffff', '#ffffff', '#fbf6ff', '#f0e8ff', '#e4d8fb', '#d6c6f4', '#c6b2ea'], RED = ['#ff9a86', '#ff6f62', '#ff5048', '#f63c3e', '#e42e38', '#cc2432', '#b01c2c'],
    PUR = ['#f0c4ff', '#dd9bff', '#c978fa', '#b45cf0', '#a048e2', '#8a38cf', '#742cb6'], GRN = ['#e0ffb0', '#b6f57c', '#8ce65c', '#66d34a', '#46bd42', '#30a43c', '#208a36'], BLU = ['#d4f6ff', '#9fe6ff', '#6fd2ff', '#48bafb', '#2c9ef0', '#1f82dc', '#1668c2'], PNK = ['#ffd6ec', '#ffaad8', '#ff85c6', '#ff62b2', '#f4479f', '#de348c', '#c22678'];
  /* line: [words, colours, size, colour of single letters] */
  const LOGO = {
    mom: { ink: '#1a0f38', lines: [[['KINAN', YEL, 1]], [['VS.', RED, 0.62], ['MOM', PUR, 1.16]]] }, xmas: { ink: '#3a0a18', lines: [[['CHRISTMAS', WHI, 1, { 0: RED, 1: GRN, 2: RED, 3: GRN, 4: RED, 5: GRN, 6: RED, 7: GRN, 8: RED }]], [['SPECIAL', YEL, 0.92]]] },
    kart: { ink: '#0c1c4a', lines: [[['FAMILY', WHI, 0.8]], [['KART', YEL, 1.5]]] }, brawl: { ink: '#4a0a2c', lines: [[['FAMILY', WHI, 0.86]], [['BRAWL', RED, 1.24]]] }, build: { ink: '#0a2f3a', lines: [[['WORLD', WHI, 1]], [['BUILDER', YEL, 1, { 0: RED, 1: YEL, 2: BLU, 3: GRN, 4: PNK, 5: YEL, 6: RED }]]] },
    classic: { ink: '#2a1030', lines: [[['THE 2026', WHI, 0.8]], [['ORIGINAL', PNK, 1.05]]] }, nye: { ink: '#120a3a', lines: [[["PAST MOM'S", WHI, 0.72]], [['BEDTIME', YEL, 1.16]]] }, shut: { ink: '#120a3a', lines: [[['TOP', WHI, 1]], [['SECRET', YEL, 1.16]]] }
  };
  return (K, name, W) => {
    const { T, Bat, mixc } = K, L = LOGO[name], g = new T.Group(), cells = []; let y = 0, wide = 0;
    const lines = L.lines.map((parts) => { let x = 0; const out = []; for (const [text, cols, k, own] of parts) { [...text].forEach((ch, i) => { const rows = G[ch].split('|'), c = (own && own[i]) || cols; rows.forEach((r, j) => [...r].forEach((v, q) => { if (v === 'X') out.push([x + q * k, (6 - j) * k, k, c[j], j === 0 || rows[j - 1][q] !== 'X']); })); x += (rows[0].length + 1) * k; }); x += 1.6 * k; } x -= 2.6 * parts[parts.length - 1][2]; return { out, w: x, h: Math.max(...parts.map((p) => p[2])) * 7 }; });
    wide = Math.max(...lines.map((l) => l.w)); y = lines.reduce((a, l) => a + l.h, 0) + (lines.length - 1) * 1.5; const tall = y;
    const Fr = new Bat(), Ba = new Bat(); for (const l of lines) { y -= l.h; for (const [x, v, k, c] of l.out) cells.push([x - l.w / 2 + k / 2, y + v - tall / 2, k, c]); for (let i = 0, o = l.out; i < o.length;) { let j = i + 1; while (j < o.length && o[j][1] === o[i][1] && Math.abs(o[j][0] - o[j - 1][0] - o[i][2]) < 0.01) j++; const n = j - i, [x, v, k, c] = o[i]; Fr.box(k * n, k * 1.004, 1.7, x - l.w / 2 + k * n / 2, y + v - tall / 2, 1.1, c, 1); i = j; } y -= 1.5; }
    /* the plate behind: the same letters, a good deal fatter, in ink */
    for (const [X, Y, k] of cells) { Ba.box(k + 1.7, k + 1.1, 1.5, X, Y - 0.72, 0, L.ink, 1); Ba.box(k + 0.8, k + 1.9, 1.5, X, Y - 1.12, 0, L.ink, 1); }
    const m = new T.MeshLambertMaterial({ vertexColors: true }), n = new T.MeshBasicMaterial({ vertexColors: true }); g.add(Fr.mesh(m), Ba.mesh(n));
    const sc = new T.Scene(); sc.add(g, new T.HemisphereLight('#ffffff', '#6a4a8a', 2.1)); const d = new T.DirectionalLight('#fff6e0', 1.9); d.position.set(-5, 9, 14); sc.add(d); g.rotation.set(-0.1, 0.13, 0);
    const vw = wide + 5.4, vh = tall + 5.6, H = Math.round(W * vh / vw), r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H, false); r.setClearColor(0, 0); const D = 62, cam = new T.PerspectiveCamera(2 * Math.atan(vh / 2 / D) * 180 / Math.PI, W / H, 1, 200); cam.position.set(0, -0.3, D + 2); cam.lookAt(0, -0.3, 0); r.render(sc, cam); const u = r.domElement.toDataURL('image/png'); r.dispose(); return u;
  };
})();
