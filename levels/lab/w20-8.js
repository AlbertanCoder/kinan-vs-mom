/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 8: ONE IS AWAKE
   The roof breathes. In for eight beats, out for eight, and all of it tips: when it breathes out, whatever isn't tied down slides on, and when it breathes in, it slides back.
   Walking is quiet. Landing isn't, unless it's on something soft: then there's a small warm light, and nobody stirs. Landing hard on tin or glass: the breath stops for
   four beats, everything lies still, and then it lets it all out at once, and the roof tips further than before.
     A  the big IT                         crates, thermos flasks, one small boot. And Same can't whisper
     B  tin                                a blanket, a dormer, and a sleeping bag that comes when the breath goes
     C  scarves over glass                 one goes up while the next one goes down
     D  the long hill                      on the sleeping bag, and over the strings of cans
     E  it lifts him                       (the yellow ring goes over) as high as a breath can
     F  the bell                           the bag only rocks. It'd take a very big breath
     G  IT TURNS OVER                      and he's on it, on a sleeping bag
     H  it counts                          and lifts him up
     I  up there                           one small light
   The golden candle: in the one small boot.
   Nobody can fall here: in the cracks it's soft.
   ============================================================================ */
(function () {
  const F = window.KV_DARK, T = 16, CUES = 304, W = 366, UP = 22, R = F.R, O = F.O, clamp = F.clamp, hash = F.hash, ROWS = 15 + 26, TOP = -UP * T, HT = (UP + ROWS) * T;
  const IN = 216, HOLD = 108, TURN = 168;   /* TURN: the first column that turns over */
  /* THE GROUND. [first column, one past the last, what it's made of, [column, row, how far it goes up when the breath is in (px)], ...]. `crack`: soft, and it throws him out again */
  const SEG = [
    [14, 38, 'snow', [14, 10, 0], [38, 9.6, 44]],
    [38, 41, 'crack', [38, 13.2, 0], [41, 13.2, 0]],
    [41, 71, 'tin', [41, 9.6, -26], [71, 8.9, 52]],
    [71, 74, 'crack', [71, 12.9, 0], [74, 12.9, 0]],
    [74, 100, 'glass', [74, 8.4, 10], [87, 6.5, 4], [100, 4.4, -10]],
    [100, 103, 'crack', [100, 8.6, 0], [103, 8.6, 0]],
    [103, 141, 'tin', [103, 4.2, -46], [141, 5.5, 46]],
    [141, 144, 'crack', [141, 10.8, 40], [144, 10.8, 40]],
    [144, 168, 'vest', [144, 6.6, 44], [152, 5.4, 44], [160, 4, 36], [168, 3.2, 30]],
    [168, 226, 'tin', [168, -1.1, -14], [172, -1.0, -8], [179, 1, 0], [186, -1.2, 10], [190, -1.5, 12], [204, 0.4, 12], [226, 3.6, 8]],
    [226, 249, 'vest', [226, 3.6, 8], [236, 4.4, 8], [249, 3.4, 8]],
    [249, 278, 'wool', [249, -8.4, 8], [255, -10.8, 9], [263, -11.8, 10], [271, -10.9, 9], [278, -7.6, 8]]
  ];
  const N = W * T, t0 = new Float32Array(N), am = new Float32Array(N), sg = new Int8Array(N).fill(-1);
  SEG.forEach((s, i) => { const k = s.slice(3); for (let x = s[0] * T; x < s[1] * T; x++) { const c = x / T; let j = 0; while (j < k.length - 2 && c > k[j + 1][0]) j++; const a = k[j], b = k[j + 1], u = clamp((c - a[0]) / (b[0] - a[0]), 0, 1), e = u * u * (3 - 2 * u) * 0.5 + u * 0.5; t0[x] = (a[1] + (b[1] - a[1]) * e) * T; am[x] = a[2] + (b[2] - a[2]) * e; sg[x] = i; } });
  /* soft places on the hard ground: [first column, one past the last, colour] */
  const SOFT = [[41, 45, 0], [103, 109, 9], [134, 141, 9], [168, 172, 9]];
  /* dormers: [first column, one past the last, how high (px)] */
  const BOX = [[50, 53, 40], [67, 71, 70]];
  /* scarves over the glass: [column, how it goes with the breath] */
  const SCARF = [[75.6, 1], [80.6, -1], [85.6, 1], [90.6, -1], [95.6, 1]];
  const GL = 273 * T - 13, GR = 273 * T + 19;   /* the two feet of the gate */
  const CANS = [115, 122, 129], CANS2 = [200, 211, 222];
  const C = [], put = (...a) => { for (const q of a) C.push(q); };
  put([9, 9], [11, 9]); for (const c of [47, 48]) put([c, 8]); put([51, 5]); put([57, 7], [60, 7], [63, 6]); put([68, 2], [70, 2]);
  SCARF.forEach((q) => put([Math.round(q[0] + 1), Math.round(t0[Math.round((q[0] + 1) * T)] / T) - 5])); CANS.concat(CANS2).forEach((c) => { for (const d of [-1, 0, 1]) put([c + d, Math.round(t0[c * T] / T) - (d ? 4 : 5)]); });
  put([139, 5], [150, 4], [154, 3], [158, 2], [165, -1], [170, -3], [177, -1], [181, -1], [193, -4], [206, -3], [246, 1], [246, -2], [256, -13], [259, -14], [267, -14], [270, -13]);

  const talk = F.AT(CUES, [
    ['KINAN', 'It\'s a very big IT.', 1.5],
    ['KINAN', 'Shhh. Same. Don\'t s...', 1.3],
    ['SAME', 'SAME.', 1],
    ['KINAN', 'Walking\'s quiet. LANDING isn\'t.', 1.8],
    ['KINAN', '"Not on the FLOOR, sweetheart. On the soft."', 2.2],
    ['KINAN', '...Oh.', 1.6],
    ['KINAN', 'It only rocks. It\'d take a really BIG breath.', 2.1],
    ['KINAN', 'Sorry about this.', 1],
    ['KINAN', 'I\'ll hold that for you.', 1.5],
    ['KINAN', 'There you are.', 2.4]
  ]);

  /* ---- HOW IT LIES THERE. b: -1 all out, 1 all in ---- */
  const B = () => F.B, St = () => F.cur().s;
  const wave = (S, x) => { const w = S.wv; if (!w || w.h <= 0.5) return 0; const u = (x - w.x) / w.w; return u < -3 || u > 3 ? 0 : w.h * Math.exp(-u * u); };
  const topAt = (S, x) => { const i = clamp(Math.round(x), 14 * T, 278 * T - 1); return t0[i] - S.b * am[i] - wave(S, i); };
  const segAt = (x) => sg[clamp(Math.floor(x), 0, N - 1)];
  const slope = (S, x) => (topAt(S, x + 8) - topAt(S, x - 8)) / 16;
  const loudAt = (S, x) => { const c = x / T, i = segAt(x); if (i < 0) return 0; const m = SEG[i][2]; if (m !== 'tin' && m !== 'glass' || S.turned && c >= TURN) return 0; return SOFT.some((q) => c >= q[0] - 0.4 && c < q[1] + 0.4) ? 0 : m === 'tin' ? 1 : 2; };

  /* ---- NOISE ---- */
  function hush(M, x, y, big) { const S = M.s, P = B().P; if (S.hush > 0) return; if (!big) S.wakes++; S.hush = S.hushN = big ? 150 : Math.round(HOLD * (B().easy ? 0.7 : 1)); S.big = big; S.hx = P.x; S.hy = P.y; M.loud = 0; S.kn = 0; for (const o of S.bags) o.v = 0; B().haptic(20); if (!big) B().shake(2); }
  function loud(M, x, y, kind, n) {
    const S = M.s, A = B().AudioSys; S.clang = { x: x, y: y, t: 0, n: n };
    if (kind === 2) { F.tone(1319, 0.9, 'sine', 0.05 + 0.05 * n); F.tone(1976, 0.6, 'sine', 0.03 * n); A.noise(0.1, { filter: 'highpass', freq: 5000, vol: 0.05 * n }); } else { F.tone(233, 0.5, 'square', 0.03 + 0.04 * n, 196); F.tone(587, 0.35, 'triangle', 0.05 * n, 560); A.noise(0.14, { filter: 'bandpass', freq: 1700, vol: 0.14 * n }); }
    if (n > 0.3) F.say(x, y - 32, kind === 2 ? 'DINGGG!' : 'CLANG!', kind === 2 ? '#a8f0ff' : '#dfe8ff', 40, 10 + Math.round(n * 6)); F.noise(M, n);
  }
  function pff(M, x, y, n) { const S = M.s; S.pffs++; F.ring(M, x, y, { max: (4 + 2.4 * n) * T, v: 2.6, c: '255,206,140', who: 'soft' }); F.chime([60, 62, 64, 67, 69, 72, 74, 76][S.pffs % 8], 0.55); B().AudioSys.noise(0.12, { filter: 'lowpass', freq: 500, vol: 0.09 }); B().dust(x, y, 5, 'rgba(255,255,255,.8)'); if (n > 0.5) F.say(x, y - 30, 'pff.', '#ffdca8', 34, 9); }

  /* ---- WHAT SLIDES ---- */
  const bagOf = (M, c0, lo, hi, v) => { const o = { x: c0 * T, w: 46, lo: lo * T, hi: hi * T, v: 0, sq: 0, col: v, y: 0 }; o.m = F.pad(M, o.x, 0, o.w, (m) => { m.x = o.x; m.y = o.y; }, { bag: o }); M.s.bags.push(o); return o; };
  function slide(S, o, g, f) { const s = slope(S, o.x + o.w / 2); if (Math.abs(s) > 0.035 || Math.abs(o.v) > 0.3) o.v += s * g; o.v *= f; if (Math.abs(o.v) < 0.03 && Math.abs(s) < 0.035) o.v = 0; o.x += o.v; if (o.x < o.lo) { o.x = o.lo; if (o.v < -0.6) bump(o); o.v = 0; } if (o.x + o.w > o.hi) { o.x = o.hi - o.w; if (o.v > 0.6) bump(o); o.v = 0; } o.y = topAt(S, o.x + o.w / 2) - (o.h || 13); }
  const bump = (o) => { o.sq = 8; if (F.seen(o.x, o.w)) { F.tone(120, 0.1, 'sine', 0.05, 80); if (o.toy) F.tone(o.toy === 'flask' ? 900 : 300, 0.05, 'triangle', 0.02); } };

  F.level('20-8', {
    init(M) {
      const S = M.s = { t: 0, br: 0.5, ph: 'in', b: 0, hush: 0, wakes: 0, pffs: 0, bags: [], toys: [], air: 0, pv: 0, turn: 0, roll: 0, st: 0, hist: [], prints: [] };
      S.g1 = bagOf(M, 60, 53.3, 66.8, 0); S.g2 = bagOf(M, 105, 103.6, 138, 1); S.g3 = bagOf(M, 177, 172.4, 187, 2);
      /* crates, flasks, and one small boot */
      S.toys.push({ toy: 'crate', x: 22 * T, w: 20, lo: 15 * T, hi: 37.6 * T, v: 0, h: 0 }, { toy: 'flask', x: 27 * T, w: 14, lo: 15 * T, hi: 37.6 * T, v: 0, h: 0, r: 0 }, { toy: 'flask', x: 18 * T, w: 14, lo: 15 * T, hi: 37.6 * T, v: 0, h: 0, r: 0 }, S.boot = { toy: 'boot', x: 30 * T, w: 14, lo: 14.4 * T, hi: 37.8 * T, v: 0, h: 0 }, { toy: 'flask', x: 112 * T, w: 14, lo: 104 * T, hi: 140 * T, v: 0, h: 0, r: 0 }, { toy: 'crate', x: 80 * T, w: 20, lo: 74.4 * T, hi: 99 * T, v: 0, h: 0 });
      S.scarf = SCARF.map((q, i) => { const x = q[0] * T, o = { x: x, w: 50, s: q[1], sag: 0, i: i, y: 0 }; o.m = F.pad(M, x, 0, o.w, (m) => { m.y = o.y; }, { scarf: o }); return o; });
      S.hand = { x: 246 * T, y: -400, a: 0, m: null }; S.hand.m = F.pad(M, 0, 0, 58, (m) => { m.x = S.hand.x - 29; m.y = S.hand.y; m.off = !S.hand.flat; }, { hand: 1 });
      S.box = BOX.map((q) => { const o = { x0: q[0] * T, x1: q[1] * T, h: q[2], y: 0 }; o.m = F.pad(M, o.x0, 0, o.x1 - o.x0, (m) => { m.y = o.y; }, { box: o }); return o; });
      SEG.forEach((s, i) => { const x0 = s[0] * T, x1 = s[1] * T; F.pad(M, x0, 0, x1 - x0, (m) => { m.y = topAt(S, clamp(B().P.x + 5, x0, x1 - 1)); }, { seg: i }); });
      M.meter = false;
    },
    start(M) { const g = B().gold(); if (g) g.y = 9999; for (const c of B().candles) c.y0 = c.y; for (const o of M.finds) o.fy = o.y; place(M); },
    pre(M) {
      const S = M.s, b = B(), P = b.P, X = (P.x + 5) / T, Q = M.same; S.t++; if (S.t % 20 === 1) F.music(0);
      breath(M);
      /* everything lies still: him, too */
      if (S.hush > 0) {
        S.hush--; P.x = S.hx; P.y = S.hy; P.vx = P.vy = 0; b.input.jumpBuf = 0; P.s2crawl = true; if (S.hush % 27 === 20 && S.hush > 14) { F.tone(55, 0.12, 'sine', 0.16, 42); F.tone(52, 0.12, 'sine', 0.1, 40); S.beat = 10; } if (S.beat > 0) S.beat--;
        if (S.big && S.hush === 40) F.say(S.g3.x + 24, topAt(S, S.g3.x) - 70, 'Mmmh.', '#ffc890', 60, 14);
        if (S.hush === 0) { P.s2crawl = false; S.ph = 'sigh'; S.pt = 0; S.b0 = S.br; if (S.big) { S.turn = 1; S.tt = 0; } if (S.rule) { S.rule = 0; F.soon(3); } if (!S.big && (S.wakes === 2 || S.wakes === 6)) { F.soon(3); F.soon(4); } }
      }
      place(M);
      /* how he came down, and on what */
      const ride = P.rideM && P.onGround ? P.rideM : null;
      if (!P.onGround) { S.air++; S.pv = Math.max(P.vy, P.vy < 0 ? 0 : S.pv); } else if (S.air) {
        const v = Math.min(9, S.pv + 0.6), n = clamp((v - 4.8) / 3.2, 0, 1.3), x = P.x + 5, y = P.y + P.h; if (S.air > 9 && ride && !S.hush) land(M, ride, x, y, n, v); S.air = 0; S.pv = 0;
      }
      walls(M, S, P); if (S.st < 8 && P.x > 267 * T) P.x = 267 * T; if (P.x > 276 * T) { P.x = 276 * T; if (P.vx > 0) P.vx = 0; } if (b.L.goal) b.L.goal.ty = topAt(S, 273 * T + 8) / T - 1;
      if (ride && ride.seg != null && !M.lift) { const s = SEG[ride.seg][2]; if (s !== 'crack' && P.x + 5 > SEG[ride.seg][0] * T + 14 && P.x + 5 < SEG[ride.seg][1] * T - 14) M.safe = { x: P.x, y: P.y, roof: 1 }; }
      /* the place that the owl brings him back to goes up and down with the roof (never over a crack) */
      if (M.safe && M.safe.roof) { M.safe.y = topAt(S, M.safe.x + 5) - P.h; if (M.lift && M.lift.fall && M.lift.x1 === M.safe.x) M.lift.y1 = M.safe.y; }
      /* the sleeping bag scoops him up; and in the air it takes him along */
      for (const o of S.bags) { const m = o.m; if (ride && ride.seg != null && P.x + 5 > o.x + 2 && P.x + 5 < o.x + o.w - 2 && P.y + P.h > o.y + 2 && P.y + P.h < o.y + 26) { P.y = o.y - P.h; P.vy = 0; o.sq = 6; } if (ride === m) S.last = o; }
      { const H = S.hand; if (H.flat && ride && ride.seg != null && Math.abs(P.x + 5 - H.x) < 27 && P.y + P.h > H.y + 2 && P.y + P.h < H.y + 22) { P.y = H.y - P.h; P.vy = 0; } }
      if (ride && !ride.bag) S.last = null; if (S.last && !P.onGround && Math.abs(P.x + 5 - S.last.x - 23) < 80) { P.x += S.last.v; const d = S.last.x + 23 - P.x - 5; if (!b.input.left && !b.input.right || S.turn === 1) P.x += clamp(d * 0.06, -0.9, 0.9); }
      cans(M, S, P); story(M, S, P, X); if (S.turn) turning(M, S, P, X); if (S.st >= 5) counting(M, S, P, X);
      if (S.clang && ++S.clang.t > 30) S.clang = null;
      /* the tag, footprints, the boot */
      M.meter = M.loud > 0.06 && !S.hush; if (S.gold && !S.gold.got && S.gt < 60) { S.gt++; const u = S.gt / 60; S.gold.x = S.gx + 26 * u; S.gold.y = topAt(S, S.gx + 26 * u) - 22 - Math.sin(u * 3.14) * 50; }
      if (Q && S.saidSame && !Q.stay) sameOn(M, S, Q);
      else if (Q && Q.met && !Q.stay) sameOn(M, S, Q);
      sameRides(M, S, P, Q); for (const w of M.words) if (S.hush && w.w === 'SAME.') { w.w = 'same.'; w.z = 9; }
      if (ride && ride.seg != null && Math.abs(P.vx) > 0.5 && !loudAt(S, P.x + 5)) { const L = S.prints[S.prints.length - 1]; if (L == null || Math.abs(L - P.x - 5) > 8) { S.prints.push(P.x + 5); if (S.prints.length > 90) S.prints.shift(); } }
    },
    slam(M, x, y) {
      const S = M.s, P = B().P, m = P.rideM; if (S.hush) return true; S.air = 0; if (m && m.seg != null && loudAt(S, x)) { S.slammed = 1; M.stamp = 1; F.tone(98, 0.5, 'sine', 0.16, 49); F.ring(M, x, y, { max: (B().easy ? 11 : 9) * T }); loud(M, x, y, loudAt(S, x), 1.3); if (Math.abs(x - 179 * T) < 5 * T && S.st === 4) bell(M); else hush(M, x, y); return true; }
      if (!m) return false; if (m.bag) m.bag.sq = 10; if (m.scarf) m.scarf.sag = 14; F.say(x, y - 30, 'Fff.', '#a8bce4', 40); F.ring(M, x, y, { max: 4.6 * T, v: 2.6, c: '255,206,140', who: 'soft' }); return true;
    },
    kick(M, d) {
      const S = M.s, P = B().P, x = P.x + 5, f = P.y + P.h; if (S.hush) return true;
      if (S.st === 4 && Math.abs(x - 179 * T) < 34) { bell(M); return true; }
      if (!S.gold && Math.abs(S.boot.x + 7 - x - d * 8) < 24 && Math.abs(topAt(S, S.boot.x) - f) < 14 && (S.gold = B().gold())) { S.gt = 0; S.gx = S.boot.x; S.boot.tip = 1; F.say(S.boot.x, f - 26, 'Plop.', '#ffe27a', 40); F.tone(660, 0.5, 'triangle', 0.09, 1320); return true; }
      return true;
    },
    cam(M) {
      const S = M.s, P = B().P, x = P.x + 5, X = x / T, i = clamp(Math.round(x), 14 * T, 278 * T - 1); if (X < 14) return null;
      const low = clamp((X - 140) / 6, 0, 1), feet = S.st >= 5 && S.st < 7 ? 184 : S.st >= 4 && S.st < 5 && !S.turn ? 152 : 168 - 46 * low; let y = t0[i]; if (sg[i] >= 0 && SEG[sg[i]][2] === 'crack') y = (t0[SEG[sg[i]][0] * T - 1] + t0[SEG[sg[i]][1] * T]) / 2; let to = y - wave(S, i) * 0.6 - feet;
      if (S.st >= 5 && S.hand.lift) to = P.y + P.h - 130; if (X > 249) to = P.y + P.h > y + 40 ? to : y - 120;
      if (!P.onGround || P.y < B().camY + 40) to = Math.min(to, P.y - 58); if (P.y + P.h > B().camY + 200) to = Math.max(to, P.y + P.h - 190); return to;
    },
    hall(M) { const S = M.s, W0 = B().W, x = B().P.x + 5; if (S.turn === 1 && S.tt > 20) return x - W0 * 0.36; if (S.st === 8 && x > 266 * T) return LX - (B().seen || [0, W0])[1] + 66; return null; },
    flip(M) { const S = M.s, P = B().P, o = S.last && P.onGround && P.rideM === S.last.m ? S.last : null; if (!o || S.hush) return 0; let a = Math.atan(slope(S, o.x + 23)) * 0.8 + (S.skid > 0 ? Math.sin(S.skid / 78 * 12.6) * 0.5 : 0); a = a * (P.face || 1) / 6.2832; a = (a % 1 + 1) % 1; return a < 0.004 ? 0 : a; },
    back(M, g, ox, dark) { if (dark) lamps(M, M.s); rope(M, g, ox, dark); ground(M, g, ox, dark); },
    front(M, g, ox, dark) { things(M, g, ox, dark); },
    mid(M, g, ox) { always(M, g, ox); },
    over(M, g, ox) { top(M, g, ox); ahead(M.s); },
    look(M) { const S = M.s, P = B().P; return { s: { b: +S.b.toFixed(2), ph: S.ph, hush: S.hush, wakes: S.wakes, st: S.st, turn: S.turn, tt: S.tt | 0, bags: S.bags.map((o) => [+(o.x / T).toFixed(1), +o.v.toFixed(1)]), on: P.rideM ? (P.rideM.bag ? 'bag' : P.rideM.scarf ? 'scarf' : P.rideM.box ? 'box' : P.rideM.hand ? 'hand' : 'g' + P.rideM.seg) : '', boot: +(S.boot.x / T).toFixed(1), bv: +S.boot.v.toFixed(2), hand: [+(S.hand.x / T).toFixed(1), Math.round(S.hand.y), S.hand.lift ? 1 : 0], ty: Math.round(topAt(S, P.x + 5)), pan: S.pan ? S.pan.t : 0 } }; }
  });

  /* ---- THE BREATH ---- */
  function breath(M) {
    const S = M.s, n = IN * (B().easy ? 1.25 : 1), A = B().AudioSys; if (S.hush > 0) return; if (S.turn === 1) { S.b += (0 - S.b) * 0.03; S.br = 0.5; return; }
    S.pt = (S.pt || 0) + 1; const e = (u) => (1 - Math.cos(clamp(u, 0, 1) * Math.PI)) / 2;
    if (S.ph === 'in') { if (S.pt === 1) S.b0 = S.br; S.br = S.b0 + (1 - S.b0) * e(S.pt / n); if (S.pt >= n) { S.ph = 'out'; S.pt = 0; } if (S.pt % 9 === 1) A.noise(0.32, { filter: 'bandpass', freq: 300 + 500 * S.pt / n, vol: 0.018 + 0.03 * Math.sin(S.pt / n * 3.14) }); }
    else if (S.ph === 'out') { if (S.pt === 1) S.b0 = S.br; S.br = S.b0 * (1 - e(S.pt / n)); if (S.pt >= n) { S.ph = 'in'; S.pt = 0; } if (S.pt % 9 === 1) A.noise(0.36, { filter: 'lowpass', freq: 620 - 380 * S.pt / n, vol: 0.03 + 0.07 * Math.sin(S.pt / n * 3.14) }); }
    else { const k = 170; S.br = S.b0 + (-0.22 - S.b0) * e(S.pt / k * 1.6); if (S.pt === 2) { F.tone(110, 1.6, 'sine', 0.07, 62); F.say(B().P.x + 90, B().P.y - 60, 'HHHHHHHH', '#bfe8e0', 90, 16); } if (S.pt % 6 === 1 && S.pt < 130) A.noise(0.36, { filter: 'lowpass', freq: 800 - 4 * S.pt, vol: 0.16 }); if (S.pt >= k) { S.ph = 'in'; S.pt = 0; } }
    S.b = S.br * 2 - 1;
  }
  /* all that lies on it goes with it */
  function place(M) {
    const S = M.s; if (!S.hush) { for (const o of S.bags) if (o === S.g2 && S.last !== o && o.x < o.lo + 4 && !S.turned) { o.x = o.lo; o.v = 0; o.y = topAt(S, o.x + 23) - 13; } else if (!o.held) slide(S, o, o === S.g2 && S.last === o ? 0.36 : 0.3, 0.985); else o.y = topAt(S, o.x + 23) - 13; for (const o of S.toys) { slide(S, o, o.toy === 'flask' ? 0.34 : o.toy === 'boot' ? 0.4 : 0.2, o.toy === 'flask' ? 0.985 : 0.972); if (o.r != null) o.r += o.v / 5; } } else for (const o of S.bags) o.y = topAt(S, o.x + 23) - 13;
    for (const o of S.bags) { if (o.sq > 0) o.sq--; } for (const o of S.box) o.y = topAt(S, (o.x0 + o.x1) / 2) - o.h;
    for (const o of S.scarf) { o.y = topAt(S, o.x + 25) - 34 - o.s * S.b * 17 + o.sag * 0.4; if (o.sag > 0) o.sag -= 0.7; }
    for (const c of B().candles) { const i = Math.round(c.x + 4); if (sg[i] >= 0 && c.y0 != null) c.y = c.y0 + topAt(S, i) - t0[i]; } for (const o of M.finds) { const i = Math.round(o.x); if (o.fy != null && sg[i] >= 0) o.y = topAt(S, i) + 2; }
  }
  function land(M, m, x, y, n, v) {
    const S = M.s, P = B().P;
    if (m.seg != null && SEG[m.seg][2] === 'crack') { P.vy = -10.6; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; P.coyote = 0; P.stretch = 8; S.dent = { x: x, t: 14 }; F.say(x, y - 30, 'Boinf.', '#ffdca8', 40, 11); F.tone(170, 0.3, 'triangle', 0.09, 520); F.ring(M, x, y, { max: 6 * T, v: 3.2, c: '255,206,140', who: 'soft' }); return; }
    if (m.seg != null) { const k = loudAt(S, x); if (k) { if (n > 0.04) loud(M, x, y, k, n); if (M.loud >= 1) hush(M, x, y); return; } }
    if (m.bag) { m.bag.sq = 9; } if (m.scarf) { m.scarf.sag = 6 + v; } if (v > 4) pff(M, x, y, n);
  }
  /* the sides of the roofs, and of the dormers: here he can't walk through */
  function walls(M, S, P) {
    const f = P.y + P.h, side = (x, d, y) => { if (f <= y + 3) return; if (d > 0) { if (P.x + P.w > x && P.x + P.w < x + 14) { P.x = x - P.w; if (P.vx > 0) P.vx = 0; } } else if (P.x < x && P.x > x - 14) { P.x = x; if (P.vx < 0) P.vx = 0; } };
    for (let i = 0; i < SEG.length - 1; i++) { const x = SEG[i][1] * T, l = topAt(S, x - 1), r = topAt(S, x); if (r < l - 6) side(x, 1, r); else if (l < r - 6) side(x, -1, l); }
    for (const o of S.box) { side(o.x0, 1, o.y); side(o.x1, -1, o.y); }
  }
  /* strings with tin cans on them: he has to jump over them */
  function cans(M, S, P) { S.can = S.can || CANS.concat(CANS2).map((c) => ({ x: c * T, t: 0 })); for (const o of S.can) { if (S.turn === 1 && !o.hit && !o.ok && S.g3.x + 23 > o.x + 20 && o.x > 190 * T) { o.ok = 1; S.clean = (S.clean || 0) + 1; F.say(P.x + 5, P.y - 22, ['HUP!', 'HUPPP!', 'HUP HUP HUP!'][S.clean - 1] || 'HUP!', '#ffe27a', 46, 12 + S.clean * 2); B().addCandle(S.clean * 2); [0, 4, 7].forEach((q, i) => F.tone(392 * Math.pow(2, (q + S.clean * 2) / 12), 0.25, 'triangle', 0.06)); for (let i = 0; i < 10; i++) B().part(o.x, topAt(S, o.x) - 34, { vx: Math.cos(i * 0.63) * 2, vy: Math.sin(i * 0.63) * 2 - 1, g: 0.05, life: 26, size: 2, color: i % 2 ? '#ffe27a' : '#ffffff' }); } if (o.t > 0) o.t--; else if (!S.hush && Math.abs(P.x + 5 - o.x) < 6) { const y = topAt(S, o.x) - 30; if (S.turn === 1 ? P.onGround || P.y + P.h > topAt(S, o.x) - 24 : P.y + P.h > y + 3 && P.y < y + 10) { o.t = 50; for (let i = 0; i < 4; i++) B().AudioSys.tone(900 + i * 170, 0.07, { type: 'square', vol: 0.03, at: i * 0.05, slide: 700 }); F.say(o.x, y - 26, 'RATTLE!', '#dfe8ff', 40); P.vy = Math.min(P.vy, S.turn === 1 ? -4.4 : -3); P.onGround = false; P.rideM = null; if (S.turn === 1) { S.skid = 78; S.rat = (S.rat || 0) + 1; o.hit = 1; S.g3.sq = 10; F.say(S.g3.x + 23, S.g3.y - 40, 'WHOAAA!', '#fffbe0', 60, 14); F.tone(700, 0.6, 'triangle', 0.07, 260); B().shake(3); B().haptic(20); } if (!S.turn) { F.noise(M, 0.6); if (M.loud >= 1) hush(M, o.x, y); } } } } }
  /* Same goes the same way, but the ground has gone on in the meantime */
  function sameOn(M, S, Q) { const q = Q.q, n = q.length, P = B().P; if (n) { const e = q[n - 1]; if (e.h == null) { const r = P.rideM; e.h = segAt(e.x) < 0 ? null : r && r.box || r && r.scarf ? topAt(S, e.x) - e.f : e.g ? 0 : topAt(S, e.x) - e.f; if (e.h == null) e.h = 1e9; } } for (let i = 0; i < Math.min(q.length, Q.run ? 60 : 3); i++) { const e = q[i]; if (e.h != null && e.h < 1e8 && segAt(e.x) >= 0) e.f = topAt(S, e.x) - e.h; } }

  /* on the sleeping bag there's room for one more, at the foot end */
  function sameRides(M, S, P, Q) { if (!Q) return; const o = S.last && P.rideM === S.last.m ? S.last : null; if (o && !Q.on && !Q.run && S.st >= 3 && !S.hush && Math.abs(Q.x - P.x - 5) < 90) { if ((S.hopt = (S.hopt || 0) + 1) > 14) { Q.on = o.m; Q.ox = 40; Q.stay = 1; Q.shx = 0; Q.sq = 8; Q.face = -1; S.rideq = o; } } else if (!o) S.hopt = 0; if (S.rideq && Q.on && (P.onGround && P.rideM !== S.rideq.m && (Math.abs(P.x - S.rideq.x) > 60 || S.st >= 6.5 && P.rideM)) && S.turn !== 1) { Q.on = null; Q.stay = 0; Q.run = 1; S.rideq = null; Q.face = 1; } }

  /* ---- THE STORY ---- */
  function story(M, S, P, X) {
    if (S.st === 0 && X > 17) { S.st = 1; F.soon(0); }
    if (S.st === 1 && X > 24 && M.said[0] && !B().line()) { S.st = 2; F.soon(1, 2); }
    if (S.st === 2 && B().line() === 'SAME.' && P.onGround && !S.hush) { S.st = 3; hush(M, P.x, P.y); S.wakes = 0; F.say(M.same.x, M.same.f - 40, 'SAME!', '#8fe8ff', 40, 18); F.tone(700, 0.25, 'square', 0.05, 500); F.ring(M, M.same.x, M.same.f, { max: 27 * T, v: 5, c: '143,232,255' }); S.rule = 1; }
    if (S.st === 2 && X > 40) S.st = 3; if (S.st === 3 && X > 169 && P.onGround) S.st = 4;
    if (S.st === 4 && !M.said[6] && P.rideM === S.g3.m && P.onGround && !S.hush) { if ((S.sit = (S.sit || 0) + 1) > 50) F.soon(6); }
    if (S.st === 4 && X > 188.6 && !S.hush) { F.say(P.x + 5, P.y - 20, 'Oops.', '#fffbe0', 50); bell(M); }   /* the string of the bell is stretched across the way: nobody gets by quietly */
    if (M.yel && M.yel.on && !S.oh && M.yel.t > 130) { S.oh = 1; S.look = 0; F.soon(5); } if (S.look > 0) S.look--;
  }
  /* DONG */
  function bell(M) {
    const S = M.s; if (S.st !== 4 || S.hush) return; const P = B().P, x = 179 * T, y = topAt(S, x) - 60; S.st = 4.5; S.ring = 1; S.rt = 0; for (const [f, v] of [[196, 0.16], [392, 0.1], [494, 0.06], [587, 0.05], [784, 0.04]]) F.tone(f, 3.2, 'sine', v); F.say(x, y - 34, 'DONNNNG', '#ffe27a', 110, 22); F.ring(M, x, y, { max: 26 * T, v: 5, c: '255,226,122' }); B().shake(5); B().freeze(6); M.cq = []; M.said[4] = M.said[6] = 1; F.soon(7);
    S.hush = 0; hush(M, x, y, true); S.g3.v = 0;
  }
  /* IT TURNS OVER */
  function turning(M, S, P, X) {
    const G = S.g3, w = S.wv || (S.wv = { x: 170 * T, h: 0, w: 132 }), b = B(), A = b.AudioSys; S.tt++;
    if (S.turn === 1) {
      const t = S.tt, up = clamp(t / 70, 0, 1); w.h = 104 * up * up * (3 - 2 * up); S.turned = 1; if (t === 1) { G.lo = 0; G.hi = 247 * T; if (P.rideM !== G.m) { S.catch = 1; } for (let i = 0; i < 5; i++) A.noise(1.6, { filter: 'lowpass', freq: 160, vol: 0.2, at: i * 1.1 }); F.tone(70, 5, 'sine', 0.12, 48); }
      if (t % 10 === 0) { b.shake(t < 300 ? 2 : 1); b.haptic(6); A.noise(0.3, { filter: 'lowpass', freq: 380, vol: 0.05 }); }
      if (S.skid > 0) { S.skid--; if (S.skid % 9 === 0) { F.tone(300 - S.skid, 0.1, 'triangle', 0.04, 180); for (let i = 0; i < 4; i++) b.part(G.x + 10 + i * 8, G.y + 12, { vx: -1 + i * 0.6, vy: -2, g: 0.1, life: 24, size: 3, color: '#ffffff' }); } }
      const go = clamp((t - 44) / 40, 0, 1), v = (b.easy ? 2.6 : 3.1) * (S.skid > 0 ? 0.45 + 0.5 * Math.sin((78 - S.skid) / 78 * 12.6) : 1) * go * clamp((232 * T - G.x) / 60, 0.12, 1); w.x = Math.max(w.x, G.x + 23 - 96); G.held = 1; G.v = v; G.x += v; G.y = topAt(S, G.x + 23) - 13; S.roll = clamp((t - 40) / 330, 0, 1);
      /* whoever isn't on it is scooped up */
      if (t < 100 && P.rideM !== G.m && Math.abs(P.x - G.x) < 260) { P.x += clamp(G.x + 20 - P.x, -4, 4); }
      for (const o of [S.g1, S.g2]) { o.lo = 0; o.hi = 300 * T; }
      if (t % 5 === 0 && !b.lite) for (let i = 0; i < 2; i++) { const x = w.x + (hash(t, i) % 260) - 90; b.part(x, topAt(S, x) - 3, { vx: 1 + (hash(i, t) % 20) / 10, vy: -1.6 - (hash(t, 9) % 14) / 10, g: 0.08, life: 40, size: 2, color: '#ffffff' }); }
      if (G.x > 231 * T) { S.turn = 2; S.tt = 0; S.roll = 1; S.st = 5; S.ct = 0; G.v = 0; G.x = Math.round(G.x); S.g1.held = S.g2.held = 1; S.g1.x = 240 * T; S.g2.x = 227.4 * T; S.g1.y = S.g2.y = 0; S.ph = 'out'; S.pt = 0; S.br = 0.99; F.say(G.x + 20, G.y - 34, 'FFFUMP.', '#ffdca8', 60, 15); A.noise(0.5, { filter: 'lowpass', freq: 300, vol: 0.2 }); b.shake(3); }
    } else { w.h *= 0.965; w.x += 1.2; }
  }
  /* IT COUNTS: with one finger, as it does every evening */
  function counting(M, S, P, X) {
    const H = S.hand, b = B(), G = [S.g2, S.g3, S.g1]; S.ct++; H.fu = clamp((H.fu || 0) + (H.flat || H.open > 0.5 ? 0.05 : -0.05), 0, 1);
    if (S.st === 5) {   /* it feels about for them */
      if (S.ct === 1) { H.x = 256 * T; H.y = topAt(S, 246 * T) - 260; H.on = 1; }
      const n = Math.floor((S.ct - 44) / 62), u = ((S.ct - 44) % 62) / 62; let tx = 246 * T, ty = topAt(S, 244 * T) - 150;
      if (S.ct > 44 && n < 3) { const o = G[n]; tx = o.x + 14; ty = o.y - 46 + (u < 0.45 ? 0 : u < 0.62 ? 46 * Math.sin((u - 0.45) / 0.17 * 1.57) : 46 * Math.cos((u - 0.62) / 0.38 * 1.57)); if ((S.ct - 44) % 62 === 38) { o.sq = 10; o.nod = 40; F.say(o.x + 23, o.y - 62, ['...seventeen...', '...eighteen...', '...nineteen...'][n], '#ffd0a0', 58, 13); F.tone([147, 165, 175][n], 0.7, 'sine', 0.09, [140, 156, 165][n]); pff2(M, o.x + 23, o.y); } }
      /* and one more */
      if (S.ct > 44 && n >= 3) { S.st = 6; S.ct = 0; }
      go(H, tx, ty, 0.13);
    } else if (S.st === 6 && X < 214) { S.ct = 0; go(H, 240 * T, topAt(S, 240 * T) - 120, 0.05); }
    else if (S.st === 6) {
      const over = S.ct < 126; go(H, P.x + 5, P.y - (over ? 46 : 8), over ? 0.05 : 0.09); if (S.ct === 40 || S.ct === 100) F.tone(110, 0.3, 'sine', 0.05); if (!over && H.y > P.y - 14 || S.ct > 240) { S.st = 6.5; S.ct = 0; P.squash = 10; P.squashImpact = 1; F.tone(196, 0.9, 'sine', 0.1, 185); F.tone(294, 0.9, 'sine', 0.05); F.say(P.x + 5, P.y - 34, '...', '#ffd0a0', 90, 16); pff2(M, P.x + 5, P.y + P.h); b.haptic(10); if (M.same) M.same.heart = 60; }
    } else if (S.st === 6.5) { if (S.ct < 40) { H.y -= 0.5; H.x += 0.2; } else { go(H, 246 * T, topAt(S, 246 * T) - 7, 0.06); if (Math.abs(H.x - 246 * T) < 4) H.open = Math.min(1, (H.open || 0) + 0.03); if (H.open >= 1) { S.st = 7; S.ct = 0; H.flat = 1; } } }
    else if (S.st === 7) { const on = P.rideM === H.m && P.onGround; if (!H.lift) { H.x = 246 * T; H.y = topAt(S, 246 * T) - 7; if (on) P.x = clamp(P.x, H.x - 30, H.x + 18); else if (H.flat && X > 247.4 && P.onGround && P.rideM && P.rideM.seg === 10) { P.vx = 0; P.x -= 1.6; } if (on && (H.wait = (H.wait || 0) + 1) > 12) { H.lift = 1; H.y0 = H.y; H.t = 0; F.tone(98, 3.4, 'sine', 0.08, 196); } } else { H.t++; if (H.t < 232 && P.y + P.h < H.y + 6) { P.x = clamp(P.x, H.x - 32, H.x + 20); } if (!on && P.onGround && P.rideM && P.rideM.seg === 10 && H.t > 40) { H.lift = 0; H.wait = 0; } const u = clamp(H.t / 230, 0, 1), e = u * u * (3 - 2 * u); H.y = H.y0 + (topAt(S, 249 * T) - 3 - H.y0) * e; if (H.t === 90) F.say(256 * T, topAt(S, 256 * T) + 190, 'Hhhhhhh...', '#bfe8e0', 110, 13); }
      if (X > 251 && P.onGround && P.rideM && P.rideM.seg === 11) { S.st = 7.5; S.ct = 0; } }
    else if (S.st === 7.5) { if (S.ct === 20) { F.say(258 * T, topAt(S, 262 * T) + 70, '...two minutes, sweeties...', '#ffd0a0', 170, 13); F.tone(196, 0.5, 'sine', 0.06, 175); F.ring(M, 257 * T, topAt(S, 262 * T) + 300, { max: 62 * T, v: 4.4, c: '191,232,224', who: 'breath' }); } if (X > 261 && P.onGround && S.ct > 110) { S.st = 7.8; S.pan = { t: 0, x: P.x }; } }
    else if (S.st === 7.8) { P.x = S.pan.x; P.vx = 0; b.input.jumpBuf = 0; S.pan.t++; if (S.pan.t % 20 === 0 && S.pan.t < 320) F.chime([67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64][S.pan.t / 20 - 1], 0.6); const I = b.input; if (S.pan.t > 230 && S.pan.t < 330 && (I.left || I.right || I.jump)) S.pan.t = 330; if (S.pan.t > 380) { S.pan = null; S.st = 8; S.ct = 0; } }
    else if (S.st === 8) { if (X > 268 && !S.there) { S.there = 1; F.soon(9); } }
    /* the pillow that slid along: somebody has to hold it */
    if (S.st >= 6.5 && !S.pil && P.onGround && Math.abs(P.x + 5 - S.g3.x - 52) < 12) { S.pil = 1; F.soon(8); F.tone(523, 0.2, 'triangle', 0.06, 784); }
  }
  const go = (H, x, y, k) => { H.x += clamp((x - H.x) * k, -7, 7); H.y += clamp((y - H.y) * k, -7, 7); };
  const pff2 = (M, x, y) => { F.ring(M, x, y, { max: 6 * T, v: 2.4, c: '255,206,140', who: 'soft' }); B().AudioSys.noise(0.2, { filter: 'lowpass', freq: 400, vol: 0.1 }); };
  /* ---- THE PICTURE OF IT: painted once, as it lies there half breathed in; column by column it's then moved up and down. Pieces of 256 columns of pixels ---- */
  const hx = (c) => [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)], PC = {}, px = (c) => PC[c] || (PC[c] = hx(c)), mx = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  const SN = ['#ffffff', '#e6f2ff', '#bcd6f8', '#8cb0e6'].map(px), DEEP = px('#141648'), QC = ['#e8605a', '#f4ecdc', '#4cb884', '#f0b040', '#b078e0', '#f088b4', '#58c0c4'].map(px);
  const SH = [['#6e8ad8', '#4a64b4', '#33468a'], ['#e0705a', '#b84a44', '#843038'], ['#5cbc94', '#3a9078', '#28645c'], ['#b07cd0', '#8454a8', '#5c3a80']].map((q) => q.map(px));
  const FX = 263.5 * T, WAIST = 141;   /* the middle of the face; where it turns */
  const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  /* cloth and rubber: puffed, darker further down */
  function cloth(x, d, front) {
    const c = x / T; let a, k = 0, w = 0;
    if (c < 46) { a = px('#d8443e'); const r = d % 210; k = (r > 150 && r < 160 ? 0.35 : 0) - (x % 420 < 40 ? 0.3 * Math.sin((x % 420) / 40 * 3.14) : 0); if (r > 160 && r < 196) a = px('#f4ecdc'); w = x % 420 > 60 && x % 420 < 80 && d > 110 && d < 150 ? 0.35 : 0; }
    else if (c < WAIST) { a = px('#3a58b8'); const u = ((x + Math.round(9 * Math.sin(d / 30))) % 64) / 64, v = ((d + 12) % 56) / 56; k = 0.62 * (1 - Math.pow(Math.sin(u * 3.14) * Math.sin(v * 3.14), 0.4)); w = u > 0.2 && u < 0.45 && v > 0.12 && v < 0.24 ? 0.18 : 0; }
    else {
      a = px('#f58a2e'); const v = ((d + 26) % 104) / 104, e = Math.sin(x / 23) * 2 + Math.sin(x / 9); k = v < 0.03 ? 0.55 : 0.34 * Math.pow(Math.abs(v - 0.42) / 0.58, 2) ; if (v > 0.03 && v < 0.16) k += (Math.sin(x / 5 + e) > 0.3 ? 0.12 : 0) * (1 - v * 6); w = v > 0.2 && v < 0.26 ? 0.14 : 0;
      const b = (x - WAIST * T) % 720; if (b > 8 && b < 40) { a = b < 13 || b > 35 ? px('#ffe45c') : (x + d) % 6 < 1 ? px('#ffffff') : px('#d4deec'); k *= 0.6; }
      if (front && c > 226) { a = ((x + Math.round(d * 0.3)) % 44) < 22 ? px('#38b0a0') : px('#f4ecdc'); k = ((d + (x >> 2) % 2 * 2) % 5 < 1 ? 0.28 : 0) + ((x % 4) < 1 ? 0.14 : 0); w = 0; }
    }
    if (w) a = mx(a, SN[0], w); k = clamp(k, 0, 1) * 0.7; a = mx(a, DEEP, k); return mx(a, DEEP, 0.82 * sm((d - 30) / 470));
  }
  const lump = (x) => 1.8 * Math.sin(x * 0.23) + 1.4 * Math.sin(x * 0.61 + 1);
  function shade(x, y, front) {
    const s = SEG[sg[x]], m = s[2], c = x / T, d = y - Math.round(t0[x]), x0 = s[0] * T, x1 = s[1] * T;
    if (m === 'wool') return head(x, y, d);
    if (d < 0) return null; if (d === 0) return px(O);
    if (m === 'crack' || m === 'vest' || front) { if (m === 'crack' && (x - x0 < 2 || x1 - x <= 2)) return px(O); const h = 5 + 2 * lump(x * 0.7) + 5 * Math.sin(x / 37); if (m !== 'crack' && d < h && Math.sin(x / 61 + 1) > -0.2) return SN[d < 3 ? 0 : d < h - 3 ? 1 : 2]; if (d < 4) return mx(cloth(x, d, front), SN[0], 0.3); return cloth(x, d, front); }
    /* a roof lies on it */
    const edge = x - x0 < 3 || x1 - x <= 3, q = SOFT.find((v) => c >= v[0] && c < v[1]); if (q) {
      if (q[2] === 9) { const h = 13 + 1.6 * lump(x) - 7 * sm(1 - Math.min(c - q[0], q[1] - c) / 1.3); if (d < h) return SN[d < 3 ? 0 : d < h - 5 ? 1 : d < h - 2 ? 2 : 3]; }
      else { const h = 22 + 3 * Math.sin(x / 5), i = Math.floor((x - q[0] * T) / 11), j = Math.floor(d / 11); if (d < h) { if (h - d < 2) return px('#fff4dc'); if ((x - q[0] * T) % 11 === 0 || d % 11 === 0) return mx(QC[(i * 3 + j * 2 + 70) % 7], DEEP, 0.4); return mx(QC[(i * 3 + j * 2 + 70) % 7], SN[0], d < 4 ? 0.4 : 0); } }
    }
    const TH = m === 'snow' ? 74 : m === 'tin' ? 34 : 58;
    if (d < TH) {
      if (edge) return mx(px('#3c4870'), DEEP, d / 160);
      if (m === 'snow') { const h = 11 + lump(x); if (d < h) return SN[d < 3 ? 0 : d < h - 5 ? 1 : d < h - 2 ? 2 : 3]; const p = SH[hash(Math.floor(x / 128), 3) % 4], r = Math.floor(d / 8), o = (x + r % 2 * 5) % 10; return mx(p[d % 8 === 0 || o === 0 ? 2 : d % 8 === 1 ? 0 : 1], DEEP, d / 200); }
      if (m === 'tin') { if (d < 3) return d < 2 ? px('#ffffff') : px('#c8dcff'); const u = x % 12, a = u < 1 ? '#50649c' : u < 3 ? '#e4eeff' : u < 6 ? '#a8bce8' : u < 10 ? '#8098cc' : '#6880b4'; let k = px(a); if (d > 26 && d < 29) k = mx(k, DEEP, 0.35); if ((x % 24 === 3 || x % 24 === 4) && (d === 8 || d === 9)) k = px('#3c4870'); if (hash(Math.floor(x / 40), 7) % 4 === 0 && Math.sin(x / 7) + Math.sin(d / 5) > 0.9) k = mx(k, px('#c87848'), 0.6); return mx(k, DEEP, d / 130); }
      const u = x % 30, v = d < 4 ? 0 : (d - 4) % 27; if (u < 3 || v < 2 || d < 3) return u === 0 ? px('#8ca4d8') : px('#f4faff'); const gl = (x + d) % 46; let k = mx(px('#8fe0e8'), px('#ffcf7a'), clamp(d / 50, 0, 1)); if (gl < 7 || gl > 10 && gl < 13) k = mx(k, SN[0], 0.55); return k;
    }
    if (d < TH + 4) return d === TH ? px(O) : px(m === 'glass' ? '#c8d4ec' : '#f4ecdc'); const ic = 3 + hash(x >> 2, 9) % 11 - Math.abs((x % 4) - 1) * 2; if (d < TH + 4 + ic && hash(x >> 2, 5) % 3) return x % 4 === 0 ? px('#eef8ff') : px('#9cc8f4');
    return mx(cloth(x, d, front), DEEP, 0.55 * (1 - sm((d - TH) / 34)));
  }
  /* the head: a knitted toque with a rolled brim, and under it somebody asleep */
  function head(x, y, d) {
    const u = (x - FX) / 232, br0 = -126 + 26 * u * u * 0 + 10 * Math.cos(u * 1.5), e = x - 249 * T, e1 = 278 * T - x, rnd = 14 * (1 - sm(Math.min(e, e1) / 14));
    if (d < 0) return null;
    if (y < br0 + 4) { if (d === 0) return px(O); const cx = x - FX, k = Math.round(cx * (1 - 0.16 * sm((br0 - y) / 70))), r = ((k % 16) + 16) % 16, z = Math.floor((y + 400) / 6), st = Math.floor((y - br0 + 400) / 30) % 2; let a = st ? px('#38b0a0') : px('#f4ecdc'); a = mx(a, DEEP, (r < 2 ? 0.45 : r < 4 ? 0.2 : r > 13 ? 0.22 : 0) + (((y + (r >> 2) + 400) % 6) < 1 ? 0.14 : 0) + 0.2 * sm(u) + (z & 0)); return d < 4 ? mx(a, SN[0], 0.55) : a; }
    const b1 = br0 + 50; if (y >= br0 + rnd && y < b1 - rnd) { const r = ((x - FX) % 11 + 11) % 11, v = (y - br0) / 50; if (y < br0 + rnd + 2 || y >= b1 - rnd - 2 || r < 1) return mx(px('#e8504a'), DEEP, 0.55); return mx(mx(px('#f0685c'), SN[0], v < 0.3 ? 0.25 : 0), DEEP, 0.55 * sm((v - 0.35) / 0.8) + (r > 7 ? 0.16 : 0) + (((y + r) % 5 | 0) < 1 ? 0.08 : 0)); }
    const fx = (x - FX) / 206, fy = (y - 6) / 158, rr = fx * fx + fy * fy; if (y >= b1 - 16 && rr < 1) { const h = 0.5 + 0.5 * Math.sin(3 * fx + 1), l = clamp(0.34 * (1 - Math.hypot(fx + 0.35, fy + 0.45)), -0.4, 0.4); let a = px('#4058b0'); a = l > 0 ? mx(a, px('#8fb0ff'), l * 1.4) : mx(a, DEEP, -l * 1.7); if (y < b1 + 12) a = mx(a, DEEP, 0.45); return a; }
    /* her arm is her pillow */
    const ay = 150 + 14 * Math.sin((x - FX) / 90), q = (y - ay) / 74; if (q > 0 && q < 1) { const v = ((x + 30 * Math.sin(q * 3.14)) % 74) / 74; return q < 0.04 ? px(O) : mx(mx(px('#4a62bc'), SN[0], q < 0.2 ? 0.2 : 0), DEEP, 0.6 * sm((q - 0.3) / 0.8) + 0.4 * Math.pow(Math.abs(v * 2 - 1), 6)); }
    if (q >= 1) return mx(px('#33468a'), DEEP, clamp(0.5 + (q - 1) * 0.3, 0, 1)); return null;
  }
  const PCS = new Map(); let tick = 0;
  const WORDS = 'SMALL HANDS ON BOARD', smooth = (x) => { let s = 0; for (let i = -6; i <= 6; i++) s += t0[clamp(Math.round(x + i * 18), WAIST * T + 60, 226 * T)]; return s / 13; };
  /* one piece takes a while to paint, so the next ones are begun early, a few columns in every picture (ahead) */
  const JOBS = new Map();
  function work(n, front, cols) {
    const id = n * 2 + (front ? 1 : 0), X0 = n * 256; let J = JOBS.get(id); if (!J) { const [c, g] = F.canvas(256, HT); JOBS.set(id, J = { c: c, g: g, im: g.createImageData(256, HT), q: 0 }); }
    const D = J.im.data, end = Math.min(256, J.q + cols); for (; J.q < end; J.q += 2) for (let k = 0; k < 2; k++) {
      const q = J.q + k, x = X0 + q; if (x >= N || sg[x] < 0) continue; const fr = front && x >= WAIST * T, s0 = Math.round(t0[x]), fine = x >= 249 * T ? 1e9 : s0 + 130; let y = Math.max(TOP, s0 - 1);
      for (; y < TOP + HT && y < fine; y++) { const a = shade(x, y, fr); if (!a) continue; const i = ((y - TOP) * 256 + q) * 4; D[i] = a[0]; D[i + 1] = a[1]; D[i + 2] = a[2]; D[i + 3] = 255; }
      if (k) continue; y = (y + 1) & ~1; for (y -= 2; y < TOP + HT; y += 2) { const a = shade(x, y, fr); if (!a) continue; for (let v = 0; v < 2; v++) for (let u = 0; u < 2; u++) { if (y + v >= TOP + HT || q + u > 255 || X0 + q + u >= N || y + v < Math.round(t0[X0 + q + u]) + 130 || sg[X0 + q + u] < 0) continue; const i = ((y + v - TOP) * 256 + q + u) * 4; D[i] = a[0]; D[i + 1] = a[1]; D[i + 2] = a[2]; D[i + 3] = 255; } }
    }
    if (J.q < 256) return null; const g = J.g; g.putImageData(J.im, 0, 0); g.save(); g.translate(-X0, -TOP); if (!front) { for (let i = 0; i < WORDS.length; i++) { const x = (145.6 + i * 4) * T + 30; if (WORDS[i] !== ' ' && x > X0 - 50 && x < X0 + 306) letter(g, WORDS[i], x, Math.round(smooth(x)) + 84); } } else if (X0 + 256 > WAIST * T) details(g, X0); g.restore(); JOBS.delete(id); return J.c;
  }
  function ahead(S) { const n0 = B().camX >> 8, front = S.turned ? 1 : 0; for (let n = n0; n <= n0 + 3 && n < N / 256; n++) for (const fr of S.st >= 4 && !S.turned ? [0, 1] : [front]) { if (fr && n * 256 + 256 <= WAIST * T) continue; for (const dk of [0, 1]) if (!PCS.has(n * 4 + fr * 2 + dk)) { if (dk) piece(n, fr, true); else { const c = work(n, fr, 22); if (c) keep(n * 4 + fr * 2, c); } return; } } }
  function keep(id, c) { PCS.set(id, { c: c, at: ++tick }); if (PCS.size > 24) { let o = null; for (const [k, v] of PCS) if (!o || v.at < o[1].at) o = [k, v]; PCS.delete(o[0]); } return c; }
  function piece(n, front, dark) {
    const id = n * 4 + (front ? 2 : 0) + (dark ? 1 : 0), h = PCS.get(id); if (h) { h.at = ++tick; return h.c; } if (!dark) return keep(id, work(n, front, 256));
    const [c, g] = F.canvas(256, HT), X0 = n * 256; g.drawImage(piece(n, front, false), 0, 0); g.globalCompositeOperation = 'source-atop'; R(g, 'rgba(7,10,28,.93)', 0, 0, 256, HT); g.globalCompositeOperation = 'source-over';
    for (let q = 0; q < 256; q++) { const x = X0 + q; if (x >= N || sg[x] < 0) continue; const y = Math.round(t0[x]) - TOP, s = SEG[sg[x]], hard = !front && loudAt({ turned: 0 }, x), warm = SOFT.some((v) => x >= v[0] * T && x < v[1] * T) || s[2] === 'crack' || s[2] === 'wool'; R(g, hard ? (x % 12 < 3 ? '#7f9be0' : '#34477e') : warm ? '#6a5470' : '#222f60', q, y, 1, 1); R(g, hard ? '#1a2650' : warm ? '#3c3252' : '#121b3a', q, y + 1, 1, warm ? 3 : 2); }
    return keep(id, c);
  }
  /* big letters, sewn on: silver, as on a real one */
  function letter(g, s, x, y) { g.save(); g.font = "700 88px 'Pixelify Sans', monospace"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5a2430'; for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 4], [4, 5], [-2, -2], [2, 2]]) g.fillText(s, x + a, y + b); g.fillStyle = '#eef4ff'; g.fillText(s, x, y); g.restore(); }
  function details(g, X0) {
    const near = (x, w) => x + w > X0 && x - w < X0 + 256, Y = (x) => smooth(x);
    /* the zipper, all along the front */
    for (let x = Math.max(X0, WAIST * T); x < Math.min(X0 + 256, 226 * T); x++) { const y = Math.round(Y(x)) + 74; R(g, '#7a3c1c', x, y - 7, 1, 14); R(g, x % 6 < 3 ? '#e8f0ff' : '#5a6890', x, y - 3, 1, 3); R(g, x % 6 < 3 ? '#5a6890' : '#c8d4ec', x, y, 1, 3); }
    /* a pocket, with a clipboard in it, and a pencil */
    let x = 186 * T, y = Y(x) + 112; if (near(x, 90)) { R(g, O, x - 31, y - 42, 62, 60); R(g, '#c88a54', x - 30, y - 41, 60, 58); R(g, '#fffaf0', x - 25, y - 32, 50, 50); R(g, '#8494bc', x - 12, y - 45, 24, 9); for (let i = 0; i < 4; i++) { R(g, '#4cb884', x - 21, y - 27 + i * 7, 4, 4); R(g, '#a8b4d0', x - 14, y - 26 + i * 7, 30 - i * 4, 2); } R(g, '#f0b040', x + 34, y - 36, 6, 50); F.poly(g, '#f4ecdc', [[x + 34, y - 36], [x + 40, y - 36], [x + 37, y - 45]]); R(g, '#7a3c1c', x - 48, y - 1, 96, 78); R(g, '#e07424', x - 46, y + 1, 92, 74); R(g, '#ffae5c', x - 46, y + 1, 92, 3); }
    /* the whistle on its cord */
    x = 212 * T; y = Y(x) + 128; if (near(x, 230)) { for (let i = 0; i < 180; i++) { const u = i / 180; R(g, i % 6 < 3 ? '#e8504a' : '#fff4dc', x + 10 + u * 190, y - 14 - Math.sin(u * 3.14) * -26 - u * 70, 3, 3); } F.disc(g, O, x, y, 21); F.disc(g, '#8c9cc4', x, y, 19); F.disc(g, '#dce8fc', x - 3, y - 4, 14); F.disc(g, '#26305c', x + 2, y + 1, 7); R(g, O, x - 45, y - 20, 42, 17); R(g, '#b4c4e4', x - 44, y - 19, 40, 14); R(g, '#f4faff', x - 44, y - 19, 40, 4); R(g, '#26305c', x - 30, y - 20, 9, 7); }
    /* the face. Two eyes shut, and freckles that glow a little */
    if (near(FX, 240)) {
      const eye = (cx, cy) => { for (let i = -34; i <= 34; i++) { const u = i / 34, h = Math.round(13 * (1 - u * u)); R(g, '#141a4c', cx + i, cy + h, 1, 5); R(g, '#5f7ee0', cx + i, cy + h - 5, 1, 3); if (i % 11 === 0) F.line(g, '#141a4c', cx + i, cy + h + 3, cx + i + u * 7, cy + h + 13, 2); } for (let i = -26; i <= 26; i++) R(g, '#24327c', cx + i, cy - 34 - Math.round(6 * (1 - i * i / 676)), 1, 5); };
      eye(FX - 82, 0); eye(FX + 74, 0); for (const s of [-1, 1]) { F.oval(g, '#8a68c8', FX - 4 + s * 128, 52, 30, 15); F.oval(g, '#a878cc', FX - 8 + s * 128, 49, 20, 9); } F.oval(g, '#2a4096', FX - 2, 44, 19, 12); F.oval(g, '#5c7ce0', FX - 5, 39, 15, 10); F.oval(g, '#9cb8ff', FX - 9, 35, 6, 3);
      F.oval(g, '#141a4c', FX - 2, 96, 25, 13); F.oval(g, '#5a2c5c', FX - 2, 100, 19, 8); for (const s of [-1, 1]) F.line(g, '#24327c', FX - 2 + s * 27, 92, FX - 2 + s * 36, 86, 3);
      for (const f of FRECK) F.disc(g, '#bfe4ff', FX + f[0], f[1], f[2]);
    }
  }
  const FRECK = [[-150, 28, 2], [-128, 40, 3], [-108, 58, 2], [-140, 62, 2], [-60, 48, 3], [-42, 62, 2], [-78, 70, 2], [38, 60, 3], [58, 46, 2], [72, 68, 2], [104, 44, 2], [122, 66, 3], [146, 36, 2], [138, 56, 2], [-20, 14, 2], [14, 20, 2], [-26, 66, 2], [22, 72, 2]];
  /* draws it, moved: columns that go up or down by the same number of pixels go together */
  function ground(M, g, ox, dark) {
    const S = M.s, b = B(), W0 = b.W, cy = Math.round(b.camY), y0 = cy - b.VT - 2, y1 = cy + b.H + 2, a = clamp(ox, 14 * T, 278 * T), z = clamp(ox + W0, 14 * T, 278 * T); if (z <= a) return;
    const dyAt = (x) => Math.round(topAt(S, x)) - Math.round(t0[x]), DP = 430, strip = (c, sx, w, X, dy, s0, s1) => { const f = Math.max(s0, y0 - dy), t = Math.min(s1, y1 - dy); if (t > f && t > TOP) g.drawImage(c, sx, Math.max(0, f - TOP), w, t - Math.max(f, TOP), X, Math.max(f, TOP) + dy, w, t - Math.max(f, TOP)); };
    let x = a; while (x < z) {
      const n = x >> 8, dy = dyAt(x), rolls = S.turned && x >= WAIST * T && S.roll < 1; let e = x + 1; const lim = Math.min(z, (n + 1) << 8, rolls ? x + 6 : 1e9, x < WAIST * T ? WAIST * T : 1e9); while (e < lim && dyAt(e) === dy) e++;
      const w = e - x, X = x - ox, end = TOP + HT; if (!rolls) strip(piece(n, S.turned ? 1 : 0, dark), x & 255, w, X, dy, TOP, end);
      else { const v = Math.round(S.roll * DP), t = Math.round(t0[x]); strip(piece(n, 0, dark), x & 255, w, X, dy - v, t + v, t + DP); strip(piece(n, 1, dark), x & 255, w, X, dy + DP - v, t, end); R(g, dark ? '#222f60' : '#fff4dc', X, t + dy, w, 1); }
      x = e;
    }
  }
  /* ---- WHAT LIES ABOUT ON IT ---- */
  const HAT = ['#e8605a', '#58c0c4', '#b078e0'], BAGC = [['#4cb884', '#8ce0b4', '#2c7858'], ['#e8605a', '#ff9c8c', '#983848'], ['#f0b040', '#ffdc8c', '#a86c24']];
  const bagPic = (v, nod) => F.pic('q8bag' + v + nod, 52, 24, (g) => {
    const [c, l, d] = BAGC[v]; R(g, '#f4ecdc', 0, 14, 16, 8); R(g, '#c4d0ec', 0, 20, 16, 2); for (let x = 12; x < 51; x++) { const u = (x - 12) / 39, h = 12 + Math.round(2 * Math.sin(u * 3.14)) - (x > 47 ? x - 47 : 0); R(g, (x >> 3) % 2 ? c : l, x, 23 - h, 1, h); R(g, d, x, 21, 1, 2); if (x % 8 === 4) R(g, d, x, 24 - h, 1, h - 2); R(g, '#ffffff', x, 23 - h, 1, 1); } R(g, '#fff4dc', 12, 10, 4, 13);
    const y = nod; F.disc(g, '#33489c', 9, 12 + y, 6); F.disc(g, '#4a64c0', 8, 11 + y, 5); R(g, O, 5, 12 + y, 3, 1); R(g, O, 11, 12 + y, 3, 1); R(g, '#bfe4ff', 5, 14 + y, 1, 1); R(g, '#bfe4ff', 13, 14 + y, 1, 1); R(g, O, 8, 15 + y, 2, 1); F.oval(g, HAT[v], 9, 6 + y, 6, 4); R(g, '#f4ecdc', 3, 8 + y, 13, 2); F.disc(g, '#f4ecdc', 9, 2 + y, 2);
  });
  const toyPic = (k) => F.pic('q8' + k, 22, 22, (g) => { if (k === 'crate') { R(g, '#8a5638', 1, 4, 20, 17); for (const y of [5, 10, 15]) { R(g, '#c88a54', 2, y, 18, 4); R(g, '#e8b078', 2, y, 18, 1); } R(g, '#6a4030', 3, 5, 2, 14); R(g, '#6a4030', 17, 5, 2, 14); } else if (k === 'flask') { R(g, '#c43c4c', 4, 7, 14, 9); R(g, '#f08078', 4, 8, 14, 2); R(g, '#d4e2fa', 1, 8, 3, 7); R(g, '#8494bc', 18, 8, 3, 7); R(g, '#f4ecdc', 9, 7, 3, 9); } else { R(g, '#e87a30', 5, 10, 7, 8); R(g, '#ffb060', 5, 10, 2, 8); R(g, '#e87a30', 5, 16, 12, 5); R(g, '#8a3c20', 5, 20, 12, 1); R(g, '#fff4dc', 4, 9, 9, 3); } });
  const boxPic = (w, h) => F.pic('q8box' + h, w + 8, h + 26, (g) => { const H = h + 26; R(g, '#a8c4e8', 4, 6, w, H - 6); R(g, '#7898cc', 4 + w - 6, 6, 6, H - 6); for (let y = 14; y < H; y += 6) R(g, '#8cacd8', 4, y, w, 1); const n = h > 60 ? 2 : 1; for (let i = 0; i < n; i++) { const y = 16 + i * 36; R(g, '#ffffff', 4 + w / 2 - 11, y, 22, 26); R(g, '#ffd070', 4 + w / 2 - 9, y + 2, 18, 22); R(g, '#fff0b4', 4 + w / 2 - 9, y + 2, 18, 7); R(g, '#ffffff', 4 + w / 2 - 1, y + 2, 2, 22); R(g, '#ffffff', 4 + w / 2 - 9, y + 13, 18, 2); } for (let x = 0; x < w + 8; x++) { const q = 9 + Math.round(1.6 * Math.sin(x * 0.4) + Math.sin(x)), e = Math.min(x, w + 7 - x); if (e < 1) continue; R(g, F.SNOW[2], x, e < 3 ? 2 : 0, 1, q + 1); R(g, F.SNOW[0], x, e < 3 ? 2 : 0, 1, q - 3); } });
  const bellPic = () => F.pic('q8bell', 40, 40, (g) => { for (let y = 0; y < 34; y++) { const w = y < 6 ? 5 + y : y < 24 ? 10 + (y - 6) * 0.28 : 15 + (y - 24) * 0.5; R(g, '#b87820', 20 - w, y, w * 2, 1); R(g, '#f0b840', 20 - w, y, w * 1.3, 1); R(g, '#fff0b0', 20 - w * 0.7, y, w * 0.35, 1); } R(g, '#8a5418', 5, 26, 30, 2); F.disc(g, '#7c4a18', 20, 36, 3.6); });
  const show = (g, id, c, x, y, dark, rot, sx, sy) => { if (dark) c = F.night(id, c); if (!rot && sx == null) { g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height)); return; } g.save(); g.translate(Math.round(x), Math.round(y)); if (rot) g.rotate(rot); g.scale(sx || 1, sy || 1); g.drawImage(c, -c.width / 2, -c.height); g.restore(); };
  function drawBell(M, g, ox, dark) {
    const S = M.s, x = 179 * T, y = topAt(S, x) + (S.st > 4 ? S.roll * 200 : 0), X = Math.round(x - ox), c = dark ? '#141e44' : '#8a5a3c', l = dark ? '#24346a' : '#c08a5c'; if (S.roll > 0.4 || !F.seen(x - 60, 120)) return; for (const d of [-34, 34]) { R(g, O, X + d - 4, y - 82, 8, 86); R(g, c, X + d - 3, y - 81, 6, 84); R(g, l, X + d - 3, y - 81, 2, 84); } R(g, O, X - 42, y - 88, 84, 9); R(g, c, X - 41, y - 87, 82, 7); R(g, l, X - 41, y - 87, 82, 2); if (!dark) { R(g, F.SNOW[0], X - 42, y - 91, 84, 4); R(g, F.SNOW[2], X - 42, y - 88, 84, 1); }
    if (!S.ring) { const x1 = 189 * T, y1 = topAt(S, x1); R(g, O, x1 - ox - 3, y1 - 40, 6, 42); R(g, c, x1 - ox - 2, y1 - 39, 4, 41); R(g, l, x1 - ox - 2, y1 - 39, 1, 41); let px0 = X + 6, py0 = y - 54; for (let i = 1; i <= 24; i++) { const u = i / 24, nx = X + 6 + (x1 - x - 6) * u, ny = y - 54 + (y1 - 24 - y + 66) * u + Math.sin(u * 3.14) * 14; F.line(g, dark ? '#4a5a90' : '#ff5a5a', px0, py0, nx, ny, 1); px0 = nx; py0 = ny; } F.line(g, dark ? '#4a5a90' : '#ff5a5a', x1 - ox, y1 - 24, x1 - ox + 10, y1, 1); }
    const a = S.ring ? Math.sin((S.rt = (S.rt || 0) + 0.5) * 0.22) * 0.6 * Math.exp(-S.rt / 60) : Math.sin(S.t / 60) * 0.03 - S.b * 0.08; g.save(); g.translate(X, y - 80); g.rotate(a); const p = dark ? F.night('q8bell', bellPic()) : bellPic(); g.drawImage(p, -21, 0); g.restore();
  }
  function things(M, g, ox, dark) {
    const S = M.s, seen = F.seen;
    for (const o of S.box) if (seen(o.x0 - 8, o.x1 - o.x0 + 16)) show(g, 'q8box' + o.h, boxPic(o.x1 - o.x0, o.h), (o.x0 + o.x1) / 2 - ox, o.y + o.h + 26, dark, 0);
    drawBell(M, g, ox, dark);
    for (const o of S.scarf) if (seen(o.x - 10, 80)) {
      for (const d of [-3, o.w]) { const x = Math.round(o.x + d - ox), f = topAt(S, o.x + d + 1); R(g, O, x - 1, o.y - 14, 5, f - o.y + 18); R(g, dark ? '#141e44' : '#6c5a7c', x, o.y - 13, 3, f - o.y + 16); R(g, dark ? '#2a3b74' : '#b0a0cc', x, o.y - 13, 1, f - o.y + 16); if (!dark) F.disc(g, F.SNOW[0], x + 1, o.y - 14, 3); }
      const [c, l, d] = [['#e8605a', '#fff4dc', '#983848'], ['#5a90e8', '#ffe08c', '#2c4c98'], ['#4cb884', '#fff4dc', '#2c7858'], ['#b078e0', '#ffd0e4', '#5c3a80'], ['#f0b040', '#fff4dc', '#a86c24']][o.i]; for (let i = 0; i < o.w; i++) { const u = i / o.w, y = Math.round(o.y + 8 * 4 * u * (1 - u) * 0.6 - 5 + (Math.abs(u - 0.5) < 0.5 ? o.sag * Math.sin(u * 3.14) * 0.5 : 0)), x = Math.round(o.x + i - ox), s = (i >> 2) % 3; R(g, O, x, y - 1, 1, 11); R(g, dark ? (s ? '#2c2a50' : '#3a3560') : s ? c : l, x, y, 1, 9); R(g, dark ? '#6a5470' : '#ffffff', x, y, 1, 1); if (!dark) R(g, d, x, y + 7, 1, 2); }
      if (!dark) for (let k = 0; k < 4; k++) R(g, l, o.x + o.w - 2 + k * 2 - ox, o.y + 3 + Math.round(Math.sin(S.t / 14 + k)), 1, 9);
    }
    for (const o of S.can || []) if (seen(o.x - 20, 40) && !(S.roll > 0.75 && o.x > TURN * T)) { const y = topAt(S, o.x), X = Math.round(o.x - ox), j = o.t > 0 ? Math.sin(o.t * 1.3) * o.t / 12 : 0; for (const d of [-13, 11]) { R(g, O, X + d - 1, y - 35, 5, 37); R(g, dark ? '#1c2852' : '#8a5a3c', X + d, y - 34, 3, 36); R(g, dark ? '#2a3b74' : '#c89868', X + d, y - 34, 1, 36); } F.line(g, dark ? '#34477e' : '#f4ecdc', X - 12, y - 31, X + 12, y - 31, 1); for (let i = 0; i < 3; i++) { const x = X - 11 + i * 8 + j, h = y - 28 + (i % 2) * 4; R(g, O, x - 1, h - 1, 8, 11); R(g, dark ? '#24346a' : ['#d8e4fc', '#ff9c8c', '#a8e0c8'][i], x, h, 6, 9); R(g, dark ? '#7f9be0' : '#ffffff', x, h, 2, 9); R(g, dark ? '#24346a' : '#8494bc', x, h + 7, 6, 2); } }
    for (const o of S.toys) if (seen(o.x - 8, 40)) { const c = toyPic(o.toy), sl = Math.atan(slope(S, o.x + 7)); if (o.r != null) { const X = Math.round(o.x + 7 - ox), Y = Math.round(topAt(S, o.x + 7)); show(g, 'q8flask', c, X, Y + 6, dark, sl); } else show(g, 'q8' + o.toy, c, o.x + o.w / 2 - ox, topAt(S, o.x + o.w / 2) + 2, dark, sl + (o.tip ? 1.4 : 0)); }
    for (const o of S.bags) if (seen(o.x - 10, 80)) { const q = o.sq / 10, nod = o.nod > 0 ? (o.nod--, 2) : 0, c = bagPic(o.col, nod ? 1 : 0); show(g, 'q8bag' + o.col + (nod ? 1 : 0), c, o.x + 22 - ox, o.y + 15, dark, Math.atan(slope(S, o.x + 23)) + (o === S.g3 && S.skid > 0 ? Math.sin(S.skid / 78 * 12.6) * 0.5 : 0), 1 + 0.08 * q, 1 - 0.2 * q + 0.025 * Math.sin(S.t / 24 + o.col)); if (o === S.g3 && !S.pil) { const X = Math.round(o.x + 52 - ox), Y = Math.round(topAt(S, o.x + 54)); pillow(g, X, Y - 9, dark); } }
    if (S.hand.on) arm(M, g, ox, dark);
  }
  const pillow = (g, X, Y, dark) => { R(g, O, X - 8, Y, 16, 10); R(g, dark ? '#2c3b6e' : '#fff4f8', X - 7, Y + 1, 14, 8); if (!dark) { R(g, '#f0b4c8', X - 7, Y + 7, 14, 2); for (let i = 0; i < 3; i++) R(g, '#f088b4', X - 5 + i * 5, Y + 3, 1, 1); } };
  /* the arm: one long sleeve, and a knitted glove. H.x, H.y: the tip of the finger, or the middle of the open hand */
  function arm(M, g, ox, dark) {
    const S = M.s, H = S.hand, fl = H.flat || H.open > 0.5; const fu = sm(H.fu || 0), sx = 215 * T, sy = topAt(S, 215 * T) + 34, hx1 = H.x + 12 - 32 * fu, hy = H.y - 58 + 72 * fu, L = 262, dx = hx1 - sx, dy = hy - sy, D = Math.min(Math.hypot(dx, dy), L * 2 - 2), a = Math.atan2(dy, dx), k = Math.acos(clamp(D / (2 * L), -1, 1)) * (1 - 0.45 * fu), ex = sx + Math.cos(a - k) * L, ey = sy + Math.sin(a - k) * L, ex2 = ex + (sx + dx * 0.5 - ex) * fu, ey2 = ey + (sy + dy * 0.5 + 40 - ey) * fu;
    const seg = (x0, y0, x1, y1, r0, r1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 5); for (const [c, o, q] of dark ? [['#24346a', 0, 2], ['#0c1230', 1, 0]] : [[O, 0, 2], ['#2c4394', 0, 0], ['#4a62bc', -5, -7], ['#7c9cf0', -11, -17]]) for (let i = 0; i <= n; i++) { const u = i / n, r = r0 + (r1 - r0) * u + q - (i % 9 < 1 && !dark ? 2 : 0), x = x0 + (x1 - x0) * u; if (r > 1 && x - ox > -50 && x - ox < B().W + 50) F.disc(g, c, x - ox + o * 0.5, y0 + (y1 - y0) * u + o, r); } };
    seg(sx, sy, ex2, ey2, 32, 27); seg(ex2, ey2, hx1, hy, 27, 21); const X = Math.round(hx1 + (fl ? 20 : -12) - ox), Y = Math.round(hy + (fl ? -14 : 58)), o = H.open || 0;
    const C3 = dark ? ['#24346a', '#0e1536', '#141c40', '#1c2852'] : [O, '#a83448', '#e8505a', '#ff8c84'], cap = (x0, y0, x1, y1, r) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3) || 1; for (const [c, dx, dy, q] of [[C3[0], 0, 0, 1.6], [C3[1], 0, 0, 0], [C3[2], -1, -1.4, -1.5], [C3[3], -2.4, -3, -r * 0.62]]) for (let i = 0; i <= n; i++) if (r + q > 0.6) F.disc(g, c, x0 + (x1 - x0) * i / n + dx, y0 + (y1 - y0) * i / n + dy, r + q); if (!dark) for (let i = 1; i < n; i += 3) R(g, C3[1], x0 + (x1 - x0) * i / n - r * 0.5, y0 + (y1 - y0) * i / n, r, 1); }, cuff = (x, y, w, h) => { R(g, O, x - 1, y - 1, w + 2, h + 2); R(g, dark ? '#24346a' : '#f4ecdc', x, y, w, h); if (!dark) { for (let i = 2; i < Math.max(w, h); i += 4) if (w > h) R(g, '#b8bcd8', x + i, y, 1, h); else R(g, '#b8bcd8', x, y + i, w, 1); } };
    if (fl) { cap(X + 24, Y + 6, X + 27, Y - 5, 5.5); cap(X - 20, Y + 9, X + 24, Y + 8, 8); cap(X - 24, Y + 15, X + 4, Y + 15, 9); cuff(X - 45, Y + 1, 11, 26); }
    else { cap(X + 27, Y - 42, X + 27, Y - 32 + o * 6, 5); cap(X + 18, Y - 42, X + 18, Y - 28 + o * 8, 5.5); cap(X + 9, Y - 42, X + 9, Y - 26 + o * 10, 5.5); cap(X + 2, Y - 50, X + 24, Y - 50, 12); cap(X - 9, Y - 50, X - 12, Y - 36, 5); cap(X - 1, Y - 44, X - 1, Y - 6, 6); cuff(X - 12, Y - 74, 46, 13); }
  }
  /* far off, behind it: a long roof, and on it a rope, with small bumps along it. At its very end lies a heap of mittens, with a light in it */
  const LX = 285 * T, LY = -113, ry = (x) => -98 - (x - 270 * T) * 0.045 + 3 * Math.sin(x / 31);
  function rope(M, g, ox, dark) {
    if (!F.seen(262 * T, 100 * T)) return; const S = M.s, a = Math.max(262 * T, ox), z = ox + B().W; for (let x = a; x < z; x += 2) { const y = Math.round(ry(x)), X = x - ox; R(g, dark ? '#0b1230' : '#28508c', X, y, 2, 600); R(g, dark ? '#24346a' : '#e6f2ff', X, y, 2, dark ? 1 : 3); if (!dark) R(g, '#8cb0e6', X, y + 3, 2, 2); if (!dark && (x >> 1) % 9 === 0) R(g, '#1e3c70', X, y + 12 + (x >> 1) % 27, 2, 5); }
    for (let i = 0; i < 20; i++) { const x = 267 * T + i * 13.6, y = ry(x), X = x - ox, br = Math.sin((S.t + i * 47) / 32) * 0.7; F.line(g, dark ? '#4a4030' : '#c8a060', X, y - 3 + (i % 2), X + 13.6, ry(x + 13.6) - 3 + ((i + 1) % 2), 1); if (i === 19) break; F.oval(g, O, X, y - 3, 6, 5 + br); F.oval(g, dark ? '#1c2958' : '#4a64c0', X, y - 3, 5, 4 + br); R(g, dark ? '#4a3420' : '#f58a2e', X - 1, y - 6 - br, 5, 5); F.disc(g, dark ? '#24346a' : '#5f7ee0', X - 4, y - 6, 2.4); R(g, dark ? '#3a4a86' : ['#e8605a', '#58c0c4', '#f0b040', '#b078e0', '#4cb884'][i % 5], X - 7, y - 10, 6, 3); }
    const x = LX - ox, y = ry(LX); for (let i = 0; i < 11; i++) { const X = x - 13 + (i * 7) % 27, Y = y - 3 - (i % 3) * 5 * (1 - Math.abs(X - x) / 22); F.disc(g, O, X, Y, 4.6); F.disc(g, dark ? F.mix(F.HUES[i % 8], '#101840', 0.72) : F.HUES[i % 8], X, Y, 3.6); }
  }
  /* small lights that show a bit of the colour: whatever's soft, and the windows */
  function lamps(M, S) {
    M.lamps = []; const lamp = (x, y, r, a) => { if (F.seen(x - r, r * 2)) M.lamps.push({ x: x, y: y, r: r, a: a }); }; for (const o of S.bags) lamp(o.x + 20, o.y + 2, 34, 0.55); for (const o of S.scarf) lamp(o.x + 25, o.y + 2, 32, 0.45); for (const o of S.box) lamp((o.x0 + o.x1) / 2, o.y + 26, 36, 0.8); if (S.st < 3) { for (const o of S.toys) if (o.x < 40 * T) lamp(o.x + o.w / 2, topAt(S, o.x) - 6, 26, 0.55); lamp(13 * T, 150, 70, 0.35); } lamp(43 * T, topAt(S, 43 * T) + 6, 36, 0.5); lamp(106 * T, topAt(S, 106 * T), 34, 0.4); if (S.turn === 0) lamp(179 * T, topAt(S, 179 * T) - 70, 40, 0.5); if (!S.gold) lamp(S.boot.x + 7, topAt(S, S.boot.x) - 6, 18, 0.5);
  }
  /* what's always seen: the small light at the end of the rope, freckles, footprints */
  function always(M, g, ox) {
    const S = M.s, b = B(), P = b.P;
    for (const x of S.prints) if (F.seen(x, 8) && x < (S.turned ? 141 : 400) * T) R(g, F.lit(x, topAt(S, x)) ? '#7f9fd8' : '#2a3868', x - 2 - ox, topAt(S, x), 4, 1);
    for (const o of S.bags) if (F.seen(o.x, 46) && !S.hush) { const u = (S.t + o.col * 50) % 150; if (u < 90) F.text(g, u % 60 < 30 ? 'z' : 'Z', o.x + 4 - ox + u / 9, o.y - 8 - u / 4, 'rgba(220,235,255,' + (1 - u / 90).toFixed(2) + ')', 8 + (u >> 4), false); }
    if (S.turned) for (const [i, f] of FRECK.entries()) { const x = FX + f[0], y = f[1] + topAt(S, Math.round(x)) - t0[Math.round(x)]; if (F.seen(x, 4)) { b.glowDisc(Math.round(x - ox), Math.round(y), 9 + f[2] * 2, 'rgba(160,215,255,.9)', 0.42 + 0.2 * Math.sin(S.t / 40 + i)); F.disc(g, '#e4f6ff', x - ox, y, f[2] - 0.6); } }
    if (S.st >= 7.5 && (S.t >> 4) % 4 < 2) { const x = LX - ox, y = LY; b.glowDisc(Math.round(x), y, 40, 'rgba(255,214,90,.9)', 0.9); b.glowDisc(Math.round(x), y, 13, 'rgba(255,246,190,1)', 1); R(g, '#fff6be', x - 2, y - 2, 4, 4); }
    { const Q = M.same, o = S.rideq; if (Q) { Q.hide = 0; if (Q.on && o && Q.on === o.m) { Q.hide = 1; const a = Math.atan(slope(S, o.x + 23)) + (S.skid > 0 && o === S.g3 ? Math.sin(S.skid / 78 * 12.6) * 0.5 : 0); g.save(); g.translate(Math.round(Q.x + Q.shx - ox), Math.round(o.y + Math.tan(a) * 17)); g.rotate(a * 0.9); F.sameDraw(g, 0, 0, Q); if (Q.heart > 0) F.text(g, '\u2665', 0, -34 - (60 - Q.heart) * 0.2, '#ff7a9a', 12); g.restore(); } } }
    /* the gate stands on a round head: snow under its feet */
    if (b.L.goal && F.seen(270 * T, 90)) { const y = b.L.goal.ty * T + 16; for (const c of [GL, GR]) { const x = Math.round(c - ox), f = topAt(S, c); if (f > y + 1) { R(g, O, x - 6, y - 1, 13, f - y + 4); R(g, '#c8d4ec', x - 5, y - 1, 11, f - y + 3); R(g, '#ffffff', x - 5, y - 1, 5, f - y + 3); F.oval(g, F.SNOW[2], x, f + 1, 13, 5); F.oval(g, F.SNOW[0], x - 1, f, 11, 4); } } }
    if (S.pil) pillow(g, Math.round(P.x + 5 - ox - (P.face || 1) * 9), Math.round(P.y + 6), false);
  }
  function top(M, g, ox) {
    const S = M.s, b = B(), P = b.P, cy = Math.round(b.camY), [sL, sR] = b.seen || [0, b.W], W0 = b.W, y0 = cy - b.VT, H0 = b.H + b.VT;
    if (S.clang) { const q = S.clang, u = q.t / 30, X = q.x - ox; g.globalAlpha = 1 - u; for (let i = 0; i < 7; i++) { const a = -0.3 - i * 0.42, r = 10 + u * 34 * q.n; F.line(g, '#ffffff', X + Math.cos(a) * r, q.y + Math.sin(a) * r, X + Math.cos(a) * (r + 7), q.y + Math.sin(a) * (r + 7), 1); } g.globalAlpha = 1; }
    /* the breath, as it goes by overhead */
    if (!S.hush && !S.pan && (S.ph !== 'in') && S.turn !== 1) { const u = S.pt / (S.ph === 'sigh' ? 170 : 216), n = S.ph === 'sigh' ? 9 : 7, big = S.ph === 'sigh' ? 1.5 : 1; for (let i = 0; i < n; i++) { const v = clamp(u * 1.7 - i * 0.09, 0, 1); if (v <= 0 || v >= 1) continue; g.globalAlpha = Math.sin(v * 3.14) * (S.ph === 'sigh' ? 0.8 : 0.42); F.text(g, i ? 'h' : 'H', sL + 60 + i * 20 * big + v * 90, cy + 62 - b.VT * 0.3 + Math.sin(v * 5 + i) * 7 - v * 8, '#bfe8e0', Math.round((13 + i) * big), false); } g.globalAlpha = 1; }
    /* everything holds its breath */
    const hu = S.hush > 0 ? Math.min(1, (S.hushN - S.hush) / 10) : 0; S.vg = (S.vg || 0) + (hu - (S.vg || 0)) * 0.16; if (S.vg > 0.02) { const X = P.x + 5 - ox, Y = P.y + 10, q = g.createRadialGradient(X, Y, 34 + (S.beat || 0), X, Y, 210); q.addColorStop(0, 'rgba(2,3,14,0)'); q.addColorStop(1, 'rgba(2,3,14,.9)'); g.globalAlpha = S.vg; g.fillStyle = q; g.fillRect(0, y0, W0, H0); g.globalAlpha = 1; if (S.hush > 0) { const n = Math.min(3, Math.floor((S.hushN - S.hush) / 27) + 1); for (let i = 0; i < 3; i++) F.disc(g, i < n ? '#ffe8c0' : '#33407a', X - 9 + i * 9, Y - 28, i < n ? 2.6 : 1.6); } }
    if (S.hush > 8 && S.hush < S.hushN - 14) for (let i = 0; i < 6; i++) { const X = sL + 24 + ((hash(S.wakes, i) % 97) / 97 + i) * (sR - sL - 48) / 6, Y = cy + 62 + hash(i, S.wakes + 3) % 60, bl = (S.hush + i * 13) % 46 < 4; if (Math.hypot(X - P.x - 5 + ox, Y - P.y - 10) > 60) for (const d of [-4, 4]) { if (bl) R(g, '#c89030', X + d - 3, Y, 5, 1); else { F.disc(g, '#ffd84a', X + d, Y, 2.8); R(g, O, X + d - 1 + clamp((P.x - ox - X) / 60, -1, 1), Y - 1, 2, 3); } } }
    if (S.st === 4 && !S.hush && P.onGround && Math.abs(P.x + 5 - 179 * T) < 40 && (S.sit || 0) > 40) F.keyTag(g, 179 * T - ox, topAt(S, 179 * T) - 104, 'BELL');
    if (!S.gold && !S.hush && P.onGround && S.st >= 3 && Math.abs(S.boot.v) < 0.5 && Math.abs(S.boot.x + 7 - P.x - 5) < 26) F.keyTag(g, S.boot.x + 7 - ox, topAt(S, S.boot.x) - 44, 'BOOT?');
    if (S.pan) far(M, g, ox, y0, H0, cy, sL, sR);
  }
  /* he looks back, and there it lies: a picture of its own, painted pixel by pixel */
  const sleeper = () => F.pic('q8sleeper', 432, 340, (g) => {
    const cap = (p, r0, r1, c, l, d) => { for (const [k, o, q] of [[O, 0, 1], [d, 0, 0], [c, -2, -2], [l, -5, -7]]) for (let i = 0; i <= 90; i++) { const u = i / 90, m = 1 - u, x = m * m * p[0] + 2 * m * u * p[2] + u * u * p[4], y = m * m * p[1] + 2 * m * u * p[3] + u * u * p[5], r = r0 + (r1 - r0) * u + q; if (r > 1) F.disc(g, k, x + o * 0.4, y + o, r); } };
    const roofs = (n, y0, s, sh, seed) => { for (let i = 0; i < n; i++) { const w = Math.round((13 + hash(i, seed) % 9) * s), x = Math.round(i * 452 / n - 8 + hash(i, seed + 1) % 6), y = y0 + hash(i, seed + 2) % 7, p = [['#4a64b4', '#dcbc84'], ['#b84a44', '#6cb0a8'], ['#3a9078', '#dc9468'], ['#8454a8', '#dc9cac'], ['#357c90', '#c4645a']][hash(i, seed + 3) % 5]; R(g, F.mix(p[1], '#10204c', sh), x, y, w, 60); for (let k = 0; k <= w / 2 + 1; k++) { const h = Math.round((w / 2 + 1 - k) * 0.8); R(g, F.mix(p[0], '#10204c', sh), x + w / 2 - k, y - h, k * 2, 1); } for (const e of [-1, 1]) F.line(g, F.mix('#e6f2ff', '#10204c', sh * 0.6), x + w / 2, y - w * 0.42 - 1, x + w / 2 + e * (w / 2 + 2), y, 2); for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) if (hash(i * 3 + a, b + seed) % 3) R(g, F.mix('#ffd680', '#10204c', sh * 0.4), x + 3 + a * (w - 8), y + 4 + b * 7, 3, 4); } };
    roofs(26, 142, 0.9, 0.62, 3);
    /* boots, legs, the orange vest */
    cap([42, 128, 74, 146, 122, 138], 21, 26, '#3a58b8', '#5f7ee0', '#24357c'); cap([54, 118, 104, 122, 186, 124], 20, 34, '#4a62bc', '#7c9cf0', '#2c4394'); for (let i = 0; i < 9; i++) F.line(g, '#34509f', 76 + i * 13, 101 - i * 1.4, 73 + i * 13, 136, 1);
    for (const [x, y] of [[52, 112], [42, 128]]) { cap([x, y - 16, x + 2, y, x - 1, y + 18], 12, 13, '#d8443e', '#ff8478', '#8c2832'); cap([x + 8, y - 8, x + 16, y - 7, x + 24, y - 6], 13, 14, '#d8443e', '#ff8478', '#8c2832'); F.oval(g, O, x + 30, y - 6, 6, 17); F.oval(g, '#f4ecdc', x + 30, y - 6, 5, 16); F.oval(g, '#c4b4a8', x + 32, y - 6, 3, 13); for (let k = -28; k < 32; k++) { const w = 4 - (k < -24 || k > 27 ? 2 : 0); R(g, O, x - 16 - w + (k > 18 ? 1 : 0), y + k, 1, 1); R(g, (k + 60) % 7 < 4 ? '#5a3040' : '#7c4858', x - 15 - w + (k > 18 ? 1 : 0), y + k, w + 3, 1); } }
    const top = (x) => 92 - 20 * Math.sin(clamp((x - 160) / 160, 0, 1) * 3.14) - 6 * Math.sin((x - 160) / 60 * 1.6); for (let x = 158; x < 322; x++) { const t = Math.round(top(x) + 30 * Math.pow(Math.abs((x - 240) / 82), 8)), e = Math.abs((x - 240) / 82); R(g, O, x, t - 1, 1, 90); for (let y = t; y < 175; y++) { const v = (y - t) / 84, q = (y - t) % 21, b = x > 188 && x < 200 || x > 284 && x < 296; let c = b ? (x % 48 < 2 || x % 48 > 45 ? '#ffe45c' : (x + y) % 3 ? '#d4deec' : '#ffffff') : q < 1 ? '#b05a24' : v < 0.16 ? '#ffb868' : '#f58a2e'; c = F.mix(c, '#1c1c50', clamp((v - 0.25) * 0.8 + Math.pow(e, 6) * 0.4, 0, 0.8)); R(g, c, x, y, 1, 1); } if (Math.sin(x / 7) > -0.3) R(g, '#ffffff', x, t - 1, 1, 2 + (hash(x >> 2, 3) % 3)); }
    for (let x = 202; x < 283; x++) R(g, x % 3 ? '#dce8fc' : '#5a6890', x, Math.round(top(x)) + 32, 1, 2); F.disc(g, O, 268, 118, 6); F.disc(g, '#c8d8f4', 268, 118, 5); R(g, '#c8d8f4', 257, 113, 10, 4); F.line(g, '#e8504a', 272, 113, 306, 96, 1);
    /* the scarf, the arm that is a pillow, the head */
    for (let x = 306; x < 336; x++) { const t = 86 + Math.round(5 * Math.sin((x - 306) / 9)); for (let y = t; y < 160; y++) R(g, F.mix(((x + (y >> 1)) >> 3) % 2 ? '#38b0a0' : '#f4ecdc', '#1c1c50', clamp((y - 100) / 110, 0, 0.7)), x, y, 1, 1); R(g, O, x, t - 1, 1, 1); }
    cap([300, 116, 306, 172, 352, 160], 17, 14, '#4a62bc', '#7c9cf0', '#2c4394'); cap([346, 162, 380, 168, 414, 152], 14, 11, '#4a62bc', '#7c9cf0', '#2c4394'); R(g, O, 409, 141, 6, 21); R(g, '#f4ecdc', 410, 142, 4, 19); cap([418, 150, 424, 150, 428, 144], 8, 5, '#e8505a', '#ff8c84', '#a83448');
    const cx = 368; F.oval(g, O, cx, 118, 44, 36); F.oval(g, '#2f469c', cx, 118, 43, 35); F.oval(g, '#4058b0', cx - 2, 116, 40, 32); F.oval(g, '#5574d8', cx - 11, 110, 24, 16); for (const s of [-1, 1]) { F.oval(g, '#9a70c8', cx + s * 26 - 1, 128, 8, 4); for (let i = -8; i <= 8; i++) R(g, '#141a4c', cx + s * 16 + i, 116 + Math.round(4 * (1 - i * i / 64)), 1, 2); for (const i of [-7, 0, 7]) R(g, '#141a4c', cx + s * 16 + i, 119 + (i ? 0 : 3), 1, 3); R(g, '#24327c', cx + s * 16 - 6, 106, 12, 2); }
    F.oval(g, '#2a4096', cx, 126, 5, 3); F.oval(g, '#7c9cf0', cx - 1, 125, 4, 2); F.oval(g, '#141a4c', cx, 138, 7, 4); F.oval(g, '#6a3464', cx, 139, 5, 2); for (const f of FRECK) R(g, '#d8f0ff', cx + f[0] * 0.2, 118 + f[1] * 0.2, 1, 1);
    for (let y = 56; y < 98; y++) { const w = Math.round(40 * Math.sqrt(Math.max(0, 1 - Math.pow((98 - y) / 43, 2)))); for (let x = -w; x < w; x++) { const st = Math.floor((y - 56) / 9) % 2, k = Math.abs(((Math.round(x * (1 + (98 - y) / 160)) % 5) + 5) % 5); R(g, F.mix(st ? '#f4ecdc' : '#38b0a0', '#1c1c50', (k < 1 ? 0.35 : 0) + clamp(x / 90, 0, 0.4)), cx + x, y, 1, 1); } R(g, O, cx - w - 1, y, 1, 1); R(g, O, cx + w, y, 1, 1); }
    for (let x = -46; x < 46; x++) { const e = Math.abs(x) > 42 ? 3 : 0; R(g, O, cx + x, 90 + e, 1, 15 - e * 2); R(g, F.mix(x % 4 ? '#f0685c' : '#a83c48', '#1c1c50', clamp(x / 100, 0, 0.4)), cx + x, 91 + e, 1, 13 - e * 2); if (x % 4) R(g, '#ffa89c', cx + x, 92 + e, 1, 3); }
    /* three small ones in the crook of the arm */
    for (let i = 0; i < 3; i++) { const x = 306 + i * 8, y = 87 + (i === 1 ? 3 : 0); R(g, O, x - 1, y - 4, 9, 6); R(g, ['#e8605a', '#f0b040', '#4cb884'][i], x + 2, y - 3, 5, 4); R(g, '#4a64c0', x, y - 3, 3, 3); R(g, HAT[i], x, y - 5, 3, 2); }
    roofs(21, 176, 1.15, 0.42, 11); roofs(17, 206, 1.5, 0.56, 23); roofs(14, 246, 1.9, 0.68, 31); roofs(12, 292, 2.3, 0.78, 41);
  }, true);
  function far(M, g, ox, y0, H0, cy, sL, sR) {
    const S = M.s, F0 = S.pan, b = B(), P = b.P, z = sm(F0.t / 130) * (1 - sm((F0.t - 330) / 50)); if (z <= 0) return; const q = (sR - sL) / 432, a = clamp(z * 9, 0, 1), e = Math.pow(5 / q, 1 - z) * q, br = Math.sin(S.t / 34) * 1.3, ax = 368, ay = 56, u = 1 - Math.pow(1 - z, 1.6), X = (P.x + 5 - ox) * (1 - u) + ((sL + sR) / 2 + (ax - 216) * q) * u, Y = (P.y + 18) * (1 - u) + (cy + 118 - 46 * q) * u;
    g.globalAlpha = a; const k = g.createLinearGradient(0, y0, 0, y0 + H0); ['#030716', '#082844', '#0e4a68', '#1c5478'].forEach((c, i) => k.addColorStop(i / 3, c)); g.fillStyle = k; g.fillRect(0, y0, b.W, H0); for (let i = 0; i < 110; i++) R(g, i % 7 ? '#8fb0e8' : '#ffffff', hash(i, 61) % b.W, y0 + hash(i, 67) % Math.max(1, H0 - 90), 1, 1);
    const c = sleeper(), tx = X - ax * e, ty = Y - ay * e, h = c.height; g.drawImage(c, 0, 0, 432, 100, tx, ty - br * e, 432 * e, (100 + br) * e); g.drawImage(c, 0, 100, 432, h - 100, tx, ty + 100 * e, 432 * e, (h - 100) * e); R(g, '#0c1c40', 0, ty + h * e - 1, b.W, H0);
    for (let i = 0; i < 3; i++) { const v = (S.t / 100 + i / 3) % 1; g.globalAlpha = a * 0.5 * Math.sin(v * 3.14); F.disc(g, '#d8f4f0', X - (6 + v * 26) * e, Y + (84 - v * 10) * e, (1.5 + v * 5) * e); }
    if (z > 0.35) { g.globalAlpha = clamp((z - 0.35) * 6, 0, 1); const y = Y - br * e; b.glowDisc(X, y - 5, 14, 'rgba(255,240,190,.9)', 0.9); R(g, '#2a1c28', X - 1, y - 6, 3, 2); R(g, '#e8404a', X - 1, y - 4, 3, 4); R(g, '#ffd8b0', X, y - 5, 1, 1); R(g, '#e8eef4', X - 6, y - 3, 4, 3); R(g, '#8fe8ff', X - 7, y - 5, 1, 2); } else if (b.kid) { const w = 1 - z * 1.7; g.globalAlpha = 1; g.save(); g.translate(X, Y - br * e * clamp(z * 9, 0, 1)); g.scale(w, w); g.translate(-(P.x + 5 - ox), -(P.y + 18)); b.kid(); g.restore(); } g.globalAlpha = 1;
  }
  KinanLevels.register({
    id: 'lab-w20-8', world: 0, name: 'ONE IS AWAKE', theme: 500, up: UP, song: 'space',
    spawn: { col: 3, row: 9 },
    areas: [{
      id: 'moon', name: 'ONE IS AWAKE', cols: W, heights: Array.from({ length: W }, (q, c) => (c < 14 ? 160 : null)),
      solid: [], candles: C, tiles: {}, goldenCandle: { col: 340, row: 5 },
      moon: {
        cues: CUES, len: 300, hue: 'teal', same: 1, sameRow: 10,
        finds: [['pots', 6, 9], ['antenna', 9, 9], ['vane', 34, 9], ['birdhouse', 47, 9], ['dish', 58, 9], ['snowman', 105, 4], ['antenna', 137, 6], ['owl', 146, 5, { v: 1, mute: 1 }], ['owl', 157, 4, { v: 2, mute: 1 }]],
        yellow: { col: 149, from: 100, to: 249, text: 'I\'m whispering. Everybody here\'s asleep. I\'m not.' },
        hints: []
      },
      talk: talk,
      goal: { col: 273, row: -11 }
    }]
  });
})();
