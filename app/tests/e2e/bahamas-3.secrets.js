/* 12-3: the way to each of its three secrets (his hands are in bahamas-3.route.js; by hand: cat bahamas-3.route.js bahamas-3.secrets.js > /tmp/r.js; node tools/sea-run.cjs 12-3 /tmp/r.js) */
window.seaRoute = (R, K) => {
  const H = window.pigHands(R), toy = H.toy; R.walk(17); R.wait(30);
  for (let n = 0; ; n++) try { K.seaPut(59, 5); R.wait(n ? 400 : 40); H.board(1); H.ferry(1, 84.6, [80], { back: 60 }); H.wall(1, 87, 1); R.walk(88); break; } catch (e) { if (n > 3) throw e; } R.wait(20);                /* Desmond's lunch place, over the tide cut */
  K.seaPut(178, 6); R.wait(60); R.walk(174); for (let k = 0; k < 6 && !toy('dig').done; k++) { H.toss(-1, -1); R.wait(200); } R.until(() => toy('dig').done, 200); R.walk(165); R.wait(20);   /* what Pancake has been saying for years */
  K.seaPut(235, 6); R.wait(60); for (const c of [236.6, 237, 237.4, 236.2, 237.8, 235.8, 238.2, 235.4]) { if (toy('basket').open) break; R.walk(c); H.toss(1, 1); R.wait(50); } if (!toy('basket').open) R.fail('no basket'); R.walk(240); R.jump(0, { hold: 26 }); R.wait(20);   /* a high throw */
  return K.petWorld().L.secretsFound.slice();
};
