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
  /* the small pool with the two streams: down, and along at the bottom; then the channel, under the three rocks */
  const A = window.KV_SEA.race.at; R.walk(A.taste - 8, { wet: 1 }); R.swim(A.taste + 1, 9.5); R.swim(A.taste + 14, 9); R.swim(A.taste + 20, 4.4, { near: 12 }); R.walk(A.lip + 5, { wet: 1 }); note.taste = R.t;
  R.walk(A.lip + 12, { wet: 1 }); const d = A.deep; for (const [c, r] of [[-2, 10], [13, 10], [22, 7], [28, 10], [31.4, 9.6], [32, 7], [41, 7.4], [47, 7.5], [53, 10], [59, 9.5], [63, 5], [68, 9], [79, 9.5], [86, 7.5], [89, 6]]) R.swim(d + c, r);
  R.walk(A.bar3 + 8, { wet: 1 }); lap(3);
  /* the boat house: he lets the sea in, three times, and goes up with it */
  const H = () => G().room, h = A.house, full = () => H().idle > 0; R.walk(A.yard + 3); R.walk(h + 6); R.wait(20); R.walk(h + 1); R.hold({ left: true }, 4); R.kick(0, 0); if (H().n !== 1) R.fail('the door ' + JSON.stringify(H())); note.door = R.t;
  R.until(() => H().L < 14, 400, { up: true }); R.swim(h + 7.6, 1, { near: 8 }); R.leap(-1); R.walk(h + 1); R.until(full, 300); R.hold({ left: true }, 4); R.kick(0, 0); if (H().n !== 2) R.fail('the first window ' + JSON.stringify(H()));
  R.until(full, 600); R.swim(h + 7, -4, { near: 8 }); for (let k = 0; k < 6 && P().y > -178; k++) { R.air(h + 6.5); R.frame({ jump: true, right: true }); for (let i = 0; i < 150; i++) { const x = P().x + 5, up = P().vy < -8.5; R.frame({ jump: i < 12, right: !note.boing && x < H().buoy - 3, left: note.boing ? x > (h + 4) * 16 : x > H().buoy + 3 }); if (up) note.boing = 1; if (i > 20 && (P().onGround || R.S().in)) break; } }
  R.walk(h + 1); R.until(full, 300); R.hold({ left: true }, 4); R.kick(0, 0); if (H().n !== 3) R.fail('the second window ' + JSON.stringify(H())); note.up = R.t;
  R.walk(h + 6); R.jump(1, { hold: 14 }); R.until(() => H().hatch, 900, {}); R.until(() => H().L < -230, 300); if (!P().onGround) { R.swim(h + 15, -14.4, { near: 8 }); R.leap(1); } R.walk(A.top + 3); note.roof = R.t;
  R.walk(A.bar4 + 8, { wet: 1 }); lap(4);
  /* the rays: he runs on her back and jumps when the next one is on her way up */
  R.walk(A.bar4 + 12); R.jump(1, { run: 12 });
  for (let i = 0; i < 2600 && G().act < 5; i++) { const g = G(), r = g.ray, n = g.next, x = P().x + 5; R.frame(g.on < 0 ? { right: true, jump: !R.S().in && P().vy < 0 } : n && n[0] - x < 104 && n[2] > 12 || r[2] > 78 ? { right: true, jump: true } : { right: x < r[0] + 8, left: x > r[0] + 16 }); } R.free(); lap(5); note.hops = G().hops; note.rays = R.t;
  /* the wave: he waits for it, and jumps whenever he is near the top */
  R.until(() => P().onGround || R.S().in, 200, { right: true }); R.walk(A.last + 6, { wet: 1 }); R.until(() => G().surf, 900); let s; for (let i = 0, j = 0; i < 1800 && (s = G().surf); i++) { if (!s.air && s.p < 0.22) j = 6; R.frame({ jump: j-- > 0, kick: s.air && i % 40 < 3 }); note.ride = [s.n, s.best, s.sum]; } R.free(); note.wave = R.t;
  /* the boat, which the tide picks up */
  R.until(() => G().boat[2] === 3, 2500); R.walk(A.end + 9, { wet: 1 }); R.until(() => R.done(), 300);
  return Object.assign(note, { frames: R.t });
};
