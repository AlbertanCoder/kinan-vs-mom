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
  H.in = () => { R.until(() => st().v > 0.05 && st().v < 0.6 && st().bt < 150, 500); return H; };   /* wait for her to breathe in */
  H.calm = () => { R.until(() => Math.abs(st().v) < 0.1 && (st().bt > 415 || st().bt < 50), 500); return H; };
  H.air = (u, m) => { for (let i = 0; i < 40 && (i < 1 || R.S().breath < 0.8); i++) { H.go(u, m, { near: 1 }); R.wait(12); } return H; };   /* beside an open feather star, until it has given him air */
  /* the five knots */
  H.arms = () => {
    H.go(20, 200); while (st().arms < 1) { H.go(20.5, 201, { near: 0.9 }); R.kick(-1, 0); R.wait(4); } R.say('arm 1');
    for (let i = 0; i < 30 && st().arms < 2; i++) for (const [u, m] of [[25, 191], [21.5, 194.4], [18, 191], [21.5, 187.4]]) if (st().arms < 2) H.go(u, m, { near: 1 }); R.say('arm 2');
    H.go(38.5, 184.5, { near: 1.5 }); R.until(() => st().dance, 200); const key = { '◀': 'left', '▲': 'up', '▶': 'right', '▼': 'down' };
    for (let i = 0; i < 4000 && st().arms < 3; i++) { const d = st().dance; if (d && d.st === 'copy') { R.hold({ [key[d.need]]: 1 }, 5); R.wait(9); } else R.wait(1); } R.say('arm 3');
    H.go(61, 188.4); R.kick(1, 0); R.until(() => st().arms > 3, 400); R.say('arm 4');
    for (let i = 0; i < 12 && st().arms < 5; i++) { H.go(51.5 + st().k * 1.9, 200.8, { near: 0.8 }); R.until(() => st().v < -0.35, 600, { right: P().x / 16 - 168 < 51 + st().k * 1.9 }); R.kick(1, 0); } R.say('arm 5'); return H;
  };
  return H;
};
window.seaRoute = (R, K) => {
  const H = window.holeBot(R, K), st = H.st, t = [], mark = () => t.push(Math.round(R.t / 60)); R.walk(17); R.walk(24, { any: true, wet: true });
  H.go(33, 5).go(38, 28).go(22, 40).go(17, 51).go(12, 53).go(7, 52.4); R.wait(60); mark();                         /* the first jelly */
  H.go(13, 53).go(24, 48).go(38, 61, { near: 1.2 }).door('G1'); R.wait(50); H.go(38, 78); mark();
  H.go(56, 78).go(60, 78); R.wait(30); H.go(38, 84).go(24, 83).go(23, 92).go(23, 98).go(12, 98.4); R.wait(30); H.go(30, 98).go(39, 98); R.until(() => st().grouper !== 'asleep', 500); H.go(36, 98.4); R.wait(150); H.go(56, 97.5).air(63, 104).go(58, 103, { near: 1 }).door('G2'); mark();
  H.go(58, 116).go(61, 117.4); R.kick(1, 0); H.door('D1'); H.air(59.5, 117.2); R.wait(20); H.go(48, 118).go(34, 119).go(28, 117); R.kick(0, -1); H.door('D2'); R.wait(60); H.go(28, 128).go(28, 137);
  H.go(21, 138.4); R.kick(-1, 0); R.wait(40); H.go(43, 138.4); R.kick(1, 0); H.door('D3'); R.wait(50); H.go(31, 141).go(31, 150).go(39.5, 150.4).go(39.5, 147.6, { near: 1 }); R.wait(20); mark();
  H.go(40, 150.4).go(45, 150.6).in().go(46.5, 153, { near: 1 }).go(42, 155.3).in().go(46.5, 158, { near: 1 }).go(46, 160.6, { near: 1 }).go(33, 160.6, { near: 1 }).go(27, 163, { near: 1.2 }).go(27, 168.6, { near: 1 }).go(33.5, 168.6); H.in().go(27, 173, { near: 1 }).go(27, 181, { near: 1.4 }); mark();
  H.go(27, 186).arms(); mark(); R.until(() => st().ride, 1200); R.until(() => st().oct === 'home', 2400); mark(); R.wait(30); R.walk(3 * 84 + 72, { max: 900 }); R.until(R.done, 300); mark(); return { t: t, state: st() };
};
