import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-fort THE CANDY-STRIPE LIGHT: the robot climbs it with real keys, in both looks, finds the crab a house, and gets to all three secrets */
test.setTimeout(240_000);

for (const look of [1, 0]) test(`12-fort from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-fort', look), r = await playRoute(page, 'bahamas-fort.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ won: true }); expect(r.secs, 'seconds, the robot').toBeLessThan(200);
});

test('12-fort: every secret can be reached: the whole round of the clock, the mirror that points up, the moon stairs', async ({ page }) => {
  const errors = await openSea(page, '12-fort', 1); await page.addScriptTag({ path: 'tests/e2e/bahamas-fort.route.js' });
  const r = await playRoute(page, 'bahamas-fort.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-fort: no light, no steps; a kick at the crank brings them; and the door to the gallery stays shut while the crab has no house', async ({ page }) => {
  await openSea(page, '12-fort', 0);
  const x = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, toy = () => (k.sea() as unknown as { toys: Record<string, { lit: number[]; w: number }> }).toys['fort-light']; k.freeze(false);
    k.seaPut(28, 9); k.step(120, {}); const dark = toy().lit.length; k.step(2, { left: true }); for (let i = 0; i < 4; i++) { k.step(1, { tapFire: true, fire: true }); k.step(24, { fire: false, left: false }); } const light = toy().lit.length, wound = toy().w;
    k.seaPut(43, -49); k.step(60, {}); for (let i = 0; i < 8; i++) k.step(30, { right: true, jump: i % 2 === 0, tapJump: i % 2 === 0 }); k.freeze(true); return { dark, light, wound, door: k.probe().x / 16 };
  });
  expect(x.dark).toBe(0); expect(x.wound).toBeGreaterThan(0.9); expect(x.light).toBeGreaterThan(0); expect(x.door).toBeLessThan(46);
});
