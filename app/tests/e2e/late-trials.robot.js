/* The robot of late-trials.spec.ts and of the level specs of Worlds 8 to 11: somebody who KNOWS each level's one real test (`trial: { from, to }` in the level
   file). It only presses the real keys (the keydown and keyup events the game listens to) and steps the real game frame by frame (window.__k11, ?devtools=1).
   How it knows: it stands still for a moment, thinks a few jumps ahead in the running game (tries them, puts everything back as it was), and then plays the
   way that worked. Nothing is placed, no wall or fall is skipped: what it cannot do with the keys, it does not do. */
window.__trials = () => {
  const K = window.__k11, T = 16, W = () => K.petWorld(), held = {};
  const NAME = { ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', Space: ' ', KeyX: 'x' };
  const key = (code, on) => { if (!!held[code] === !!on) return; held[code] = !!on; window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: NAME[code], bubbles: true })); };
  const free = () => { for (const c in NAME) key(c, false); };
  const R = { frames: 0, tries: 0, key, free };
  const step = () => { K.step(1); R.frames++; };
  /* ---- everything that moves, kept and put back ---- */
  const flat = (o) => { const q = {}; for (const k in o) { const v = o[k]; if (v === null || typeof v !== 'object' && typeof v !== 'function') q[k] = v; } return q; };
  const keep = (o) => ({ o, q: flat(o), k: Object.keys(o) });
  const back = (s) => { for (const k of Object.keys(s.o)) if (s.k.indexOf(k) < 0) delete s.o[k]; Object.assign(s.o, s.q); };
  const snap = () => {
    const w = W(), { P, L } = w, tw = L.tw, list = [keep(L), keep(w.input)], add = (a) => { for (const o of a || []) if (o && typeof o === 'object') list.push(keep(o)); };
    if (tw) { list.push(keep(tw)); add(tw.movers); add(tw.pairs); add(tw.fws); add(tw.curts); add(tw.hands); if (tw.c11) { list.push(keep(tw.c11)); add(tw.c11.lasers); add(tw.c11.glass); add(tw.c11.studs); for (const s of tw.c11.studs) add(s.bricks); if (tw.c11.wand) list.push(keep(tw.c11.wand)); } }
    if (L.s2) list.push(keep(L.s2)); add(w.candles); add(w.items); add(w.foes);
    const pk = Object.assign({}, P); for (const k of ['s2rope', 's2fling', 'zip', 'slam']) if (pk[k] && typeof pk[k] === 'object') pk[k] = Object.assign({}, pk[k]);
    return { L, P, list, pk, g: L.g.slice ? L.g.slice() : null, frame: w.frame, swAt: tw && Object.assign({}, tw.swAt), gifts: Object.assign({}, L.gifts), foes: w.foes.slice(), items: w.items.slice(), held: Object.assign({}, held) };
  };
  const restore = (s) => {
    const w = W(), P = s.P; free(); for (const q of s.list) back(q);
    for (const k of Object.keys(P)) if (!(k in s.pk)) delete P[k]; Object.assign(P, s.pk); for (const k of ['s2rope', 's2fling', 'zip', 'slam']) if (P[k] && typeof P[k] === 'object') P[k] = Object.assign({}, P[k]);
    for (let i = 0; i < s.g.length; i++) if (s.L.g[i] !== s.g[i]) s.L.g[i] = s.g[i];
    s.L.gifts = Object.assign({}, s.gifts); w.foes.length = 0; for (const f of s.foes) w.foes.push(f); w.items.length = 0; for (const f of s.items) w.items.push(f);
    w.setFrame(s.frame); for (const c in s.held) key(c, s.held[c]); if (!s.held.Space) w.input.jumpBuf = 0;
  };
  /* ---- what hands can do: each is a small plan [name, a, b, c] ---- */
  const lost = (f0, h0) => { const { P, L } = W(); return P.dead || (L.falls || 0) > f0 || P.hp < h0; };
  const go = (d) => { key('ArrowLeft', d < 0); key('ArrowRight', d > 0); };
  const DO = {
    wait: (n) => { go(0); key('Space', false); for (let i = 0; i < n; i++) step(); },
    walk: (d, n) => { key('Space', false); for (let i = 0; i < n; i++) { go(d); step(); const P = W().P; if (P.s2bar || P.s2rope || P.zip) break; } go(0); },
    /* jump: which way, how long JUMP is held, how long the way is held in the air (then against it a little, to stop) */
    jump: (d, hold, steer) => {
      const f0 = W().L.falls || 0; key('Space', false); go(d); key('Space', true);
      for (let i = 0; i < 190; i++) { if (i === hold) key('Space', false); if (i === steer) go(0); step(); const { P, L } = W(); if (P.dead || (L.falls || 0) > f0 || P.s2rope || P.s2bar || P.zip || (i > 6 && P.onGround)) break; }
      key('Space', false); go(0);
    },
    /* on a rope: press with the swing till it is `big`, let go on the way out */
    swing: (big, out) => {
      key('Space', false); for (let i = 0; i < 900; i++) { const r = W().P.s2rope; if (!r) break; if (r.t > 6 && r.om > 0 && r.big && r.th > out) { key('Space', true); step(); key('Space', false); break; } if (r.th < -big) r.big = true; go(r.om >= 0 ? 1 : -1); step(); }
      key('ArrowLeft', false); key('ArrowRight', true); const f0 = W().L.falls || 0; for (let i = 0; i < 150; i++) { const { P, L } = W(); if (P.dead || (L.falls || 0) > f0 || P.s2rope || P.s2bar || (i > 3 && P.onGround)) break; step(); } go(0);
    },
    bar: () => { key('Space', false); const f0 = W().L.falls || 0; for (let i = 0; i < 600; i++) { const { P, L } = W(); if (P.dead || (L.falls || 0) > f0 || (!P.s2bar && P.onGround)) break; go(1); step(); } go(0); }
  };
  R.act = (a) => DO[a[0]](a[1], a[2], a[3]);
  const MOVES = [['walk', 1, 6], ['walk', 1, 18], ['jump', 1, 30, 999], ['jump', 1, 12, 999], ['jump', 1, 4, 999], ['jump', 1, 30, 26], ['jump', 1, 30, 16], ['jump', 1, 14, 12], ['wait', 8], ['wait', 24], ['wait', 60], ['jump', 0, 30, 0], ['walk', -1, 8], ['jump', 1, 170, 999]];
  const tick = () => { const { L, frame } = W(); return (L.tw ? L.tw.t || 0 : 0) || frame; };
  const where = (P) => { const t = tick(); return [Math.round(P.x / 7), Math.round(P.y / 7), Math.floor(t / 14), P.rideM ? 1 : 0, W().L.tw && W().L.tw.sw ? 1 : 0].join(); };
  /* think: from here to column `to`, best first (far along, few frames) */
  R.think = (to, max) => {
    const s0 = snap(), t0 = R.frames, open = [{ s: s0, plan: [], x: W().P.x, t: 0, v: 0, at: 0 }], seen = new Set(), been = {}; let n = 0, best = open[0], win = null;   /* been: how often it thought on from the same place: a place that leads nowhere is left in favour of an earlier one */
    const spot = (P) => P.rideM ? 'm' + W().L.tw.movers.indexOf(P.rideM) : Math.floor(P.x / 32), worth = (q) => q.v - (been[q.at] || 0) * 5;
    while (open.length && n < (max || 1500) && !win) {
      let bi = 0; for (let i = 1; i < open.length; i++) if (worth(open[i]) > worth(open[bi])) bi = i; const q = open.splice(bi, 1)[0]; been[q.at] = (been[q.at] || 0) + 1;
      restore(q.s); const w0 = W(), P0 = w0.P, moves = P0.s2bar ? [['bar']] : P0.s2rope ? [['swing', 0.5, 0.3], ['swing', 0.75, 0.5], ['swing', 0.95, 0.6], ['swing', 0.3, 0.1]] : (R.moves || MOVES);
      for (const m of moves) {
        restore(q.s); n++; const f0 = W().L.falls || 0, h0 = W().P.hp, a = R.frames; R.act(m); const { P, L } = W();
        if (lost(f0, h0) || L.cleared) continue; if (!P.onGround && !P.s2rope && !P.s2bar) { if (m[0] !== 'walk') continue; const b = R.frames; for (let i = 0; i < 90 && !P.onGround && !lost(f0, h0); i++) step(); if (!P.onGround || lost(f0, h0)) continue; }
        const k = where(P); if (seen.has(k)) continue; seen.add(k);
        const e = { s: null, plan: q.plan.concat([m]), x: P.x, t: q.t + R.frames - a }; e.v = P.x / T * 14 - e.t * 0.16 - e.plan.length * 0.5; if (P.rideM && P.rideM.pair) { const [l, r] = W().L.tw.movers.filter((m) => m.pair === P.rideM.pair).sort((a, b) => a.x - b.x); e.v += Math.max(-45, Math.min(45, l.y - r.y)); }   /* two pans on one rope: the far one has to be up */
        if (R.score) e.v += R.score(W()); e.at = spot(P);
        if (e.x > best.x) best = e; if (P.x >= to * T && P.onGround && !P.rideM) { win = e; break; } e.s = snap(); open.push(e);
      }
    }
    restore(s0); R.thought = n; R.frames = t0; return win || Object.assign({ partial: true }, best);
  };
  /* play a plan; `shaky`: hands that are up to so many frames early or late (rnd: 0..1) */
  R.play = (plan, shaky, rnd) => {
    const f0 = W().L.falls || 0, h0 = W().P.hp;
    for (const m of plan) { let a = m; if (shaky) { const j = () => Math.round((rnd() + rnd() + rnd() - 1.5) / 1.5 * shaky * 1.6); if (m[0] === 'jump') { const q = j(); if (q > 0) for (let i = 0; i < q; i++) { go(m[1]); step(); } a = [m[0], m[1], Math.max(2, m[2] + j()), m[3] > 900 ? 999 : Math.max(2, m[3] + j())]; } else if (m[0] === 'wait') a = ['wait', Math.max(1, m[1] + j())]; else if (m[0] === 'walk') a = ['walk', m[1], Math.max(1, m[2] + j())]; }
      R.act(a); if (lost(f0, h0)) return false; }
    return true;
  };
  /* the whole test: think, play, look where he stands, think again, till he is over it */
  R.trial = (to, tries) => {
    for (let i = 0; i < (tries || 6); i++) {
      const { P, L } = W(); if (P.x >= to * T) return true; R.tries++; free(); for (let k = 0; k < 240 && !(P.onGround && !P.dead); k++) step();
      const q = R.think(to); R.plan = q.plan; R.partial = !!q.partial; if (q.partial && q.plan.length === 0) { DO.wait(40); continue; }
      R.play(q.plan); if (W().P.x >= to * T && W().P.onGround) { free(); return true; }
    }
    free(); return W().P.x >= to * T;
  };
  R.snap = snap; R.restore = restore; R.W = W; R.step = step; R.DO = DO;
  return R;
};
/* the level specs' plain dev bot (window.__k11.auto) for n frames; before a level's real test somebody who knows it takes the keys, and gives them back behind it */
window.__autoKnow = (n) => {
  const K = window.__k11, d = window.KinanLevels.get(K.levelInfo().id), t = d && d.trial, { P } = K.petWorld(), c = P.x / 16; if (!t || c < t.from - 24 || c > t.to + 1) return void K.auto(n, { run: true });
  if (c < t.from - 5 || !P.onGround) return void K.auto(1, { run: true });
  if (!window.__knows) window.__knows = window.__trials(); const hold = K.petWorld().input; hold.left = hold.right = hold.jump = false; window.__knows.trial(t.to + 1);
};
/* late-trials.spec.ts: a level's test from its flag. got: somebody who knows it is over it (keys only, foes there); naive: of 12 starts at different moments, how many
   get through by holding right and jumping at the edges; back: how far before the test a fall puts him */
