/* Two robots for longer-levels-b.spec.ts, put into the page with addScriptTag (2026-12-25).
   __pilot(level, { via, at, to, max, touch }): plays from the start to the goal with real key events (touch: with fingers on the buttons of the glass), one game step at a time. Every second step it tries, in a copy
     of the game's own jump (runs, gravity, slopes, springs, moving footholds, monsters), some forty things he could do next and does the best one. So it can wait
     for a swing and let go of the key in the air, as a child does. via: [[column, row], ...] where the way goes back or up for once (a third number: forget it past that column).
   __explore(level, first column, last column): every jump from every spot he can stand on there, also from what moves: what is left lying? */
window.__pilot = (lvl, opt) => {
  const k = window.__k11, key = (t, c) => window.dispatchEvent(new KeyboardEvent(t, { code: c, key: c, bubbles: true })), T = 16, o = opt || {};
  k.playLevel(lvl); k.storyStop(); k.freeze(false); if (o.at) { k.place(o.at * T, o.y || 160); k.step(4, { right: false, left: false, jump: false }); }
  let w = k.petWorld(); const { P, L } = w, marks = [L.checkpoint, ...(L.fun ? L.fun.flags : [])].filter(Boolean).map((f) => f.tx), passed = {}, log = [], held = {}, all = (o.via || []).slice(); let via = [];
  /* o.touch: the game's own buttons on the glass, a finger for each, right in the middle of the button (null: the button is not there) */
  const PAD = { ArrowRight: 'right', ArrowLeft: 'left', Space: 'jump' }, tap = (c, on) => {
    const b = [...document.querySelectorAll('#pad [data-k="' + PAD[c] + '"]')].find((q) => q.offsetParent), r = b && b.getBoundingClientRect(); if (!r || !r.width) throw new Error('no button for ' + c);
    b.dispatchEvent(new PointerEvent(on ? 'pointerdown' : 'pointerup', { pointerId: 40 + Object.keys(PAD).indexOf(c), pointerType: 'touch', bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));
  };
  const press = (c, on) => { if (!!held[c] !== on) { if (o.touch) tap(c, on); else key(on ? 'keydown' : 'keyup', c); held[c] = on; } };
  const movers = () => (L.tw ? L.tw.movers : []), sol = w.solid, tile = w.tileAt, slope = (t) => t >= 10 && t <= 13, belts = L.tw && L.tw.belts || [];
  const posAt = (m, dt, q) => { const t = L.tw.t + dt; q.off = false; if (m.kind === 'pad' && m.path) { m.path(q, t); if (m.ride === 'crumb') q.off = m.off ? m.gone - dt > 0 : m.n ? m.n + dt > m.hold : false; } else if (m.kind === 'neon') { q.x = m.x; q.y = m.y; q.off = (t + m.ph) % m.per >= m.onF; } else { q.x = m.x + (m.dx || 0) * dt; q.y = m.y + (m.dy || 0) * dt; } return q; };
  const Q = {}, Z = {};
  function sim(S, dir, hold, dt, near, fo) {   /* one frame of him */
    const acc = S.on ? 0.3 : 0.2, max = 3.2; if (S.on) S.coy = 8; else if (S.coy > 0) S.coy--;
    if (dir < 0) S.vx = Math.max(-max, S.vx - (S.on && S.vx > 0 ? 0.55 : acc)); else if (dir > 0) S.vx = Math.min(max, S.vx + (S.on && S.vx < 0 ? 0.55 : acc)); else { S.vx *= S.on ? 0.8 : 0.96; if (Math.abs(S.vx) < 0.08) S.vx = 0; }
    if (S.ride) { posAt(S.ride, dt, Q); posAt(S.ride, dt - 1, Z); S.x += Q.x - Z.x; S.y = Q.y - 16; }
    else if (S.on) for (const b of belts) if (S.x + 10 > b.x0 + 1 && S.x < b.x1 - 1 && Math.abs(S.y + 16 - b.y) < 3) S.x += b.spd;
    if (!hold && S.cut && S.vy < -2.6) S.vy = -2.6; S.vy = Math.min(9, S.vy + (S.vy < 0 ? 0.42 : 0.66)); if (S.vy >= 0) S.cut = false;
    S.x += S.vx; const t0 = Math.floor(S.y / T), t1 = Math.floor((S.y + 15) / T);
    if (S.vx) { const c = Math.floor((S.vx > 0 ? S.x + 9 : S.x) / T); for (let r = t0; r <= t1; r++) if (sol(c, r)) { const l = S.on ? S.y + 16 - r * T : 1e9; if (l >= -2 && l <= 4) { S.y = r * T - 16; continue; } if (S.on && slope(S.lt)) continue; S.x = S.vx > 0 ? c * T - 10 : (c + 1) * T; S.vx = 0; S.wall = true; break; } }
    const ob = S.y + 16; S.y += S.vy; S.on = false; S.ride = null; const a = Math.floor(S.x / T), b = Math.floor((S.x + 9) / T);
    if (S.vy > 0) {
      const r = Math.floor((S.y + 16) / T), c = Math.floor((S.x + 5) / T); let done = false;
      for (const r2 of [r, r - 1]) { const t = tile(c, r2); if (slope(t)) { const s = w.slopeSurfaceY(c, r2, S.x + 5); if (ob <= s + 2 && S.y + 16 >= s - 3.5) { S.y = s - 16; S.vy = 0; S.on = true; S.lt = t; done = true; break; } } }
      if (!done) for (let c2 = a; c2 <= b; c2++) if (sol(c2, r) || tile(c2, r) === 7 && ob <= r * T + 0.01) { S.y = r * T - 16; S.vy = 0; S.on = true; S.lt = tile(c2, r); break; }
      if (!S.on) for (const m of near) { posAt(m, dt, Q); if (Q.off || S.x + 10 <= Q.x + 1 || S.x >= Q.x + m.w - 1) continue; if (ob <= Q.y + 5 && S.y + 16 >= Q.y) { S.y = Q.y - 16; S.vy = 0; S.on = true; S.lt = 7; S.ride = m; break; } }
      if (S.on && S.lt === 6) { S.vy = -11; S.on = false; S.cut = false; S.sp = true; }
    } else if (S.vy < 0) { const r = Math.floor(S.y / T); for (let c2 = a; c2 <= b; c2++) if (sol(c2, r)) { S.y = (r + 1) * T; S.vy = 0; break; } }
    if (S.y > 236) S.dead = true;
    for (const f of fo) { const fx = f.x + (f.vx || 0) * dt; if (S.x + 10 > fx - 2 && S.x < fx + f.w + 2 && S.y + 16 > f.y && S.y < f.y + f.h) { if (S.vy > 0.8 && S.y + 16 < f.y + f.h * 0.7) { S.vy = -4.6; S.on = false; S.st = (S.st || 0) + 1; } else S.hurt = true; } }
  }
  const mid = (S) => S.x + 5, start = () => ({ x: P.x, y: P.y, vx: P.vx, vy: P.vy, on: P.onGround, coy: P.coyote | 0, cut: !!P.cuttable, lt: P.landTile, ride: P.rideM || null });
  const worth = (S, n, x0) => { if (S.dead) return -1e5 + S.x - x0; let v; if (via.length) { const [c, r] = via[0]; v = -Math.hypot(mid(S) - c * T - 8, (S.y - r * T) * 1.4) * 1.0 + (S.on ? 0 : -30) + 400; v -= n * 0.4; } else v = S.x - x0 - n * 2.6; if (n0() > 24 && S.on && !via.length) v += Math.max(0, P.y - S.y) * 1.6; if (S.hurt) v -= 160; return v; }, n0 = () => n - stuck;
  let n = 0, falls = 0, hurt = 0, hp = P.hp, was = false, stuck = 0, far = P.x, plan = null, best0 = 0, deaths0 = w.deaths, jumpAt = -99; const lim = 60 * (o.max || 150);
  while (!k.levelInfo().cleared && n < lim) {
    w = k.petWorld(); via = all.length && (via.length || P.x > (all[0][0] - 9) * T) ? all : []; while (via.length && Math.abs(P.x + 5 - via[0][0] * T - 8) < 12 && Math.abs(P.y - via[0][1] * T) < 20 && P.onGround) via.shift();
    while (via.length && via[0][2] && P.x > via[0][2] * T) via.shift();
    if (!P.dead && (n % 2 === 0 || !plan)) {
      const near = movers().filter((m) => Math.abs((m.x || 0) - P.x) < 260), fo = P.inv > 30 ? [] : w.foes.filter((f) => f.alive && !f.hidden && Math.abs(f.x - P.x) < 220), x0 = P.x; let best = null;
      const run = (jump, hold, a, d1, d2, len) => {
        const S = start(); let i = 0; if (jump) { S.vy = -7.6; S.cut = true; S.on = false; S.coy = 0; S.ride = null; } let air = jump || !S.on, landed = 0;
        for (; i < len; i++) { const d = i < a ? d1 : d2, h = i < hold; sim(S, landed ? (Math.abs(S.vx) > 0.4 ? 0 : 0) : d, h, i + 1, near, fo); if (S.dead) break; if (air && S.on) { landed++; if (landed > 9) break; } else if (landed && !S.on && !S.sp) { landed = 0; } S.sp = false; }
        if (air && !S.on && !S.dead) S.hurt = S.hurt || false; const v = worth(S, i, x0) - (air && !S.on ? 25 : 0) - (S.wall && !S.on ? 6 : 0); if (!best || v > best.v + 0.01) best = { v, jump, hold, a, d1, d2, n: 0 };
      };
      const D = via.length && via[0][0] * T + 8 < P.x + 5 ? -1 : 1;
      if (P.onGround) {
        run(false, 0, 40, D, D, 40); run(false, 0, 14, D, 0, 26); if (best && (best.v < -8 || via.length || best.d1 !== D)) for (const h of [1, 7, 12, 30]) { for (const a of [6, 14, 22, 32]) for (const e of [0, -D]) run(true, h, a, D, e, 130); run(true, h, 99, D, D, 130); run(true, h, 8, 0, D, 130); run(true, h, 16, 0, D, 130); run(true, h, 24, 0, D, 130); if (via.length) run(true, h, 12, -D, D, 130); }
        if (via.length) { run(false, 0, 40, -D, -D, 40); }
        const calm = -34 - Math.max(0, n - stuck - 30) * 1.2; if (best.v < calm) best = { v: calm, jump: false, hold: 0, a: 0, d1: 0, d2: 0 }; if (P.rideM && best.v < 0 && !best.jump) { best = { v: 0, jump: false, hold: 0, a: 1, d1: Math.sign(Math.round((P.rideM.x + P.rideM.w / 2 - P.x - 5) / 6)), d2: 0 }; }
      } else { const h0 = held.Space ? [0, 6, 14, 30] : [0]; for (const h of h0) { for (const a of [2, 6, 12, 20, 30]) for (const d of [1, 0, -1]) for (const e of [1, 0, -1]) if (d !== e) run(false, h, a, d, e, 130); for (const d of [1, 0, -1]) run(false, h, 99, d, d, 130); } }
      plan = Object.assign(best, { t: 0 });
    }
    const d = plan.t < plan.a ? plan.d1 : plan.d2; press('ArrowRight', d > 0); press('ArrowLeft', d < 0);
    if (plan.jump && plan.t === 0) { press('Space', false); press('Space', true); jumpAt = n; } else press('Space', P.vy < 0 && held.Space ? plan.t < plan.hold + (plan.jump ? 1 : 0) : false);
    plan.t++; k.step(1); n++;
    if (P.dead && !was) { log.push(['dead', Math.round(P.x / 16), Math.round(P.y / 16)]); } was = !!P.dead; if ((L.falls || 0) > falls) { falls = L.falls; log.push(['fall', far / 16 | 0]); plan = null; } if (P.hp < hp) { hurt++; log.push(['hurt', Math.round(P.x / 16), Math.round(P.y / 16)]); } hp = P.hp;
    for (const m of marks) if (passed[m] == null && P.x > m * T) passed[m] = Math.round(n / 6) / 10;
    if (o.trace && n % o.trace === 0) log.push([n, +(P.x / 16).toFixed(1), +(P.y / 16).toFixed(1), P.onGround ? 1 : 0, plan && [plan.jump ? 1 : 0, plan.hold, plan.a, plan.d1, plan.d2, Math.round(plan.v)].join()]);
    if (P.x > far + 8) { far = P.x; stuck = n; } if (n - stuck > 60 * (o.patience || 14)) { log.push(['stuck', Math.round(P.x / 16), Math.round(P.y / 16)]); break; } if (o.to && P.x > o.to * T) break;
  }
  for (const c of Object.keys(held)) press(c, false);
  return { id: L.levelId, cols: L.len, sec: Math.round(n / 6) / 10, cleared: k.levelInfo().cleared, falls, deaths: k.petWorld().deaths - deaths0, hurt, passed, x: Math.round(P.x / 16), log };
};
window.__explore = (lvl, a0, a1, all) => {
    const k = window.__k11; k.playLevel(lvl); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), W = L.w, at = (g) => [g % W, Math.floor(g / W)], inside = ([x]) => x >= a0 && x <= a1;
    /* from where to where: a place he can get into and never out of again would show here (nobody walks on from it to the last column) */
    let cur = ''; const ways = new Map(), edge = (a, b) => { if (!ways.has(b)) ways.set(b, new Set()); ways.get(b).add(a); };
    const seen = new Set(), q = [], movers = () => (L.tw ? L.tw.movers.filter((m) => m.kind === 'pad' || m.kind === 'neon') : []);
    const note = () => { const m = P.rideM, i = m ? movers().indexOf(m) : -1, x = Math.floor((P.x + P.w / 2) / 16), y = Math.floor((P.y + P.h - 1) / 16), id2 = i >= 0 ? 'm' + i : `${x},${y}`; if (cur) edge(cur, x > a1 ? 'OUT' : id2); if (inside([x]) && !seen.has(id2)) { seen.add(id2); q.push([P.x, P.y, i, id2]); } };
    const mx = (m) => (m.x == null ? m.x0 : m.x), my = (m) => (m.y == null ? m.y0 : m.y);
    /* the three secrets: a gift block opened there, or he has been in the very place */
    const secrets = (window.KinanLevels.get(lvl).secrets || []).filter((s) => inside([s.col])).map((s) => ({ at: [s.col, s.row], gift: L.g[s.row * W + s.col] === 3 }));
    const S = (n, h) => { for (let i = 0; i < n; i++) { P.inv = 9e9; P.hp = P.max; k.step(1, i ? { ...h, tapJump: false, tapFire: false } : h); for (const s of secrets) if (s.gift ? L.g[s.at[1] * W + s.at[0]] !== 3 : Math.abs(P.x + P.w / 2 - s.at[0] * 16 - 8) < 13 && Math.abs(P.y + P.h / 2 - s.at[1] * 16 - 8) < 16) s.met = true; if (P.dead || P.y > 222) return false; if (P.onGround) note(); if (P.x > (a1 + 1.5) * 16) return false; } return true; };
    const N = { right: false, left: false, jump: false, down: false }, R = { ...N, right: true }, Lf = { ...N, left: true }, up = { jump: true, tapJump: true }, hold = { jump: true };
    k.place(a0 * 16 + 3, 160); S(20, N);
    const boards = [...L.boards].map(at), slabs = [...L.slabs.keys()].map(at), springs = []; L.g.forEach((t, g) => { if (t === 6) springs.push(at(g)); });
    const near = (list, x, y, d) => list.some(([a, b]) => Math.abs(a - x) <= d && Math.abs(b - y) <= 3), gifts = Object.keys(L.gifts).map(Number);
    /* what is still lying about: nothing any more = he has been everywhere that matters */
    const found = () => { const cs = k.petWorld().candles.map((c) => ({ c, at: [Math.floor(c.x / 16), Math.floor(c.y / 16)] })).filter((o) => inside(o.at)), miss = cs.filter((o) => !o.c.got && !o.c.gold).map((o) => o.at), left = gifts.filter((g) => L.g[g] === 3 && inside(at(g))).map((g) => [...at(g), L.gifts[g]]);
      return { spots: seen.size, movers: movers().length, onMovers: [...seen].filter((s) => s[0] === 'm').length, candles: cs.length, missedCandles: miss, missedGifts: left, boards: [...L.boards].map(at).filter(inside), slabs: [...L.slabs.keys()].map(at).filter(inside), secrets: secrets.length, missedSecrets: secrets.filter((s) => !s.met).map((s) => s.at) }; };
    const done = () => { const f = found(); return !(f.missedCandles.length + f.missedGifts.length + f.boards.length + f.slabs.length + f.missedSecrets.length); };
    while (q.length && (all || !done())) {
      const [x, y, mi, name] = q.shift(), tx = Math.floor((x + 5) / 16), ty = Math.floor((y + P.h - 1) / 16), go = [], mvNear = movers().some((m) => Math.abs(mx(m) - x) < 130), waits = mi >= 0 || mvNear ? (movers().some((m) => m.kind === 'neon') ? [0, 65, 130, 195] : [0, 25, 50, 75, 100, 125]) : [0];
      for (const D of [R, Lf]) {
        go.push(() => S(26, D)); for (const r of [0, 14]) for (const h of [5, 26]) go.push(() => S(r, D) && S(1, { ...D, ...up }) && S(h, { ...D, ...hold }) && S(56 - h, D));
        go.push(() => S(1, { ...N, ...up }) && S(10, { ...N, ...hold }) && S(12, { ...D, ...hold }) && S(30, D));
        if (mi >= 0) go.push(() => S(70, D), () => S(7, D) && S(1, { ...D, ...up }) && S(26, { ...D, ...hold }) && S(34, D));
        if (mvNear) for (const h of [6, 12, 18]) go.push(() => S(1, { ...D, ...up }) && S(h, { ...D, ...hold }) && S(40, { ...N, ...hold }));
        if (near(boards, tx, ty, 2)) go.push(() => S(1, D) && S(1, { ...N, tapFire: true }) && S(16, N) && S(40, D));
        if (near(springs, tx, ty, 3)) for (const a of [8, 14, 20, 26, 32, 38, 46]) for (const E of [R, Lf, N]) go.push(() => S(1, { ...D, ...up }) && S(a, { ...D, ...hold }) && S(46 - a, N) && S(a % 4 ? 60 : 84, E));
      }
      go.push(() => S(1, { ...N, ...up }) && S(20, { ...N, ...hold }) && S(24, N));
      if (near(slabs, tx, ty, 1)) go.push(() => S(1, { ...N, ...up }) && S(14, { ...N, ...hold }) && S(50, { ...N, down: true }) && S(4, N));
      for (const f of go) for (const wt of waits) {
        cur = ''; if (wt) { P.rideM = null; k.place(a0 * 16 + 3, 160); L.tw.t += wt; S(2, N); }   /* (the machines go by the clock of the level) */
        const m = mi >= 0 ? movers()[mi] : null; if (m) { if (m.off) { P.x = 3; k.step(200, N); } k.place(mx(m) + m.w / 2 - 5, my(m) - 16); P.rideM = m; } else { P.rideM = null; k.place(x, y); } P.vx = 0; P.springy = false; P.slam = null; { const no = document.getElementById('glitchyNo'); if (no && no.offsetParent) no.click(); }   /* Glitchy asks after a few falls: no, thank you */
        cur = name; f(); }
    }
    if (!all) return found();
    const ok = new Set(['OUT']), go2 = ['OUT']; while (go2.length) for (const a of ways.get(go2.pop()) || []) if (!ok.has(a)) { ok.add(a); go2.push(a); }
    return Object.assign(found(), { stuck: [...seen].filter((s) => !ok.has(s)) });
};
