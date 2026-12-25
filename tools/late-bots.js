/* THE CHECKS OF THE BOSSES OF WORLDS 12 TO 15 (index.html, "THE BOSSES OF WORLDS 12 TO 15"): put into the page with ?devtools=1 by app/tests/e2e/late-bosses.spec.ts and
   tools/s2-sweep.mjs. window.X: load a level, step the game a frame at a time with nothing but the keys a player has. window.BOTS: for every fight what a good player does,
   from what can be seen on the screen. window.TOWERS and CLIMB: the way up each castle's tower, from foothold to foothold. Not part of the game (never loaded by index.html) */
window.X = (() => {
  const K = window.__k11; let W = null;
  const w = () => (W = K.petWorld()), I = () => w().input;
  const X = {
    level(id, tough) { K.storyStop(); if (tough) K.tough(tough); K.playLevel(id); K.freeze(true); K.storyStop(); K.clearFoes(); X.B0(); },
    B0() { return w().L.s2.bosses[0]; }, B() { return X.B0(); }, F() { return X.B0().lb; },
    /* straight to the top of the tower, standing where the climb ends */
    top(x) { const B = X.B(); B.state = 'rise'; B.tideY = B.stopY; const P = w().P; K.place(x == null ? B.x0 + 20 : x, B.summitY - P.h); for (let i = 0; i < 3; i++) X.step({}); },
    fort() { const B = X.B(); K.place(B.x0 + 2 * 16, B.floorY - w().P.h); for (let i = 0; i < 3; i++) X.step({}); },
    keys(k) { const i = I(); i.left = !!k.left; i.right = !!k.right; i.up = !!k.up; i.down = !!k.down; if (k.jump && !X.pj) i.jumpBuf = 8; X.pj = !!k.jump; i.jump = !!k.jump; if (k.kick && !X.pk) i.fireBuf = 10; X.pk = !!k.kick; i.fireHeld = !!k.kick; if (k.down && !X.pd && !w().P.onGround) i.slamBuf = 6; X.pd = !!k.down; },
    step(k) { X.keys(k || {}); K.freeze2 ? 0 : 0; w().update(1 / 60); },
    /* bot(ctx) gives keys; runs until done(ctx) or n frames */
    run(bot, n, o) { K.freeze(false); try { return X.run2(bot, n, o); } finally { K.freeze(true); } },
    run2(bot, n, o) { o = o || {}; const log = []; let f = 0, last = ''; const hp0 = w().P.hp; X.lost = X.lost || 0; let hp = hp0, dead = 0;
      for (; f < n; f++) { const q = w(), B = X.B(), F = B.lb || {}; const c = { P: q.P, L: q.L, B, F, T: 16, solid: q.solid, tileAt: q.tileAt, f, cx: q.P.x + q.P.w / 2, feet: q.P.y + q.P.h };
        X.step(bot(c)); const P = w().P; if (P.hp < hp) { log.push([f, 'hurt', F.last || F.st, F.st, Math.round(P.x), Math.round(P.y), B.hits]); X.lost += hp - P.hp; } if (P.dead && !X.wd) { dead++; log.push([f, 'DEAD']); } X.wd = P.dead; hp = P.hp;
        if (o.log && F.st !== last) { log.push([f, F.st, B.hits]); last = F.st; }
        if (B.state === 'friend' && !o.on || o.stop && o.stop(B)) break; }
      return { f, sec: Math.round(f / 6) / 10, state: X.B().state, hits: X.B().hits, dead, hp: w().P.hp, log }; },
    draw() { K.drawOnce(); }
  };
  return X;
})();
// policies: what a good player does, from what can be seen on the screen
const clampTo = (v, a, b) => Math.max(a, Math.min(b, v));
window.BOTS = {
  frog(o) { let jh = 0; o = o || {}; return (c) => {
    const { P, B, F } = c, k = {}, fl = F.floor, cx = c.cx, D = F.dir, st = F.st; const jump = () => { if (P.onGround) jh = 14; };
    const bank = cx < (F.w0 + F.w1) / 2 ? 0 : 1, safe = (s) => (s ? F.w1 + 14 : F.w0 - 16);
    const go = (x, tol) => { if (cx < x - (tol || 4)) k.right = 1; else if (cx > x + (tol || 4)) k.left = 1; };
    const over = () => { /* hop from pad to pad when walking on the water row */ if (P.onGround && P.y + P.h < fl + 8) { const d = k.right ? 1 : k.left ? -1 : 0; if (d) { const ahead = cx + d * 12; const onPad = F.pads.some((m) => ahead > m.x + 2 && ahead < m.x + m.w - 2) || ahead < F.w0 || ahead > F.w1; if (!onPad) jump(); } } };
    if (st === 'stuck') {
      const top = fl - (F.band ? 8 : 18), onT = P.onGround && Math.abs(c.feet - top) < 4; const d = F.x - cx;
      if (Math.abs(d) > 40) { go(F.x); if (P.onGround && !onT) jump(); } else { go(F.x, 5); if (P.onGround) jump(); }
    } else if ((st === 'aim' && F.t < 22 || st === 'lick') && !F.band) { if (P.onGround) k.down = 1; else { const m = safe(bank); if (cx > F.w0 && cx < F.w1) { const pd = F.pads.slice().sort((a, b) => Math.abs(a.x + 19 - cx) - Math.abs(b.x + 19 - cx))[0]; go(pd.x + 19); } else go(m); } }
    else if (st === 'aim' && F.band) { go(safe(bank)); if (F.t <= 1) jump(); over(); }
    else if (st === 'lick' && F.band) { if (P.onGround) jump(); }
    else {
      const far = st === 'crouch' || st === 'air' ? 1 - F.to : F.side ? 0 : 1; go(safe(far), 6); over();
      const w = F.waves.find((v) => Math.abs(v.x - cx) < 34 && Math.sign(cx - v.x) === Math.sign(v.v)); if (w) jump();
    }
    if (jh > 0) { k.jump = 1; jh--; } return k; }; },
  samurai() { let jh = 0; return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st, mid = (F.lo + F.hi) / 2; const go = (x, tol) => { if (cx < x - tol) k.right = 1; else if (cx > x + tol) k.left = 1; else return true; return false; };
    if (P.s2bar) { if (st !== 'gather' && st !== 'storm') k.down = 1; return k; }
    if (st === 'draw' || st === 'dash') { if (F.line === 'high') { if (st === 'dash' || F.t < 24) k.down = 1; } else if (P.onGround && (st === 'draw' ? F.t <= 3 : F.n < 2)) jh = 14; }
    else if (st === 'gather') { if (go(clampTo(cx, F.bar.x0 + 16, F.bar.x1 - 16), 6) && P.onGround && F.t < 60) jh = 16; }
    else if (st === 'bow') k.down = 1; else if (st === 'storm') { if (P.onGround) jh = 16; }
    else go(mid + (F.side ? -40 : 40), 20);
    if (jh > 0) { k.jump = 1; jh--; } return k; }; },
  iguana() { let jh = 0, kh = 0; return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st; const go = (x, tol) => { if (cx < x - tol) k.right = 1; else if (cx > x + tol) k.left = 1; else return true; return false; };
    const hot = F.vents.filter((v) => v.hot || v.fire), near = (x) => hot.some((v) => Math.abs(v.x - x) < 24), b = F.balls.filter((q) => !q.back).sort((p, q) => Math.abs(p.x - cx) - Math.abs(q.x - cx))[0];
    if (kh > 0) { kh--; if (kh > 6) k.kick = 1; }
    if (b) { const d = b.x - cx, s = Math.sign(d); if (Math.abs(d) < 70 && P.face !== s) { if (s > 0) k.right = 1; else k.left = 1; } if (Math.abs(d) < 34 && b.y > P.y - 12 && P.face === s && !kh) { kh = 12; k.kick = 1; } return k; }
    /* off a vent that glows, and between two of them */
    const gaps = [F.lo + 14, ...F.vents.slice(0, 3).map((v, i) => (v.x + F.vents[i + 1].x) / 2), F.hi - 14].filter((x) => Math.abs(x - F.x) > 60 || !F.up); const g = gaps.sort((p, q) => Math.abs(p - cx) - Math.abs(q - cx))[0]; if (g != null) go(g, 5);
    if (jh > 0) { k.jump = 1; jh--; } return k; }; },
  gargoyle() { let jh = 0; return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st; const go = (x, tol) => { if (cx < x - tol) k.right = 1; else if (cx > x + tol) k.left = 1; else return true; return false; };
    if (st === 'rest' || !P.onGround && P.y + P.h < F.floor - 40 && st !== 'aim' && st !== 'dive') {   /* up on the wind beside his perch, over him, let go */
      const w = F.side ? F.lo + 18.5 * 16 : F.lo + 5.5 * 16; if (st !== 'rest') return k;
      if (P.onGround) { if (go(w, 10)) k.jump = 1; return k; }
      k.jump = 1; if (c.feet < F.y - 52) { go(F.x, 5); if (Math.abs(cx - F.x) < 12) k.jump = 0; } else if (Math.abs(cx - w) > 14) go(w, 6); return k;
    }
    const bad = []; if (st === 'aim' || st === 'dive') bad.push([F.mx, 58]); for (const d of F.drops) bad.push([d.x, 22]);
    const ok = (x) => bad.every(([b, w]) => Math.abs(x - b) > w); if (!ok(cx)) { let best = null; for (let x = F.lo + 14; x < F.hi - 14; x += 6) if (ok(x) && (best == null || Math.abs(x - cx) < Math.abs(best - cx))) best = x; if (best != null) go(best, 3); }
    return k; }; },
  monkey() { return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st; const go = (x, tol) => { if (cx < x - tol) k.right = 1; else if (cx > x + tol) k.left = 1; else return true; return false; };
    if (st === 'aim' && F.t < 14 || st === 'swing') { k.down = 1; return k; }
    if (st === 'pick' && !F.fly.length) { const x = F.bs[F.on].x; if (P.onGround) { if (Math.abs(cx - x) < 24) go(x + (cx < x ? -36 : 36), 2); else if (go(x + (cx < x ? -36 : 36), 6)) k.jump = 1; } else { go(x, 3); k.jump = P.vy < 0 ? 1 : 0; } return k; }
    const ok = (x) => F.fly.every((m) => Math.abs(x - m.x1) > 24); if (!ok(cx)) { let best = null; for (let x = F.lo + 14; x < F.hi - 14; x += 6) if (ok(x) && (best == null || Math.abs(x - cx) < Math.abs(best - cx))) best = x; if (best != null) go(best, 3); }
    return k; }; },
  snowmonkey(timid) { return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st; const go = (x, tol) => { if (cx < x - tol) k.right = 1; else if (cx > x + tol) k.left = 1; else return true; return false; }, side = (x) => (x < F.mid ? 0 : 1);
    if (P.s2bar) { const to = F.in >= 0 ? side(F.x) : side(cx), J = F.jet, x = J ? J.x : 0; if (J && J.n < J.w + 44 && Math.abs(cx - x) > 18 && (to ? x > cx : x < cx) && Math.abs(cx - x) < 40 && (timid || J.n + (Math.abs(cx - x) + 24) / 1.7 > J.w)) return k; k[to ? 'right' : 'left'] = 1; return k; }
    const bad = F.fly.map((m) => [m.x1, 24]), ok = (x) => bad.every(([b, w]) => Math.abs(x - b) > w) && (x < F.p0 - 8 || x > F.p1 + 8);
    if ((st === 'hide' || st === 'up') && !F.fly.length) {
      if (side(cx) !== side(F.x)) { if (!P.onGround) { k[side(F.x) ? 'right' : 'left'] = 1; return k; } if (go(side(cx) ? F.p1 + 14 : F.p0 - 14, 5)) k.jump = 1; return k; }
      if (st === 'up') { const sx = F.x + (cx < F.x ? -34 : 34); if (!P.onGround) { go(F.x, 3); k.jump = P.vy < 0 ? 1 : 0; } else if (go(sx, 8)) k.jump = 1; return k; }
      if (P.onGround) go(F.x + (side(F.x) ? (F.x > F.hi - 60 ? -40 : 40) : (F.x < F.lo + 60 ? 40 : -40)), 6); return k;
    }
    if (!ok(cx)) { let best = null; for (let x = F.lo + 12; x < F.hi - 12; x += 6) if (ok(x) && side(x) === side(cx) && (best == null || Math.abs(x - cx) < Math.abs(best - cx))) best = x; if (best != null) go(best, 3); }
    return k; }; },
  axolotl(timid) { let kt = 0; return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st, gap = (x) => F.can.find((q) => q.lv > 0.3 && x > q.x0 - 7 && x < q.x1 + 7); const go = (x, tol) => { const d = cx < x - tol ? 1 : cx > x + tol ? -1 : 0; if (!d) return true; k[d > 0 ? 'right' : 'left'] = 1; if (P.onGround && (gap(cx + d * 12) || F.can.some((q) => q.lv <= 0.3 && (cx > q.x0 && cx < q.x1 ? cx + d * 20 > q.x1 || cx + d * 20 < q.x0 : false)))) k.jump = 1; if (!P.onGround && P.vy < 0) k.jump = 1; return false; };
    if (kt > 0) kt--; if (st === 'aim' || st === 'leap') { const u = st === 'leap' ? F.n : -F.t, m = (F.can[F.a].x + F.can[F.b].x) / 2; if (!P.onGround) { k.jump = P.vy < 0 ? 1 : 0; return k; } const a = F.can[F.a].x, b = F.can[F.b].x, at = (cx - a) / (b - a) * 47 - 19;   /* when he comes by, less the way up */ if (Math.abs(cx - m) < 60 && u >= at && u < at + 14) k.jump = 1; return k; }
    if (st === 'rest' && !F.fly.length && !(timid && F.n < 70)) { const x = F.can[F.k].sx - 20; if (go(x, 4)) { if (P.face < 0) k.right = 1; else if (P.onGround && !kt) { k.kick = 1; kt = 30; } } return k; }
    if (st === 'stuck' || st === 'drain') { const cn = F.can[F.k], sx = cn.x0 - 12; if (P.onGround && P.y + P.h > F.floor + 4) { k[cx < F.x ? 'left' : 'right'] = 1; k.jump = 1; return k; } if (st === 'drain') { go(sx, 4); return k; } if (P.onGround) { if (go(sx, 6)) { k.jump = 1; k.right = 1; } } else { k[cx < F.x - 3 ? 'right' : cx > F.x + 3 ? 'left' : 'none'] = 1; k.jump = P.vy < 0 ? 1 : 0; } return k; }
    const ok = (x) => F.fly.every((m) => Math.abs(x - m.x1) > 24) && !gap(x); if (!ok(cx) || !P.onGround) { let best = null; for (let x = F.lo + 10; x < F.hi - 10; x += 5) if (ok(x) && (best == null || Math.abs(x - cx) < Math.abs(best - cx))) best = x; if (best != null) go(best, 3); }
    return k; }; },
  pigeon(timid) { let kt = 0; return (c) => {
    const { P, F } = c, k = {}, cx = c.cx, st = F.st; const go = (x, tol) => { if (cx < x - tol) k.right = 1; else if (cx > x + tol) k.left = 1; else return true; return false; };
    if (kt > 0) kt--; const b = F.birds.find((q) => (q.d > 0 ? cx > q.x : cx < q.x) && Math.abs(q.x - cx) < 52); if (b && P.onGround) k.jump = 1; if (!P.onGround && P.vy < 0) k.jump = 1;
    if (st === 'puff' || st === 'shot') { if (Math.abs(cx - F.mx) < 34) { const l = F.mx - 40 > F.lo + 8, r = F.mx + 40 < F.hi - 8, d = !l ? 1 : !r ? -1 : F.st === 'puff' && Math.abs(F.ch[F.k] - F.mx) > 20 ? (F.ch[F.k] > F.mx ? -1 : 1) : cx < F.mx ? -1 : 1; k[d > 0 ? 'right' : 'left'] = 1; } return k; }
    if (st === 'perch' && !(timid && F.n < 90)) { const q = cx < (F.lo + F.hi) / 2 ? 0 : 1, x = F.bk[q] + (q ? -20 : 20); if (go(x, 4)) { if ((P.face > 0) !== !!q) k[q ? 'right' : 'left'] = 1; else if (!kt) { k.kick = 1; kt = 30; } } return k; }
    if (st === 'peck' || st === 'fly' && F.then === 'crumbs') { if (!P.onGround) { k[cx < F.x - 3 ? 'right' : cx > F.x + 3 ? 'left' : 'none'] = 1; return k; } const s = cx < F.x ? -1 : 1; if (go(F.x + s * 38, 5) && st === 'peck') { k.jump = 1; k[s < 0 ? 'right' : 'left'] = 1; } return k; }
    return k; }; },
  idle() { return () => ({}); }
};
/* a climb by waypoints: ['walk', k] ['up', k, row] (ladder or vine) ['hop', k, row] ['bar', k0, k1] ... ; k: columns from the tower's left wall */
window.CLIMB = (steps, o) => { let i = 0, jh = 0, wait = 0, tr = [], t0 = 0; o = o || {}; const f = (c) => {
  const { P, B } = c, k = {}, X0 = B.x0, s = steps[i], cx = c.cx, x = s ? X0 + s[1] * 16 + 8 : 0; f.i = i; if (!s) return k; t0++;
  const go = (tol) => { const px = cx + (P.onGround ? P.vx * 3.2 : 0); if (Math.abs(cx - x) <= tol) return true; if (px < x - tol) k.right = 1; else if (px > x + tol) k.left = 1; return false; }; const next = () => { tr.push([i, t0]); i++; wait = 0; };
  if (o.slow && (c.f % o.slow[0]) < o.slow[1]) return k;
  if (s[0] === 'walk') { if (go(5)) next(); }
  else if (s[0] === 'up') { const r = s[2] * 16; if (c.feet <= r + 1 && P.onGround) { next(); return k; } if (go(3) || P.s2climb) { k.left = k.right = 0; k.up = 1; } }
  else if (s[0] === 'hop') { const r = s[2] * 16; if (P.onGround && Math.abs(c.feet - r) < 3 && Math.abs(cx - x) < (s[3] || 14)) { next(); return k; } go(4); if (P.onGround && c.feet > r + 3 && Math.abs(cx - x) < (s[4] || 60)) jh = 16; else if (P.onGround && Math.abs(c.feet - r) < 3 && !c.solid(Math.floor((cx + (k.right ? 14 : -14)) / 16), Math.floor((c.feet + 4) / 16)) && c.tileAt(Math.floor((cx + (k.right ? 14 : -14)) / 16), Math.floor((c.feet + 4) / 16)) !== 7) jh = 16; if (jh > 0) { k.jump = 1; jh--; } }
  else if (s[0] === 'kick') { if (go(4)) next(); else if (P.onGround && Math.abs(P.vx) < 0.2 && t0 % 30 < 6) k.kick = 1; }   /* ['kick', k]: walk to k, through the boards in the way */
  else if (s[0] === 'wind') {   /* ['wind', k, row, k2]: ride the wind at k up over the floor at row, glide to k2 */
    const r = s[2] * 16, x2 = X0 + s[3] * 16 + 8; if (P.onGround && c.feet <= r + 3) { next(); return k; } if (P.onGround) { if (go(10)) { k.jump = 1; } return k; }
    k.jump = 1; if (c.feet < r - 14) { if (cx < x2 - 4) k.right = 1; else if (cx > x2 + 4) k.left = 1; if (Math.abs(cx - x2) < 20) k.jump = 0; } else go(8); }
  else if (s[0] === 'rope') {   /* ['rope', k, row, k2]: up the rope at k to over the floor at row, swing towards k2 and let go */
    const r = s[2] * 16, x2 = X0 + s[3] * 16 + 8, R = P.s2rope;
    if (!R) { if (P.onGround && c.feet <= r + 1) { next(); return k; } if (P.onGround) { if (go(5)) jh = 14; } else if (wait) { if (cx < x2) k.right = 1; else k.left = 1; } if (jh > 0) { k.jump = 1; jh--; } }
    else { wait = 1; const d = x2 > cx ? 1 : -1; if (R.r > 60 && P.y > r - 74) k.up = 1; else { const w = R.om > 0 ? 1 : -1; if (w > 0) k.right = 1; else k.left = 1; const out = Math.sin(R.th) * R.r * Math.sign(x2 - R.ax); if (out > 26 && w === Math.sign(x2 - R.ax) && P.y + 16 < r - 6) { k.jump = 1; } } } }
  else if (s[0] === 'bar') {   /* ['bar', k0, k1, row]: jump up into the bars at k0, hand over hand to k1 */
    const x1 = X0 + s[2] * 16 + 8, d = x1 > x ? 1 : -1; if (P.onGround && (cx - x1) * d > -14 && c.feet <= s[3] * 16 + 4) { next(); return k; }
    if (P.s2bar) { wait = 1; if (d > 0) k.right = 1; else k.left = 1; } else if (!wait) { if (go(5) && P.onGround) jh = 12; if (jh > 0) { k.jump = 1; jh--; } } else { if (d > 0) k.right = 1; else k.left = 1; if (P.onGround && c.feet > s[3] * 16 + 8) wait = 0; } }
  else if (s[0] === 'fn') { const r = s[2](c, k, x, go); if (r === true) next(); else return r || k; }
  return k; }; f.tr = tr; return f; };
