/* 12-8: the way to each of its three secrets, each from the flag before it */
window.seaRoute = (R, K) => {
  const G = () => K.sea().toys.race, P = () => K.probe(), found = () => K.petWorld().L.secretsFound.slice(), out = {}, D = window.KV_SEA.race.at.deep;
  K.seaPut(56, -2); R.wait(4); R.walk(72.6, { wet: 1 }); R.frame({ jump: true, right: true }); for (let i = 0; i < 12; i++) R.frame({ jump: true, right: true }); R.until(() => P().vy < -8, 60, { right: P().x < 1204 }); for (let i = 0; i < 90 && !(i > 9 && P().onGround); i++) R.frame({ right: P().vy > -5 && P().x < 1240, left: P().x > 1256 }); R.walk(78); out.up = Math.round((P().y + 18) / 16);          /* visible: the orange buoy throws him up to the channel marker */
  K.seaPut(203, -7); R.wait(4); R.jump(0, { hold: 14 }); for (let i = 0; i < 16; i++) R.frame({ jump: true }); R.until(() => G().gate > 0, 90, { down: true });
  for (let i = 0, j = 0; i < 400 && G().ride && G().ride[0] < 250 * 16; i++) { const r = G().ride, s = G().stumps.find((q) => q[0] > r[0] - 4 && q[0] < r[0] + r[2] * 9); if (r[3] < 5 && (s || Math.abs(r[0] - 236.3 * 16) < 4)) j = 18; R.frame({ jump: j-- > 0 }); }      /* skill: off the end of the ramp, right up */
  K.seaPut(D + 25, 11); R.wait(4); R.swim(D + 31, 11.4); R.swim(D + 37, 11.5); R.wait(4); out.gold = K.levelInfo().golden; R.swim(D + 32, 11); R.swim(D + 31.6, 7);                                          /* hidden: through the grass into the den. The tide waits as long as he looks */
  out.act = G().act; out.caught = G().caught; out.found = found(); return out;
};
