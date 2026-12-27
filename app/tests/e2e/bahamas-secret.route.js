/* 12-secret THE LOBSTER PARADE: the robot leads the line with the real keys (the words R.* are in tools/sea-bot.js).
   window.paradeBot(R, K): go(col, { hop, hold }) walks on the ground of the sea, hops where it is told and wherever a stone stops it, and knocks on the pot
   when the triggerfish aims (not if H.brave) · hop(dir, hold) · lift() up in the bubbles · bong() · st() the toy's own words */
window.paradeBot = (R, K) => {
  const T = 16, P = () => K.probe(), X = () => P().x + 5, st = () => K.sea().toys['bimini-parade'], H = { st: st, X: X };
  const keysOf = (k) => { const s = st(); return s.pot && s.cd <= 0 && s.aim < 24 && !H.brave ? Object.assign({ kick: true }, k) : k; };
  H.frame = (k) => R.frame(keysOf(k || {}));
  H.go = (col, o) => {
    o = o || {}; const x = col * T + 8, hops = (o.hop || []).map((c) => c * T + 8); let jump = 0, still = 0, lx = X(); const xs = []; R.say('go ' + col);
    for (let i = 0; i < (o.max || 2400); i++) {
      if (R.done()) return H; if (o.stop && o.stop()) { R.free(); return H; } if (o.stop && o.stop()) { R.free(); return H; } if (o.stop && o.stop()) { R.free(); return H; } const d = x - X(), dir = Math.sign(d), g = P().onGround; if (Math.abs(d) < (o.near || 6) && (g || o.any)) { R.free(); return H; }
      const h = hops.findIndex((q) => (dir > 0 ? X() >= q && lx < q + 1 : X() <= q && lx > q - 1)); still = Math.abs(X() - (xs[i - 9] == null ? 1e9 : xs[i - 9])) < 1.5 ? still + 1 : 0; lx = X(); xs.push(lx);
      if (g && !jump && (h >= 0 || still > 6 && !o.calm)) { jump = o.hold || 40; still = 0; if (h >= 0) hops.splice(h, 1); } if (jump > 0) jump--;
      H.frame({ right: dir > 0 && Math.abs(d) > 2, left: dir < 0 && Math.abs(d) > 2, jump: jump > 0 });
    } return R.fail('go ' + col + ': not there');
  };
  H.up = () => P().y < 60 && P().onGround;
  H.up = () => P().y < 60 && P().onGround;
  H.hop = (dir, hold) => { for (let i = 0; i < 160; i++) { H.frame({ left: dir < 0, right: dir > 0, jump: i < (hold || 44) }); if (i > 6 && P().onGround) break; } R.free(); return H; };
  H.lift = () => { H.until(() => P().y < 48, 500, { jump: true }); R.say('up'); for (let i = 0; i < 90 && !(P().onGround && P().y < 60); i++) H.frame({ left: true }); R.free(); return H; };
  H.wait = (n) => { for (let i = 0; i < n; i++) H.frame({}); R.free(); return H; };
  H.until = (f, max, k) => { for (let i = 0; i < (max || 600); i++) { if (f()) { R.free(); return H; } H.frame(k); } return R.fail('until: ' + f); };
  H.bong = () => { H.until(() => st().cd <= 0, 300); R.frame({ kick: true }); R.frame({}); R.say('bong'); return H; };
  return H;
};
window.seaRoute = (R, K) => {
  const H = window.paradeBot(R, K), st = H.st;
  H.go(13).go(42).go(63).go(73).go(80).bong().wait(30).go(100).go(117).bong().wait(50).go(134);                    /* two, five, the shy ones in the holes, the ones in the grass */
  H.go(139).go(148.5, { hop: [140.4], hold: 44 }).go(141, { calm: true, max: 500, stop: () => st().ring }).until(() => !st().ring, 700);   /* over the stone and back under it: the front meets the end */
  H.go(160).until(() => st().wl > 0.6, 700).go(170, { calm: true }).until(() => st().wr > 0.6, 700).go(181, { calm: true }).wait(150);     /* under the sleeping ray */
  H.go(200).go(236).go(247).go(254).go(269.2, { near: 3 }).lift().go(261).go(250, { any: true }).go(262).go(279);                                            /* the knot, the long way round */
  H.go(293).wait(20).go(312).until(() => st().sung, 2600).wait(60); const n = st().sangN;                                              /* grandmother, and the song */
  H.go(336).go(357).go(366).wait(80); R.walk(377); R.until(() => R.done(), 400, { right: true }); return { n: n, toy: st() };
};
