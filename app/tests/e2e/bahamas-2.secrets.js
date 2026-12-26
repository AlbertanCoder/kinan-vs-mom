/* 12-2: the way to each of its three secrets */
window.seaRoute = (R, K) => {
  K.seaPut(174, 6); R.wait(20); R.until(() => R.S().toys['andros-school'].n >= 12, 1800); R.air(174); R.swim(180, 1.4); R.kick(1, 0);   /* the shy eel: big fish! It draws back into the rock */
  R.until(() => R.S().toys['andros-harold'].eel === 1, 200); R.wait(20); R.swim(188, 0.8); R.wait(20);
  K.seaPut(128, 12); R.wait(20); R.swim(137, 12.3); R.swim(140.4, 11.6); R.swim(140.4, 8.4); R.swim(136, 8); R.swim(135, 8); R.wait(20);                                                  /* the rock that was only pretending */
  K.seaPut(425, 11); R.wait(5); R.swim(420, 11.4); R.swim(414, 9.8); R.swim(407, 10); R.swim(403, 11); R.swim(398, 11.5); R.swim(393, 12); R.wait(30);                                  /* back with the deep stream, past the corals, without a touch: the clam */
  return K.petWorld().L.secretsFound.slice();
};
