/* the robot's way through 12-8 (tools/sea-bot.js has the words). G() is what the toy says: which stretch, how far the tide is behind him */
window.seaRoute = (R, K, o) => {
  o = o || {}; const G = () => K.sea().toys.race, note = { gaps: [] }, right = { right: true }, P = () => K.probe(); let low = 999;
  const each = R.each; R.each = (t) => { if (each) each(t); const g = G(); if (g.st === 'run') low = Math.min(low, g.gap); }; const lap = (n) => { R.wait(3); note.gaps.push(low); low = 999; if (G().act !== n) R.fail('stretch ' + n + ': ' + JSON.stringify(G()).slice(0, 200)); };
  /* the sand */
  R.walk(16); R.walk(30); R.walk(164, { wet: 1, hop: [38, 45.5, 52, 54.5, 66, 82, 99.5, 107, 114.7, 118.7, 122.7, 126.7, 140, 148] }); lap(1);
  /* the pond, the gate, and the ride */
  R.walk(176); R.walk(189, { wet: 1 }); R.hold(right, 8); R.swim(199, -5); R.leap(1); R.walk(204); R.jump(0, { hold: 14 }); R.wait(2);
  R.frame({ jump: true }); for (let i = 0; i < 16; i++) R.frame({ jump: true }); R.until(() => G().gate > 0, 90, { down: true });
  for (let i = 0, j = 0; i < 900 && G().ride; i++) { const r = G().ride, s = G().stumps.find((q) => q[0] > r[0] - 4 && q[0] < r[0] + r[2] * 9); if (s && r[3] < 5) j = 16; R.frame({ jump: j-- > 0 }); }   /* over every stone */
  R.until(() => P().onGround, 200, right);
  lap(2);
  /* the channel: down where the water goes his way, under the three rocks */
  R.walk(345, { wet: 1 }); const d = 363; for (const [c, r] of [[-2, 10], [13, 10], [22, 7], [28, 10], [31.4, 9.6], [32, 7], [41, 7.4], [47, 7.5], [53, 10], [59, 9.5], [63, 5], [68, 9], [79, 9.5], [86, 7.5], [89, 6]]) R.swim(d + c, r);
  R.walk(470, { wet: 1 }); lap(3);
  /* the rays: he runs on her back and jumps when the next one is on her way up */
  R.walk(476); R.jump(1, { run: 12 });
  for (let i = 0; i < 2600 && G().act < 4; i++) { const g = G(), r = g.ray, n = g.next, x = P().x + 5; R.frame(g.on < 0 ? { right: true, jump: !R.S().in && P().vy < 0 } : n && n[0] - x < 104 && n[2] > 12 || r[2] > 78 ? { right: true, jump: true } : { right: x < r[0] + 8, left: x > r[0] + 16 }); } R.free(); lap(4); note.hops = G().hops;
  /* the boat that waits for the tide */
  R.walk(589, { wet: 1 }); R.jump(1, { run: 6 }); R.walk(596, { wet: 1 }); R.until(() => G().boat[2] === 3, 2500); R.walk(649, { wet: 1 }); R.until(() => R.done(), 200);
  return Object.assign(note, { frames: R.t });
};
