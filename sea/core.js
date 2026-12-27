/* ============================================================================
   THE SEA (World 12, the Bahamas). Salt water carries you: let go and he rises, hold ▼ and he dives, KICK is a dolphin kick, and a leap out of the
   water is as good as a jump. docs/BAHAMAS-KIT.md is the page for whoever builds a level with it; docs/BAHAMAS.md is why it is as it is.

   index.html gives this file a bridge (seaBridge) and calls it at a few places only, and only in a level that has `sea`:
     open / add / shut   buildLevel                          pre    before Kinan and the movers move
     move                in s2Tick: true when the sea moves him   tick   after he has moved
     back, mid, front, over   drawing, far to near            body   Kinan, lying the way he swims (true: he is drawn)
     cam                 how high the picture stands          glow   which arrows of the touch cross light up
   A level's own idea is a TOY: KV_SEA.toy('name', { build, pre, move, tick, back, mid, front, over, cam, again }), written in the level's own file.
   Its original-look place is a SCENE: KV_SEA.scene(300, { sky, sea, layers, tile }). Everything counts frames: no timers, nothing is kept in the save.
   ============================================================================ */
(function (root) {
  'use strict';
  const T = 16, TAU = 6.2832, SURF = 4;   /* SURF: the water's face lies 4 px below the top of its first row */
  const TOYS = {}, SCENES = {};
  let B = null;

  /* ---- THE FEEL ------------------------------------------------------------------------------------------------------------- */
  const FEEL = {
    RISE: 0.9,          /* let go: he floats up */
    DIVE: 2.6,          /* ▼ held: straight down */
    GLIDE_X: 2.35, GLIDE_Y: 2.0,   /* ▼ with ◀ or ▶: the long slanting glide */
    SWIM: 2.4,          /* ◀ ▶ under water; he hardly rises then */
    PADDLE: 2.2,        /* ◀ ▶ at the surface */
    UP: 2.3,            /* ▲ held */
    STROKE: 3.2,        /* JUMP under water */
    LEAP: 7.2,          /* JUMP at the surface: onto a dock whose top is at row -3 (three tiles over the water) */
    BREACH: 8.4,        /* a dolphin kick up through the surface, from 40 px deep or more: its top at row -4 */
    KICK: 5.6, KICK_F: 14, KICK_CD: 30,
    AIR: { easy: 36, medium: 24, hard: 17 }   /* seconds of breath */
  };

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (a, n) => ((a % n) + n) % n;
  const hash = (a, b) => ((Math.imul(a + 7, 73856093) ^ Math.imul((b | 0) + 99, 19349663)) >>> 7);
  const rnd = (seed) => { let s = seed >>> 0 || 1; return (a, b) => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 >>> 0; const f = ((s ^ (s >>> 13)) >>> 0) / 4294967296; return a === undefined ? f : b === undefined ? f * a : a + f * (b - a); }; };
  const cur = () => (B && B.L && B.L.s2 && B.L.s2.sea) || null;

  /* ---- THE BRUSH: the same words as in looks/kit.js, so one painter's hand works for both looks -------------------------------- */
  const rgb = (c) => { if (c[0] === '#') { const s = c.length === 4 ? c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c.slice(1); return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)]; } return c.match(/[\d.]+/g).slice(0, 3).map(Number); };
  const hex = (q) => '#' + q.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, f) => { const p = rgb(a), q = rgb(b); return hex(p.map((v, i) => v + (q[i] - v) * f)); };
  const lit = (c, f) => (f >= 0 ? mix(c, '#fff4dc', f) : mix(c, '#150d2a', -f));
  const fade = (c, a) => { const q = rgb(c); return 'rgba(' + q.map(Math.round).join() + ',' + a + ')'; };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const FONT = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '67555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '61247', 3: '61216', 4: '55711', 5: '74616', 6: '34757', 7: '71222', 8: '75757', 9: '75716', ' ': '00000', '.': '00002', ',': '00024', '!': '22202', '?': '61202', "'": '22000', '-': '00700', ':': '02020', '+': '02720', '/': '11244' };
  const stopAt = (st, f) => { let i = 0; while (i < st.length - 2 && f > st[i + 1][0]) i++; return mix(st[i][1], st[i + 1][1], clamp((f - st[i][0]) / (st[i + 1][0] - st[i][0] || 1), 0, 1)); };
  function brush(g, w, wrap) {
    const on = (x, ww, f) => { f(x); if (wrap) { if (x + ww > w) f(x - w); if (x < 0) f(x + w); } };
    const P = {
      g: g, w: w, T: T, mix: mix, lit: lit, fade: fade, rnd: rnd, hash: hash,
      R(c, x, y, ww, h) { x = Math.round(x); y = Math.round(y); ww = Math.round(ww); h = Math.round(h); if (ww <= 0 || h <= 0) return; g.fillStyle = c; on(x, ww, (q) => g.fillRect(q, y, ww, h)); },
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
      hang(c, x0, y0, x1, y1, sag, step, at) { const n = Math.abs(x1 - x0); let py = y0, k = 0; for (let i = 0; i <= n; i++) { const f = i / n, y = Math.round(y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * sag); if (c) P.R(c, x0 + i, Math.min(y, py), 1, Math.max(1, Math.abs(y - py))); py = y; if (step && i % step === Math.floor(step / 2) && at) at(x0 + i, y, k++); } },
      fadeV(x, y, ww, h, stops, tones) {
        const st = typeof stops[0] === 'string' ? stops.map((c, i) => [i / (stops.length - 1), c]) : stops, n = tones || Math.max(6, Math.round(h / 9)), tone = Array.from({ length: n + 1 }, (_, i) => rgb(stopAt(st, i / n)));
        const c = document.createElement('canvas'); c.width = 4; c.height = h; const k = c.getContext('2d'), im = k.createImageData(4, h);
        for (let q = 0; q < h; q++) for (let p = 0; p < 4; p++) { const f = q / Math.max(1, h - 1) * n, b = Math.floor(f), t = tone[Math.min(n, b + (f - b > (BAYER[(q & 3) * 4 + p] + 0.5) / 16 ? 1 : 0))], o = (q * 4 + p) * 4; im.data[o] = t[0]; im.data[o + 1] = t[1]; im.data[o + 2] = t[2]; im.data[o + 3] = 255; }
        k.putImageData(im, 0, 0); g.save(); g.translate(0, y); g.fillStyle = g.createPattern(c, 'repeat'); on(x, ww, (q) => g.fillRect(q, 0, ww, h)); g.restore();
      },
      glow(c, x, y, r, a, ry) { const f = (q) => { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a == null ? 1 : a; g.translate(q, y); if (ry) g.scale(1, ry / r); const k = g.createRadialGradient(0, 0, 0, 0, 0, r); k.addColorStop(0, c); k.addColorStop(0.45, fade(c, 0.32)); k.addColorStop(1, fade(c, 0)); g.fillStyle = k; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }; on(x - r, r * 2, (q) => f(q + r)); },
      dark(x, y, r, a, ry) { const f = (q) => { g.save(); g.globalAlpha = a; g.translate(q, y); if (ry) g.scale(1, ry / r); const k = g.createRadialGradient(0, 0, 0, 0, 0, r); k.addColorStop(0, 'rgba(6,14,40,1)'); k.addColorStop(1, 'rgba(6,14,40,0)'); g.fillStyle = k; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }; on(x - r, r * 2, (q) => f(q + r)); },
      hole(x, y, ww, h) { on(x, ww, (q) => g.clearRect(q, y, ww, h)); },
      box(c, x, y, ww, h, o) { if (o) P.R(o, x - 1, y - 1, ww + 2, h + 2); P.R(c, x, y, ww, h); P.R(lit(c, 0.28), x, y, ww, 1); P.R(lit(c, 0.14), x, y, 1, h); P.R(lit(c, -0.28), x, y + h - 1, ww, 1); P.R(lit(c, -0.2), x + ww - 1, y, 1, h); },
      round(c, x, y, ww, h) { P.R(c, x + 1, y, ww - 2, h); P.R(c, x, y + 1, ww, h - 2); },
      text(s, x, y, c, k) { k = k || 1; for (const ch of String(s).toUpperCase()) { const f = FONT[ch] || FONT['?']; for (let r = 0; r < 5; r++) { const b = +f[r]; for (let q = 0; q < 3; q++) if (b & (4 >> q)) P.R(c, x + q * k, y + r * k, k, k); } x += 4 * k; } return x; },
      star(c, x, y, r) { P.R(c, x - r, y, r * 2 + 1, 1); P.R(c, x, y - r, 1, r * 2 + 1); if (r > 1) P.R(c, x - 1, y - 1, 3, 3); },
      clip(x, y, ww, h, f) { g.save(); g.beginPath(); g.rect(x, y, ww, h); g.clip(); f(); g.restore(); }
    };
    return P;
  }
  const PICS = new Map();
  function canvas(w, h, paint, dy, wrap) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; if (dy) g.translate(0, dy); paint(brush(g, w, wrap), w, h); return c; }
  /* a small picture, painted once and kept */
  function pic(id, w, h, paint) { let c = PICS.get(id); if (!c) { if (PICS.size > 420) { const k = PICS.keys().next().value; PICS.delete(k); } c = canvas(w, h, paint); PICS.set(id, c); } return c; }
  /* a big picture that is painted a strip at a time (paint(P, i) for i of n strips, done(P) at the end): a level asks for the one that comes next while there is
     time (part), and for the one it must show now (whole). So nobody waits for a wall that is just coming into view (2026-12-26: measured on a slowed phone) */
  function part(box, key, w, h, n, paint, done, whole) { let e = box[key]; if (!e) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; e = box[key] = { c: c, P: brush(g, w), i: 0, n: n }; } while (e.i < n) { paint(e.P, e.i++); if (e.i === n && done) done(e.P); if (!whole) break; } return e; }
  let pen0 = null, penG = null;
  const pen = () => { const g = B.ctx; if (g !== penG) { penG = g; pen0 = brush(g, 1e9); } return pen0; };

  /* ---- HOW THE SEA LOOKS ---------------------------------------------------------------------------------------------------- */
  const SKIN = {
    pal: ['#8ff2e2', '#3cc4cf', '#1a7fb2', '#0d4278', '#071c44'], deep: 520,   /* from the surface down; deep: after so many px it is as dark as it gets */
    line: '#eafffb', foam: '#ffffff', lid: '#bff8ec', ray: '#fff6cf', rays: 0.15, net: 0.34, veil: ['#37d2d6', 0.17, 0.44, '#0f4f8c'],   /* veil: the blue over everything in the water, near the surface and deep down */
    sand: ['#fff0c4', '#ecd096', '#cfa566', '#a87d48']
  };
  function skin() {
    const S = cur(), lk = B.L.th && B.L.th.lk, key = lk || B.L.th; if (S.skinFor === key && S.skin) return S.skin;
    const sc = SCENES[S.theme] || {}, own = (lk && lk.def && lk.def.sea) || sc.sea || {};
    S.skinFor = key; S.skin = Object.assign({}, SKIN, own); S.skin.key = (S.skinN = (S.skinN || 0) + 1) + S.def.id; S.paper = !!lk; S.pics = {}; return S.skin;
  }
  const shade = (k, d) => { const p = k.pal, f = clamp(d / k.deep, 0, 1) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)); return mix(p[i], p[i + 1], f - i); };

  /* ---- BUILDING A LEVEL'S SEA ------------------------------------------------------------------------------------------------- */
  function freshQ() {
    return { in: null, vx: 0, vy: 0, ox: 0, oy: 0, cx: 0, cy: 0, hx: 0, hy: 0, lean: 0, rel: 0, anim: 0, stroke: 0, want: 0, dash: 0, cd: 0, dx: 1, dy: 0, dashN: 0, d0: 0, hop: 0, tip: false, leap: false, breath: 1, under: 0, t: 0, ride: null, last: null, drip: 0, beat: 0, d: 0, surf: 0, ring: 0, dives: 0, breaths: 0, rides: 0 };
  }
  function open(def, s2, tw, w, up, set, get) {
    s2.sea = { def: def, theme: def.theme, w: w, up: up, tw: tw, t: 0, bodies: [], pockets: [], vents: [], air: [], streams: [], grass: [], schools: [], folk: [], hide: [], life: [], decks: [], things: [], toys: [], bubs: [], q: freshQ(), v0: { x: 0, y: 0 }, tide: null, camT: null, lead: 0, said: {}, set: set, get: get, opt: {}, push: [0, 0] };
  }
  /* one area's `sea`; base: its first column in the level */
  function add(S, a, base) {
    const X = (c) => (base + c) * T;
    for (const r of a.water || []) S.bodies.push({ x0: X(r[0]), x1: base + r[2] + 1 >= S.w - 12 ? (S.w + 40) * T : X(r[2] + 1), y0: r[1] * T + SURF, y1: (r[3] + 1) * T, tide: r[4] === 'tide', h: null, v: null });
    for (const r of a.air || []) S.pockets.push({ x0: X(r[0]), x1: X(r[2] + 1), y0: r[1] * T, y1: (r[3] + 1) * T - SURF });
    for (const v of a.bubbles || []) S.vents.push({ x: X(v[0]) + 8, y: (v[1] + 1) * T, every: v[2] || 260, t: v[3] || 60 });
    for (const h of a.hide || []) S.hide.push([base + h[0], h[1], base + h[2], h[3]]);
    for (const f of a.folk || []) S.folk.push(Object.assign({ who: f[2], x: X(f[0]) + 8, y: (f[1] + 1) * T, name: ((self.KV_SEA.folk || {})[f[2]] || {}).name }, f[3] || {}));
    for (const c of a.currents || []) S.streams.push({ x0: X(c[0]), y0: c[1] * T, x1: X(c[2] + 1), y1: (c[3] + 1) * T, dx: c[4], dy: c[5] || 0, on: true, fish: c[6] !== 'plain' });
    for (const g of a.grass || []) S.grass.push({ x0: X(g[0]), x1: X(g[1] + 1), y: g[2] * T, h: g[3] || 14 });
    for (const f of a.fish || []) S.schools.push(school(X(f[0]) + 8, f[1] * T + 8, f[2] || 'silver', f[3] || 7, f[4] || 46));
    for (const j of a.jelly || []) S.life.push({ k: 'jelly', x: X(j[0]) + 8, y0: j[1] * T + 8, amp: j[2] == null ? 20 : j[2], ph: j[3] || hash(j[0], j[1]) % 200, hue: j[4] || 0, t: 0, cd: 0, sq: 0 });
    for (const p of a.puffer || []) S.life.push({ k: 'puffer', x: X(p[0]) + 8, y: p[1] * T + 8, ox: X(p[0]) + 8, oy: p[1] * T + 8, run: p[2] == null ? 34 : p[2], vx: 0.35, big: 0, st: 0, t: hash(p[0], p[1]) % 90, vy: 0, spin: 0 });
    for (const c of a.crab || []) S.life.push({ k: 'crab', x: X(c[0]) + 8, y: (c[1] + 1) * T, ox: X(c[0]) + 8, run: c[2] == null ? 40 : c[2], vx: 0.55, dig: 0, t: hash(c[0], c[1]) % 90 });
    for (const d of a.decks || []) deck(S, X(d[0]), d[1] * T, d[2] * T, d[3] || 'planks', d[4]);
    for (const o of a.things || []) S.things.push(Object.assign({}, o, { x: X(o.at[0]), y: o.at[1] * T, m: o.m || [0, 0, 0, 0], pics: {} }));
    if (a.tide) S.tide = Object.assign({ hi: 0, lo: 0, move: 300, hold: 240, ph: 0 }, a.tide);
    for (const k of ['breath', 'quiet', 'goggles']) if (a[k] != null) S.opt[k] = a[k];
    for (const [name, d] of a.toys || []) S.toys.push({ name: name, d: d || {}, base: base, o: null });
  }
  /* the level is ready (Kinan is not there yet): the toys are made */
  function shut(S) {
    if (S.tide) S.level0 = S.tide.hi * T + SURF;
    kitS = S; for (const t of S.toys) { t.K = TOYS[t.name]; if (!t.K) { console.warn('sea: no toy "' + t.name + '"'); t.K = {}; } t.o = (t.K.build && t.K.build(t.d, t.base, K)) || t.d; } kitS = null;
    if (S.tw && S.tw.movers.length) S.tw.on = true;
  }
  /* a floating deck or a moored boat's deck: it sinks a little under him and comes up again. float: it lies on the water (and goes with the tide) */
  function deck(S, x, y, w, look, float) {
    const m = { kind: 'pad', sea: true, ride: 'own', look: look, x: x, y: y, x0: x, y0: y, w: w, h: 6, dx: 0, dy: 0, dip: 0, vd: 0, float: !!float, f: (p) => { const on = B && B.P && B.P.rideM === p; p.vd += ((on ? 3.4 : 0) - p.dip) * 0.06; p.vd *= 0.86; p.dip += p.vd; const b = p.float && bodyAtX(S, p.x0 + p.w / 2); p.y = (b ? b.y0 - 5 + swell(b, p.x0 + p.w / 2, S.t) * 0.7 : p.y0) + p.dip; p.x = p.x0; p.off = !!p.gone; } };
    S.decks.push(m); S.tw.movers.push(m); S.tw.on = true; return m;
  }

  /* ---- WHERE IS WATER ---------------------------------------------------------------------------------------------------------- */
  const inPocket = (S, x, y) => { for (const p of S.pockets) if (x >= p.x0 && x < p.x1 && y >= p.y0 && y < p.y1) return p; return null; };
  function wet(S, x, y) { for (const b of S.bodies) if (x >= b.x0 && x < b.x1 && y >= b.y0 && y < b.y1 && !inPocket(S, x, y)) return b; return null; }
  const at = (x, y) => { const S = kitS || cur(); return S ? wet(S, x, y) : null; };
  const bodyAtX = (S, x) => { for (const b of S.bodies) if (x >= b.x0 && x < b.x1) return b; return null; };
  /* the face of the water over (x, y): the surface, or the underside of an air pocket right above him */
  function surfOver(S, b, x, y) { let s = b.y0; for (const p of S.pockets) if (x >= p.x0 - 2 && x < p.x1 + 2 && p.y1 <= y + 10 && p.y1 > s) s = p.y1; return s; }
  const stream = (S, x, y) => { let c = null; for (const s of S.streams) if (s.on && x >= s.x0 && x < s.x1 && y >= s.y0 && y < s.y1) c = c ? { dx: c.dx + s.dx, dy: c.dy + s.dy } : s; return c; };

  /* ---- THE SURFACE MOVES: a row of springs, one every 4 px, so whatever falls in sends waves out -------------------------------- */
  const NODE = 4;
  function nodes(b) { if (!b.h) { const n = Math.ceil((b.x1 - b.x0) / NODE) + 1; b.h = new Float32Array(n); b.v = new Float32Array(n); } return b.h; }
  function swell(b, x, t) { const h = b.h ? b.h[clamp(Math.round((x - b.x0) / NODE), 0, b.h.length - 1)] : 0; return h + Math.sin(x / 41 + t / 33) * 1.15 + Math.sin(x / 17 - t / 21) * 0.6; }
  function dent(b, x, f, r) { nodes(b); const c = Math.round((x - b.x0) / NODE), n = Math.max(1, Math.round((r || 8) / NODE)); for (let k = -n; k <= n; k++) { const i = c + k; if (i > 0 && i < b.v.length - 1) b.v[i] += f * Math.cos(k / (n + 1) * 1.57); } }
  function waves(S) {
    for (const b of S.bodies) {
      if (!b.h) continue; const h = b.h, v = b.v, a = clamp(Math.floor((B.camX - 90 - b.x0) / NODE), 1, h.length - 2), z = clamp(Math.ceil((B.camX + Math.max(B.GW, B.W) + 90 - b.x0) / NODE), 1, h.length - 2);
      for (let i = a; i <= z; i++) { v[i] += (h[i - 1] + h[i + 1] - 2 * h[i]) * 0.16 - h[i] * 0.018; v[i] *= 0.965; } for (let i = a; i <= z; i++) h[i] = clamp(h[i] + v[i], -11, 11);
    }
  }

  /* ---- SOUNDS ------------------------------------------------------------------------------------------------------------------ */
  const SND = {
    in(v) { const A = B.AudioSys, k = clamp(v / 8, 0.15, 1); A.noise(0.22 + k * 0.3, { filter: 'lowpass', freq: 900 + k * 1500, vol: 0.07 + k * 0.12 }); A.tone(300 + k * 120, 0.16 + k * 0.1, { type: 'sine', vol: 0.05 + k * 0.08, slide: 90 }); for (let i = 0; i < 3 + k * 5; i++) A.tone(420 + Math.random() * 700, 0.05, { type: 'sine', vol: 0.025, slide: 1300, at: 0.1 + i * 0.05 + Math.random() * 0.04 }); if (k > 0.5) B.haptic(16); },
    out() { const A = B.AudioSys; A.noise(0.26, { filter: 'bandpass', freq: 1900, vol: 0.09 }); A.tone(260, 0.16, { type: 'sine', vol: 0.09, slide: 760 }); },
    breach() { const A = B.AudioSys; A.noise(0.42, { filter: 'bandpass', freq: 2300, vol: 0.13 }); A.tone(240, 0.26, { type: 'triangle', vol: 0.12, slide: 1100 }); A.tone(480, 0.2, { type: 'sine', vol: 0.06, slide: 1500, at: 0.05 }); B.haptic(20); },
    stroke() { const A = B.AudioSys; A.tone(230, 0.13, { type: 'sine', vol: 0.09, slide: 480 }); A.noise(0.12, { filter: 'lowpass', freq: 700, vol: 0.05 }); },
    kick() { const A = B.AudioSys; A.noise(0.24, { filter: 'bandpass', freq: 700, vol: 0.13 }); A.tone(150, 0.2, { type: 'triangle', vol: 0.12, slide: 420 }); for (let i = 0; i < 4; i++) A.tone(500 + i * 130, 0.04, { type: 'sine', vol: 0.03, slide: 1300, at: 0.03 + i * 0.03 }); B.haptic(12); },
    bub() { B.AudioSys.tone(560 + Math.random() * 520, 0.05, { type: 'sine', vol: 0.022, slide: 1300 }); },
    breath() { const A = B.AudioSys; A.noise(0.2, { filter: 'bandpass', freq: 1500, vol: 0.07 }); [659, 988].forEach((f, i) => A.tone(f, 0.1, { type: 'sine', vol: 0.05, at: 0.05 + i * 0.06 })); },
    heart(v) { const A = B.AudioSys; A.tone(74, 0.11, { type: 'sine', vol: 0.2 * v }); A.tone(62, 0.13, { type: 'sine', vol: 0.16 * v, at: 0.17 }); },
    bonk() { const A = B.AudioSys; A.tone(150, 0.08, { type: 'triangle', vol: 0.1, slide: 90 }); A.noise(0.06, { filter: 'lowpass', freq: 500, vol: 0.06 }); },
    boing() { B.AudioSys.tone(300, 0.18, { type: 'sine', vol: 0.12, slide: 820 }); },
    bell(f) { const A = B.AudioSys, b = f || 392; [[1, 0.13, 1.7], [2.01, 0.06, 1.2], [2.76, 0.045, 0.9], [5.4, 0.02, 0.4]].forEach((q) => A.tone(b * q[0], q[2], { type: 'sine', vol: q[1] })); B.haptic(18); },
    ride() { [392, 494, 587, 784].forEach((f, i) => B.AudioSys.tone(f, 0.16, { type: 'sine', vol: 0.07, at: i * 0.08 })); },
    splash() { SND.in(4); }, bubble() { SND.bub(); }
  };
  /* under water the music is far away. The filter opens by itself again if the sea stops ticking (the menu, another level), so it can never stay shut */
  let ear = null;
  function muffle(under) {
    const A = B.AudioSys; if (!A.ctx || !A.music || !A.ctx.createBiquadFilter) return;
    if (!ear || ear.ctx !== A.ctx) { const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 20000; f.Q.value = 0.4; try { A.music.disconnect(); A.music.connect(f); f.connect(A.master); } catch (e) { return; } ear = { ctx: A.ctx, f: f, on: false }; }
    if (!under && !ear.on) return; const p = ear.f.frequency, t = A.ctx.currentTime; ear.on = under;
    try { p.cancelScheduledValues(t); p.setTargetAtTime(under ? 950 : 20000, t, under ? 0.09 : 0.05); if (under) p.setTargetAtTime(20000, t + 0.5, 0.12); } catch (e) { /* an old browser: the music stays as it is */ }
  }

  /* ---- BUBBLES, SPLASHES -------------------------------------------------------------------------------------------------------- */
  function bubble(x, y, r, vx, vy) { const S = cur(); if (!S || S.bubs.length > (B.lite ? 34 : 110)) return; S.bubs.push({ x: x, y: y, r: r || 1, vx: vx || 0, vy: vy == null ? -0.5 : vy, t: hash(Math.round(x), S.t) % 60 }); }
  function splash(b, x, y, v, big) {
    const S = cur(), n = Math.round((big ? 14 : 5) + v * (big ? 3 : 2.2)), k = skin(); dent(b, x, big ? 5.5 : clamp(v * 0.55, 0.8, 3.6), big ? 18 : 9);
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * (big ? 1.5 : 1.9), s = (0.6 + Math.random()) * (0.7 + v * (big ? 0.36 : 0.3)); B.part(x + (Math.random() - 0.5) * 9, y - 1, { vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 0.17, life: 20 + Math.random() * 20, size: Math.random() < 0.4 ? 2 : 1, color: Math.random() < 0.5 ? k.foam : k.lid }); }
    if (big) for (let i = 0; i < 8; i++) B.part(x + (i - 3.5) * 1.6, y - 2, { vx: (i - 3.5) * 0.09, vy: -3.6 - Math.random() * 1.6, g: 0.17, life: 40, size: 2, color: k.foam });
    for (let i = 0; i < 4 + v * (big ? 3 : 1.6); i++) bubble(x + (Math.random() - 0.5) * 12, y + 4 + Math.random() * 10, Math.random() < 0.3 ? 2 : 1, (Math.random() - 0.5) * 0.8, 0.4 + Math.random() * v * 0.25);
    void S;
  }

  /* ---- KINAN IN THE WATER ------------------------------------------------------------------------------------------------------ */
  function pre() {
    const S = cur(); if (!S) return; const P = B.P, q = S.q; S.t++;
    S.v0.x = P.vx; S.v0.y = P.vy; S.push[0] = S.push[1] = 0;
    if (S.tide) tide(S);
    for (const t of S.toys) if (t.K.pre) t.K.pre(t.o, K);
    if (q.in) {   /* what stopped him or threw him since the last frame (a wall, a jelly, a sting) */
      if (Math.abs(P.vx - q.ox) > 0.01) { if (q.dash > 0 && !P.vx && Math.abs(q.ox) > 2) bonk(S, q, P); q.vx = clamp(P.vx, -4, 4); }
      if (Math.abs(P.vy - q.oy) > 0.01) q.vy = clamp(P.vy, -4.2, 4.2);
    }
  }
  function bonk(S, q, P) { q.dash = 0; q.cd = 16; SND.bonk(); for (let i = 0; i < 6; i++) bubble(P.x + P.w / 2 + q.dx * 8, P.y + P.h / 2 + (Math.random() - 0.5) * 8, 1, -q.dx * (0.4 + Math.random()), (Math.random() - 0.5) * 1.4); }
  const canBreathe = (q) => q.d <= 9;

  function getIn(S, q, P, b, surf) {
    const v = Math.max(0, S.v0.y), slam = !!P.slam, head = q.tip || q.leap;
    q.in = b; q.t = 0; q.vx = clamp(S.v0.x, -3.2, 3.2) * 0.85; q.vy = slam ? 6.6 : Math.min(head ? 5.2 : 3.6, v * (head ? 0.66 : 0.45)); q.dash = 0; q.want = 0; q.hop = 0; q.leap = false; q.tip = false;
    P.slam = null; P.s2swim = true; P.s2climb = null; P.s2ledge = null; P.s2glide = false; P.s2dash = 0; P.stretch = P.squash = 0; P.springy = false;
    if (v > 1.1 || slam) { splash(b, P.x + P.w / 2, surf, slam ? 8 : v, slam); SND.in(slam ? 9 : v); if (slam) { B.pop(P.x - 14, surf - 20, 'CANNONBALL!', 46, '#eafffb'); S.balls = (S.balls || 0) + 1; } }
    q.lean = head ? 1 : slam ? 0.2 : 0; if (head) q.rel = 1.2;
  }
  function getOut(S, q, P, vy, kind) {
    q.in = null; q.dash = 0; q.want = 0; P.s2swim = false; P.s2vy = null; P.cuttable = false; P.jumpT = 0; q.drip = 80; P.airJumps = P.boots ? 1 : 0;
    if (vy != null) { P.vy = vy; P.vx = clamp(q.vx + q.cx, -3.2, 3.2); q.hop = 9; q.leap = kind === 'breach'; P.onGround = false; P.stretch = kind === 'breach' ? 0 : 6; }
    const b = bodyAtX(S, P.x + P.w / 2), y = q.surf; if (b) splash(b, P.x + P.w / 2, y, kind === 'breach' ? 6.5 : vy != null ? 3.6 : 1.4, kind === 'breach'); if (vy != null) (kind === 'breach' ? SND.breach : SND.out)();
    if (kind === 'breach') { S.leaps = (S.leaps || 0) + 1; }
  }
  /* he has air again */
  function air(silent) { const S = cur(); if (!S) return; const q = S.q, P = B.P; if (q.breath < 0.72 && !silent) { SND.breath(); q.breaths++; for (let i = 0; i < 5; i++) B.part(P.x + P.w / 2, P.y, { vx: (Math.random() - 0.5) * 1.6, vy: -0.6 - Math.random() * 0.8, g: 0.03, life: 22, size: 1, color: '#eafffb' }); } q.breath = 1; q.under = 0; q.ring = Math.max(q.ring, 1); }
  const secs = () => { const S = cur(), id = B.progress && B.progress.tough; return (FEEL.AIR[id] || FEEL.AIR.medium) * (S.opt.breath || 1); };

  function move(left, right, hold) {
    const S = cur(), P = B.P, I = B.input, pad = B.padIn, q = S.q;
    if (q.cd > 0) q.cd--; if (q.hop > 0) q.hop--; if (q.wade > 0) q.wade--; if (q.want > 0) q.want--; if (q.stroke > 0) q.stroke--; if (q.rush > 0) q.rush--;
    if (P.dead) { if (q.in) { q.in = null; P.s2swim = false; } q.ride = null; return false; }
    const up = !!(I.up || pad.up), dn = !!(I.down || pad.down), cx = P.x + P.w / 2, cy = P.y + P.h / 2;
    q.hx = (right ? 1 : 0) - (left ? 1 : 0); q.hy = (dn ? 1 : 0) - (up ? 1 : 0);
    if (q.ride) { rideStep(S, q, P); return true; }
    for (const t of S.toys) if (t.K.move && t.K.move(t.o, K, left, right, hold) === true) return true;
    if (q.hop > 0 && P.vy < 0) return false;
    const b = wet(S, cx, cy + (q.in ? 5 : 1));
    if (!b) { if (q.in) getOut(S, q, P, q.dash > 0 && q.dy < 0 ? breachV(q) : null, q.dash > 0 && q.dy < 0 ? 'breach' : null); q.breath = 1; q.under = 0; return false; }
    const surf = surfOver(S, b, cx, cy);
    /* shallow water: his feet reach the sand and his head is out, so he walks (up a beach, down into the sea) */
    const deep = surf === b.y0 && !(q.dash > 0) ? floorAt(cx, P.y + P.h - 5) : null;
    if (deep != null && deep - surf < (q.in ? 13 : 16)) { if (!q.wade && S.v0.y > 1.1) { splash(b, cx, surf, S.v0.y, false); SND.in(S.v0.y * 0.7); } if (q.in) { q.in = null; q.cx = q.cy = 0; P.s2swim = false; q.lean = 0; P.vx = clamp(q.vx, -2.6, 2.6); P.vy = 1; } q.wade = 6; q.leap = q.tip = false; q.breath = 1; q.under = 0; if (P.onGround && Math.abs(P.vx) > 0.8 && S.t % 8 === 0) { dent(b, cx, 0.7, 6); for (let i = 0; i < 3; i++) B.part(cx - Math.sign(P.vx) * 4, surf, { vx: -P.vx * 0.2 + (Math.random() - 0.5), vy: -0.8 - Math.random() * 0.8, g: 0.14, life: 14, size: 1, color: '#eafffb' }); if (S.t % 24 === 0) B.AudioSys.noise(0.1, { filter: 'lowpass', freq: 1200, vol: 0.03 }); } return false; }
    if (!q.in) getIn(S, q, P, b, surf);
    q.in = b; q.surf = surf; q.t++; P.s2swim = true;
    const d = q.d = cy - surf, near = d < 13; let tx = 0, ty = 0, kx = 0.12, ky = 0.045;
    /* KICK: the dolphin kick */
    if (I.fireBuf > 0 && !(q.dash > 0) && !(q.cd > 0)) {
      I.fireBuf = 0; let dx = q.hx, dy = q.hy; if (!dx && !dy) dx = P.face < 0 ? -1 : 1; if (near && dy < 0 && d < 9) { dy = 0; dx = dx || (P.face < 0 ? -1 : 1); }
      const n = Math.hypot(dx, dy); q.dx = dx / n; q.dy = dy / n; q.dash = FEEL.KICK_F; q.dashN++; q.d0 = d; q.rush = q.dy < -0.5 ? 46 : 0; q.lean = Math.max(q.lean, 0.7); SND.kick(); for (let i = 0; i < 9; i++) bubble(cx - q.dx * 8, cy - q.dy * 8 + (Math.random() - 0.5) * 9, Math.random() < 0.3 ? 2 : 1, -q.dx * (0.6 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.5, -q.dy * (0.6 + Math.random()) + (Math.random() - 0.5) * 0.6);
    }
    P.kickCd = Math.max(P.kickCd || 0, 2); P.fireCd = Math.max(P.fireCd || 0, 2); P.coyote = 0; P.cuttable = false;
    /* JUMP: a stroke, or out he goes */
    if (I.jumpBuf > 0) {
      I.jumpBuf = 0;
      if (I.upJ && d >= 12) { /* (▲ on a keyboard is JUMP as well: under water it is only ▲) */ }
      else if (d < 12) q.want = 2; else { if (d < 28) q.want = 14; q.vy = Math.min(q.vy, -FEEL.STROKE); q.stroke = 16; q.dash = 0; SND.stroke(); for (let i = 0; i < 5; i++) bubble(cx + (Math.random() - 0.5) * 8, cy + 8, 1, (Math.random() - 0.5) * 0.8, 0.6 + Math.random() * 0.6); }
    }
    if (q.want > 0 && d < 12 && !roof(P, cy)) { getOut(S, q, P, -(FEEL.LEAP + Math.min(0.7, Math.max(0, -q.vy) * 0.22)), 'leap'); return true; }
    if (q.dash > 0) {
      const sp = FEEL.KICK - 1.5 * (1 - q.dash / FEEL.KICK_F); q.dash--; q.vx = q.dx * sp; q.vy = q.dy * sp; if (near && !q.dy) q.vy = clamp((surf - 1 - cy) * 0.2, -1.5, 1.5);
      if (q.dy < 0 && d < 3 && !roof(P, cy)) { getOut(S, q, P, breachV(q), 'breach'); return true; }
      if (S.t % 2 === 0) bubble(cx - q.dx * 9, cy - q.dy * 9 + (Math.random() - 0.5) * 6, 1, -q.dx * 0.5, -q.dy * 0.4);
      if (near && S.t % 2 === 0) { dent(b, cx - q.dx * 6, -0.9, 6); B.part(cx - q.dx * 8, surf - 1, { vx: -q.dx * (0.5 + Math.random()), vy: -1 - Math.random(), g: 0.15, life: 16, size: 1, color: '#ffffff' }); }
      if (!q.dash) { q.cd = FEEL.KICK_CD; q.vx *= 0.62; q.vy *= q.rush > 0 ? 0.86 : 0.5; }
    } else if (q.rush > 0 && up && !dn) {   /* a kick upwards carries on as long as he holds ▲: out of the water he goes */
      tx = q.hx * 2.6; q.vx += (tx - q.vx) * kx; q.vy += (-3.3 - q.vy) * 0.06; if (S.t % 3 === 0) bubble(cx, cy + 9, 1, 0, 0.5);
      if (d < 4 && !roof(P, cy)) { getOut(S, q, P, breachV(q), 'breach'); return true; }
    } else {
      if (dn) { tx = q.hx * FEEL.GLIDE_X; ty = q.hx ? FEEL.GLIDE_Y : FEEL.DIVE; ky = q.vy > ty ? 0.03 : 0.1; }
      else if (near && q.vy < 1.5) { tx = q.hx * FEEL.PADDLE; ty = clamp((surf - 1 + (surf === b.y0 ? swell(b, cx, S.t) * 1.2 : 0) - cy) * 0.17, -1.7, 1.7); ky = 0.17; }   /* (he bobs with the waves) */
      else if (up) { tx = q.hx * FEEL.PADDLE; ty = -FEEL.UP; ky = 0.09; }
      else { tx = q.hx * FEEL.SWIM; ty = hold && q.vy < -0.6 ? -1.75 : q.hx ? -0.4 : -FEEL.RISE; if (q.stroke > 0) ky = 0.03; else if (q.vy < -1.2) ky = 0.07; }
      if (P.onGround && dn) { tx = q.hx * 1.9; ty = 0.9; }
      q.vx += (tx - q.vx) * (tx ? kx : 0.075); q.vy += (ty - q.vy) * ky;
    }
    /* what carries him: currents, and whatever a toy pushes with (K.push) */
    const c = stream(S, cx, cy), wx = (c ? c.dx : 0) + S.push[0], wy = (c ? c.dy : 0) + S.push[1], hold2 = q.dash > 0 ? 0.3 : 1;
    q.cx += (wx * hold2 - q.cx) * 0.08; q.cy += (wy * hold2 - q.cy) * 0.08; if (near && q.cy < 0) q.cy *= 0.5;
    P.vx = q.ox = q.vx + q.cx; P.vy = q.oy = q.vy + q.cy;
    if (P.onGround && P.vy < 0) P.onGround = false;
    body(S, q, P, near, dn);
    breathe(S, q, P);
    return true;
  }
  /* the ground under x, looking down from y (two blocks): its y, or null */
  function floorAt(x, y) { const c = Math.floor(x / T); for (let r = Math.floor(y / T), n = r + 2; r <= n; r++) { const t = B.tileAt(c, r); if (B.isSlope(t)) { const h = B.slopeH(c, r, t, clamp(Math.floor(x - c * T), 0, T - 1)); if (h > 0) return (r + 1) * T - h; } else if (B.solid(c, r)) return r * T; } return null; }
  const breachV = (q) => -(FEEL.LEAP + (FEEL.BREACH - FEEL.LEAP) * clamp(q.d0 / 40, 0, 1));
  const roof = (P, cy) => { const y = Math.floor((P.y - 3) / T); void cy; return B.solid(Math.floor((P.x + 1) / T), y) || B.solid(Math.floor((P.x + P.w - 2) / T), y); };
  /* which way he lies */
  function body(S, q, P, near, dn) {
    const sp = Math.hypot(P.vx, P.vy), lie = q.dash > 0 || dn || q.hx !== 0 || sp > 1.55 ? 1 : 0; q.lean += (lie - q.lean) * (lie ? 0.17 : 0.09);
    let r = q.rel; if (q.dash > 0) r = Math.atan2(q.dy, Math.abs(q.dx) + 1e-4); else if (dn) r = Math.atan2(Math.max(0.9, P.vy), q.hx ? Math.abs(P.vx) : 0.35); else if (near && q.vy < 1.5) r = -0.1; else if (sp > 0.4) r = Math.atan2(P.vy, Math.max(Math.abs(P.vx), 0.25));
    q.rel += (r - q.rel) * (q.dash > 0 ? 0.4 : 0.15); q.anim += 0.05 + sp * 0.045 + (q.dash > 0 ? 0.12 : 0);
    if (S.t % (q.dash > 0 ? 2 : dn ? 9 : 26) === 0 && q.d > 14) bubble(P.x + P.w / 2 + (P.face < 0 ? -6 : 6) * Math.cos(q.rel), P.y + P.h / 2 + Math.sin(q.rel) * 6, Math.random() < 0.2 ? 2 : 1, 0, -0.35);
    if (near && Math.abs(P.vx) > 0.8 && S.t % 7 === 0) { dent(q.in, P.x + P.w / 2 - Math.sign(P.vx) * 5, 0.55, 5); if (S.t % 21 === 0) B.AudioSys.noise(0.12, { filter: 'lowpass', freq: 900, vol: 0.025 }); }
  }
  function breathe(S, q, P) {
    if (canBreathe(q)) { if (q.breath < 1) air(); if (S.t % 8 === 0 && !boxed(P.x, P.y, P.w, P.h)) q.last = { x: P.x, y: P.y }; return; }
    q.under++; if (q.under === 1) q.dives++; q.ring = Math.min(20, q.ring + 1); if (S.opt.quiet || B.L.cleared) return;
    q.breath -= 1 / (secs() * 60);
    const left = Math.ceil(q.breath * 7);
    if (left <= 2) { if (!S.said.low) { S.said.low = true; B.toast('<b>BREATH!</b> Go up, or touch a big bubble', 1900); } if (--q.beat <= 0) { q.beat = left <= 1 ? 32 : 50; SND.heart(left <= 1 ? 1 : 0.7); if (left <= 1) B.haptic(8); } }
    if (q.breath <= 0) rideStart(S, q, P);
  }
  const boxed = (x, y, w, h) => { for (let r = Math.floor((y + 1) / T); r <= Math.floor((y + h - 2) / T); r++) for (let c = Math.floor((x + 1) / T); c <= Math.floor((x + w - 2) / T); c++) if (B.solid(c, r)) return true; return false; };
  /* what goes wrong (out of breath, the boat tips over): Easy never costs a heart, Hard always does. On Medium the first time in a level is free and says so,
     the next ones cost one, but never the last one (2026-12-27, the Inspector: "little danger") */
  function slip(S) {
    const h = B.tough(); if (h.soft || B.L.noHurt) return; S.slips = (S.slips || 0) + 1; if (h.more) return B.sting();
    if (S.slips === 1) B.toast('This one was free. The next one costs a <b>heart</b>.', 3000); else if (B.P.hp > 1) B.sting();
  }
  /* NOBODY DROWNS: a big bubble takes him back to the last air he had */
  function rideStart(S, q, P) {
    const to = q.last || { x: P.x, y: q.surf - 9 }, n = clamp(Math.round(Math.hypot(to.x - P.x, to.y - P.y) / 4.6), 46, 190);
    q.ride = { x0: P.x, y0: P.y, x1: to.x, y1: to.y, t: 0, n: n }; q.dash = 0; q.rides++; SND.ride(); P.vx = P.vy = 0;
    if (!S.said.ride) { S.said.ride = true; B.pop(P.x - 26, P.y - 22, 'A BUBBLE TO THE RESCUE!', 90, '#bff8ec'); }
    slip(S);
  }
  function rideStep(S, q, P) {
    const R = q.ride, f = Math.min(1, ++R.t / R.n), e = f * f * (3 - 2 * f); P.x = R.x0 + (R.x1 - R.x0) * e + Math.sin(R.t / 9) * 3 * (1 - f); P.y = R.y0 + (R.y1 - R.y0) * e; P.vx = P.vy = q.vx = q.vy = q.ox = q.oy = q.cx = q.cy = 0; P.s2swim = true; P.onGround = false; P.inv = Math.max(P.inv, 14); P.kickCd = 2; P.coyote = 0;
    B.input.jumpBuf = 0; B.input.fireBuf = 0; q.breath = Math.max(0.05, e); q.d = 20; q.lean *= 0.8;
    if (f >= 1) { q.ride = null; air(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; B.part(P.x + P.w / 2 + Math.cos(a) * 12, P.y + P.h / 2 + Math.sin(a) * 12, { vx: Math.cos(a), vy: Math.sin(a), g: 0.02, life: 18, size: 1, color: '#eafffb' }); } SND.bub(); P.inv = Math.max(P.inv, 60); S.camT = null; }
  }

  /* ---- THE TIDE -------------------------------------------------------------------------------------------------------------- */
  function tide(S) {
    const Q = S.tide; if (Q.stop) return; const per = 2 * (Q.move + Q.hold), p = (S.t + Q.ph) % per; let f;   /* f 0: high, 1: low */
    if (p < Q.hold) f = 0; else if (p < Q.hold + Q.move) f = ease((p - Q.hold) / Q.move); else if (p < 2 * Q.hold + Q.move) f = 1; else f = 1 - ease((p - 2 * Q.hold - Q.move) / Q.move);
    const y = Q.hi * T + SURF + (Q.lo - Q.hi) * T * f; Q.f = f; Q.y = y; Q.dir = p >= Q.hold && p < Q.hold + Q.move ? 1 : p >= 2 * Q.hold + Q.move ? -1 : 0;
    if (p === Q.hold - 70 || p === per - Q.move - 70) { Q.warn = 90; B.AudioSys.tone(1500, 0.16, { type: 'sine', vol: 0.05, slide: 1050 }); B.AudioSys.tone(1600, 0.18, { type: 'sine', vol: 0.05, slide: 1000, at: 0.24 }); }
    if (Q.warn > 0) Q.warn--; for (const b of S.bodies) if (b.tide) b.y0 = y;
  }
  const ease = (f) => f * f * (3 - 2 * f);

  /* ---- AFTER HE HAS MOVED ---------------------------------------------------------------------------------------------------- */
  function tick() {
    const S = cur(); if (!S) return; const P = B.P, q = S.q, cx = P.x + P.w / 2, cy = P.y + P.h / 2;
    if (!q.in && !q.ride) dry(S, q, P); if (q.ring > 0 && !(q.under > 0)) q.ring--;
    waves(S);
    for (const v of S.vents) { if (Math.abs(v.x - cx) > 420) continue; if (++v.t >= v.every) { v.t = 0; S.air.push({ x: v.x, y: v.y - 6, x0: v.x, t: 0, r: 2 }); SND.bub(); } if (v.t > v.every - 46 && v.t % 6 === 0) bubble(v.x + (Math.random() - 0.5) * 5, v.y - 2, 1, 0, -0.6); }
    for (const a of S.air) {
      a.t++; a.r = Math.min(8, a.r + 0.13); a.y -= a.r < 8 ? 0.16 : 0.5; a.x = a.x0 + Math.sin(a.t / 34) * 5;
      if (!P.dead && !q.ride && Math.hypot(a.x - cx, a.y - cy) < a.r + 9) { a.gone = true; air(); q.breath = 1; SND.breath(); B.pop(a.x - 7, a.y - 14, 'AIR!', 40, '#eafffb'); for (let i = 0; i < 9; i++) bubble(a.x + (Math.random() - 0.5) * 10, a.y + (Math.random() - 0.5) * 10, 1, (Math.random() - 0.5) * 1.6, -Math.random()); }
      else if (!wet(S, a.x, a.y - a.r - 1) || B.solid(Math.floor(a.x / T), Math.floor((a.y - a.r - 1) / T))) { a.gone = true; const b = bodyAtX(S, a.x); if (b && Math.abs(a.y - b.y0) < 16) dent(b, a.x, -1.6, 7); for (let i = 0; i < 4; i++) bubble(a.x + (Math.random() - 0.5) * 8, a.y + 3, 1, (Math.random() - 0.5), 0.2); }
    }
    if (S.air.some((a) => a.gone)) S.air = S.air.filter((a) => !a.gone);
    for (const b of S.bubs) { b.t++; b.vx *= 0.94; b.vy += (-0.55 - b.r * 0.12 - b.vy) * 0.05; b.x += b.vx + Math.sin(b.t / 9) * 0.18; b.y += b.vy; if (b.t > 420 || !wet(S, b.x, b.y) || B.solid(Math.floor(b.x / T), Math.floor(b.y / T))) b.gone = true; }
    if (S.t % 4 === 0) S.bubs = S.bubs.filter((b) => !b.gone);
    for (const o of S.schools) schoolTick(S, o, cx, cy, q); for (const o of S.life) if (Math.abs(o.x - cx) < 520) LIFE[o.k].tick(S, o, P, q, cx, cy);
    for (const t of S.toys) if (t.K.tick) t.K.tick(t.o, K);
    if (S.t % 10 === 0) muffle(!!(q.in && q.d > 11));
    if (S.camHint) S.camHint = null;
  }
  /* out of the water: the last drops, and head first when he falls towards the sea */
  function dry(S, q, P) {
    if (q.drip > 0) { q.drip--; if (q.drip % 7 === 0) B.part(P.x + Math.random() * P.w, P.y + P.h * 0.5 + Math.random() * 6, { vx: 0, vy: 0.2, g: 0.13, life: 16, size: 1, color: '#bff8ec' }); }
    if (P.onGround || P.dead || P.slam || P.s2climb || P.zip) { q.leap = q.tip = false; q.lean = 0; return; }
    const cx = P.x + P.w / 2;
    if (!q.leap && !q.tip && P.vy > 1.6) { const x = cx + P.vx * 7, b = bodyAtX(S, x); if (b && b.y0 > P.y + P.h && b.y0 - P.y < 190) { const c = Math.floor(x / T), c2 = Math.floor(cx / T); let ok = true; for (let r = Math.floor((P.y + P.h) / T); r <= Math.floor((b.y0 + 6) / T) && ok; r++) if (B.solid(c, r) || B.tileAt(c, r) === 7 || B.solid(c2, r) || B.tileAt(c2, r) === 7) ok = false; if (ok && !overDeck(S, x, P.y + P.h)) { q.tip = true; q.rel = -0.2; q.lean = 0.4; } } }
    if (q.leap || q.tip) { q.lean += (1 - q.lean) * 0.2; q.rel += (Math.atan2(P.vy, Math.max(0.5, Math.abs(P.vx))) - q.rel) * (q.leap ? 0.3 : 0.12); q.anim += 0.06; } else q.lean = 0;
  }
  const overDeck = (S, x, y) => ((S.tw && S.tw.movers) || []).some((m) => !m.off && x > m.x - 6 && x < m.x + m.w + 6 && m.y >= y - 2);
  /* a fall, a lost heart too many: everything as at the flag */
  function again() { const S = cur(); if (!S) return; S.q = Object.assign(freshQ(), { dashN: S.q.dashN, dives: S.q.dives, breaths: S.q.breaths, rides: S.q.rides }); S.air = []; S.bubs = []; S.camT = null; for (const t of S.toys) if (t.K.again) t.K.again(t.o, K); }

  /* ---- THE PICTURE'S HEIGHT ----------------------------------------------------------------------------------------------------
     On a dock or at the surface it stands so that he sees the water under him; it holds still while he jumps. In a dive it looks ahead: down when he goes
     down, up when he comes up. A toy may ask for a height of its own with cam(o, K) (a camY) */
  function cam(want) {
    const S = cur(); if (!S || !(S.up > 0)) return null; const P = B.P, q = S.q, feet = P.y + P.h, lo = -S.up * T;
    for (const t of S.toys) if (t.K.cam) { const y = t.K.cam(t.o, K, want); if (y != null) return clamp(y, lo, 0); }
    const deep = (q.in && q.d > 16) || q.ride, first = S.camT == null;
    const look = !deep ? 0 : q.hy > 0 || P.vy > 1.2 ? 1 : q.hy < 0 || P.vy < -1.6 ? -1 : 0.25; S.lead += (look - S.lead) * 0.035;
    if (deep) S.camT = P.y + P.h / 2 - 118 + S.lead * 34;
    else if (first || P.onGround || q.in) { const t = feet - 134; if (first || Math.abs(t - S.camT) > (q.in ? 5 : 12)) S.camT = t; }
    else if (feet - S.camT < 46) S.camT = feet - 46; else if (feet - S.camT > 196) S.camT = feet - 196;
    S.camT = clamp(S.camT, lo, 0); if (first) S.camSnap = true; return S.camT;
  }
  const camSnap = () => { const S = cur(); if (!S || !S.camSnap) return false; S.camSnap = false; return true; };
  /* the cross on a phone: ▼ lights up when there is something to dive for, ▲ when his air is going */
  function glow() { const S = cur(); if (!S || !S.q.in) return null; const q = S.q, P = B.P; let dn = false; if (q.d < 14) { if (S.toys.some((t) => t.K.below && t.K.below(t.o, K))) dn = true; else for (const c of B.candles) if (!c.got && Math.abs(c.x - P.x) < 90 && c.y > q.surf + 14 && c.y < q.surf + 260) { dn = true; break; } } return [q.under > 0 && q.breath < 0.36, dn]; }
  /* the butt slam into the water: a cannonball (move() takes it from there) */
  function slam() { const S = cur(), P = B.P; if (!wet(S, P.x + P.w / 2, P.y + P.h / 2)) return false; return true; }

  /* ---- WHO LIVES HERE ---------------------------------------------------------------------------------------------------------- */
  const FISH = {   /* [body, light, dark, eye, how long, how high] */
    silver: ['#c8e6ee', '#ffffff', '#7fa9bd', 7, 3], yellow: ['#ffd23f', '#fff3a8', '#d98a1a', 8, 5], blue: ['#3f7bff', '#9fd0ff', '#1b3a9a', 8, 5], striped: ['#ffe26a', '#ffffff', '#2a2440', 8, 6], orange: ['#ff8a4a', '#ffd9b0', '#c04a1a', 7, 4], parrot: ['#2fc7b0', '#ff8ac0', '#1b7a88', 13, 7], big: ['#5f8fa8', '#b8d8e0', '#2f5a72', 18, 9]
  };
  function fishPic(kind, f) {
    const q = FISH[kind] || FISH.silver, w = q[3], h = q[4], W = w + 6, H = h + 6;
    return pic('fish' + kind + f, W, H, (P) => {
      const y = 3 + (h >> 1), tail = f ? 1 : -1, O = '#12324a'; P.oval(O, 3 + w * 0.56, y, w * 0.5 + 1, h / 2 + 1); P.poly(O, [5, y, 0, y - h * 0.55 + tail - 1, 0, y + h * 0.55 + tail + 2]);
      P.oval(q[0], 3 + w * 0.56, y, w * 0.5, h / 2); P.poly(q[2], [4, y, 1, y - h * 0.5 + tail, 1, y + h * 0.5 + tail + 1]); P.R(q[1], 4 + w * 0.3, y - (h >> 1) + (h > 4 ? 1 : 0), w * 0.45, 1);
      if (kind === 'striped') for (let k = 0; k < 3; k++) P.R(q[2], 4 + w * 0.3 + k * 2, y - (h >> 1) + 1, 1, h - 1); if (h > 4) { P.R(q[2], 3 + w * 0.35, y - (h >> 1) - 1, w * 0.35, 1); P.R(q[2], 3 + w * 0.45, y + 1, 2, 1); } if (kind === 'parrot') P.R('#ff8ac0', w, y + 1, 3, 1);
      P.R('#ffffff', w - 0.4, y - 1, h > 4 ? 2 : 1, h > 4 ? 2 : 1); P.R('#10182c', w + (h > 4 ? 0.6 : -0.4), y - 1, 1, h > 4 ? 2 : 1);
    });
  }
  function school(x, y, kind, n, run) { const r = rnd(Math.round(x * 3 + y)); return { x: x, y: y, ox: x, oy: y, kind: kind, run: run, t: Math.round(r(600)), scare: 0, f: 1, list: Array.from({ length: n }, () => ({ a: r(-1, 1), b: r(-1, 1), px: x, py: y, sp: r(0.7, 1.3), x: x + r(-20, 20), y: y + r(-12, 12), f: 1 })) }; }
  function schoolTick(S, o, cx, cy, q) {
    if (o.off || Math.abs(o.x - cx) > 460) return; o.t++; const ph = o.t / 190, ox = o.x; o.x = o.ox + Math.sin(ph) * o.run; o.y = o.oy + Math.sin(ph * 1.7) * 8; o.f = o.x >= ox ? 1 : -1; const c = stream(S, o.x, o.y), rad = 7 + o.list.length * 1.1;
    const near = Math.hypot(o.x - cx, o.y - cy); if (q.in && near < 34 + rad && (Math.abs(q.vx) + Math.abs(q.vy) > 1.2)) o.scare = 60; if (o.scare > 0) o.scare--;
    for (const m of o.list) {
      let tx = o.x + m.a * rad * 1.5 + Math.sin(o.t / 23 * m.sp + m.b * 9) * 3, ty = o.y + m.b * rad * 0.8 + Math.sin(o.t / 31 + m.a * 7) * 2; const dx = m.x - cx, dy = m.y - cy, d = Math.hypot(dx, dy) || 1; if (q.in && d < 30) { tx = m.x + dx / d * 40; ty = m.y + dy / d * 26; }
      const k = d < 30 && q.in ? 0.11 : 0.035, vx = (tx - m.x) * k, vy = (ty - m.y) * k; if (Math.abs(vx) > 0.12) m.f = vx > 0 ? 1 : -1; const nx = m.x + clamp(vx, -3, 3), ny = m.y + clamp(vy, -2, 2); if (wet(S, nx, ny - 4) && !B.solid(Math.floor(nx / T), Math.floor(ny / T))) { m.x = nx; m.y = ny; } void c;
    }
  }
  const LIFE = {
    /* a jelly: its bell is a trampoline, its threads sting a little */
    jelly: {
      tick(S, o, P, q, cx, cy) {
        o.t++; if (o.cd > 0) o.cd--; if (o.sq > 0) o.sq--; const a = (o.t + o.ph) / 70; o.y = o.y0 - Math.sin(a) * o.amp; if (P.dead || q.ride || o.cd) return; const dx = Math.abs(cx - o.x);
        if (dx < 14 && P.vy > 0.4 && P.y + P.h > o.y - 9 && P.y + P.h < o.y + 3) { o.cd = 14; o.sq = 14; q.vy = -3.9; P.vy = q.oy = -3.9; if (!q.in) P.vy = -7; q.dash = 0; SND.boing(); B.pop(o.x - 9, o.y - 16, 'BOING!', 26, '#ffd1f0'); }
        else if (dx < 9 && cy > o.y + 1 && cy < o.y + 21) { o.cd = 40; B.hurt({ x: o.x, y: o.y }); }
      },
      draw(o, x, X) {
        const k = Math.sin((o.t + o.ph) / 11), sq = o.sq / 14, w = Math.round(11 + k * 1.4 + sq * 4), h = Math.round(8 - k * 1.2 - sq * 4), C = [['#ff9fd6', '#ffd9f0', '#d95aa8'], ['#a9c8ff', '#e6f2ff', '#5a7ad8'], ['#ffd08a', '#fff0cf', '#e0913a']][o.hue % 3], y = Math.round(o.y); void X;
        B.glowDisc(x, y - 2, 20, fade(C[0], 0.5), 0.5); for (let i = -2; i <= 2; i++) { let px = x + i * 3; for (let j = 0; j < 15 - Math.abs(i) * 2; j++) { const s = Math.round(Math.sin(o.t / 13 + j / 2.6 + i) * (0.4 + j * 0.11)); X.R(j % 3 ? fade(C[0], 0.8) : C[1], px + s, y + 1 + j, 1, 1); } }
        for (let r = 0; r <= h; r++) { const f = r / h, ww = Math.round(w * Math.sqrt(1 - Math.pow(1 - f, 2))); X.R(fade(C[2], 0.95), x - ww - 1, y - h + r, ww * 2 + 2, 1); X.R(fade(r < 2 ? C[1] : C[0], 0.9), x - ww, y - h + r, ww * 2, 1); } X.R(C[1], x - w * 0.5, y - h + 2, 3, 1); X.R('#ffffff', x - w * 0.5, y - h + 3, 1, 2); for (let i = -w; i < w; i += 4) X.R(C[1], x + i, y, 2, 1);
        X.R('#3a2440', x - 4, y - 3, 1, 2); X.R('#3a2440', x + 3, y - 3, 1, 2); X.R('#3a2440', x - 1, y - 1, 2, 1);
      }
    },
    /* a puffer: small and shy; too close and he blows himself up, prickles out, for a moment. A dolphin kick only sends him rolling away */
    puffer: {
      tick(S, o, P, q, cx, cy) {
        o.t++; const d = Math.hypot(cx - o.x, cy - o.y); if (o.spin > 0) { o.spin--; o.x += o.vk; o.vk *= 0.95; if (B.solid(Math.floor(o.x / T), Math.floor(o.y / T))) { o.x -= o.vk; o.vk = -o.vk * 0.6; } } else { o.x += o.vx * (o.st ? 0.2 : 1); if (Math.abs(o.x - o.ox) > o.run) o.vx = -Math.sign(o.x - o.ox) * Math.abs(o.vx); }
        o.y = o.oy + Math.sin(o.t / 38) * 4; if (o.st === 0 && d < 44 && !P.dead && q.in) { o.st = 1; o.w = 24; B.pop(o.x - 2, o.y - 16, '!', 24, '#ffd23f'); B.AudioSys.tone(300, 0.2, { type: 'sine', vol: 0.06, slide: 620 }); } else if (o.st === 1 && --o.w <= 0) { o.st = 2; o.w = 95; } else if (o.st === 2 && --o.w <= 0) { o.st = 3; o.w = 70; for (let i = 0; i < 6; i++) bubble(o.x, o.y, 1, (Math.random() - 0.5) * 2, 0); } else if (o.st === 3 && --o.w <= 0) o.st = 0;
        o.big += ((o.st === 2 ? 1 : o.st === 1 ? 0.35 : 0) - o.big) * 0.2; if (P.dead || q.ride) return;
        if (q.dash > 0 && d < 17 + o.big * 6 && o.lock !== q.dashN) { o.lock = q.dashN; o.spin = 80; o.vk = q.dx * 3.4 || 1; o.st = 3; o.w = 90; SND.boing(); return; } if (o.big > 0.7 && d < 17) B.hurt({ x: o.x, y: o.y });
      },
      draw(o, x, X) {
        const r = 5 + o.big * 6, y = Math.round(o.y), f = o.vx < 0 ? -1 : 1, sp = o.spin > 0 ? o.t * 0.5 : 0, n = 10; for (let i = 0; i < n; i++) { const a = i / n * TAU + sp, l = r + 1 + o.big * 3; X.ln('#7a4a1a', x + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1), x + Math.cos(a) * l, y + Math.sin(a) * l); }
        X.disc('#5a3212', x, y, r + 1); X.disc('#ffc24a', x, y, r); X.oval('#fff3d0', x, y + r * 0.45, r * 0.8, r * 0.5); for (let i = 0; i < 4; i++) X.R('#d98a1a', x - r * 0.6 + i * r * 0.4, y - r * 0.55 + (i % 2), 2, 1); const e = Math.max(2, r * 0.36), sx = x + f * r * 0.42; X.disc('#ffffff', sx, y - r * 0.15, e); X.R('#1b1220', sx + (f > 0 ? 0 : -1), y - r * 0.15 - 1, 2, 2); X.R('#c0603a', x + f * (r - 1), y + r * 0.3, 2, 2); const w = Math.floor(o.t / 5) % 2; X.R('#e0a030', x - f * (r + 2) - 1, y - 2 + w, 3, 4);
      }
    },
    /* a crab: he walks sideways and pinches (blue ones do; the red one with the chair never does); land on him and he is gone in the sand, and comes up again */
    crab: {
      tick(S, o, P, q, cx) {
        o.t++; if (o.dig > 0) { o.dig--; if (o.dig === 1) for (let i = 0; i < 5; i++) B.part(o.x, o.y - 2, { vx: (Math.random() - 0.5) * 2, vy: -1, life: 16, size: 1, color: '#ecd096' }); return; }
        if (o.t % 150 < 110) o.x += o.vx; if (Math.abs(o.x - o.ox) > o.run) o.vx = -Math.sign(o.x - o.ox) * Math.abs(o.vx); if (P.dead || q.ride) return; const box = { x: o.x - 8, y: o.y - 9, w: 16, h: 9 };
        if (!B.overlap(P, box)) return; if (P.vy > 0.3 && P.y + P.h < o.y - 1) { o.dig = 200; P.vy = q.in ? -2.6 : -5.6; q.vy = q.oy = P.vy; P.onGround = false; P.cuttable = false; B.SFX.pop(); B.pop(o.x - 12, o.y - 22, 'HE DUG IN!', 34, '#ffd9a0'); for (let i = 0; i < 9; i++) B.part(o.x, o.y - 2, { vx: (Math.random() - 0.5) * 3, vy: -1.4 * Math.random(), life: 20, size: 2, color: '#ecd096' }); } else B.hurt({ x: o.x, y: o.y }); void cx;
      },
      draw(o, x, X) { if (o.dig > 0) { const u = o.dig < 24 ? 1 : 0; X.R('#cfa566', x - 6, o.y - 2, 12, 2); if (u || o.dig % 70 < 30) { X.R('#1b1220', x - 3, o.y - 5, 2, 3); X.R('#1b1220', x + 2, o.y - 5, 2, 3); X.R('#ffffff', x - 3, o.y - 5, 1, 1); X.R('#ffffff', x + 2, o.y - 5, 1, 1); } return; } crabPic(X, x, o.y, o.t, o.t % 150 < 110, '#5a86f0'); }
    }
  };
  function crabPic(X, x, y, t, walk, c, s) {   /* a crab from the front, his feet at y. s: how big (1) */
    s = s || 1; const O = '#5a1f1a', st = walk ? Math.floor(t / 5) % 2 : 0, R = (q, a, b, w, h) => X.R(q, x + a * s, y + b * s, w * s, h * s); for (const f of [-1, 1]) { for (let i = 0; i < 3; i++) R(O, f * (5 + i * 2) - (f < 0 ? 1 : 0), -3 + ((i + st) % 2), 1, 3); const up = Math.round(Math.sin(t / 14 + f) * 1); R(O, f > 0 ? 7 : -11, -10 + up, 5, 5); R(c, f > 0 ? 8 : -10, -9 + up, 3, 3); R(O, f > 0 ? 9 : -10, -10 + up, 1, 2); }
    R(O, -7, -8, 14, 7); R(O, -6, -9, 12, 1); R(c, -6, -8, 12, 5); R(lit(c, 0.35), -5, -8, 9, 1); R(lit(c, -0.25), -6, -4, 12, 1); for (const f of [-3, 2]) { R(O, f - 0.0, -12, 2, 4); R('#ffffff', f, -12, 2, 2); R('#1b1220', f + (t % 120 < 60 ? 1 : 0), -12, 1, 2); } R(O, -2, -5, 4, 1);
  }

  /* ---- PAINTING --------------------------------------------------------------------------------------------------------------- */
  let RAY = null;
  /* the net of light: where two of the scattered points are equally near, there is a bright line. w x h, it joins up with itself; flat: how much it is
     pressed together (seen from the side, light on the sand and under the surface is a net lying down) */
  const NETS = {};
  function net(k) {
    if (NETS[k || 'wall']) return NETS[k || 'wall']; const q = { wall: [64, 64, 13, 1, 1.1], sand: [128, 32, 30, 2.6, 1.5], top: [160, 24, 26, 3.4, 1.3] }[k || 'wall'], w = q[0], h = q[1], r = rnd(4711 + w), pt = Array.from({ length: q[2] }, () => [r(w), r(h)]), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), z = q[4];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 1e9, b = 1e9; for (const p of pt) { let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y); if (dx > w / 2) dx = w - dx; if (dy > h / 2) dy = h - dy; dy *= q[3]; const d = Math.sqrt(dx * dx + dy * dy); if (d < a) { b = a; a = d; } else if (d < b) b = d; } const e = b - a, v = e < z ? 1 : e < z * 2.1 ? 0.55 : e < z * 3.3 ? 0.2 : 0, o = (y * w + x) * 4; im.data[o] = 255; im.data[o + 1] = 255; im.data[o + 2] = 236; im.data[o + 3] = Math.round(v * 255); }
    g.putImageData(im, 0, 0); return (NETS[k || 'wall'] = c);
  }
  function ray(col) { if (RAY && RAY.col === col) return RAY; const c = document.createElement('canvas'); c.width = 48; c.height = 160; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 160); q.addColorStop(0, fade(col, 1)); q.addColorStop(0.5, fade(col, 0.42)); q.addColorStop(1, fade(col, 0)); g.fillStyle = q; g.beginPath(); g.moveTo(14, 0); g.lineTo(34, 0); g.lineTo(48, 160); g.lineTo(0, 160); g.fill(); c.col = col; return (RAY = c); }
  /* the water's own colour from the surface down: one row of colour a pixel (the new look: in dithered tones, like its skies) */
  function column(S, k, h) {
    const key = 'col' + k.key + (S.paper ? 'p' : 'o'); if (S.pics[key] && S.pics[key].height >= h) return S.pics[key]; const H = Math.max(Math.ceil(h / 64) * 64, 64), n = k.pal.length, e = Math.min(1, k.deep / H), st = k.pal.map((c, i) => [i / (n - 1) * e, c]); st.push([1, k.pal[n - 1]]);
    return (S.pics[key] = canvas(S.paper ? 128 : 1, H, (P) => { if (S.paper) P.fadeV(0, 0, 128, H, st, Math.max(8, Math.round(H * e / 11))); else for (let y = 0; y < H; y++) P.R(shade(k, y), 0, y, 1, 1); }));
  }
  const seen = (b) => { const cx = Math.round(B.camX), x0 = Math.max(0, b.x0 - cx), x1 = Math.min(B.W, b.x1 - cx), y0 = B.camY - B.VT, y1 = B.camY + B.H; return x1 > x0 && b.y1 > y0 && b.y0 < y1 + 12 ? { x0: x0, x1: x1, y0: y0, y1: Math.min(b.y1 >= 240 ? 1e9 : b.y1, y1 + 2), cx: cx } : null; };
  /* strips far to near, painted once, slid along: the same as in looks/kit.js, also in this: y in paint() is the picture's own y, not the strip's */
  function strips(S, list, id, yBase) {
    const g = B.ctx, W = B.W; list.forEach((q, n) => { const w = q.w, off = -Math.round(mod(B.camX * q.p + (q.drift || 0) * S.t, w)), y = Math.round((q.y || 0) + yBase * (q.py == null ? 1 : q.py)), h = q.h; if (q.paint) { const key = id + n, c = S.pics[key] || (S.pics[key] = canvas(w, h, (P) => q.paint(P, w, h), -(q.y || 0), true)); for (let x = off; x < W; x += w) g.drawImage(c, x, y); } if (q.live) for (let x = off; x < W; x += w) q.live(pen(), x, S.t, y, B.lite); });
  }
  /* the original look: the place behind everything (index.html calls it as a backdrop: the sky is there already) */
  /* a level of the Builder in one of these places: the painting without the sea itself (nothing in it to swim in, only a clock and a box for its pictures) */
  let dryS = null;
  const noSea = (theme) => { if (!dryS || theme && dryS.theme !== theme) dryS = { theme: theme || 0, pics: {}, bodies: [], air: [], bubs: [], folk: [], toys: [], q: {}, t: 0 }; dryS.t = B.frame; dryS.paper = !!(B.L && B.L.th && B.L.th.lk); return dryS; };
  function backdrop(theme) { const S = cur() || (SCENES[theme] ? noSea(theme) : null); if (!S) return; const sc = SCENES[S.theme]; if (cur()) skin(); if (sc && sc.layers) strips(S, sc.layers, 'b' + S.theme + '_', 0); }
  function tile(t, tx, ty, x, y) {
    const S = cur(), sc = S && SCENES[S.theme]; if (S && hidden(tx, ty)) return true; if (!sc || !sc.tile) return false; const f = (a, b) => B.solid(a, b) || B.isSlope(B.tileAt(a, b)), i = { u: !f(tx, ty - 1), d: ty < 14 && !f(tx, ty + 1), l: !f(tx - 1, ty), r: !f(tx + 1, ty), h: hash(tx, ty) % 97, wet: wetTile(S, tx, ty), damp: dampOf(S, tx, ty), slope: B.isSlope(t) ? (px) => B.slopeH(tx, ty, t, px) : null }; if (t === 7) { i.l = B.tileAt(tx - 1, ty) !== 7; i.r = B.tileAt(tx + 1, ty) !== 7; }
    const g = B.ctx; g.save(); g.translate(x, y); try { return sc.tile(brush(g, 1e9), t, tx, ty, i) !== false; } finally { g.restore(); }
  }
  /* `hide` in the level: a block that a thing or a toy paints (a boat, a wall of its own): it is there, but not drawn as sand */
  const hidden = (tx, ty) => { const S = cur(); return !!S && S.hide.some((h) => tx >= h[0] && tx <= h[2] && ty >= h[1] && ty <= h[3]); };
  /* is this block in the water? (its middle, or the cell above it) */
  /* the ground beside the water is wet too: the deeper, the further in. 0 dry .. 1 as wet as under water, at a point of the level */
  function dampAt(S, x, y) { let m = 0; for (const b of S.bodies) { const d = y - b.y0; if (d < 0 || y > b.y1 + T) continue; const out = x < b.x0 ? b.x0 - x : x >= b.x1 ? x - b.x1 : 0; m = Math.max(m, out ? clamp((d * 1.1 + 80 - out) / 84, 0, 1) : 1); } return m; }
  /* for one block: null (dry), or a function of its own pixels */
  function dampOf(S, tx, ty) { const x = tx * T, y = ty * T; if (!(dampAt(S, x, y + 15) > 0 || dampAt(S, x + 15, y + 15) > 0)) return null; return (px, py) => dampAt(S, x + px, y + py); }
  const wetTile = (S, tx, ty) => { const x = tx * T + 8, y = ty * T + 8; return S.bodies.some((b) => x >= b.x0 && x < b.x1 && y >= b.y0 && y < b.y1 + T); };

  function back() {
    const S = cur(); if (!S) return; const k = skin(), g = B.ctx, lite = B.lite;
    for (const b of S.bodies) {
      const v = seen(b); if (!v) continue; const top = b.y0, w = v.x1 - v.x0, col = column(S, k, b.y1 - top); nodes(b);
      { const h = Math.max(1, Math.ceil(v.y1 - top - 6)), y = Math.round(top + 6); if (col.width < 2) g.drawImage(col, 0, 6, 1, h, v.x0, y, w, h); else for (let x = v.x0; x < v.x1; x += 128) { const q = Math.min(128, v.x1 - x); g.drawImage(col, 0, 6, q, h, x, y, q, h); } }
      g.fillStyle = k.pal[0]; for (let x = v.x0; x < v.x1; x += NODE) { const s = Math.round(top + swell(b, x + v.cx, S.t)); g.fillRect(x, s, Math.min(NODE, v.x1 - x), Math.max(1, Math.round(top + 6) - s)); }
      g.save(); g.beginPath(); g.rect(v.x0, top + 6, w, Math.max(0, v.y1 - top - 6)); g.clip();
      if (k.far) strips(S, k.far, 'f', b.y1 * 0 + top + (B.camY - top) * 0.35 * (B.camY > top ? 1 : 0));   /* (what is far away under water goes past slower, up and down too) */
      if (!lite && k.rays > 0) rays(S, k, b, v);
      g.restore();
    }
    for (const p of S.pockets) pocketBack(S, k, p);
    for (const s of S.streams) if (s.on) flow(S, k, s, 0);
    things(S, 'back'); for (const t of S.toys) if (t.K.back) t.K.back(t.o, K);
  }
  function rays(S, k, b, v) {
    const g = B.ctx, c = ray(k.ray), top = b.y0, d = clamp((B.camY - top) / 300, 0, 1); if (d >= 1 || top < v.y0 - 340) return; g.globalCompositeOperation = 'lighter'; const n = Math.ceil(B.W / 74) + 2, p = B.camX * 0.6;
    for (let i = -1; i < n; i++) { const id = i + Math.floor(p / 74), h = hash(id, 5), x = id * 74 - p + h % 40, a = k.rays * (0.45 + 0.55 * Math.sin(S.t / (70 + h % 50) + h)) * (1 - d); if (a <= 0.01) continue; g.globalAlpha = a; const w = 26 + h % 38, len = 120 + h % 110, s = 0.32 + Math.sin(S.t / 160 + h) * 0.06; g.save(); g.transform(1, 0, -s, 1, x + 40, top + 3); g.drawImage(c, 0, 0, w, len); g.restore(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  function pocketBack(S, k, p) {
    const g = B.ctx, cx = Math.round(B.camX), x = p.x0 - cx, w = p.x1 - p.x0, h = p.y1 - p.y0; if (x > B.W || x + w < 0) return;
    const C = k.cave || ['#3b3a4c', '#5a5a66', '#8aa09c'], q = g.createLinearGradient(0, p.y0, 0, p.y1); q.addColorStop(0, C[0]); q.addColorStop(0.55, C[1]); q.addColorStop(1, C[2]); g.fillStyle = q; g.fillRect(x, p.y0, w, h);
    for (let c = 0; c * 11 < w; c++) { const n = hash(c + p.x0, 3); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + c * 11 + n % 7, p.y0 + 5 + n % Math.max(4, h - 14), 5 + n % 6, 2); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x + c * 11 + n % 7, p.y0 + 4 + n % Math.max(4, h - 14), 3 + n % 4, 1); }   /* (dry stone, in the shade) */
    if (!B.lite) { g.save(); g.beginPath(); g.rect(x, p.y0, w, h); g.clip(); g.globalCompositeOperation = 'lighter'; const N = net('top'), o = mod(S.t * 0.35 + p.x0, 160); for (let i = 0; i < 2; i++) { g.globalAlpha = [0.2, 0.1][i]; for (let X = x - mod(o * (i ? -1 : 1), 160); X < x + w; X += 160) g.drawImage(N, X, p.y1 - 24 - i * 18); } g.restore(); g.globalAlpha = 1; }   /* (the water throws its light up on the walls) */
  }
  /* a current: streaks that run with it (n: 0 behind him, 1 in front) */
  function flow(S, k, s, n) {
    const g = B.ctx, cx = Math.round(B.camX), w = s.x1 - s.x0, h = s.y1 - s.y0; if (s.x1 - cx < 0 || s.x0 - cx > B.W || s.y1 < B.camY - B.VT || s.y0 > B.camY + B.H) return; const N = Math.round(w * h / (B.lite ? 3400 : 1500)), sp = Math.hypot(s.dx, s.dy) || 1, ux = s.dx / sp, uy = s.dy / sp; g.fillStyle = n ? 'rgba(234,255,251,.6)' : 'rgba(191,248,236,.4)';
    for (let i = n; i < N; i += 2) { const q = hash(i, Math.round(s.x0)), v = sp * (1.5 + q % 7 / 6), x = s.x0 + mod(q % 977 / 977 * w + ux * v * S.t, w) - cx, y = s.y0 + mod((q >> 5) % 877 / 877 * h + uy * v * S.t + Math.sin(S.t / 40 + i) * 2, h), l = 5 + q % 9; if (x < -12 || x > B.W + 12) continue; if (Math.abs(ux) >= Math.abs(uy)) g.fillRect(Math.round(x), Math.round(y), l, 1); else g.fillRect(Math.round(x), Math.round(y), 1, l); }
  }
  /* sea grass: it sways, and leans the way the water goes */
  function grass(S, front) {
    const g = B.ctx, cx = Math.round(B.camX), P = B.P, mx = P.x + P.w / 2; for (const q of S.grass) { if (q.x1 - cx < 0 || q.x0 - cx > B.W) continue; for (let x = q.x0 + (front ? 3 : 0); x < q.x1; x += 6) { const X = x - cx; if (X < -8 || X > B.W + 8) continue; const h = hash(x, q.y), n = q.h * (0.6 + h % 40 / 60) * (front ? 0.72 : 1), c = stream(S, x, q.y - 10), near = clamp(1 - Math.abs(x - mx) / 22, 0, 1) * (Math.abs(P.y + P.h - q.y) < 30 ? 1 : 0), lean = Math.sin(S.t / 34 + x / 23) * 2.4 + (c ? clamp(c.dx * 4, -8, 8) : 0) + near * (x < mx ? -5 : 5); g.fillStyle = front ? '#3fae6a' : h % 3 ? '#23805a' : '#2f9a62'; for (let j = 0; j < n; j += 2) { const f = j / n; g.fillRect(Math.round(X + lean * f * f), Math.round(q.y - j - 2), f > 0.7 ? 1 : 2, 2); } } }
  }

  /* the level's own painted things: at [column, row] of their top left corner, w x h big, m: how far the picture sticks out [left, top, right, bottom]. In: 'back' behind the blocks, 'mid' behind Kinan, 'front' */
  const thingPic = (o, k) => o.pics[k] || (o.pics[k] = canvas(o.w + o.m[0] + o.m[2], o.h + o.m[1] + o.m[3], (P) => { P.g.translate(o.m[0], o.m[1]); o.paint(P, o.w, o.h, !!k); }));
  /* the things that will come into view are painted before they do: one at a time, the nearest first */
  function thingAhead(list, k, r) { let best = null, bd = r; const m = B.camX + B.W / 2; for (const o of list) { if (!o.paint || o.pics[k]) continue; const d = Math.max(0, Math.abs(o.x + o.w / 2 - m) - (o.w + B.W) / 2); if (d < bd) { bd = d; best = o; } } if (best) thingPic(best, k); return !!best; }
  function things(S, layer) {
    const cx = Math.round(B.camX), g = B.ctx; for (const o of S.things) { if ((o.in || 'back') !== layer) continue; const x = o.x - o.m[0] - cx, y = o.y - o.m[1], w = o.w + o.m[0] + o.m[2], h = o.h + o.m[1] + o.m[3]; if (x > B.W + 4 || x + w < -4 || y > B.camY + B.H + 4 || y + h < B.camY - B.VT - 4) continue; const k = S.paper ? 1 : 0;
      let dy = 0; if (o.float) { const b = bodyAtX(S, o.x + o.w / 2); dy = b ? b.y0 - SURF - o.y + swell(b, o.x + o.w / 2, S.t) * 0.8 : 0; } if (o.paint) g.drawImage(thingPic(o, k), x, Math.round(y + dy));
      if (o.live) { g.save(); g.translate(o.x - cx, Math.round(o.y + dy)); o.live(brush(g, 1e9), S.t, K, o); g.restore(); } }
  }
  /* what is under the level's own picture (a phone sees a little of it, an upright one a lot): the same sand, dry under the land and wet under the water, getting darker */
  function below(y, h) {
    const S = cur(); if (!S) return false; const sc = SCENES[S.theme] || {}, lk = B.L.th && B.L.th.lk, F = (lk && lk.def && lk.def.floor) || sc.floor || { dry: '#dcb67c', wet: '#f8ecd2' }, g = B.ctx, cx = Math.round(B.camX);
    for (let c = Math.floor(cx / T); c <= (cx + B.W) / T; c++) { g.fillStyle = mix(F.dry, F.wet, Math.round(dampAt(S, c * T + 8, 238) * 5) / 5); g.fillRect(c * T - cx, y, T, h); const k = hash(c, 5); for (let i = 0; i < h / 40; i++) { const q = hash(c, i * 7 + 3); if (q % 3) continue; g.fillStyle = q % 2 ? 'rgba(255,255,255,.2)' : 'rgba(60,60,60,.13)'; g.fillRect(c * T - cx + k % 9, y + i * 40 + q % 36, 4 + q % 5, 2); } }
    const q = g.createLinearGradient(0, y, 0, y + Math.max(140, h)); q.addColorStop(0, 'rgba(20,24,40,0)'); q.addColorStop(1, 'rgba(20,24,40,.5)'); g.fillStyle = q; g.fillRect(0, y, B.W, h); return true;
  }
  function mid() {   /* behind Kinan, in front of the blocks */
    const S = cur(); if (!S) return; const k = skin(), X = pen(), cx = Math.round(B.camX); things(S, 'mid'); grass(S, false);
    if (!B.lite) netOnFloors(S, k);
    for (const v of S.vents) { const x = v.x - cx; if (x < -20 || x > B.W + 20) continue; X.oval('#5a6a78', x, v.y, 8, 3); X.oval('#22313f', x, v.y - 1, 5, 2); }
    for (const o of S.schools) { if (o.off || Math.abs(o.x - cx - B.W / 2) > B.W) continue; const a = fishPic(o.kind, 0), b = fishPic(o.kind, 1); o.list.forEach((m, i) => { const im = Math.floor(S.t / 6 + i * 1.7) % 2 ? a : b; flip(im, m.x - cx, m.y, m.f); }); }
    for (const m of S.decks) if (!m.off) deckDraw(S, m, cx);
    for (const f of S.folk) person(f.who, f.x, f.y, { f: f.f, wave: f.wave && (B.talking === f.name || Math.abs(B.P.x - f.x) < 110 && S.t % 260 < 90) });
    for (const t of S.toys) if (t.K.mid) t.K.mid(t.o, K);
    for (const o of S.life) { const x = Math.round(o.x - cx); if (x > -40 && x < B.W + 40) LIFE[o.k].draw(o, x, X); }
    shadow(S, cx); if (S.t % 5 === 0) { const k = S.paper ? 1 : 0, big = S.t < 300 && S.things.find((o) => o.paint && !o.pics[k] && (o.w + o.m[0] + o.m[2]) * (o.h + o.m[1] + o.m[3]) > 3e5); if (big) thingPic(big, k); else thingAhead(S.things, k, B.W * 1.5); }   /* (the very big ones right at the start, while somebody says good morning) */
    B.ctx.globalAlpha = 1;
  }
  const flip = (im, x, y, f) => { const g = B.ctx; if (f >= 0) { g.drawImage(im, Math.round(x - im.width / 2), Math.round(y - im.height / 2)); return; } g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(-1, 1); g.drawImage(im, -Math.round(im.width / 2), -Math.round(im.height / 2)); g.restore(); };
  /* the light on the sand: the net lies on every floor in the water, brighter the nearer the surface */
  function netOnFloors(S, k) {
    if (!(k.net > 0)) return; const g = B.ctx, cx = Math.round(B.camX), N = net('sand'), a = S.t * 0.3, L = B.L, up = S.up, c0 = Math.max(0, Math.floor(cx / T)), c1 = Math.min(L.w - 1, Math.floor((cx + B.W) / T)), r0 = Math.max(-up, Math.floor((B.camY - B.VT) / T)), r1 = Math.min(14, Math.floor((B.camY + B.H) / T)); g.save(); g.globalCompositeOperation = 'lighter';
    for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) { const t = L.g[(r + up) * L.w + c]; if (!t) continue; const x = c * T, y = r * T; if (B.solid(c, r - 1) || t === 3 || t === 4 || B.isSlope(B.tileAt(c, r - 1))) continue; const b = wet(S, x + 8, y - 4); if (!b) continue; const d = y - b.y0; if (d > 330) continue; g.globalAlpha = k.net * (1 - d / 340); const u = Math.floor(mod(x + a, 128)), v = Math.floor(mod(y * 0.5 + Math.sin(S.t / 90) * 3, 22));
      if (B.isSlope(t)) { for (let p = 0; p < T; p += 2) { const h = B.slopeH(c, r, t, p); if (h > 0) g.drawImage(N, mod(u + p, 128), v, 2, 9, x - cx + p, y + T - h + 1, 2, 9); } continue; }
      const n = Math.min(T, 128 - u); g.drawImage(N, u, v, n, 10, x - cx, y + 1, n, 10); if (n < T) g.drawImage(N, 0, v, T - n, 10, x - cx + n, y + 1, T - n, 10); }
    g.restore();
  }
  /* his shadow on the sand under him */
  function shadow(S, cx) {
    const P = B.P, q = S.q; if (!q.in || P.dead || P.onGround || q.ride) return; const x = P.x + P.w / 2, c = Math.floor(x / T); for (let r = Math.floor((P.y + P.h) / T); r < 15 && r * T - P.y < 170; r++) if (B.solid(c, r) || B.isSlope(B.tileAt(c, r))) { const y = B.isSlope(B.tileAt(c, r)) ? r * T + 8 : r * T, d = y - P.y - P.h, f = 1 - d / 160; if (f <= 0) return; B.ctx.fillStyle = 'rgba(6,40,70,' + (0.34 * f).toFixed(3) + ')'; B.ctx.beginPath(); B.ctx.ellipse(Math.round(x - cx + d * 0.18), y + 1, 6 + d * 0.05 + q.lean * 4, 2, 0, 0, TAU); B.ctx.fill(); return; }
  }
  function deckDraw(S, m, cx) {
    const x = Math.round(m.x - cx), y = Math.round(m.y), X = pen(); if (x > B.W + 20 || x + m.w < -20) return; const sc = SCENES[S.theme], lk = B.L.th && B.L.th.lk, own = (lk && lk.def && lk.def.deck) || (sc && sc.deck); if (own && own(X, m, x, y, S.t) !== false) return;
    if (m.look === 'none') return; const O = '#4a2f1c'; X.R(O, x - 1, y - 1, m.w + 2, 8); for (let q = 0; q < m.w; q += 8) { const c = ['#c99a62', '#d8ab72', '#bf8d55'][hash(q, m.x0) % 3], w = Math.min(8, m.w - q) - 1; X.R(c, x + q, y, w, 5); X.R(lit(c, 0.4), x + q, y, w, 1); X.R('#7a5230', x + q, y + 5, w + 1, 1); } if (m.float) for (let q = 6; q < m.w - 6; q += 26) { X.R('#2a3a4a', x + q, y + 7, 13, 6); X.R('#4a90a8', x + q + 1, y + 7, 11, 4); X.R('#8fd0dc', x + q + 1, y + 7, 11, 1); }
  }

  function front() {   /* over Kinan */
    const S = cur(); if (!S) return; const k = skin(), g = B.ctx, lite = B.lite, cx = Math.round(B.camX), X = pen(); grass(S, true);
    for (const a of S.air) bigBubble(X, a.x - cx, a.y, a.r, S.t);
    for (const b of S.bubs) { if (b.gone) continue; const x = Math.round(b.x - cx), y = Math.round(b.y); if (x < 0 || x > B.W) continue; if (b.r > 1) { g.fillStyle = 'rgba(234,255,251,.75)'; g.fillRect(x - 1, y - 2, 2, 1); g.fillRect(x - 1, y + 1, 2, 1); g.fillRect(x - 2, y - 1, 1, 2); g.fillRect(x + 1, y - 1, 1, 2); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 1, 1, 1); } else { g.fillStyle = 'rgba(234,255,251,.8)'; g.fillRect(x, y, 1, 1); } }
    pets(S, cx, X); if (S.q.ride) { const P = B.P, r = 15 + Math.sin(S.t / 6) * 0.8; bigBubble(X, P.x + P.w / 2 - cx, P.y + P.h / 2, r, S.t); }
    things(S, 'front'); for (const t of S.toys) if (t.K.front) t.K.front(t.o, K);
    for (const s of S.streams) if (s.on) flow(S, k, s, 1);
    for (const b of S.bodies) {
      const v = seen(b); if (!v) continue; const w = v.x1 - v.x0, top = b.y0, y0 = Math.max(top + 2, v.y0), h = v.y1 - y0; if (h > 0) { const q = g.createLinearGradient(0, top, 0, top + k.deep); q.addColorStop(0, fade(k.veil[0], k.veil[1])); q.addColorStop(1, fade(k.veil[3] || k.pal[k.pal.length - 1], k.veil[2])); g.fillStyle = q; veil(S, b, v, y0, h); shore(S, b, v, y0, h); }
      if (top > v.y0 - 60 && top < v.y1 + 60) face(S, k, b, v, w, top, lite);
    }
    for (const p of S.pockets) pocketFace(S, k, p, cx, lite);
    if (S.tide && S.tide.warn > 0) for (const b of S.bodies) if (b.tide) { const v = seen(b); if (v) { g.globalAlpha = 0.5 + 0.5 * Math.sin(S.t / 4); g.fillStyle = '#ffffff'; const y = (S.tide.f > 0.5 ? S.tide.hi : S.tide.lo) * T + SURF; for (let x = v.x0; x < v.x1; x += 12) g.fillRect(x, y, 7, 2); g.globalAlpha = 1; } }
  }
  /* the blue over everything in the water, but not over the air in its pockets */
  function veil(S, b, v, y0, h) { const g = B.ctx, ps = S.pockets.filter((p) => p.x1 - v.cx > v.x0 && p.x0 - v.cx < v.x1 && p.y1 > y0 && p.y0 < y0 + h); if (!ps.length) { g.fillRect(v.x0, y0, v.x1 - v.x0, h); return; } g.save(); g.beginPath(); g.rect(v.x0, y0, v.x1 - v.x0, h); for (const p of ps) { const a = p.x0 - v.cx, z = p.x1 - v.cx; g.moveTo(a, p.y0); g.lineTo(a, p.y1); g.lineTo(z, p.y1); g.lineTo(z, p.y0); g.closePath(); } g.clip('evenodd'); g.fillRect(v.x0, y0, v.x1 - v.x0, h); g.restore(); }
  /* where the water ends at the land its blue does not end like a curtain: it fades out in the wet ground beside it */
  function shore(S, b, v, y0, h) {
    const g = B.ctx, cx = v.cx, N = 24; for (const [edge, dir] of [[b.x0, -1], [b.x1, 1]]) { const e = edge - cx; if (e < -N * 4 || e > B.W + N * 4 || edge <= 0) continue; let c0 = null, top = 0; for (let i = 0; i < N; i++) { const X = edge + dir * (i * 4 + 2), c = Math.floor(X / T); if (c !== c0) { c0 = c; top = null; for (let r = Math.floor(b.y0 / T); r < 15; r++) if (B.solid(c, r) && !hidden(c, r)) { top = r * T; break; } } if (top == null) continue; const y = Math.max(y0, top + (i * i) * 0.12); if (y >= y0 + h) continue; g.globalAlpha = 1 - (i + 0.5) / N; g.fillRect(dir < 0 ? e - i * 4 - 4 : e + i * 4, y, 4, y0 + h - y); } }
    g.globalAlpha = 1;
  }
  /* the face of the water: a bright line that moves, a lid of light over it, lines of light under it, glitter */
  function face(S, k, b, v, w, top, lite) {
    const g = B.ctx, t = S.t; if (!lite) { g.save(); g.beginPath(); g.rect(v.x0, top + 4, w, 46); g.clip(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { g.globalAlpha = [0.3, 0.17, 0.09][i]; const N = net('top'), o = Math.round(mod(v.cx * (1 - i * 0.12) + t * (0.3 + i * 0.1) * (i % 2 ? -1 : 1) + i * 57, 160)), y = top + 5 + i * 11, h = 12 + i * 4; for (let x = v.x0 - o; x < v.x1; x += 160) g.drawImage(N, 0, i * 4, 160, h, x, y, 160, h); } g.restore(); g.globalAlpha = 1; }
    for (let x = v.x0; x < v.x1; x += 2) { const X = x + v.cx, s = Math.round(top + swell(b, X, t)); g.fillStyle = k.lid; g.fillRect(x, s - 1, 2, 3); g.fillStyle = k.line; g.fillRect(x, s - 1, 2, 1); if ((hash(X >> 1, 3) % 7) < 2 && Math.sin(t / 26 + X / 9) > 0.1) { g.fillStyle = k.foam; g.fillRect(x, s, 2, 1); } }
    if (!lite) { for (let i = 0; i < w / 15; i++) { const id = Math.floor(v.cx / 15) + i, h = hash(id, 11), p = Math.sin(t / (16 + h % 13) + h); if (p < 0.72) continue; const X = id * 15 + h % 13 - v.cx, y = Math.round(top + swell(b, X + v.cx, t)) + (h % 3); g.fillStyle = '#ffffff'; g.fillRect(X, y, p > 0.92 ? 3 : 2, 1); if (p > 0.95) { g.fillRect(X + 1, y - 1, 1, 3); } } }
  }
  function pocketFace(S, k, p, cx, lite) { const g = B.ctx, x0 = Math.max(0, p.x0 - cx), x1 = Math.min(B.W, p.x1 - cx); if (x1 <= x0) return; for (let x = x0; x < x1; x += 2) { const s = Math.round(p.y1 + Math.sin((x + cx) / 13 + S.t / 22) * 0.9); g.fillStyle = k.lid; g.fillRect(x, s, 2, 2); g.fillStyle = k.line; g.fillRect(x, s, 2, 1); if (!lite && (hash(x + cx, 7) + (S.t >> 3)) % 19 === 0) { g.fillStyle = '#ffffff'; g.fillRect(x, s - 1, 2, 1); } } }
  function bigBubble(X, x, y, r, t) { const g = B.ctx, s = Math.sin(t / 9) * 0.5; g.save(); g.lineWidth = 1; g.fillStyle = 'rgba(220,255,250,.16)'; g.strokeStyle = 'rgba(234,255,251,.95)'; g.beginPath(); g.ellipse(Math.round(x), Math.round(y), r + s, r - s, 0, 0, TAU); g.fill(); g.stroke(); g.restore(); if (r > 4) { X.R('#ffffff', x - r * 0.5, y - r * 0.6, Math.max(2, r * 0.3), 1); X.R('#ffffff', x - r * 0.66, y - r * 0.42, 1, Math.max(2, r * 0.25)); X.R('rgba(255,255,255,.7)', x + r * 0.45, y + r * 0.5, 2, 1); } }
  /* the cats and dogs come along: under water each has a bubble of its own */
  function pets(S, cx, X) { const list = B.pets ? B.pets.cats.concat(B.pets.dogs) : []; for (const c of list) if (wet(S, c.x + 6, c.y + 1)) bigBubble(X, c.x + 6 - cx, c.y + 5, 10, S.t + c.x); }

  function over() {   /* over everything: his breath, and what the toys have to say */
    const S = cur(); if (!S) return; const q = S.q, P = B.P; for (const t of S.toys) if (t.K.over) t.K.over(t.o, K);
    if (q.ring > 0 && !P.dead && !q.ride && !S.opt.quiet) ring(S, q, P); for (const t of S.toys) if (t.K.hud) t.K.hud(t.o, K);
  }
  /* seven bubbles in a ring over his head; one after the other they go. The last two blink */
  function ring(S, q, P) {
    const g = B.ctx, n = q.breath * 7, a = clamp(q.ring / 14, 0, 1), cx = P.x + P.w / 2 - Math.round(B.camX), cy = P.y + P.h / 2 - 2, low = Math.ceil(n) <= 2, X = pen(); q.rx = q.rx == null ? cx : q.rx + (cx - q.rx) * 0.4; q.ry = q.ry == null ? cy : q.ry + (cy - q.ry) * 0.4;
    g.save(); g.globalAlpha = a; for (let i = 0; i < 7; i++) { const w = -Math.PI / 2 + (i - 3) * 0.43, x = Math.round(q.rx + Math.cos(w) * 21), y = Math.round(q.ry + Math.sin(w) * 21), f = clamp(n - i, 0, 1), on = f > 0; if (on && low && Math.floor(S.t / 8) % 2) { X.disc('#ff7a6a', x, y, 3.2); X.disc('#ffe0d8', x, y, 2.2); continue; } g.globalAlpha = a * 0.55; X.disc('#0d3a5e', x, y, 3.3); g.globalAlpha = a; if (on) { X.disc(low ? '#ffd0c4' : '#dffcf8', x, y, 0.9 + 1.7 * Math.max(0.35, f)); X.R('#ffffff', x - 1, y - 2, 1, 1); } }
    g.restore();
  }

  /* ---- KINAN'S BODY: drawn lying on his side, once, then turned the way he swims --------------------------------------------------
     The rows are a picture 30 wide, head on the right (as X_CRAWL in index.html). His legs bend with the kick (bend), then the whole is turned in steps of 10 degrees:
     first eight times bigger with clean corners (Scale2x three times), then picked back out, so a small face stays a face at every angle */
  const LONG = {
    glide: ['..............kkkkkkkk........', '.............khhhhhhhhk.......', '............khhsssssshhk......', '....kkkkkkkkkhsddssddshk......', '.kkkjjjjjrrrkSssskssksssSkk...', 'kwJRjjjjjrrrkSssssssssssSkssk.', 'kwJJjjjjjrrrhksssussusssksSssk', '.kkkjjjjmrrdhkssssuussskSssSk.', '....kkkkmrrhkrrkkkkkkrrrkkkk..', '........kkkkkrrrrrrrrrkk......', '.............kkkkkkkkk........', '..............................'],
    pull: ['..............kkkkkkkk........', '.............khhhhhhhhk.......', '............khhsssssshhk......', '....kkkkkkkkkhsddssddshk......', '.kkkjjjjjrrrkSssskssksssSk....', 'kwJRjjjjjrrrkSssssssssssSk....', 'kwJJjjjjjrrrhksssussusssk.....', '.kkkjjjjmrrdhkssssuusssk......', '....kkkkmrrhkrrrkkkkkkk.......', '........kkkssrrrrrrk..........', '.......ksSssSkkkkkk...........', '.......kkkkkk.................']
  };
  const BIG = new Map(), TURN = new Map(), LW = 38, LH = 28, OUT = 44;
  function long(pose, bend) {   /* the lying picture with his outfit, belt, hat and goggles */
    const id = B.kinanId() + pose + bend + (cur().opt.goggles ? 'g' : ''); let c = BIG.get(id); if (c) return c;
    const im = B.kinanBake(LONG[pose]), s = document.createElement('canvas'); s.width = LW; s.height = LH; const g = s.getContext('2d', { willReadFrequently: true });
    for (let x = 0; x < im.width; x++) { const f = Math.max(0, (13 - x) / 13), dy = Math.round(bend * Math.pow(f, 1.25) * 3.4); g.drawImage(im, x, 0, 1, im.height, x + 4, 10 + dy, 1, im.height); }
    g.fillStyle = B.belt()[0]; g.fillRect(4 + 9, 14 + Math.round(bend * 0.6), 1, 4); g.fillStyle = B.belt()[1]; g.fillRect(4 + 9, 18, 1, 1);
    if (cur().opt.goggles) { g.fillStyle = '#1f4f8a'; g.fillRect(4 + 13, 13, 11, 1); g.fillRect(4 + 14, 14, 4, 2); g.fillRect(4 + 19, 14, 4, 2); g.fillStyle = '#9ff0ff'; g.fillRect(4 + 15, 14, 2, 2); g.fillRect(4 + 20, 14, 2, 2); }
    B.kinanHat(g, 4 + 10, 10); const o = B.outlined(s), e = document.createElement('canvas'); e.width = o.width; e.height = o.height; const q = e.getContext('2d', { willReadFrequently: true }); q.drawImage(o, 0, 0);
    let w = e.width, h = e.height, a = new Uint32Array(q.getImageData(0, 0, w, h).data.buffer); for (let i = 0; i < a.length; i++) if ((a[i] >>> 24) < 128) a[i] = 0; for (let k = 0; k < 3; k++) { const b = new Uint32Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = a[y * w + x], A = y ? a[(y - 1) * w + x] : p, D = y < h - 1 ? a[(y + 1) * w + x] : p, C = x ? a[y * w + x - 1] : p, R = x < w - 1 ? a[y * w + x + 1] : p, o2 = y * 2 * w * 2 + x * 2; const e2 = C !== R && A !== D; b[o2] = e2 && C === A ? C : p; b[o2 + 1] = e2 && A === R ? R : p; b[o2 + w * 2] = e2 && C === D ? C : p; b[o2 + w * 2 + 1] = e2 && D === R ? R : p; } a = b; w *= 2; h *= 2; }
    if (BIG.size > 40) BIG.clear(); BIG.set(id, c = { a: a, w: w, h: h, id: id }); return c;
  }
  function turned(pose, bend, step) {   /* step: tenths of the way, 10 degrees each, 0 = to the right, 9 = straight down, -9 = straight up */
    const L0 = long(pose, bend), id = L0.id + '|' + step; let c = TURN.get(id); if (c) return c; c = document.createElement('canvas'); c.width = c.height = OUT; const g = c.getContext('2d'), im = g.createImageData(OUT, OUT), d = new Uint32Array(im.data.buffer), an = step * Math.PI / 18, cs = Math.cos(an), sn = Math.sin(an), ox = 20 * 8, oy = 17 * 8;   /* he turns round his middle */
    for (let y = 0; y < OUT; y++) for (let x = 0; x < OUT; x++) { const u = (x - OUT / 2 + 0.5) * 8, v = (y - OUT / 2 + 0.5) * 8, sx = Math.floor(u * cs + v * sn + ox), sy = Math.floor(-u * sn + v * cs + oy); if (sx >= 0 && sy >= 0 && sx < L0.w && sy < L0.h) d[y * OUT + x] = L0.a[sy * L0.w + sx]; }
    g.putImageData(im, 0, 0); if (TURN.size > 260) TURN.clear(); TURN.set(id, c); return c;
  }
  function bodyDraw() {
    const S = cur(); if (!S) return false; const q = S.q, P = B.P; if (P.dead || P.slam || q.ride || q.lean < 0.42 || P.onGround && !q.in || !(q.in || q.leap || q.tip)) return false;
    const g = B.ctx, x = Math.round(P.x + P.w / 2 - B.camX), y = Math.round(P.y + P.h / 2 - 1 + (q.in && q.d < 13 && q.dash <= 0 ? 1 : 0)), f = Math.sin(q.anim * 2.4), bend = q.dash > 0 ? [-1, -0.5, 0.5, 1][Math.floor(q.dash / 2) % 4] : Math.round(f * 2) / 2 * (q.hy > 0 && !q.hx ? 0.5 : 1), pose = q.stroke > 7 || (!(q.dash > 0) && q.hy <= 0 && q.hx && mod(q.anim, 2.6) > 1.9) ? 'pull' : 'glide';
    const im = turned(pose, Math.round(bend * 2) / 2, clamp(Math.round(q.rel * 18 / Math.PI), -9, 9)); if (P.inv > 0 && !P.restNew && Math.floor(B.frame / (P.rest > 0 ? 14 : 4)) % 2) g.globalAlpha = P.rest > 0 ? 0.65 : 0.4;
    if (P.face < 0) { g.save(); g.translate(x, 0); g.scale(-1, 1); g.drawImage(im, -OUT / 2, y - OUT / 2); g.restore(); } else g.drawImage(im, x - OUT / 2, y - OUT / 2);
    if (q.dash > 6 && !B.lite) { g.globalAlpha = 0.5; g.fillStyle = '#eafffb'; for (let i = 0; i < 3; i++) { const l = 10 + i * 6; g.fillRect(Math.round(x - q.dx * (12 + l) + q.dy * (i - 1) * 5), Math.round(y - q.dy * (12 + l) - q.dx * (i - 1) * 5), Math.abs(q.dx) > 0.5 ? 6 : 1, Math.abs(q.dx) > 0.5 ? 1 : 6); } }
    g.globalAlpha = 1; q.shown = { pose: pose, rel: q.rel }; return true;
  }

  /* ---- PEOPLE (sea/folk.js, and the family by their sprite) --------------------------------------------------------------------- */
  const FACES = new Map(), KIN = { mom: ['mStand', 'MOM'], dad: ['dStand', 'DAD'], annie: ['annieStand', 'ANNIE'], shad: ['sStand', 'SHAD'], chenoa: ['cStand', 'CHENOA'], glitchy: ['glitchyStand', 'GLITCHY'] };
  function face(who, how) {   /* how: '' | 'b' eyes shut | 'm' mouth open | 'w' without the arm that waves */
    const id = who + how; let c = FACES.get(id); if (c) return c; const F = (self.KV_SEA.folk || {})[who]; if (!F) return null;
    let rows = F.rows; if (how) { const eye = rows.findIndex((r) => (r.match(/w[kq]?k/g) || []).length > 1 && /wk/.test(r)); rows = rows.map((r, i) => { if (how === 'b' && i === eye) return r.replace(/wk/g, 'SS'); if (how === 'm' && i > 3 && i > eye && i < eye + 6 && /s.*www|www.*s/.test(r)) return r.replace('www', 'mmm'); return r; }); }
    c = canvas(16, rows.length, (P) => rows.forEach((r, y) => { for (let x = 0; x < 16; x++) if (r[x] !== '.' && r[x]) P.R(F.pal[r[x]] || '#ff00ff', x, y, 1, 1); })); c = B.outlined(c); FACES.set(id, c); return c;
  }
  /* who stands at (x, feet y): f 1 looks right, -1 left (left out: to Kinan), wave: lifts an arm, hop: 0..1 */
  function person(who, x, y, o) {
    o = o || {}; const S = cur(), F = (self.KV_SEA.folk || {})[who], kin = KIN[who], g = B.ctx, t = S.t + (hash(x, 9) % 90), X = Math.round(x - B.camX); if (X < -30 || X > B.W + 30) return;
    const name = o.name || (F ? F.name : kin && kin[1]), says = o.talk != null ? o.talk : !!name && B.talking === name, f = o.f || (B.P.x + 5 < x ? -1 : 1), up = Math.round((o.hop ? Math.abs(Math.sin(o.hop * Math.PI)) * 7 : 0) + (says && Math.floor(t / 9) % 4 === 0 ? 1 : 0));
    const im = F ? face(who, says && Math.floor(t / 6) % 2 ? 'm' : t % 190 < 7 ? 'b' : '') : kin && B.outlined(B.sprite(kin[0])); if (!im) return; const w = im.width, h = im.height, breathe = t % 80 < 40 ? 0 : 1, Y = Math.round(y) - h + 1 - up;
    g.save(); g.translate(X, Y); if (f < 0) g.scale(-1, 1); const cut = Math.round(h * 0.62); g.drawImage(im, 0, 0, w, cut, -w / 2 | 0, breathe, w, cut); g.drawImage(im, 0, cut, w, h - cut, -w / 2 | 0, cut, w, h - cut);
    if (o.wave && F) { const a = Math.sin(t / 5) > 0 ? 1 : 0, s = F.pal; g.fillStyle = '#1b1220'; g.fillRect(6, cut - 10, 5 + a, 9); g.fillStyle = s.s; g.fillRect(7 + a, cut - 9, 3, 4); g.fillRect(7, cut - 5, 3, 3); }
    g.restore();
  }

  /* ---- THE KIT: what a toy gets as its second word (docs/BAHAMAS-KIT.md has the list) -------------------------------------------- */
  let kitS = null;
  const K = {
    T: T, TAU: TAU, FEEL: FEEL, snd: SND, clamp: clamp, mod: mod, ease: ease, hash: hash, rnd: rnd, mix: mix, lit: lit, fade: fade, pic: pic, crab: (x, y, walk, c, s) => crabPic(pen(), Math.round(x - B.camX), Math.round(y), K.t, walk, c || '#e8583c', s), fishPic: fishPic, flip: flip, bubble: bubble, person: person,
    get S() { return kitS || cur() || noSea(); }, get q() { return K.S.q; }, get P() { return B.P; }, get L() { return B.L; }, get ctx() { return B.ctx; }, get t() { return K.S.t; }, get frame() { return B.frame; }, get camX() { return Math.round(B.camX); }, get camY() { return Math.round(B.camY); }, get W() { return B.W; }, get H() { return B.H; }, get lite() { return B.lite; }, get paper() { return !!(B.L && B.L.th && B.L.th.lk); }, get input() { return B.input; }, get SFX() { return B.SFX; }, get tough() { return B.tough(); }, get touch() { return B.touchFirst(); }, get pen() { return pen(); },
    cx: () => B.P.x + B.P.w / 2, cy: () => B.P.y + B.P.h / 2, X: (x) => Math.round(x - B.camX),
    seen: (x, w) => { const X = x - B.camX; return X + (w || 0) > -40 && X < B.W + 40; },
    wet: (x, y) => at(x, y), under: () => !!(K.S.q.in && K.S.q.d > 11), swim: () => !!K.S.q.in, surf: (x) => { const b = bodyAtX(K.S, x); return b ? b.y0 : null; },
    near: (o, dx, dy) => Math.abs(K.cx() - o.x) < dx && Math.abs(K.cy() - o.y) < (dy || dx),
    touch2: (o, w, h) => !B.P.dead && B.overlap(B.P, { x: o.x - w / 2, y: o.y - h / 2, w: w, h: h }),
    /* a kick on land, a dolphin kick or a party popper hits o (its middle, w x h): true once for every kick */
    kicked(o, w, h) {
      const P = B.P, q = K.S.q, box = { x: o.x - w / 2, y: o.y - h / 2, w: w, h: h }; if (P.dead) return false;
      if (q.dash > 0 && o.kN !== q.dashN && B.overlap({ x: P.x - 4 + q.dx * 6, y: P.y - 2 + q.dy * 6, w: P.w + 8, h: P.h + 4 }, box)) { o.kN = q.dashN; return true; }
      if (P.kickT > 0 && !o.kLock && B.overlap(B.kickBox(), box)) { o.kLock = true; return true; } if (!(P.kickT > 0)) o.kLock = false;
      const k = B.blasts.findIndex((s) => B.overlap(s, box)); if (k >= 0) { B.blasts.splice(k, 1); return true; } return false;
    },
    /* something he can stand on: K.pad(w, { x, y, look, f(m) }); f moves it (m.x, m.y), it carries him. look 'none': the toy draws it itself */
    pad(w, o) { const m = Object.assign({ kind: 'pad', sea: true, ride: 'own', look: 'planks', x: 0, y: 0, x0: o.x || 0, y0: o.y || 0, w: w, h: 6, dx: 0, dy: 0, dip: 0, vd: 0 }, o); const f = o.f; m.f = (p) => { if (f) f(p); p.off = !!p.gone; }; K.S.decks.push(m); K.S.tw.movers.push(m); K.S.tw.on = true; return m; },
    deck: (x, y, w, look, float) => deck(K.S, x, y, w, look || 'planks', float), on: (m) => B.P.rideM === m && B.P.onGround,
    push(vx, vy) { const s = K.S; s.push[0] += vx; s.push[1] += vy || 0; }, stream: (x, y) => stream(K.S, x, y),
    current(c0, r0, c1, r1, dx, dy) { const s = { x0: c0 * T, y0: r0 * T, x1: (c1 + 1) * T, y1: (r1 + 1) * T, dx: dx, dy: dy || 0, on: true, fish: true }; K.S.streams.push(s); return s; },
    air: () => air(), bigBubble(x, y) { K.S.air.push({ x: x, y: y, x0: x, t: 0, r: 2 }); }, drawBubble: (x, y, r) => bigBubble(pen(), x, y, r, K.S.t), splash(x, v, big) { const b = bodyAtX(K.S, x); if (b) splash(b, x, b.y0, v || 4, big); }, dent(x, f, r) { const b = bodyAtX(K.S, x); if (b) dent(b, x, f, r); },
    tile: (c, r) => (kitS ? kitS.get(c, r) : B.tileAt(c, r)), solid: (c, r) => { const t = K.tile(c, r); return t >= 1 && t <= 6; }, set: (c, r, t) => (kitS ? kitS.set(c, r, t) : B.setTile(c, r, t)), wall(c, r0, r1, on) { for (let r = r0; r <= r1; r++) K.set(c, r, on ? 5 : 0); },
    hurt: (from) => B.hurt(from), sting(more) { if (!more || B.tough().more) slip(K.S); },   /* what went wrong: see slip. more: only on Hard (the tide of 12-8: it has brought him back already) */
    candles(n, x, y) { B.addCandle(n); B.SFX.candle(); B.pop(x == null ? B.P.x : x, (y == null ? B.P.y : y) - 12, '+' + n, 40, null, true); }, prize: (kind, x, y) => B.prize(kind, x, y),
    say: (who, text, secs2, last) => B.say(who, text, secs2, last), now: (who, text, secs2) => B.now(who, text, secs2), signs: () => B.signs(), toast: (h, ms) => B.toast(h, ms), pop: (x, y, s, n, c) => B.pop(x, y, s, n || 50, c || '#eafffb'), sparks: (x, y, n, c) => B.sparks(x, y, n || 8, c), part: (x, y, o) => B.part(x, y, o), tone: (f, d, o) => B.AudioSys.tone(f, d, o), noise: (d, o) => B.AudioSys.noise(d, o), haptic: (n) => B.haptic(n),
    school(x, y, kind, n, run) { const s = school(x, y, kind, n, run || 40); K.S.schools.push(s); return s; }, bodies: () => K.S.bodies, once(key) { const s = K.S.said; if (s[key]) return false; s[key] = true; return true; }, key: (phone, board) => (B.touchFirst() ? phone : board)
  };

  function state() {
    const S = cur(); if (!S) return null; const q = S.q; return { t: S.t, in: !!q.in, under: !!(q.in && q.d > 9), d: q.in ? +q.d.toFixed(1) : null, surf: q.surf, breath: +q.breath.toFixed(3), air: Math.ceil(q.breath * 7), dash: q.dash, cd: q.cd, lean: +q.lean.toFixed(2), rel: +q.rel.toFixed(2), ride: !!q.ride, dives: q.dives, kicks: q.dashN, leaps: S.leaps || 0, balls: S.balls || 0, breaths: q.breaths, rides: q.rides, leap: q.leap, tip: q.tip, bubbles: S.bubs.length, big: S.air.length, tide: S.tide ? { f: S.tide.f, y: S.tide.y, dir: S.tide.dir } : null, bodies: S.bodies.map((b) => [b.x0, b.y0, b.x1, b.y1]), pockets: S.pockets.map((p) => [p.x0, p.y0, p.x1, p.y1]), toys: S.toys.reduce((o, t) => { o[t.name] = t.K.state ? t.K.state(t.o, K) : true; return o; }, {}) };
  }

  root.KV_SEA = {
    FEEL: FEEL, toy(name, k) { TOYS[name] = k; }, scene(n, s) { SCENES[n] = s; }, toys: TOYS, scenes: SCENES, brush: brush, canvas: canvas, part: part, thingAhead: thingAhead,
    join(b) { B = b; }, open: open, add: add, shut: shut, pre: pre, move: move, tick: tick, back: back, mid: mid, front: front, over: over, body: bodyDraw, cam: cam, camSnap: camSnap, deep: () => { const S = cur(); return !!S && (S.q.in && S.q.d > 16 || !!S.q.ride); }, glow: glow, slam: slam, again: again, below: below, hidden: hidden, at: at, wetTile: (tx, ty) => { const S = cur(); return !!S && wetTile(S, tx, ty); }, damp: (tx, ty) => { const S = cur(); return S ? dampOf(S, tx, ty) : null; }, backdrop: backdrop, tile: tile, state: state, kit: K
  };
})(typeof self !== 'undefined' ? self : this);
