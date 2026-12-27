/* 12-8: nobody can be left behind. In the boat house he touches nothing: door and windows give way by themselves and the water carries him out through the roof; and on the wave he touches nothing either, and still lands on Captain Ruth's deck */
window.seaRoute = (R, K) => {
  const G = () => K.sea().toys.race, P = () => K.probe(), A = window.KV_SEA.race.at, out = {};
  const O = window.KV_SEA.race.o(); O.act = 3; O.F = (A.bar3 - 4) * 16; K.seaPut(A.house + 8, 3); R.until(() => G().room.n === 3 && G().room.hatch, 7000); R.until(() => G().room.L < -230, 600); out.opened = G().room.n; out.up = R.t;
  if (!P().onGround) { R.swim(A.house + 15, -14.4, { near: 8 }); R.leap(1); } R.walk(A.top + 3); out.roof = G().room.out; R.walk(A.bar4 + 8, { wet: 1 }); out.act = G().act; out.caught = G().caught;
  O.act = 5; O.st = 'calm'; O.F = (A.last - 24) * 16; O.v = 0; K.seaPut(A.last + 6, 2); R.until(() => G().surf, 900); R.until(() => !G().surf, 1600); out.deck = Math.round(P().y + 16) === 12 && P().onGround; R.until(() => G().boat[2] === 3, 2500); out.aboard = Math.abs(P().x - G().boat[0] - 40) < 70 && P().onGround; out.still = G().caught; return out;
};
