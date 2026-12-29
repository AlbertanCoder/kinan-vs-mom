/* The robot of trials-w4-7.spec.ts (2026-12-25): it presses the real keys and steps the real game frame by frame (window.__k11, ?devtools=1).
   The plain parts of a level: right, jumping at holes, walls and foes. In the level's one real test it asks __k11.trialPlan() (the pilot in
   index.html, which tries the place out in its head) and does that. o.at: only the test, from the flag before it. 
   o.blind: the plain robot alone, without the pilot. A clumsy child (o.seed > 0)
   that looks a moment before every jump, then jumps up to o.slop frames too early or too late and holds the button too short or too long. */
window.__trialRun = (id, o) => {
  const k = window.__k11, T = 16, held = {}, C = { 1: 'ArrowLeft', 2: 'ArrowRight', 4: 'Space', 8: 'KeyX' };
  const key = (b, on) => { if (!!held[b] === !!on) return; held[b] = !!on; window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: C[b], key: C[b], bubbles: true })); };
  const press = (m) => { for (const b of [1, 2, 4, 8]) key(b, m & b); };
  let rs = (o.seed + 1) * 7919 % 2147483647; const rnd = () => (rs = rs * 48271 % 2147483647) / 2147483647, dev = (a) => Math.round((rnd() + rnd() - 1) * a);
  k.playLevel(id); k.storyStop(); k.freeze(false); const W = k.petWorld, tr = k.trial(); if (!tr) return { id, none: true };
  const { P, L } = W(), d0 = W().deaths, hurts = [], falls = []; let asked = 0, askedAfter = 0, drops = 0, n = 0, hp = P.hp, seen = L.falls | 0, dd = d0, lost = 0, inT = 0, tIn = 0, plans = 0, noplan = 0, best = 0; const lostAt = [];
  const ask = document.getElementById('glitchyAsk'), card = () => { asked++; askedAfter = askedAfter || drops; document.getElementById(o.yes ? 'glitchyYes' : 'glitchyNo').click(); };   /* the game's own card after five falls stops everything until he answers */
  const step = (m) => { if (!ask.hidden) card(); press(m); const x0 = P.x; k.step(1); n++; if (o.draw && n % o.draw === 0) k.drawOnce(); if (P.hp < hp) hurts.push(Math.round(P.x / T)); hp = P.hp; const f = L.falls | 0, dn = W().deaths; if (f !== seen || dn !== dd) { lost++; lostAt.push(Math.round(x0 / T)); seen = f; dd = dn; for (const b of [1, 2, 4, 8]) { held[b] = true; key(b, 0); } return false; } return true; };
  const toFlag = () => { const c = o.at === true ? (L.fun && L.fun.flags.length ? L.fun.flags.filter((f) => f.tx <= tr.c0 + 2).pop().tx : tr.c0 - 4) : o.at; let y = 0; for (let r = 14; r > 2; r--) if (W().solid(c, r) && !W().solid(c, r - 1)) { y = r * T - 16; break; } k.place(c * T - 6, y); for (let i = 0; i < 30; i++) step(0); };
  if (o.at) toFlag();
  /* o.monkey: first so many frames of wild keys in the test, then the way through: whatever he did before, there is no dead end */
  if (o.monkey) { let m = 0; for (let i = 0; i < o.monkey && !(o.yes && asked); i++) { if (i % 12 === 0) m = [0, 1, 2, 2, 4, 5, 6, 6][Math.floor(rnd() * 8)]; step(P.x < tr.c0 * T - 90 ? 2 : P.x > (tr.c1 - 1) * T ? 1 : m); } for (let i = 0; i < 40 && (P.dead || !P.onGround); i++) step(0);
    if (o.at && P.x < (tr.c0 - 12) * T) { for (let j = 0; j < 200 && (P.dead || !P.onGround); j++) step(0); toFlag(); } }   /* (out of hearts: he is back in the middle of the level, which this test is not about) */
  /* o.spread: he is lost five times, each time at another place of the test (put there, the fall itself is the game's) */
  if (o.spread) for (let i = 0; i < 30 && !asked; i++) { for (let j = 0; j < 120 && (P.dead || !P.onGround) && !asked; j++) step(0); if (asked) break; drops++; k.place((tr.c0 + 3 + (i * 7) % Math.max(4, tr.c1 - tr.c0 - 5)) * T, 262); for (let j = 0; j < 30; j++) step(0); }
  /* out of hearts he starts again in the middle of the level, a long way before the test, and this simple runner trips there now and then: only the test itself is looked at here */
  if (o.spread && o.at) { for (let j = 0; j < 200 && (P.dead || !P.onGround); j++) step(0); toFlag(); }
  let far = P.x, farAt = 0, askAt = 0; const out = () => ({ id, cols: L.len, sec: Math.round(n / 6) / 10, cleared: k.levelInfo().cleared, lost, asked, askedAfter, lostAt: lostAt.join(), hurts: hurts.join(), plans, noplan, inTrial: Math.round(tIn / 6) / 10, best: Math.round(best / T), at: Math.round(P.x / T) + ',' + Math.round(P.y / T), log: o.log ? log : undefined }); const log = [];
  while (!k.levelInfo().cleared && n < 60 * (o.max || 240) && lost < (o.lives || 99)) {
    const x = P.x; if (x > best) best = x;
    if (o.at && x > (tr.c1 + 1) * T && P.onGround) break;
    if (!o.blind && P.onGround && !P.dead && x > tr.c0 * T - 14 && x < (tr.c1 + 1) * T) {
      const t0 = n; press(0); if (o.seed && !o.exact) { const w = 6 + Math.floor(rnd() * 14); for (let i = 0; i < w; i++) if (!step(0)) break; if (!P.onGround || P.dead) { tIn += n - t0; continue; } }   /* (he slid off while he was thinking) */
      let pl = o.seed && !o.exact ? k.trialPlan({ max: 800, safe: o.safe || 9 }) : null; if (!pl) pl = k.trialPlan({ max: o.nodes || (o.seed && !o.exact ? 2000 : 6000) }); plans++; if (!pl) { noplan++; if (o.log) log.push('no plan at ' + Math.round(P.x) + ',' + Math.round(P.y) + ' t' + k.trial().t); for (let i = 0; i < 20; i++) step(0); if (noplan > 40) break; tIn += n - t0; continue; }
      let ks = pl.keys; if (o.log) log.push('x' + Math.round(P.x) + ' plan ' + pl.frames + ' n' + pl.n);
      if (!o.seed || o.exact) { let bad = false; for (const m of ks) if (!step(m)) { bad = true; break; } if (bad) log.push('plan broke at ' + Math.round(P.x / T)); }
      else {   /* the child does the first thing of the plan up to the first landing after a jump, a little early or late, holding a little too short or too long */
        let i = 0; while (i < ks.length && !(ks[i] & 4)) i++; const j0 = i; while (i < ks.length && ks[i] & 4) i++; let e = i; while (e < ks.length && !(ks[e] & 4)) e++;
        const lead = ks.slice(0, j0), jmp = ks.slice(j0, i), rest = ks.slice(i, e), dl = dev(o.slop || 10), dh = dev(6), lk = lead.length ? lead[lead.length - 1] : 0;
        const S = lead.slice(0, Math.max(0, lead.length + dl)); for (let q = 0; q < dl; q++) S.push(lk); const J = jmp.slice(0, Math.max(3, jmp.length + dh)); for (let q = 0; q < dh; q++) J.push(jmp[jmp.length - 1] | 4);
        let ok = true; for (const m of S.concat(J)) if (!(ok = step(m))) break; if (ok && jmp.length) { let q = 0; while (!P.onGround && ok && q < 120) { ok = step(rest[q] || 0); q++; } } 
      }
      tIn += n - t0; continue;
    }
    /* the rest of the level: right, jump at gaps, walls and foes. Where that went wrong once (he fell, or he does not get on) he tries it out first too */
    if (!o.at && !o.blind && P.onGround && !P.dead && n > (askAt || 0)) {
      const w0 = lostAt.find((c) => c * T > x - 8 && c * T < x + 6 * T), stuck = n - farAt > 200;
      if (w0 !== undefined || stuck) { const hp0 = P.hp, pl = k.trialPlan({ to: stuck ? Math.max(far, x) + 5 * T : (w0 + 5) * T, max: 2500, time: 900 }); askAt = n + 60; if (pl) { for (const m of pl.keys) if (!step(m) || P.hp < hp0) break; if (P.x > far) { far = P.x; farAt = n; } continue; } }
    }
    let m = 2; const w = W(); if (P.onGround) { const fx = Math.floor((P.x + P.w + 4) / T), fy = Math.floor((P.y + P.h + 4) / T), r = P.rideM, gap = r ? P.x + P.w + 4 > r.x + r.w : !w.solid(fx, fy) && !w.solid(fx, fy + 1) && !w.solid(fx, fy + 2) && !k.probe().standOn, wall = w.solid(Math.floor((P.x + P.w + 2) / T), Math.floor((P.y + P.h - 4) / T));
      if (!held[4] && (gap || wall || w.foes.some((f) => f.alive && f.x > P.x && f.x - P.x < 30 && Math.abs(f.y - P.y) < 22) || n - farAt > 150 && n % 40 < 2)) m |= 4; } else if (P.vy < 0) m |= 4;
    if (w.foes.some((f) => f.alive && f.x > P.x && f.x - P.x < 44 && Math.abs(f.y - P.y) < 26) && n % 30 < 4) m |= 8;
    if (P.x > far) { far = P.x; farAt = n; } if (!o.at && n - farAt > 320 && n % 200 < 50) m = m & 4 | 1; step(m);
  }
  press(0); return out();
};
