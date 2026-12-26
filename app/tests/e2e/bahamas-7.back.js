/* 12-7: whatever he does, he can undo it. He pulls each cork and goes back the way he came, and he turns every wheel twice */
window.seaRoute = (R, K) => {
  const G = () => K.sea().toys.glass, out = {}, page = (to, keys) => R.until(() => G().side === to && !G().turn, 260, keys), down = { down: true }, right = { right: true };
  /* the first pool: the water over to the calm side, and back again */
  K.seaPut(61, 10); R.wait(10); page(1, down); R.air(64); R.swim(65, 9); R.kick(1, 0); out.over = G().at[0]; R.until(() => G().f[0] > 0.9, 300); R.air(63); R.swim(61, 9); page(0, down); R.air(63); R.swim(65, 9); R.kick(1, 0); out.back = G().at[0]; R.until(() => K.probe().onGround && !R.S().in, 600); R.walk(61); page(1, down); out.wild = G().side;
  /* the first shutter: open, shut, open */
  K.seaPut(97, -6); R.wait(5); if (G().side === 0) page(1); for (const n of ['a', 'b', 'c']) { R.walk(97); R.walk(98); R.hold(right, 3); R.kick(0, 0); out[n] = G().open[0]; R.wait(40); }
  /* the second pool, the gate goes up and comes down */
  K.seaPut(134, 2); R.wait(10); R.swim(134, 7); R.kick(1, 0); R.until(() => G().gate > 0.99, 400); R.until(() => K.probe().onGround, 200); R.walk(131); page(1, down); R.air(133); R.swim(134, 7); R.kick(1, 0); out.water = G().at[1]; R.until(() => G().gate < 0.01, 400); R.until(() => K.probe().onGround && !R.S().in, 600); R.walk(131); page(0, down); out.calm = G().side; R.air(133);
  return out;
};
