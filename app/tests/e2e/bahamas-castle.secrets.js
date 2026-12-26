/* 12-castle: the way to each of its three secrets (holeBot is in bahamas-castle.route.js) */
window.seaRoute = (R, K) => {
  const H = window.holeBot(R, K), put = (s, u, m) => { K.seaPut(s * 84 + u, m - [58, 126, 196, 58][s]); R.wait(12); };
  put(0, 40, 4); H.go(49, 5).go(53, 6).go(55.5, 8).go(57.4, 10.4);                                     /* behind the fans, high in the wall */
  put(1, 58, 99); H.go(60, 97).go(65, 92.5).go(67.6, 92.5, { near: 0.35 });                                     /* the pocket over the second sleeper */
  put(2, 34, 161); H.go(27, 160.6, { near: 1 }); R.until(() => H.st().v < -0.35, 700); H.go(26.5, 153, { near: 1.2, max: 400 }); R.wait(10);      /* up the chimney on her breath */
  return K.petWorld().L.secretsFound.slice();
};
