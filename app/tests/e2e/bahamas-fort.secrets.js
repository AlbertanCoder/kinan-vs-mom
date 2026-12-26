/* 12-fort: the way to each of its three secrets (window.fortHands is in bahamas-fort.route.js) */
window.seaRoute = (R, K) => {
  const H = window.fortHands(R, K), F = H.F;
  /* stay with the clock's hand for the whole round: down again on the other side, into the niche */
  R.walk(4); R.jump(1, { run: 6 }); R.walk(24); H.wind(440, -1); H.stand(506); H.climb(0, 4); H.when(5); H.leap(560, -16, { hold: 6 }); H.when(6); H.leap(627, -6, { hold: 6 }); H.climb(7, 8); H.leap(744, 48); R.wait(20);
  /* a second kick, and the mirror points straight up */
  K.seaPut(39, -5); R.wait(20); H.wind(648, 1); H.stand(678, 1); H.kick(2); R.wait(20); H.climb(14, 16); H.leap(744, -192); R.wait(20);
  /* in the dark, by the moon: the golden candle */
  K.seaPut(36, -19); R.until(() => !(F().w > 0), 4000); H.stand(490); H.climb(31, 32); H.leap(376, -352); R.wait(20);
  return K.petWorld().L.secretsFound.slice();
};
