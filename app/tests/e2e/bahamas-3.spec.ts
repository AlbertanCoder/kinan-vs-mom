import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-3 THE SWIMMING PIGS: the robot plays it from start to finish with real keys, in both looks, and gets to all three secrets.
   The level's own idea: a pig goes where the carrot goes. The tide cut and the gates must stay closed for a boy alone, a pig must always come back to him, and nothing here takes a heart */
test.setTimeout(240_000);

for (const look of [1, 0]) test(`12-3 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-3', look), r = await playRoute(page, 'bahamas-3.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ tanks: [4, 4], gates: [true, true, true], boat: 'moor', lost: 0 }); expect((r.ret as { met: number }).met, 'he has said good morning to all nine').toBe(9); expect(r.secs, 'seconds, the robot').toBeLessThan(300);
});

test('12-3: every secret can be reached: Desmond’s lunch place, what Pancake smells, the basket', async ({ page }) => {
  const errors = await openSea(page, '12-3', 1); await page.addScriptTag({ path: 'tests/e2e/bahamas-3.route.js' }); const r = await playRoute(page, 'bahamas-3.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-3: ask first; nobody swims through the tide cut alone; a gate stays shut; a pig comes back for him', async ({ page }) => {
  await openSea(page, '12-3', 0);
  const x = await page.evaluate(() => {
    type Pigs = { bag: boolean; throws: number; pigs: [string, number, number, number, number][] }; const k = (window as unknown as Win).__k11, pigs = () => (k.sea().toys as unknown as Record<string, Pigs>)['exuma-pigs'], hearts = () => k.petWorld().P.hp; k.freeze(false);
    k.seaPut(10, 6); k.step(40, {}); k.step(30, { fire: true, tapFire: true }); const early = pigs().throws, bag0 = pigs().bag;   /* he has not said good morning yet */
    k.seaPut(17, 6); k.step(60, {}); k.step(30, { fire: true, tapFire: true }); const thrown = pigs().throws, h0 = hearts();
    k.seaPut(76, 8); k.step(500, { right: true }); const cut = k.probe().x / 16, dumpling = pigs().pigs[1]![1]; k.step(400, {}); const near = Math.abs(pigs().pigs[1]![1] - k.probe().x / 16);
    k.seaPut(203, 6); k.step(240, { right: true, jump: true }); const gate = k.probe().x / 16, h1 = hearts(); k.freeze(true); return { early, bag0, thrown, cut, dumpling, near, gate, h0, h1 };
  });
  expect(x.bag0).toBe(false); expect(x.early, 'no carrots before the good morning').toBe(0); expect(x.thrown).toBeGreaterThan(0);
  expect(x.cut, 'nobody swims through the tide cut').toBeLessThan(78); expect(x.near, 'she comes back for him').toBeLessThan(6);
  expect(x.gate, 'a gate is a gate').toBeLessThan(206); expect(x.h1).toBe(x.h0);
});