window.TOWERS = {
  old: [['walk', 24], ['up', 24, 6], ['walk', 3], ['up', 3, 0], ['walk', 24], ['up', 24, -6], ['walk', 3], ['up', 3, -12], ['walk', 24], ['up', 24, -18], ['walk', 3], ['up', 3, -24]],
  samurai: [['up', 25, 6], ['rope', 13, 0, 8], ['up', 2, -6], ['bar', 6, 23, -6], ['hop', 25, -9], ['hop', 21, -12], ['rope', 13, -18, 8], ['up', 1, -24]],
  iguana: [['hop', 17, 9], ['hop', 22, 6], ['hop', 20, 3], ['hop', 17, 0], ['kick', 10], ['hop', 5, -3], ['hop', 6, -6], ['kick', 18], ['hop', 22, -9], ['hop', 21, -12], ['hop', 18, -15], ['hop', 15, -18], ['hop', 9, -21], ['up', 1, -24]],
  gargoyle: [['wind', 21, 3, 17], ['wind', 4, -6, 9], ['wind', 22, -15, 18], ['up', 1, -24]],
  frog: [['up', 25, 6], ['walk', 3], ['hop', 2, 3], ['hop', 3, 0], ['walk', 25], ['up', 25, -6], ['hop', 4, -6], ['hop', 2, -9], ['hop', 3, -12], ['up', 25, -18], ['up', 1, -24]]
};
