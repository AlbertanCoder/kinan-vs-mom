/* the robot's way through 12-7 (tools/sea-bot.js has the words). G() is what the toy says: which side is on show, where the water is */
window.seaRoute = (R, K, o) => {
  o = o || {}; const G = () => K.sea().toys.glass, note = {}, right = { right: true }, left = { left: true };
  const page = (to, keys) => { R.say('page ' + to); R.until(() => G().side === to && !G().turn, 260, keys); }, drop = (keys) => R.until(() => R.S().in, 200, keys), big = (col) => { for (let i = 0; i < 420 && G().sw < 0.97; i++) { const d = K.probe().x + 5 - col * 16 - 8; R.frame({ left: d > 5, right: d < -5 }); } R.free(); };   /* he waits at col for the big wave */
  if (o.start) o.start(G);
  /* the first doorway, round the cliff on the other side, and back */
  R.walk(14); R.walk(29); page(1); R.walk(32); drop(right); R.swim(37, 1); R.leap(1); R.walk(40); page(0);
  /* THE CORK: down into the dry pool, over, pull it, back, and up with the water */
  R.walk(61); page(1); R.swim(65, 9); R.kick(1, 0); note.cork = G().at[0]; R.until(() => G().f[0] > 0.9, 300); if (o.tunnel) o.tunnel(G); R.air(63); R.swim(61, 9); page(0, { down: true }); R.air(64); R.swim(67, 1); R.leap(1); note.mom = G().mom;
  /* THE SHUTTER: up with the big wave, open it, back, and up with the boat */
  R.walk(82); page(1); if (o.arch) o.arch(G); R.walk(86); drop(right); R.swim(94, 1); big(94); R.leap(1); R.walk(98); R.hold(right, 3); R.kick(0, 0); note.shutter = G().open[0]; R.walk(97); if (G().side === 1) page(0); drop(left); R.until(() => G().p > 60 && G().p < 150, 400); if (R.S().in) { R.air(91); R.swim(91, 1); } if (o.boat) o.boat(G);
  R.until(() => G().boat[1] < -138 && K.probe().onGround, 700); R.walk(98); R.walk(118);
  /* THE BARREL: over with the water, the gate goes up, across on the other side */
  drop(right); R.swim(134, 7); R.kick(1, 0); note.gate0 = G().gate; R.until(() => G().gate > 0.99, 400); note.gate = G().gate; R.until(() => K.probe().onGround, 200); R.walk(131); page(1, { down: true }); R.air(133); R.swim(135, 1); R.leap(1); R.walk(140); page(0); R.walk(148);
  /* THE ROOM: the shutter on the wild side, the cork on the calm one, and three waves */
  page(1); R.walk(152); drop(right); R.swim(158, 2); big(158); R.leap(1); R.walk(163); R.kick(0, 0); note.shutter2 = G().open[1]; drop(left); R.swim(164, 2); page(0, { down: true }); R.walk(161); R.kick(0, 0); if (!G().cork) R.kick(0, 0); note.cork2 = G().cork;
  R.walk(161); R.until(() => G().raft < -156, 2600); note.raft = G().raft; R.walk(170);
  /* BOTH SEAS AT ONCE */
  R.until(() => G().run != null, 300, right); let hop = 0; R.until(() => { note.run = G().run == null ? note.run : G().run; note.dips = Math.max(note.dips || 0, G().dips); return G().run == null; }, 1400); void hop; R.walk(204); R.walk(212); R.until(() => R.done(), 200);
  return Object.assign(note, o.end ? o.end(G) : {}, { frames: R.t });
};
