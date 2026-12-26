/* 12-1: the way to each of its three secrets */
window.seaRoute = (R, K) => {
  R.walk(20); R.jump(-1); R.walk(18); R.jump(1, { run: 14 }); R.walk(24); R.jump(1, { run: 10 }); R.walk(31);          /* up the awnings of the market, onto the washing line's balcony */
  K.seaPut(97); R.wait(20); R.breach(97, 1); R.walk(106);                                       /* a dolphin kick up onto the mail boat */
  K.seaPut(151); R.wait(20); R.swim(151, 6); R.swim(146, 7); R.swim(137, 7); R.wait(10);        /* the cave in the rock */
  return K.petWorld().L.secretsFound.slice();
};
