/* 12-7: the way to each of its three secrets */
window.seaRoute = (R, K) => {
  const G = () => K.sea().toys.glass, page = (to) => R.until(() => G().side === to && !G().turn, 260);
  K.seaPut(66, 10); R.wait(20); R.walk(75);                                                      /* hidden: behind the weeds at the bottom of the first pool */
  K.seaPut(82, -1); R.wait(5); page(1); R.walk(77); R.walk(74); R.jump(1, { run: 2 }); R.walk(78);     /* visible: the heart on the arch, four blocks too high on the calm side. On the other side there are steps */
  K.seaPut(97, -6); R.wait(5); if (G().side === 0) page(1); R.walk(98); R.hold({ right: true }, 3); R.kick(0, 0); R.walk(97); if (G().side === 1) page(0);   /* skill: open the shutter, up with the boat, and from its highest point back over to the pillar */
  R.until(() => R.S().in, 200, { left: true }); R.until(() => G().p > 60 && G().p < 150, 400); if (R.S().in) { R.air(91); R.swim(91, 1); } R.until(() => G().boat[1] < -138 && K.probe().onGround, 700); R.hold({ right: true }, 6); R.jump(-1, { run: 10, hold: 30 }); R.walk(85);
  return K.petWorld().L.secretsFound.slice();
};
