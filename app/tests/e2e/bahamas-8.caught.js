/* 12-8: he stands still and the tide has him. Never a punishment: a ray brings him back to the last bar, no heart is lost, the tide comes slower, the gate is shut again, and he can go on */
window.seaRoute = (R, K) => {
  const G = () => K.sea().toys.race, P = () => K.probe(), out = [], hearts = () => K.petWorld().P.hp, A = window.KV_SEA.race.at;
  const wait = (name) => { const h = hearts(), n = G().caught; R.until(() => G().st === 'back', 1500); R.until(() => G().st === 'calm', 300); R.wait(30); out.push({ name: name, col: Math.round(P().x / 16), row: Math.round((P().y + 18) / 16), hearts: Math.min(0, hearts() - h), caught: G().caught - n, gate: G().gate, slower: G().mercy < 1, wet: !!R.S().in }); };
  R.walk(37); wait('sand'); R.walk(34); wait('sand again');
  R.walk(30); R.walk(108, { wet: 1, hop: [38, 45.5, 52, 54.5, 66, 82, 99.5] }); wait('half way over the sand');      /* (a dry rock half way: not back to the start) */
  K.seaPut(164, -3); R.wait(5); R.walk(176); R.walk(181.4); wait('wall');
  K.seaPut(A.lip + 2, -3); R.wait(5); R.walk(A.lip + 7); R.swim(A.deep - 2, 8); R.swim(A.deep + 3, 10); wait('channel');
  R.walk(A.lip + 7); R.swim(A.deep - 2, 7); R.wait(20); out.push({ name: 'the ray ahead of him', guide: G().guide });
  K.seaPut(A.deep + 51, 8); R.wait(5); wait('half way through the channel');
  R.walk(A.deep + 47, { wet: 1 }); R.until(() => G().guide === 2, 300, { right: true }); const x = P().x; let low = 0; R.until(() => { low = Math.max(low, P().y); return P().x - x > 110; }, 200); out.push({ name: 'the second time she takes him down, and under the rock', far: P().x - x > 110, deep: low > 120 });
  K.seaPut(A.bar4 + 8, -3); R.wait(60); R.walk(A.bar4 + 17, { wet: 1 }); wait('rays'); return out;
};
