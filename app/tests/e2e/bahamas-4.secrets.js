/* 12-4: the way to each of its three secrets (the dances have their own test) */
window.seaRoute = (R, K) => {
  K.seaPut(88); R.wait(10); R.walk(90); R.jump(1, { run: 4 }); R.walk(93); R.jump(1, { run: 6 }); R.wait(10); R.walk(98); R.wait(10);   /* the roof of the bird hide */
  K.seaPut(108, 3); R.wait(20); R.swim(104, 6); R.swim(95, 6); R.wait(10);                                                      /* the cave of the shrimps, off the creek */
  K.seaPut(219); R.wait(20); R.walk(219); R.jump(1, { run: 26, hold: 26 }); R.wait(10); R.walk(228); R.wait(10);                  /* from the top of the salt hill onto the salt slide */
  return K.petWorld().L.secretsFound.slice();
};
