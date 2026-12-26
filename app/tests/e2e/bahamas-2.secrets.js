/* 12-2: the way to each of its three secrets */
window.seaRoute = (R, K) => {
  K.seaPut(174, 6); R.wait(20); R.until(() => R.S().toys['andros-school'].n >= 12, 1800); R.air(174); R.swim(180, 1.4); R.kick(1, 0);   /* the shy eel: big fish! It draws back into the rock */
  R.until(() => R.S().toys['andros-harold'].eel === 1, 200); R.wait(20); R.swim(188, 0.8); R.wait(20);
  K.seaPut(128, 12); R.wait(20); R.swim(137, 12.3); R.swim(140.4, 11.6); R.swim(140.4, 8.4); R.swim(136, 8); R.swim(135, 8); R.wait(20);                                                  /* the rock that was only pretending */
  K.seaPut(389, 11.25); R.wait(5); R.swim(393, 11.25, { near: 4 }); R.swim(403, 11.3, { near: 4 }); R.swim(405.6, 12); R.wait(30);                                                    /* past the last corals, without a touch: the clam */
  return K.petWorld().L.secretsFound.slice();
};
