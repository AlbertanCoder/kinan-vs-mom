/* 12-secret: the way to each of its three secrets (paradeBot is in bahamas-secret.route.js) */
window.seaRoute = (R, K) => {
  const H = window.paradeBot(R, K), put = (c, r) => { K.seaPut(c, r); R.wait(20); };
  put(92, 8); H.go(76, { near: 9 }); R.wait(10);                                                         /* under the terrace, behind the shy ones: only from the far side */
  put(105, 6); H.go(111, { hop: [107.4], hold: 44 }).go(116.5, { hop: [111.6], hold: 44 }).go(122.5, { hop: [117.6], hold: 44 }); R.wait(10);  /* from shelf to shelf, up over the grass */
  put(253, 3); H.go(251.7, { near: 2 }).hop(-1).go(246); R.wait(10);                                                             /* over the shaft of the knot to its high window */
  return K.petWorld().L.secretsFound.slice();
};
