/* 12-6: the way to each of its three secrets (window.wreckHands and the parts of the way are in bahamas-6.route.js). Two of them wait outside the hatch of the
   galley, which looks somewhere else every time she turns; the third hangs on Zoe's kite beside the fountain */
window.seaRoute = (R, K) => {
  const H = window.wreckHands(R, K), F = H.F, hatch = () => F().at.hatch; window.wreckIn(R, K, H); H.turn(1); H.to('de'); H.to('d');
  /* the hatch is bolted from inside: at k = 1 it is in the ceiling, and above it is the open sea */
  { const p = F().at.bolt; R.air(Math.round(p[0])); R.wait(8); R.hold({ jump: 1 }, 20); R.wait(20); } if (!F().hatch) R.fail('the hatch did not open'); H.to('d');
  /* one turn to the right: now it looks at the shut side of the bowl */
  H.turn(2); H.to('hatch'); R.swim(77, -8, { near: 8 }); R.wait(10); R.swim(75, -8.5, { near: 8 }); H.to('hatch'); H.to('d');
  /* one more: now it looks under the ship */
  H.turn(3); H.to('hatch'); R.swim(57, 12, { near: 8 }); R.wait(10); H.to('hatch'); H.to('d');
  H.to('ad'); H.to('a'); R.wait(30); H.free(); H.to('ab'); H.to('b'); H.knock(); H.to('bc'); H.to('c'); H.pin(); H.swing(); H.fountain();
  /* off the fountain to the left, onto the kite */
  R.wait(20); for (let i = 0; i < 60 && K.probe().x / 16 > 64.6; i++) R.frame({ left: 1 }); R.hold({ left: 1, jump: 1 }, 6); R.hold({ left: 1 }, 50); R.wait(20); return K.petWorld().L.secretsFound.slice();
};
