/* 12-castle THE BLUE HOLE: the way of the robot, in the numbers of the hole: u = column (0..75), m = metres. The level has the hole in pieces side by side; go() knows them */
window.holeBot = (R, K) => {
  const DM = [58, 126, 196, 58], T = 16, st = () => K.sea().toys['hole-world'], P = () => K.probe(), at = () => { const s = st().s, p = P(); return [(p.x + 5) / T - s * 84, (p.y + 9) / T + DM[s]]; };
  const H = { st: st, at: at };
  H.go = (u, m, o) => {
    o = o || {}; const near = o.near || 0.6; let still = 0, lx = 0, ly = 0; R.say('go ' + u + ',' + m);
    for (let i = 0; i < (o.max || 1400); i++) {
      const [x, y] = at(), dx = u - x, dy = m - y; if (Math.abs(dx) < near && Math.abs(dy) < near) { R.free(); return H; } if (R.S().ride) return R.fail('go ' + u + ',' + m + ': out of breath'); still = Math.abs(x - lx) + Math.abs(y - ly) < 0.012 ? still + 1 : 0; lx = x; ly = y; if (still > 200) return R.fail('go ' + u + ',' + m + ': stuck');
      R.frame({ right: dx > near * 0.6, left: dx < -near * 0.6, down: dy > near * 0.6, up: dy < -near * 0.6, kick: !!o.kick && i % 34 === 5 });
    } return R.fail('go ' + u + ',' + m + ': not there');
  };
  H.door = (id, max, keys) => { R.until(() => st().doors.includes(id), max || 400, keys); R.say('door ' + id); return H; };
  H.in = () => { R.until(() => st().bt < 110 || st().bt > 278, 400); return H; };   /* wait for her to breathe in */
  H.air = (u, m) => { for (let i = 0; i < 40 && (i < 1 || R.S().breath < 0.8); i++) { H.go(u, m, { near: 1 }); R.wait(12); } return H; };   /* beside an open feather star, until it has given him air */
  H.low = (u, m) => (R.S().breath < 0.5 ? H.air(u, m) : H);   /* (on Hard the air is short: a feather star on the way) */
  /* the hall of the one arm: it copies him nine blocks to the left, so he goes where it can reach the next sleeper */
  H.copy = () => { R.until(() => st().night === 'copy', 400, { left: at()[0] > 30 }); R.until(() => st().night !== 'copy' || st().next, 300); for (let i = 0; i < 40 && st().night === 'copy'; i++) { const n = st().next; if (!n) { R.wait(4); continue; } H.go(Math.max(20.5, n[0] / T + 9), n[1] / T, { near: 0.5 }); R.wait(14); } R.say('it is awake'); return H; };
  /* the five knots */
  H.arms = () => {
    H.go(20, 200); while (st().arms < 1) { H.go(20.5, 201, { near: 0.9 }); R.kick(-1, 0); R.wait(4); } R.say('arm 1');
    for (let i = 0; i < 30 && st().arms < 2; i++) for (const [u, m] of [[25, 191], [21.5, 194.4], [18, 191], [21.5, 187.4]]) if (st().arms < 2) H.go(u, m, { near: 1 }); R.say('arm 2');
    H.go(38.5, 184.5, { near: 1.5 }); R.until(() => st().dance, 200); const key = { '◀': 'left', '▲': 'up', '▶': 'right', '▼': 'down' };
    for (let i = 0; i < 4000 && st().arms < 3; i++) { const d = st().dance; if (d && d.st === 'copy') { R.hold({ [key[d.need]]: 1 }, 5); R.wait(9); } else R.wait(1); } R.say('arm 3');
    H.go(61, 188.4); R.kick(1, 0); R.until(() => st().arms > 3, 400); R.say('arm 4');
    for (let i = 0; i < 12 && st().arms < 5; i++) { H.go(51.5 + st().k * 1.9, 200.8, { near: 0.8 }); R.until(() => st().v < -0.3, 600, { right: P().x / 16 - 168 < 51 + st().k * 1.9 }); R.kick(1, 0); } R.say('arm 5'); return H;
  };
  return H;
};
window.seaRoute = (R, K) => {
  const H = window.holeBot(R, K), st = H.st, t = [], mark = () => t.push(Math.round(R.t / 60)); R.walk(17); R.walk(24, { any: true, wet: true });
  H.go(33, 5).go(38, 28).go(22, 40).go(17, 51).go(12, 53).go(7, 52.4); R.wait(30); mark();                         /* the first jelly */
  H.go(13, 53).go(24, 48).go(38, 61, { near: 1.2 }).door('G1'); R.wait(20); H.go(38, 78); mark();
  H.go(56, 78).go(59.6, 78).go(38, 79).go(20.6, 79); R.kick(-1, 0); H.door('D1').low(27, 83).go(23, 85).go(23, 98).go(12.4, 98.4).go(29, 98).low(29, 98.6).go(38, 98); R.until(() => st().grouper !== 'asleep', 300); H.go(52, 98).low(52, 97.6).go(56, 98); mark();   /* the nook, the round cave, the grouper */
  H.low(63, 101).go(58, 102.6); R.until(() => st().night === 'dark', 300); H.go(58, 112); R.kick(1, 0); H.go(65, 115).go(69, 119).go(69, 124); R.kick(-1, 0); H.go(63, 124).go(52, 124).go(46, 122).go(39, 121); mark();   /* lights out: the dark lights up */
  H.go(30, 121); if (R.S().breath < 0.6) H.go(30, 113).air(30, 111.6); H.copy(); R.until(() => st().night === 'gone', 700); mark(); H.go(31, 128, { near: 1.5 }).go(31, 148).go(39.5, 150.4).go(39.5, 147.6, { near: 1 }); R.wait(10); mark();
  H.go(40, 150.4).go(45, 150.6).in().go(46.5, 153, { near: 1 }).go(42, 155.3).in().go(46.5, 158, { near: 1 }).go(46, 160.6, { near: 1 }).go(33, 160.6, { near: 1 }).go(27, 163, { near: 1.2 }).go(27, 168.6, { near: 1 }).go(33.5, 168.6); H.in().go(27, 173, { near: 1 }).go(27, 181, { near: 1.4 }); mark();
  H.go(27, 186).arms(); mark(); R.until(() => st().n > 250, 600); R.until(() => st().ride, 600, { up: true }); R.until(() => st().oct === 'home', 2400); mark(); R.wait(30); R.walk(3 * 84 + 80, { max: 900 }); R.until(R.done, 300); mark(); return { t: t, state: st() };
};
