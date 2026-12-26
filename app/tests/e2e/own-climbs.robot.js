/* The climbing robot of own-climbs.spec.ts: it presses the real keys (the keydown and keyup events the game listens to) and steps the real
   game frame by frame (window.__k11, ?devtools=1). __climber() is its body, __climbs[idea] knows how each world's climb is done. */
window.__climber = () => {
  const K = window.__k11, W = () => K.petWorld(), T = 16, held = {};
  const key = (code, on) => { if (!!held[code] === !!on) return; held[code] = !!on; window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: { ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', Space: ' ', KeyX: 'x' }[code], bubbles: true })); };
  const R = { t: 0, log: [], jumpT: 0, falls: 0, lifts: 0, best: 0 };
  let jumping = false, aim = null;
  const O = () => W().L.tw.own, B = () => W().L.s2.bosses[0];
  R.frame = () => {
    K.step(1); R.t++; const o = O(); if (o.lift && !R.wasLift) { R.lifts++; R.log.push('bubble t' + R.t + ' top' + o.top); } R.wasLift = !!o.lift;
    if (o.top !== R.lastTop) { R.log.push('ledge ' + o.top + ' at ' + R.t); R.lastTop = o.top; }
  };
  const go = (dx, dead) => { key('ArrowLeft', dx < -(dead || 3)); key('ArrowRight', dx > (dead || 3)); };
  R.free = () => { go(0); key('Space', false); key('KeyX', false); };
  /* where a jump started now would come down, steering for tx(t) (the middle he wants to land on): frames, x, or null */
  R.fly = (tx, ty, vx0) => {
    const { P } = W(); let x = P.x + 5, y = P.y + P.h, vx = vx0 == null ? P.vx : vx0, vy = -7.6; for (let t = 1; t < 75; t++) {
      const d = tx(t + 6) - x, dir = Math.abs(d) < 5 ? 0 : Math.sign(d); vx = dir ? Math.max(-3.2, Math.min(3.2, vx + dir * 0.2)) : vx * 0.96; vy = Math.min(9, vy + (vy < 0 ? 0.42 : 0.66)); const y0 = y; x += vx; y += vy; const Y = ty(t); if (vy > 0 && y0 <= Y + 3 && y >= Y) return { t, x, off: x - tx(t) };
    } return null;
  };
  /* a walk never goes over the edge of what he stands on */
  R.stay = (x) => { const { P } = W(), r = P.rideM || O().tiers.find((q) => Math.abs(P.y + P.h - q.y) < 3 && P.x + 5 > q.x0 - 6 && P.x + 5 < q.x1 + 6); if (!r) return x; const a = r.x0 && !r.own ? r.x0 : r.x, b = r.x1 && !r.own ? r.x1 : r.x + r.w; return Math.max(a, Math.min(b, x)); };
  /* jump to something that moves along (dx, dy a frame): o() gives {x (middle), y, dx, dy, w} or null */
  R.jumpTo = (o, max, near) => {   /* returns true when he stands on it */
    for (let i = 0; i < (max || 900); i++) {
      const { P } = W(), q = o(), g = P.onGround; if (P.dead) { R.free(); R.frame(); continue; }
      if (O().lift) { R.free(); R.frame(); R.note('lift'); return false; }
      if (R.summit()) { R.free(); return !!(q && q.on && q.on()); }
      if (!q) { if (g && near) go(near() - P.x - 5, 6); else go(0); R.frame(); continue; }
      const tx = (t) => q.x + q.dx * t, ty = (t) => q.y + q.dy * t;
      if (g && !jumping) {
        if (q.on && q.on()) { R.free(); return true; }
        const f = R.fly(tx, ty); if (f && Math.abs(f.off) < q.w / 2 - 2 && (!q.ok || q.ok(f.t))) { key('Space', true); jumping = true; go(tx(f.t) - P.x - 5); }
        else go(R.stay(near ? near() : q.x - Math.sign(q.x - P.x - 5) * 30) - P.x - 5, 5);
      } else { go(tx(8) - P.x - 5, 5); }
      R.frame(); const p = W().P; if (jumping && (p.vy >= 0 || p.onGround)) { key('Space', false); } if (jumping && p.onGround) jumping = false;
      if (q.on && p.onGround && q.on()) { R.free(); return true; }
    }
    R.free(); R.note('no jump'); return false;
  };
  R.tier = (k) => { const q = O().tiers[k]; const e = Math.min(34, (q.x1 - q.x0) / 2 - 4); return (w) => ({ x: Math.max(q.x0 + e, Math.min(q.x1 - e, W().P.x + 5)), y: q.y, dx: 0, dy: 0, w: e * 2, on: () => { const { P } = W(); return P.onGround && !P.rideM && Math.abs(P.y + P.h - q.y) < 3; } }); };
  R.pad = (m, ok) => ({ x: m.x + m.w / 2, y: m.y, dx: m.dx, dy: m.dy, w: m.w, on: () => { const r = W().P.rideM; return r === m || !!(r && m.ch && r.ch === m.ch); }, ok });
  R.mid = (m) => { for (let i = 0; i < 30 && W().P.rideM === m; i++) { const { P } = W(), d = m.x + m.w / 2 - P.x - 5; if (Math.abs(d) < 6 && Math.abs(P.vx - m.dx) < 0.5) break; go(d - P.vx * 5, 3); R.frame(); } R.free(); };
  R.walk = (x, max) => { for (let i = 0; i < (max || 400); i++) { const { P } = W(); if (Math.abs(x - P.x - 5) < 5 && Math.abs(P.vx) < 0.6) break; go(x - P.x - 5 - P.vx * 5, 3); R.frame(); } R.free(); };
  R.wait = (n) => { R.free(); for (let i = 0; i < n; i++) R.frame(); };
  R.kick = (x, dir) => { const { P } = W(); if (P.face !== dir) { go(dir * 9); R.frame(); R.frame(); } R.free(); key('KeyX', true); R.frame(); R.frame(); key('KeyX', false); for (let i = 0; i < 16; i++) R.frame(); };
  R.hop = () => { key('Space', true); for (let i = 0; i < 22; i++) R.frame(); key('Space', false); for (let i = 0; i < 60 && !W().P.onGround; i++) R.frame(); };
  R.summit = () => { const { P } = W(), b = B(); return P.onGround && P.y + P.h <= b.summitY + 1; };
  R.up = (k0, k1) => { /* straight up through the ceiling to the summit */ const b = B(); return R.jumpTo(() => ({ x: Math.max(b.x0 + k0 * T, Math.min(b.x0 + k1 * T, W().P.x + 5)), y: b.summitY, dx: 0, dy: 0, w: 30, on: R.summit }), 400); };
  R.settle = () => { R.free(); for (let i = 0; i < 400 && (O().lift || !(W().P.onGround)); i++) R.frame(); };
  R.note = (s) => R.log.push(s + ' t' + R.t + ' at ' + ((W().P.x - B().x0) / 16).toFixed(1) + ',' + ((W().P.y + 20) / 16).toFixed(1));
  R.key = key; R.go = go; R.O = O; R.B = B; R.W = W;
  return R;
};
/* World 12 */
window.__climbs = {
  wheels: (R, castle) => {
    const O = R.O(), T = 16, X = (k) => O.x0 + k * T;
    const ride = (V, side, near) => {   /* hop into a bucket that has just begun to climb on `side` */
      return R.jumpTo(() => { const c = V.pads.filter((m) => m.s < -1.3 || m.s > 2.7).map((m) => ({ m, s: m.s > 0 ? m.s - 6.283 : m.s })).filter((q) => q.s > -3.5 && q.s < -2.0).sort((a, b) => b.s - a.s)[0]; return c ? R.pad(c.m) : null; }, 1500, near);
    };
    const until = (f, n) => { R.free(); for (let i = 0; i < n && !f(); i++) R.frame(); return f(); };
    const off = (k) => R.jumpTo(R.tier(k), 200);
    const at = () => O.top;
    for (let tries = 0; tries < 24 && !R.summit(); tries++) {
      const P = R.W().P; R.settle();
      if (!castle) {
        if (at() < 0) { if (ride(O.wheels[0], 1, () => X(13))) { until(() => P.rideM && P.rideM.s > -0.95, 500); off(0); } }
        else if (at() === 0) { if (ride(O.wheels[1], -1, () => X(16.6))) { until(() => P.rideM && P.rideM.s > -0.95, 500); off(1); } }
        else if (at() === 1) { if (R.jumpTo(() => { const m = O.chains[0].pads.filter((q) => Math.abs(q.x + 12 - O.chains[0].x) < 3 && q.y < -9 * T && q.y > -13 * T).sort((a, b) => b.y - a.y)[0]; return m ? R.pad(m) : null; }, 1500, () => X(4.9 + Math.sin(R.t / 50) * 0.7))) { until(() => P.y + P.h < -14.6 * T, 600); off(2); } }
        else if (ride(O.wheels[2], -1, () => X(12))) { until(() => P.rideM && P.rideM.s > -1.0, 500); R.up(9, 16); }
      } else {
        if (at() < 0) { const v = O.levers[0]; if (v.d !== v.want) { R.walk(v.x - 14, 600); R.kick(v.x, 1); R.wait(80); } if (ride(O.wheels[0], 1, () => X(12))) { until(() => P.rideM && P.rideM.s > -0.95, 500); off(0); } }
        else if (at() === 0) {
          if (ride(O.wheels[1], -1, () => X(17))) { const C = O.wheels[2]; until(() => P.rideM && P.rideM.s > -1.2, 500);
            if (R.jumpTo(() => { const m = C.pads.filter((q) => q.s < -1.3 && q.s > -2.6).sort((a, b) => Math.abs(a.x - P.x) - Math.abs(b.x - P.x))[0]; return m ? R.pad(m) : null; }, 130)) { until(() => P.rideM && P.rideM.s > -1.0, 400); off(1); } else R.wait(60); }
        } else if (at() === 1) {
          const v = O.levers[1], V = O.wheels[3];
          if (v.d !== v.want) { if (R.jumpTo(() => { const c = V.pads.filter((m) => m.s < -2.0 || m.s > 2.7)[0]; return c ? R.pad(c) : null; }, 1500, () => X(17))) { until(() => P.rideM && P.y < v.y + 4, 400); R.kick(v.x, 1); R.log.push('lever ' + v.d + ' riding ' + !!P.rideM); R.wait(100); } }
          if (v.d === v.want) { const go2 = P.rideM ? true : ride(V, -1, () => X(17)); if (go2) { until(() => !P.rideM || P.rideM.s > -0.95 && P.rideM.s < 0, 700); R.note('off2 s' + (P.rideM ? P.rideM.s.toFixed(2) : 'none')); off(2); R.note('now'); } }
        } else { R.walk(X(2), 200); if (P.y > -19 * T) R.jumpTo(() => ({ x: X(2), y: -20 * T, dx: 0, dy: 0, w: 40, on: () => P.onGround && P.y + P.h < -19.9 * T }), 200); R.up(1, 8); }
      }
    }
    R.free(); return R.summit();
  }
};
/* World 13 */
window.__climbs.drums = (R) => {
  const O = R.O(), T = 16, X = (k) => O.x0 + k * T, P = R.W().P, air = (n) => { for (let i = 0; i < n; i++) R.frame(); };
  /* bounce on drum m, press JUMP as he comes down if `beat`, till the drum has thrown him all the way; then steer to x and land on `on` */
  const bounce = (m, beat, x, on, lv) => {
    for (let i = 0; i < 700; i++) {
      if (O.lift || R.summit()) return on(); const mid = m.x + m.w / 2;
      const high = O.last === m && m.lv >= (lv || 3); if (high) { for (let j = 0; j < 160 && !(P.onGround && !O.lift); j++) { const q = x(); R.go(q.x - P.x - 5, 4); R.key('Space', false); R.frame(); if (on()) return true; if (O.last === m && m.lv && m.hit < 2 && j > 4) break; } if (on()) return true; if (P.onGround && !P.rideM) return false; continue; }
      R.go(mid - P.x - 5 - P.vx * 6, 4); const dy = m.y - P.y - P.h; if (beat && P.vy > 0 && dy > 0 && dy < P.vy * 3 + 4 && Math.abs(mid - P.x - 5) < m.w / 2) R.key('Space', true); else if (P.vy < 0) R.key('Space', false); const h0 = m.hit; R.frame(); if (m.hit < h0) R.note('don ' + m.lv + ' ago ' + (O.t - O.press));
    } return false;
  };
  const tier = (k) => { const q = O.tiers[k]; return () => P.onGround && !P.rideM && Math.abs(P.y + P.h - q.y) < 3; };
  let n = 0;
  for (let tries = 0; tries < 24 && !R.summit(); tries++) {
    R.settle(); const at = O.top; if (R.summit()) break;
    if (at < 0) { const m = O.drums[0]; R.walk(m.x - 14, 400); R.key('Space', true); R.go(9); air(16); R.key('Space', false); bounce(m, n++ % 2 === 1, () => ({ x: X(12), y: O.tiers[0].y }), tier(0)); }
    else if (at === 0) {
      const [a, b] = O.lamps; R.walk(a.x - 10, 400); if (a.st === 'moor' || a.st === 'down') { R.kick(a.x, 1); }
      if (!R.jumpTo(() => R.pad(a), 200)) continue;
      R.walk(a.x + 29, 60); for (let i = 0; i < 400 && P.rideM === a && a.st !== 'stay'; i++) R.frame(); if (P.rideM !== a) continue;
      R.kick(b.x, 1); R.note('lamp2 ' + b.st); if (b.st === 'moor') continue; if (!R.jumpTo(() => R.pad(b), 200)) continue;
      R.mid(b); for (let i = 0; i < 400 && P.rideM === b && b.st !== 'stay'; i++) R.frame(); R.jumpTo(R.tier(1), 200);
    } else if (at === 1) {
      const [, b, c] = O.drums; if (!R.jumpTo(() => ({ x: b.x + 20, y: b.y, dx: 0, dy: 0, w: 40, on: () => O.last === b }), 200, () => X(11.6))) { R.note('miss b'); if (O.last !== b) continue; }
      if (!bounce(b, true, () => ({ x: c.x + 20, y: c.y }), () => O.last === c || tier(2)(), 1)) continue; if (tier(2)()) continue;
      bounce(c, true, () => ({ x: X(8), y: O.tiers[2].y }), tier(2), 1);
    } else { const m = O.drums[3]; R.walk(m.x - 14, 200); R.key('Space', true); R.go(9); air(16); R.key('Space', false); bounce(m, false, () => ({ x: m.x + 30, y: -384, under: true }), R.summit, 2); }
  }
  R.free(); return R.summit();
};
/* World 14: read the order, stand on the hat, ride it up, hop on */
window.__climbs.geysers = (R) => {
  const O = R.O(), T = 16, P = R.W().P, st = () => O.stages[O.top + 1], rest = (m) => Math.abs(m.ny - m.y0q) < 2;
  for (let tries = 0; tries < 30 && !R.summit(); tries++) {
    R.settle(); if (R.summit()) break; const S = st(); if (!S) break; const last = S.i === O.stages.length - 1;
    for (let i = 0; i < 700 && !(S.way && S.t < S.way.length * S.F + S.G + 8 && S.t > S.F * 0.5); i++) R.frame();   /* wait for a round to begin */
    if (!S.way) continue; const way = S.way.map((j) => S.heads[j]); let ok = true;
    for (let a = 0; a < way.length && ok; a++) {
      const m = way[a]; ok = P.rideM === m || R.jumpTo(() => (rest(m) && m.st !== 'up' ? R.pad(m) : null), 260); if (!ok) { R.note('missed ' + S.i + '.' + a); break; }
      R.mid(m); for (let i = 0; i < 420 && P.rideM === m && m.st !== 'stay'; i++) R.frame(); if (P.rideM !== m && !R.summit() && !m.big) { ok = false; R.note('lost ' + S.i + '.' + a); }
    }
    R.note('top ' + S.i + ' ' + way[way.length-1].st + way[way.length-1].t); if (!ok) continue; if (R.summit()) break;
    if (last) { if (O.mid != null) { for (let i = 0; i < 200 && !(P.onGround && !P.rideM); i++) R.frame(); } else if (way[way.length - 1].big) { for (let i = 0; i < 160 && !R.summit(); i++) R.frame(); } else R.up(3, 17); } else R.jumpTo(R.tier(S.i), 110);
  }
  if (O.q.k2 && O.top >= O.flag.n) return window.__climbs[O.q.k2](R);
  R.free(); return R.summit();
};
/* World 15: press one cabin (or let the gargoyle do it), run, hop on the other, ride, jump */
window.__climbs.lifts = (R) => {
  const O = R.O(), T = 16, P = R.W().P, n = O.pairs.length;
  for (let tries = 0; tries < 30 && !R.summit(); tries++) {
    R.settle(); if (R.summit()) break; const i = O.top + 1, V = O.pairs[i]; if (!V) break; const a = V.a, b = V.b;
    for (let k = 0; k < 900 && (V.st !== 'rest' || O.g.st === 'warn' || O.g.st === 'glide' || O.g.st === 'fly' && V.heavy); k++) { const g = O.g; if (g.st === 'glide' && P.onGround && Math.abs(g.x - P.x - 5) < 42 && (P.x + 5 - g.x) * g.dir > 0) R.key('Space', true); else if (P.vy > -2) R.key('Space', false); R.frame(); } R.key('Space', false);
    if (!R.jumpTo(() => R.pad(a), 300)) { R.note('no a' + i); continue; }
    if (V.heavy) { for (let k = 0; k < 200 && O.g.st !== 'warn'; k++) R.frame(); for (let k = 0; k < 24; k++) R.frame(); }
    const side = Math.sign(b.cx - a.cx);
    if (!R.jumpTo(() => (V.st === 'back' ? null : R.pad(b)), 330, () => b.cx - side * 34)) { R.note('no b' + i); continue; }
    R.mid(b); for (let k = 0; k < 500 && P.rideM === b && V.st !== 'hold'; k++) R.frame(); if (P.rideM !== b) { R.note('lost b' + i); continue; }
    if (i === n - 1 && !O.q.k2) { const c = (b.cx - O.x0) / T; R.up(c - 2, c + 2); } else R.jumpTo(R.tier(i), 130);
  }
  if (O.q.k2 && O.top >= O.flag.n) return window.__climbs[O.q.k2](R);
  R.free(); return R.summit();
};
/* World 14, the second half: hop on the round stone, run on the spot (the other way after every bend), wait under a snake that blows, off at the top */
window.__climbs.stones = (R) => {
  const O = R.O(), P = R.W().P; R.bends = 0;
  for (let tries = 0; tries < 30 && !R.summit(); tries++) {
    R.settle(); if (R.summit()) break; const V = O.discs.find((q) => q.n === O.top); if (!V) break;
    for (let i = 0; i < 400 && V.u > 0; i++) R.frame();
    if (!R.jumpTo(() => R.pad(V.m), 400)) { R.note('no stone ' + V.i); continue; }
    let seg = 0; for (let i = 0; i < 2400 && P.rideM === V.m; i++) {
      const top = V.u >= V.b[V.seg + 1], d = top && V.seg < V.run.length - 1 ? V.run[V.seg + 1] : V.run[V.seg], j = V.jets.find((q) => q.y < P.y + 12 && q.y > P.y - 26); if (V.seg !== seg) { seg = V.seg; R.bends++; }
      if (j && (j.p > 70 || j.p < 4) && !(j.y > P.y + 14)) R.go(0); else R.go(d * 99); R.frame();
    }
    if (V.big) { R.key('Space', false); for (let i = 0; i < 160 && !R.summit(); i++) { R.go(0); R.frame(); } } else for (let i = 0; i < 60 && !P.onGround; i++) R.frame(); R.free();
  }
  R.free(); return R.summit();
};
/* World 15, the second half: into the wind, hold JUMP, out at its side */
window.__climbs.winds = (R) => {
  const O = R.O(), T = 16, P = R.W().P, W = O.winds; R.flown = 0;
  /* he hops at V and holds JUMP; steers for x(); lets go when drop() */
  const fly = (V, x, drop, max) => { for (let i = 0; i < 300 && Math.abs(P.x + 5 - x()) > 14; i++) { R.go(x() - P.x - 5, 4); R.frame(); if (!P.onGround) break; } R.key('Space', true); for (let i = 0; i < max && !O.lift; i++) { R.go(x() - P.x - 5 - P.vx * 3, 4); R.frame(); if (O.fly) R.flown++; if (drop()) break; if (i > 40 && P.onGround) { R.key('Space', false); R.frame(); R.frame(); R.key('Space', true); } } };
  for (let tries = 0; tries < 30 && !R.summit(); tries++) {
    R.settle(); if (R.summit()) break; const n = O.top, V = W.find((q) => q.n === n); if (!V) break; const led = O.tiers[n + 1];
    if (n < O.tiers.length - 1) { fly(V, () => V.x, () => P.y + P.h < led.y - 16, 700); const at = R.tier(n + 1); for (let i = 0; i < 150 && !O.lift && !at().on(); i++) { R.go(at().x - P.x - 5 - P.vx * 3, 4); if (P.x + 5 > led.x0 + 6 && P.x + 5 < led.x1 - 6) R.key('Space', false); R.frame(); } }
    else {
      const V2 = W[W.length - 1]; for (let i = 0; i < 700 && !(V.k > 0.5 && (O.t + V.beat[2]) % V.beat[1] < 30); i++) { R.go(V.x - P.x - 5 - P.vx * 5, 5); R.frame(); }
      fly(V, () => V.x, () => P.y + P.h < V.y0 + 12 && V2.k > 0.5, 500); for (let i = 0; i < 500 && !O.lift && !R.summit(); i++) { R.go(V2.x - P.x - 5 - P.vx * 3, 4); if (P.y + P.h < O.sum - 8) R.key('Space', false); R.frame(); if (P.onGround && P.y + P.h > O.sum + 8) break; }
    }
    R.free();
  }
  R.free(); return R.summit();
};
