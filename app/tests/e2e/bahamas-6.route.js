/* 12-6 THE TURNING WRECK, from the beach to the cliff, like a player who waits for the bell. Doors and rooms by name, as in levels/w12/l06.js: where they are
   now, whichever way she lies, stands in the toy's state (at) */
window.wreckHands = (R, K) => {
  const F = () => K.sea().toys['wreck-ship'], H = { F };
  H.still = (max) => R.until(() => !F().turning, max || 300);
  /* to a room or a door by name; if she rolls on the way, once more from where he is then */
  H.to = (n, near) => { let err = ''; for (let i = 0; i < 6; i++) { H.still(); const p = F().at[n]; try { R.swim(p[0], p[1], { max: 420, near: near || 8 }); return; } catch (e) { err = e.message; R.free(); } } R.fail('to ' + n + ': ' + err.slice(0, 160)); };
  H.room = (n) => R.until(() => F().room === n && !F().turning, 60);
  H.free = (max) => R.until(() => F().need === 0 && !F().turning, max || 1500);
  /* turn her at the wheel until she lies as he wants her */
  H.turn = (k) => { for (let i = 0; i < 6 && F().k !== k; i++) { H.still(); const p = F().at[F().room], d = k > F().k ? 1 : -1, was = F().k; R.swim(p[0] - d * 1.6, p[1], { max: 300, near: 8 }); R.kick(d, 0); R.wait(8); H.still(); R.wait(6); if (F().k === was) R.say('the wheel did not turn'); } if (F().k !== k) R.fail('she does not lie as ' + k); };
  /* the trunk is the knocker: to and fro with her until the rusted door is open and free */
  H.knock = () => { H.turn(3); for (let i = 0; i < 4 && !F().bc; i++) { H.turn(1); if (!F().bc) H.turn(3); } if (!F().bc) R.fail('the door of the bridge is still shut'); H.turn(3); };
  /* the red pin on the bridge, and up on the bubbles */
  H.pin = () => { for (let i = 0; i < 4 && !F().freed; i++) { H.still(); const p = F().at.pin; R.swim(p[0], p[1] + 1.8, { near: 9, max: 400 }); R.kick(0, -1); R.wait(10); } if (!F().freed) R.fail('the pin holds'); };
  /* the swing: to the great wheel, on the side she comes from, and a kick the way the arrow points; every time, until she goes over the top */
  H.swing = () => { for (let i = 0; i < 12 && !F().done; i++) { R.until(() => F().done || F().push && F().push.ask > 0, 1200); if (F().done) return; const d = F().push.dir, p = F().at.helm, n = F().push.n; try { R.swim(p[0] - d * 1.7, p[1] + (F().k === 2 ? 1.4 : 0), { near: 8, max: 200 }); } catch (e) { R.free(); R.say('not at the wheel'); } if (!F().turning && !F().done) R.kick(d, 0); if (F().push && F().push.n === n) R.say('no push'); H.still(700); R.wait(2); } };
  H.fountain = () => { R.until(() => F().geyser > 14, 1600); for (let i = 0; i < 900 && K.probe().y > -44 * 16; i++) { const x = K.probe().x / 16; R.frame({ left: x > 67.5, right: x < 64.5 }); } R.free(); if (K.probe().y > -44 * 16) R.fail('the bubbles did not carry him'); };
  return H;
};
window.seaRoute = (R, K) => {
  const H = window.wreckHands(R, K), F = H.F; window.wreckIn(R, K, H); window.wreckOn(R, K, H); window.wreckUp(R, K, H); return { rolls: F().rolls, done: F().done > 0, freed: F().freed > 0 };
};
/* down to her, through the tear, and the first two rolls */
window.wreckIn = (R, K, H) => {
  const F = H.F; R.walk(11); R.hold({ right: 1 }, 40); R.swim(17, -30); R.swim(27, -24); R.swim(37, -18); R.swim(37, -9); H.to('gash'); H.to('h'); R.until(() => F().rolls === 1 && !F().turning, 1200); H.to('hi'); H.to('i'); H.to('if'); H.to('f'); R.until(() => F().need === 0 && !F().turning, 1200); H.to('ef'); H.to('e');
};
/* the two wheels, the big swell, the pin */
window.wreckOn = (R, K, H) => {
  const F = H.F; H.turn(1); H.to('de'); H.to('d'); H.turn(3); H.to('ad'); H.to('a'); R.wait(30); H.free(); H.to('ab'); H.to('b'); H.knock(); H.to('bc'); H.to('c');
};
window.wreckUp = (R, K, H) => { H.pin(); H.swing(); H.fountain(); R.wait(30); R.hold({ right: 1 }, 90); R.walk(91); };
/* somebody who pulls the pin and then only looks: how long the swing takes without him, and how much air he has at the worst moment */
window.wreckIdle = (R, K) => {
  const H = window.wreckHands(R, K); window.wreckIn(R, K, H); window.wreckOn(R, K, H); H.pin(); const t0 = R.t; let air = 1;
  R.each = () => { air = Math.min(air, K.sea().breath); }; R.until(() => H.F().done > 0, 5400); R.each = null; return { secs: (R.t - t0) / 60, air: air };
};
