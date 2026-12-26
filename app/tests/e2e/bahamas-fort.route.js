/* 12-fort THE CANDY-STRIPE LIGHT, from the dock to the gallery, like a player who watches the light. x and y in pixels, as in levels/w12/fort.js */
window.fortHands = (R, K) => {
  const F = () => K.sea().toys['fort-light'], X = () => K.probe().x + 5, feet = () => K.probe().y + 18;
  const H = { F, X, feet };
  /* stand at x (pixels), look dir, kick n times */
  H.stand = (x, dir) => { H.x0 = x; R.walk((x - 8) / 16, { max: 700 }); if (dir) R.hold(dir > 0 ? { right: 1 } : { left: 1 }, 2); R.wait(8); };
  H.kick = (n) => { for (let i = 0; i < (n || 1); i++) { R.frame({ kick: 1 }); R.wait(24); } };
  H.wind = (x, dir, n) => { H.stand(x - dir * 17, dir); H.kick(n || 4); if (!(F().w > 0.1)) R.fail('the crank at ' + x + ' does not wind'); };
  /* up the steps a to b, one after the other (a jump that lands him one higher is as good; who falls begins again) */
  H.climb = (a, b) => { for (let n = a, falls = 0; n <= b; n++) { if (F().on >= n && F().on <= b) continue; const s = F().at[n]; H.when(n); if (!H.leap(s[0], s[1], { any: true, soft: true })) { if (++falls > 5) R.fail('six falls from the steps ' + a + ' to ' + b); H.stand(H.x0); n = a - 1; } } };
  /* one jump to (x, y): JUMP as long as it needs, steering all the way */
  H.leap = (x, y, o) => {
    o = o || {}; const y0 = feet(), up = y0 - y, far = Math.abs(x - X()), hold = o.hold || Math.max(up > 44 ? 24 : up > 30 ? 14 : up > 18 ? 9 : 5, far > 80 ? 24 : far > 60 ? 12 : far > 30 ? 9 : 0); R.until(() => K.probe().onGround, 60); R.say('leap to ' + x + ',' + y);
    let lx = X(); for (let i = 0; i < 120; i++) { const v = X() - lx, d = x - X() - v * 6; lx = X(); R.frame({ jump: i < hold, right: d > 4, left: d < -4 }); if (i > 5 && K.probe().onGround) { R.free(); if (Math.abs(feet() - y) < 6 || o.any && feet() < y) { for (let j = 0; j < 14 && Math.abs(x - X()) > 7; j++) R.frame({ right: x > X(), left: x < X() }); R.wait(2); return true; } if (o.soft) return false; R.fail('leap to ' + x + ',' + y + ': he stands at ' + X().toFixed(0) + ',' + feet().toFixed(0)); } } R.fail('leap: he never came down');
  };
  H.lit = (n) => F().lit.includes(n); H.when = (n, max) => R.until(() => H.lit(n), max || 900);
  return H;
};
window.seaRoute = (R, K) => {
  const H = window.fortHands(R, K), F = H.F; window.fortUp(R, K, H); window.fortTop(R, K, H); return { wound: F().wound, won: F().won, secs: Math.round(R.t / 60) };
};
/* the four floors under the lamp room */
window.fortUp = (R, K, H) => {
  const F = H.F, turn = (i, a, w) => R.until(() => { const d = ((F().turn[i] - a) % 360 + 540) % 360 - 180; return Math.abs(d) < (w || 8); }, 1200);
  R.walk(4); R.jump(1, { run: 6 }); R.walk(20); R.wait(60); R.walk(24);
  /* 0: the clock's hand: along the wall, inside the light */
  H.wind(440, -1); H.stand(506); H.climb(0, 5); H.leap(560, -64, { hold: 16 });
  /* 1: two mirrors */
  H.wind(648, 1); H.stand(678, 1); H.kick(1); R.wait(20); H.climb(9, 13); H.stand(426, -1); H.kick(1); R.wait(20); H.climb(17, 21); H.leap(655, -288, { hold: 16 });
  /* 2: light, stop, moon, light */
  H.wind(448, 1); H.stand(610); H.climb(24, 25); H.leap(704, -400, { hold: 16 }); H.stand(704, 1); H.kick(1); H.climb(28, 30); H.when(27); H.leap(484, -446); H.leap(430, -448); H.wind(406, -1); H.stand(436); H.leap(484, -446); H.leap(552, -486); H.leap(552, -528, { hold: 18 });
  /* 3: from one wheel to the other */
  H.wind(680, 1); H.stand(470); H.climb(33, 42); H.leap(640, -768, { hold: 18 });
};
window.fortTop = (R, K, H) => {
  const F = H.F, roll = (dir, n) => { for (let i = 0; i < 14 && F().round === n && F().crab !== 'try'; i++) { R.until(() => F().crab === 'look' || F().crab === 'try', 1500); if (F().crab === 'try') break; const x = F().item[2]; if ((H.X() - x) * dir > -8) H.leap(x - dir * 30, -768, { hold: 24 }); H.stand(x - dir * 25, dir); H.kick(1); R.wait(30); } R.until(() => F().round === n + 1 || F().won, 900); };
  const over = (dir) => { H.stand(560 - dir * 52); H.leap(560, -784, { hold: 12 }); H.leap(560 + dir * 78, -768, { hold: 14, any: true }); };   /* over the lamp's foot */
  /* the bucket */
  R.wait(60); H.wind(400, -1); H.stand(470); H.climb(43, 44); H.leap(424, -864); H.stand(420, -1); H.kick(1); R.until(() => F().item[1] === 'floor'); H.stand(474, -1); H.kick(1); roll(1, 0);
  /* the ship's bell: two kicks, and it rolls away */
  R.until(() => F().crab === 'home', 300); over(1); H.wind(720, 1); H.stand(650); H.climb(45, 46); R.hold({ left: 1 }, 2); while (F().item[1] === 'hang') { H.when(46); if (H.feet() > -830) H.climb(45, 46); R.hold({ left: 1 }, 2); H.kick(1); } R.until(() => K.probe().onGround && H.feet() > -775 && F().item[1] === 'floor', 260); H.stand(686, -1); H.kick(1); roll(-1, 1);
  /* the conch: over the top, with the light */
  R.until(() => F().crab === 'home', 300); H.wind(720, 1); over(-1); H.climb(43, 44); H.leap(424, -864); for (let n = 47; n < 51; n++) H.climb(n, n); H.leap(700, -912); H.stand(690, 1); H.kick(1); H.stand(640); R.until(() => F().item[1] === 'floor', 200); H.stand(686, -1); H.kick(1); roll(-1, 2);
  R.until(() => F().open, 900); R.walk(50, { hop: [44] }); R.walk(57);
};
