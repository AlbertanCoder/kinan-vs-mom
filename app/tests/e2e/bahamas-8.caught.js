/* 12-8: he stands still and the tide has him. Never a punishment: a ray brings him back to the last bar, no heart is lost, the tide comes slower, the gate is shut again, and he can go on */
window.seaRoute = (R, K) => {
  const G = () => K.sea().toys.race, P = () => K.probe(), out = [], hearts = () => K.petWorld().P.hp;
  const wait = (name) => { const h = hearts(), n = G().caught; R.until(() => G().st === 'back', 1500); R.until(() => G().st === 'calm', 300); R.wait(30); out.push({ name: name, col: Math.round(P().x / 16), row: Math.round((P().y + 18) / 16), hearts: hearts() - h, caught: G().caught - n, gate: G().gate, slower: G().mercy < 1, wet: !!R.S().in }); };
  R.walk(37); wait('sand'); R.walk(34); wait('sand again');
  R.walk(30); R.walk(108, { wet: 1, hop: [38, 45.5, 52, 54.5, 66, 82, 99.5] }); wait('half way over the sand');      /* (a dry rock half way: not back to the start) */
  K.seaPut(164, -3); R.wait(5); R.walk(176); R.walk(181.4); wait('wall');
  K.seaPut(340, -3); R.wait(5); R.walk(345); R.swim(361, 8); R.swim(366, 10); wait('channel');
  K.seaPut(414, 8); R.wait(5); wait('half way through the channel');
  K.seaPut(467, -3); R.wait(5); R.walk(474); return out;
};
