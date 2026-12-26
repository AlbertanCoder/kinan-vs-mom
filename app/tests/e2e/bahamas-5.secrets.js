/* 12-5: the way to each of its three secrets (the race has its own test) */
window.seaRoute = (R, K) => {
  const T = (n) => R.S().toys[n];
  K.seaPut(26); R.wait(10); R.until(() => R.P().x > 524, 300, { right: true }); R.wait(20); R.kick(0, 0); R.until(() => R.P().y < -100, 200); R.until(() => R.P().onGround, 200); R.walk(33); R.wait(20);   /* the red rope: up to the sail loft */
  K.seaPut(43); R.wait(20); R.until(() => R.S().in, 200, { right: true }); R.swim(45, 3); R.swim(48, 5); R.swim(53, 6); R.wait(10);   /* through the hole in the dock, down to the boat that is finished */
  K.seaPut(126); R.wait(20); R.until(() => R.P().x > 128 * 16 + 8, 200, { right: true });                                     /* on the sail, JUMP held: higher every time */
  for (let i = 0; i < 700 && !(R.P().onGround && R.P().y < -120); i++) { const d = 129 * 16 + 3 - R.P().x; R.frame({ jump: true, right: d > 5, left: d < -5 }); } R.free(); R.walk(129); R.wait(20);
  return K.petWorld().L.secretsFound.slice();
};