window.__naiveRun = (R, to, rnd) => {
  const W = R.W, f0 = W().L.falls || 0; let hold = 0, trig = rnd() * 14, bx = 0, still = 0; R.key('ArrowRight', true);
  for (let f = 0; f < 1500; f++) {
    const w = W(), { P, L } = w; if (P.x >= to * 16) { R.free(); return true; } if ((L.falls || 0) > f0 || P.dead) break; R.lx = P.x;
    if (P.onGround || P.s2bar) {
      const fr = P.x + P.w, fy = Math.floor((P.y + P.h + 4) / 16), md = P.rideM; let gap = 1e9; const flo = (c) => { for (let y = fy - 1; y < fy + 3; y++) if (w.solid(c, y) || w.tileAt(c, y) === 7) return true; return false; };
      if (md) gap = md.x + md.w - fr; else for (let q = 0; q < 3; q++) { const c = Math.floor(fr / 16) + q; if (!flo(c)) { gap = c * 16 - fr; break; } }
      if (gap < trig || w.solid(Math.floor((fr + 10) / 16), Math.floor((P.y + P.h - 4) / 16))) { hold = 26; trig = rnd() * 14; }
    }
    if (P.s2rope && f % 50 === 49) hold = 6; if (P.x > bx + 3) { bx = P.x; still = 0; } else if (++still > 100 && still % 50 === 0) hold = 26;
    R.key('Space', hold > 0); if (hold > 0) hold--; R.step();
  }
  R.free(); return false;
};
window.__trialTest = (id, tough, quick) => {   /* quick: only somebody who knows it */
  const K = window.__k11, T = 16; K.tough(tough || 'medium'); K.playLevel(id); K.freeze(false); K.storyStop(); const d = window.KinanLevels.get(id), t = d.trial, R = window.__trials(), W = R.W;
  const list = (d.flags || []).concat(d.checkpoint ? [[d.checkpoint.col, d.checkpoint.row]] : []).filter((f) => f[0] <= t.from + 2).sort((a, b) => b[0] - a[0]), f = list[0];
  K.place((f[0] - 1) * T, (f[1] + 1) * T - 16); R.DO.wait(20); K.petWorld().P.inv = 0; R.DO.walk(1, 14); const flag = !!K.levelInfo().checkpointHit, s = R.snap(), rnd = (() => { let a = 11; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  let naive = 0, back = 0; for (let i = 0; i < (quick ? 0 : 12); i++) { R.restore(s); R.DO.wait(Math.floor(rnd() * 300)); if (window.__naiveRun(R, t.to + 1, rnd)) naive++; else if (!W().P.dead) back = Math.max(back, t.from - W().P.x / T); }
  R.restore(s); const f0 = W().L.falls || 0, got = R.trial(t.to + 1, 8); return { id, got, tries: R.tries, falls: (W().L.falls || 0) - f0, naive, flag, back: Math.round(back) };
};
