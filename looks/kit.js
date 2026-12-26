/* ============================================================================
   THE NEW LOOK OF WORLDS 1 TO 15 (off until he turns it on: Settings, or ?look=1): the painted places of the Christmas edition for the original levels.
   Only the picture changes: the level, the jumps, the foes and the save are the same.

   index.html fetches this file and looks/wNN.js (one a world) and calls  window.KV_LOOK(bridge) -> { of(id, L), place(id, def, L), clear() }.
   looks/wNN.js:  window.KV_LOOKS.wNN = function (K) { return { '1-1': LOOK, ... } }

   A LOOK:
     ground, top, brick   the colours older code asks for (what is under the level, the wall in a pit)
     sky    [[0, '#..'], [1, '#..']] from y = -400 to 192, or sky(P, w): one picture, w wide, from y = -400 to 192, that never scrolls
     layers [{ p, w, y, h, paint(P, w, h), live(P, x, t) }]   far to near. A strip w wide is painted ONCE, then slid along at p times the camera's speed and laid
            side by side, so it may be as rich as you like. It must join up with itself (P draws round the corner by itself). y: where its top is; 192 is the floor.
            live(): what moves on it, drawn every frame, x is where this copy starts on the screen: keep it to a few dozen rectangles
     foot   a colour: what is under the picture's foot when he has climbed a little (left out: the last row of the nearest strip goes on)
            over: a colour for a room's wall strip: the ceiling, everything above the strip's top (a tall phone sees up to y -260 and more: else the sky shows over the wall)
     shafts [{ p, w, list: [[x, y0, y1, width, lean, colour, strength]] }]   sunbeams or lamplight, laid over the place
     under  { w, paint(P, w, h) }: what is inside the ground below the level's own picture (y 0 is the level's bottom edge, h 420): a tall phone and a tablet see a lot of it. It moves with the level
     air    'dust' | 'leaf' | 'petal' | 'fly' | 'snow' | 'spark' | 'bubble' | 'rain' | null, or ['leaf', '#c1', '#c2']
     tile(P, t, tx, ty, i)   one block, its corner at 0,0: t 1 ground, 2 brick, 7 a shelf to jump through. i: { u, d, l, r: open on that side, h: 0..96 always the same for that block, thin }
     caps   [colour (or a function of the column: b => colour), light edge, dark edge, thickness], or caps(tx, ty) that gives them: the top of a hill (its body is tile 1 without a top)
     skins  some levels lay an old picture over blocks (`skins` in the level file: ['tower', c0, r0, c1, r1] ...), drawn over yours. false: none of them; ['tower', 'car']: not these kinds; (kind, c0, r0) => true: not this one.
            Blocks you `dress` lose theirs by themselves. What you leave out, your tile() or dress must paint
     pit    what is in the holes of the floor (left out: a dark shaft): { c: [deep, middle, light, foam], glow: true for lava, slow: 1, y: how far below the floor its face is (4) }: water, mud, lava, paint, with waves that move
     spring [mat, its stripe, frame]: colours of the trampolines (red, cream and blue if left out)
     dress  [{ at: [col0, row0, col1, row1], m: [left, top, right, bottom], paint(P, w, h), deco, live(P, t, B) }]   real things: these blocks of the level are painted as ONE object
            (m: how far it sticks out of its blocks; deco: only a picture, no block is replaced)
   P, the brush: see brush() below. Colours are plain strings.
   ============================================================================ */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOK = function (B) {
  'use strict';
  const T = 16, UP = 400, FLOOR = 192;
  const mod = (a, n) => ((a % n) + n) % n, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const hash = (a, b) => ((Math.imul(a + 7, 73856093) ^ Math.imul((b | 0) + 99, 19349663)) >>> 7);
  const rnd = (seed) => { let s = seed >>> 0 || 1; return (a, b) => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 >>> 0; const f = ((s ^ (s >>> 13)) >>> 0) / 4294967296; return a === undefined ? f : b === undefined ? f * a : a + f * (b - a); }; };
  const rgb = (c) => { if (c[0] === '#') { const s = c.length === 4 ? c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c.slice(1); return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)]; } return c.match(/[\d.]+/g).slice(0, 3).map(Number); };
  const hex = (q) => '#' + q.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, f) => { const p = rgb(a), q = rgb(b); return hex(p.map((v, i) => v + (q[i] - v) * f)); };
  const lit = (c, f) => (f >= 0 ? mix(c, '#fff4dc', f) : mix(c, '#150d2a', -f));   /* lighter is warmer, darker is bluer: the light of a painting */
  const fade = (c, a) => { const q = rgb(c); return 'rgba(' + q.map(Math.round).join() + ',' + a + ')'; };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const FONT = { A: '757557', B: '656656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '67555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '61247', 3: '61216', 4: '55711', 5: '74616', 6: '34757', 7: '71122', 8: '75757', 9: '75716', '!': '22202', '?': '61202', "'": '22000', '.': '00002', '-': '00700', '+': '02720', '&': '25253', ' ': '00000', '#': '57575', ':': '02020', '/': '11244' };
  FONT['='] = '07070'; FONT.A = '25755'; FONT.B = '65656';
  /* the taller letters, 5 x 7: two hex digits a row */
  const BIG = { A: '0e11111f111111', B: '1e11111e11111e', C: '0e11101010110e', D: '1e11111111111e', E: '1f10101e10101f', F: '1f10101e101010', G: '0e11101711110f', H: '1111111f111111', I: '0e04040404040e', J: '0702020202120c', K: '11121418141211', L: '1010101010101f', M: '111b1515111111', N: '11191513111111', O: '0e11111111110e', P: '1e11111e101010', Q: '0e11111115120d', R: '1e11111e141211', S: '0f10100e01011e', T: '1f040404040404', U: '1111111111110e', V: '11111111110a04', W: '11111115151b11', X: '11110a040a1111', Y: '11110a04040404', Z: '1f01020408101f', 0: '0e11131519110e', 1: '040c040404040e', 2: '0e11010608101f', 3: '1e01010e01011e', 4: '02060a121f0202', 5: '1f101e0101110e', 6: '0608101e11110e', 7: '1f010204080808', 8: '0e11110e11110e', 9: '0e11110f01020c', '!': '04040404040004', '?': '0e110106040004', "'": '04040800000000', '-': '0000001f000000', '.': '00000000000c0c', ',': '000000000c0408', '&': '0c121408151209', ':': '000c0c000c0c00', '/': '01010204081010', ' ': '00000000000000' };
  function brush(g, w, wrap) {
    /* wrap: what is painted over the strip's right end comes in again at its left end */
    const on = (x, ww, f) => { f(x); if (wrap) { if (x + ww > w) f(x - w); if (x < 0) f(x + w); } };
    const P = {
      g: g, w: w, mix: mix, lit: lit, fade: fade, rnd: rnd, T: T,
      R(c, x, y, ww, h) { x = Math.round(x); y = Math.round(y); ww = Math.round(ww); h = Math.round(h); if (ww <= 0 || h <= 0) return; g.fillStyle = c; on(x, ww, (q) => g.fillRect(q, y, ww, h)); },
      /* a filled shape on whole pixels, never a blurred edge: [x0, y0, x1, y1, ...] */
      poly(c, a) {
        let y0 = 1e9, y1 = -1e9; for (let i = 1; i < a.length; i += 2) { y0 = Math.min(y0, a[i]); y1 = Math.max(y1, a[i]); }
        for (let y = Math.floor(y0); y < y1; y++) {
          const m = y + 0.5, xs = []; for (let i = 0, n = a.length; i < n; i += 2) { const x0 = a[i], b0 = a[i + 1], x1 = a[(i + 2) % n], b1 = a[(i + 3) % n]; if ((b0 <= m) !== (b1 <= m)) xs.push(x0 + (m - b0) / (b1 - b0) * (x1 - x0)); }
          xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) { const p = Math.round(xs[i]), q = Math.round(xs[i + 1]); if (q > p) P.R(c, p, y, q - p, 1); }
        }
      },
      oval(c, x, y, rx, ry) { for (let q = Math.ceil(-ry); q <= ry; q++) { const s = 1 - q * q / (ry * ry || 1); if (s < 0) continue; const h = Math.round(rx * Math.sqrt(s)); if (h > 0) P.R(c, x - h, y + q, h * 2, 1); } },
      disc(c, x, y, r) { P.oval(c, x, y, r, r); },
      ln(c, x0, y0, x1, y1, ww) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); ww = ww || 1; for (let i = 0; i <= n; i++) P.R(c, x0 + (x1 - x0) * i / n - (ww > 1 ? ww / 2 : 0), y0 + (y1 - y0) * i / n - (ww > 1 ? ww / 2 : 0), ww, ww); },
      /* a cable or a garland hanging between two points; at(x, y, i): every `step` pixels */
      hang(c, x0, y0, x1, y1, sag, step, at) { const n = Math.abs(x1 - x0); let py = y0, k = 0; for (let i = 0; i <= n; i++) { const f = i / n, y = Math.round(y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * sag); if (c) P.R(c, x0 + i, Math.min(y, py), 1, Math.max(1, Math.abs(y - py))); py = y; if (step && i % step === Math.floor(step / 2) && at) at(x0 + i, y, k++); } },
      /* a painted fade of a few tones, one laced into the next as in a pixel painting. stops: ['#a', '#b', ...] or [[0, '#a'], ...] */
      fadeV(x, y, ww, h, stops, tones) {
        const st = typeof stops[0] === 'string' ? stops.map((c, i) => [i / (stops.length - 1), c]) : stops, n = tones || Math.max(6, Math.round(h / 9));
        const at = (f) => { let i = 0; while (i < st.length - 2 && f > st[i + 1][0]) i++; return mix(st[i][1], st[i + 1][1], clamp((f - st[i][0]) / (st[i + 1][0] - st[i][0] || 1), 0, 1)); }, tone = Array.from({ length: n + 1 }, (_, i) => rgb(at(i / n)));
        const c = document.createElement('canvas'); c.width = 4; c.height = h; const k = c.getContext('2d'), im = k.createImageData(4, h);
        for (let q = 0; q < h; q++) for (let p = 0; p < 4; p++) { const f = q / Math.max(1, h - 1) * n, b = Math.floor(f), t = tone[Math.min(n, b + (f - b > (BAYER[(q & 3) * 4 + p] + 0.5) / 16 ? 1 : 0))], o = (q * 4 + p) * 4; im.data[o] = t[0]; im.data[o + 1] = t[1]; im.data[o + 2] = t[2]; im.data[o + 3] = 255; }
        k.putImageData(im, 0, 0); g.save(); g.translate(0, y); g.fillStyle = g.createPattern(c, 'repeat'); on(x, ww, (q) => g.fillRect(q, 0, ww, h)); g.restore();
      },
      /* light: added to what is there */
      glow(c, x, y, r, a, ry) { const f = (q) => { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a == null ? 1 : a; g.translate(q, y); if (ry) g.scale(1, ry / r); const k = g.createRadialGradient(0, 0, 0, 0, 0, r); k.addColorStop(0, c); k.addColorStop(0.45, fade(c, 0.32)); k.addColorStop(1, fade(c, 0)); g.fillStyle = k; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }; on(x - r, r * 2, (q) => f(q + r)); },
      dark(x, y, r, a, ry) { const f = (q) => { g.save(); g.globalAlpha = a; g.translate(q, y); if (ry) g.scale(1, ry / r); const k = g.createRadialGradient(0, 0, 0, 0, 0, r); k.addColorStop(0, 'rgba(12,8,30,1)'); k.addColorStop(1, 'rgba(12,8,30,0)'); g.fillStyle = k; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }; on(x - r, r * 2, (q) => f(q + r)); },
      hole(x, y, ww, h) { on(x, ww, (q) => g.clearRect(q, y, ww, h)); },
      /* a box with a light and a dark edge; o: an outline */
      box(c, x, y, ww, h, o) { if (o) P.R(o, x - 1, y - 1, ww + 2, h + 2); P.R(c, x, y, ww, h); P.R(lit(c, 0.28), x, y, ww, 1); P.R(lit(c, 0.14), x, y, 1, h); P.R(lit(c, -0.28), x, y + h - 1, ww, 1); P.R(lit(c, -0.2), x + ww - 1, y, 1, h); },
      round(c, x, y, ww, h) { P.R(c, x + 1, y, ww - 2, h); P.R(c, x, y + 1, ww, h - 2); },
      /* small square letters, k: how many pixels a dot is */
      text(s, x, y, c, k) { k = k || 1; for (const ch of String(s).toUpperCase()) { const f = FONT[ch] || FONT['?']; for (let r = 0; r < 5; r++) { const b = +f[r]; for (let q = 0; q < 3; q++) if (b & (4 >> q)) P.R(c, x + q * k, y + r * k, k, k); } x += 4 * k; } return x; },
      /* taller letters (5 x 7 dots); bold: 1 px thicker. They are 6 (bold 7) dots apart */
      big(s, x, y, c, k, bold) { k = k || 1; for (const ch of String(s).toUpperCase()) { const f = BIG[ch] || BIG['?']; for (let r = 0; r < 7; r++) { const b = parseInt(f.substr(r * 2, 2), 16); for (let q = 0; q < 5; q++) if (b & (16 >> q)) P.R(c, x + q * k, y + r * k, k + (bold ? 1 : 0), k); } x += (bold ? 7 : 6) * k; } return x; },
      star(c, x, y, r) { P.R(c, x - r, y, r * 2 + 1, 1); P.R(c, x, y - r, 1, r * 2 + 1); if (r > 1) P.R(c, x - 1, y - 1, 3, 3); },
      clip(x, y, ww, h, f) { g.save(); g.beginPath(); g.rect(x, y, ww, h); g.clip(); f(); g.restore(); }
    };
    return P;
  }
  /* what stands under a street, seen through a gap in it. 'stone': an old quay wall with piles; 'paper': the edges of pages; 'cloud': nothing but dusk */
  function wallPaint(P, c, kind) { c = lit(c, 0.1);
    P.R(c, 0, 0, 192, 96); if (kind === 'cloud') { for (let i = 0; i < 14; i++) P.R(lit(c, 0.1), (i * 53) % 192, 6 + (i * 29) % 84, 14 + i % 4 * 6, 1); return; }
    if (kind === 'paper') { for (let y = 3; y < 96; y += 4) P.R(lit(c, y % 8 === 3 ? 0.13 : -0.16), 0, y, 192, 1); for (let i = 0; i < 9; i++) P.R(lit(c, 0.24), (i * 67) % 192, 3 + (i * 28) % 92, 18, 1); return; }
    for (let y = 0, r = 0; y < 96; y += 12, r++) { P.R(lit(c, -0.34), 0, y + 11, 192, 1); P.R(lit(c, 0.16), 0, y, 192, 1); for (let x = (r % 2) * 12; x < 192; x += 24) { const k = (x * 7 + r * 31) % 5; if (k < 2) P.R(lit(c, k ? 0.07 : -0.1), x, y + 1, 23, 10); P.R(lit(c, -0.34), x + 23, y, 1, 11); } }
    for (const x of [34, 130]) { P.R(lit(c, -0.5), x - 1, 0, 11, 96); P.R(lit(c, 0.2), x, 0, 9, 96); P.R(lit(c, 0.36), x + 1, 0, 2, 96); P.R(lit(c, -0.05), x + 6, 0, 3, 96); for (const y of [20, 68]) { P.R(lit(c, -0.4), x - 1, y, 11, 4); P.R(lit(c, 0.3), x, y, 9, 1); } } for (let i = 0; i < 12; i++) P.R(lit(c, 0.2), (i * 71) % 190, 16 + (i * 37) % 76, 3, 1);
  }
  function canvas(w, h, paint, dy, wrap, dx) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.translate(dx || 0, dy || 0); paint(brush(g, w, wrap)); return c; }

  /* ---- what floats in the air ---- */
  const AIR = {
    dust: { n: 34, c: ['#ffe9b8', '#ffffff', '#ffd79a'], vx: 0.05, vy: -0.06, sway: 10, s: 1, a: 0.5, tw: true },
    fly: { n: 18, c: ['#ffe97a', '#d8ff8a'], vx: 0.06, vy: -0.03, sway: 16, s: 1, a: 0.95, tw: true, glow: '#ffe97a' },
    leaf: { n: 16, c: ['#f0a03c', '#e8703a', '#f6cf5a'], vx: 0.35, vy: 0.42, sway: 16, s: 2, a: 0.9 },
    petal: { n: 18, c: ['#ffd1e4', '#ffffff', '#ffb3cf'], vx: 0.4, vy: 0.34, sway: 18, s: 2, a: 0.9 },
    snow: { n: 46, c: ['#ffffff', '#dfeaff'], vx: 0.12, vy: 0.55, sway: 8, s: 1, a: 0.85, big: 6 },
    spark: { n: 20, c: ['#ffb84a', '#ff7a3a', '#ffe08a'], vx: 0.1, vy: -0.6, sway: 7, s: 1, a: 0.9, tw: true, glow: '#ff9a3a' },
    bubble: { n: 18, c: ['#d8f4ff', '#a8e4ff'], vx: 0, vy: -0.4, sway: 6, s: 2, a: 0.6 },
    rain: { n: 60, c: ['#a9c4ee'], vx: -0.9, vy: 5.2, sway: 0, s: 1, a: 0.42, long: 7 }
  };
  const SC = Array.from({ length: 80 }, (_, i) => { const r = rnd(i * 7919 + 13); return [r(), r(), r(), r()]; });

  function make(id, def, L) {
    const S = { id: id, def: def, L: L, pics: [], skyPic: null, skyW: 0, shaft: null, cells: new Set(), things: [] };
    const key = (x, y) => y * 4096 + x;
    for (const d of (def.dress || []).concat(!def.mine && B.places ? B.places(id) : [])) {   /* (places: what both looks share in the longer levels, 1-5 to 2-4: index.html, PLACE) */
      const [a, b, c, e] = d.at, m = d.m || [0, 0, 0, 0]; if (!d.deco) for (let y = b; y <= e; y++) for (let x = a; x <= c; x++) S.cells.add(key(x, y));
      S.things.push({ d: d, x: a * T - m[0], y: b * T - m[1], w: (c - a + 1) * T + m[0] + m[2], h: (e - b + 1) * T + m[1] + m[3], m: m, c: null });
    }
    const real = () => B.L === S.L;   /* (the inside of the ground, painted for a tall picture, is not a place of the level) */
    const dressed = (x, y) => S.cells.size > 0 && real() && S.cells.has(key(x, y));
    const filled = (x, y) => (B.solid(x, y) || B.isSlope(B.tileAt(x, y))) && !dressed(x, y);

    S.tile = function (t, tx, ty, x, y, bare) {
      if (dressed(tx, ty)) return true;
      if (!def.tile) return false;
      /* (def.mine, a level of his own: every 24 blocks the same, so no zone that belongs to one spot of the story's level) */
      const g = B.ctx, i = { u: !bare && !filled(tx, ty - 1), d: !filled(tx, ty + 1), l: !filled(tx - 1, ty), r: !filled(tx + 1, ty), h: hash(tx, ty) % 97, real: real(), L: L };
      if (t === 7) { i.l = B.tileAt(tx - 1, ty) !== 7; i.r = B.tileAt(tx + 1, ty) !== 7; }
      i.thin = i.u && i.d; g.save(); g.translate(x, y); try { return def.tile(brush(g, 1e9), t, def.mine ? mod(tx, 24) : tx, ty, i) !== false; } finally { g.restore(); }
    };
    /* the old pictures laid over some blocks (`skins` in a level: steel, granite, arcade, tower, car ...): left out when the look says so, or when it dresses those blocks itself */
    S.noCars = def.cars === false;   /* the train cars of the old look stay away: the look paints them in tile() */
    S.noSkin = (k) => def.skins === false || (Array.isArray(def.skins) && def.skins.indexOf(k[0]) >= 0) || (typeof def.skins === 'function' && !!def.skins(k[0], k[1], k[2])) || dressed(k[1], k[2]);
    S.capsAt = (tx, ty) => (typeof def.caps === 'function' ? def.caps(def.mine ? mod(tx, 24) : tx, ty) : def.caps) || [def.top, 'rgba(255,255,255,.34)', 'rgba(0,0,0,.24)', 5];

    /* a trampoline: a sprung mat in a frame; let into the floor, or standing on it. spring: [mat, its stripe, frame] in a look changes the colours */
    S.spring = function (tx, ty, x, y) {
      if (dressed(tx, ty)) return true;   /* (a mattress) */
      const P = brush(B.ctx, 1e9), g = B.ctx, C = def.spring || ['#e8405a', '#fff0d8', '#3f7ac8'], floor = B.tileAt(tx - 1, ty) === 1 || B.tileAt(tx + 1, ty) === 1 || filled(tx - 1, ty) || filled(tx + 1, ty), a = B.tileAt(tx - 1, ty) !== 6, b = B.tileAt(tx + 1, ty) !== 6;
      const q = Math.round(Math.max(0, Math.sin(B.frame / 9)) * 1.4), arrow = Math.floor(B.frame / 7 + tx * 2) % 9;
      g.save(); g.translate(x, y); if (floor) { P.R('#1b1220', 0, 0, 16, 16); P.R(lit(C[2], -0.6), a ? 1 : 0, 1, 16 - (a ? 1 : 0) - (b ? 1 : 0), 14); P.R(lit(C[2], -0.72), a ? 1 : 0, 12, 16 - (a ? 1 : 0) - (b ? 1 : 0), 4); } else P.R('rgba(12,8,30,.35)', 1, 15, 14, 2);
      const t0 = floor ? 0 : 5; for (const k of [4, 11]) for (let v = t0 + 5; v < 14; v += 3) { P.R('#1b1220', k - 2, v, 5, 2); P.R('#c8d0e0', k - 2, v, 5, 1); }
      P.R('#1b1220', a ? 0 : -1, t0 + 1 + q, 16 + (a ? 0 : 1) + (b ? 0 : 1), 5); P.R(C[0], a ? 1 : 0, t0 + 1 + q, 16 - (a ? 1 : 0) - (b ? 1 : 0), 4); for (let k = 0; k < 4; k++) if ((k + tx * 4) % 2) P.R(C[1], k * 4, t0 + 1 + q, 4, 4); P.R(lit(C[0], 0.6), a ? 1 : 0, t0 + 1 + q, 16 - (a ? 1 : 0) - (b ? 1 : 0), 1); P.R('rgba(40,10,40,.3)', a ? 1 : 0, t0 + 4 + q, 16 - (a ? 1 : 0) - (b ? 1 : 0), 1);
      P.R(lit(C[2], -0.3), a ? 0 : 0, 14, 16, 2); P.R(C[2], 0, 14, 16, 1); g.globalAlpha = 1 - arrow / 9; P.R('#fff3b8', 7, t0 - 3 - arrow, 2, 1); P.R('#fff3b8', 6, t0 - 2 - arrow, 4, 1); P.R('#fff3b8', 5, t0 - 1 - arrow, 2, 1); P.R('#fff3b8', 9, t0 - 1 - arrow, 2, 1); g.globalAlpha = 1; g.restore(); return true;
    };
    function sky(W) {
      if (!S.skyPic || S.skyW !== W) {
        S.skyW = W; const k = typeof def.sky === 'function' ? def.sky : (P, w) => P.fadeV(0, -UP, w, UP + FLOOR, def.sky, 40);
        S.skyPic = canvas(W, UP + FLOOR, (P) => k(P, W, UP + FLOOR), UP); S.skyTop = '#000';
        try { const q = S.skyPic.getContext('2d').getImageData(0, 0, 1, 1).data; S.skyTop = 'rgb(' + q[0] + ',' + q[1] + ',' + q[2] + ')'; } catch (e) { /* stays */ }
      }
      return S.skyPic;
    }
    const strip = (q, n) => S.pics[n] || (S.pics[n] = canvas(q.w, q.h || FLOOR - (q.y || 0), (P) => q.paint(P, q.w, q.h || FLOOR - (q.y || 0)), -(q.y || 0), true));
    /* paints one strip that is still missing (more: is there one?), so that a place can be ready before it is seen */
    S.warm = function () { const n = (def.layers || []).findIndex((q, i) => q.paint && !S.pics[i]); if (n >= 0) strip(def.layers[n], n); }; Object.defineProperty(S, 'more', { get: () => (def.layers || []).some((q, i) => q.paint && !S.pics[i]) });
    /* the place behind the level. up: how many pixels above y 0 are in the picture */
    S.back = function (up, climb) {
      const g = B.ctx, W = B.W, cam = B.camX, t = B.frame, lite = B.lite, foot = [];
      if (def.sky) { const c = sky(W); if (up > UP) { g.fillStyle = S.skyTop; g.fillRect(0, -up, W, up - UP + 1); } g.drawImage(c, 0, -UP); }
      (def.layers || []).forEach((q, n) => {
        const w = q.w, off = -Math.round(mod(cam * q.p, w)), y = q.y || 0, h = q.h || FLOOR - y;
        if (q.over && up > -y) { g.fillStyle = q.over; g.fillRect(0, -up, W, y + up); }
        if (q.paint) { const c = strip(q, n); for (let x = off; x < W; x += w) g.drawImage(c, x, y); if (climb > 0 && y + h >= FLOOR && q.foot !== false) foot.push([c, off, w, FLOOR - y - 1]); }
        if (q.live) { const P = S.pen || (S.pen = brush(g, 1e9)); P.g = g; const pen = g === S.penG ? S.pen : (S.penG = g, S.pen = brush(g, 1e9)); for (let x = off; x < W; x += w) q.live(pen, x, t, W, lite); }
      });
      /* he has climbed a little: the floor of the level goes down faster than the picture, so the picture's own foot goes on under it */
      if (climb > 0) { const deep = Math.max(60, B.H - FLOOR); g.fillStyle = def.foot || mix(def.ground, '#150d2a', 0.4); g.fillRect(0, FLOOR, W, deep); if (def.wall) { const c = S.wal || (S.wal = canvas(192, 96, (P) => wallPaint(P, mix(def.foot, def.ground, 0.5), def.wall), 0, true)); for (let x = -Math.round(mod(cam * 0.3, 192)); x < W; x += 192) for (let y = 0; y < deep; y += 96) g.drawImage(c, x, FLOOR + y); } if (!def.foot) for (const f of foot) for (let x = f[1]; x < W; x += f[2]) g.drawImage(f[0], 0, f[3], f[2], 1, x, FLOOR, f[2], deep); if (deep > 60) { const q = g.createLinearGradient(0, FLOOR, 0, FLOOR + deep); q.addColorStop(0, 'rgba(10,6,24,0)'); q.addColorStop(0.5, 'rgba(10,6,24,.5)'); g.fillStyle = q; g.fillRect(0, FLOOR, W, deep); } }   /* (every layer's own foot, far to near: a gap in the nearest one shows the next, never black) */
    };
    /* the Builder's screen: the same place behind the blocks he is putting down. sink: how far it has gone down because he looks up; far: only the sky (zoomed out) */
    S.room = function (sink, climb, far) {
      const g = B.ctx; g.fillStyle = mix(def.ground, '#0b0820', 0.78); g.fillRect(0, 0, B.W, B.H);
      if (far) { if (def.sky) g.drawImage(sky(B.W), 0, UP - FLOOR, B.W, 2 * FLOOR, 0, 0, B.W, B.H); return; }
      g.save(); g.translate(0, sink); S.back(sink, climb); S.air(sink); g.restore();
    };
    /* inside the ground, below the level's picture: x0 .. x1 on the screen, y: the level's bottom edge, h: how much of it shows */
    S.under = function (x0, w, y, h) {
      const u = def.under; if (!u) return false; if (!S.und) S.und = canvas(u.w, 420, (P) => u.paint(P, u.w, 420), 0, true);
      const g = B.ctx, cam = Math.round(B.camX); g.save(); g.beginPath(); g.rect(x0, y, w, h); g.clip(); for (let x = -mod(cam, u.w); x < x0 + w; x += u.w) if (x + u.w > x0) for (let d = 0; d < h; d += 420) g.drawImage(S.und, x, y + d); g.restore(); return true;
    };
    /* where the way goes down into a hollow, the bank behind it: the ground's own picture again, lighter than in a hole, under a lip in the ground's colour (it used to be a flat black slab) */
    S.bank = function (y, h, p) {
      const u = def.under; if (!u) return false; if (!S.und) S.und = canvas(u.w, 420, (P) => u.paint(P, u.w, 420), 0, true);
      const g = B.ctx, W = B.W + 16; g.save(); g.beginPath(); g.rect(-8, y, W, h); g.clip(); g.fillStyle = mix(def.ground, '#0b0820', 0.6); g.fillRect(-8, y, W, h);
      for (let X = -8 - mod(p, u.w); X < W; X += u.w) for (let d = 0; d < h; d += 420) g.drawImage(S.und, X, y + d);
      const q = g.createLinearGradient(0, y, 0, y + Math.max(h, 60)); q.addColorStop(0, fade('#0b0820', 0.5)); q.addColorStop(Math.min(1, 14 / Math.max(h, 60)), fade('#0b0820', 0.22)); q.addColorStop(1, fade('#0b0820', 0.6)); g.fillStyle = q; g.fillRect(-8, y, W, h);
      g.fillStyle = mix(def.ground, '#0b0820', 0.35); g.fillRect(-8, y, W, 3); g.fillStyle = mix(def.ground, '#ffffff', 0.18); g.fillRect(-8, y, W, 1); g.restore(); return true;
    };
    /* a shut gate, one block of it: planks in the level's own colours, an iron band with gold rivets on every block, a cap on top and a dark foot (it used to be a plain black pillar) */
    S.gate = function (tx, ty, x, y) {
      const g = B.ctx, up = B.tileAt(tx, ty - 1) !== 5, dn = B.tileAt(tx, ty + 1) !== 5, a = mix(def.ground, '#8a5a34', 0.45), R = (c, X, Y, w, h) => { g.fillStyle = c; g.fillRect(x + X, y + Y, w, h); };
      R('#150f22', 0, 0, 16, 16); R(a, 1, 0, 14, 16); for (const k of [1, 6, 11]) { R(mix(a, '#ffffff', 0.2), k, 0, 1, 16); R(mix(a, '#0b0820', 0.42), k + 3 + (k > 6 ? 0 : 1), 0, 1, 16); }
      R('#2b2438', 0, 5, 16, 5); R('#5a5272', 0, 5, 16, 1); R('#171225', 0, 9, 16, 1); for (const k of [2, 7, 12]) { R('#ffd75e', k, 6, 2, 2); R('#b07a22', k, 8, 2, 1); }
      if (up) { R('#150f22', -2, 0, 20, 5); R(def.top, -1, 1, 18, 3); R(mix(def.top, '#ffffff', 0.45), -1, 1, 18, 1); } if (dn) { R('#150f22', -1, 13, 18, 3); R('#5a5272', 0, 13, 16, 1); }
    };
    /* a hole in the floor, seen into: the ground's own picture on its far side (it moves slower, so it has depth), darker the deeper, with its two sides catching a little light at the top.
       x, w: on the screen; y: the floor; h: how much of it shows; p: how far the far side has moved */
    S.well = function (x, w, y, h, p) {
      const u = def.under; if (!u) return false; if (!S.und) S.und = canvas(u.w, 420, (P) => u.paint(P, u.w, 420), 0, true);
      const g = B.ctx, deep = def.foot || mix(def.ground, '#0b0820', 0.75); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      for (let X = -mod(p, u.w); X < x + w; X += u.w) if (X + u.w > x) for (let d = 0; d < h; d += 420) g.drawImage(S.und, X, y + d);
      const q = g.createLinearGradient(0, y, 0, y + Math.max(h, 48)); q.addColorStop(0, fade('#0b0820', 0.42)); q.addColorStop(Math.min(1, 48 / Math.max(h, 48)), fade('#0b0820', 0.7)); q.addColorStop(1, fade('#0b0820', 0.86)); g.fillStyle = q; g.fillRect(x, y, w, h);
      for (const k of [0, 1]) { const e = k ? x + w : x, i = k ? -1 : 1, X = (n, m) => (i > 0 ? e + n : e - n - m); g.fillStyle = fade('#0b0820', 0.35); g.fillRect(X(3, 5), y, 5, h); g.fillStyle = mix(deep, def.ground, 0.45); g.fillRect(X(0, 3), y, 3, h); g.fillStyle = mix(def.ground, '#ffffff', 0.12); g.fillRect(X(2, 1), y, 1, Math.min(h, 40)); }
      g.restore(); return true;
    };
    /* sunbeams, and what floats in them */
    S.air = function (up) {
      const g = B.ctx, W = B.W, cam = B.camX, t = B.frame, lite = B.lite;
      if (def.shafts && !lite) for (const s of def.shafts) {
        const w = s.w; s.c = s.c && s.for === S ? s.c : (s.for = S, canvas(w + 160, FLOOR + 40 + (s.up = Math.max(0, ...s.list.map((q) => -q[1]))), (P) => { const k = P.g; for (const [x, y0, y1, ww, lean, col, a] of s.list) { const q = k.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, fade(col, a)); q.addColorStop(0.55, fade(col, a * 0.5)); q.addColorStop(1, fade(col, 0)); k.fillStyle = q; for (const [e, z] of [[0, 0.8], [2, 0.7], [5, 0.7]]) { k.globalAlpha = z; k.beginPath(); k.moveTo(80 + x + e, y0); k.lineTo(80 + x + ww - e, y0); k.lineTo(80 + x + ww + lean + e * 0.5, y1); k.lineTo(80 + x + lean - e, y1); k.fill(); } k.globalAlpha = 1; } }, s.up));   /* (a beam may start high above the level: it shows on an upright phone) */
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = B.reduced ? 0.85 : 0.82 + Math.sin(t / 95) * 0.18; for (let x = -Math.round(mod(cam * s.p, w)); x < W + 80; x += w) g.drawImage(s.c, x - 80, -s.up); g.restore();
      }
      const a = def.air; if (!a) return; const K = AIR[Array.isArray(a) ? a[0] : a]; if (!K) return;
      const cols = Array.isArray(a) && a.length > 1 ? a.slice(1) : K.c, n = lite ? Math.ceil(K.n / 3) : Math.round(K.n * W / 432), H = FLOOR + up, tt = B.reduced ? t * 0.25 : t;
      for (let i = 0; i < n; i++) {
        const q = SC[i % 80], z = 0.5 + q[2] * 0.6, x = mod(q[0] * W * 1.7 + i * 53 + tt * K.vx * z - cam * (0.35 + q[2] * 0.4) + Math.sin(tt / (50 + q[3] * 60) + i) * K.sway, W + 20) - 10, y = mod(q[1] * H + i * 31 + tt * K.vy * z + (K.sway ? Math.sin(tt / 70 + i * 2) * 4 : 0), H) - up;
        const al = K.a * (K.tw ? 0.35 + 0.65 * Math.abs(Math.sin(tt / (34 + q[3] * 40) + i)) : 0.55 + q[2] * 0.45); g.globalAlpha = al; g.fillStyle = cols[i % cols.length];
        const s = K.big && i % K.big === 0 ? K.s + 1 : K.s;
        if (K.long) { g.fillRect(Math.round(x), Math.round(y), 1, K.long); continue; }
        if (K.glow && !lite) { g.globalAlpha = al * 0.22; g.fillRect(Math.round(x) - 2, Math.round(y) - 1, 5, 3); g.fillRect(Math.round(x) - 1, Math.round(y) - 2, 3, 5); g.globalAlpha = al; }
        if (s === 2 && K.vy > 0) { const f = (t + i * 9 >> 3) % 4; g.fillRect(Math.round(x), Math.round(y), f % 2 ? 1 : 3, f % 2 ? 3 : 1); g.fillRect(Math.round(x) + (f % 2 ? 1 : 0), Math.round(y) + 1, f === 2 ? 1 : 2, 1); } else g.fillRect(Math.round(x), Math.round(y), s, s);
      }
      g.globalAlpha = 1;
    };
    /* what fills the trenches of Worlds 12 to 15 (the portal's glitch, lava, flood water, snow): deep, glowing, alive. Same edges as before: only paint.
       x0..x1, top..y1 on the screen; col: its colour as [r, g, b]; rim: the surface; bits: its two sparks */
    S.pool = function (x0, x1, top, y1, col, rim, bits, ox, kind, see) {   /* see: how much of what is in it still shows (the rising tide) */
      const g = B.ctx, t = B.reduced ? B.frame * 0.3 : B.frame, w = x1 - x0, h = y1 - top, c = (k, a) => 'rgba(' + col.map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))).join(',') + ',' + a + ')', snow = kind === 'snow', hot = kind === 'lava', wet = kind === 'flood' || kind === 'tide';
      const q = g.createLinearGradient(0, top, 0, top + Math.min(h, 230)); const o = 1 - (see || 0); q.addColorStop(0, c(0.12, 0.95 * o)); q.addColorStop(0.16, c(-0.12, 0.95 * o)); q.addColorStop(0.55, c(-0.5, Math.min(0.98, o + 0.1))); q.addColorStop(1, c(-0.78, 0.98)); g.fillStyle = q; g.fillRect(x0, top, w, h);
      g.save(); g.beginPath(); g.rect(x0, top - 40, w, h + 40); g.clip();
      /* slow bands that slide past each other */
      for (let r = 0, y = top + 12; y < y1 && r < 14; r++, y += 13 + (r % 3) * 4) { g.fillStyle = r % 2 ? c(0.3, 0.13) : c(-0.6, 0.2); const m = 58 + (r * 23) % 40; for (let x = x0 - mod(ox * 1 + (r % 2 ? 1 : -1) * t * (0.18 + (r % 3) * 0.08) + r * 31, m); x < x1; x += m) g.fillRect(Math.round(x), y, 16 + (r * 11) % 26, r % 3 ? 2 : 3); }
      /* sparks, bubbles or embers on their way up; the biggest in front */
      const n = Math.min(46, Math.max(5, Math.round(w * Math.min(h, 200) / 760)));
      for (let i = 0; i < n; i++) { const z = SC[i % 80], hh = Math.min(h, 220) + 8, y = top + hh - mod(z[1] * hh + i * 17 + t * (0.16 + z[2] * 0.42), hh), up = 1 - (y - top) / hh, x = x0 + mod(z[0] * w * 1.3 + i * 29 + Math.sin(t / 34 + i) * 5, Math.max(1, w)), e = i % 7 === 0 ? 4 : i % 3 ? 2 : 3;
        g.globalAlpha = (0.2 + 0.75 * up) * (0.6 + 0.4 * Math.sin(t / 15 + i * 2)); g.fillStyle = i % 5 === 0 ? '#ffffff' : bits[i % 2]; if ((wet || snow) && e > 2) { g.fillRect(Math.round(x), Math.round(y), e, 1); g.fillRect(Math.round(x), Math.round(y) + e, e, 1); g.fillRect(Math.round(x) - 1, Math.round(y) + 1, 1, e - 1); g.fillRect(Math.round(x) + e, Math.round(y) + 1, 1, e - 1); } else g.fillRect(Math.round(x), Math.round(y), e, e); }
      g.globalAlpha = 1;
      /* the surface: a darker swell behind, the bright one in front with its shine */
      const y0 = (x, f, a) => Math.round(Math.sin((x + ox) / f + t / 9) * a + Math.sin((x + ox) / (f * 2.7) - t / 23) * a * 0.7);
      for (let x = x0 - mod(ox, 2) - 2; x < x1; x += 2) { const b = y0(x + 40, 9, 1.7) - 3, k = y0(x, 6, 1.5); g.fillStyle = c(-0.3, 0.9); g.fillRect(x, top + b, 2, 6); g.fillStyle = c(0.22, 1); g.fillRect(x, top + k + 1, 2, 5); g.fillStyle = rim; g.fillRect(x, top + k, 2, 2); if (mod(x + ox + (t >> 2), 46) < 9) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x, top + k + 3, 2, 1); } }
      /* what jumps out of it: little squares of the glitch, drops, embers */
      if (!snow && !lite1()) for (let i = 0; i < Math.max(1, Math.round(w / 40)); i++) { const T0 = 92 + i * 13 % 50, u = mod(t + i * 41, T0) / T0; if (u > 0.55) continue; const v = u / 0.55, x = x0 + mod(i * 61 + Math.floor((t + i * 41) / T0) * 37, Math.max(1, w - 8)) + 4 + v * 6, y = top - Math.sin(v * Math.PI) * (10 + i * 7 % 9); g.globalAlpha = 1 - v * 0.6; g.fillStyle = i % 2 ? rim : bits[i % 2 ? 0 : 1]; g.fillRect(Math.round(x), Math.round(y), hot || wet ? 2 : 3, hot || wet ? 2 : 3); }
      g.globalAlpha = 1;
      /* its light on the air above, and the dark where it meets the walls */
      if (!lite1()) { const l = g.createLinearGradient(0, top - 26, 0, top + 2); l.addColorStop(0, c(0.3, 0)); l.addColorStop(1, c(0.3, hot ? 0.4 : snow ? 0.12 : 0.28)); g.globalCompositeOperation = 'lighter'; g.fillStyle = l; g.fillRect(x0, top - 26, w, 28); g.globalCompositeOperation = 'source-over'; }
      g.restore();
    };
    const lite1 = () => B.lite;
    /* the real things of this level, in front of the place and behind the blocks */
    /* water (or mud, lava, paint) in the holes of the floor */
    const hole = (c) => c >= 0 && c < S.L.w && (B.tileAt(c, 12) === 0 || B.tileAt(c, 12) === 7 || dressed(c, 12)) && !B.tileAt(c, 13) && !B.tileAt(c, 14);
    S.pits = function () {
      const q = def.pit; if (!q || !S.L.w) return; const g = B.ctx, W = B.W, cam = Math.round(B.camX), t = B.frame * (q.slow || 1), C = q.c, y = 12 * T + (q.y == null ? 4 : q.y);
      for (let a = Math.max(0, Math.floor(cam / T) - 1), e = Math.floor((cam + W) / T) + 1; a <= e; a++) {
        if (!hole(a)) continue; const a0 = a; while (a < e && hole(a + 1)) a++; const x = a0 * T - cam, w = (a - a0 + 1) * T; g.save(); g.beginPath(); g.rect(x, y - 3, w, 520); g.clip();
        const dp = Math.round(B.camY || 0) + B.H - 240;   /* how far below the level's own edge the picture goes (upright) */
        if (dp > 24 && def.under) {   /* deep water: the ground's own picture shows through it more and more, so the column melts into what lies below instead of cutting it in two */
          g.fillStyle = C[0]; g.fillRect(x, y, w, 240 - y); S.under(x, w, 240, dp); const sh = g.createLinearGradient(0, 240, 0, 240 + dp); sh.addColorStop(0, 'rgba(4,6,20,.22)'); sh.addColorStop(1, 'rgba(4,6,20,.68)'); g.fillStyle = sh; g.fillRect(x, 240, w, dp);
          const wa = g.createLinearGradient(0, 240, 0, 240 + Math.max(dp, 150)); wa.addColorStop(0, C[0]); wa.addColorStop(0.35, fade(C[0], 0.78)); wa.addColorStop(1, fade(C[0], 0.4)); g.fillStyle = wa; g.fillRect(x, 240, w, dp);
        } else { g.fillStyle = C[0]; g.fillRect(x, y, w, 520); }
         g.fillStyle = mix(C[0], C[1], 0.5); g.fillRect(x, y, w, 26); g.fillStyle = C[1]; g.fillRect(x, y, w, 11);
        for (let k = Math.floor((x + cam) / 4) * 4; k < x + cam + w; k += 4) { const s = Math.sin((k + t * 0.7) / 11) + Math.sin((k - t * 0.45) / 7) * 0.6, d = Math.round(s); g.fillStyle = C[1]; g.fillRect(k - cam, y - 1 + d, 4, 4); g.fillStyle = C[2]; g.fillRect(k - cam, y - 1 + d, 4, 2); if (s > 0.9 || s < -1.1) { g.fillStyle = C[3]; g.fillRect(k - cam, y - 1 + d, 4, 1); } }
        for (let k = 0; k < w / 9; k++) { const h = hash(a0 * 9 + k, 5), X = x + mod(h % w + t * (0.1 + (h % 5) * 0.03), w), Y = y + 7 + h % 34; g.globalAlpha = 0.7 - (Y - y) / 70; g.fillStyle = h % 3 ? C[2] : C[3]; g.fillRect(Math.round(X), Y, 4 + h % 8, 1); } g.globalAlpha = 1;
        g.fillStyle = 'rgba(12,8,30,.28)'; g.fillRect(x, y, 2, 520); g.fillRect(x + w - 2, y, 2, 520);
        g.restore(); if (q.glow && !B.lite) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.3 + Math.sin(t / 30) * 0.05; const G = g.createLinearGradient(0, y - 46, 0, y); G.addColorStop(0, fade(C[2], 0)); G.addColorStop(1, fade(C[2], 0.7)); g.fillStyle = G; g.fillRect(x, y - 46, w, 46); g.restore(); }
      }
    };
    S.objects = function () {
      S.pits(); const g = B.ctx, W = B.W, cam = Math.round(B.camX), t = B.frame;
      for (const o of S.things) {
        const x = o.x - cam; if (x > W + 4 || x + o.w < -4) continue;
        if (o.d.thin) { g.save(); g.translate(x + o.m[0], 0); o.d.live(null, t, B); g.restore(); continue; }   /* (such a place keeps its own picture) */
        if (!o.c) o.c = canvas(o.w, o.h, (P) => o.d.paint(P, o.w - o.m[0] - o.m[2], o.h - o.m[1] - o.m[3]), o.m[1], false, o.m[0]);
        g.drawImage(o.c, x, o.y); if (o.d.live) { g.save(); g.translate(x + o.m[0], o.y + o.m[1]); o.d.live(brush(g, 1e9), t, B); g.restore(); }
      }
      S.ahead(cam, W);
    };
    /* 2026-12-26: what stands further on is painted before he gets there, one picture at a time (a big one took so long that the game stopped for a moment just when it came into sight): in the
       first seconds, while the level's name is up, the whole way, the nearest first; later what is up to three screens ahead */
    S.ahead = function (cam, W) {
      if (S.aheadT > 0) { S.aheadT--; return; } S.aheadN = (S.aheadN || 0) + 1; const start = S.aheadN < 60; S.aheadT = start ? 2 : 5; let best = null, d = start ? 1e9 : 3 * W;
      for (const o of S.things) { if (o.c || o.d.thin || !o.d.paint) continue; const q = o.x > cam ? o.x - cam - W : (cam - o.x - o.w) * 2; if (q < d) { d = q; best = o; } }
      if (best) best.c = canvas(best.w, best.h, (P) => best.d.paint(P, best.w - best.m[0] - best.m[2], best.h - best.m[1] - best.m[3]), best.m[1], false, best.m[0]); else S.aheadT = 40;
    };
    S.free = function () { for (const c of S.pics.concat(S.things.map((o) => o.c), [S.skyPic, S.und, S.wal])) if (c) c.width = 0; S.pics = []; S.skyPic = S.und = S.wal = null; for (const o of S.things) o.c = null; for (const s of def.shafts || []) if (s.for === S && s.c) { s.c.width = 0; s.c = null; } };
    return S;
  }

  const K = { mix: mix, lit: lit, fade: fade, rnd: rnd, hash: hash, T: T, FLOOR: FLOOR, mod: mod, pic: canvas, brush: brush };   /* pic(w, h, paint(P)): one small picture, kept by who asks for it (a coat that swings) */
  K.place = (id) => (B.rooms ? B.rooms(id) : []);   /* 2026-12-25: the places that both looks share (index.html, block "THE LONGER LEVELS"), put into a look's `dress` */
  if (window.KV_SCENERY) window.KV_SCENERY(K);   /* looks/scenery.js: K.S, K.tiles */
  const worlds = {}; let cur = null;
  return {
    K: K,
    of(id, L) {
      const w = 'w' + String(id.split('-')[0]).padStart(2, '0'); if (!worlds[w]) { if (!window.KV_LOOKS[w]) return null; worlds[w] = window.KV_LOOKS[w](K); }
      const def = worlds[w][id]; if (!def) return null; if (cur) cur.free(); cur = make(id, def, L); return cur;
    },
    /* a level of his own (the Builder): the place of one painting, the ground of another, and nothing that belongs to one spot. The same pictures stay while he builds */
    mine(bg, gs, L) {
      const key = 'mine ' + bg + '+' + gs; if (cur && cur.id === key) { cur.L = L; return cur; }
      const get = (id) => { const w = 'w' + String(id.split('-')[0]).padStart(2, '0'); if (!worlds[w]) { if (!window.KV_LOOKS[w]) return null; worlds[w] = window.KV_LOOKS[w](K); } return worlds[w][id] || null; };
      const A = get(bg), G = get(gs); if (!A || !G) return null;
      const def = Object.assign({}, A, { mine: true, dress: null, skins: false, cars: undefined }); for (const k of ['ground', 'top', 'brick', 'tile', 'caps', 'drip', 'under', 'foot', 'spring', 'pit']) def[k] = G[k];
      if (bg !== gs) def.foot = G.foot; if (cur) cur.free(); cur = make(key, def, L); return cur;
    },
    /* one place by itself (the New Year's special: nye/lookN.js): back(up, climb), air(up), free() */
    place(id, def, L) { return make(id, def, L); },
    /* the brush on a picture of your own */
    brushOn(c) { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return brush(g, c.width); },
    clear() { if (cur) cur.free(); cur = null; }
  };
};
